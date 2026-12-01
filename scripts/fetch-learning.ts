import * as dotenv from 'dotenv';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import matter from 'gray-matter';
import { captionCandidates } from './lib/learning-captions';
import { analyze } from './lib/learning-analysis';
import { clock, coverage, durationMs, hash } from './lib/learning-quality';

dotenv.config({path:'.env.local',quiet:true});
const posts=path.resolve('posts/learning');
const keys=[process.env.YOUTUBE_API_KEY,process.env.YOUTUBE_API_KEY_2].filter(Boolean) as string[];
const idPattern=/^[A-Za-z0-9_-]{11}$/;
const blocked=new Set(['7ndW5kb7HsA','y36uEmFz2Ys','qSUqZtipYf0']);
const channels=(process.env.YOUTUBE_CHANNELS||'').split(',').map(x=>x.trim()).filter(Boolean);
type Video={id:string; snippet:{title:string; channelTitle:string; publishedAt:string; defaultAudioLanguage?:string; liveBroadcastContent?:string}; contentDetails:{duration:string}};
let keyIdx=0;
async function api(resource:string, params:Record<string,string>) {
    const url='https://www.googleapis.com/youtube/v3/'+resource+'?'+new URLSearchParams(params);
    for(const key of [...keys.slice(keyIdx),...keys.slice(0,keyIdx)]){
        const res=await fetch(url,{headers:{'X-Goog-Api-Key':key},signal:AbortSignal.timeout(40_000)});
        if(res.ok){keyIdx=keys.indexOf(key);return res.json();}
        if(res.status!==403 && res.status!==429) throw Error('YouTube '+resource+' HTTP '+res.status);
    }
    throw Error('YouTube '+resource+': all configured keys rejected or quota exhausted');
}

function index() {
    const result=new Map<string,string>();
    for (const file of fs.readdirSync(posts).filter(x=>x.endsWith('.md'))) {
        const rel='posts/learning/'+file;
        const raw=fs.readFileSync(rel,'utf8').split(/\r?\n---\r?\n/,1)[0];
        const id=raw.match(/^source_url:[^\n]*(?:[?&]v=|youtu\.be\/)([A-Za-z0-9_-]{11})(?![A-Za-z0-9_-])/m)?.[1];
        if(id) result.set(id,rel);
    }
    return result;
}

async function uploadIds(handle:string,cutoff:number):Promise<string[]> {
    const c=await api('channels',{part:'contentDetails,statistics',forHandle:handle});
    const found=c.items?.[0];
    if(found?.statistics?.videoCount==='0') return [];
    const playlistId=found?.contentDetails?.relatedPlaylists?.uploads;
    if(!playlistId) throw Error('Uploads playlist not found');
    let pageToken='';
    const ids:string[]=[];
    for(let page=0;page<20;page++) {
        const data=await api('playlistItems',{part:'contentDetails,snippet',playlistId,maxResults:'50',...(pageToken?{pageToken}:{})});
        let included=0;
        for(const x of data.items??[]){
            const date=Date.parse(x.contentDetails?.videoPublishedAt||x.snippet?.publishedAt||'');
            const id=x.contentDetails?.videoId;
            if(idPattern.test(id||'') && date>=cutoff){ids.push(id);included++;}
        }
        pageToken=data.nextPageToken||'';
        if(!pageToken||included===0) return [...new Set(ids)];
    }
    throw Error('Uploads scan reached page limit before cutoff');
}

async function details(ids:string[]):Promise<Video[]> {
    const videos:Video[]=[];
    for(let i=0;i<ids.length;i+=50) {
        const j=await api('videos',{part:'snippet,contentDetails',id:ids.slice(i,i+50).join(',')});
        videos.push(...(j.items??[]));
    }
    return videos;
}

const emit=(event:string,value:unknown)=>console.log('LEARNING_'+event+' '+JSON.stringify(value));
const safeFile=(s:string)=>s.replace(/[^a-zA-Z0-9]/g,'-').toLowerCase().slice(0,50);
const safeErr=(e:unknown)=>e instanceof Error ? e.message : String(e);
const cleanMeta=(s:string)=>s.replace(/[\r\n]+/g,' ').trim().replace(/---+/g,'—');
const jsonScalar=(s:string)=>JSON.stringify(cleanMeta(s));
const evidenceDir=process.env.LEARNING_EVIDENCE_DIR||'';
const cacheDir=process.env.LEARNING_DRAFT_DIR||'';
const allocatedPaths=new Set<string>();

