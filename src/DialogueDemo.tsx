import {exportDialogueZip} from './exportDialogueZip'
import {useEffect,useRef,useState} from 'react'
import {allInstruments,type SampleInstrument} from './vscoCatalog'
import {loadInstrument} from './instrumentAudio'
import './DialogueDemo.css'

export type PerfilVoz='glockenspiel'|'xilofone'|'marimba'
const config:Record<PerfilVoz,{name:string;notes:number[];volume:number}>={
 glockenspiel:{name:'Glockenspiel',notes:[84,86,88],volume:.27},
 xilofone:{name:'Xilofone',notes:[79,81,84],volume:.30},
 marimba:{name:'Marimba',notes:[60,62,64],volume:.32}
}
type SampleReady=Awaited<ReturnType<typeof loadInstrument>>
export class DialogueBlips{
 private ctx:AudioContext|null=null
 private samples=new Map<string,SampleReady>()
 private pending=new Map<string,Promise<SampleReady>>()
 private active=new Set<{source:AudioBufferSourceNode;gain:GainNode}>()
 async unlock(){this.ctx??=new AudioContext();await this.ctx.resume()}
 async prepare(profile:PerfilVoz){
  await this.unlock()
  const entry=config[profile]
  const instrument=allInstruments.find(i=>i.name===entry.name)
  if(!instrument)throw new Error('Instrumento não encontrado: '+entry.name)
  await Promise.all(entry.notes.map(note=>this.load(profile,note,instrument)))
 }
 private async load(profile:PerfilVoz,note:number,instrument:SampleInstrument){
  const key=profile+':'+note
  if(this.samples.has(key))return this.samples.get(key)!
  let request=this.pending.get(key)
  if(!request){
   request=loadInstrument(this.ctx!,instrument,note)
   this.pending.set(key,request)
  }
  try{const result=await request;this.samples.set(key,result);return result}
  finally{this.pending.delete(key)}
 }
 blip(profile:PerfilVoz){
  const ctx=this.ctx
  if(!ctx||ctx.state!=='running')return
  const entry=config[profile],note=entry.notes[Math.floor(Math.random()*entry.notes.length)]
  const sample=this.samples.get(profile+':'+note)
  if(!sample)return
  const start=ctx.currentTime,duration=.08+Math.random()*.05
  const source=ctx.createBufferSource(),gain=ctx.createGain()
  source.buffer=sample.buffer
  source.playbackRate.value=sample.rate
  source.connect(gain);gain.connect(ctx.destination)
  gain.gain.setValueAtTime(0,start)
  gain.gain.linearRampToValueAtTime(entry.volume,start+.007)
  gain.gain.setValueAtTime(entry.volume,start+duration-.035)
  gain.gain.linearRampToValueAtTime(0,start+duration)
  const voice={source,gain};this.active.add(voice)
  source.onended=()=>{this.active.delete(voice);source.disconnect();gain.disconnect()}
  source.start(start);source.stop(start+duration+.005)
 }
 stop(){
  const now=this.ctx?.currentTime??0
  for(const voice of this.active){
   try{
    voice.gain.gain.cancelScheduledValues(now)
    voice.gain.gain.setValueAtTime(voice.gain.gain.value,now)
    voice.gain.gain.linearRampToValueAtTime(0,now+.008)
    voice.source.stop(now+.01)
   }catch{}
  }
  this.active.clear()
 }
 async close(){this.stop();await this.ctx?.close();this.ctx=null;this.samples.clear();this.pending.clear()}
}
export interface CaixaDialogoProps {
 texto:string
 perfilVoz:PerfilVoz
 velocidadeMs?:number
 onComplete?:()=>void
 nomeNPC?:string
 engine:DialogueBlips
}
export function CaixaDialogo({texto,perfilVoz,velocidadeMs=45,onComplete,nomeNPC='Personagem',engine}:CaixaDialogoProps){
 const chars=Array.from(texto)
 const [count,setCount]=useState(0)
 const timer=useRef<ReturnType<typeof setTimeout>|null>(null)
 const index=useRef(0),done=useRef(false),complete=useRef(onComplete)
 complete.current=onComplete
 useEffect(()=>{
  let alive=true
  index.current=0;done.current=false;setCount(0)
  const finish=()=>{
   if(!alive||done.current)return
   done.current=true
   complete.current?.()
  }
  const tick=()=>{
   if(!alive||done.current)return
   const char=chars[index.current]
   if(char===undefined){finish();return}
   index.current++;setCount(index.current)
   if(!/[\s\p{P}\p{S}]/u.test(char))engine.blip(perfilVoz)
   const delay=Math.max(10,velocidadeMs)+(/[,.!?]/.test(char)?150:0)
   if(index.current===chars.length)timer.current=setTimeout(finish,delay)
   else timer.current=setTimeout(tick,delay)
  }
  timer.current=setTimeout(tick,Math.max(10,velocidadeMs))
  return()=>{alive=false;if(timer.current!==null)clearTimeout(timer.current);timer.current=null;engine.stop()}
 },[texto,perfilVoz,velocidadeMs,engine])
 function reveal(){
  if(done.current)return
  if(timer.current!==null)clearTimeout(timer.current)
  timer.current=null;engine.stop();index.current=chars.length
  setCount(chars.length);done.current=true;complete.current?.()
 }
 return <div className="brasaDialogue" role="button" tabIndex={0} aria-label={'Diálogo de '+nomeNPC+'. Clique para completar.'} onClick={reveal} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();reveal()}}}>
  <strong className="brasaDialogueName">{nomeNPC}</strong>
  <div className="brasaDialogueText" aria-label={texto}>{chars.slice(0,count).join('')}{count<chars.length&&<span aria-hidden="true" className="brasaCaret">▌</span>}</div>
  <small className="brasaDialogueHint">{count===chars.length?'▼ Próxima fala':'Clique para completar'}</small>
 </div>
}
const falas:{npc:string;profile:PerfilVoz;text:string}[]=[
 {npc:'Bento, o Padeiro',profile:'xilofone',text:'Bom dia! O forno está quentinho. Vamos preparar os pães?'},
 {npc:'Lia, a Cliente',profile:'glockenspiel',text:'Oba! Que cheiro gostoso... Quero dois pãezinhos, por favor!'},
 {npc:'Seu Ambrósio',profile:'marimba',text:'Ah, meu jovem... Um bom pão precisa de tempo e carinho.'}
]
function exportDialogues(){
 const payload={
  format:'brasapao-dialogue',version:1,
  velocidadeMs:45,
  perfis:Object.fromEntries(Object.entries(config).map(([id,v])=>[id,{instrumento:v.name,notas:v.notes,volume:v.volume}])),
  falas:falas.map(f=>({nomeNPC:f.npc,perfilVoz:f.profile,texto:f.text}))
 }
 const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'})
 const url=URL.createObjectURL(blob)
 const anchor=document.createElement('a')
 anchor.href=url;anchor.download='brasapao-dialogos.json'
 document.body.appendChild(anchor);anchor.click();anchor.remove()
 setTimeout(()=>URL.revokeObjectURL(url),1000)
}
export default function DialogueDemo(){
 const engine=useRef<DialogueBlips>(new DialogueBlips()).current
 const [ready,setReady]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState('')
 const [line,setLine]=useState(0),[finished,setFinished]=useState(false)
 const [zipBusy,setZipBusy]=useState(false),[zipStatus,setZipStatus]=useState('')
 const item=falas[line]
 useEffect(()=>()=>{void engine.close()},[engine])
 async function begin(){
  setBusy(true);setError('')
  try{await Promise.all((['xilofone','glockenspiel','marimba'] as const).map(p=>engine.prepare(p)));setReady(true)}
  catch(e){setError(e instanceof Error?e.message:'Não foi possível carregar os samples.')}
  finally{setBusy(false)}
 }
 async function downloadZip(){
  setZipBusy(true);setZipStatus('Preparando exportação…')
  try{await exportDialogueZip(setZipStatus)}
  catch(error){setZipStatus('Falha na exportação: '+(error instanceof Error?error.message:'erro inesperado'))}
  finally{setZipBusy(false)}
 }
 function next(){engine.stop();setFinished(false);setLine(i=>(i+1)%falas.length)}
 return <section className="brasaDemo">
  <h2>🥐 BrasaPão — Vozes dos personagens</h2>
  <p>Não é narração nem música: cada letra faz um toque bem curto do instrumento real do NPC. Espaços e pontuação ficam silenciosos.</p>
  <button className="primary" type="button" onClick={exportDialogues}>⬇ Exportar diálogos (JSON)</button>
  <button className="primary" type="button" disabled={zipBusy} onClick={()=>void downloadZip()}>{zipBusy?'Preparando ZIP…':'⬇ Exportar para jogo (ZIP completo)'}</button>
  {zipStatus&&<p role="status">{zipStatus}</p>}
  <div className="brasaVoiceChips"><span>✨ Glockenspiel · C6 D6 E6</span><span>🎶 Xilofone · G5 A5 C6</span><span>🌿 Marimba · C4 D4 E4</span></div>
  {!ready?<div className="brasaStart"><button className="primary" disabled={busy} onClick={()=>void begin()}>{busy?'Carregando instrumentos…':'▶ Experimentar diálogo'}</button>{error&&<p role="alert">{error}</p>}</div>:
  <><CaixaDialogo key={line} texto={item.text} perfilVoz={item.profile} nomeNPC={item.npc} engine={engine} onComplete={()=>setFinished(true)}/><button className="primary" onClick={next} disabled={!finished}>Próxima fala →</button></>}
  <p className="hint">Samples acústicos do catálogo VSCO 2 Community Edition (CC0). O áudio começa após clicar em Experimentar diálogo.</p>
 </section>
}
