// ---------- "Apex Rider" theme: an original rock tune in E minor, 160 bpm ----------
const CHD={Em:['E2','G3 B3 D4 E4'],C:['C2','G3 C4 E4 B4'],D:['D2','A3 D4 F#4'],Bm:['B2','B3 D4 F#4 A4'],Am:['A2','A3 C4 E4 G4'],G:['G2','G3 B3 D4 F#4'],
  B:['B2','B3 D#4 F#4 A4'],Dsus:['D2','A3 D4 G4']};
const RUN='E5-2 F#5-2 G5-2 A5-2 B5-2 C6-2 D6-2 D#6-2';
const SEC={
  intro:{k:'intro',bars:[['Em','H-2 r-1 H-1 r-2 H-2 r-8'],['C','H-2 r-1 H-1 r-2 H-2 r-8'],['D','H-2 r-1 H-1 r-2 H-2 r-8'],['B',RUN]]},
  A:{k:'main',bars:[['Em','B4-2 E5-2 G5-2 F#5-1 E5-1 B5-4 A5-2 G5-2'],['C','G5-3 E5-3 C5-2 E5-6 r-2'],['D','A4-2 D5-2 F#5-2 E5-1 D5-1 A5-4 G5-2 F#5-2'],['Em/B','G5-3 F#5-3 E5-2 D#5-6 r-2'],
    ['Em','B4-2 E5-2 G5-2 A5-1 B5-1 E6-4 D6-2 B5-2'],['C','C6-3 B5-3 G5-2 E5-6 r-2'],['Am/B','A5-3 C6-3 B5-2 A5-3 G5-3 F#5-2'],['Em','E5-10 r-2 B4-2 D5-2']]},
  B:{k:'main',bars:[['G','D6-4 B5-2 G5-2 A5-4 B5-4'],['D','A5-6 F#5-2 D5-2 E5-6'],['Em','G5-3 G5-3 A5-2 B5-2 E6-6'],['C','E6-6 D6-2 C6-4 B5-4'],
    ['Am','C6-3 B5-3 A5-2 G5-2 A5-6'],['D','F#5-3 G5-3 A5-2 D6-8'],['C/Dsus','E6-3 D6-3 C6-2 D6-3 C6-3 A5-2'],['B','B5-4 A5-4 F#5-4 D#5-4']]},
  B2:{k:'main',bars:null},
  brk:{k:'brk',bars:[['Am','H-3 r-13'],['C','r-16'],['B','H-3 r-13'],['B',RUN]]}};
SEC.B2.bars=SEC.B.bars.slice(0,7).concat([['Em','E6-8 B5-4 G5-4']]);
