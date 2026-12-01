import { decodeHTML } from 'entities';
import type { Cue } from './learning-quality';

const ua = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';
const headers = {'User-Agent':ua, 'Accept-Language':'en-US,en;q=0.9'};
const clients = [
    {clientName:'ANDROID', clientVersion:'20.10.38'},
    {clientName:'WEB', clientVersion:'2.20240101.00.00'},
    {clientName:'MWEB', clientVersion:'2.20240101.08.00'},
];

function fromXml(raw:string): Cue[] {
    const convert=(s:string)=>decodeHTML(s.replace(/<[^>]+>/g,'')).replace(/\s+/g,' ').trim();
    const rows: Cue[] = [];
    for (const m of raw.matchAll(/<p\b([^>]*)>([\s\S]*?)<\/p>/g)) {
        const t=m[1].match(/\bt="(\d+)"/), d=m[1].match(/\bd="(\d+)"/);
        if(t&&d&&convert(m[2])) rows.push({offset:+t[1],duration:+d[1],text:convert(m[2])});
    }
    if(!rows.length) for(const m of raw.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)){
        const t=m[1].match(/\bstart="([\d.]+)"/), d=m[1].match(/\bdur="([\d.]+)"/);
        if(t&&d&&convert(m[2])) rows.push({offset:Math.round(+t[1]*1000),duration:Math.round(+d[1]*1000),text:convert(m[2])});
    }
    return rows;
}

function parse(raw:string): Cue[] {
    if(raw.trimStart().startsWith('{')) {
        const j=JSON.parse(raw);
        return (j.events ?? []).map((x:any)=>({
            offset:x.tStartMs, duration:x.dDurationMs, text:(x.segs??[]).map((s:any)=>s.utf8??'').join('').trim(),
        })).filter((c:Cue)=>c.text && c.duration>0);
    }
    return fromXml(raw);
}

type Track = {baseUrl:string; languageCode:string; kind?:string};
export async function* captionCandidates(id:string, preferred?:string): AsyncGenerator<{cues:Cue[]; source:string}> {
    const page=await fetch('https://www.youtube.com/watch?v='+id+'&hl=en&gl=US',{headers,signal:AbortSignal.timeout(20_000)});
    const html=await page.text();
    if(!page.ok) throw Error('YouTube watch page HTTP '+page.status);
    const key=html.match(/"INNERTUBE_API_KEY":"([^"]+)"/)?.[1];
    if(!key) throw Error('YouTube watch page did not expose caption metadata');
    const seen=new Set<string>();
    const originalLanguage=(preferred||'en').split('-')[0];
    async function* tracks(tracks:Track[], client:string) {
        const inLanguage = (tracks||[]).filter(t=>t.languageCode?.split('-')[0]===originalLanguage);
        const wanted = (inLanguage.length ? inLanguage : (!preferred ? (tracks||[]) : [])).sort((a,b)=>Number(a.kind==='asr')-Number(b.kind==='asr'));
        for(const t of wanted.slice(0,4)){
            let u:URL;
            try { u=new URL(t.baseUrl); } catch {continue;}
            if(u.protocol!=='https:' || !/(^|\.)youtube\.com$/.test(u.hostname) || u.searchParams.has('tlang')) continue;
            if(u.searchParams.has('v') && u.searchParams.get('v')!==id) continue;
            const base=u.href;
            if(seen.has(base)) continue;
            seen.add(base);
            for(const format of ['native','json3','srv3']){
                if(format!=='native') u.searchParams.set('fmt',format);
                try {
                    const r=await fetch(u,{headers,signal:AbortSignal.timeout(18_000)});
                    if(!r.ok) continue;
                    const cues=parse(await r.text());
                    if(cues.length) yield {cues,source:`YouTube ${client}/${t.languageCode}/${format}`};
                } catch { /* one inaccessible track/format must not hide alternatives */ }
            }
        }
    }
    for(const client of clients){
        try {
            const res=await fetch('https://www.youtube.com/youtubei/v1/player?key='+key,{
                method:'POST',headers:{...headers,'Content-Type':'application/json'},
                body:JSON.stringify({context:{client},videoId:id}),signal:AbortSignal.timeout(18_000),
            });
            if(!res.ok) continue;
            const p=JSON.parse((await res.text()).replace(/[\x00-\x1f\x7f]/g,' '));
            if(p.videoDetails?.videoId && p.videoDetails.videoId!==id) continue;
            yield* tracks(p?.captions?.playerCaptionsTracklistRenderer?.captionTracks,client.clientName);
        } catch { /* try the next player */ }
    }
    // Some tracks exist only in the watch page's first-party player response.
    const embedded = /"captionTracks":(\[.*?\])(?=,"(?:audioTracks|translationLanguages|defaultAudioTrackIndex)"|\})/.exec(html);
    if(embedded) {
        try { yield* tracks(JSON.parse(embedded[1]),'watch'); } catch { /* no usable embedded tracks */ }
    }
}
