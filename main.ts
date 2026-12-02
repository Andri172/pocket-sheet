import fs from 'node:fs';
const D={e:'#DIV/0!'},V={e:'#VALUE!'},R={e:'#REF!'},A={e:'#NAME?'},N={e:'#N/A'},M={e:'#NUM!'},C={e:'#CIRC!'};
const X=v=>typeof v?.e==='string',TN=v=>typeof v==='number',TS=v=>typeof v==='string',TB=v=>typeof v==='boolean';
const fin=x=>Number.isFinite(x)?x:M,MF=Math.floor;
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const rg=s=>{const h=s.replaceAll('$','').split(':'),c=u=>[u.charCodeAt(0)-64,+u.slice(1)],p=c(h[0]);if(!h[1])return['r',p[0],p[1]];const q=c(h[1]);return['g',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])];};
const toks=s=>{const o=[];let a=0;while(a<s.length){TR.lastIndex=a;const m=TR.exec(s);if(!m)break;a=TR.lastIndex;o.push(m);}return o;};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tN=v=>{if(TN(v))return v;if(v===null)return 0;if(X(v))return v;if(TB(v))return v?1:0;const m=NR.exec(v);return m?m[2]?+m[1]/100:+m[1]:V;};
const tT=v=>TS(v)?v:v===null?'':X(v)?v:TB(v)?(v?'TRUE':'FALSE'):''+Number(v.toPrecision(15));
const tB=v=>TB(v)?v:X(v)?v:v===null?false:TN(v)?v!==0:(v=v.toUpperCase())==='TRUE'?true:v==='FALSE'?false:V;
const rk=v=>TN(v)?0:TS(v)?1:2,bf=(u,w)=>u===null?(TN(w)?0:TS(w)?'':false):u;
const ord=(a,b)=>{const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const dfc=(y,m,d)=>new Date(0).setUTCFullYear(y,m-1,d)/864e5;
const cfd=z=>new Date(z*864e5).toISOString().slice(0,10).split('-').map(Number);
const fmt=v=>X(v)?v.e:TB(v)?(v?'TRUE':'FALSE'):TS(v)?JSON.stringify(v):String(v);
const cst=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
function book(text){
const cells=new Map(),forms=[];
for(const ln of text.split('\n')){if(!ln)continue;const t=ln.indexOf('\t'),rf=ln.slice(0,t),s=ln.slice(t+1),x={c:rf.charCodeAt(0)-64,r:+rf.slice(1),rf};s[0]==='='?(x.ts=toks(s.slice(1)),forms.push(x)):x.v=cst(s);cells.set(x.r*32+x.c,x);}
const rect=n=>!Array.isArray(n)?null:n[0]==='g'?n:['g',n[1],n[2],n[1],n[2]];
for(const f of forms){const o=new Set();for(const t of f.ts){if(!t[3])continue;const g=rect(rg(t[3]));for(const y of forms)if(y.c>=g[1]&&y.c<=g[3]&&y.r>=g[2]&&y.r<=g[4])o.add(y);}f.d=[...o];}
const cyc=f=>{const s=new Set(),go=y=>y===f||!s.has(y)&&(s.add(y),y.d.some(go));return f.d.some(go);};
for(const f of forms)if(cyc(f))f.k=1;
const vl=z=>z===undefined?V:Array.isArray(z)?(z[0]==='g'?V:cv(z[1],z[2])):z;
const cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o;};
const look=(v,l,t,w)=>{let f=-1;for(let k=0;k<l.length;k+=w){const x=l[k];if(x===null||X(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k/w;}else if(t===1?o<=0:o>=0)f=k/w;else break;}return f;};
const W=(a,i)=>{const v=tN(vl(a[i]));return X(v)?v:Math.trunc(v);};
const pk=(q,rw,cl)=>rw<1||cl<1?V:rw>q[4]-q[2]+1||cl>q[3]-q[1]+1?R:cv(q[1]+cl-1,q[2]+rw-1);
const ag=m=>a=>{const x=[];for(const g of a){const q=rect(g);for(const v of q?cs(q):[vl(g)]){if(X(v))return v;if(q){if(TN(v))x.push(v);}else{const n=tN(v);if(X(n))return n;x.push(n);}}}let s=m>1?(x.length?x[0]:0):0;for(const y of x)s=m===2?(y<s?y:s):m===3?(y>s?y:s):s+y;return m===1?(x.length?fin(s/x.length):D):m===0?fin(s):s;};
const sd=l=>a=>{const t=tT(vl(a[0]));if(X(t))return t;const n=a.length===2?W(a,1):1;return X(n)?n:n<0?V:l?t.slice(0,n):n===0?'':t.slice(-n);};
const pt=k=>a=>{const n=tN(vl(a[0]));if(X(n))return n;const s=MF(n);return s<61||s>2958465?M:cfd(s-25569)[k];};
const lk=a=>{const v=vl(a[0]);if(X(v))return v;if(v===null)return N;const q=rect(a[1]);return q?[v,q]:V;};
const F={
SUM:ag(0),AVERAGE:ag(1),MIN:ag(2),MAX:ag(3),
COUNT:a=>{let n=0;for(const g of a){const q=rect(g);if(q)for(const v of cs(q))TN(v)&&n++;else{const v=vl(g);if(TN(v)||TB(v)||(TS(v)&&!X(tN(v))))n++;}}return n;},
IF:a=>{const c=tB(vl(a[0]));return X(c)?c:c?vl(a[1]):a.length===3?vl(a[2]):false;},
VLOOKUP:a=>{const z=lk(a);if(!Array.isArray(z))return z;const v=z[0],q=z[1],col=W(a,2);if(X(col))return col;const ap=a.length===4?tB(vl(a[3])):true;if(X(ap))return ap;const k=look(v,cs(q),ap?1:0,q[3]-q[1]+1);return k<0?N:pk(q,k+1,col);},
INDEX:a=>{const q=rect(a[0]);if(!q)return V;let rw=W(a,1);if(X(rw))return rw;let cl=1;if(a.length===3){cl=W(a,2);if(X(cl))return cl;}else if(q[2]===q[4]&&q[3]>q[1]){cl=rw;rw=1;}return pk(q,rw,cl);},
MATCH:a=>{const z=lk(a);if(!Array.isArray(z))return z;const v=z[0],q=z[1];let t=1;if(a.length===3){t=W(a,2);if(X(t))return t;t=Math.sign(t);}if(q[2]!==q[4]&&q[1]!==q[3])return N;const k=look(v,cs(q),t,1);return k<0?N:k+1;},
CONCAT:a=>{let s='';for(const g of a){const q=rect(g);for(const v of q?cs(q):[vl(g)]){const t=tT(v);if(X(t))return t;s+=t;}}return s;},
LEFT:sd(1),RIGHT:sd(0),
LEN:a=>{const t=tT(vl(a[0]));return X(t)?t:t.length;},
DATE:a=>{const p=[0,1,2].map(j=>W(a,j));for(const x of p)if(X(x))return x;if(p[0]<1900||p[0]>9999)return M;const ms=p[0]*12+p[1]-1,yy=MF(ms/12),s=dfc(yy,ms-yy*12+1,1)+p[2]-1+25569;return s<61||s>2958465?M:s;},
YEAR:pt(0),MONTH:pt(1),DAY:pt(2)};
let ts,i;
const op=v=>ts[i]?.[5]===v;
const bo=(op,a,b)=>{a=vl(a);b=vl(b);if(op==='&'){const s=tT(a),t=X(s)?s:tT(b);return X(t)?t:s+t;}if(!'+-*/^'.includes(op)){if(X(a))return a;if(X(b))return b;a=bf(a,b);b=bf(b,a);return '011010100011010101'[(ord(a,b)+1)*6+['=','<>','<','>','<=','>='].indexOf(op)]==='1';}const x=tN(a);if(X(x))return x;const y=tN(b);if(X(y))return y;if(op==='/')return y===0?D:fin(x/y);const r=op==='+'?x+y:op==='-'?x-y:x*y;if(op!=='^')return fin(r);if(x===0)return y===0?M:y<0?D:0;return fin(Math.pow(x,y));};
const L=(nx,os)=>()=>{let x=nx();while(os.includes(ts[i]?.[5])){const o=ts[i++][5];x=bo(o,x,nx());}return x;};
const prim=()=>{const t=ts[i++];if(t[1])return +t[1];if(t[2])return t[2].slice(1,-1).replaceAll('""','"');if(t[3])return rg(t[3]);if(t[4]){const w=t[4].toUpperCase();if(op('(')){i++;const as=[];if(!op(')'))do as.push(cmp());while(op(',')&&(i++,1));i++;return F[w]?F[w](as):A;}return({'TRUE':true,'FALSE':false})[w]??A;}const e=cmp();return i++,e;};
const un=()=>{let v;if(op('-')||op('+')){const o=ts[i++][5];v=vl(un());if(o==='-'){v=tN(v);v=X(v)?v:-v;}}else v=prim();while(op('%')){i++;v=tN(vl(v));v=X(v)?v:v/100;}return v;};
const cmp=L(L(L(L(L(un,'^'),'*/'),'+-'),'&'),'=<><><=>=');
function cv(c,r){const x=cells.get(r*32+c);if(!x)return null;if(!x.ts)return x.v;if(x.k)return C;if(x.v===undefined){const s=ts,t=i;ts=x.ts;i=0;x.v=vl(cmp())??0;ts=s;i=t;}return x.v;}
return forms.map(x=>x.rf+'\t'+fmt(cv(x.c,x.r))+'\n').join('');
}
const P=process.env,I=P.MAKEFUN_INPUT_DIR??'/input',O=P.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of fs.readdirSync(I))fs.mkdirSync(O+'/'+id,{recursive:true}),fs.writeFileSync(O+'/'+id+'/values.txt',book(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
