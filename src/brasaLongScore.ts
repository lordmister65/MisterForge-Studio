/** BrasaPão — jornada longa (~20 min), composta a partir dos temas aprovados.
 * O motivo original de 54 segundos permanece intacto na biblioteca.
 * As variações são calculadas em uma grade única de 124 BPM.
 */
import type {ScoreNote,ScoreSection} from './medievalScore'
import {BRASA_DYNAMIC_SCORE,BRASA_DYNAMIC_INSTRUMENTS} from './brasaDynamicScore'
export const BRASA_LONG_TITLE='BrasaPão: Um Dia na Padaria'
export const BRASA_LONG_BPM=124
const BEAT=60/BRASA_LONG_BPM
const BAR=4*BEAT
const TOTAL_BARS=620
export const BRASA_LONG_DURATION=TOTAL_BARS*BAR
export const BRASA_LONG_INSTRUMENTS=BRASA_DYNAMIC_INSTRUMENTS
type Chapter={name:string;description:string;bar:number;shift:number}
const chapters:Chapter[]=[{"name":"Abertura — Portas abertas","description":"Piano e Flauta apresentam o tema com leveza","bar":0,"shift":0},{"name":"Primeiros clientes","description":"A melodia ganha pequenas respostas e novo colorido","bar":52,"shift":0},{"name":"Cheiro de pão","description":"O tema se transforma e a harmonia passeia","bar":104,"shift":5},{"name":"Balcão cheio","description":"Mais movimento, mantendo o clima acolhedor","bar":156,"shift":5},{"name":"Sol no vitral","description":"A Flauta retoma a liderança com variações","bar":208,"shift":7},{"name":"Meio-dia na padaria","description":"Ponto mais animado: contrapontos e percussão delicada","bar":260,"shift":7},{"name":"Uma conversa ao café","description":"Redução de densidade e espaço para respirar","bar":312,"shift":2},{"name":"Outra fornada","description":"Nova subida gradual da energia","bar":364,"shift":2},{"name":"Tarde dourada","description":"Motivos transformados sobre acordes suaves","bar":416,"shift":5},{"name":"Últimos pedidos","description":"Uma última passagem movimentada, sem exageros","bar":468,"shift":0},{"name":"Luzes se apagando","description":"Flauta e Piano ficam mais íntimos","bar":520,"shift":0},{"name":"Encerramento — Última xícara","description":"Final calmo com resolução de Dó maior","bar":572,"shift":0}]
export const BRASA_LONG_SECTIONS:ScoreSection[]=chapters.map(c=>({name:c.name,description:c.description,at:c.bar*BAR}))
type Note=ScoreNote&{duration:number}
const base=BRASA_DYNAMIC_SCORE as Note[]
// Each source event belongs to a 28-bar original phrase.
const baseBars:Note[][]=Array.from({length:28},()=>[])
for(const n of base){
 const bar=Math.max(0,Math.min(27,Math.floor((n.start+0.0001)/BAR)))
 baseBars[bar].push(n)
}
function chapterAt(bar:number):number{
 for(let i=chapters.length-1;i>=0;i--)if(bar>=chapters[i].bar)return i
 return 0
}
function createLongScore():Note[]{
 const result:Note[]=[]
 for(let bar=0;bar<TOTAL_BARS;bar++){
  const chapterIndex=chapterAt(bar)
  const chapter=chapters[chapterIndex]
  const within=bar-chapter.bar
  const sourceBar=(bar+Math.floor(within/8)*5+chapterIndex*3)%28
  const phrase=baseBars[sourceBar]
  const energy=chapterIndex>=10?Math.max(.17,1-(bar-520)/104):chapterIndex===6?.48:chapterIndex===5?1:.72
  const isEnd=bar>=572
  for(const n of phrase){
   const melodic=/Flauta|Marimba|Glockenspiel/.test(n.instrument)
   const piano=n.instrument==='Piano vertical'
   const bass=n.instrument==='Contrabaixo pizzicato'
   const percussion=/Pandeiro|Triângulo/.test(n.instrument)
   // The original's melody is led by flute in the opening, with occasional
   // bell/marimba answers in the energetic middle chapters.
   let instrument=n.instrument
   if(instrument==='Marimba'&&(chapterIndex===0||chapterIndex===10||chapterIndex===11))instrument='Flauta'
   if(percussion&&(chapterIndex===0||chapterIndex===6||chapterIndex>=10))continue
   if(instrument==='Violino pizzicato'&&(chapterIndex===0||chapterIndex===6||chapterIndex>=10))continue
   if(instrument==='Glockenspiel'&&chapterIndex>=10)continue
   if(instrument==='Marimba'&&chapterIndex===6)continue
   // Keep rhythm and harmonic foundation, progressively thinning the ending.
   const relative=n.start-sourceBar*BAR
   const noteStart=bar*BAR+Math.max(0,relative)
   if(noteStart>=BRASA_LONG_DURATION-.02)continue
   const variant=(Math.floor(bar/8)+chapterIndex)%4
   // Small phrase changes: passing-note/octave variation, never random chromatic clashes.
   let pitch=n.midi+chapter.shift
   if(melodic&&variant===1&&bar%4===2)pitch+=12
   if(melodic&&variant===3&&bar%4===1)pitch-=12
   pitch=Math.max(40,Math.min(92,pitch))
   // Gradually soften the dynamics, especially the closing minutes.
   const strength=isEnd?Math.max(.20,.75-(bar-572)/90):energy
   const gain=n.gain*strength*(melodic?1.04:piano?1.07:bass?.95:.9)
   const length=Math.min(n.duration+(instrument==='Flauta'?.055:0),BRASA_LONG_DURATION-noteStart)
   result.push({instrument,midi:pitch,start:+noteStart.toFixed(5),duration:+length.toFixed(5),gain:+Math.max(.025,Math.min(.78,gain)).toFixed(4)})
  }
  // A stable sustaining piano bed even when the source bar has no chord.
  if(!phrase.some(n=>n.instrument==='Piano vertical')){
   const root=(chapter.shift===7?55:chapter.shift===5?53:chapter.shift===2?50:48)
   for(const interval of [0,4,7])result.push({instrument:'Piano vertical',midi:root+interval,start:+(bar*BAR).toFixed(5),duration:+(BAR*.95).toFixed(5),gain:.12*energy})
  }
 }
 // A dedicated cadential ending: C major, thinning out into silence.
 const last=TOTAL_BARS-2
 for(const [i,midi] of [48,52,55,60].entries()){
  result.push({instrument:'Piano vertical',midi,start:+(last*BAR).toFixed(5),duration:+(BAR*1.85).toFixed(5),gain:.11-(i*.012)})
 }
 result.push({instrument:'Flauta',midi:72,start:+(last*BAR).toFixed(5),duration:+(BAR*1.48).toFixed(5),gain:.15})
 return result.sort((a,b)=>a.start-b.start)
}
export const BRASA_LONG_SCORE:Note[]=createLongScore()
