/** "Fornada de Ouro: Manhã no BrasaPão".
 * Nota por nota dos 18 segundos enviados pelo usuário. Os compassos
 * subsequentes são variações instrumentais desse mesmo motivo.
 */
import type {ScoreNote,ScoreSection} from './medievalScore'
type Event=[string,string,number,number,number,string]
const original:Event[]=[
 ['Piano vertical','C4',0,1,.45,'Introdução'],
 ['Piano vertical','E4',0,1,.4,'Introdução'],
 ['Piano vertical','G4',0,1,.4,'Introdução'],
 ['Glockenspiel','G5',.5,.5,.5,'Introdução'],
 ['Glockenspiel','E5',1,.5,.5,'Introdução'],
 ['Glockenspiel','C5',1.5,1,.55,'Introdução'],
 ['Contrabaixo pizzicato','C3',2,.5,.5,'Tema Principal'],
 ['Piano vertical','C4',2,1.8,.4,'Tema Principal'],
 ['Piano vertical','E4',2,1.8,.35,'Tema Principal'],
 ['Marimba','E5',2,.4,.65,'Tema Principal'],
 ['Marimba','G5',2.5,.4,.65,'Tema Principal'],
 ['Marimba','A5',3,.4,.7,'Tema Principal'],
 ['Marimba','G5',3.5,.5,.65,'Tema Principal'],
 ['Claves','C5',3,.2,.25,'Tema Principal'],
 ['Contrabaixo pizzicato','A3',4,.5,.5,'Tema Principal'],
 ['Piano vertical','A3',4,1.8,.4,'Tema Principal'],
 ['Piano vertical','C4',4,1.8,.35,'Tema Principal'],
 ['Flauta','C5',4,1,.55,'Tema Principal'],
 ['Flauta','D5',5,.5,.55,'Tema Principal'],
 ['Flauta','E5',5.5,.5,.6,'Tema Principal'],
 ['Pandeiro','C5',5,.3,.25,'Tema Principal'],
 ['Contrabaixo pizzicato','F3',6,.5,.5,'Variação'],
 ['Piano vertical','F3',6,1.8,.4,'Variação'],
 ['Piano vertical','A3',6,1.8,.35,'Variação'],
 ['Violino pizzicato','F5',6,.4,.6,'Variação'],
 ['Violino pizzicato','E5',6.5,.4,.6,'Variação'],
 ['Violino pizzicato','D5',7,.4,.6,'Variação'],
 ['Violino pizzicato','C5',7.5,.5,.6,'Variação'],
 ['Contrabaixo pizzicato','G3',8,.5,.5,'Variação'],
 ['Piano vertical','G3',8,1.8,.4,'Variação'],
 ['Piano vertical','B3',8,1.8,.35,'Variação'],
 ['Marimba','D5',8,.5,.65,'Variação'],
 ['Marimba','E5',8.5,.5,.65,'Variação'],
 ['Marimba','D5',9,.5,.65,'Variação'],
 ['Glockenspiel','C6',9.5,.5,.5,'Variação'],
 ['Triângulo','C6',9.5,.4,.25,'Variação'],
 ['Contrabaixo pizzicato','C3',10,.5,.5,'Encerramento do Loop'],
 ['Piano vertical','C4',10,1.8,.4,'Encerramento do Loop'],
 ['Piano vertical','E4',10,1.8,.35,'Encerramento do Loop'],
 ['Flauta','G5',10,1,.6,'Encerramento do Loop'],
 ['Flauta','E5',11,1,.55,'Encerramento do Loop'],
 ['Pandeiro','C5',11,.3,.25,'Encerramento do Loop'],
 ['Contrabaixo pizzicato','A3',12,.5,.5,'Encerramento do Loop'],
 ['Piano vertical','A3',12,1.8,.4,'Encerramento do Loop'],
 ['Piano vertical','C4',12,1.8,.35,'Encerramento do Loop'],
 ['Marimba','C5',12,.5,.65,'Encerramento do Loop'],
 ['Marimba','D5',12.5,.5,.65,'Encerramento do Loop'],
 ['Marimba','E5',13,.5,.7,'Encerramento do Loop'],
 ['Glockenspiel','G5',13.5,.5,.6,'Encerramento do Loop'],
 ['Contrabaixo pizzicato','F3',14,.5,.5,'Encerramento do Loop'],
 ['Piano vertical','F3',14,1.8,.4,'Encerramento do Loop'],
 ['Piano vertical','A3',14,1.8,.35,'Encerramento do Loop'],
 ['Violino pizzicato','A5',14,.5,.6,'Encerramento do Loop'],
 ['Violino pizzicato','G5',14.5,.5,.6,'Encerramento do Loop'],
 ['Contrabaixo pizzicato','G3',16,.5,.5,'Encerramento do Loop'],
 ['Piano vertical','G3',16,2,.4,'Encerramento do Loop'],
 ['Piano vertical','B3',16,2,.35,'Encerramento do Loop'],
 ['Flauta','E5',16,1,.6,'Encerramento do Loop'],
 ['Glockenspiel','C6',17.5,.5,.65,'Encerramento do Loop'],
 ['Triângulo','C6',18,.8,.3,'Encerramento do Loop']
]
const pitch:Record<string,number>={C:0,D:2,E:4,F:5,G:7,A:9,B:11}
function midi(name:string):number{
 const m=/^([A-G])(#?)([0-8])$/.exec(name)
 if(!m)throw Error('Nota inválida: '+name)
 return (+m[3]+1)*12+pitch[m[1]]+(m[2]==='#'?1:0)
}
export const BRASA_TITLE='Fornada de Ouro: Manhã no BrasaPão'
export const BRASA_BPM=116
export const BRASA_INSTRUMENTS=['Piano vertical','Glockenspiel','Marimba','Contrabaixo pizzicato','Flauta','Violino pizzicato','Pandeiro','Claves','Triângulo'] as const
export const BRASA_CYCLE=19
export const BRASA_REPEATS=16
export const BRASA_DURATION=BRASA_CYCLE*BRASA_REPEATS
export const BRASA_SECTIONS:ScoreSection[]=[
 {name:'Acendendo o forno',description:'Apresentação do motivo enviado',at:0},
 {name:'Primeiros pães',description:'A melodia ganha movimento',at:BRASA_CYCLE*2},
 {name:'Mãos na massa',description:'Marimba e piano em destaque',at:BRASA_CYCLE*4},
 {name:'Balcão cheio',description:'Ritmos leves e contrapontos',at:BRASA_CYCLE*7},
 {name:'Pausa para o café',description:'A flauta assume a melodia',at:BRASA_CYCLE*10},
 {name:'A última fornada',description:'Retorno alegre e despedida',at:BRASA_CYCLE*13}
]
export const BRASA_SCORE:ScoreNote[]=Array.from({length:BRASA_REPEATS},(_,repeat)=>original.map(([instrument,note,start,seconds,vol],index)=>{
 let loudness=vol
 // We preserve the submitted notes, timing and dynamics exactly on repeat 0.
 if(repeat>0){
  if(repeat%4===2&&instrument==='Glockenspiel')loudness*=.52
  if(repeat%4===1&&instrument==='Flauta')loudness*=1.12
  if(repeat>=10&&repeat<=11&&instrument==='Marimba')loudness*=.6
  if(repeat===15)loudness*=.75
  // Alternating emphasis to give the loop a larger song-like arc.
  if(repeat%4===3&&index%3===0)loudness*=.82
 }
 return {instrument,midi:midi(note),start:repeat*BRASA_CYCLE+start,gain:Math.min(1,loudness),duration:seconds}
})).flat().sort((a,b)=>a.start-b.start)