async function processVideo(video:Video, existing?:string) {
    const {id,snippet}=video, duration=durationMs(video.contentDetails.duration);
    if(!duration||snippet.liveBroadcastContent==='live'||snippet.liveBroadcastContent==='upcoming') throw Error('No final video duration (live, upcoming or unavailable)');
    let best:ReturnType<typeof coverage>|undefined, source='';
    for await(const t of captionCandidates(id,snippet.defaultAudioLanguage)){
        const c=coverage(t.cues,duration);
        if(!best||c.passes||c.ratio>best.ratio){best=c;source=t.source;}
        if(c.passes)break;
    }
    if(!best){
        emit('COVERAGE',{id,durationMs:duration,cueCount:0,ratio:0,rawRatio:0,excludedMs:0,passes:false});
        throw Error('YouTube provided no usable original-language subtitles');
    }
    const {speech,...metrics}=best;
    const measured={id,source,cueCount:speech.length,...metrics};
    emit('COVERAGE',measured);
    if(!metrics.passes) throw Error('Subtitle coverage '+(metrics.ratio*100).toFixed(2)+'% with longest unverified gap '+clock(metrics.longestUnaccountedMs)+'; requires ≥95% and no unverified gap >30 seconds');
    fs.mkdirSync(cacheDir,{recursive:true,mode:0o700});
    fs.writeFileSync(path.join(cacheDir,id+'.transcript.json'),JSON.stringify({metadata:{id,title:snippet.title},coverage:measured,cues:speech}),{mode:0o600});
    const date=snippet.publishedAt.split('T')[0];
    const lenny=/lenny.*(?:podcast|rachitsky)/i.test(snippet.channelTitle);
    const guest=(snippet.title.split('|').length>1?snippet.title.split('|').pop()!:snippet.title).trim();
    let rel=existing || 'posts/learning/'+date+'-'+(lenny?'lenny-'+safeFile(guest):safeFile(snippet.title))+'.md';
    if(!existing&&(fs.existsSync(rel)||allocatedPaths.has(rel))) rel=rel.replace(/\.md$/,'-'+id+'.md');
    if(!/^posts\/learning\/[a-zA-Z0-9_-]+\.md$/.test(rel)) throw Error('Unexpected output path');
    if(allocatedPaths.has(rel) || (!existing && fs.existsSync(rel))) throw Error('Output path collision');
    allocatedPaths.add(rel);
    const previous=existing ? fs.readFileSync(existing,'utf8') : undefined;
    const old=previous ? matter(previous).data : {};
    // Keep a replayable draft outside posts; only evidence-bound files enter the checkout.
    const a=await analyze(id,snippet.title,lenny,speech,(done,total)=>emit('PROGRESS',{id,reviewedSegments:done,segments:total}));
    const data=Object.fromEntries(Object.entries(old).filter(([k])=>!['source_url','title'].includes(k)));
    const title=existing&&lenny ? String(old.title||a.title) : a.title;
    const category=String(old.category||a.category);
    const header={
        ...data,title,original_title:snippet.title,author:snippet.channelTitle,category,date:typeof old.date==='string'?old.date:date,
        tags:old.tags||[category,snippet.channelTitle],source_url:'https://www.youtube.com/watch?v='+id,
        thumbnail:old.thumbnail||'https://img.youtube.com/vi/'+id+'/maxresdefault.jpg',
    };
    const yaml=Object.entries(header).map(([key,value])=>key+': '+(typeof value==='string'?jsonScalar(value):JSON.stringify(value))).join('\n');
    const ratio=(metrics.ratio*100).toFixed(2);
    const preface='---\n'+yaml+'\n---\n\n<!-- learning-quality:2 -->\n\n> 片长 '+clock(duration)+' · 字幕覆盖 '+ratio+'% · '+a.ranges.length+' 段已按原始时间戳复核。\n\n';
    const simplify=(text:string)=>execFileSync('/usr/bin/python3',[process.env.LEARNING_LOCAL_QA!,'--simplify'],{input:text,encoding:'utf8'});
    const original=a.body.match(/^> (.+)$/m)?.[1];
    const keepQuote=!original || simplify(original)===original;
    const body=keepQuote?a.body:a.body.replace(/\n\n\*\*重要原话\*\*[^\n]+\n\n> [^\n]+\n\n[^\n]+/,'');
    const article=simplify(preface+body);
    const proof={version:2,videoId:id,file:rel,sha256:hash(article),transcriptSha256:a.transcriptHash,coverage:measured,
        segments:a.ranges,verifiedSegments:a.ranges.length,claimCount:a.claimCount,quoteCount:keepQuote?a.quoteCount:0,kind:existing?'repair':'new',
        previousSha256:previous?hash(previous):null};
    fs.mkdirSync(cacheDir,{recursive:true,mode:0o700});
    fs.writeFileSync(path.join(cacheDir,id+'.md'),article,{mode:0o600});
    fs.mkdirSync(evidenceDir,{recursive:true,mode:0o700});
    const proofFile=path.join(evidenceDir,id+'.json');
    fs.writeFileSync(proofFile+'.tmp',JSON.stringify(proof,null,2)+'\n',{mode:0o600});
    fs.renameSync(proofFile+'.tmp',proofFile);
    fs.writeFileSync(rel,article);
    emit('SAVED',{id,file:rel,segments:a.ranges.length,claims:a.claimCount,quotes:proof.quoteCount,kind:proof.kind});
}

