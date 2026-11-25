/** BrasaPão — menu inicial, versão estendida transcrita do usuário.
 * Os 33 eventos chegam até 23s; a janela do menu é de 24s.
 * BPM 116 herdado do tema BrasaPão. As durações e dinâmicas foram preservadas.
 */
import type {ScoreNote,ScoreSection} from './medievalScore'
type Event=[instrument:string,note:string,start:number,duration:number,gain:number]
const events:Event[]=[
 ['Piano vertical','C4',0,2,.45],
 ['Piano vertical','E4',0,2,.4],
 ['Piano vertical','G4',0,2,.4],
 ['Glockenspiel','C6',.5,.5,.55],
 ['Marimba','G5',1.5,.5,.6],
 ['Contrabaixo pizzicato','C3',2,.8,.5],
 ['Piano vertical','A3',3,2,.4],
 ['Piano vertical','C4',3,2,.35],
 ['Marimba','E5',3,.5,.65],
 ['Marimba','A5',4,.5,.65],
 ['Triângulo','C6',4.5,.4,.25],
 ['Contrabaixo pizzicato','F3',6,.8,.5],
 ['Piano vertical','F3',6,2,.4],
 ['Piano vertical','A3',6,2,.35],
 ['Flauta','C5',6.5,1,.6],
 ['Flauta','E5',7.5,1,.6],
 ['Pandeiro','C5',8,.4,.25],
 ['Contrabaixo pizzicato','G3',10,.8,.5],
 ['Piano vertical','G3',10,2,.4],
 ['Piano vertical','B3',10,2,.35],
 ['Flauta','G5',10.5,1.5,.65],
 ['Glockenspiel','E6',12,.6,.6],
 ['Contrabaixo pizzicato','C3',14,.8,.5],
 ['Piano vertical','C4',14,2.5,.45],
 ['Piano vertical','E4',14,2.5,.4],
 ['Marimba','C6',15,1,.7],
 ['Marimba','G5',16,1,.65],
 ['Contrabaixo pizzicato','A3',18,.8,.5],
 ['Piano vertical','A3',18,2.5,.4],
 ['Piano vertical','F4',18,2.5,.35],
 ['Flauta','E5',18.5,1.5,.6],
 ['Glockenspiel','C6',20.5,.8,.65],
 ['Triângulo','C6',22,1,.3]
]
const pc:Record<string,number>={C:0,D:2,E:4,F:5,G:7,A:9,B:11}
function midi(note:string):number{
 const m=/^([A-G])(#?)([0-8])$/.exec(note)
 if(!m)throw Error('Nota inválida: '+note)
 return (Number(m[3])+1)*12+pc[m[1]]+(m[2]?1:0)
}
export const MENU_TITLE='BrasaPão: Música do Menu Inicial'
export const MENU_BPM=116
export const MENU_DURATION=24
export const MENU_INSTRUMENTS=['Piano vertical','Glockenspiel','Marimba','Contrabaixo pizzicato','Triângulo','Flauta','Pandeiro'] as const
export const MENU_SECTIONS:ScoreSection[]=[
 {name:'Menu - Introdução',description:'Piano acolhedor e brilho do glockenspiel',at:0},
 {name:'Menu - Ritmo A',description:'O baixo e a marimba iniciam o movimento',at:2},
 {name:'Menu - Ritmo B',description:'A flauta entra suavemente',at:6},
 {name:'Menu - Desenvolvimento',description:'O tema se expande',at:10},
 {name:'Menu - Expansão',description:'O piano retorna ao acorde principal',at:14},
 {name:'Menu - Finalização do Loop',description:'Uma despedida leve, pronta para nova variação',at:18}
]
export const MENU_SCORE:(ScoreNote&{duration:number})[]=events.map(([instrument,note,start,duration,gain])=>({
 instrument,midi:midi(note),start,duration,gain
})).sort((a,b)=>a.start-b.start)
