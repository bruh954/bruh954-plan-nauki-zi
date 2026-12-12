// Test obciążeniowy generatorów zadań: node narzedzia/test-zadan.js web/index.html
const fs=require('fs');const src=process.argv[2];
let code=fs.readFileSync(src,'utf8');
if(src.endsWith('.html')){const a=code.indexOf('// ===== QZ'),b=code.indexOf('// ===== KONIEC ZADAŃ');code=code.slice(a,b)}
eval(code+';globalThis.G=G;globalThis.mk=QZ.mk');
let n=0,err=0,types=0;for(const k in G){for(const g of G[k]){types++;for(let i=0;i<400;i++){n++;let o;try{o=mk(g)}catch(e){err++;console.log(k,'MK');continue}const all=[o.a,...o.w];const bad=[o.q,o.a,o.h,o.s,...o.w].some(x=>typeof x!=='string'||/NaN|undefined|Infinity|null/.test(x));const dup=new Set(all).size<5||o.w.length<4;if(bad||dup||!o.s){err++;if(err<8)console.log(k,bad?'BAD':'DUP',JSON.stringify(all))}}}}
console.log('typy',types,'losowania',n,'błędy',err,'tematy',Object.keys(G).length);process.exit(err?1:0)
