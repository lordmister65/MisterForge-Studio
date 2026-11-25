import {useEffect,useMemo,useRef,useState} from 'react'
import {allInstruments, type SampleInstrument} from './vscoCatalog'
import {loadInstrument,renderNote,startVoice,type Voice} from './instrumentAudio'

type Note={label:string;midi:number;name:string}
type Held={key:string;instrument:SampleInstrument;note:Note;group:string;down:number;released:boolean;voice?:Voice}
const pitchNames=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B']
const ptNames=['Dó','Dó♯','Ré','Ré♯','Mi','Fá','Fá♯','Sol','Sol♯','Lá','Lá♯','Si']
const notes:Note[]=Array.from({length:49},(_,i)=>{const midi=48+i,pc=midi%12,oct=Math.floor(midi/12)-1;return {label:ptNames[pc]+oct,midi,name:pitchNames[pc]+oct}})
const groups=['Todos','Teclas','Cordas','Madeiras','Metais','Percussão melódica','Percussão real']
export default function Instruments({onNote}:{onNote:(buffer:AudioBuffer,name:string,laneName:string,group:string)=>void}){
 const [group,setGroup]=useState('Todos')
 const [search,setSearch]=useState('')
 const [selectedId,setSelectedId]=useState(allInstruments[0].id)
 const [info,setInfo]=useState('Pressione e segure uma nota; solte para registrar sua duração.')
 const [pressed,setPressed]=useState<string[]>([])
 const ctxRef=useRef<AudioContext|null>(null)
 const held=useRef<Map<number,Held>>(new Map())
 const chordRef=useRef('')
 const mounted=useRef(true)
 const instrument=allInstruments.find(x=>x.id===selectedId)??allInstruments[0]
 const choices=useMemo(()=>allInstruments.filter(x=>(group==='Todos'||x.category===group)&&x.name.toLowerCase().includes(search.trim().toLowerCase())),[group,search])
 const activeKeys=()=>setPressed([...held.current.values()].filter(x=>!x.released).map(x=>x.key))
 async function press(e:React.PointerEvent<HTMLButtonElement>,note:Note){
  if(e.button!==0&&e.pointerType==='mouse')return
  e.preventDefault()
  const chosen=instrument
  if(held.current.has(e.pointerId))return
  if(held.current.size===0)chordRef.current=crypto.randomUUID()
  const key=chosen.id+':'+note.midi
  const item:Held={key,instrument:chosen,note,group:chordRef.current,down:performance.now(),released:false}
  held.current.set(e.pointerId,item)
  activeKeys()
  try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}
  const ctx=ctxRef.current??new AudioContext();ctxRef.current=ctx
  try{
   await ctx.resume()
   const sample=await loadInstrument(ctx,chosen,note.midi)
   if(!mounted.current)return
   // The captured pointer can be released while the first sample is downloading.
   if(!item.released){
    item.voice=startVoice(ctx,sample,ctx.currentTime+.01,.65)
    if(chosen.kind==='percussion'){
     // Percussion is a one-shot, but keeps its natural decay.
     item.voice.end(ctx.currentTime+Math.min(.65,sample.buffer.duration/sample.rate*.85))
    }
   }
   const finalize=async()=>{
    const seconds=Math.max(.13,Math.min(10,(item.released?itemDuration.get(item)??.22:(performance.now()-item.down)/1000)))
    const audio=await renderNote(ctx,sample,seconds)
    if(mounted.current){onNote(audio,note.label,chosen.name,item.group);setInfo(chosen.name+' · '+note.label+' adicionada ('+seconds.toFixed(2)+' s).')}
   }
   itemFinalizers.set(item,finalize)
   if(item.released)void finalize()
  }catch{
   if(mounted.current)setInfo('Falha ao carregar a gravação real. Confira a internet e tente de novo.')
   itemFinalizers.delete(item)
  }
 }
 // Each press has independent ADSR/release, enabling chords without cancelling prior notes.
 const itemFinalizers=useRef(new WeakMap<Held,()=>Promise<void>>()).current
 const itemDuration=useRef(new WeakMap<Held,number>()).current
 function release(pointerId:number){
  const item=held.current.get(pointerId)
  if(!item||item.released)return
  item.released=true
  itemDuration.set(item,Math.max(.13,Math.min(10,(performance.now()-item.down)/1000)))
  item.voice?.end()
  held.current.delete(pointerId)
  activeKeys()
  const fn=itemFinalizers.get(item)
  if(fn)void fn()
 }
 function releaseAll(){
  for(const id of [...held.current.keys()])release(id)
 }
 useEffect(()=>{
  mounted.current=true
  const up=(e:PointerEvent)=>release(e.pointerId)
  const blur=()=>releaseAll()
  const stop=()=>{for(const item of held.current.values())item.voice?.end();releaseAll()}
  window.addEventListener('pointerup',up)
  window.addEventListener('pointercancel',up)
  window.addEventListener('blur',blur)
  window.addEventListener('misterforge:stop-preview',stop)
  return()=>{mounted.current=false;releaseAll();window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up);window.removeEventListener('blur',blur);window.removeEventListener('misterforge:stop-preview',stop);void ctxRef.current?.close()}
 },[])
 return <section className="instrumentPanel">
  <div className="instrumentHeader"><div><h3>🎹 Escolha seu instrumento</h3><p>Segure a tecla para sustentar. Solte para finalizar a nota. Segure várias para fazer acordes.</p></div><span className="instrumentBadge">Sons reais · CC0</span></div>
  <div className="instrumentTabs">{groups.map(g=><button key={g} type="button" className={g===group?'active':''} onClick={()=>setGroup(g)}>{g}</button>)}</div>
  <div className="instrumentSelectRow">
   <input aria-label="Buscar instrumento" placeholder="Buscar instrumento…" value={search} onChange={e=>setSearch(e.target.value)}/>
   <select aria-label="Escolher instrumento" value={choices.some(x=>x.id===instrument.id)?selectedId:''} onChange={e=>{releaseAll();setSelectedId(e.target.value);setInfo('Agora segure uma tecla para tocar.')}}>
    {!choices.some(x=>x.id===instrument.id)&&<option value="">Escolha um instrumento</option>}
    {choices.map(x=><option key={x.id} value={x.id}>{x.icon} {x.name}</option>)}
   </select>
  </div>
  <p className="instrumentCurrent">{instrument.icon} <strong>{instrument.name}</strong> · {instrument.category}</p>
  {instrument.kind==='percussion'?
   <div className="instrumentKeys percussion"><button onPointerDown={e=>void press(e,{label:'Golpe',name:'C4',midi:60})} onPointerUp={e=>release(e.pointerId)} onPointerCancel={e=>release(e.pointerId)}>🥁 Tocar {instrument.name}</button></div>
  :<div className="instrumentKeys sampledKeyboard">{notes.map(note=><button key={note.midi} type="button" className={(note.name.includes('#')?'blackKey ':'')+(pressed.includes(instrument.id+':'+note.midi)?'heldKey':'')} onPointerDown={e=>void press(e,note)} onPointerUp={e=>release(e.pointerId)} onPointerCancel={e=>release(e.pointerId)} title={note.name+' — pressione e segure'}>{note.label}</button>)}</div>}
  <p className="hint" role="status">{info}</p>
  <p className="hint">Instrumentos de sopro e cordas sustentam a nota com loop e soltura suave. Piano, harpa e percussões preservam a queda natural do som. Gravações reais da <a href="https://github.com/sgossner/VSCO-2-CE" target="_blank" rel="noreferrer">VSCO 2 Community Edition</a>.</p>
 </section>
}
