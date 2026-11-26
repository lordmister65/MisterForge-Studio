import {exportDialogueZip,exportUnityDialogueBlipsZip} from './exportDialogueZip'
import {useEffect,useRef,useState} from 'react'
import {allInstruments,type SampleInstrument} from './vscoCatalog'
import {loadInstrument} from './instrumentAudio'
import type {LibrarySong} from './scoreEditor'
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
export type DialogueLine={npc:string;profile:PerfilVoz;text:string}
const defaultFalas:DialogueLine[]=[
 {npc:'Bento, o Padeiro',profile:'xilofone',text:'Bom dia! O forno está quentinho. Vamos preparar os pães?'},
 {npc:'Lia, a Cliente',profile:'glockenspiel',text:'Oba! Que cheiro gostoso... Quero dois pãezinhos, por favor!'},
 {npc:'Seu Ambrósio',profile:'marimba',text:'Ah, meu jovem... Um bom pão precisa de tempo e carinho.'}
]
function exportDialogues(falas:DialogueLine[],velocidadeMs:number){
 const payload={
  format:'brasapao-dialogue',version:1,
  velocidadeMs,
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
export default function DialogueDemo({onEditSounds,editing=false}:{onEditSounds:(song:LibrarySong)=>void|Promise<void>;editing?:boolean}){
 const engine=useRef<DialogueBlips>(new DialogueBlips()).current
 const [ready,setReady]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState('')
 const [falas,setFalas]=useState<DialogueLine[]>(()=>defaultFalas.map(f=>({...f})))
 const [velocidadeMs,setVelocidadeMs]=useState(45)
 const [line,setLine]=useState(0),[finished,setFinished]=useState(false)
 const [zipBusy,setZipBusy]=useState(false),[zipStatus,setZipStatus]=useState('')
 const [unityBusy,setUnityBusy]=useState(false),[unityStatus,setUnityStatus]=useState('')
 const item=falas[line]
 const editorRef=useRef<HTMLDivElement|null>(null)
 function editSounds(){
  const profiles=Object.values(config)
  const notes=profiles.flatMap((profile,group)=>profile.notes.map((midi,i)=>({instrument:profile.name,midi,start:group*1.5+i*.35,duration:.11,gain:profile.volume})))
  const song:LibrarySong={id:'brasapao-dialogue-blips',title:'BrasaPão — Sons das letras',type:'Efeitos de diálogo',subtitle:'Três instrumentos para NPCs',description:'Amostras dos blips de diálogo',emoji:'💬',bpm:120,duration:5,instruments:profiles.map(p=>p.name),score:notes,sections:[{name:'Glockenspiel',description:'Voz alegre',at:0},{name:'Xilofone',description:'Voz amigável',at:1.5},{name:'Marimba',description:'Voz calma',at:3}]}
  void onEditSounds(song)
 }
 useEffect(()=>()=>{void engine.close()},[engine])
 async function begin(){
  setBusy(true);setError('')
  try{await Promise.all((['xilofone','glockenspiel','marimba'] as const).map(p=>engine.prepare(p)));setReady(true)}
  catch(e){setError(e instanceof Error?e.message:'Não foi possível carregar os samples.')}
  finally{setBusy(false)}
 }
 async function downloadZip(){
  setZipBusy(true);setZipStatus('Preparando exportação…')
  try{await exportDialogueZip(setZipStatus,{falas:falas.map(f=>({nomeNPC:f.npc,perfilVoz:f.profile,texto:f.text})),velocidadeMs})}
  catch(error){setZipStatus('Falha na exportação: '+(error instanceof Error?error.message:'erro inesperado'))}
  finally{setZipBusy(false)}
 }
 async function downloadUnity(){
  setUnityBusy(true);setUnityStatus('Preparando os nove sons para Unity…')
  try{await exportUnityDialogueBlipsZip(setUnityStatus)}
  catch(error){setUnityStatus('Falha: '+(error instanceof Error?error.message:'erro inesperado'))}
  finally{setUnityBusy(false)}
 }
 function next(){engine.stop();setFinished(false);setLine(i=>(i+1)%falas.length)}
 function edit(patch:Partial<DialogueLine>){engine.stop();setFinished(false);setFalas(current=>current.map((f,i)=>i===line?{...f,...patch}:f))}
 function addLine(){engine.stop();setFinished(false);setFalas(current=>[...current,{npc:'Novo personagem',profile:'xilofone',text:'Olá!'}]);setLine(falas.length)}
 function removeLine(){if(falas.length===1)return;engine.stop();setFinished(false);setFalas(current=>current.filter((_,i)=>i!==line));setLine(0)}
 return <section className="brasaDemo">
  <h2>🥐 BrasaPão — Vozes dos personagens</h2>
  <p>Não é narração nem música: cada letra faz um toque bem curto do instrumento real do NPC. Espaços e pontuação ficam silenciosos.</p>
  <div className="brasaTopActions"><button className="primary" type="button" onClick={()=>editorRef.current?.scrollIntoView({behavior:"smooth",block:"start"})}>✏️ Editar diálogos no estúdio</button><button className="primary" type="button" disabled={editing} onClick={editSounds}>{editing?"Preparando instrumentos…":"🎹 Editar sons no estúdio"}</button></div>
  <p className="hint">Editar sons abre as nove notas dos instrumentos na linha do tempo musical. Alterações nessa linha do tempo não modificam automaticamente os blips do ZIP; para exportar um perfil modificado, será necessária uma integração adicional.</p>
  <button className="primary" type="button" disabled={unityBusy} onClick={()=>void downloadUnity()}>{unityBusy?'Preparando sons para Unity…':'⬇ Exportar sons para Unity (ZIP sem falas)'}</button>
  {unityStatus&&<p role="status">{unityStatus}</p>}
  <button className="primary" type="button" onClick={()=>exportDialogues(falas,velocidadeMs)}>⬇ Exportar diálogos (JSON)</button>
  <button className="primary" type="button" disabled={zipBusy} onClick={()=>void downloadZip()}>{zipBusy?'Preparando ZIP…':'⬇ Exportar para jogo (ZIP completo)'}</button>
  {zipStatus&&<p role="status">{zipStatus}</p>}
  <div ref={editorRef} className="brasaEditor"><h3>✏️ Editar diálogo no estúdio</h3><p>Edite a fala, o personagem e o instrumento. As alterações serão usadas no JSON e no ZIP.</p><label>Fala<select value={line} onChange={e=>{engine.stop();setFinished(false);setLine(Number(e.target.value))}}>{falas.map((f,i)=><option key={i} value={i}>{i+1} — {f.npc}</option>)}</select></label><label>Nome do NPC<input value={item.npc} maxLength={100} onChange={e=>edit({npc:e.target.value})}/></label><label>Instrumento<select value={item.profile} onChange={e=>edit({profile:e.target.value as PerfilVoz})}><option value="xilofone">Xilofone</option><option value="glockenspiel">Glockenspiel</option><option value="marimba">Marimba</option></select></label><label>Texto<textarea rows={3} maxLength={2000} value={item.text} onChange={e=>edit({text:e.target.value})}/></label><label>Velocidade (ms/letra)<input type="number" min={10} max={300} value={velocidadeMs} onChange={e=>setVelocidadeMs(Math.max(10,Math.min(300,Number(e.target.value)||45)))}/></label><div className="brasaEditorActions"><button type="button" onClick={addLine}>＋ Adicionar fala</button><button type="button" disabled={falas.length===1} onClick={removeLine}>Excluir fala</button></div></div>
  <div className="brasaVoiceChips"><span>✨ Glockenspiel · C6 D6 E6</span><span>🎶 Xilofone · G5 A5 C6</span><span>🌿 Marimba · C4 D4 E4</span></div>
  {!ready?<div className="brasaStart"><button className="primary" disabled={busy} onClick={()=>void begin()}>{busy?'Carregando instrumentos…':'▶ Experimentar diálogo'}</button>{error&&<p role="alert">{error}</p>}</div>:
  <><CaixaDialogo key={line+'-'+item.text+'-'+item.profile+'-'+velocidadeMs} texto={item.text} perfilVoz={item.profile} velocidadeMs={velocidadeMs} nomeNPC={item.npc} engine={engine} onComplete={()=>setFinished(true)}/><button className="primary" onClick={next} disabled={!finished}>Próxima fala →</button></>}
  <p className="hint">Samples acústicos do catálogo VSCO 2 Community Edition (CC0). O áudio começa após clicar em Experimentar diálogo.</p>
 </section>
}
