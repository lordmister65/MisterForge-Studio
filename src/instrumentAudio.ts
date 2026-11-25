import {VSCO_BASE,type SampleInstrument} from './vscoCatalog'

type AudioEngine=AudioContext|OfflineAudioContext
type SampleData={buffer:AudioBuffer;rate:number;sustained:boolean;attack:number;release:number}
const pitch:Record<string,number>={C:0,D:2,E:4,F:5,G:7,A:9,B:11}
const cache=new Map<string,AudioBuffer>()
const pending=new Map<string,Promise<AudioBuffer>>()
const prepared=new WeakMap<AudioBuffer,AudioBuffer>()

function midi(note:string){
 const m=/^([A-G])([#b]?)([0-8])$/.exec(note)
 return m?(Number(m[3])+1)*12+pitch[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0):null
}
function sustained(instrument:SampleInstrument){
 if(instrument.kind==='percussion')return false
 return !/pizzicato|pizz|harpa|piano|marimba|xilofone|glockenspiel|curto|stac|spic|contrabaixo pizzicato/i.test(instrument.name)
}
// Smooth the loop seam using a brief equal-power crossfade near the end of the loop.
// We retain the original attack and avoid altering the source file in the global cache.
function loopable(ctx:AudioEngine,raw:AudioBuffer):AudioBuffer{
 const existing=prepared.get(raw);if(existing)return existing
 const result=ctx.createBuffer(raw.numberOfChannels,raw.length,raw.sampleRate)
 const start=Math.floor(raw.sampleRate*.23)
 const end=Math.min(raw.length-Math.floor(raw.sampleRate*.12),Math.floor(raw.sampleRate*2.3))
 const length=Math.min(Math.round(raw.sampleRate*.07),Math.floor((end-start)/4))
 for(let channel=0;channel<raw.numberOfChannels;channel++){
  const input=raw.getChannelData(channel),out=result.getChannelData(channel)
  out.set(input)
  if(length>8)for(let i=0;i<length;i++){
   const mix=i/(length-1)
   out[end-length+i]=input[end-length+i]*(1-mix)+input[start+i]*mix
  }
 }
 prepared.set(raw,result)
 return result
}
async function download(ctx:AudioContext,path:string){
 const cached=cache.get(path)
 if(cached)return cached
 let request=pending.get(path)
 if(!request){
  request=(async()=>{
   const url=VSCO_BASE+path.split('/').map(encodeURIComponent).join('/')
   const res=await fetch(url)
   if(!res.ok)throw new Error('HTTP '+res.status)
   const buffer=await ctx.decodeAudioData(await res.arrayBuffer())
   cache.set(path,buffer)
   return buffer
  })()
  pending.set(path,request)
 }
 try{return await request}finally{pending.delete(path)}
}
export async function loadInstrument(ctx:AudioContext,instrument:SampleInstrument,midiNote:number):Promise<SampleData>{
 const sources=instrument.samples.map(s=>({path:s.path,midi:midi(s.note)})).filter((s):s is {path:string;midi:number}=>s.midi!==null)
 if(!sources.length)throw new Error('Instrumento não tem notas disponíveis')
 const chosen=sources.reduce((best,s)=>Math.abs(s.midi-midiNote)<Math.abs(best.midi-midiNote)?s:best)
 const buffer=await download(ctx,chosen.path)
 const sustain=sustained(instrument)
 return {buffer:sustain?loopable(ctx,buffer):buffer,rate:instrument.kind==='percussion'?1:Math.pow(2,(midiNote-chosen.midi)/12),sustained:sustain,attack:sustain?.08:.008,release:sustain?.28:.18}
}
export type Voice={source:AudioBufferSourceNode;gain:GainNode;end:(at?:number)=>void}
export function startVoice(ctx:AudioEngine,sample:SampleData,when:number,volume=.75):Voice{
 const src=ctx.createBufferSource(),g=ctx.createGain()
 src.buffer=sample.buffer
 src.playbackRate.value=sample.rate
 if(sample.sustained&&sample.buffer.duration>0.75){
  src.loop=true;src.loopStart=.23;src.loopEnd=Math.min(sample.buffer.duration-.12,2.3)
 }
 src.connect(g);g.connect(ctx.destination)
 g.gain.setValueAtTime(0,when)
 g.gain.linearRampToValueAtTime(volume,when+sample.attack)
 if(sample.sustained){
  g.gain.linearRampToValueAtTime(volume*.55,when+sample.attack+.35)
 }else{
  g.gain.linearRampToValueAtTime(volume*.42,when+Math.min(.5,sample.buffer.duration/sample.rate*.65))
 }
 src.start(when)
 let ended=false
 const end=(at=ctx.currentTime)=>{
  if(ended)return
  ended=true
  const finish=Math.max(at,when+sample.attack)
  g.gain.cancelScheduledValues(finish)
  g.gain.setValueAtTime(sample.sustained?volume*.55:volume*.42,finish)
  g.gain.linearRampToValueAtTime(0,finish+sample.release)
  try{src.stop(finish+sample.release+.01)}catch{}
 }
 src.onended=()=>{src.disconnect();g.disconnect()}
 return {source:src,gain:g,end}
}
export async function renderNote(ctx:AudioContext,sample:SampleData,pressedSeconds:number){
 const hold=Math.min(12,Math.max(.12,pressedSeconds))
 const length=hold+sample.release+.04
 const offline=new OfflineAudioContext(Math.min(2,sample.buffer.numberOfChannels),Math.ceil(length*ctx.sampleRate),ctx.sampleRate)
 const v=startVoice(offline,sample,0,.7)
 v.end(hold)
 return offline.startRendering()
}
