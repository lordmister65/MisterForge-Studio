import {useEffect,useRef,useState} from 'react'
export type Instrument='piano'|'flauta'|'bateria'
const notes=[['Dó','C4',261.63],['Ré','D4',293.66],['Mi','E4',329.63],['Fá','F4',349.23],['Sol','G4',392],['Lá','A4',440],['Si','B4',493.88],['Dó+','C5',523.25]] as const
const drumNames=['Bumbo','Caixa','Chimbal','Tom','Palmas','Prato','Rim','Shaker']
const cache=new Map<string,AudioBuffer>()
const noteDuration:Record<Instrument,number>={piano:0.85,flauta:0.95,bateria:0.55}
function smoothEnd(ctx:AudioContext,raw:AudioBuffer,instrument:Instrument):AudioBuffer {
 const seconds=Math.min(raw.duration,noteDuration[instrument])
 const count=Math.max(1,Math.floor(seconds*raw.sampleRate))
 const output=ctx.createBuffer(raw.numberOfChannels,count,raw.sampleRate)
 const fade=Math.min(count-1,Math.round(raw.sampleRate*(instrument==='bateria'?.14:.28)))
 for(let ch=0;ch<raw.numberOfChannels;ch++){
  const input=raw.getChannelData(ch),result=output.getChannelData(ch)
  for(let i=0;i<count;i++){
   const remaining=count-i-1
   // Raised-cosine release: reaches zero smoothly, with no abrupt cut/click.
   const release=fade>0&&remaining<fade?0.5-0.5*Math.cos(Math.PI*remaining/fade):1
   const attack=Math.min(1,i/Math.max(1,Math.round(raw.sampleRate*.006)))
   result[i]=(input[i]||0)*release*attack
  }
 }
 return output
}
function synth(ctx:AudioContext,instrument:Instrument,index:number){
 const sr=ctx.sampleRate,duration=instrument==='bateria'?1.1:1.5,b=ctx.createBuffer(1,Math.ceil(sr*duration),sr),a=b.getChannelData(0)
 let seed=(index+1)*9197;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/2147483648-1}
 const f=notes[index]?.[2]??440
 for(let i=0;i<a.length;i++){const t=i/sr,p=2*Math.PI*f*t,env=Math.max(0,1-t/duration);let x=0
 if(instrument==='piano')x=(Math.sin(p)+.24*Math.sin(2*p)+.07*Math.sin(3*p))*.5*Math.exp(-2*t)*Math.min(1,t*170)*env
 else if(instrument==='flauta')x=(Math.sin(p)+.1*Math.sin(2*p))*.48*Math.min(1,t*12)*env
 else {const n=rand(),hit=Math.exp(-t*19),short=Math.exp(-t*55);switch(index){case 0:x=Math.sin(2*Math.PI*(120*t-65*t*t))*hit*.8;break;case 1:x=(n*.7+Math.sin(2*Math.PI*190*t)*.3)*Math.exp(-t*25);break;case 2:x=n*short*.5;break;case 3:x=Math.sin(2*Math.PI*(200*t-70*t*t))*Math.exp(-t*13)*.7;break;case 4:x=n*Math.exp(-t*17)*(1+Math.sin(t*250))*.25;break;case 5:x=n*Math.exp(-t*5)*.4;break;case 6:x=(n*.5+Math.sin(2*Math.PI*500*t)*.5)*short;break;default:x=n*Math.exp(-t*16)*.35}}
 a[i]=Math.max(-1,Math.min(1,x))}
 return b
}
async function getNote(ctx:AudioContext,instrument:Instrument,index:number){
 if(instrument==='bateria')return smoothEnd(ctx,synth(ctx,instrument,index),instrument)
 const midi=notes[index][1],key=instrument+'-'+midi
 const old=cache.get(key);if(old)return old
 const dir=instrument==='piano'?'acoustic_grand_piano':'flute'
 const url='https://cdn.jsdelivr.net/gh/gleitz/midi-js-soundfonts@gh-pages/FluidR3_GM/'+dir+'-mp3/'+midi+'.mp3'
 try{const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),7000);let response:Response
 try{response=await fetch(url,{signal:controller.signal})}finally{clearTimeout(timeout)}
 if(!response.ok)throw Error('sample offline')
 const decoded=smoothEnd(ctx,await ctx.decodeAudioData(await response.arrayBuffer()),instrument);cache.set(key,decoded);return decoded
 }catch{return smoothEnd(ctx,synth(ctx,instrument,index),instrument)}
}
export default function Instruments({onNote}:{onNote:(buffer:AudioBuffer,name:string,laneName:string)=>void}){
 const [instrument,setInstrument]=useState<Instrument>('piano'),[addToTimeline,setAddToTimeline]=useState(true),[busy,setBusy]=useState<number|null>(null),[info,setInfo]=useState('Piano e flauta usam amostras reais quando disponíveis.')
 const ctxRef=useRef<AudioContext|null>(null)
 const preview=useRef<AudioBufferSourceNode|null>(null)
 const queue=useRef<Promise<void>>(Promise.resolve())
 const mounted=useRef(true)
 function stopPreview(){
  if(preview.current){
   try{preview.current.stop()}catch{}
   preview.current.disconnect()
   preview.current=null
  }
 }
 useEffect(()=>{
  mounted.current=true
  const listener=()=>stopPreview()
  window.addEventListener('misterforge:stop-preview',listener)
  return()=>{mounted.current=false;window.removeEventListener('misterforge:stop-preview',listener);stopPreview()}
 },[])
 function press(i:number){
  // Serialize asynchronous sample downloads so the order clicked is the order inserted.
  const chosen=instrument,shouldAdd=addToTimeline
  queue.current=queue.current.catch(()=>{}).then(async()=>{
   const ctx=ctxRef.current??new AudioContext();ctxRef.current=ctx
   await ctx.resume()
   if(mounted.current)setBusy(i)
   const buffer=await getNote(ctx,chosen,i)
   if(!mounted.current)return
   setBusy(null)
   stopPreview()
   const src=ctx.createBufferSource(),gain=ctx.createGain()
   src.buffer=buffer;gain.gain.value=.65
   src.connect(gain);gain.connect(ctx.destination);src.start()
   preview.current=src
   src.onended=()=>{if(preview.current===src)preview.current=null}
   if(shouldAdd)onNote(buffer,chosen==='bateria'?drumNames[i]:notes[i][0],chosen==='piano'?'Piano':chosen==='flauta'?'Flauta':'Bateria')
   if(chosen!=='bateria'&&!cache.has(chosen+'-'+notes[i][1]))setInfo('Amostra indisponível: som de demonstração usado. Verifique a conexão.')
   else setInfo('As notas agora terminam suavemente e são adicionadas em sequência.')
  }).catch(()=>{if(mounted.current){setBusy(null);setInfo('Não foi possível reproduzir a nota.')}})
 }
 return <section className="instrumentPanel"><div className="instrumentHeader"><div><h3>Instrumentos virtuais</h3><p>Toque notas reais ou monte uma sequência de efeitos.</p></div><span className="instrumentBadge">Estúdio</span></div><div className="instrumentTabs">{(['piano','flauta','bateria'] as Instrument[]).map(i=><button key={i} className={instrument===i?'active':''} onClick={()=>setInstrument(i)}>{i==='piano'?'🎹 Piano':i==='flauta'?'♫ Flauta':'🥁 Bateria'}</button>)}</div><div className={'instrumentKeys '+(instrument==='bateria'?'percussion':'')}>{(instrument==='bateria'?drumNames:notes.map(n=>n[0])).map((label,i)=><button key={i} disabled={busy===i} onClick={()=>void press(i)}>{busy===i?'…':label}</button>)}</div><label className="instrumentCheck"><input type="checkbox" checked={addToTimeline} onChange={e=>setAddToTimeline(e.target.checked)}/> Adicionar notas em sequência automaticamente</label><p className="hint">{info}</p></section>
}