import { useRef, useState } from 'react'
export type Instrument='piano'|'flauta'|'bateria'
const notes=[['Dó',261.63],['Ré',293.66],['Mi',329.63],['Fá',349.23],['Sol',392],['Lá',440],['Si',493.88],['Dó+',523.25]] as const
const drums=['Bumbo','Caixa','Chimbal','Tom','Palmas','Prato','Rim','Shaker']
export function createInstrumentNote(ctx:AudioContext,instrument:Instrument,index:number):AudioBuffer {
 const sr=ctx.sampleRate,duration=instrument==='bateria'?1.1:1.3,len=Math.ceil(sr*duration)
 const out=ctx.createBuffer(1,len,sr),samples=out.getChannelData(0),freq=notes[index]?.[1]??440
 let seed=(index+1)*9173
 const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/2147483648-1}
 for(let i=0;i<len;i++){
  const t=i/sr,p=2*Math.PI*freq*t,end=Math.max(0,1-t/duration),attack=Math.min(1,t*120)
  let x=0
  if(instrument==='piano')x=(Math.sin(p)+.32*Math.sin(2*p)+.13*Math.sin(3*p))*.6*Math.exp(-2.6*t)*attack*end
  else if(instrument==='flauta')x=(Math.sin(p)+.09*Math.sin(2*p))*.55*Math.min(1,t*13)*end*end
  else {
   const n=random(),hit=Math.exp(-t*17),short=Math.exp(-t*52)
   switch(index){
    case 0:x=Math.sin(2*Math.PI*(110*t-60*t*t))*hit*.85;break
    case 1:x=(n*.65+Math.sin(2*Math.PI*180*t)*.35)*Math.exp(-t*24);break
    case 2:x=n*short*.45;break
    case 3:x=Math.sin(2*Math.PI*(220*t-75*t*t))*Math.exp(-t*13)*.65;break
    case 4:x=n*Math.exp(-t*17)*(Math.sin(t*210)+1)*.38;break
    case 5:x=n*Math.exp(-t*5)*.4;break
    case 6:x=(n*.5+Math.sin(2*Math.PI*500*t)*.5)*short;break
    default:x=n*Math.exp(-t*15)*.32
   }
  }
  samples[i]=Math.max(-1,Math.min(1,x))
 }
 return out
}
export default function Instruments({onNote}:{onNote:(buffer:AudioBuffer,name:string)=>void}){
 const [instrument,setInstrument]=useState<Instrument>('piano')
 const [capture,setCapture]=useState(true)
 const audio=useRef<AudioContext|null>(null)
 function press(i:number){
  const ctx=audio.current??new AudioContext();audio.current=ctx;void ctx.resume()
  const buffer=createInstrumentNote(ctx,instrument,i),src=ctx.createBufferSource(),vol=ctx.createGain()
  vol.gain.value=.6;src.buffer=buffer;src.connect(vol);vol.connect(ctx.destination);src.start()
  if(capture)onNote(buffer,(instrument==='piano'?'Piano':instrument==='flauta'?'Flauta':'Bateria')+' · '+(instrument==='bateria'?drums[i]:notes[i][0]))
 }
 return <section className="panel instruments"><div className="panelhead"><div><h2>Instrumentos virtuais</h2><p>Toque notas ou percussões e transforme-as em efeitos.</p></div></div>
 <div className="instrumenttabs">{(['piano','flauta','bateria'] as Instrument[]).map(i=><button key={i} className={instrument===i?'selected':''} onClick={()=>setInstrument(i)}>{i==='piano'?'🎹 Piano':i==='flauta'?'🎶 Flauta':'🥁 Bateria'}</button>)}</div>
 <div className="keys">{(instrument==='bateria'?drums:notes.map(n=>n[0])).map((name,i)=><button key={i} className={'soundkey '+(instrument==='bateria'?'drumkey':'')} onClick={()=>press(i)}>{name}</button>)}</div>
 <label className="recordoption"><input type="checkbox" checked={capture} onChange={e=>setCapture(e.target.checked)}/> Adicionar cada nota à linha do tempo</label>
 <p className="help">Piano, flauta e bateria sintetizados no navegador. Mais instrumentos poderão ser adicionados à biblioteca.</p>
 </section>
}
