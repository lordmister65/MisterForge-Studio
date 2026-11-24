import {useEffect, useMemo, useRef, useState} from 'react'
import {allInstruments, VSCO_BASE, type SampleInstrument} from './vscoCatalog'

// VSCO 2 Community Edition samples are CC0. They remain at their
// original source repository and are fetched only after a user plays a note.
type Note = {label:string; midi:number; name:string}
const pitchNames=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B']
const ptNames=['Dó','Dó♯','Ré','Ré♯','Mi','Fá','Fá♯','Sol','Sol♯','Lá','Lá♯','Si']
const notes:Note[]=Array.from({length:49},(_,i)=>{
 const midi=48+i,pc=midi%12,oct=Math.floor(midi/12)-1
 return {label:ptNames[pc]+oct,midi,name:pitchNames[pc]+oct}
})
function toMidi(name:string):number|null {
 const match=/^([A-G])([#b]?)([0-8])$/.exec(name)
 if(!match)return null
 const base:Record<string,number>={C:0,D:2,E:4,F:5,G:7,A:9,B:11}
 return (Number(match[3])+1)*12+base[match[1]]+(match[2]==='#'?1:match[2]==='b'?-1:0)
}
const decoded=new Map<string,AudioBuffer>()
const pending=new Map<string,Promise<AudioBuffer>>()
async function fetchSample(ctx:AudioContext,path:string):Promise<AudioBuffer>{
 const cached=decoded.get(path);if(cached)return cached
 let p=pending.get(path)
 if(!p){
  p=(async()=>{
   const response=await fetch(VSCO_BASE+path.split('/').map(encodeURIComponent).join('/'))
   if(!response.ok)throw new Error('HTTP '+response.status)
   const audio=await ctx.decodeAudioData(await response.arrayBuffer())
   decoded.set(path,audio)
   return audio
  })()
  pending.set(path,p)
 }
 try{return await p}finally{pending.delete(path)}
}
function renderSample(ctx:AudioContext,raw:AudioBuffer,rate:number,percussion:boolean):AudioBuffer{
 const sr=ctx.sampleRate
 const duration=Math.min(percussion?1.7:1.25,raw.duration/rate)
 const count=Math.max(1,Math.floor(duration*sr))
 const out=ctx.createBuffer(Math.min(2,raw.numberOfChannels),count,sr)
 const fade=Math.min(count-1,Math.round(sr*(percussion?.18:.23)))
 const startFade=Math.max(1,Math.round(sr*.004))
 for(let ch=0;ch<out.numberOfChannels;ch++){
  const from=raw.getChannelData(ch),to=out.getChannelData(ch)
  for(let i=0;i<count;i++){
   const pos=i*raw.sampleRate*rate/sr,ix=Math.floor(pos),fract=pos-ix
   const sample=(from[ix]||0)*(1-fract)+(from[ix+1]||0)*fract
   const attack=Math.min(1,i/startFade)
   const release=fade>0 && count-i-1<fade?(count-i-1)/fade:1
   to[i]=sample*attack*release
  }
 }
 return out
}
async function noteBuffer(ctx:AudioContext,instrument:SampleInstrument,note:Note):Promise<AudioBuffer>{
 const pitched=instrument.samples
  .map(s=>({...s,midi:toMidi(s.note)}))
  .filter((s):s is typeof s & {midi:number}=>s.midi!==null)
 if(!pitched.length)throw new Error('Instrumento sem amostras mapeadas')
 const closest=pitched.reduce((best,s)=>Math.abs(s.midi-note.midi)<Math.abs(best.midi-note.midi)?s:best)
 const raw=await fetchSample(ctx,closest.path)
 const ratio=instrument.kind==='percussion'?1:Math.pow(2,(note.midi-closest.midi)/12)
 return renderSample(ctx,raw,ratio,instrument.kind==='percussion')
}
const groups=['Todos','Teclas','Cordas','Madeiras','Metais','Percussão melódica','Percussão real']
export default function Instruments({onNote}:{onNote:(buffer:AudioBuffer,name:string,laneName:string)=>void}){
 const [group,setGroup]=useState('Todos')
 const [search,setSearch]=useState('')
 const [selectedId,setSelectedId]=useState(allInstruments[0].id)
 const [addToTimeline,setAddToTimeline]=useState(true)
 const [busy,setBusy]=useState(false)
 const [info,setInfo]=useState('Escolha um instrumento. Sons reais VSCO 2 CC0 carregados sob demanda.')
 const ctxRef=useRef<AudioContext|null>(null)
 const preview=useRef<AudioBufferSourceNode|null>(null)
 const queue=useRef<Promise<void>>(Promise.resolve())
 const mounted=useRef(true)
 const instrument=allInstruments.find(x=>x.id===selectedId)??allInstruments[0]
 const choices=useMemo(()=>allInstruments.filter(x=>(group==='Todos'||x.category===group)&&x.name.toLowerCase().includes(search.trim().toLowerCase())),[group,search])
 function stopPreview(){
  try{preview.current?.stop()}catch{}
  preview.current?.disconnect()
  preview.current=null
 }
 useEffect(()=>{
  mounted.current=true
  const stop=()=>stopPreview()
  window.addEventListener('misterforge:stop-preview',stop)
  return()=>{mounted.current=false;window.removeEventListener('misterforge:stop-preview',stop);stopPreview();void ctxRef.current?.close()}
 },[])
 function press(note:Note){
  const chosen=instrument,shouldAdd=addToTimeline
  queue.current=queue.current.catch(()=>{}).then(async()=>{
   const ctx=ctxRef.current??new AudioContext();ctxRef.current=ctx
   await ctx.resume()
   if(mounted.current){setBusy(true);setInfo('Carregando gravação real de '+chosen.name+'…')}
   try{
    const buffer=await noteBuffer(ctx,chosen,note)
    if(!mounted.current)return
    stopPreview()
    const source=ctx.createBufferSource(),gain=ctx.createGain()
    source.buffer=buffer;gain.gain.value=.8
    source.connect(gain);gain.connect(ctx.destination)
    source.onended=()=>{if(preview.current===source)preview.current=null;source.disconnect();gain.disconnect()}
    source.start()
    preview.current=source
    if(shouldAdd)onNote(buffer,note.label,chosen.name)
    setInfo('Gravação VSCO 2 CC0: '+chosen.name+' · '+note.label)
   }catch{
    if(mounted.current)setInfo('Não foi possível carregar esta gravação. Confira a conexão e tente novamente. Nenhum som sintético foi usado.')
   }finally{if(mounted.current)setBusy(false)}
  })
 }
 return <section className="instrumentPanel">
  <div className="instrumentHeader"><div><h3>Biblioteca real de instrumentos · VSCO 2</h3><p>{allInstruments.length} instrumentos e variações acústicas, sem os sintetizadores antigos.</p></div><span className="instrumentBadge">CC0 · Grátis</span></div>
  <div className="instrumentTabs">{groups.map(g=><button key={g} type="button" className={g===group?'active':''} onClick={()=>setGroup(g)}>{g}</button>)}</div>
  <div className="instrumentSelectRow">
   <input aria-label="Buscar instrumento" placeholder="Buscar instrumento…" value={search} onChange={e=>setSearch(e.target.value)}/>
   <select aria-label="Escolher instrumento" value={choices.some(x=>x.id===instrument.id)?selectedId:''} onChange={e=>{setSelectedId(e.target.value);setInfo('Instrumento selecionado. Toque uma nota para carregar a amostra.')}}>
    {!choices.some(x=>x.id===instrument.id)&&<option value="">Escolha um instrumento</option>}
    {choices.map(x=><option key={x.id} value={x.id}>{x.icon} {x.name}</option>)}
   </select>
  </div>
  <p className="instrumentCurrent">{instrument.icon} <strong>{instrument.name}</strong> · {instrument.category} · gravações de instrumentos reais</p>
  {instrument.kind==='percussion'?
   <div className="instrumentKeys percussion"><button disabled={busy} onClick={()=>press({label:'Golpe',name:'C4',midi:60})}>{busy?'Carregando…':'🥁 Tocar '+instrument.name}</button></div>
  :<div className="instrumentKeys sampledKeyboard">{notes.map(note=><button key={note.midi} type="button" className={note.name.includes('#')?'blackKey':''} disabled={busy} onClick={()=>press(note)} title={note.name}>{note.label}</button>)}</div>}
  <label className="instrumentCheck"><input type="checkbox" checked={addToTimeline} onChange={e=>setAddToTimeline(e.target.checked)}/> Inserir notas na linha do tempo automaticamente</label>
  <p className="hint" role="status">{info}</p>
  <p className="hint">As gravações são carregadas da <a href="https://github.com/sgossner/VSCO-2-CE" target="_blank" rel="noreferrer">VSCO 2 Community Edition</a> quando você toca. Notas intermediárias são obtidas alterando a altura de uma gravação real próxima. Não há download dos 3 GB ao abrir o site.</p>
 </section>
}
