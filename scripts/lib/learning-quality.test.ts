import assert from 'node:assert/strict';
import { test } from 'node:test';
import { coverage, durationMs, partition, verifiedQuote } from './learning-quality';

test('overlapping durations are unioned and clipped to actual video length',()=>{
    const c=coverage([{offset:0,duration:80_000,text:'a'},{offset:10_000,duration:120_000,text:'b'}],100_000);
    assert.equal(c.speechMs,100_000);
    assert.equal(c.ratio,1);
    assert.equal(c.passes,true);
});
test('only explicit silence can be subtracted, not unknown or inaudible speech',()=>{
    const speech={offset:0,duration:80_000,text:'a'};
    assert.equal(coverage([speech,{offset:80_000,duration:20_000,text:'[Music]'}],100_000).passes,true);
    assert.equal(coverage([speech,{offset:80_000,duration:20_000,text:'[Speech inaudible]'}],100_000).passes,false);
    assert.equal(coverage([speech],100_000).excludedMs,0);
});
test('reject truncated recording and also a concentrated missing interval',()=>{
    assert.equal(coverage([{offset:0,duration:1_133_000,text:'spoken'}],4_434_000).passes,false);
    const gap=coverage([{offset:35_000,duration:965_000,text:'spoken'}],1_000_000);
    assert.equal(gap.ratio,.965);
    assert.equal(gap.passes,false);
});
test('chunking preserves every cue beyond old limits',()=>{
    const cues=Array.from({length:320},(_,id)=>({id,start:id*4000,end:(id+1)*4000,text:'word '.repeat(40)}));
    const chunks=partition(cues);
    assert(chunks.length>2);
    assert.deepEqual(chunks.flat(),cues);
    assert.equal(durationMs('PT1H13M54S'),4_434_000);
});
test('quote must be a short contiguous excerpt from specified cue range',()=>{
    const rows=[{id:0,start:0,end:1000,text:'There is more than one answer here.'},{id:1,start:1000,end:2000,text:'Take your time with this.'}];
    assert.equal(verifiedQuote(rows,0,0,'more than one answer'),true);
    assert.equal(verifiedQuote(rows,1,1,'more than one answer'),false);
    assert.equal(verifiedQuote(rows,0,1,'more than one … take your time'),false);
    assert.equal(verifiedQuote(rows,0,0,'here is more than'),false);
});
