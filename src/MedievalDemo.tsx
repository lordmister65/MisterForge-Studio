import {useEffect,useMemo,useRef,useState} from 'react'
import {allInstruments,VSCO_BASE} from './vscoCatalog'
import {BRASA_TITLE,BRASA_BPM,BRASA_DURATION,BRASA_INSTRUMENTS,BRASA_SCORE,BRASA_SECTIONS} from './brasaScore'
import {BRASA_DYNAMIC_TITLE,BRASA_DYNAMIC_BPM,BRASA_DYNAMIC_DURATION,BRASA_DYNAMIC_INSTRUMENTS,BRASA_DYNAMIC_SCORE,BRASA_DYNAMIC_SECTIONS} from './brasaDynamicScore'
import {BRASA_LONG_TITLE,BRASA_LONG_BPM,BRASA_LONG_DURATION,BRASA_LONG_INSTRUMENTS,BRASA_LONG_SCORE,BRASA_LONG_SECTIONS} from './brasaLongScore'
import type {LibrarySong} from './scoreEditor'

type SongNote=LibrarySong['score'][number]
type Song=LibrarySong
type Loaded={midi:number;buffer:AudioBuffer}
const songs:Song[]=[
 {id:'brasa',title:BRASA_TITLE,type:'Cozy Game / Padaria',subtitle:'O som aconchegante da primeira fornada do dia',description:'Melodia alegre de padaria e gestão. As notas enviadas foram preservadas e reaproveitadas em um arranjo estendido, com pequenas variações de intensidade ao longo das repetições.',emoji:'🥐',bpm:BRASA_BPM,duration:BRASA_DURATION,instruments:BRASA_INSTRUMENTS,score:BRASA_SCORE,sections:BRASA_SECTIONS},
 {id:'brasa-dynamic',title:BRASA_DYNAMIC_TITLE,type:'Cozy Game / Padaria em movimento',subtitle:'Uma nova trilha alegre, com todos os instrumentos no mesmo pulso',description:'Nova composição em Dó maior, 124 BPM: marimba e piano começam juntos; flauta e violino pizzicato assumem um segundo tema; glockenspiel e percussão deixam a padaria animada, com ponte suave de encerramento.',emoji:'🥖',bpm:BRASA_DYNAMIC_BPM,duration:BRASA_DYNAMIC_DURATION,instruments:BRASA_DYNAMIC_INSTRUMENTS,score:BRASA_DYNAMIC_SCORE,sections:BRASA_DYNAMIC_SECTIONS},
 {id:'brasa-long',title:BRASA_LONG_TITLE,type:'Cozy Game / Um dia na padaria (20 minutos)',subtitle:'Uma jornada longa, com começo alegre, desenvolvimento e final suave',description:'Trilha estendida em 12 capítulos: começa com Flauta e Piano, cresce até o movimento da padaria, depois retorna aos temas acolhedores e encerra delicadamente, com resolução final.',emoji:'☕',bpm:BRASA_LONG_BPM,duration:BRASA_LONG_DURATION,instruments:BRASA_LONG_INSTRUMENTS,score:BRASA_LONG_SCORE,sections:BRASA_LONG_SECTIONS},
]
const notes:Record<string,number>={C:0,D:2,E:4,F:5,G:7,A:9,B:11}
const icons:Record<string,string>={'Harpa':'🪕','Flauta':'🪈','Violino solo':'🎻','Violoncelo':'🎻','Violoncelo pizzicato':'🎻','Flauta curta':'🪈','Violinos em conjunto':'🎻','Contrabaixo pizzicato':'🎻','Trompa':'📯','Glockenspiel':'🔔','Piano vertical':'🎹','Marimba':'🎼','Violino pizzicato':'🎻','Pandeiro':'🥁','Claves':'🥁','Triângulo':'🔔'}
function midi(name:string){
 const m=/^([A-G])([#b]?)([0-8])$/.exec(name)
 return m?(Number(m[3])+1)*12+notes[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0):null
}
function clock(t:number){const s=Math.max(0,Math.floor(t));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
const cache=new Map<string,AudioBuffer>()
const fetching=new Map<string,Promise<AudioBuffer>>()
async function getAudio(ctx:AudioContext,path:string):Promise<AudioBuffer>{
 const previous=cache.get(path)
 if(previous)return previous
 let task=fetching.get(path)
 if(!task){
  task=(async()=>{
   const url=VSCO_BASE+path.split('/').map(encodeURIComponent).join('/')
   const res=await fetch(url)
   if(!res.ok)throw Error('Não foi possível acessar a amostra '+res.status)
   const buffer=await ctx.decodeAudioData(await res.arrayBuffer())
   cache.set(path,buffer)
   return buffer
  })()
  fetching.set(path,task)
 }
 try{return await task}finally{fetching.delete(path)}
}
function chooseSamples(song:Song):Map<string,{midi:number;path:string}[]>{
 const result=new Map<string,{midi:number;path:string}[]>()
 for(const name of song.instruments){
  const inst=allInstruments.find(i=>i.name===name)
  if(!inst)throw Error('Instrumento ausente: '+name)
  const options=inst.samples.map(s=>({path:s.path,midi:midi(s.note)})).filter((s):s is {path:string;midi:number}=>s.midi!==null)
  if(!options.length)throw Error('Instrumento sem amostras: '+name)
  const wanted=song.score.filter(n=>n.instrument===name).map(n=>n.midi).sort((a,b)=>a-b)
  const count=inst.kind==='percussion'?1:name==='Harpa'?3:name==='Piano vertical'?3:2
  const selection=new Map<string,{path:string;midi:number}>()
  for(let n=0;n<count;n++){
   const target=wanted[Math.floor((n+.5)/count*Math.max(0,wanted.length-1))]??60
   const nearest=options.reduce((best,s)=>Math.abs(s.midi-target)<Math.abs(best.midi-target)?s:best)
   selection.set(nearest.path,nearest)
  }
  result.set(name,[...selection.values()])
 }
 return result
}
export default function MedievalDemo({onEdit,editing,editProgress}:{onEdit:(song:LibrarySong)=>void|Promise<void>;editing:boolean;editProgress:number}){
 const [songId,setSongId]=useState('brasa')
 const song=songs.find(s=>s.id===songId)??songs[0]
 const [position,setPosition]=useState(0)
 const [playing,setPlaying]=useState(false)
 const [loading,setLoading]=useState(false)
 const [progress,setProgress]=useState(0)
 const [volume,setVolume]=useState(.85)
 const [message,setMessage]=useState('Escolha o tipo de música e clique em Ouvir.')
 const audioRef=useRef<AudioContext|null>(null)
 const loaded=useRef(new Map<string,Map<string,Loaded[]>>())
 const sources=useRef(new Set<AudioBufferSourceNode>())
 const transport=useRef(0)
 const positionRef=useRef(0)
 const nextRef=useRef(0)
 const timer=useRef<ReturnType<typeof setInterval>|null>(null)
 const playRef=useRef(false)
 const mounted=useRef(true)
 const volumeRef=useRef(volume)
 const loadToken=useRef(0)
 const songRef=useRef(song)
 volumeRef.current=volume
 songRef.current=song
 const songOptions=useMemo(()=>songs.map(s=>({id:s.id,title:s.type,subtitle:s.title,emoji:s.emoji})),[])
 function clearTimer(){if(timer.current){clearInterval(timer.current);timer.current=null}}
 function stop(preserve:boolean){
  clearTimer()
  if(playRef.current&&audioRef.current)
   positionRef.current=Math.min(songRef.current.duration,Math.max(0,audioRef.current.currentTime-transport.current))
  for(const src of sources.current){try{src.stop()}catch{};src.disconnect()}
  sources.current.clear()
  playRef.current=false;setPlaying(false)
  if(!preserve){positionRef.current=0;setPosition(0)}else setPosition(positionRef.current)
 }
 useEffect(()=>{
  mounted.current=true
  return()=>{mounted.current=false;loadToken.current++;clearTimer();for(const src of sources.current){try{src.stop()}catch{};src.disconnect()}sources.current.clear();void audioRef.current?.close()}
 },[])
 async function prepare(ctx:AudioContext,current:Song,token:number){
  const mapping=chooseSamples(current)
  const total=[...mapping.values()].reduce((sum,items)=>sum+items.length,0)
  let done=0
  const ready=new Map<string,Loaded[]>()
  for(const [name,items] of mapping){
   const variants:Loaded[]=[]
   for(const item of items){
    if(!mounted.current||loadToken.current!==token)return false
    const buffer=await getAudio(ctx,item.path)
    variants.push({midi:item.midi,buffer})
    done++
    if(mounted.current)setProgress(Math.round(done/total*100))
   }
   ready.set(name,variants)
  }
  if(loadToken.current!==token||!mounted.current)return false
  loaded.current.set(current.id,ready)
  return true
 }
 function schedule(note:SongNote,at:number,current:Song){
  const variants=loaded.current.get(current.id)?.get(note.instrument)
  if(!variants?.length||!audioRef.current)return
  const chosen=variants.reduce((best,s)=>Math.abs(s.midi-note.midi)<Math.abs(best.midi-note.midi)?s:best)
  const inst=allInstruments.find(i=>i.name===note.instrument)
  const ctx=audioRef.current
  const src=ctx.createBufferSource(),g=ctx.createGain()
  src.buffer=chosen.buffer
  src.playbackRate.value=inst?.kind==='percussion'?1:Math.pow(2,(note.midi-chosen.midi)/12)
  const rate=src.playbackRate.value
  const sampleDuration=chosen.buffer.duration/rate
  const isPercussion=inst?.kind==='percussion'
  const isSustained=!isPercussion&&/Flauta|Violino solo|Violoncelo|Trompa|Violinos em conjunto/.test(note.instrument)
  const isChord=note.instrument==='Piano vertical'
  const isPluck=/pizzicato|Marimba|Glockenspiel|Harpa/.test(note.instrument)
  // Find the next distinct onset in this part, leaving a small legato overlap.
  const next=current.score.find(n=>n.instrument===note.instrument&&n.start>note.start+.001)
  const untilNext=next?Math.max(.12,next.start-note.start+.055):null
  const written=note.duration??(isSustained?1.1:isChord?.9:isPluck?.48:.32)
  const phraseLength=(isSustained||isChord)&&untilNext!==null?Math.max(written,Math.min(untilNext,isChord?1.7:2.6)):written
  const target=Math.max(.08,phraseLength)
  // Only continuously playable samples may loop. Percussion and plucks decay naturally.
  const canLoop=isSustained&&!isPercussion&&sampleDuration>.5
  if(canLoop){
   const sampleLength=chosen.buffer.duration
   const loopStart=Math.min(sampleLength*.25,.24*rate)
   const loopEnd=Math.min(sampleLength*.88,sampleLength-.06*rate)
   if(loopEnd>loopStart+.12*rate){src.loop=true;src.loopStart=loopStart;src.loopEnd=loopEnd}
  }
  const length=src.loop?target:Math.min(target,sampleDuration)
  const release=isSustained?.16:isChord?.24:isPluck?.13:.075
  const attack=isSustained?.045:isChord?.015:.008
  const attackTime=Math.min(attack,length*.23)
  const releaseTime=Math.min(release,length*.38)
  const end=at+length
  const peak=note.gain*volumeRef.current*.7
  g.gain.setValueAtTime(0,at)
  g.gain.linearRampToValueAtTime(peak,at+attackTime)
  if(isSustained&&length>.45){
   const decayTime=Math.min(.15,length*.24)
   g.gain.linearRampToValueAtTime(peak*.88,at+attackTime+decayTime)
   g.gain.setValueAtTime(peak*.88,Math.max(at+attackTime+decayTime,end-releaseTime))
  }else{
   g.gain.setValueAtTime(peak,Math.max(at+attackTime,end-releaseTime))
  }
  g.gain.linearRampToValueAtTime(0,end)
  src.connect(g);g.connect(ctx.destination)
  sources.current.add(src)
  src.onended=()=>{sources.current.delete(src);src.disconnect();g.disconnect()}
  src.start(at)
  src.stop(end+.02)
 }
 function tick(){
  const ctx=audioRef.current,current=songRef.current
  if(!ctx||!playRef.current)return
  const now=Math.max(0,ctx.currentTime-transport.current)
  if(now>=current.duration+.3){stop(false);setMessage('Fim da música. Clique para ouvir novamente.');return}
  const ahead=Math.min(current.duration,now+2.5)
  while(nextRef.current<current.score.length&&current.score[nextRef.current].start<=ahead){
   const n=current.score[nextRef.current++]
   const when=transport.current+n.start
   if(when>=ctx.currentTime-.05)schedule(n,Math.max(ctx.currentTime+.02,when),current)
  }
  positionRef.current=now;setPosition(now)
 }
 async function play(){
  if(playRef.current){stop(true);setMessage('Música pausada.');return}
  if(loading)return
  const ctx=audioRef.current??new AudioContext()
  audioRef.current=ctx
  await ctx.resume()
  const current=songRef.current
  if(!loaded.current.has(current.id)){
   setLoading(true);setProgress(0);setMessage('Carregando instrumentos reais…')
   const token=++loadToken.current
   try{
    const ok=await prepare(ctx,current,token)
    if(!ok)return
   }catch{
    if(mounted.current&&loadToken.current===token)setMessage('Não foi possível carregar os samples. Confira a conexão e tente novamente.')
    if(mounted.current)setLoading(false)
    return
   }
   if(mounted.current)setLoading(false)
   if(!mounted.current||loadToken.current!==token)return
  }
  transport.current=ctx.currentTime-positionRef.current+.15
  nextRef.current=current.score.findIndex(n=>n.start>=positionRef.current)
  if(nextRef.current<0)nextRef.current=current.score.length
  playRef.current=true;setPlaying(true)
  setMessage('Reproduzindo '+current.title)
  timer.current=setInterval(tick,50)
  tick()
 }
 function seek(at:number){
  const resume=playRef.current
  stop(true)
  positionRef.current=at;setPosition(at)
  if(resume)void play()
 }
 function chooseSong(id:string){
  if(id===songRef.current.id)return
  stop(false);loadToken.current++
  setLoading(false);setProgress(0);setSongId(id)
  setMessage('Música selecionada. Clique em Ouvir para começar.')
 }
 return <section className="medievalDemo musicLibrary">
  <div className="librarySelector">
   <div><h3>🎼 Tipos de música</h3><p>Escolha uma trilha para ouvir. Outras músicas aparecerão aqui conforme forem adicionadas.</p></div>
   <div className="libraryChoices">{songOptions.map(option=><button type="button" key={option.id} className={song.id===option.id?'active':''} onClick={()=>chooseSong(option.id)}><strong>{option.emoji} {option.title}</strong><small>{option.subtitle}</small></button>)}</div>
  </div>
  <div className="medievalHero">
   <span className="medievalEyebrow">✦ {song.type.toUpperCase()} · TRILHA ORIGINAL ✦</span>
   <h2>{song.emoji} {song.title}</h2>
   <p>{song.description}</p>
   <div className="medievalFacts"><span>⏱ {clock(song.duration)}</span><span>♩ {song.bpm} BPM</span><span>🎶 {song.score.length} notas</span><span>🎹 {song.instruments.length} instrumentos</span></div><div className="libraryEditActions"><button type="button" className="primary" disabled={editing} onClick={()=>{stop(true);void onEdit(song)}}>{editing?'⏳ Preparando '+editProgress+'%…':'✏️ Editar esta música no estúdio'}</button><p>Abre todas as notas nas faixas do editor para você mover, ouvir, excluir ou modificar o ritmo. Os instrumentos reais são carregados quando você clicar.</p></div>
  </div>
  <div className="medievalPlayer">
   <div className="medievalControls"><button className="primary medievalPlay" disabled={loading} onClick={()=>void play()}>{loading?'Carregando…':playing?'⏸ Pausar':'▶ Ouvir música'}</button><button onClick={()=>seek(0)}>↶ Início</button><span className="medievalTime">{clock(position)} / {clock(song.duration)}</span><label className="medievalVolume">Volume <input type="range" min="0" max="1.3" step=".05" value={volume} onChange={e=>setVolume(+e.target.value)}/></label></div>
   <input className="medievalSeek" aria-label="Navegar pela música" type="range" min="0" max={song.duration} step=".5" value={position} onChange={e=>seek(+e.target.value)}/>
   {loading&&<div className="medievalLoading"><div style={{width:progress+'%'}}/><span>{progress}% das amostras carregadas</span></div>}
   <p className="medievalStatus" role="status">{message}</p>
   <p className="medievalDisclaimer">Instrumentos gravados da VSCO 2 Community Edition (CC0). As amostras são baixadas somente quando você solicita a reprodução. A primeira execução depende da sua internet.</p>
  </div>
  <div className="medievalColumns">
   <div><h3>Partes da composição</h3><div className="medievalChapters">{song.sections.map((part,i)=><button key={part.name} className={position>=part.at&&position<(song.sections[i+1]?.at??song.duration)?'active':''} onClick={()=>seek(part.at)}><span className="medievalChapterNumber">{String(i+1).padStart(2,'0')}</span><span><strong>{part.name}</strong><small>{part.description}</small></span><em>{clock(part.at)}</em></button>)}</div></div>
   <div><h3>Instrumentos utilizados</h3><div className="medievalInstrumentList">{song.instruments.map(name=><div key={name}><span>{icons[name]??'♪'}</span><strong>{name}</strong></div>)}</div><p className="medievalFootnote">{song.id==='brasa'?'A sequência original foi estendida por variações de intensidade.':song.id==='brasa-long'?'Jornada de 20 minutos em 12 capítulos, com final suave.':'Composição original em quatro seções.'} Sons da coleção VSCO 2 CE (CC0).</p></div>
  </div>
 </section>
}
