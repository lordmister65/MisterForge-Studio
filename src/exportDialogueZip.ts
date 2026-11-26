import {allInstruments,VSCO_BASE} from './vscoCatalog'
import dialogueSource from './DialogueDemo.tsx?raw'
import audioSource from './instrumentAudio.ts?raw'
import cssSource from './DialogueDemo.css?raw'

type VoiceProfile='glockenspiel'|'xilofone'|'marimba'
type Profile={name:string;notes:number[];volume:number}
const profiles:Record<VoiceProfile,Profile>={
 glockenspiel:{name:'Glockenspiel',notes:[84,86,88],volume:.27},
 xilofone:{name:'Xilofone',notes:[79,81,84],volume:.30},
 marimba:{name:'Marimba',notes:[60,62,64],volume:.32}
}
const lines=[
 {nomeNPC:'Bento, o Padeiro',perfilVoz:'xilofone',texto:'Bom dia! O forno está quentinho. Vamos preparar os pães?'},
 {nomeNPC:'Lia, a Cliente',perfilVoz:'glockenspiel',texto:'Oba! Que cheiro gostoso... Quero dois pãezinhos, por favor!'},
 {nomeNPC:'Seu Ambrósio',perfilVoz:'marimba',texto:'Ah, meu jovem... Um bom pão precisa de tempo e carinho.'}
]
const pitch:Record<string,number>={C:0,D:2,E:4,F:5,G:7,A:9,B:11}
function midi(note:string){
 const m=/^([A-G])([#b]?)([0-8])$/.exec(note)
 return m?(Number(m[3])+1)*12+pitch[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0):null
}
const encode=new TextEncoder()
function crc32(data:Uint8Array):number{
 let crc=0xffffffff
 for(const value of data){
  crc^=value
  for(let i=0;i<8;i++)crc=(crc>>>1)^(crc&1?0xedb88320:0)
 }
 return (crc^0xffffffff)>>>0
}
// ZIP without external dependencies. Stored WAVs are not altered or resampled.
function createZip(files:{name:string;data:Uint8Array}[]):Blob{
 const parts:BlobPart[]=[],directory:Uint8Array[]=[]
 let offset=0
 for(const file of files){
  const name=encode.encode(file.name),data=file.data,crc=crc32(data)
  const local=new Uint8Array(30+name.length),l=new DataView(local.buffer)
  l.setUint32(0,0x04034b50,true)
  l.setUint16(4,20,true);l.setUint16(6,0x0800,true)
  l.setUint16(8,0,true);l.setUint32(14,crc,true)
  l.setUint32(18,data.length,true);l.setUint32(22,data.length,true)
  l.setUint16(26,name.length,true);local.set(name,30)
  parts.push(local as BlobPart,data as BlobPart)
  const central=new Uint8Array(46+name.length),c=new DataView(central.buffer)
  c.setUint32(0,0x02014b50,true)
  c.setUint16(4,20,true);c.setUint16(6,20,true)
  c.setUint16(8,0x0800,true);c.setUint16(10,0,true)
  c.setUint32(16,crc,true);c.setUint32(20,data.length,true)
  c.setUint32(24,data.length,true);c.setUint16(28,name.length,true)
  c.setUint32(42,offset,true);central.set(name,46)
  directory.push(central)
  offset+=local.length+data.length
 }
 const centralSize=directory.reduce((sum,part)=>sum+part.length,0)
 const end=new Uint8Array(22),v=new DataView(end.buffer)
 v.setUint32(0,0x06054b50,true);v.setUint16(8,files.length,true)
 v.setUint16(10,files.length,true);v.setUint32(12,centralSize,true)
 v.setUint32(16,offset,true)
 return new Blob([...parts,...directory,end],{type:'application/zip'})
}
const types=String.raw`export type Sample={note:string;path:string}
export type SampleInstrument={
 id:string;name:string;category:string;icon:string;
 kind:'melodic'|'percussion';samples:Sample[]
}
export const VSCO_BASE='/brasapao-dialogue/'
export const allInstruments:SampleInstrument[]=`;
const usage=String.raw`import {useEffect,useRef,useState} from 'react'
import {CaixaDialogo,DialogueBlips,type PerfilVoz} from './CaixaDialogo'

const falas:{nomeNPC:string;perfilVoz:PerfilVoz;texto:string}[]=[
 {nomeNPC:'Bento, o Padeiro',perfilVoz:'xilofone',texto:'Bom dia! Vamos assar pão?'},
 {nomeNPC:'Lia',perfilVoz:'glockenspiel',texto:'Que cheirinho bom!'},
 {nomeNPC:'Seu Ambrósio',perfilVoz:'marimba',texto:'Paciência faz um bom pão.'}
]
export default function Exemplo(){
 const audio=useRef(new DialogueBlips()).current
 const [pronto,setPronto]=useState(false)
 const [indice,setIndice]=useState(0)
 useEffect(()=>()=>{void audio.close()},[audio])
 async function iniciar(){
  await audio.unlock()
  await Promise.all((['xilofone','glockenspiel','marimba'] as const).map(p=>audio.prepare(p)))
  setPronto(true)
 }
 if(!pronto)return <button onClick={()=>void iniciar()}>Iniciar diálogo</button>
 const fala=falas[indice]
 return <div>
  <CaixaDialogo key={indice} {...fala} engine={audio} />
  <button onClick={()=>{audio.stop();setIndice(i=>(i+1)%falas.length)}}>Próxima fala</button>
 </div>
}
`;
const readme=String.raw`# BrasaPão — Caixa de diálogo com blips instrumentais

Pacote pronto para projetos React + TypeScript (Vite). O sistema não gera fala humana:
cada letra reproduz um sample curto do Glockenspiel, Xilofone ou Marimba.

## Instalação
1. Copie \`src/brasapao-dialogue/\` para o seu projeto em \`src/\`.
2. Copie \`public/brasapao-dialogue/\` para a pasta \`public/\` do seu projeto.
3. Use \`Exemplo.tsx\` como exemplo; importe \`CaixaDialogo\` e \`DialogueBlips\`.
4. Inicie o AudioContext após um clique do jogador com \`audio.unlock()\`,
   depois \`audio.prepare(perfil)\` antes de começar a mostrar o texto.
5. Passe \`texto\`, \`perfilVoz\`, \`velocidadeMs\`, \`onComplete\`, \`nomeNPC\` e \`engine\`.
6. O arquivo \`brasapao-dialogos.json\` contém as falas e perfis demonstrativos.

## Notas
- Os WAVs estão incluídos: o jogo não precisa acessar o GitHub para reproduzi-los.
- Os caminhos usam \`/brasapao-dialogue/\` (raiz do site). Se o jogo
  for publicado num subdiretório, ajuste \`VSCO_BASE\` em \`vscoCatalog.ts\`.
- Ajuste os personagens e as falas no seu jogo; os exemplos são demonstrativos.
- As notas são MIDI: C6 D6 E6, G5 A5 C6, C4 D4 E4.
- Clique na caixa revela o texto inteiro e interrompe o som.
- Samples reais obtidos de VSCO 2 Community Edition (CC0).
  Fonte: https://github.com/sgossner/VSCO-2-CE
`;
export type ExportDialogueOptions={falas:{nomeNPC:string;perfilVoz:VoiceProfile;texto:string}[];velocidadeMs:number}
export async function exportDialogueZip(onProgress?:(message:string)=>void,options?:ExportDialogueOptions):Promise<void>{
 const instruments=Object.values(profiles).map(p=>{
  const instrument=allInstruments.find(i=>i.name===p.name)
  if(!instrument)throw new Error('Instrumento não encontrado: '+p.name)
  return instrument
 })
 const sources=new Map<string,Uint8Array>()
 const needed=new Set<string>()
 for(const profile of Object.values(profiles)){
  const instrument=instruments.find(i=>i.name===profile.name)!
  const notes=instrument.samples.map(s=>({...s,midi:midi(s.note)})).filter((s):s is {note:string;path:string;midi:number}=>s.midi!==null)
  if(notes.length===0)throw new Error('Sem samples: '+profile.name)
  for(const wanted of profile.notes){
   const nearest=notes.reduce((best,s)=>Math.abs(s.midi-wanted)<Math.abs(best.midi-wanted)?s:best)
   needed.add(nearest.path)
  }
 }
 let done=0
 for(const path of needed){
  onProgress?.('Baixando samples reais: '+done+' de '+needed.size)
  const url=VSCO_BASE+path.split('/').map(encodeURIComponent).join('/')
  const res=await fetch(url)
  if(!res.ok)throw new Error('Falha ao baixar '+path+' (HTTP '+res.status+')')
  sources.set(path,new Uint8Array(await res.arrayBuffer()))
  done++
 }
 onProgress?.('Preparando o pacote ZIP…')
 const prefix='BrasaPao-Dialogos/'
 const files:{name:string;data:Uint8Array}[]=[]
 const add=(path:string,content:string)=>files.push({name:prefix+path,data:encode.encode(content)})
 const component=dialogueSource.slice(0,dialogueSource.indexOf('export type DialogueLine=')).replace(/^import \{exportDialogueZip\} from '\.\/exportDialogueZip'\r?\n/m,'').replace(/^import type \{LibrarySong\} from '\.\/scoreEditor'\r?\n/m,'')
 if(!component.includes('export function CaixaDialogo'))throw new Error('Componente não localizado')
 add('src/brasapao-dialogue/CaixaDialogo.tsx',component.replace('./DialogueDemo.css','./CaixaDialogo.css'))
 add('src/brasapao-dialogue/CaixaDialogo.css',cssSource)
 add('src/brasapao-dialogue/instrumentAudio.ts',audioSource)
 add('src/brasapao-dialogue/vscoCatalog.ts',types+JSON.stringify(instruments,null,2)+';\n')
 add('src/brasapao-dialogue/Exemplo.tsx',usage.replace(/const falas:[\s\S]*?\nexport default function Exemplo/,()=>`const falas:${'{'}nomeNPC:string;perfilVoz:PerfilVoz;texto:string${'}'}[]=${JSON.stringify(options?.falas??lines,null,2)}\nexport default function Exemplo`))
 add('brasapao-dialogos.json',JSON.stringify({format:'brasapao-dialogue',version:1,velocidadeMs:options?.velocidadeMs??45,perfis:profiles,falas:options?.falas??lines},null,2))
 add('README.md',readme)
 for(const [path,data] of sources)files.push({name:prefix+'public/brasapao-dialogue/'+path,data})
 const blob=createZip(files)
 const objectUrl=URL.createObjectURL(blob)
 const anchor=document.createElement('a')
 anchor.href=objectUrl;anchor.download='BrasaPao-Dialogos-Completo.zip'
 document.body.appendChild(anchor);anchor.click();anchor.remove()
 setTimeout(()=>URL.revokeObjectURL(objectUrl),30000)
 onProgress?.('Pacote exportado: '+sources.size+' samples WAV.')
}
