import { useEffect, useRef, useState } from 'react'
import Instruments from './Instruments'
type Track={id:string,name:string,buffer:AudioBuffer,offset:number,trimStart:number,trimEnd:number,volume:number,mute:boolean,color:string,noiseReduction:number}
type Mood='tensao'|'terror'|'magia'|'ficcao'
const palette=['#c48cfc','#84d1f2','#f5a7d9','#b4d486','#f4cc83']
const moods:Record<Mood,{label:string,filter:number,dist:number,echo:number,space:number}>={
  tensao:{label:'Tensão crescente',filter:900,dist:.18,echo:.25,space:.4},
  terror:{label:'Terror profundo',filter:1800,dist:.58,echo:.35,space:.5},
  magia:{label:'Magia etérea',filter:8000,dist:.06,echo:.4,space:.7},
  ficcao:{label:'Ficção científica',filter:3800,dist:.4,echo:.65,space:.5}
}
const fmt=(n:number)=>{const s=Math.max(0,n);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0')}
const clamp=(v:number,a:number,b:number)=>Math.min(b,Math.max(a,v))
function Wave({buffer,color}:{buffer:AudioBuffer,color:string}){
 const ref=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{const canvas=ref.current;if(!canvas)return;const draw=()=>{const width=canvas.clientWidth,height=canvas.clientHeight;if(!width||!height)return;canvas.width=width*devicePixelRatio;canvas.height=height*devicePixelRatio;const g=canvas.getContext('2d');if(!g)return;g.scale(devicePixelRatio,devicePixelRatio);const samples=buffer.getChannelData(0),step=Math.max(1,Math.floor(samples.length/width));g.clearRect(0,0,width,height);g.strokeStyle=color;g.lineWidth=1.5;g.beginPath();for(let x=0;x<width;x++){let min=1,max=-1;for(let i=x*step;i<Math.min(samples.length,(x+1)*step);i+=Math.max(1,Math.floor(step/30))){min=Math.min(min,samples[i]);max=Math.max(max,samples[i])}if(min>max)min=max=0;g.moveTo(x,(1-max)*height/2);g.lineTo(x,(1-min)*height/2)}g.stroke()};draw();const obs=new ResizeObserver(draw);obs.observe(canvas);return()=>obs.disconnect()},[buffer,color])
 return <canvas className="wave" ref={ref}/>
}
function distortionCurve(amount:number){const c=new Float32Array(2048),k=amount*32;for(let i=0;i<c.length;i++){const x=2*i/(c.length-1)-1;c[i]=(1+k)*x/(1+k*Math.abs(x))}return c}
function impulse(ctx:BaseAudioContext,seconds:number){const b=ctx.createBuffer(2,Math.ceil(ctx.sampleRate*seconds),ctx.sampleRate);for(let channel=0;channel<2;channel++){const data=b.getChannelData(channel);for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*Math.pow(1-i/data.length,2.4)}return b}
const noiseCache=new WeakMap<AudioBuffer,Map<number,AudioBuffer>>()
function reduceNoise(source:AudioBuffer,strength:number):AudioBuffer{
 if(strength<=0)return source
 const key=Math.round(strength/5)*5
 let cache=noiseCache.get(source)
 if(cache?.has(key))return cache.get(key)!
 const threshold=.003+key/100*.045
 const out=new AudioBuffer({length:source.length,sampleRate:source.sampleRate,numberOfChannels:source.numberOfChannels})
 for(let channel=0;channel<source.numberOfChannels;channel++){
  const data=source.getChannelData(channel),clean=out.getChannelData(channel)
  let envelope=0,gain=1
  for(let i=0;i<data.length;i++){
   const value=Math.abs(data[i])
   envelope+=(value-envelope)*(value>envelope?.09:.003)
   const target=envelope<threshold?.08:1
   gain+=(target-gain)*(target>gain?.008:.0008)
   clean[i]=data[i]*gain
  }
 }
 if(!cache){cache=new Map();noiseCache.set(source,cache)}
 cache.set(key,out);return out
}
function graph(ctx:AudioContext|OfflineAudioContext,tracks:Track[],preset:Mood,intensity:number,at:number){
 const presetValues=moods[preset],power=intensity/100
 const filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=19000-(19000-presetValues.filter)*power
 const shape=ctx.createWaveShaper();shape.curve=distortionCurve(presetValues.dist*power);shape.oversample='2x'
 const mix=ctx.createGain();mix.gain.value=.85;filter.connect(shape);shape.connect(mix);mix.connect(ctx.destination)
 const echo=presetValues.echo*power
 if(echo){const delay=ctx.createDelay(2),feedback=ctx.createGain(),wet=ctx.createGain();delay.delayTime.value=.28;feedback.gain.value=echo*.55;wet.gain.value=echo*.42;shape.connect(delay);delay.connect(wet);wet.connect(mix);delay.connect(feedback);feedback.connect(delay)}
 const space=presetValues.space*power
 if(space){const conv=ctx.createConvolver(),wet=ctx.createGain();conv.buffer=impulse(ctx,1.2+space*1.8);wet.gain.value=space*.4;shape.connect(conv);conv.connect(wet);wet.connect(mix)}
 const sources:AudioBufferSourceNode[]=[]
 tracks.filter(t=>!t.mute).forEach(t=>{const intoClip=Math.max(0,at-t.offset),delay=Math.max(0,t.offset-at),start=t.trimStart+intoClip,remaining=t.trimEnd-start;if(remaining<=0)return;const src=ctx.createBufferSource(),gain=ctx.createGain();gain.gain.value=t.volume;src.buffer=reduceNoise(t.buffer,t.noiseReduction);const highpass=ctx.createBiquadFilter();highpass.type='highpass';highpass.frequency.value=35+t.noiseReduction*1.2;src.connect(highpass);highpass.connect(gain);gain.connect(filter);src.start(delay,start,remaining);sources.push(src)})
 return sources
}
function toWav(buffer:AudioBuffer){const nch=Math.min(2,buffer.numberOfChannels),size=44+buffer.length*nch*2,ab=new ArrayBuffer(size),v=new DataView(ab);let p=0
 const str=(s:string)=>{for(const c of s)v.setUint8(p++,c.charCodeAt(0))}
 const u16=(n:number)=>{v.setUint16(p,n,true);p+=2},u32=(n:number)=>{v.setUint32(p,n,true);p+=4}
 str('RIFF');u32(size-8);str('WAVEfmt ');u32(16);u16(1);u16(nch);u32(buffer.sampleRate);u32(buffer.sampleRate*nch*2);u16(nch*2);u16(16);str('data');u32(size-44)
 for(let i=0;i<buffer.length;i++)for(let c=0;c<nch;c++){const x=clamp(buffer.getChannelData(c)[i],-1,1);v.setInt16(p,x<0?x*32768:x*32767,true);p+=2}
 return new Blob([ab],{type:'audio/wav'})
}
export default function App(){
 const [tracks,setTracks]=useState<Track[]>([])
 const [selected,setSelected]=useState<string|null>(null)
 const [mood,setMood]=useState<Mood>('tensao'),[intensity,setIntensity]=useState(65)
 const [playing,setPlaying]=useState(false),[position,setPosition]=useState(0),[notice,setNotice]=useState('Pronto para criar'),[working,setWorking]=useState(false)
 const input=useRef<HTMLInputElement>(null),audio=useRef<AudioContext|null>(null),sources=useRef<AudioBufferSourceNode[]>([]),startTime=useRef(0),frame=useRef(0),recorder=useRef<MediaRecorder|null>(null)
 const total=Math.max(10,...tracks.map(t=>t.offset+t.trimEnd-t.trimStart)),active=tracks.find(t=>t.id===selected)
 const update=(id:string,values:Partial<Track>)=>{stop();setTracks(ts=>ts.map(t=>t.id===id?{...t,...values}:t))}
 function stop(){sources.current.forEach(s=>{try{s.stop()}catch{}});sources.current=[];setPlaying(false);cancelAnimationFrame(frame.current)}
 async function add(files:FileList|File[]){try{const ctx=audio.current??new AudioContext();audio.current=ctx;const result:Track[]=[];for(const file of Array.from(files)){const buffer=await ctx.decodeAudioData(await file.arrayBuffer());result.push({id:crypto.randomUUID(),name:file.name,buffer,offset:0,trimStart:0,trimEnd:buffer.duration,volume:1,mute:false,noiseReduction:0,color:palette[(tracks.length+result.length)%palette.length]})}setTracks(prev=>[...prev,...result]);setSelected(result.at(-1)?.id??null);setNotice(result.length+' áudio(s) importado(s)')}catch{setNotice('Não foi possível abrir o arquivo. Tente WAV ou MP3.')}}
 function addInstrumentNote(buffer:AudioBuffer,name:string){
  stop()
  const id=crypto.randomUUID()
  setTracks(ts=>[...ts,{id,name,buffer,offset:position,trimStart:0,trimEnd:buffer.duration,volume:.8,mute:false,noiseReduction:0,color:palette[ts.length%palette.length]}])
  setSelected(id);setNotice('Nota adicionada à linha do tempo')
 }
 function play(){if(!tracks.length)return;if(playing){stop();return}const ctx=audio.current??new AudioContext();audio.current=ctx;void ctx.resume();const at=position>=total?0:position;startTime.current=ctx.currentTime-at;sources.current=graph(ctx,tracks,mood,intensity,at);setPlaying(true)
 const tick=()=>{const t=ctx.currentTime-startTime.current;setPosition(Math.min(total,t));if(t>=total+2){stop();setPosition(0)}else frame.current=requestAnimationFrame(tick)};frame.current=requestAnimationFrame(tick)}
 useEffect(()=>()=>{sources.current.forEach(s=>{try{s.stop()}catch{}});cancelAnimationFrame(frame.current)},[])
 async function record(){if(recorder.current?.state==='recording'){recorder.current.stop();return}try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});const chunks:Blob[]=[];const r=new MediaRecorder(stream);recorder.current=r;r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};r.onstop=async()=>{stream.getTracks().forEach(t=>t.stop());await add([new File(chunks,'gravacao.webm',{type:r.mimeType})]);recorder.current=null};r.start();setNotice('Gravando… clique novamente para encerrar')}catch{setNotice('Microfone indisponível. Use HTTPS e autorize o acesso.')}}
 async function exportWav(){if(!tracks.length||working)return;stop();setWorking(true);setNotice('Renderizando mixagem WAV…');try{const sampleRate=44100;const ctx=new OfflineAudioContext(2,Math.ceil((total+4)*sampleRate),sampleRate);graph(ctx,tracks,mood,intensity,0);const rendered=await ctx.startRendering();const blob=toWav(rendered),url=URL.createObjectURL(blob),anchor=document.createElement('a');anchor.href=url;anchor.download='MisterForgeFX-mixagem.wav';anchor.click();setTimeout(()=>URL.revokeObjectURL(url),20000);setNotice('Mixagem exportada com sucesso')}catch{setNotice('Erro ao exportar a mixagem')}finally{setWorking(false)}}
 function saveLayout(){const layout={version:1,app:'MisterForge FX',mood,intensity,tracks:tracks.map(({id,name,offset,trimStart,trimEnd,volume,mute,color,noiseReduction})=>({id,name,offset,trimStart,trimEnd,volume,mute,color,noiseReduction})),note:'Salve também os áudios originais: este arquivo guarda somente a organização da sessão.'};const url=URL.createObjectURL(new Blob([JSON.stringify(layout,null,2)],{type:'application/json'})),anchor=document.createElement('a');anchor.href=url;anchor.download='misterforge-sessao.json';anchor.click();setTimeout(()=>URL.revokeObjectURL(url),10000);setNotice('Layout salvo; guarde os áudios originais também')}
 return <div className="shell">
 <header className="topbar"><div className="brand"><span className="brandmark">〽</span><div><strong>MisterForge <em>FX</em></strong><small>Estúdio de transformação sonora</small></div></div><span className="chip">● {notice}</span></header>
 <section className="hero"><div><span className="eyebrow">SEU ESTÚDIO CRIATIVO · VERSÃO 0.4</span><h1>Crie atmosferas a partir de <span>qualquer som.</span></h1><p>Importe, combine, transforme e exporte. Tudo no navegador, sem enviar suas gravações para servidores.</p></div><div className="heroicon">◉</div></section>
 <div className="workspace"><main className="main">
 <div className="panel"><div className="panelhead"><div><h2>01 · Linha do tempo</h2><p>Organize suas gravações em faixas independentes.</p></div><div className="actions"><button onClick={()=>input.current?.click()} className="primary">＋ Importar áudio</button><button onClick={()=>void record()}>{recorder.current?.state==='recording'?'■ Encerrar gravação':'● Gravar'}</button><input ref={input} hidden multiple type="file" accept="audio/*" onChange={e=>{if(e.target.files)void add(e.target.files);e.target.value=''}}/></div></div>
 <div className="transport"><button className="play" onClick={play} disabled={!tracks.length}>{playing?'■ Parar':'▶ Reproduzir'}</button><button onClick={()=>{stop();setPosition(0)}}>↺ Início</button><label className="clock">{fmt(position)} <span>/ {fmt(total)}</span></label></div>
 <div className="timeline"><div className="ruler"><span>FAIXAS</span><div className="ticks">{Array.from({length:6},(_,i)=><span key={i}>{fmt(total*i/5)}</span>)}</div></div>
 {tracks.length===0?<div className="empty"><div className="emptyicon">≈</div><strong>Sua criação começa com um som.</strong><p>Importe um áudio ou grave o som de um objeto com o microfone.</p></div>:tracks.map(t=><div className={'track '+(selected===t.id?'chosen':'')} key={t.id} onClick={()=>setSelected(t.id)}><div className="trackname"><strong title={t.name}>{t.name}</strong><small>{fmt(t.trimEnd-t.trimStart)} · {Math.round(t.volume*100)}%</small></div><div className="lane" onClick={e=>{if(e.target===e.currentTarget){stop();setPosition((e.clientX-e.currentTarget.getBoundingClientRect().left)/e.currentTarget.clientWidth*total)}}}><div className="clip" style={{left:(t.offset/total*100)+'%',width:((t.trimEnd-t.trimStart)/total*100)+'%',background:t.color+'24',borderColor:t.color}} title={t.name}><div className="trimmedWave" style={{width:(t.buffer.duration/(t.trimEnd-t.trimStart)*100)+'%',marginLeft:(-t.trimStart/(t.trimEnd-t.trimStart)*100)+'%'}}><Wave buffer={t.buffer} color={t.color}/></div></div></div></div>)}
 {tracks.length>0&&<div className="playline" style={{left:'calc(185px + (100% - 185px) * '+(position/total)+')'}}/>}</div>
 <p className="help">Selecione uma faixa para recortar o início ou o fim, ajustar volume e posicionar no tempo. Clique na área vazia para mover a reprodução.</p></div>
 <div className="panel"><div className="panelhead"><div><h2>02 · Faixa selecionada</h2><p>Controles simples, apenas quando você precisar.</p></div></div>{active?<div className="trackcontrols"><div className="field"><label>Nome da faixa</label><input value={active.name} onChange={e=>update(active.id,{name:e.target.value})}/></div><div className="field"><label>Volume · {Math.round(active.volume*100)}%</label><input type="range" min="0" max="2" step=".01" value={active.volume} onChange={e=>update(active.id,{volume:+e.target.value})}/></div><div className="field"><label>Início da faixa · {active.offset.toFixed(1)}s</label><input type="range" min="0" max={Math.max(30,total)} step=".1" value={active.offset} onChange={e=>update(active.id,{offset:+e.target.value})}/></div><div className="field"><label>Recortar início · {active.trimStart.toFixed(2)}s</label><input type="range" min="0" max={Math.max(0,active.trimEnd-.05)} step=".05" value={active.trimStart} onChange={e=>update(active.id,{trimStart:Math.min(+e.target.value,active.trimEnd-.05)})}/></div><div className="field"><label>Recortar fim · {active.trimEnd.toFixed(2)}s</label><input type="range" min={active.trimStart+.05} max={active.buffer.duration} step=".05" value={active.trimEnd} onChange={e=>update(active.id,{trimEnd:Math.max(active.trimStart+.05,+e.target.value)})}/></div><div className="field"><label>Redução de ruído · {active.noiseReduction}%</label><input type="range" min="0" max="100" step="5" value={active.noiseReduction} onChange={e=>update(active.id,{noiseReduction:+e.target.value})}/><small className="help">Redução básica de ruídos em pausas; não remove totalmente ruído durante fala.</small></div><div className="actions"><button onClick={()=>{stop();setTracks(ts=>[...ts,{...active,id:crypto.randomUUID(),name:active.name+' (cópia)',offset:active.offset+active.trimEnd-active.trimStart}])}}>Duplicar clipe</button><button onClick={()=>update(active.id,{mute:!active.mute})}>{active.mute?'🔊 Ativar faixa':'🔇 Silenciar'}</button><button className="danger" onClick={()=>{stop();setTracks(ts=>ts.filter(t=>t.id!==active.id));setSelected(null)}}>Excluir faixa</button></div></div>:<p className="help">Escolha uma faixa na linha do tempo para editar.</p>}</div>
 <Instruments onNote={addInstrumentNote}/></main><aside className="sidebar"><div className="panel"><h2>03 · Laboratório criativo</h2><p>Selecione a atmosfera que você quer provocar.</p><div className="moods">{(Object.keys(moods) as Mood[]).map((k)=><button key={k} className={mood===k?'selected':''} onClick={()=>setMood(k)}>{k==='tensao'?'🌒':k==='terror'?'☠':k==='magia'?'✦':'◈'} {moods[k].label}</button>)}</div><label className="sliderlabel">Intensidade <span>{intensity}%</span></label><input className="slider" type="range" min="0" max="100" value={intensity} onChange={e=>setIntensity(+e.target.value)}/><p className="help">Filtros, texturas, eco e espaço são combinados automaticamente. Não depende de pitch.</p></div>
 <div className="panel"><h2>04 · Exportar</h2><p>Combine todas as faixas em um arquivo WAV para jogos e vídeos.</p><button disabled={!tracks.length||working} className="export" onClick={()=>void exportWav()}>{working?'Processando…':'↓ Exportar mixagem WAV'}</button><button disabled={!tracks.length} className="secondarywide" onClick={saveLayout}>↓ Salvar layout da sessão (.json)</button><p className="help">O JSON salva somente a organização, não os dados dos áudios. O arquivo WAV contém a mixagem.</p></div></aside></div>
 <footer>MisterForge FX · React + TypeScript · Processamento local no navegador</footer></div>
}