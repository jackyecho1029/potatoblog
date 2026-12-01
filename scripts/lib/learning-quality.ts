import { createHash } from 'node:crypto';

export type Cue = { offset: number; duration: number; text: string };
export type Span = [number, number];
export type IndexedCue = { id: number; start: number; end: number; text: string };

export const MIN_COVERAGE = 0.95;
export function durationMs(raw: string): number {
    const m = raw?.match(/^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?)?$/);
    return m ? Math.round((+ (m[1] || 0) * 86400 + +(m[2] || 0) * 3600 + +(m[3] || 0) * 60 + +(m[4] || 0)) * 1000) : 0;
}

export function clock(ms: number): string {
    const s = Math.floor(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60;
    const mm = String(m).padStart(2,'0'), ss = String(s % 60).padStart(2,'0');
    return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

export function merge(spans: Span[]): Span[] {
    const result: Span[] = [];
    for (const [a,b] of spans.filter(([a,b])=>b>a).sort((x,y)=>x[0]-y[0] || x[1]-y[1])) {
        const last = result[result.length-1];
        if (last && a <= last[1]) last[1] = Math.max(b,last[1]);
        else result.push([a,b]);
    }
    return result;
}
const length = (spans: Span[]) => spans.reduce((sum,[a,b])=>sum+b-a,0);
const nonSpeech = /^(?:(?:\[[^\]]+\]|\([^()]+\)|[♪♫♬]+)\s*)+$/u;
const sound = /music|applause|silence|instrumental|laughter|laughs|cheering|audience claps|inaudible music|音乐|音樂|掌声|掌聲|笑声|笑聲|静音|靜音|音楽|拍手|無音|música|aplausos|musique|applaudissements|♪|♫/iu;
const unknownSpeech = /inaudible|unintelligible|unavailable|indistinct|muffled|听不清|聽不清/iu;
export function coverage(input: Cue[], duration: number, measuredSilence: Span[] = []) {
    if (!Number.isFinite(duration) || duration <= 0) throw Error('Video duration unavailable');
    const valid = input.filter(c=>Number.isFinite(c.offset) && Number.isFinite(c.duration) &&
        c.offset >= 0 && c.offset < duration && c.duration > 0 && c.text?.trim());
    const speech: IndexedCue[] = [];
    const explicitNonSpeech: Span[] = [];
    for (const c of valid.sort((a,b)=>a.offset-b.offset || a.duration-b.duration)) {
        const text = c.text.trim().replace(/\s+/g,' ');
        const span: Span = [c.offset, Math.min(duration,c.offset+c.duration)];
        if (nonSpeech.test(text)) {
            if (sound.test(text) && !unknownSpeech.test(text)) explicitNonSpeech.push(span);
            continue;
        }
        const previous = speech[speech.length-1];
        if (previous?.start === span[0] && previous.end === span[1] && previous.text === text) continue;
        speech.push({id:speech.length,start:span[0],end:span[1],text});
    }
    const speechSpans = merge(speech.map(c=>[c.start,c.end]));
    const speechMs = length(speechSpans);
    const silence = merge(measuredSilence.map(([a,b]):Span=>[Math.max(0,a),Math.min(duration,b)]));
    const eligible = merge([...speechSpans,...explicitNonSpeech,...silence]);
    // Count only positive evidence. Overlapping cues are unioned, not double-counted.
    const excludedMs = length(eligible)-speechMs;
    const eligibleDuration = duration-excludedMs;
    let prior = 0;
    const gaps: Span[] = [];
    for(const [a,b] of eligible){ if(a>prior) gaps.push([prior,a]); prior=b; }
    if (prior<duration) gaps.push([prior,duration]);
    const longestUnaccountedMs = Math.max(0,...gaps.map(([a,b])=>b-a));
    // Avoid silently missing a contiguous part of the interview even when the total reaches 95%.
    return {speech, durationMs:duration, speechMs, excludedMs,
        measuredSilenceMs:length(silence), rawRatio:speechMs/duration,
        ratio:eligibleDuration>0?speechMs/eligibleDuration:0, longestUnaccountedMs,
        firstMs:speech[0]?.start ?? null, lastMs:speechSpans[speechSpans.length-1]?.[1] ?? null,
        passes:eligibleDuration>0 && speechMs/eligibleDuration>=MIN_COVERAGE && longestUnaccountedMs<=30000};
}

export function numbered(c: IndexedCue): string {
    return `[${c.id} @${clock(c.start)}] ${c.text}`;
}

export function partition(cues: IndexedCue[], maxChars=17_000, maxMs=9*60_000): IndexedCue[][] {
    const chunks: IndexedCue[][] = [];
    let cur: IndexedCue[] = [], chars = 0;
    for (const cue of cues) {
        const n = numbered(cue).length+1;
        if(cur.length && (chars+n>maxChars || cue.start-cur[0].start>=maxMs)){
            chunks.push(cur); cur=[]; chars=0;
        }
        cur.push(cue); chars+=n;
    }
    if(cur.length) {
        const prev = chunks[chunks.length-1];
        if(prev && cur[cur.length-1].end-cur[0].start<45000 &&
            prev.reduce((sum,c)=>sum+numbered(c).length+1,0)+chars<=maxChars*1.12) prev.push(...cur);
        else chunks.push(cur);
    }
    return chunks;
}
export const hash = (s: string) => createHash('sha256').update(s).digest('hex');
const normalized = (s:string) => s.normalize('NFKC').replace(/[“”„]/g,'"').replace(/[‘’]/g,"'")
    .replace(/\s+/g,' ').trim();

export function verifiedQuote(cues: IndexedCue[], a: number, b: number, original: string): boolean {
    if (typeof original !== 'string' || !original || /[\r\n]|…|\.\.\.|[<>]/.test(original)) return false;
    const CJK = Array.from(original.matchAll(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/gu)).length;
    const words = (original.replace(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/gu,' ').match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) || []).length + CJK;
    if (words < 4 || words > 24 || b < a || b-a > 10) return false;
    const rows = cues.filter(c=>c.id>=a && c.id<=b);
    if (!rows.length || rows[0].id!==a || rows[rows.length-1].id!==b) return false;
    const text=normalized(rows.map(c=>c.text).join(' ')), q=normalized(original);
    const index=text.indexOf(q);
    if(index<0) return false;
    if(CJK) return true;
    const word=/[\p{L}\p{N}]/u;
    return !word.test(text[index-1]||'') && !word.test(text[index+q.length]||'');
}
