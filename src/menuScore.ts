/** BrasaPão — menu inicial: arranjo mais animado a partir das 33 notas enviadas.
 * Preserva as alturas e dinâmicas de origem, reduz espaços vazios e adiciona
 * respostas melódicas leves. Os 24 segundos originais viram ~18 segundos.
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

// Contracantos originais para dar movimento e eliminar buracos perceptíveis.
// As notas enviadas continuam sendo a estrutura harmônica principal.
const fills:Event[]=[
 ['Marimba','E5',.95,.33,.32],['Marimba','G5',2.35,.38,.41],
 ['Piano vertical','E4',1.45,.55,.24],['Piano vertical','G4',1.45,.55,.2],
 ['Marimba','C6',4.65,.35,.42],['Marimba','A5',5.25,.4,.4],
 ['Piano vertical','E4',4.7,.55,.24],['Contrabaixo pizzicato','A3',4.95,.38,.27],
 ['Glockenspiel','A5',5.55,.3,.28],
 ['Marimba','A5',6.95,.42,.44],['Marimba','C6',8.4,.38,.44],
 ['Piano vertical','C4',7.55,.5,.23],['Piano vertical','F4',7.55,.5,.2],
 ['Marimba','G5',9.0,.45,.42],['Pandeiro','C5',9.55,.18,.15],
 ['Flauta','E5',9.15,.55,.4],
 ['Marimba','D5',11.0,.4,.4],['Marimba','G5',11.7,.4,.43],
 ['Piano vertical','D4',11.35,.55,.22],['Triângulo','C6',11.8,.22,.15],
 ['Marimba','G5',12.65,.4,.4],['Marimba','E5',13.25,.45,.42],
 ['Contrabaixo pizzicato','G3',12.5,.42,.32],
 ['Pandeiro','C5',13.15,.18,.17],
 ['Marimba','G5',14.5,.38,.42],['Glockenspiel','E6',16.65,.3,.28],
 ['Piano vertical','G4',15.65,.55,.22],['Marimba','E5',17.1,.4,.42],
 ['Marimba','A5',18.8,.38,.44],['Marimba','G5',19.6,.42,.4],
 ['Piano vertical','C4',19.4,.55,.23],['Piano vertical','F4',19.4,.55,.19],
 ['Flauta','C5',20.5,.65,.38],['Marimba','E5',21.1,.4,.4],
 ['Glockenspiel','G5',21.75,.3,.28],['Marimba','G5',22.35,.38,.36],
 // A última resposta prepara a volta para o primeiro acorde de Dó maior.
 ['Marimba','E5',23.05,.3,.32],['Glockenspiel','G5',23.35,.25,.22]
]
// Aproximar as entradas e dar balanço, sem transpor ou acelerar a afinação.
const TIME_SCALE=.75
const originalEvents=events.concat(fills)
const pc:Record<string,number>={C:0,D:2,E:4,F:5,G:7,A:9,B:11}
function midi(note:string):number{
 const m=/^([A-G])(#?)([0-8])$/.exec(note)
 if(!m)throw Error('Nota inválida: '+note)
 return (Number(m[3])+1)*12+pc[m[1]]+(m[2]?1:0)
}
export const MENU_TITLE='BrasaPão: Música do Menu Inicial'
export const MENU_BPM=132
export const MENU_DURATION=18
export const MENU_INSTRUMENTS=['Piano vertical','Glockenspiel','Marimba','Contrabaixo pizzicato','Triângulo','Flauta','Pandeiro'] as const
export const MENU_SECTIONS:ScoreSection[]=[
 {name:'Menu - Introdução',description:'Piano acolhedor e brilho do glockenspiel',at:0},
 {name:'Menu - Ritmo A',description:'O baixo e a marimba iniciam o movimento',at:1.5},
 {name:'Menu - Ritmo B',description:'A flauta entra suavemente',at:4.5},
 {name:'Menu - Desenvolvimento',description:'O tema se expande',at:7.5},
 {name:'Menu - Expansão',description:'O piano retorna ao acorde principal',at:10.5},
 {name:'Menu - Finalização do Loop',description:'Uma despedida leve, pronta para nova variação',at:13.5}
]
export const MENU_SCORE:(ScoreNote&{duration:number})[] = originalEvents.map(([instrument,note,start,duration,gain])=>({
 instrument,midi:midi(note),start:+(start*TIME_SCALE).toFixed(3),duration:+(duration*TIME_SCALE).toFixed(3),gain
})).sort((a,b)=>a.start-b.start)
