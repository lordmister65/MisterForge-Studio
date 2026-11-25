import {allInstruments,VSCO_BASE,type SampleInstrument} from './vscoCatalog'
import type {ScoreNote,ScoreSection} from './medievalScore'

export type LibrarySong={
 id:string;title:string;type:string;subtitle:string;description:string;emoji:string;
 bpm:number;duration:number;instruments:readonly string[];score:(ScoreNote&{duration?:number})[];sections:ScoreSection[]
}
export type SampleClip={
 instrument:string;noteLabel:string;start:number;duration:number;gain:number;
 buffer:AudioBuffer;rate:number;loop:boolean;loopStart:number;loopEnd:number;section?:string
}
const pitches:Record<string,number>={C:0,D:2,E:4,F:5,G:7,A:9,B:11}
const cache=new Map<string,AudioBuffer>()
const ongoing=new Map<string,Promise<AudioBuffer>>()
export function noteMidi(name:string){
 const m=/^([A-G])([#b]?)([0-8])$/.exec(name)
 return m?(Number(m[3])+1)*12+pitches[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0):null
}
export function noteName(midi:number){
 const list=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B']
 return list[((midi%12)+12)%12]+(Math.floor(midi/12)-1)
}
function sustained(instrument:SampleInstrument){
 return instrument.kind!=='percussion'&&!/pizz|harpa|piano|marimba|xilofone|glockenspiel|curto|stac|spic/i.test(instrument.name)
}
async function getSample(ctx:AudioContext,path:string){
 if(cache.has(path))return cache.get(path)!
 let pending=ongoing.get(path)
 if(!pending){
  pending=(async()=>{
   const response=await fetch(VSCO_BASE+path.split('/').map(encodeURIComponent).join('/'))
   if(!response.ok)throw Error('Erro ao baixar gravação: '+response.status)
   const buffer=await ctx.decodeAudioData(await response.arrayBuffer())
   cache.set(path,buffer)
   return buffer
  })()
  ongoing.set(path,pending)
 }
 try{return await pending}finally{ongoing.delete(path)}
}
export async function prepareSongForEditor(ctx:AudioContext,song:LibrarySong,onProgress:(done:number,total:number)=>void,signal?:AbortSignal){
 const selected=new Map<string,{path:string;midi:number}[]>()
 for(const instrumentName of song.instruments){
  const inst=allInstruments.find(x=>x.name===instrumentName)
  if(!inst)throw Error('Instrumento indisponível: '+instrumentName)
  const samples=inst.samples.map(x=>({path:x.path,midi:noteMidi(x.note)})).filter((x):x is {path:string;midi:number}=>x.midi!==null)
  if(!samples.length)throw Error('Sem gravações para '+instrumentName)
  const used=song.score.filter(x=>x.instrument===instrumentName).map(x=>x.midi).sort((a,b)=>a-b)
  const count=inst.kind==='percussion'?1:instrumentName==='Harpa'||instrumentName==='Piano vertical'?3:2
  const chosen=new Map<string,{path:string;midi:number}>()
  for(let i=0;i<count;i++){
   const wanted=used[Math.min(used.length-1,Math.floor((i+.5)/count*used.length))]??60
   const nearest=samples.reduce((a,b)=>Math.abs(b.midi-wanted)<Math.abs(a.midi-wanted)?b:a)
   chosen.set(nearest.path,nearest)
  }
  selected.set(instrumentName,[...chosen.values()])
 }
 const entries=[...selected.entries()].flatMap(([instrument,items])=>items.map(item=>({...item,instrument})))
 const loaded=new Map<string,AudioBuffer>()
 for(let i=0;i<entries.length;i++){
  if(signal?.aborted)throw Error('Carregamento cancelado')
  const entry=entries[i]
  loaded.set(entry.path,await getSample(ctx,entry.path))
  onProgress(i+1,entries.length)
 }
 if(signal?.aborted)throw Error('Carregamento cancelado')
 const values:SampleClip[]=song.score.map((n)=>{
  const instr=allInstruments.find(x=>x.name===n.instrument)!
  const options=selected.get(n.instrument)!
  const chosen=options.reduce((a,b)=>Math.abs(b.midi-n.midi)<Math.abs(a.midi-n.midi)?b:a)
  const buffer=loaded.get(chosen.path)!
  const rate=instr.kind==='percussion'?1:Math.pow(2,(n.midi-chosen.midi)/12)
  const sustain=sustained(instr)&&buffer.duration>.75
  const natural=n.instrument==='Violoncelo'?2.55:n.instrument==='Trompa'?1.7:n.instrument==='Harpa'?1.35:n.instrument==='Glockenspiel'?1.1:n.instrument==='Contrabaixo pizzicato'?.9:1.05
  const duration=Math.max(.08,n.duration??Math.min(buffer.duration/rate,natural))
  const bar=song.sections.reduce((last,part)=>n.start>=part.at?part:last,song.sections[0])
  return {instrument:n.instrument,noteLabel:instr.kind==='percussion'?'Golpe':noteName(n.midi),
   start:n.start,duration,gain:n.gain,buffer,rate,loop:sustain,
   loopStart:.23,loopEnd:sustain?Math.min(buffer.duration-.12,2.3):0,section:bar?.name}
 })
 return values
}
