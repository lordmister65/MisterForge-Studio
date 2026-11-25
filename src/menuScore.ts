/** Música de menu do BrasaPão, transcrita dos eventos fornecidos.
 * Os eventos recebidos terminam em 10.0s. Não adicionamos notas fictícias
 * até os 16s citados na descrição. BPM 116 segue a trilha BrasaPão anterior.
 */
import type {ScoreNote,ScoreSection} from './medievalScore'
type Event=[instrument:string,note:string,start:number,duration:number,gain:number]
const events:Event[]=[
 ['Piano vertical','C4',0,1.5,.45],
 ['Piano vertical','E4',0,1.5,.4],
 ['Piano vertical','G4',0,1.5,.4],
 ['Glockenspiel','C6',.5,.5,.55],
 ['Marimba','G5',1,.5,.6],
 ['Contrabaixo pizzicato','C3',1.5,.5,.5],
 ['Piano vertical','A3',2,1.5,.4],
 ['Piano vertical','C4',2,1.5,.35],
 ['Marimba','E5',2,.4,.65],
 ['Marimba','A5',2.5,.4,.65],
 ['Triângulo','C6',2.7,.3,.25],
 ['Contrabaixo pizzicato','F3',4,.5,.5],
 ['Piano vertical','F3',4,1.5,.4],
 ['Piano vertical','A3',4,1.5,.35],
 ['Flauta','C5',4,.8,.6],
 ['Flauta','E5',4.8,.8,.6],
 ['Pandeiro','C5',5,.3,.25],
 ['Contrabaixo pizzicato','G3',6,.5,.5],
 ['Piano vertical','G3',6,1.8,.4],
 ['Piano vertical','B3',6,1.8,.35],
 ['Flauta','G5',6,1.2,.65],
 ['Glockenspiel','E6',7.5,.5,.6],
 ['Contrabaixo pizzicato','C3',8,.5,.5],
 ['Piano vertical','C4',8,2,.45],
 ['Piano vertical','G4',8,2,.4],
 ['Marimba','C6',8.5,1,.7],
 ['Triângulo','C6',9.5,.5,.3]
]
const pc:Record<string,number>={C:0,D:2,E:4,F:5,G:7,A:9,B:11}
function midi(note:string):number{
 const m=/^([A-G])(#?)([0-8])$/.exec(note)
 if(!m)throw Error('Nota inválida: '+note)
 return (Number(m[3])+1)*12+pc[m[1]]+(m[2] ? 1:0)
}
export const MENU_TITLE='BrasaPão: Música do Menu Inicial'
export const MENU_BPM=116
export const MENU_DURATION=10
export const MENU_INSTRUMENTS=['Piano vertical','Glockenspiel','Marimba','Contrabaixo pizzicato','Triângulo','Flauta','Pandeiro'] as const
export const MENU_SECTIONS:ScoreSection[]=[
 {name:'Menu - Introdução',description:'Piano acolhedor, brilho das primeiras notas',at:0},
 {name:'Menu - Ritmo',description:'Baixo, marimba e percussão suave',at:1.5},
 {name:'Menu - Desenvolvimento',description:'A flauta abre a melodia',at:4},
 {name:'Menu - Resolução',description:'Retorno ao acorde de Dó maior',at:8}
]
export const MENU_SCORE:(ScoreNote&{duration:number})[]=events.map(([instrument,note,start,duration,gain])=>({
 instrument,midi:midi(note),start,duration,gain
})).sort((a,b)=>a.start-b.start)
