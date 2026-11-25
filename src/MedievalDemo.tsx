import {useEffect,useRef,useState} from 'react'
import {allInstruments, VSCO_BASE} from './vscoCatalog'
import {MEDIEVAL_TITLE,MEDIEVAL_BPM,MEDIEVAL_DURATION,MEDIEVAL_INSTRUMENTS,MEDIEVAL_SCORE,MEDIEVAL_SECTIONS,type ScoreNote} from './medievalScore'

type Loaded={midi:number;buffer:AudioBuffer}
const pitches:Record<string,number>={C:0,D:2,E:4,F:5,G:7,A:9,B:11}
function midi(name:string){
 const found=/^([A-G])([#b]?)([0-8])$/.exec(name)
 return found?(Number(found[3])+1)*12+pitches[found[1]]+(found[2]==='#'?1:found[2]==='b'?-1:0):null
}
function clock(t:number){const s=Math.max(0,Math.floor(t));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
const preloadTargets:Record<string,number>={
 'Harpa':3,'Flauta':2,'Violino solo':2,'Violoncelo':2,
 'Contrabaixo pizzicato':1,'Trompa':1,'Glockenspiel':1
}
const soundCache=new Map<string,AudioBuffer>()
async function getAudio(ctx:AudioContext,path:string):Promise<AudioBuffer>{
 let sound=soundCache.get(path)
 if(sound)return sound
 const response=await fetch(VSCO_BASE+path.split('/').map(encodeURIComponent).join('/'))
 if(!response.ok)throw Error('Arquivo de som indisponível: '+response.status)
 sound=await ctx.decodeAudioData(await response.arrayBuffer())
 soundCache.set(path,sound)
 return sound
}
function selectSamples(){
 const mapping=new Map<string,{path:string;midi:number}[]>()
 for(const name of MEDIEVAL_INSTRUMENTS){
  const instr=allInstruments.find(i=>i.name===name)
  if(!instr)throw Error('Instrumento não encontrado: '+name)
  const choices=instr.samples.map(s=>({path:s.path,midi:midi(s.note)})).filter((s):s is {path:string;midi:number}=>s.midi!==null)
  if(!choices.length)throw Error('Instrumento sem notas: '+name)
  const track=MEDIEVAL_SCORE.filter(n=>n.instrument===name).map(n=>n.midi).sort((a,b)=>a-b)
  const count=preloadTargets[name]??1
  const taken=new Map<string,{path:string;midi:number}>()
  for(let i=0;i<count;i++){
   const index=Math.floor((i+.5)/count*(track.length-1))
   const desired=track[index]
   const source=choices.reduce((best,s)=>Math.abs(s.midi-desired)<Math.abs(best.midi-desired)?s:best)
   taken.set(source.path,source)
  }
  mapping.set(name,[...taken.values()])
 }
 return mapping
}
const anchorPaths=selectSamples()
const instrumentEmoji:Record<string,string>={'Harpa':'🪕','Flauta':'🪈','Violino solo':'🎻','Violoncelo':'🎻','Contrabaixo pizzicato':'🎻','Trompa':'📯','Glockenspiel':'🔔'}
export default function MedievalDemo(){
 const [position,setPosition]=useState(0)
 const [isPlaying,setIsPlaying]=useState(false)
 const [loading,setLoading]=useState(false)
 const [progress,setProgress]=useState(0)
 const [message,setMessage]=useState('Uma viagem sonora medieval original, com instrumentos reais.')
 const [volume,setVolume]=useState(.85)
 const ctx=useRef<AudioContext|null>(null)
 const loaded=useRef<Map<string,Loaded[]>>(new Map())
 const sources=useRef<Set<AudioBufferSourceNode>>(new Set())
 const transport=useRef(0)
 const positionRef=useRef(0)
 const nextRef=useRef(0)
 const timer=useRef<ReturnType<typeof setInterval>|null>(null)
 const playRef=useRef(false)
 const mounted=useRef(true)
 const volumeRef=useRef(volume)
 volumeRef.current=volume

 function clearTimer(){if(timer.current!==null){clearInterval(timer.current);timer.current=null}}
 function stop(preserve:boolean){
  clearTimer()
  if(playRef.current&&ctx.current){
   positionRef.current=Math.min(MEDIEVAL_DURATION,ctx.current.currentTime-transport.current)
  }
  for(const src of sources.current){try{src.stop()}catch{};src.disconnect()}
  sources.current.clear()
  playRef.current=false;setIsPlaying(false)
  if(!preserve){positionRef.current=0;setPosition(0)}
  else setPosition(positionRef.current)
 }
 useEffect(()=>{
  mounted.current=true
  return()=>{mounted.current=false;clearTimer();for(const src of sources.current){try{src.stop()}catch{};src.disconnect()};sources.current.clear();void ctx.current?.close()}
 },[])
 async function ensureLoaded(audio:AudioContext){
  const total=[...anchorPaths.values()].reduce((n,a)=>n+a.length,0)
  let ready=0
  for(const [name,files] of anchorPaths){
   const group:Loaded[]=[]
   for(const item of files){
    const buffer=await getAudio(audio,item.path)
    group.push({midi:item.midi,buffer})
    ready++
    if(mounted.current)setProgress(Math.round(ready/total*100))
   }
   loaded.current.set(name,group)
  }
 }
 function schedule(note:ScoreNote,when:number){
  const available=loaded.current.get(note.instrument)
  if(!available?.length||!ctx.current)return
  const choice=available.reduce((best,s)=>Math.abs(note.midi-s.midi)<Math.abs(note.midi-best.midi)?s:best)
  const audio=ctx.current
  const src=audio.createBufferSource(),gain=audio.createGain()
  const rate=Math.pow(2,(note.midi-choice.midi)/12)
  src.buffer=choice.buffer;src.playbackRate.value=rate
  const duration=Math.min(choice.buffer.duration/rate,
   note.instrument==='Violoncelo'?2.55:note.instrument==='Trompa'?1.7:
   note.instrument==='Harpa'?1.35:note.instrument==='Glockenspiel'?1.1:
   note.instrument==='Contrabaixo pizzicato'?.9:1.05)
  const attack=note.instrument==='Violino solo'?.12:note.instrument==='Flauta'?.07:.017
  const end=Math.max(.07,duration)
  const peak=note.gain*volumeRef.current*.85
  gain.gain.setValueAtTime(0,when)
  gain.gain.linearRampToValueAtTime(peak,when+Math.min(attack,end*.35))
  gain.gain.setValueAtTime(peak,when+Math.max(attack,end-.22))
  gain.gain.linearRampToValueAtTime(0,when+end)
  src.connect(gain);gain.connect(audio.destination)
  sources.current.add(src)
  src.onended=()=>{sources.current.delete(src);src.disconnect();gain.disconnect()}
  src.start(when)
  src.stop(when+end+.012)
 }
 function tick(){
  if(!ctx.current||!playRef.current)return
  const at=Math.max(0,ctx.current.currentTime-transport.current)
  if(at>=MEDIEVAL_DURATION+.5){stop(false);setMessage('Fim da viagem. Você pode ouvi-la novamente!');return}
  const ahead=Math.min(MEDIEVAL_DURATION,at+1.8)
  while(nextRef.current<MEDIEVAL_SCORE.length&&MEDIEVAL_SCORE[nextRef.current].start<=ahead){
   const note=MEDIEVAL_SCORE[nextRef.current++]
   const start=transport.current+note.start
   if(start>=ctx.current.currentTime-.04)schedule(note,Math.max(ctx.current.currentTime+.015,start))
  }
  positionRef.current=at
  setPosition(at)
 }
 async function play(){
  if(playRef.current){stop(true);setMessage('Música pausada.');return}
  if(loading)return
  const audio=ctx.current??new AudioContext()
  ctx.current=audio
  await audio.resume()
  if(!loaded.current.size){
   setLoading(true);setProgress(0);setMessage('Preparando os instrumentos acústicos reais…')
   try{await ensureLoaded(audio)}
   catch{
    if(mounted.current)setMessage('Não foi possível carregar os sons. Verifique sua internet e tente novamente.')
    if(mounted.current)setLoading(false)
    return
   }
   if(mounted.current)setLoading(false)
   if(!mounted.current)return
  }
  transport.current=audio.currentTime-positionRef.current+.12
  nextRef.current=MEDIEVAL_SCORE.findIndex(note=>note.start>=positionRef.current)
  if(nextRef.current<0)nextRef.current=MEDIEVAL_SCORE.length
  playRef.current=true
  setIsPlaying(true);setMessage('Reproduzindo O Vale das Lanternas · composição original')
  timer.current=setInterval(tick,100)
  tick()
 }
 function seek(pos:number){
  const resume=playRef.current
  stop(true)
  positionRef.current=pos;setPosition(pos)
  if(resume)void play()
 }
 return <section className="medievalDemo">
  <div className="medievalHero">
   <span className="medievalEyebrow">✦ TRILHA MEDIEVAL ORIGINAL ✦</span>
   <h2>🏰 {MEDIEVAL_TITLE}</h2>
   <p>Um passeio ao amanhecer por aldeias antigas, salões iluminados e florestas enevoadas. Uma peça instrumental calma, melódica e acolhedora para aventuras e ambientes de fantasia.</p>
   <div className="medievalFacts"><span>⏱ {clock(MEDIEVAL_DURATION)} de duração</span><span>♩ {MEDIEVAL_BPM} BPM</span><span>🎼 128 compassos</span><span>🎻 7 instrumentos</span></div>
  </div>
  <div className="medievalPlayer">
   <div className="medievalControls"><button className="primary medievalPlay" type="button" disabled={loading} onClick={()=>void play()}>{loading?'Preparando…':isPlaying?'⏸ Pausar':'▶ Ouvir a música'}</button><button type="button" onClick={()=>seek(0)}>↶ Início</button><span className="medievalTime">{clock(position)} / {clock(MEDIEVAL_DURATION)}</span><label className="medievalVolume">Volume <input type="range" min="0" max="1.3" step=".05" value={volume} onChange={e=>setVolume(+e.target.value)}/></label></div>
   <input aria-label="Avançar ou voltar na música" className="medievalSeek" type="range" min="0" max={MEDIEVAL_DURATION} step=".5" value={position} onChange={e=>seek(+e.target.value)}/>
   {loading&&<div className="medievalLoading"><div style={{width:progress+'%'}}/><span>{progress}% dos instrumentos carregados</span></div>}
   <p role="status" className="medievalStatus">{message}</p>
   <p className="medievalDisclaimer">Os sons são gravações reais da VSCO 2 Community Edition (CC0), carregadas quando você inicia. A primeira reprodução pode demorar um pouco; o áudio depende da conexão.</p>
  </div>
  <div className="medievalColumns">
   <div><h3>Capítulos da viagem</h3><div className="medievalChapters">{MEDIEVAL_SECTIONS.map((part,i)=><button key={part.name} className={position>=part.at&&position<(MEDIEVAL_SECTIONS[i+1]?.at??MEDIEVAL_DURATION)?'active':''} onClick={()=>seek(part.at)}><span className="medievalChapterNumber">{String(i+1).padStart(2,'0')}</span><span><strong>{part.name}</strong><small>{part.description}</small></span><em>{clock(part.at)}</em></button>)}</div></div>
   <div><h3>Instrumentos utilizados</h3><div className="medievalInstrumentList">{MEDIEVAL_INSTRUMENTS.map(i=><div key={i}><span>{instrumentEmoji[i]??'♪'}</span><strong>{i}</strong></div>)}</div><p className="medievalFootnote">A música foi composta especialmente para o MisterForge FX. A melodia, os acompanhamentos e a estrutura são originais; os timbres pertencem à biblioteca VSCO 2 CE (CC0).</p></div>
  </div>
 </section>
}
