import {useEffect,useMemo,useRef,useState} from 'react'
import Instruments from './Instruments'
import DialogueDemo from './DialogueDemo'
import MedievalDemo from './MedievalDemo'
import {prepareSongForEditor,type LibrarySong} from './scoreEditor'
import type {ScoreSection} from './medievalScore'

type Lane={id:string,name:string,volume:number,mute:boolean,solo:boolean,color:string}
type Clip={id:string,laneId:string,name:string,buffer:AudioBuffer,start:number,gain:number,duration?:number,rate?:number,loop?:boolean,loopStart?:number,loopEnd?:number,section?:string}
type ContextMenu={laneId:string,x:number,y:number}|null
const colors=['#aa86f6','#63bad6','#eb9bbd','#9bc783','#e9bb6c','#86a8ff']
const sec=(n:number)=>Math.max(0,n).toFixed(1)+'s'
const uid=()=>crypto.randomUUID()
const clamp=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,n))

function save(blob:Blob,name:string){
 const url=URL.createObjectURL(blob),link=document.createElement('a')
 link.href=url;link.download=name;link.click()
 setTimeout(()=>URL.revokeObjectURL(url),20000)
}
function wav(b:AudioBuffer){
 const channels=Math.min(2,b.numberOfChannels),length=b.length
 const arr=new ArrayBuffer(44+length*channels*2),v=new DataView(arr)
 let p=0
 const txt=(s:string)=>{for(const c of s)v.setUint8(p++,c.charCodeAt(0))}
 const u16=(x:number)=>{v.setUint16(p,x,true);p+=2}
 const u32=(x:number)=>{v.setUint32(p,x,true);p+=4}
 txt('RIFF');u32(arr.byteLength-8);txt('WAVEfmt ');u32(16);u16(1);u16(channels)
 u32(b.sampleRate);u32(b.sampleRate*channels*2);u16(channels*2);u16(16)
 txt('data');u32(arr.byteLength-44)
 for(let i=0;i<length;i++)for(let c=0;c<channels;c++){
  const x=clamp(b.getChannelData(c)[i],-1,1)
  v.setInt16(p,x<0?x*32768:x*32767,true);p+=2
 }
 return new Blob([arr],{type:'audio/wav'})
}
type Scheduled={source:AudioBufferSourceNode;gain:GainNode;laneId:string;clipGain:number}
function clipLength(c:Clip){return c.duration??c.buffer.duration}
function playGraph(ctx:AudioContext|OfflineAudioContext,lanes:Lane[],clips:Clip[],at:number,speed:number):Scheduled[]{
 const solo=lanes.some(l=>l.solo&&!l.mute),scheduled:Scheduled[]=[]
 for(const clip of clips){
  const lane=lanes.find(l=>l.id===clip.laneId)
  if(!lane||lane.mute||(solo&&!lane.solo))continue
  const when=clip.start/speed,now=at/speed
  const elapsed=Math.max(0,now-when)
  const length=clipLength(clip)
  if(elapsed>=length-.002)continue
  const src=ctx.createBufferSource(),gain=ctx.createGain()
  src.buffer=clip.buffer
  src.playbackRate.value=clip.rate??1
  if(clip.loop&&clip.loopEnd&&clip.loopEnd>clip.loopStart!){
   src.loop=true;src.loopStart=clip.loopStart??0;src.loopEnd=clip.loopEnd
  }
  gain.gain.value=clip.gain*lane.volume
  src.connect(gain);gain.connect(ctx.destination)
  const startTime=ctx.currentTime+Math.max(0,when-now)
  const sourceOffset=elapsed*src.playbackRate.value
  let offset=sourceOffset
  if(src.loop&&src.loopEnd>src.loopStart&&offset>=src.loopEnd){
   offset=src.loopStart+(offset-src.loopStart)%(src.loopEnd-src.loopStart)
  }
  if(!src.loop&&offset>=clip.buffer.duration)continue
  src.start(startTime,offset)
  // Defined note durations are independent of the full length of a sample.
  if(clip.duration!==undefined){
   const remaining=length-elapsed
   const fade=Math.min(.12,remaining*.35)
   const stopAt=startTime+remaining
   gain.gain.setValueAtTime(clip.gain*lane.volume,Math.max(startTime,stopAt-fade))
   gain.gain.linearRampToValueAtTime(0,stopAt)
   src.stop(stopAt+.012)
  }
  scheduled.push({source:src,gain,laneId:lane.id,clipGain:clip.gain})
 }
 return scheduled
}
export default function App(){
 const [lanes,setLanes]=useState<Lane[]>([])
 const [clips,setClips]=useState<Clip[]>([])
 const [cursor,setCursor]=useState(0)
 const [zoom,setZoom]=useState(56)
 const [bpm,setBpm]=useState(120)
 const [projectTitle,setProjectTitle]=useState('Minha música')
 const [projectSections,setProjectSections]=useState<ScoreSection[]>([])
 const [noteInstrument,setNoteInstrument]=useState('Todos')
 const [notePage,setNotePage]=useState(0)
 const [playing,setPlaying]=useState(false)
 const [busy,setBusy]=useState(false)
 const [importProgress,setImportProgress]=useState(0)
 const [message,setMessage]=useState('Escolha um instrumento e toque uma nota para começar.')
 const [activeTab,setActiveTab]=useState<'compor'|'medieval'|'dialogos'>('medieval')
 const [menu,setMenu]=useState<ContextMenu>(null)
 const [dragOverLane,setDragOverLane]=useState<string|null>(null)
 const ctxRef=useRef<AudioContext|null>(null)
 const timelineRef=useRef<HTMLDivElement|null>(null)
 const sources=useRef<Scheduled[]>([])
 const frame=useRef(0),started=useRef(0)
 const loadRef=useRef<AbortController|null>(null)
 const laneIds=useRef<Map<string,string>>(new Map())
 const chordStarts=useRef<Map<string,number>>(new Map())
 const cursorRef=useRef(0)
 const drag=useRef<{id:string,x:number,y:number,original:number,fromLane:string,moved:boolean,targetLane:string|null}|null>(null)
 const speed=bpm/120
 const total=Math.max(0,...clips.map(c=>c.start+clipLength(c)*speed))
 const duration=Math.max(12,total+3,cursor+3)
 const width=Math.max(730,Math.ceil(duration*zoom))
 const rulerStep=zoom>=65?2:zoom>=40?4:8
 const ruler=Array.from({length:Math.ceil(duration/rulerStep)+1},(_,i)=>i*rulerStep)
 const laneClipMap=useMemo(()=>{const map=new Map<string,Clip[]>();for(const clip of clips){let row=map.get(clip.laneId);if(!row){row=[];map.set(clip.laneId,row)}row.push(clip)}return map},[clips])
 const groupedInstrumentNames=useMemo(()=>[...new Set(lanes.map(l=>l.name.replace(/ · voz \d+$/,'')))],[lanes])
 const noteRows=useMemo(()=>clips.filter(c=>noteInstrument==='Todos'||lanes.find(l=>l.id===c.laneId)?.name.replace(/ · voz \d+$/,'')===noteInstrument).slice().sort((a,b)=>a.start-b.start),[clips,lanes,noteInstrument])
 const maxNotePage=Math.max(0,Math.ceil(noteRows.length/20)-1)
 const visibleNoteRows=noteRows.slice(Math.min(notePage,maxNotePage)*20,(Math.min(notePage,maxNotePage)+1)*20)
 cursorRef.current=cursor

 function stop(){
  for(const item of sources.current){try{item.source.stop()}catch{}}
  sources.current=[]
  cancelAnimationFrame(frame.current);setPlaying(false)
 }
 function onInstrument(buffer:AudioBuffer,name:string,laneName:string,group:string){
  stop();setMenu(null)
  let id=laneIds.current.get(laneName)
  if(!id){id=uid();laneIds.current.set(laneName,id)}
  const laneId=id
  setLanes(ls=>ls.some(l=>l.id===laneId)?ls:[...ls,{id:laneId,name:laneName,volume:1,mute:false,solo:false,color:colors[ls.length%colors.length]}])
  setClips(cs=>{
   const lastEnd=cs.reduce((n,c)=>c.laneId===laneId?Math.max(n,c.start+clipLength(c)*speed):n,0)
   let start=chordStarts.current.get(group)
   if(start===undefined){
    start=Math.max(cursorRef.current,lastEnd)
    chordStarts.current.set(group,start)
   }
   setMessage(name+' adicionada em '+laneName+'. Clique na nota para excluir ou arraste para mover.')
   return [...cs,{id:uid(),laneId,name,buffer,start,gain:1}]
  })
 }
 async function editLibrarySong(song:LibrarySong){
  if(busy)return
  if(clips.length&&!window.confirm('Abrir "'+song.title+'" no editor? Isso substituirá as faixas atuais. Exporte sua música antes, se quiser guardá-la.'))return
  loadRef.current?.abort()
  const controller=new AbortController()
  loadRef.current=controller
  stop()
  window.dispatchEvent(new Event('misterforge:stop-preview'))
  setBusy(true);setImportProgress(0)
  setMessage('Baixando os instrumentos reais de '+song.title+'…')
  try{
   const audio=ctxRef.current??new AudioContext()
   ctxRef.current=audio
   const prepared=await prepareSongForEditor(audio,song,(done,total)=>{
    if(!controller.signal.aborted){setImportProgress(Math.round(done/total*100));setMessage('Preparando samples: '+done+' de '+total)}
   },controller.signal)
   if(controller.signal.aborted)return
   const songSpeed=song.bpm/120
   const nextLanes:Lane[]=[]
   const nextClips:Clip[]=[]
   // Separate overlapping voices of the same instrument into distinct lanes,
   // so that simultaneous chord notes remain visible and editable.
   const voices=new Map<string,{id:string;until:number}[]>()
   for(const event of prepared){
    let voiceList=voices.get(event.instrument)
    if(!voiceList){voiceList=[];voices.set(event.instrument,voiceList)}
    let voice=voiceList.find(v=>v.until<=event.start+.001)
    if(!voice){
     const id=uid()
     voice={id,until:0}
     voiceList.push(voice)
     nextLanes.push({id,name:event.instrument+(voiceList.length>1?' · voz '+voiceList.length:''),volume:1,mute:false,solo:false,color:colors[nextLanes.length%colors.length]})
    }
    voice.until=event.start+event.duration
    nextClips.push({
     id:uid(),laneId:voice.id,name:event.noteLabel,buffer:event.buffer,
     start:event.start*songSpeed,duration:event.duration,rate:event.rate,
     loop:event.loop,loopStart:event.loopStart,loopEnd:event.loopEnd,
     gain:event.gain,section:event.section
    })
   }
   setLanes(nextLanes);setClips(nextClips)
   laneIds.current.clear();chordStarts.current.clear()
   for(const [name,parts] of voices)if(parts.length)laneIds.current.set(name,parts[0].id)
   setBpm(song.bpm);setZoom(12);setCursor(0)
   setProjectTitle(song.title);setProjectSections(song.sections);setNoteInstrument('Todos');setNotePage(0)
   setActiveTab('compor')
   setMessage('"'+song.title+'" carregada! '+nextClips.length+' notas em '+nextLanes.length+' faixas. Arraste, edite e reproduza.')
  }catch(error){
   if(!controller.signal.aborted)setMessage('Falha ao abrir a música no editor: '+(error instanceof Error?error.message:'erro ao carregar as amostras'))
  }finally{
   if(loadRef.current===controller){setBusy(false);loadRef.current=null}
  }
 }
 function removeNote(id:string){
  stop();setClips(cs=>cs.filter(c=>c.id!==id))
  setMessage('Nota excluída. Você pode tocar outra para adicioná-la.')
 }
 function removeLane(id:string){
  const lane=lanes.find(l=>l.id===id)
  if(!lane)return
  stop();setMenu(null)
  setLanes(ls=>ls.filter(l=>l.id!==id))
  setClips(cs=>cs.filter(c=>c.laneId!==id))
  for(const [name,laneId] of laneIds.current){if(laneId===id)laneIds.current.delete(name)}
  setMessage('Faixa '+lane.name+' e suas notas excluídas.')
 }
 function addEmptyLane(){
  stop()
  const id=uid()
  setLanes(ls=>[...ls,{id,name:'Faixa '+(ls.length+1),volume:1,mute:false,solo:false,color:colors[ls.length%colors.length]}])
  setMessage('Nova faixa criada. Arraste uma nota para ela, mesmo que seja de outro instrumento.')
 }
 function changeLane(id:string,patch:Partial<Lane>){
  if(patch.volume!==undefined){
   // Live gain adjustment: no rescheduling, no note timing changes.
   const value=patch.volume
   for(const item of sources.current)if(item.laneId===id)
    item.gain.gain.setTargetAtTime(item.clipGain*value,item.gain.context.currentTime,.012)
  }else stop()
  setLanes(ls=>ls.map(l=>l.id===id?{...l,...patch}:l))
 }
 function startDrag(e:React.PointerEvent<HTMLButtonElement>,clip:Clip){
  if(e.button!==0)return
  e.preventDefault();e.stopPropagation()
  stop();setMenu(null)
  drag.current={id:clip.id,x:e.clientX,y:e.clientY,original:clip.start,fromLane:clip.laneId,moved:false,targetLane:null}
 }
 useEffect(()=>{
  // Resolve the destination from the actual row under the pointer. The note
  // itself remains in its source row until release, preventing lost pointer events.
  function laneAt(x:number,y:number){
   const row=document.elementFromPoint(x,y)?.closest<HTMLElement>('[data-lane-id]')
   return row?.dataset.laneId??null
  }
  function move(e:PointerEvent){
   const d=drag.current
   if(!d)return
   if(Math.hypot(e.clientX-d.x,e.clientY-d.y)>6)d.moved=true
   if(!d.moved)return
   d.targetLane=laneAt(e.clientX,e.clientY)
   setDragOverLane(d.targetLane)
   const pos=Math.max(0,Math.round((d.original+(e.clientX-d.x)/zoom)*10)/10)
   setClips(cs=>cs.map(c=>c.id===d.id?{...c,start:pos}:c))
  }
  function up(e:PointerEvent){
   const d=drag.current
   drag.current=null
   setDragOverLane(null)
   if(!d)return
   if(d.moved){
    const target=laneAt(e.clientX,e.clientY)??d.targetLane
    if(target&&target!==d.fromLane){
     setClips(cs=>cs.map(c=>c.id===d.id?{...c,laneId:target}:c))
     setMessage('Nota movida para outra faixa! Você pode alinhar ou sobrepor notas para tocar juntas.')
    }else setMessage('Nota reposicionada no tempo. Arraste para cima ou para baixo para mudar de faixa.')
    return
   }
   removeNote(d.id)
  }
  window.addEventListener('pointermove',move)
  window.addEventListener('pointerup',up)
  window.addEventListener('pointercancel',up)
  return()=>{window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up)}
 },[zoom])
 useEffect(()=>()=>{for(const s of sources.current){try{s.source.stop()}catch{}}cancelAnimationFrame(frame.current);void ctxRef.current?.close()},[])
 useEffect(()=>{
  if(!menu)return
  const close=()=>setMenu(null)
  window.addEventListener('pointerdown',close)
  window.addEventListener('keydown',close)
  return()=>{window.removeEventListener('pointerdown',close);window.removeEventListener('keydown',close)}
 },[menu])
 function play(){
  if(playing){stop();return}
  if(!clips.length)return
  window.dispatchEvent(new Event('misterforge:stop-preview'))
  const ctx=ctxRef.current??new AudioContext();ctxRef.current=ctx
  void ctx.resume()
  const at=cursor>=total?0:cursor
  started.current=ctx.currentTime-at/speed
  // Schedule only the coming 1.8 seconds; long songs contain thousands
  // of notes and must not create all of their Web Audio nodes up front.
  const pending=clips.filter(c=>c.start+clipLength(c)*speed>at).sort((a,b)=>a.start-b.start)
  let next=0,lastDisplay=0
  setPlaying(true)
  function tick(){
   const t=(ctx.currentTime-started.current)*speed
   const horizon=t+1.8*speed
   const batch:Clip[]=[]
   while(next<pending.length&&pending[next].start<=horizon)batch.push(pending[next++])
   if(batch.length){
    const active=playGraph(ctx,lanes,batch,t,speed)
    for(const item of active){
     sources.current.push(item)
     item.source.onended=()=>{
      item.source.disconnect();item.gain.disconnect()
      sources.current=sources.current.filter(s=>s!==item)
     }
    }
   }
   if(ctx.currentTime-lastDisplay>=.08){setCursor(Math.min(total,t));lastDisplay=ctx.currentTime}
   if(t>=total+.5*speed){stop();setCursor(0)}
   else frame.current=requestAnimationFrame(tick)
  }
  tick()
 }
 async function exportAudio(){
  if(!clips.length||busy)return
  window.dispatchEvent(new Event('misterforge:stop-preview'))
  stop();setBusy(true);setMessage('Preparando sua música em WAV…')
  try{
   const duration=Math.min(1800,total/speed+1)
   const offline=new OfflineAudioContext(2,Math.ceil(duration*44100),44100)
   playGraph(offline,lanes,clips,0,speed)
   const audio=await offline.startRendering()
   save(wav(audio),'MisterForge-Musica.wav')
   setMessage('Música exportada em WAV!')
  }catch{setMessage('Não foi possível exportar a música.')}
  finally{setBusy(false)}
 }
 function clearAll(){
  if(!clips.length)return
  if(!window.confirm('Excluir todas as faixas e notas desta música?'))return
  stop();setLanes([]);setClips([]);laneIds.current.clear();chordStarts.current.clear();setCursor(0)
  setProjectTitle('Minha música');setProjectSections([]);setNoteInstrument('Todos');setNotePage(0)
  setMessage('Projeto limpo. Escolha um instrumento para criar uma nova música.')
 }
 return <div className="studio musicStudio">
  <header className="studiohead">
   <div className="brand"><span className="brandmark">〽</span><div><strong>MisterForge <em>FX</em></strong><small>Crie sua música com instrumentos reais · grátis</small></div></div>
   <div className="headtools"><button onClick={clearAll} disabled={!clips.length}>Nova música</button><button className="primary" onClick={()=>void exportAudio()} disabled={!clips.length||busy}>{busy?'Exportando…':'⬇ Baixar música WAV'}</button></div>
  </header>
  <main className="musicContent">
   <nav className="musicMainTabs" aria-label="Áreas do estúdio"><button className={activeTab==='compor'?'active':''} onClick={()=>{stop();setActiveTab('compor')}}>🎹 Criar minha música</button><button className={activeTab==='medieval'?'active':''} onClick={()=>{stop();setActiveTab('medieval')}}>🎼 Biblioteca de músicas</button><button className={activeTab==='dialogos'?'active':''} onClick={()=>{stop();setActiveTab('dialogos')}}>💬 Diálogos BrasaPão</button></nav>
   {activeTab==='medieval'?<MedievalDemo onEdit={editLibrarySong} editing={busy} editProgress={importProgress} />:activeTab==='dialogos'?<DialogueDemo editing={busy} onEditSounds={editLibrarySong}/>:<>
   {busy&&<div className="importBanner" role="status">Preparando música para edição: {importProgress}%</div>}
   <div className="steps"><span><b>1</b> Escolha um instrumento</span><span><b>2</b> Toque as notas</span><span><b>3</b> Organize sua música</span><span><b>4</b> Baixe em WAV</span></div>
   <Instruments onNote={onInstrument}/>
   <section className="composition">
    <div className="workspacehead"><div><h2>🎼 {projectTitle}</h2><p>Arraste notas para os lados ou entre faixas. Notas alinhadas no tempo tocam juntas; notas em sequência tocam uma depois da outra.</p></div><div className="trackTools"><button type="button" onClick={addEmptyLane}>＋ Nova faixa</button><span className="musicCount">{lanes.length} faixas · {clips.length} notas</span></div></div>
    <div className="musicTransport"><button className="primary" onClick={play} disabled={!clips.length}>{playing?'■ Parar':'▶ Ouvir música'}</button><button onClick={()=>{stop();setCursor(0)}}>↶ Voltar ao início</button><span className="timer">{sec(cursor)}</span><label className="tempo">♩ Velocidade <input aria-label="Batidas por minuto" type="range" min="50" max="220" step="5" value={bpm} onChange={e=>{stop();setBpm(+e.target.value)}}/> <strong>{bpm} BPM</strong></label><button className="tempoReset" title="Voltar à velocidade padrão" onClick={()=>{stop();setBpm(120)}}>120 BPM</button><label className="zoom">Zoom <input type="range" min="8" max="100" value={zoom} onChange={e=>setZoom(+e.target.value)}/></label><span className="musicStatus" role="status">{message}</span></div>
    <div className="timelineScroll" ref={timelineRef} onContextMenu={e=>{if(!(e.target as HTMLElement).closest('.laneRow'))e.preventDefault()}}>
     <div className="timelineGrid" style={{width:width+194}}>
      <div className="rulerRow"><div className="trackHeader">Instrumentos</div><div className="timeRuler" style={{width}} onPointerDown={e=>{stop();const rect=e.currentTarget.getBoundingClientRect();setCursor(clamp((e.clientX-rect.left)/zoom,0,duration))}}>{ruler.map(t=><span className="tick" key={t} style={{left:t*zoom}}>{sec(t)}</span>)}</div></div>
      {lanes.map(lane=><div className={'laneRow '+(dragOverLane===lane.id?'laneDropTarget':'')} data-lane-id={lane.id} key={lane.id} onContextMenu={e=>{e.preventDefault();setMenu({laneId:lane.id,x:Math.min(e.clientX,window.innerWidth-185),y:Math.min(e.clientY,window.innerHeight-70)})}}>
       <div className="laneControls">
        <div className="laneTitle"><span className="laneDot" style={{background:lane.color}}/><strong title={lane.name}>{lane.name}</strong><button className="deleteLane" title={'Excluir faixa '+lane.name} aria-label={'Excluir faixa '+lane.name} onClick={()=>removeLane(lane.id)}>×</button></div>
        <div className="laneButtons"><button title="Silenciar faixa" className={lane.mute?'on':''} onClick={()=>changeLane(lane.id,{mute:!lane.mute})}>M</button><button title="Ouvir apenas esta faixa" className={lane.solo?'on':''} onClick={()=>changeLane(lane.id,{solo:!lane.solo})}>S</button><input title="Volume da faixa" aria-label={'Volume de '+lane.name} type="range" min="0" max="1.5" step=".05" value={lane.volume} onChange={e=>changeLane(lane.id,{volume:+e.target.value})}/></div>
       </div>
       <div className="laneCanvas" style={{width}} onPointerDown={e=>{if(e.target!==e.currentTarget)return;stop();const rect=e.currentTarget.getBoundingClientRect();setCursor(Math.max(0,Math.round((e.clientX-rect.left)/zoom*10)/10))}}>
        {(laneClipMap.get(lane.id)??[]).map(clip=><button key={clip.id} type="button" className="musicNote" style={{left:clip.start*zoom,width:Math.max(12,clipLength(clip)*speed*zoom),background:lane.color}} onPointerDown={e=>startDrag(e,clip)} title={clip.name+' — clique para excluir; arraste para outra faixa ou posição'}><span className="musicNoteName">♪ {clip.name}</span><span className="musicNoteDelete">×</span></button>)}
       </div>
      </div>)}
      {!lanes.length&&<div className="emptyStudio"><strong>Sua música começa aqui!</strong><p>Escolha um instrumento acima e toque uma nota. A primeira faixa será criada automaticamente.</p></div>}
      <div className="playHead" style={{left:194+cursor*zoom}}/>
     </div>
    </div>
    {projectSections.length>0&&<div className="songSectionNav"><strong>Ir para uma parte:</strong>{projectSections.map((part,i)=><button type="button" key={i} onClick={()=>{
     stop();const pos=part.at*speed;setCursor(pos)
     timelineRef.current?.scrollTo({left:Math.max(0,194+pos*zoom-65),behavior:'smooth'})
    }}>{part.name} · {sec(part.at)}</button>)}</div>}
    {clips.length>0&&<section className="songNoteBrowser"><div className="songNoteHeader"><h3>🎶 Notas da música</h3><span>{noteRows.length} notas encontradas</span><label>Instrumento <select value={noteInstrument} onChange={e=>{setNoteInstrument(e.target.value);setNotePage(0)}}><option value="Todos">Todos</option>{groupedInstrumentNames.map(name=><option value={name} key={name}>{name}</option>)}</select></label></div>
    <div className="songNoteTableScroll"><table><thead><tr><th>Nota</th><th>Instrumento / faixa</th><th>Início (s)</th><th>Duração (s)</th><th></th></tr></thead><tbody>{visibleNoteRows.map(clip=><tr key={clip.id}><td><strong>{clip.name}</strong></td><td>{lanes.find(l=>l.id===clip.laneId)?.name??'Faixa'}</td><td><input type="number" min="0" step=".1" aria-label={'Início de '+clip.name} value={+(clip.start/speed).toFixed(2)} onChange={e=>{stop();setClips(cs=>cs.map(c=>c.id===clip.id?{...c,start:Math.max(0,+e.target.value)*speed}:c))}}/></td><td><input type="number" min=".1" max="12" step=".1" aria-label={'Duração de '+clip.name} value={+clipLength(clip).toFixed(2)} onChange={e=>{stop();setClips(cs=>cs.map(c=>c.id===clip.id?{...c,duration:Math.max(.1,Math.min(12,+e.target.value))}:c))}}/></td><td><button onClick={()=>{stop();setCursor(clip.start);timelineRef.current?.scrollTo({left:Math.max(0,194+clip.start*zoom-75),behavior:'smooth'})}}>Localizar</button></td></tr>)}</tbody></table></div>
    <div className="songNotePages"><span>Página {Math.min(notePage,maxNotePage)+1} de {maxNotePage+1}</span><button disabled={notePage<=0} onClick={()=>setNotePage(p=>Math.max(0,p-1))}>Anterior</button><button disabled={notePage>=maxNotePage} onClick={()=>setNotePage(p=>Math.min(maxNotePage,p+1))}>Próxima</button></div></section>}
    <div className="compositionHint"><span>💡 <strong>Notas:</strong> arraste para cima/baixo entre faixas ou para os lados no tempo; clique para apagar.</span><span><strong>Acordes:</strong> alinhe os inícios das notas em qualquer faixa para tocar juntas.</span><span><strong>Faixas:</strong> + Nova faixa, botão × ou botão direito para excluir.</span></div>
   </section>
   </>}
  </main>
  {menu&&<div className="laneContextMenu" style={{left:menu.x,top:menu.y}} role="menu" onPointerDown={e=>e.stopPropagation()}><button role="menuitem" onClick={()=>removeLane(menu.laneId)}>🗑 Excluir faixa e notas</button></div>}
  <section className="credits"><details><summary>Créditos e agradecimentos · VSCO 2 Community Edition</summary><h3>Obrigado, Versilian Studios e comunidade VSCO</h3><p>Gravações acústicas reais da <a href="https://versilian-studios.com/vsco-community/" target="_blank" rel="noreferrer">VSCO 2 Community Edition</a>, sob licença <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noreferrer">CC0 1.0</a>. Agradecemos às pessoas que tornaram essa coleção gratuita e disponível à comunidade.</p><p><a href="https://github.com/sgossner/VSCO-2-CE" target="_blank" rel="noreferrer">Repositório dos samples reais</a>. A música é mixada no navegador; o site continua gratuito.</p></details></section>
  <footer>MisterForge FX · Faça música grátis com instrumentos reais</footer>
 </div>
}