async function main(){
    if(process.env.NO_PUSH!=='1'||!evidenceDir||!cacheDir||!process.env.LEARNING_LOCAL_QA){
        throw Error('Full QA publishing requires the existing local run_weekly.sh wrapper; direct generation into the Git checkout is disabled.');
    }
    if(!keys.length) throw Error('YouTube credential missing');
    const mode=process.argv[2];
    const supplied=process.argv[3];
    const indexed=index();
    const repair=mode==='--repair';
    const targeted=repair||mode==='--video';
    if(targeted&&(!supplied||!idPattern.test(supplied))) throw Error('Invalid YouTube video ID');
    if(mode&&!targeted) throw Error('Unknown learning generator option');
    const seen=new Set<string>();
    let scanned=0;
    const handleVideo=async(v:Video)=>{
        if(seen.has(v.id))return;
        seen.add(v.id);
        emit('VIDEO',{id:v.id,title:v.snippet.title,durationMs:durationMs(v.contentDetails.duration)});
        try { await processVideo(v,repair?indexed.get(v.id):undefined); }
        catch(e){ emit('FAILURE',{id:v.id,reason:safeErr(e)}); }
    };
    if(targeted){
        if(repair&&!indexed.has(supplied)) throw Error('No existing Learning page matched the repair ID');
        if(!repair&&indexed.has(supplied)){emit('DUPLICATE',{id:supplied});return;}
        const [v]=await details([supplied]);
        if(!v){emit('FAILURE',{id:supplied,reason:'Could not retrieve public video metadata'});return;}
        await handleVideo(v);
    } else {
        if(!channels.length)throw Error('YOUTUBE_CHANNELS is empty');
        const days=Number(process.env.MAX_DAYS||14);
        if(!Number.isInteger(days)||days<1||days>90)throw Error('Invalid scan date range');
        const cutoff=Date.now()-days*86400_000;
        const selected=new Map<string,Video>();
        for(const handle of channels){
            try{
                const ids=(await uploadIds(handle,cutoff)).filter(id=>!indexed.has(id)&&!blocked.has(id)&&!selected.has(id));
                const contents=await details(ids);
                for(const id of ids.filter(id=>!contents.some(v=>v.id===id))) emit('UNAVAILABLE',{id,handle});
                const min=handle==='@joanna-wiebe'?7:handle==='@GregIsenberg'?25:15;
                scanned++;
                emit('CHANNEL',{handle,eligible:contents.filter(v=>durationMs(v.contentDetails.duration)>=min*60_000&&!/\bshorts\b/i.test(v.snippet.title)).length});
                for(const v of contents){
                    const duration=durationMs(v.contentDetails.duration);
                    if(duration>=min*60_000&&!/\bshorts\b/i.test(v.snippet.title)&&Date.parse(v.snippet.publishedAt)>=cutoff)
                        selected.set(v.id,v);
                }
            }catch(e){emit('CHANNEL_ERROR',{handle,reason:safeErr(e)});}
        }
        emit('SCAN',{channelsScanned:scanned,channelsExpected:channels.length});
        const configured=Number(process.env.LEARNING_VIDEO_WORKERS||'1');
        const count=Number.isInteger(configured)&&configured>=1&&configured<=3?configured:1;
        const pending=[...selected.values()];
        let next=0;
        await Promise.all(Array.from({length:Math.min(count,pending.length)},async()=>{
            while(next<pending.length) await handleVideo(pending[next++]);
        }));
    }
}
main().catch(e=>{console.error(safeErr(e));process.exitCode=1;});
