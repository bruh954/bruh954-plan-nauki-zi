// Niezależne przeliczenie odpowiedzi z liczb w treści zadań: node narzedzia/sprawdz-odpowiedzi.js web/index.html
const fs=require('fs');const h=fs.readFileSync(process.argv[2],'utf8');
eval(h.slice(h.indexOf('// ===== QZ'),h.indexOf('// ===== KONIEC ZADAŃ'))+';globalThis.G=G;globalThis.mk=QZ.mk');
const N=s=>s.replace(/<[^>]+>/g,'').match(/\d[\d  ]*(?:,\d+)?/g).map(x=>+x.replace(/[  ]/g,'').replace(',','.'));
const Z=s=>+s.replace(/[^\d,-]/g,'').replace(',','.');
const R=Math.round;let bad=0,n=0;
const chk=(id,j,f)=>{for(let i=0;i<300;i++){const o=mk(G[id][j]);n++;const exp=f(N(o.q),o);if(exp===null)continue;const got=Z(o.a);if(Math.abs(got-exp)>1){bad++;if(bad<10)console.log(id,j,'oczekiwane',exp,'jest',o.a,'|',o.q.slice(0,120))}}};
// PCC sprzedaż: liczby w treści: cena
chk('PCC-02',0,x=>R(x[0]*0.02));
chk('PCC-02',1,x=>R(Math.abs(x[1]-x[0])*0.02));
chk('PCC-02',2,x=>R(x[0]/1000));
chk('PCC-02',3,x=>R(x[1]*6/100)); // [6(szósty?) ...] treść: "szósty lokal ... za C"
// PON-03 dom: A,B(1,40),(2,20),C,(1,40) Gr sb sg
chk('PON-03',0,(x)=>{const [A,,B,,,C,,Gr,sb,sg]=x;const pu=A+B*0.5;return R(R(pu)*sb+Gr*sg)});
chk('PON-07',0,x=>R(R(x[0]*100)/100*2.5*62));
chk('PDN-03',0,x=>{const r=x[0];let t=0,rest=r;for(const [lim,st] of [[100000,0.085],[Infinity,0.125]]){const p=Math.min(rest,lim);t+=p*st;rest-=p}return R(t)});
chk('PDN-05',0,x=>R((x[0]-10e6)*35/100000));
chk('INN-01',0,x=>{const W=x[0];const b=W-5733;const sk=[[10278,0.12],[10278,0.16],[Infinity,0.2]];let t=0,rest=b;for(const [w,s] of sk){const p=Math.min(rest,w);t+=p*s;rest-=p;if(rest<=0)break}return R(t)});
chk('VAT-04',0,x=>{const P=x[0],Nn=x[1];return R(Nn*(Math.min(P,300)*0.08+Math.max(0,P-300)*0.23)/P)});
chk('WYC-03',0,x=>R(x[0]/(x[1]/100)));
chk('EKA-01',0,x=>R(x[0]*Math.pow(1+x[2]/100,x[1])));
// IRR: NPV przy podanej stopie ≈ 0 (z dokładnością zaokrąglenia do 0,1 p.p.)
for(let i=0;i<300;i++){const o=mk(G['EKA-02'][1]);n++;const [I,CF,n1,n2,E]=N(o.q);const r=Z(o.a)/100;const f=r=>{let s=-I;for(let t=1;t<=n1;t++)s+=(CF+(t===n1?E:0))/Math.pow(1+r,t);return s};if(!(f(r-0.0006)>0&&f(r+0.0006)<0)){bad++;console.log('IRR',o.a,o.q)}}
console.log('sprawdzonych',n,'rozbieżności',bad);process.exit(bad?1:0);
