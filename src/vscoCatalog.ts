// Curated index of genuine VSCO 2 Community Edition CC0 recordings.
// Audio is loaded on demand from the original open source archive.
// https://github.com/sgossner/VSCO-2-CE
export type Sample = {note:string;path:string}
export type SampleInstrument = {id:string;name:string;category:string;icon:string;kind:'melodic'|'percussion';samples:Sample[]}
export const VSCO_BASE='https://raw.githubusercontent.com/sgossner/VSCO-2-CE/master/'
export const pitchedInstruments:SampleInstrument[]=[
 {
  "id": "vsco0",
  "name": "Piano vertical",
  "category": "Teclas",
  "icon": "🎹",
  "kind": "melodic",
  "samples": [
   {
    "note": "C1",
    "path": "Keys/Upright Nr1/UR1_C1_pp_RR1.wav"
   },
   {
    "note": "C2",
    "path": "Keys/Upright Nr1/UR1_C2_mf_RR1.wav"
   },
   {
    "note": "C3",
    "path": "Keys/Upright Nr1/UR1_C3_mf_RR1.wav"
   },
   {
    "note": "C4",
    "path": "Keys/Upright Nr1/UR1_C4_mf_RR1.wav"
   },
   {
    "note": "C5",
    "path": "Keys/Upright Nr1/UR1_C5_f_RR1.wav"
   },
   {
    "note": "C6",
    "path": "Keys/Upright Nr1/UR1_C6_f_RR1.wav"
   },
   {
    "note": "C7",
    "path": "Keys/Upright Nr1/UR1_C7_f_RR1.wav"
   },
   {
    "note": "G1",
    "path": "Keys/Upright Nr1/UR1_G1_pp_RR1.wav"
   },
   {
    "note": "G2",
    "path": "Keys/Upright Nr1/UR1_G2_mf_RR1.wav"
   },
   {
    "note": "G3",
    "path": "Keys/Upright Nr1/UR1_G3_mf_RR1.wav"
   },
   {
    "note": "G4",
    "path": "Keys/Upright Nr1/UR1_G4_f_RR1.wav"
   },
   {
    "note": "G5",
    "path": "Keys/Upright Nr1/UR1_G5_f_RR1.wav"
   },
   {
    "note": "G6",
    "path": "Keys/Upright Nr1/UR1_G6_f_RR1.wav"
   },
   {
    "note": "G7",
    "path": "Keys/Upright Nr1/UR1_G7_f_RR1.wav"
   }
  ]
 },
 {
  "id": "vsco1",
  "name": "Trompa",
  "category": "Metais",
  "icon": "📯",
  "kind": "melodic",
  "samples": [
   {
    "note": "A#1",
    "path": "Brass/F Horn/sus/MOHorn_sus_A#1_v1_1.wav"
   },
   {
    "note": "A0",
    "path": "Brass/F Horn/sus/MOHorn_sus_A0_v1_1.wav"
   },
   {
    "note": "A2",
    "path": "Brass/F Horn/sus/MOHorn_sus_A2_v1_1.wav"
   },
   {
    "note": "C1",
    "path": "Brass/F Horn/sus/MOHorn_sus_C1_v1_1.wav"
   },
   {
    "note": "C3",
    "path": "Brass/F Horn/sus/MOHorn_sus_C3_v1_1.wav"
   },
   {
    "note": "D#1",
    "path": "Brass/F Horn/sus/MOHorn_sus_D#1_v1_1.wav"
   },
   {
    "note": "D2",
    "path": "Brass/F Horn/sus/MOHorn_sus_D2_v1_1.wav"
   },
   {
    "note": "D4",
    "path": "Brass/F Horn/sus/MOHorn_sus_D4_v1_1.wav"
   },
   {
    "note": "F2",
    "path": "Brass/F Horn/sus/MOHorn_sus_F2_v1_1.wav"
   },
   {
    "note": "F4",
    "path": "Brass/F Horn/sus/MOHorn_sus_F4_v1_1.wav"
   },
   {
    "note": "G1",
    "path": "Brass/F Horn/sus/MOHorn_sus_G1_v1_1.wav"
   }
  ]
 },
 {
  "id": "vsco2",
  "name": "Trompa curta",
  "category": "Metais",
  "icon": "📯",
  "kind": "melodic",
  "samples": [
   {
    "note": "A#1",
    "path": "Brass/F Horn/stac/MOHorn_stac_A#1_v1_rr1.wav"
   },
   {
    "note": "A0",
    "path": "Brass/F Horn/stac/MOHorn_stac_A0_v1_rr1.wav"
   },
   {
    "note": "A2",
    "path": "Brass/F Horn/stac/MOHorn_stac_A2_v1_rr1.wav"
   },
   {
    "note": "C1",
    "path": "Brass/F Horn/stac/MOHorn_stac_C1_v1_rr1.wav"
   },
   {
    "note": "C3",
    "path": "Brass/F Horn/stac/MOHorn_stac_C3_v1_rr1.wav"
   },
   {
    "note": "D#1",
    "path": "Brass/F Horn/stac/MOHorn_stac_D#1_v1_rr1.wav"
   },
   {
    "note": "D2",
    "path": "Brass/F Horn/stac/MOHorn_stac_D2_v1_rr1.wav"
   },
   {
    "note": "D4",
    "path": "Brass/F Horn/stac/MOHorn_stac_D4_v1_rr1.wav"
   },
   {
    "note": "F2",
    "path": "Brass/F Horn/stac/MOHorn_stac_F2_v1_rr1.wav"
   },
   {
    "note": "F4",
    "path": "Brass/F Horn/stac/MOHorn_stac_F4_v1_rr1.wav"
   },
   {
    "note": "G1",
    "path": "Brass/F Horn/stac/MOHorn_stac_G1_v1_rr1.wav"
   }
  ]
 },
 {
  "id": "vsco3",
  "name": "Trompa com surdina",
  "category": "Metais",
  "icon": "📯",
  "kind": "melodic",
  "samples": [
   {
    "note": "A#1",
    "path": "Brass/F Horn/mute/MOHorn_mute_A#1_v1_1.wav"
   },
   {
    "note": "A#3",
    "path": "Brass/F Horn/mute/MOHorn_mute_A#3_v1_1.wav"
   },
   {
    "note": "C3",
    "path": "Brass/F Horn/mute/MOHorn_mute_C3_v1_1.wav"
   },
   {
    "note": "D#2",
    "path": "Brass/F Horn/mute/MOHorn_mute_D#2_v1_1.wav"
   },
   {
    "note": "D#3",
    "path": "Brass/F Horn/mute/MOHorn_mute_D#3_v1_1.wav"
   },
   {
    "note": "D4",
    "path": "Brass/F Horn/mute/MOHorn_mute_D4_v1_1.wav"
   },
   {
    "note": "F2",
    "path": "Brass/F Horn/mute/MOHorn_mute_F2_v1_1.wav"
   },
   {
    "note": "F4",
    "path": "Brass/F Horn/mute/MOHorn_mute_F4_v1_1.wav"
   },
   {
    "note": "G#3",
    "path": "Brass/F Horn/mute/MOHorn_mute_G#3_v1_1.wav"
   }
  ]
 },
 {
  "id": "vsco4",
  "name": "Trombone",
  "category": "Metais",
  "icon": "🎺",
  "kind": "melodic",
  "samples": [
   {
    "note": "A#0",
    "path": "Brass/Tenor Trombone/sus/tenortbn_sus_A#0_v1_1.wav"
   },
   {
    "note": "A#1",
    "path": "Brass/Tenor Trombone/sus/tenortbn_sus_A#1_v1_1.wav"
   },
   {
    "note": "C#1",
    "path": "Brass/Tenor Trombone/sus/tenortbn_sus_C#1_v1_1.wav"
   },
   {
    "note": "C#3",
    "path": "Brass/Tenor Trombone/sus/tenortbn_sus_C#3_v1_1.wav"
   },
   {
    "note": "C3",
    "path": "Brass/Tenor Trombone/sus/tenortbn_sus_C3_v1_1.wav"
   },
   {
    "note": "D#1",
    "path": "Brass/Tenor Trombone/sus/tenortbn_sus_D#1_v1_1.wav"
   },
   {
    "note": "D#3",
    "path": "Brass/Tenor Trombone/sus/tenortbn_sus_D#3_v1_1.wav"
   },
   {
    "note": "D2",
    "path": "Brass/Tenor Trombone/sus/tenortbn_sus_D2_v1_1.wav"
   },
   {
    "note": "F1",
    "path": "Brass/Tenor Trombone/sus/tenortbn_sus_F1_v1_1.wav"
   },
   {
    "note": "F2",
    "path": "Brass/Tenor Trombone/sus/tenortbn_sus_F2_v1_1.wav"
   },
   {
    "note": "F3",
    "path": "Brass/Tenor Trombone/sus/tenortbn_sus_F3_v1_1.wav"
   }
  ]
 },
 {
  "id": "vsco5",
  "name": "Trombone curto",
  "category": "Metais",
  "icon": "🎺",
  "kind": "melodic",
  "samples": [
   {
    "note": "A#0",
    "path": "Brass/Tenor Trombone/stac/tenortbn_stac_A#0_v1_rr1.wav"
   },
   {
    "note": "A#1",
    "path": "Brass/Tenor Trombone/stac/tenortbn_stac_A#1_v1_rr1.wav"
   },
   {
    "note": "A#2",
    "path": "Brass/Tenor Trombone/stac/tenortbn_stac_A#2_v1_rr1.wav"
   },
   {
    "note": "D3",
    "path": "Brass/Tenor Trombone/stac/tenortbn_stac_D3_v1_rr1.wav"
   },
   {
    "note": "F1",
    "path": "Brass/Tenor Trombone/stac/tenortbn_stac_F1_v1_rr1.wav"
   },
   {
    "note": "F2",
    "path": "Brass/Tenor Trombone/stac/tenortbn_stac_F2_v1_rr1.wav"
   },
   {
    "note": "F3",
    "path": "Brass/Tenor Trombone/stac/tenortbn_stac_F3_v1_rr1.wav"
   }
  ]
 },
 {
  "id": "vsco6",
  "name": "Trombone antigo",
  "category": "Metais",
  "icon": "🎺",
  "kind": "melodic",
  "samples": [
   {
    "note": "A#1",
    "path": "Brass/OldTrombone/Sustain/Trombone_Sustain_A#1_v1_1.wav"
   },
   {
    "note": "A#2",
    "path": "Brass/OldTrombone/Sustain/Trombone_Sustain_A#2_v1_1.wav"
   },
   {
    "note": "A1",
    "path": "Brass/OldTrombone/Sustain/Trombone_Sustain_A1_v1_1.wav"
   },
   {
    "note": "A2",
    "path": "Brass/OldTrombone/Sustain/Trombone_Sustain_A2_v1_1.wav"
   },
   {
    "note": "C2",
    "path": "Brass/OldTrombone/Sustain/Trombone_Sustain_C2_v1_1.wav"
   },
   {
    "note": "C3",
    "path": "Brass/OldTrombone/Sustain/Trombone_Sustain_C3_v1_1.wav"
   },
   {
    "note": "D#2",
    "path": "Brass/OldTrombone/Sustain/Trombone_Sustain_D#2_v1_1.wav"
   },
   {
    "note": "D#3",
    "path": "Brass/OldTrombone/Sustain/Trombone_Sustain_D#3_v1_1.wav"
   },
   {
    "note": "D2",
    "path": "Brass/OldTrombone/Sustain/Trombone_Sustain_D2_v1_1.wav"
   },
   {
    "note": "D3",
    "path": "Brass/OldTrombone/Sustain/Trombone_Sustain_D3_v1_1.wav"
   },
   {
    "note": "F1",
    "path": "Brass/OldTrombone/Sustain/Trombone_Sustain_F1_v1_1.wav"
   },
   {
    "note": "F2",
    "path": "Brass/OldTrombone/Sustain/Trombone_Sustain_F2_v1_1.wav"
   },
   {
    "note": "F3",
    "path": "Brass/OldTrombone/Sustain/Trombone_Sustain_F3_v1_1.wav"
   },
   {
    "note": "G1",
    "path": "Brass/OldTrombone/Sustain/Trombone_Sustain_G1_v1_1.wav"
   },
   {
    "note": "G2",
    "path": "Brass/OldTrombone/Sustain/Trombone_Sustain_G2_v1_1.wav"
   },
   {
    "note": "G3",
    "path": "Brass/OldTrombone/Sustain/Trombone_Sustain_G3_v2_1.wav"
   }
  ]
 },
 {
  "id": "vsco7",
  "name": "Trompete",
  "category": "Metais",
  "icon": "🎺",
  "kind": "melodic",
  "samples": [
   {
    "note": "A#3",
    "path": "Brass/Trumpet/sus/Sum_SHTrumpet_sus_A#3_v3_rr1.wav"
   },
   {
    "note": "A2",
    "path": "Brass/Trumpet/sus/Sum_SHTrumpet_sus_A2_v1_rr1.wav"
   },
   {
    "note": "A4",
    "path": "Brass/Trumpet/sus/Sum_SHTrumpet_sus_A4_v1_rr1.wav"
   },
   {
    "note": "C3",
    "path": "Brass/Trumpet/sus/Sum_SHTrumpet_sus_C3_v1_rr1.wav"
   },
   {
    "note": "C5",
    "path": "Brass/Trumpet/sus/Sum_SHTrumpet_sus_C5_v1_rr1.wav"
   },
   {
    "note": "D#3",
    "path": "Brass/Trumpet/sus/Sum_SHTrumpet_sus_D#3_v1_rr1.wav"
   },
   {
    "note": "D4",
    "path": "Brass/Trumpet/sus/Sum_SHTrumpet_sus_D4_v1_rr1.wav"
   },
   {
    "note": "F2",
    "path": "Brass/Trumpet/sus/Sum_SHTrumpet_sus_F2_v1_rr1.wav"
   },
   {
    "note": "F4",
    "path": "Brass/Trumpet/sus/Sum_SHTrumpet_sus_F4_v1_rr1.wav"
   },
   {
    "note": "G3",
    "path": "Brass/Trumpet/sus/Sum_SHTrumpet_sus_G3_v3_rr1.wav"
   }
  ]
 },
 {
  "id": "vsco8",
  "name": "Trompete curto",
  "category": "Metais",
  "icon": "🎺",
  "kind": "melodic",
  "samples": [
   {
    "note": "A#3",
    "path": "Brass/Trumpet/stac/Sum_SHTrumpet_stac_A#3_v1_rr1.wav"
   },
   {
    "note": "A2",
    "path": "Brass/Trumpet/stac/Sum_SHTrumpet_stac_A2_v1_rr1.wav"
   },
   {
    "note": "A4",
    "path": "Brass/Trumpet/stac/Sum_SHTrumpet_stac_A4_v1_rr1.wav"
   },
   {
    "note": "C3",
    "path": "Brass/Trumpet/stac/Sum_SHTrumpet_stac_C3_v1_rr1.wav"
   },
   {
    "note": "C5",
    "path": "Brass/Trumpet/stac/Sum_SHTrumpet_stac_C5_v1_rr1.wav"
   },
   {
    "note": "D#3",
    "path": "Brass/Trumpet/stac/Sum_SHTrumpet_stac_D#3_v1_rr1.wav"
   },
   {
    "note": "D4",
    "path": "Brass/Trumpet/stac/Sum_SHTrumpet_stac_D4_v1_rr1.wav"
   },
   {
    "note": "F2",
    "path": "Brass/Trumpet/stac/Sum_SHTrumpet_stac_F2_v1_rr1.wav"
   },
   {
    "note": "F3",
    "path": "Brass/Trumpet/stac/Sum_SHTrumpet_stac_F3_v1_rr1.wav"
   },
   {
    "note": "F4",
    "path": "Brass/Trumpet/stac/Sum_SHTrumpet_stac_F4_v1_rr1.wav"
   },
   {
    "note": "G3",
    "path": "Brass/Trumpet/stac/Sum_SHTrumpet_stac_G3_v1_rr1.wav"
   }
  ]
 },
 {
  "id": "vsco9",
  "name": "Tuba",
  "category": "Metais",
  "icon": "🎺",
  "kind": "melodic",
  "samples": [
   {
    "note": "A#0",
    "path": "Brass/Tuba/sus/Tuba3_sus_A#0_v1_rr1_Mid.wav"
   },
   {
    "note": "A#1",
    "path": "Brass/Tuba/sus/Tuba3_sus_A#1_v1_rr1_Mid.wav"
   },
   {
    "note": "A#2",
    "path": "Brass/Tuba/sus/Tuba3_sus_A#2_v1_rr1_Mid.wav"
   },
   {
    "note": "D#1",
    "path": "Brass/Tuba/sus/Tuba3_sus_D#1_v1_rr1_Mid.wav"
   },
   {
    "note": "D2",
    "path": "Brass/Tuba/sus/Tuba3_sus_D2_v1_rr1_Mid.wav"
   },
   {
    "note": "D3",
    "path": "Brass/Tuba/sus/Tuba3_sus_D3_v1_rr1_Mid.wav"
   },
   {
    "note": "F0",
    "path": "Brass/Tuba/sus/Tuba3_sus_F0_v1_rr1_Mid.wav"
   },
   {
    "note": "F1",
    "path": "Brass/Tuba/sus/Tuba3_sus_F1_v1_rr1_Mid.wav"
   },
   {
    "note": "F2",
    "path": "Brass/Tuba/sus/Tuba3_sus_F2_v2_rr1_Mid.wav"
   }
  ]
 },
 {
  "id": "vsco10",
  "name": "Violino solo",
  "category": "Cordas",
  "icon": "🎻",
  "kind": "melodic",
  "samples": [
   {
    "note": "A3",
    "path": "Strings/Solo Violin/Arco Vib/LLVln_ArcoVib_A3_f.wav"
   },
   {
    "note": "A4",
    "path": "Strings/Solo Violin/Arco Vib/LLVln_ArcoVib_A4_f.wav"
   },
   {
    "note": "A5",
    "path": "Strings/Solo Violin/Arco Vib/LLVln_ArcoVib_A5_f.wav"
   },
   {
    "note": "A6",
    "path": "Strings/Solo Violin/Arco Vib/LLVln_ArcoVib_A6_f.wav"
   },
   {
    "note": "C4",
    "path": "Strings/Solo Violin/Arco Vib/LLVln_ArcoVib_C4_f.wav"
   },
   {
    "note": "C5",
    "path": "Strings/Solo Violin/Arco Vib/LLVln_ArcoVib_C5_f.wav"
   },
   {
    "note": "C6",
    "path": "Strings/Solo Violin/Arco Vib/LLVln_ArcoVib_C6_f.wav"
   },
   {
    "note": "C7",
    "path": "Strings/Solo Violin/Arco Vib/LLVln_ArcoVib_C7_f.wav"
   },
   {
    "note": "E4",
    "path": "Strings/Solo Violin/Arco Vib/LLVln_ArcoVib_E4_f.wav"
   },
   {
    "note": "E5",
    "path": "Strings/Solo Violin/Arco Vib/LLVln_ArcoVib_E5_f.wav"
   },
   {
    "note": "E6",
    "path": "Strings/Solo Violin/Arco Vib/LLVln_ArcoVib_E6_f.wav"
   },
   {
    "note": "G3",
    "path": "Strings/Solo Violin/Arco Vib/LLVln_ArcoVib_G3_f.wav"
   },
   {
    "note": "G4",
    "path": "Strings/Solo Violin/Arco Vib/LLVln_ArcoVib_G4_f.wav"
   },
   {
    "note": "G5",
    "path": "Strings/Solo Violin/Arco Vib/LLVln_ArcoVib_G5_f.wav"
   },
   {
    "note": "G6",
    "path": "Strings/Solo Violin/Arco Vib/LLVln_ArcoVib_G6_f.wav"
   }
  ]
 },
 {
  "id": "vsco11",
  "name": "Violino pizzicato",
  "category": "Cordas",
  "icon": "🎻",
  "kind": "melodic",
  "samples": [
   {
    "note": "A3",
    "path": "Strings/Solo Violin/Pizz/LLVln_Pizz_A3_f_RR1.wav"
   },
   {
    "note": "A4",
    "path": "Strings/Solo Violin/Pizz/LLVln_Pizz_A4_f_RR1.wav"
   },
   {
    "note": "A5",
    "path": "Strings/Solo Violin/Pizz/LLVln_Pizz_A5_f_RR1.wav"
   },
   {
    "note": "A6",
    "path": "Strings/Solo Violin/Pizz/LLVln_Pizz_A6_f_RR1.wav"
   },
   {
    "note": "C4",
    "path": "Strings/Solo Violin/Pizz/LLVln_Pizz_C4_f_RR1.wav"
   },
   {
    "note": "C5",
    "path": "Strings/Solo Violin/Pizz/LLVln_Pizz_C5_f_RR1.wav"
   },
   {
    "note": "C7",
    "path": "Strings/Solo Violin/Pizz/LLVln_Pizz_C7_f.wav"
   },
   {
    "note": "E4",
    "path": "Strings/Solo Violin/Pizz/LLVln_Pizz_E4_f_RR1.wav"
   },
   {
    "note": "E5",
    "path": "Strings/Solo Violin/Pizz/LLVln_Pizz_E5_f_RR1.wav"
   },
   {
    "note": "E6",
    "path": "Strings/Solo Violin/Pizz/LLVln_Pizz_E6_f_RR1.wav"
   },
   {
    "note": "G3",
    "path": "Strings/Solo Violin/Pizz/LLVln_Pizz_G3_f_RR1.wav"
   },
   {
    "note": "G4",
    "path": "Strings/Solo Violin/Pizz/LLVln_Pizz_G4_f_RR1.wav"
   },
   {
    "note": "G5",
    "path": "Strings/Solo Violin/Pizz/LLVln_Pizz_G5_f_RR1.wav"
   }
  ]
 },
 {
  "id": "vsco12",
  "name": "Violinos em conjunto",
  "category": "Cordas",
  "icon": "🎻",
  "kind": "melodic",
  "samples": [
   {
    "note": "A2",
    "path": "Strings/Violin Section/susVib/VlnEns_susVib_A2_v1.wav"
   },
   {
    "note": "A3",
    "path": "Strings/Violin Section/susVib/VlnEns_susVib_A3_v1.wav"
   },
   {
    "note": "B2",
    "path": "Strings/Violin Section/susVib/VlnEns_susVib_B2_v1.wav"
   },
   {
    "note": "B4",
    "path": "Strings/Violin Section/susVib/VlnEns_susVib_B4_v1.wav"
   },
   {
    "note": "C4",
    "path": "Strings/Violin Section/susVib/VlnEns_susVib_C4_v1.wav"
   },
   {
    "note": "D3",
    "path": "Strings/Violin Section/susVib/VlnEns_susVib_D3_v1.wav"
   },
   {
    "note": "D5",
    "path": "Strings/Violin Section/susVib/VlnEns_susVib_D5_v1.wav"
   },
   {
    "note": "E4",
    "path": "Strings/Violin Section/susVib/VlnEns_susVib_E4_v1.wav"
   },
   {
    "note": "F#3",
    "path": "Strings/Violin Section/susVib/VlnEns_susVib_F#3_v1.wav"
   },
   {
    "note": "G2",
    "path": "Strings/Violin Section/susVib/VlnEns_susVib_G2_v1.wav"
   },
   {
    "note": "G4",
    "path": "Strings/Violin Section/susVib/VlnEns_susVib_G4_v1.wav"
   }
  ]
 },
 {
  "id": "vsco13",
  "name": "Violinos pizzicato",
  "category": "Cordas",
  "icon": "🎻",
  "kind": "melodic",
  "samples": [
   {
    "note": "A2",
    "path": "Strings/Violin Section/Pizz/VlnEns_Pizz_A2_v1_rr1.wav"
   },
   {
    "note": "A3",
    "path": "Strings/Violin Section/Pizz/VlnEns_Pizz_A3_v1_rr1.wav"
   },
   {
    "note": "B2",
    "path": "Strings/Violin Section/Pizz/VlnEns_Pizz_B2_v1_rr1.wav"
   },
   {
    "note": "B4",
    "path": "Strings/Violin Section/Pizz/VlnEns_Pizz_B4_v1_rr1.wav"
   },
   {
    "note": "C4",
    "path": "Strings/Violin Section/Pizz/VlnEns_Pizz_C4_v1_rr1.wav"
   },
   {
    "note": "D3",
    "path": "Strings/Violin Section/Pizz/VlnEns_Pizz_D3_v1_rr1.wav"
   },
   {
    "note": "D5",
    "path": "Strings/Violin Section/Pizz/VlnEns_Pizz_D5_v1_rr1.wav"
   },
   {
    "note": "E4",
    "path": "Strings/Violin Section/Pizz/VlnEns_Pizz_E4_v1_rr1.wav"
   },
   {
    "note": "F#3",
    "path": "Strings/Violin Section/Pizz/VlnEns_Pizz_F#3_v1_rr1.wav"
   },
   {
    "note": "G2",
    "path": "Strings/Violin Section/Pizz/VlnEns_Pizz_G2_v1_rr1.wav"
   },
   {
    "note": "G4",
    "path": "Strings/Violin Section/Pizz/VlnEns_Pizz_G4_v1_rr1.wav"
   }
  ]
 },
 {
  "id": "vsco14",
  "name": "Viola",
  "category": "Cordas",
  "icon": "🎻",
  "kind": "melodic",
  "samples": [
   {
    "note": "A3",
    "path": "Strings/Viola Section/susvib/ViolaEns_susvib_A3_v1_1.wav"
   },
   {
    "note": "B2",
    "path": "Strings/Viola Section/susvib/ViolaEns_susvib_B2_v1_1.wav"
   },
   {
    "note": "B4",
    "path": "Strings/Viola Section/susvib/ViolaEns_susvib_B4_v1_1.wav"
   },
   {
    "note": "C2",
    "path": "Strings/Viola Section/susvib/ViolaEns_susvib_C2_v1_1.wav"
   },
   {
    "note": "C4",
    "path": "Strings/Viola Section/susvib/ViolaEns_susvib_C4_v1_1.wav"
   },
   {
    "note": "D2",
    "path": "Strings/Viola Section/susvib/ViolaEns_susvib_D2_v1_1.wav"
   },
   {
    "note": "D3",
    "path": "Strings/Viola Section/susvib/ViolaEns_susvib_D3_v1_1.wav"
   },
   {
    "note": "D5",
    "path": "Strings/Viola Section/susvib/ViolaEns_susvib_D5_v1_1.wav"
   },
   {
    "note": "E2",
    "path": "Strings/Viola Section/susvib/ViolaEns_susvib_E2_v1_1.wav"
   },
   {
    "note": "E4",
    "path": "Strings/Viola Section/susvib/ViolaEns_susvib_E4_v1_1.wav"
   },
   {
    "note": "F3",
    "path": "Strings/Viola Section/susvib/ViolaEns_susvib_F3_v1_1.wav"
   },
   {
    "note": "G2",
    "path": "Strings/Viola Section/susvib/ViolaEns_susvib_G2_v1_1.wav"
   },
   {
    "note": "G4",
    "path": "Strings/Viola Section/susvib/ViolaEns_susvib_G4_v1_1.wav"
   }
  ]
 },
 {
  "id": "vsco15",
  "name": "Viola pizzicato",
  "category": "Cordas",
  "icon": "🎻",
  "kind": "melodic",
  "samples": [
   {
    "note": "A3",
    "path": "Strings/Viola Section/pizz/ViolaEns_pizz_A3_v1_rr1.wav"
   },
   {
    "note": "B2",
    "path": "Strings/Viola Section/pizz/ViolaEns_pizz_B2_v1_rr1.wav"
   },
   {
    "note": "B4",
    "path": "Strings/Viola Section/pizz/ViolaEns_pizz_B4_v1_rr1.wav"
   },
   {
    "note": "C2",
    "path": "Strings/Viola Section/pizz/ViolaEns_pizz_C2_v1_rr1.wav"
   },
   {
    "note": "C4",
    "path": "Strings/Viola Section/pizz/ViolaEns_pizz_C4_v1_rr1.wav"
   },
   {
    "note": "D3",
    "path": "Strings/Viola Section/pizz/ViolaEns_pizz_D3_v1_rr1.wav"
   },
   {
    "note": "D5",
    "path": "Strings/Viola Section/pizz/ViolaEns_pizz_D5_v1_rr1.wav"
   },
   {
    "note": "E2",
    "path": "Strings/Viola Section/pizz/ViolaEns_pizz_E2_v1_rr1.wav"
   },
   {
    "note": "E4",
    "path": "Strings/Viola Section/pizz/ViolaEns_pizz_E4_v1_rr1.wav"
   },
   {
    "note": "F3",
    "path": "Strings/Viola Section/pizz/ViolaEns_pizz_F3_v1_rr1.wav"
   },
   {
    "note": "G2",
    "path": "Strings/Viola Section/pizz/ViolaEns_pizz_G2_v1_rr1.wav"
   },
   {
    "note": "G4",
    "path": "Strings/Viola Section/pizz/ViolaEns_pizz_G4_v1_rr1.wav"
   }
  ]
 },
 {
  "id": "vsco16",
  "name": "Violoncelo",
  "category": "Cordas",
  "icon": "🎻",
  "kind": "melodic",
  "samples": [
   {
    "note": "A2",
    "path": "Strings/Cello Section/susvib/susvib_A2_v1_1.wav"
   },
   {
    "note": "B1",
    "path": "Strings/Cello Section/susvib/susvib_B1_v1_1.wav"
   },
   {
    "note": "B3",
    "path": "Strings/Cello Section/susvib/susvib_B3_v1_1.wav"
   },
   {
    "note": "C1",
    "path": "Strings/Cello Section/susvib/susvib_C1_v1_1.wav"
   },
   {
    "note": "C3",
    "path": "Strings/Cello Section/susvib/susvib_C3_v1_1.wav"
   },
   {
    "note": "D2",
    "path": "Strings/Cello Section/susvib/susvib_D2_v1_1.wav"
   },
   {
    "note": "D4",
    "path": "Strings/Cello Section/susvib/susvib_D4_v1_1.wav"
   },
   {
    "note": "E1",
    "path": "Strings/Cello Section/susvib/susvib_E1_v1_1.wav"
   },
   {
    "note": "E3",
    "path": "Strings/Cello Section/susvib/susvib_E3_v1_1.wav"
   },
   {
    "note": "F2",
    "path": "Strings/Cello Section/susvib/susvib_F2_v1_1.wav"
   },
   {
    "note": "F4",
    "path": "Strings/Cello Section/susvib/susvib_F4_v1_1.wav"
   },
   {
    "note": "G1",
    "path": "Strings/Cello Section/susvib/susvib_G1_v1_1.wav"
   },
   {
    "note": "G3",
    "path": "Strings/Cello Section/susvib/susvib_G3_v1_1.wav"
   }
  ]
 },
 {
  "id": "vsco17",
  "name": "Violoncelo pizzicato",
  "category": "Cordas",
  "icon": "🎻",
  "kind": "melodic",
  "samples": [
   {
    "note": "A2",
    "path": "Strings/Cello Section/pizzT/pizzT_A2_v1_RR1.wav"
   },
   {
    "note": "B1",
    "path": "Strings/Cello Section/pizzT/pizzT_B1_v1_RR1.wav"
   },
   {
    "note": "B3",
    "path": "Strings/Cello Section/pizzT/pizzT_B3_v1_RR1.wav"
   },
   {
    "note": "C1",
    "path": "Strings/Cello Section/pizzT/pizzT_C1_v1_RR1.wav"
   },
   {
    "note": "C3",
    "path": "Strings/Cello Section/pizzT/pizzT_C3_v1_RR1.wav"
   },
   {
    "note": "D2",
    "path": "Strings/Cello Section/pizzT/pizzT_D2_v1_RR1.wav"
   },
   {
    "note": "D4",
    "path": "Strings/Cello Section/pizzT/pizzT_D4_v1_RR1.wav"
   },
   {
    "note": "E1",
    "path": "Strings/Cello Section/pizzT/pizzT_E1_v1_RR1.wav"
   },
   {
    "note": "E3",
    "path": "Strings/Cello Section/pizzT/pizzT_E3_v1_RR1.wav"
   },
   {
    "note": "F2",
    "path": "Strings/Cello Section/pizzT/pizzT_F2_v1_RR1.wav"
   },
   {
    "note": "F4",
    "path": "Strings/Cello Section/pizzT/pizzT_F4_v1_RR1.wav"
   },
   {
    "note": "G1",
    "path": "Strings/Cello Section/pizzT/pizzT_G1_v1_RR1.wav"
   },
   {
    "note": "G3",
    "path": "Strings/Cello Section/pizzT/pizzT_G3_v1_RR1.wav"
   }
  ]
 },
 {
  "id": "vsco18",
  "name": "Contrabaixo",
  "category": "Cordas",
  "icon": "🎻",
  "kind": "melodic",
  "samples": [
   {
    "note": "A#0",
    "path": "Strings/Solo Contrabass/SusVib/BKCtbss_SusVib_A#0_v1_rr1.wav"
   },
   {
    "note": "A1",
    "path": "Strings/Solo Contrabass/SusVib/BKCtbss_SusVib_A1_v1_rr1.wav"
   },
   {
    "note": "B2",
    "path": "Strings/Solo Contrabass/SusVib/BKCtbss_SusVib_B2_v1_rr1.wav"
   },
   {
    "note": "C#2",
    "path": "Strings/Solo Contrabass/SusVib/BKCtbss_SusVib_C#2_v1_rr1.wav"
   },
   {
    "note": "C1",
    "path": "Strings/Solo Contrabass/SusVib/BKCtbss_SusVib_C1_v1_rr1.wav"
   },
   {
    "note": "D1",
    "path": "Strings/Solo Contrabass/SusVib/BKCtbss_SusVib_D1_v3_rr1.wav"
   },
   {
    "note": "E1",
    "path": "Strings/Solo Contrabass/SusVib/BKCtbss_SusVib_E1_v1_rr1.wav"
   },
   {
    "note": "E2",
    "path": "Strings/Solo Contrabass/SusVib/BKCtbss_SusVib_E2_v1_rr1.wav"
   },
   {
    "note": "F#0",
    "path": "Strings/Solo Contrabass/SusVib/BKCtbss_SusVib_F#0_v1_rr1.wav"
   },
   {
    "note": "F#1",
    "path": "Strings/Solo Contrabass/SusVib/BKCtbss_SusVib_F#1_v1_rr1.wav"
   },
   {
    "note": "G#1",
    "path": "Strings/Solo Contrabass/SusVib/BKCtbss_SusVib_G#1_v1_rr1.wav"
   },
   {
    "note": "G#2",
    "path": "Strings/Solo Contrabass/SusVib/BKCtbss_SusVib_G#2_v1_rr1.wav"
   },
   {
    "note": "G0",
    "path": "Strings/Solo Contrabass/SusVib/BKCtbss_SusVib_G0_v1_rr1.wav"
   }
  ]
 },
 {
  "id": "vsco19",
  "name": "Contrabaixo pizzicato",
  "category": "Cordas",
  "icon": "🎻",
  "kind": "melodic",
  "samples": [
   {
    "note": "A#0",
    "path": "Strings/Solo Contrabass/Pizz/BKCtbss_Pizz_A#0_v1_rr1.wav"
   },
   {
    "note": "A1",
    "path": "Strings/Solo Contrabass/Pizz/BKCtbss_Pizz_A1_v1_rr1.wav"
   },
   {
    "note": "B2",
    "path": "Strings/Solo Contrabass/Pizz/BKCtbss_Pizz_B2_v1_rr1.wav"
   },
   {
    "note": "C#2",
    "path": "Strings/Solo Contrabass/Pizz/BKCtbss_Pizz_C#2_v1_rr1.wav"
   },
   {
    "note": "C1",
    "path": "Strings/Solo Contrabass/Pizz/BKCtbss_Pizz_C1_v1_rr1.wav"
   },
   {
    "note": "D1",
    "path": "Strings/Solo Contrabass/Pizz/BKCtbss_Pizz_D1_v1_rr1.wav"
   },
   {
    "note": "E0",
    "path": "Strings/Solo Contrabass/Pizz/BKCtbss_Pizz_E0_v1_rr1.wav"
   },
   {
    "note": "E1",
    "path": "Strings/Solo Contrabass/Pizz/BKCtbss_Pizz_E1_v1_rr1.wav"
   },
   {
    "note": "E2",
    "path": "Strings/Solo Contrabass/Pizz/BKCtbss_Pizz_E2_v1_rr1.wav"
   },
   {
    "note": "F#0",
    "path": "Strings/Solo Contrabass/Pizz/BKCtbss_Pizz_F#0_v1_rr1.wav"
   },
   {
    "note": "F#1",
    "path": "Strings/Solo Contrabass/Pizz/BKCtbss_Pizz_F#1_v1_rr1.wav"
   },
   {
    "note": "G#1",
    "path": "Strings/Solo Contrabass/Pizz/BKCtbss_Pizz_G#1_v1_rr1.wav"
   },
   {
    "note": "G#2",
    "path": "Strings/Solo Contrabass/Pizz/BKCtbss_Pizz_G#2_v1_rr1.wav"
   },
   {
    "note": "G0",
    "path": "Strings/Solo Contrabass/Pizz/BKCtbss_Pizz_G0_v1_rr1.wav"
   }
  ]
 },
 {
  "id": "vsco20",
  "name": "Harpa",
  "category": "Cordas",
  "icon": "🎶",
  "kind": "melodic",
  "samples": [
   {
    "note": "A2",
    "path": "Strings/Harp/KSHarp_A2_mf.wav"
   },
   {
    "note": "A4",
    "path": "Strings/Harp/KSHarp_A4_mf.wav"
   },
   {
    "note": "A6",
    "path": "Strings/Harp/KSHarp_A6_mf.wav"
   },
   {
    "note": "B1",
    "path": "Strings/Harp/KSHarp_B1_mf.wav"
   },
   {
    "note": "B3",
    "path": "Strings/Harp/KSHarp_B3_mf.wav"
   },
   {
    "note": "B5",
    "path": "Strings/Harp/KSHarp_B5_mf.wav"
   },
   {
    "note": "B6",
    "path": "Strings/Harp/KSHarp_B6_mf.wav"
   },
   {
    "note": "C3",
    "path": "Strings/Harp/KSHarp_C3_mf.wav"
   },
   {
    "note": "C5",
    "path": "Strings/Harp/KSHarp_C5_mf.wav"
   },
   {
    "note": "D2",
    "path": "Strings/Harp/KSHarp_D2_mf.wav"
   },
   {
    "note": "D4",
    "path": "Strings/Harp/KSHarp_D4_mf.wav"
   },
   {
    "note": "D6",
    "path": "Strings/Harp/KSHarp_D6_mf.wav"
   },
   {
    "note": "D7",
    "path": "Strings/Harp/KSHarp_D7_f.wav"
   },
   {
    "note": "E1",
    "path": "Strings/Harp/KSHarp_E1_f.wav"
   },
   {
    "note": "E3",
    "path": "Strings/Harp/KSHarp_E3_mf.wav"
   },
   {
    "note": "E5",
    "path": "Strings/Harp/KSHarp_E5_mf.wav"
   },
   {
    "note": "F2",
    "path": "Strings/Harp/KSHarp_F2_mf.wav"
   },
   {
    "note": "F4",
    "path": "Strings/Harp/KSHarp_F4_mf.wav"
   },
   {
    "note": "F6",
    "path": "Strings/Harp/KSHarp_F6_mf.wav"
   },
   {
    "note": "F7",
    "path": "Strings/Harp/KSHarp_F7_f.wav"
   },
   {
    "note": "G1",
    "path": "Strings/Harp/KSHarp_G1_mp.wav"
   },
   {
    "note": "G3",
    "path": "Strings/Harp/KSHarp_G3_mf.wav"
   },
   {
    "note": "G5",
    "path": "Strings/Harp/KSHarp_G5_mf.wav"
   }
  ]
 },
 {
  "id": "vsco21",
  "name": "Flauta",
  "category": "Madeiras",
  "icon": "🪈",
  "kind": "melodic",
  "samples": [
   {
    "note": "A3",
    "path": "Woodwinds/Flute/susNV/LDFlute_susNV_A3_v1_1.wav"
   },
   {
    "note": "A4",
    "path": "Woodwinds/Flute/susNV/LDFlute_susNV_A4_v1_1.wav"
   },
   {
    "note": "A5",
    "path": "Woodwinds/Flute/susNV/LDFlute_susNV_A5_v1_1.wav"
   },
   {
    "note": "C3",
    "path": "Woodwinds/Flute/susNV/LDFlute_susNV_C3_v1_1.wav"
   },
   {
    "note": "C4",
    "path": "Woodwinds/Flute/susNV/LDFlute_susNV_C4_v1_1.wav"
   },
   {
    "note": "C5",
    "path": "Woodwinds/Flute/susNV/LDFlute_susNV_C5_v1_1.wav"
   },
   {
    "note": "C6",
    "path": "Woodwinds/Flute/susNV/LDFlute_susNV_C6_v1_1.wav"
   },
   {
    "note": "E3",
    "path": "Woodwinds/Flute/susNV/LDFlute_susNV_E3_v1_1.wav"
   },
   {
    "note": "E4",
    "path": "Woodwinds/Flute/susNV/LDFlute_susNV_E4_v1_1.wav"
   },
   {
    "note": "E5",
    "path": "Woodwinds/Flute/susNV/LDFlute_susNV_E5_v1_1.wav"
   }
  ]
 },
 {
  "id": "vsco22",
  "name": "Flauta curta",
  "category": "Madeiras",
  "icon": "🪈",
  "kind": "melodic",
  "samples": [
   {
    "note": "A3",
    "path": "Woodwinds/Flute/stac/LDFlute_stac_A3_v1_rr1.wav"
   },
   {
    "note": "A4",
    "path": "Woodwinds/Flute/stac/LDFlute_stac_A4_v1_rr1.wav"
   },
   {
    "note": "A5",
    "path": "Woodwinds/Flute/stac/LDFlute_stac_A5_v1_rr1.wav"
   },
   {
    "note": "C4",
    "path": "Woodwinds/Flute/stac/LDFlute_stac_C4_v1_rr1.wav"
   },
   {
    "note": "C5",
    "path": "Woodwinds/Flute/stac/LDFlute_stac_C5_v1_rr1.wav"
   },
   {
    "note": "C6",
    "path": "Woodwinds/Flute/stac/LDFlute_stac_C6_v1_rr1.wav"
   },
   {
    "note": "E4",
    "path": "Woodwinds/Flute/stac/LDFlute_stac_E4_v1_rr1.wav"
   },
   {
    "note": "E5",
    "path": "Woodwinds/Flute/stac/LDFlute_stac_E5_v1_rr1.wav"
   }
  ]
 },
 {
  "id": "vsco23",
  "name": "Clarinete",
  "category": "Madeiras",
  "icon": "🪈",
  "kind": "melodic",
  "samples": [
   {
    "note": "A#2",
    "path": "Woodwinds/Clarinet/susLong/DCClar_susLong_A#2_v1_rr1_sum.wav"
   },
   {
    "note": "A#3",
    "path": "Woodwinds/Clarinet/susLong/DCClar_susLong_A#3_v1_rr1_sum.wav"
   },
   {
    "note": "A#4",
    "path": "Woodwinds/Clarinet/susLong/DCClar_susLong_A#4_v1_rr1_sum.wav"
   },
   {
    "note": "D2",
    "path": "Woodwinds/Clarinet/susLong/DCClar_susLong_D2_v1_rr1_sum.wav"
   },
   {
    "note": "D3",
    "path": "Woodwinds/Clarinet/susLong/DCClar_susLong_D3_v1_rr1_sum.wav"
   },
   {
    "note": "D4",
    "path": "Woodwinds/Clarinet/susLong/DCClar_susLong_D4_v1_rr1_sum.wav"
   },
   {
    "note": "D5",
    "path": "Woodwinds/Clarinet/susLong/DCClar_susLong_D5_v1_rr1_sum.wav"
   },
   {
    "note": "F#5",
    "path": "Woodwinds/Clarinet/susLong/DCClar_susLong_F#5_v1_rr1_sum.wav"
   },
   {
    "note": "F2",
    "path": "Woodwinds/Clarinet/susLong/DCClar_susLong_F2_v1_rr1_sum.wav"
   },
   {
    "note": "F3",
    "path": "Woodwinds/Clarinet/susLong/DCClar_susLong_F3_v1_rr1_sum.wav"
   },
   {
    "note": "F4",
    "path": "Woodwinds/Clarinet/susLong/DCClar_susLong_F4_v1_rr1_sum.wav"
   }
  ]
 },
 {
  "id": "vsco24",
  "name": "Clarinete curto",
  "category": "Madeiras",
  "icon": "🪈",
  "kind": "melodic",
  "samples": [
   {
    "note": "A#2",
    "path": "Woodwinds/Clarinet/stac/DCClar_stac_A#2_v1_rr1_sum.wav"
   },
   {
    "note": "A#3",
    "path": "Woodwinds/Clarinet/stac/DCClar_stac_A#3_v1_rr1_sum.wav"
   },
   {
    "note": "A#4",
    "path": "Woodwinds/Clarinet/stac/DCClar_stac_A#4_v1_rr1_sum.wav"
   },
   {
    "note": "D2",
    "path": "Woodwinds/Clarinet/stac/DCClar_stac_D2_v1_rr1_sum.wav"
   },
   {
    "note": "D3",
    "path": "Woodwinds/Clarinet/stac/DCClar_stac_D3_v1_rr1_sum.wav"
   },
   {
    "note": "D4",
    "path": "Woodwinds/Clarinet/stac/DCClar_stac_D4_v1_rr1_sum.wav"
   },
   {
    "note": "D5",
    "path": "Woodwinds/Clarinet/stac/DCClar_stac_D5_v2_rr1_sum.wav"
   },
   {
    "note": "F2",
    "path": "Woodwinds/Clarinet/stac/DCClar_stac_F2_v1_rr1_sum.wav"
   },
   {
    "note": "F3",
    "path": "Woodwinds/Clarinet/stac/DCClar_stac_F3_v1_rr1_sum.wav"
   },
   {
    "note": "F4",
    "path": "Woodwinds/Clarinet/stac/DCClar_stac_F4_v1_rr1_sum.wav"
   },
   {
    "note": "F5",
    "path": "Woodwinds/Clarinet/stac/DCClar_stac_F5_v1_rr1_sum.wav"
   }
  ]
 },
 {
  "id": "vsco25",
  "name": "Oboé",
  "category": "Madeiras",
  "icon": "🪈",
  "kind": "melodic",
  "samples": [
   {
    "note": "A#2",
    "path": "Woodwinds/Oboe/Sus/Oboe_Sus_A#2_v1_Main.wav"
   },
   {
    "note": "A#3",
    "path": "Woodwinds/Oboe/Sus/Oboe_Sus_A#3_v1_Main.wav"
   },
   {
    "note": "A#4",
    "path": "Woodwinds/Oboe/Sus/Oboe_Sus_A#4_v1_Main.wav"
   },
   {
    "note": "D3",
    "path": "Woodwinds/Oboe/Sus/Oboe_Sus_D3_v1_Main.wav"
   },
   {
    "note": "D4",
    "path": "Woodwinds/Oboe/Sus/Oboe_Sus_D4_v1_Main.wav"
   },
   {
    "note": "D5",
    "path": "Woodwinds/Oboe/Sus/Oboe_Sus_D5_v1_Main.wav"
   },
   {
    "note": "F3",
    "path": "Woodwinds/Oboe/Sus/Oboe_Sus_F3_v1_Main.wav"
   },
   {
    "note": "F4",
    "path": "Woodwinds/Oboe/Sus/Oboe_Sus_F4_v1_Main.wav"
   },
   {
    "note": "F5",
    "path": "Woodwinds/Oboe/Sus/Oboe_Sus_F5_v1_Main.wav"
   }
  ]
 },
 {
  "id": "vsco26",
  "name": "Fagote",
  "category": "Madeiras",
  "icon": "🪈",
  "kind": "melodic",
  "samples": [
   {
    "note": "A#0",
    "path": "Woodwinds/Bassoon/sus/PSBassoon_A#0_v1_1.wav"
   },
   {
    "note": "A#1",
    "path": "Woodwinds/Bassoon/sus/PSBassoon_A#1_v1_1.wav"
   },
   {
    "note": "A1",
    "path": "Woodwinds/Bassoon/sus/PSBassoon_A1_v1_1.wav"
   },
   {
    "note": "A3",
    "path": "Woodwinds/Bassoon/sus/PSBassoon_A3_v1_1.wav"
   },
   {
    "note": "C#1",
    "path": "Woodwinds/Bassoon/sus/PSBassoon_C#1_v1_1.wav"
   },
   {
    "note": "C2",
    "path": "Woodwinds/Bassoon/sus/PSBassoon_C2_v1_1.wav"
   },
   {
    "note": "C3",
    "path": "Woodwinds/Bassoon/sus/PSBassoon_C3_v1_1.wav"
   },
   {
    "note": "C4",
    "path": "Woodwinds/Bassoon/sus/PSBassoon_C4_v1_1.wav"
   },
   {
    "note": "D#3",
    "path": "Woodwinds/Bassoon/sus/PSBassoon_D#3_v1_1.wav"
   },
   {
    "note": "D#4",
    "path": "Woodwinds/Bassoon/sus/PSBassoon_D#4_v2_1.wav"
   },
   {
    "note": "F1",
    "path": "Woodwinds/Bassoon/sus/PSBassoon_F1_v1_1.wav"
   },
   {
    "note": "G#3",
    "path": "Woodwinds/Bassoon/sus/PSBassoon_G#3_v1_1.wav"
   },
   {
    "note": "G2",
    "path": "Woodwinds/Bassoon/sus/PSBassoon_G2_v1_1.wav"
   }
  ]
 },
 {
  "id": "vsco27",
  "name": "Fagote curto",
  "category": "Madeiras",
  "icon": "🪈",
  "kind": "melodic",
  "samples": [
   {
    "note": "A#0",
    "path": "Woodwinds/Bassoon/stac/PSBassoon_A#0_v2_rr1.wav"
   },
   {
    "note": "A1",
    "path": "Woodwinds/Bassoon/stac/PSBassoon_A1_v1_rr1.wav"
   },
   {
    "note": "A2",
    "path": "Woodwinds/Bassoon/stac/PSBassoon_A2_v1_rr1.wav"
   },
   {
    "note": "C2",
    "path": "Woodwinds/Bassoon/stac/PSBassoon_C2_v1_rr1.wav"
   },
   {
    "note": "C3",
    "path": "Woodwinds/Bassoon/stac/PSBassoon_C3_v1_rr1.wav"
   },
   {
    "note": "C4",
    "path": "Woodwinds/Bassoon/stac/PSBassoon_C4_v1_rr1.wav"
   },
   {
    "note": "D#2",
    "path": "Woodwinds/Bassoon/stac/PSBassoon_D#2_v2_rr1.wav"
   },
   {
    "note": "D1",
    "path": "Woodwinds/Bassoon/stac/PSBassoon_D1_v2_rr1.wav"
   },
   {
    "note": "E2",
    "path": "Woodwinds/Bassoon/stac/PSBassoon_E2_v1_rr1.wav"
   },
   {
    "note": "E3",
    "path": "Woodwinds/Bassoon/stac/PSBassoon_E3_v1_rr1.wav"
   },
   {
    "note": "F1",
    "path": "Woodwinds/Bassoon/stac/PSBassoon_F1_v1_rr1.wav"
   },
   {
    "note": "G2",
    "path": "Woodwinds/Bassoon/stac/PSBassoon_G2_v1_rr1.wav"
   },
   {
    "note": "G3",
    "path": "Woodwinds/Bassoon/stac/PSBassoon_G3_v1_rr1.wav"
   }
  ]
 },
 {
  "id": "vsco28",
  "name": "Flautim",
  "category": "Madeiras",
  "icon": "🪈",
  "kind": "melodic",
  "samples": [
   {
    "note": "C5",
    "path": "Woodwinds/Piccolo/Sus/piccolo_C5_sustain1.wav"
   },
   {
    "note": "C6",
    "path": "Woodwinds/Piccolo/Sus/piccolo_C6_sustain1.wav"
   },
   {
    "note": "G4",
    "path": "Woodwinds/Piccolo/Sus/piccolo_G4_sustain1.wav"
   },
   {
    "note": "G5",
    "path": "Woodwinds/Piccolo/Sus/piccolo_G5_sustain1.wav"
   },
   {
    "note": "G6",
    "path": "Woodwinds/Piccolo/Sus/piccolo_G6_sustain1.wav"
   }
  ]
 },
 {
  "id": "vsco29",
  "name": "Glockenspiel",
  "category": "Percussão melódica",
  "icon": "🔔",
  "kind": "melodic",
  "samples": [
   {
    "note": "C5",
    "path": "Percussion/Glock/glock_medium_C5.wav"
   },
   {
    "note": "C6",
    "path": "Percussion/Glock/glock_medium_C6.wav"
   },
   {
    "note": "C7",
    "path": "Percussion/Glock/glock_medium_C7.wav"
   },
   {
    "note": "G4",
    "path": "Percussion/Glock/glock_medium_G4.wav"
   },
   {
    "note": "G5",
    "path": "Percussion/Glock/glock_medium_G5.wav"
   },
   {
    "note": "G6",
    "path": "Percussion/Glock/glock_medium_G6.wav"
   }
  ]
 },
 {
  "id": "vsco30",
  "name": "Xilofone",
  "category": "Percussão melódica",
  "icon": "🎼",
  "kind": "melodic",
  "samples": [
   {
    "note": "C4",
    "path": "Percussion/Xylo/Xylo_Medium_C4_ff_01_far.wav"
   },
   {
    "note": "C5",
    "path": "Percussion/Xylo/Xylo_Medium_C5_ff_01_far.wav"
   },
   {
    "note": "C6",
    "path": "Percussion/Xylo/Xylo_Medium_C6_ff_01_far.wav"
   },
   {
    "note": "C7",
    "path": "Percussion/Xylo/Xylo_Medium_C7_ff_01_far.wav"
   },
   {
    "note": "G3",
    "path": "Percussion/Xylo/Xylo_Medium_G3_ff_01_far.wav"
   },
   {
    "note": "G4",
    "path": "Percussion/Xylo/Xylo_Medium_G4_ff_01_far.wav"
   },
   {
    "note": "G5",
    "path": "Percussion/Xylo/Xylo_Medium_G5_ff_01_far.wav"
   },
   {
    "note": "G6",
    "path": "Percussion/Xylo/Xylo_Medium_G6_ff_01_far.wav"
   }
  ]
 },
 {
  "id": "vsco31",
  "name": "Marimba",
  "category": "Percussão melódica",
  "icon": "🎼",
  "kind": "melodic",
  "samples": [
   {
    "note": "B2",
    "path": "Percussion/Marimba/Marimba_hit_Outrigger_B2_loud_01.wav"
   },
   {
    "note": "B4",
    "path": "Percussion/Marimba/Marimba_hit_Outrigger_B4_loud_01.wav"
   },
   {
    "note": "C2",
    "path": "Percussion/Marimba/Marimba_hit_Outrigger_C2_loud_01.wav"
   },
   {
    "note": "C4",
    "path": "Percussion/Marimba/Marimba_hit_Outrigger_C4_loud_01.wav"
   },
   {
    "note": "C6",
    "path": "Percussion/Marimba/Marimba_hit_Outrigger_C6_loud_01.wav"
   },
   {
    "note": "F1",
    "path": "Percussion/Marimba/Marimba_hit_Outrigger_F1_loud_01.wav"
   },
   {
    "note": "F3",
    "path": "Percussion/Marimba/Marimba_hit_Outrigger_F3_loud_01.wav"
   },
   {
    "note": "F5",
    "path": "Percussion/Marimba/Marimba_hit_Outrigger_F5_loud_01.wav"
   },
   {
    "note": "G2",
    "path": "Percussion/Marimba/Marimba_hit_Outrigger_G2_loud_01.wav"
   },
   {
    "note": "G4",
    "path": "Percussion/Marimba/Marimba_hit_Outrigger_G4_loud_01.wav"
   }
  ]
 }
];

