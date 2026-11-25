/**
 * O Vale das Lanternas — composição original para MisterForge FX.
 * 128 compassos, 4/4, 70 BPM, Ré menor / dórico.
 * Todos os eventos são notas originais; os timbres vêm da biblioteca VSCO 2 CE (CC0).
 */
export type ScoreNote={instrument:string;midi:number;start:number;gain:number}
export type ScoreSection={name:string;description:string;at:number}
export const MEDIEVAL_TITLE='O Vale das Lanternas'
export const MEDIEVAL_BPM=70
export const MEDIEVAL_BEAT=60/MEDIEVAL_BPM
export const MEDIEVAL_BARS=128
export const MEDIEVAL_DURATION=MEDIEVAL_BARS*4*MEDIEVAL_BEAT
export const MEDIEVAL_INSTRUMENTS=['Harpa','Flauta','Violino solo','Violoncelo','Contrabaixo pizzicato','Trompa','Glockenspiel'] as const

const names=[
 ['O amanhecer','A harpa desperta o vale'],
 ['Pelas estradas','Uma melodia de viagem'],
 ['A aldeia antiga','Cordas e memória'],
 ['Brumas da floresta','O mistério das árvores'],
 ['Luz da lua','A pausa contemplativa'],
 ['O salão dos viajantes','Uma celebração discreta'],
 ['O caminho de volta','O tema retorna transformado'],
 ['As últimas lanternas','Despedida tranquila']
] as const
export const MEDIEVAL_SECTIONS:ScoreSection[]=names.map(([name,description],i)=>({name,description,at:i*16*4*MEDIEVAL_BEAT}))

const progressions:number[][]=[
 [0,5,3,4,0,5,3,4,0,5,3,6,0,5,4,0],
 [0,3,4,0,5,3,6,4,0,3,4,5,6,4,0,0],
 [3,5,0,4,3,5,6,0,3,5,0,4,6,4,0,0],
 [0,6,5,4,0,6,3,4,5,6,0,4,3,6,4,0],
 [5,3,0,6,5,3,4,0,5,3,0,6,3,4,0,0],
 [0,3,5,4,0,3,6,4,5,3,4,0,6,4,0,0],
 [0,5,3,4,0,6,5,4,0,5,3,6,0,5,4,0],
 [5,3,0,4,5,3,6,0,5,3,4,0,5,4,0,0]
]
// Harmonias em Ré menor natural, com sonoridades dórica ocasionais.
// [baixo, terça, quinta, complemento] em números MIDI.
const harmony:number[][]=[
 [50,53,57,62], // Dm
 [48,52,55,60], // C
 [46,50,53,58], // Bb
 [45,48,52,57], // Am
 [43,47,50,55], // Gm
 [53,57,60,65], // F
 [48,52,55,59]  // Cmaj7
]
const themes:number[][]=[
 [69,72,74,77,76,74,72,69,67,69,72,74,72,69,65,64],
 [74,77,79,77,76,74,72,69,72,74,76,74,72,69,67,69],
 [65,69,72,74,77,76,74,72,69,72,74,72,69,67,65,64],
 [69,72,76,74,72,69,67,65,64,65,69,72,69,67,65,62],
 [72,74,77,79,77,76,74,72,69,72,74,76,74,72,69,65],
 [74,76,77,81,79,77,76,74,77,79,81,79,77,74,72,69],
 [69,72,74,77,76,74,72,69,72,76,77,74,72,69,67,65],
 [72,69,67,65,64,65,69,72,74,72,69,67,65,64,62,62]
]
// Passagens lentas, com pausas em compassos selecionados para deixar a música respirar.
export function createMedievalScore():ScoreNote[]{
 const result:ScoreNote[]=[]
 const add=(instrument:string,midi:number,beat:number,gain:number)=>{
  result.push({instrument,midi,start:+(beat*MEDIEVAL_BEAT).toFixed(3),gain})
 }
 for(let bar=0;bar<MEDIEVAL_BARS;bar++){
  const section=Math.floor(bar/16),within=bar%16,base=bar*4
  const chord=harmony[progressions[section][within]],root=chord[0]
  const quiet=section===0||section===4||section===7
  const outro=section===7&&within>=12
  const volume=outro?0.57:quiet?0.77:1

  // Harpa: ostinato suave com pequenas mudanças; cada oito compassos abre o desenho.
  const arpeggio=within%8<4?[0,2,1,3]:[0,1,2,1]
  for(let k=0;k<4;k++){
   if(outro&&k>=(within>=14?2:3))continue
   const octave=section===5&&k===3?12:0
   add('Harpa',chord[arpeggio[k]]+12+octave,base+k,volume*(k===0?.31:.21))
  }
  // Contrabaixo pizzicato: batida leve, sem parecer bateria eletrônica.
  if(section>=1&&section<=6&&bar%2===0)add('Contrabaixo pizzicato',root-12,base,.21*volume)
  // Violoncelo: voz grave sustentada e respostas sutis.
  if(!(section===0&&within<4)){
   add('Violoncelo',root,base,volume*.18)
   if(section!==4&&within%2===0)add('Violoncelo',chord[2],base+2.1,volume*.13)
  }
  // Flauta: tema principal, 2 a 4 notas por compasso, com pausas naturais.
  const melody=themes[section]
  const phrase=within%4
  const starts=quiet?[0,1.75,3.1]:[0,1.1,2.15,3.2]
  const anchor=(within*3)%16
  if(!outro||within<=15){
   for(let k=0;k<starts.length;k++){
    if(within===15&&k>1)continue
    if(section===3&&within%4===3&&k>0)continue
    if(section===4&&within%4===0&&k===1)continue
    if(outro&&k>1)continue
    const pitch=melody[(anchor+k+(phrase===3?1:0))%melody.length]
    add('Flauta',pitch,base+starts[k],volume*(k===0?.29:.23))
   }
  }
  // Violino entra como contraponto, deixa o tema respirar na introdução e no epílogo.
  if(section>=1&&section<=6&&within%2===1){
   add('Violino solo',chord[1]+24,base+.6,volume*.16)
   if(section!==4)add('Violino solo',chord[2]+24,base+2.5,volume*.13)
  }
  // Trompa em frases espaçadas — timbre de castelo e estrada.
  if((section===2||section===3||section===5||section===6)&&within%4===0){
   add('Trompa',root+12,base+.15,.17*volume)
   add('Trompa',chord[2]+12,base+2.15,.12*volume)
  }
  // Glockenspiel como pequenos reflexos de luz, evitando soar como carrilhão constante.
  if((section===0||section===4||section===7)&&within%4===2)
   add('Glockenspiel',chord[2]+36,base+2.0,.095*volume)
 }
 return result.sort((a,b)=>a.start-b.start)
}
export const MEDIEVAL_SCORE=createMedievalScore()
