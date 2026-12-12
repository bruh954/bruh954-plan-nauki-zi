// Test obciążeniowy generatorów pytań: node tools/test-pytania.js
// Wycina moduł QB z web/index.html i losuje każde pytanie 400 razy.
const fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8');
const src=html.match(/<script id="gen" data-o>([\s\S]*?)<\/script>/)[1];
const QB=new Function(src+';return QB')();
let err=0,n=0,types=0;
for(const [id,fs_] of Object.entries(QB.G))for(const [i,f] of fs_.entries()){types++;
  for(let k=0;k<400;k++){n++;const r=f(),all=[r.a,...r.w],bad=[];
    if(r.w.length!==4)bad.push('nie 4 złe odpowiedzi');
    if(new Set(all).size!==5)bad.push('powtórzona opcja');
    for(const x of [r.q,r.a,...r.w,r.h,r.s])if(!x||/undefined|NaN|Infinity|null/.test(x))bad.push('pusty lub błędny tekst');
    if(bad.length){err++;if(err<10)console.log(id,i,bad.join(', '),all)}}}
console.log(`tematy ${Object.keys(QB.G).length}, typy pytań ${types}, losowań ${n}, błędy ${err}`);
process.exit(err?1:0);
