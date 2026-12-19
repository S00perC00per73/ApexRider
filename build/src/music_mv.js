// each stage plays the same theme with its own key, tempo, lead sound and groove
const MV=[
 {tf:1, tempo:1, lead:{ratio:1,index:3}},                                                                                 // Harbour Dawn: the theme straight
 {tf:Math.pow(2,2/12), tempo:1.04, lead:{ratio:2,index:2,idec:0.5,att:0.006,wave:'sine'}, b:'R..RO..RR..RO.R.', st:'..x...x...x...x.', drums:{h:'cccccccccccccccc'}, pad:'triangle', padVol:1.6}, // Tulip Fields: bright and bouncy
 {tf:Math.pow(2,-3/12), tempo:0.96, lead:{ratio:1,index:5.5,idec:0.9,wave:'sawtooth',vol:0.6,bend:-2,send:0.5}, b:'RRORRROR.RORRRO.', st:'x...x...x...x...', drums:{k:'x.x...x.x.x.....',h:'c.o.c.o.c.o.c.o.'}}, // Volcano Isle: heavy and rumbling
 {tf:Math.pow(2,1/12), tempo:1.0, lead:{ratio:4,index:1.1,idec:0.2,wave:'triangle',oct:2,vol:0.85,att:0.003,send:0.6}, b:'R..O..R.R..O..R.', st:'', drums:{k:'x..x..x.x..x..x.',s:'....x.......x...',h:'c.cc.c.cc.c.c.cc'}, pad:'triangle', padVol:2}, // Rainforest: marimba lead, tribal groove
 {tf:Math.pow(2,-1/12), tempo:1.08, lead:{ratio:1,index:2.2,idec:0.6,wave:'sawtooth',vol:0.55,att:0.02,send:0.8}, b:'R.R.O.R.R.R.O.RO', st:'.x.x.x.x.x.x.x.x', drums:{k:'x...x...x...x...',h:'.c.o.c.o.c.o.c.o'}, pad:'sawtooth', padVol:2.4} // Aurora Night: shimmering, driving
];
