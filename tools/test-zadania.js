// Test zadań i fiszek z web/index.html: node tools/test-zadania.js [liczba_losowań]
// Sprawdza pytania stałe (5 różnych odpowiedzi, podpowiedź, wyjaśnienie, poprawny temat)
// i każdy generator (brak NaN/undefined, co najmniej 5 różnych odpowiedzi).
const fs=require('fs'),vm=require('vm'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8');
const js=html.slice(html.lastIndexOf('<script>')+8,html.lastIndexOf('</script>'));
const code=js.slice(0,js.indexOf('/* ===== APLIKACJA'))+';globalThis.__={QZ,T,FC};';
const ctx={console,Math,Date,JSON};vm.createContext(ctx);vm.runInContext(code,ctx);
const {QZ,T,FC}=ctx.__;const ids=new Set(T.map(t=>t.id));let err=0;
const bad=s=>s==null||/NaN|undefined|Infinity|null|\[object/.test(String(s));
for(const q of QZ.ALLQ){const o=[q.a,...q.w];
 if(!ids.has(q.t)){console.log('zły temat:',q.t);err++}
 if(q.w.length!==4||new Set(o).size!==5){console.log('odpowiedzi:',q.t,q.q.slice(0,70));err++}
 if(!q.h||!q.s||[q.q,q.a,...q.w,q.h,q.s].some(bad)){console.log('treść:',q.t,q.q.slice(0,70));err++}}
const fid=new Set();for(const f of FC){if(!ids.has(f[1])||fid.has(f[0])||f.slice(2).some(x=>!x||bad(x))){console.log('fiszka:',f[0]);err++}fid.add(f[0])}
const N=+process.argv[2]||2000;
for(const id in QZ.G)QZ.G[id].forEach((f,gi)=>{const name=id+' / '+QZ.GN[id][gi];let ok=0;
 for(let i=0;i<N;i++){let g;try{g=f()}catch(e){console.log('wyjątek:',name,e.message);err++;return}
  if(!g)continue;ok++;
  if(new Set(g.w.filter(x=>x!==g.a)).size<4){console.log('za mało odpowiedzi:',name,g.a);err++;return}
  if([g.q,g.a,...g.w,...g.h,...(g.s||[])].some(bad)){console.log('NaN/undefined:',name,g.q.slice(0,80));err++;return}}
 if(ok<N*0.9){console.log('generator zbyt często zwraca null:',name,ok+'/'+N);err++}});
for(const id of QZ.topics())for(let i=0;i<200;i++){const q=QZ.make(id);if(!q||q.opts.length!==5||new Set(q.opts).size!==5||q.ok<0){console.log('make:',id);err++;break}}
console.log(`pytania stałe: ${QZ.ALLQ.length}, fiszki: ${FC.length}, generatory: ${Object.values(QZ.G).flat().length} (po ${N} losowań)`);
console.log(err?`BŁĘDY: ${err}`:'OK, 0 błędów');process.exit(err?1:0);
