/** BrasaPão — Menu inicial: Abertura da Taverna.
 * Partitura recebida do usuário, 35 segundos, em Sol maior.
 * Os tempos, durações, volumes e alturas foram transcritos fielmente.
 * Violoncelo solo -> Violoncelo: nome real do instrumento na VSCO CE.
 */
import type {ScoreNote,ScoreSection} from './medievalScore'
type Event=[instrument:string,note:string,start:number,duration:number,gain:number]
const events:Event[]=[
 ['Harpa','G3',0,2.5,.45],
 ['Harpa','B3',.5,2.5,.4],
 ['Harpa','D4',1,2.5,.4],
 ['Flauta curta','B4',2,1,.6],
 ['Flauta curta','D5',3,1.5,.65],
 ['Violoncelo pizzicato','G2',4.5,.8,.5],
 ['Piano vertical','E3',4.5,2.5,.4],
 ['Piano vertical','G3',4.5,2.5,.35],
 ['Violino solo','E5',5,1.2,.65],
 ['Violino solo','G5',6.2,1.2,.65],
 ['Triângulo','C6',7,.5,.3],
 ['Violoncelo pizzicato','C3',8.5,.8,.5],
 ['Piano vertical','C3',8.5,2.5,.4],
 ['Piano vertical','E3',8.5,2.5,.35],
 ['Flauta','E5',9,1.5,.6],
 ['Flauta','C5',10.5,1.5,.6],
 ['Pandeiro','C5',11.5,.4,.25],
 ['Violoncelo pizzicato','D3',13,.8,.5],
 ['Piano vertical','D3',13,2.5,.4],
 ['Piano vertical','F#3',13,2.5,.35],
 ['Marimba','D5',13.5,.6,.7],
 ['Marimba','A5',14.5,.6,.7],
 ['Glockenspiel','B5',15.5,.8,.65],
 ['Violoncelo pizzicato','G2',17.5,.8,.5],
 ['Violinos em conjunto','G4',17.5,3.5,.5],
 ['Violinos em conjunto','B4',17.5,3.5,.45],
 ['Flauta','G5',18,2,.7],
 ['Flauta','B5',20,1.5,.7],
 ['Triângulo','C6',20.5,.6,.3],
 ['Contrabaixo pizzicato','E2',22,.8,.5],
 ['Piano vertical','E3',22,2.5,.35],
 ['Harpa','G4',22.5,2,.4],
 ['Violoncelo','B3',23.5,2,.6],
 ['Contrabaixo pizzicato','D3',26,.8,.5],
 ['Piano vertical','D3',26,3,.4],
 ['Piano vertical','F#3',26,3,.35],
 ['Glockenspiel','D6',27,1,.65],
 ['Flauta curta','A5',28.5,1.5,.6],
 ['Harpa','G3',31,4,.45],
 ['Harpa','D4',31.5,3.5,.4],
 ['Triângulo','C6',33,1.5,.35]
]
const pitch:Record<string,number>={C:0,D:2,E:4,F:5,G:7,A:9,B:11}
function midi(note:string):number{
 const m=/^([A-G])(#?)([0-8])$/.exec(note)
 if(!m)throw new Error('Nota inválida: '+note)
 return (Number(m[3])+1)*12+pitch[m[1]]+(m[2]?1:0)
}
export const TAVERN_TITLE='BrasaPão: Menu Inicial — Abertura da Taverna'
export const TAVERN_BPM=112
export const TAVERN_DURATION=35
export const TAVERN_INSTRUMENTS=[
 'Harpa','Flauta curta','Violoncelo pizzicato','Piano vertical',
 'Violino solo','Triângulo','Flauta','Pandeiro','Marimba',
 'Glockenspiel','Violinos em conjunto','Contrabaixo pizzicato','Violoncelo'
] as const
export const TAVERN_SECTIONS:ScoreSection[]=[
 {name:'Intro - Abertura da Taverna',description:'Harpa e flauta curta dão as boas-vindas',at:0},
 {name:'Tema A - Chegada do Aventureiro',description:'Piano e violino apresentam a aventura',at:4.5},
 {name:'Tema B - O Calor do Forno',description:'A flauta encontra o aconchego do forno',at:8.5},
 {name:'Desenvolvimento - A Fornada',description:'Marimba e glockenspiel iluminam a melodia',at:13},
 {name:'Clímax do Menu - Cheia a Taverna',description:'Cordas em conjunto e flauta mais heroica',at:17.5},
 {name:'Transição - Calmaria',description:'Harpa e violoncelo acalmam a taverna',at:22},
 {name:'Encerramento do Loop - O Convite',description:'Piano e flauta convidam para começar',at:26},
 {name:'Finalização - Pronto para Jogar',description:'Harpa encerra e prepara o retorno',at:31}
]
export const TAVERN_SCORE:(ScoreNote&{duration:number})[]=events.map(([instrument,note,start,duration,gain])=>({
 instrument,midi:midi(note),start,duration,gain
})).sort((a,b)=>a.start-b.start)