export const percussionInstruments:SampleInstrument[] = [
 {
  "id": "perc0",
  "name": "Bumbo",
  "category": "Percussão real",
  "icon": "🥁",
  "kind": "percussion",
  "samples": [
   {
    "note": "C4",
    "path": "Percussion/BDrumNewhit_v1_rr1_Sum.wav"
   }
  ]
 },
 {
  "id": "perc1",
  "name": "Caixa",
  "category": "Percussão real",
  "icon": "🥁",
  "kind": "percussion",
  "samples": [
   {
    "note": "C4",
    "path": "Percussion/Snare2-HitNS_v1_rr1_Sum.wav"
   }
  ]
 },
 {
  "id": "perc2",
  "name": "Prato",
  "category": "Percussão real",
  "icon": "🥁",
  "kind": "percussion",
  "samples": [
   {
    "note": "C4",
    "path": "Percussion/cymbal-crash1_mf_rr1.wav"
   }
  ]
 },
 {
  "id": "perc3",
  "name": "Pandeiro",
  "category": "Percussão real",
  "icon": "🥁",
  "kind": "percussion",
  "samples": [
   {
    "note": "C4",
    "path": "Percussion/Tamb1-Hit_v1_rr1_Sum.wav"
   }
  ]
 },
 {
  "id": "perc4",
  "name": "Conga",
  "category": "Percussão real",
  "icon": "🥁",
  "kind": "percussion",
  "samples": [
   {
    "note": "C4",
    "path": "Percussion/Conga-HitN_v1_rr1_Sum.wav"
   }
  ]
 },
 {
  "id": "perc5",
  "name": "Sino de vaca",
  "category": "Percussão real",
  "icon": "🥁",
  "kind": "percussion",
  "samples": [
   {
    "note": "C4",
    "path": "Percussion/Cowbell1_Hit_v1_rr1_Sum.wav"
   }
  ]
 },
 {
  "id": "perc6",
  "name": "Triângulo",
  "category": "Percussão real",
  "icon": "🥁",
  "kind": "percussion",
  "samples": [
   {
    "note": "C4",
    "path": "Percussion/Triangle3-Hit_v1_rr1_Sum.wav"
   }
  ]
 },
 {
  "id": "perc7",
  "name": "Claves",
  "category": "Percussão real",
  "icon": "🥁",
  "kind": "percussion",
  "samples": [
   {
    "note": "C4",
    "path": "Percussion/Claves1_Hit_v1_rr1_Sum.wav"
   }
  ]
 },
 {
  "id": "perc8",
  "name": "Sinos de trenó",
  "category": "Percussão real",
  "icon": "🥁",
  "kind": "percussion",
  "samples": [
   {
    "note": "C4",
    "path": "Percussion/Sleighbells_Hit_v1_rr1_Mid.wav"
   }
  ]
 },
 {
  "id": "perc9",
  "name": "Gongo",
  "category": "Percussão real",
  "icon": "🥁",
  "kind": "percussion",
  "samples": [
   {
    "note": "C4",
    "path": "Percussion/gongHit_mf.wav"
   }
  ]
 },
 {
  "id": "perc10",
  "name": "Bigorna",
  "category": "Percussão real",
  "icon": "🥁",
  "kind": "percussion",
  "samples": [
   {
    "note": "C4",
    "path": "Percussion/Anvil_Hit1_v1_Sum.wav"
   }
  ]
 },
 {
  "id": "perc11",
  "name": "Chocalho",
  "category": "Percussão real",
  "icon": "🥁",
  "kind": "percussion",
  "samples": [
   {
    "note": "C4",
    "path": "VSCO 1 Percussion/varWood/Camo's Shaker/shake1.wav"
   }
  ]
 },
 {
  "id": "perc12",
  "name": "Bongô agudo",
  "category": "Percussão real",
  "icon": "🥁",
  "kind": "percussion",
  "samples": [
   {
    "note": "C4",
    "path": "VSCO 1 Percussion/drums/other/Bongos/HighBongo1.wav"
   }
  ]
 },
 {
  "id": "perc13",
  "name": "Bongô grave",
  "category": "Percussão real",
  "icon": "🥁",
  "kind": "percussion",
  "samples": [
   {
    "note": "C4",
    "path": "VSCO 1 Percussion/drums/other/Bongos/LowBongo1.wav"
   }
  ]
 },
 {
  "id": "perc14",
  "name": "Tímpano",
  "category": "Percussão real",
  "icon": "🥁",
  "kind": "percussion",
  "samples": [
   {
    "note": "C4",
    "path": "Percussion/Timpani/Timpani1_Hit_v1_rr1_Sum.wav"
   }
  ]
 },
 {
  "id": "perc15",
  "name": "Güiro",
  "category": "Percussão real",
  "icon": "🥁",
  "kind": "percussion",
  "samples": [
   {
    "note": "C4",
    "path": "Percussion/Guiro-Fast_v1_Sum.wav"
   }
  ]
 },
 {
  "id": "perc16",
  "name": "Tambor de fenda",
  "category": "Percussão real",
  "icon": "🥁",
  "kind": "percussion",
  "samples": [
   {
    "note": "C4",
    "path": "Percussion/LogDrumHi_MedM_v1_rr1_Sum.wav"
   }
  ]
 },
 {
  "id": "perc17",
  "name": "Ratchet",
  "category": "Percussão real",
  "icon": "🥁",
  "kind": "percussion",
  "samples": [
   {
    "note": "C4",
    "path": "Percussion/Ratchet1-Crank_v1_rr1_Sum.wav"
   }
  ]
 }
];
export const allInstruments=[...pitchedInstruments,...percussionInstruments];
