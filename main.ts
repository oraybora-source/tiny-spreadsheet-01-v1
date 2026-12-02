import{readdirSync as R,readFileSync as F,writeFileSync as W,mkdirSync as M}from'fs';
const p=process.env,I=p.MAKEFUN_INPUT_DIR??'/input',O=p.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),e=v=>v?.e;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:e(v)?v:typeof v=='boolean'?+v:(m=>m?m[1]/(m[2]?100:1):E('#VALUE!'))(NR.exec(v));
const T=v=>typeof v=='string'?v:v===null?'':e(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):+v.toPrecision(15)+'';
const B=v=>typeof v=='boolean'?v:e(v)?v:v===null?false:typeof v=='number'?!!v:(u=>u=='TRUE'||(u=='FALSE'?false:E('#VALUE!')))(v.toUpperCase());
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;const nz=(v,t)=>v===null?(t=='number'?0:t=='string'?'':false):v;
const Y=(a,b)=>{a=nz(a,typeof b);b=nz(b,typeof a);const d=K(a)-K(b);if(d)return d;if(typeof a=='string'){const s=a.toLowerCase(),t=b.toLowerCase();return s<t?-1:+(s>t);}return a-b;};
const H=x=>isFinite(x)?x:E('#NUM!');const Z=v=>e(v)?v:Math.trunc(v);
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function tokens(s){const o=[];let a=0,m;while(a<s.length){if(!s.slice(a).trim())break;TOK.lastIndex=a;m=TOK.exec(s);if(!m)throw 0;a=TOK.lastIndex;let k=1;for(;k<5&&m[k]===undefined;k++);o.push(k<5?['nsrw'[k-1],k==1?+m[k]:k==2?m[k].slice(1,-1).replaceAll('""','"'):k==3?m[k].replaceAll('$',''):m[k].toUpperCase()]:['o',m[5]]);}return o;}
const rc=s=>[s.charCodeAt(0)-64,+s.slice(1)];function parse(src){const ts=tokens(src);let i=0;const isOp=v=>ts[i]?.[0]=='o'&&ts[i][1]==v;
const prim=()=>{const t=ts[i++];if(!t)throw 0;if(t[0]=='n'||t[0]=='s')return['l',t[1]];
if(t[0]=='r'){const[a,b]=t[1].split(':');const p=rc(a);if(b===undefined)return['r',p[0],p[1]];const q=rc(b);return['g',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])];}
if(t[0]=='w'){if(isOp('(')){i++;const a=[];if(!isOp(')')){a.push(X(1));while(isOp(',')){i++;a.push(X(1));}}if(!isOp(')'))throw 0;i++;return['f',t[1],a];}if(t[1]=='TRUE'||t[1]=='FALSE')return['l',t[1]=='TRUE'];return['m',t[1]];}
if(t[1]=='('){const x=X(1);if(!isOp(')'))throw 0;i++;return x;}throw 0;};
const pct=()=>{let a;if(isOp('-')||isOp('+'))a=['u',ts[i++][1],pct()];else a=prim();while(isOp('%')){i++;a=['p',a];}return a;};const P={'^':5,'*':4,'/':4,'+':3,'-':3,'&':2,'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1};
const X=p=>{let a=pct();while(ts[i]?.[0]=='o'&&P[ts[i][1]]>=p){const op=ts[i++][1];a=['b',op,a,X(P[op]+1)];}return a;};
const tree=X(1);if(ts[i])throw 0;return[tree,ts];}
let V;const Q=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
const C=n=>{const q=Q(n);if(!q)return null;const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o;};
const U=(a,f)=>{const o=[];for(const x of a){const vs=C(x);if(vs)for(const v of vs){if(e(v))return v;if(typeof v=='number')o.push(v);}else{const v=N(A(x));if(e(v))return v;o.push(v);}}return f(o);};
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||v==null||e(x)||e(v)||K(x)!==K(v))continue;const o=Y(x,v);if(!t){if(!o)return k;}else if(t*o<=0)f=k;else break;}return f;};
const W2=(f,lo,hi)=>a=>a.length>=lo&&a.length<=hi?f(a):E('#VALUE!');const IA=(a,i)=>Z(N(A(a[i])));
function S(a,left){if(a.length<1||a.length>2)return E('#VALUE!');const t=T(A(a[0]));if(e(t))return t;const n=a.length==2?IA(a,1):1;if(e(n))return n;if(n<0)return E('#VALUE!');return left?t.slice(0,n):n?t.slice(-n):'';}
function J(a,k){if(a.length!==1)return E('#VALUE!');let n=N(A(a[0]));if(e(n))return n;n|=0;if(n<61||n>2958465)return E('#NUM!');const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k];}
const G={
SUM:a=>U(a,x=>H(x.reduce((s,v)=>s+v,0))),AVERAGE:a=>U(a,x=>x.length?H(x.reduce((s,v)=>s+v,0)/x.length):E('#DIV/0!')),
MIN:a=>U(a,x=>x.length?Math.min(...x):0),MAX:a=>U(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const vs=C(x);if(vs)n+=vs.filter(v=>typeof v=='number').length;else{const v=A(x);if(v!=null&&!e(v)&&!e(N(v)))n++;}}return n;},
IF:W2(a=>{const c=B(A(a[0]));if(e(c))return c;return c?A(a[1]):a.length==3?A(a[2]):false;},2,3),
VLOOKUP:W2(a=>{const v=A(a[0]);if(e(v))return v;if(v==null)return E('#N/A');const q=Q(a[1]);if(!q)return E('#VALUE!');const col=IA(a,2);if(e(col))return col;const ap=a.length==4?B(A(a[3])):true;if(e(ap))return ap;if(col<1)return E('#VALUE!');if(col>q[3]-q[1]+1)return E('#REF!');const k=L(v,C(['g',q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)return E('#N/A');return V(q[1]+col-1,q[2]+k);},3,4),
INDEX:W2(a=>{const q=Q(a[0]);if(!q)return E('#VALUE!');let row=IA(a,1);if(e(row))return row;let col=1;if(a.length==3){col=IA(a,2);if(e(col))return col;}else if(q[2]==q[4]){col=row;row=1;}if(row<1||col<1)return E('#VALUE!');if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return E('#REF!');return V(q[1]+col-1,q[2]+row-1);},2,3),
MATCH:W2(a=>{const v=A(a[0]);if(e(v))return v;if(v==null)return E('#N/A');const q=Q(a[1]);if(!q)return E('#VALUE!');let t=1;if(a.length==3){t=IA(a,2);if(e(t))return t;t=Math.sign(t);}if(q[2]!=q[4]&&q[1]!=q[3])return E('#N/A');const k=L(v,C(a[1]),t);return k<0?E('#N/A'):k+1;},2,3),
CONCAT:a=>{let s='';for(const x of a)for(const v of C(x)||[A(x)]){const t=T(v);if(e(t))return t;s+=t;}return s;},LEFT:a=>S(a,true),RIGHT:a=>S(a,false),LEN:W2(a=>{const t=T(A(a[0]));return e(t)?t:t.length;},1,1),
DATE:W2(a=>{const p=a.map(x=>Z(N(A(x))));const w=p.find(e);if(w)return w;if(p[0]<1900||p[0]>9999)return E('#NUM!');const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;if(s<61||s>2958465)return E('#NUM!');return s;},3,3),YEAR:a=>J(a,0),MONTH:a=>J(a,1),DAY:a=>J(a,2)};
function A(n){const k=n[0];if(k=='l')return n[1];if(k=='r')return V(n[1],n[2]);if(k=='g')return E('#VALUE!');if(k=='m')return E('#NAME?');if(k=='u'){const v=A(n[2]);if(n[1]=='+')return v;const x=N(v);return e(x)?x:-x;}if(k=='p'){const x=N(A(n[1]));return e(x)?x:x/100;}if(k=='f'){const fn=G[n[1]];return!fn?E('#NAME?'):fn(n[2]);}
const op=n[1],a=A(n[2]);if(e(a))return a;const b=A(n[3]);if(op=='&'){if(e(b))return b;return T(a)+T(b);}
if(op[1]||op=='='||op=='<'||op=='>'){if(e(b))return b;const o=Y(a,b);return op=='='?o===0:op=='<>'?o!==0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}
const x=N(a);if(e(x))return x;const y=N(b);if(e(y))return y;const r={'+':x+y,'-':x-y,'*':x*y,'/':y?x/y:E('#DIV/0!'),'^':x?x**y:y?y<0?E('#DIV/0!'):0:E('#NUM!')};const v=r[op];return e(v)?v:H(v);}
function workbook(text){const cells=new Map(),order=[];
for(const line of text.split('\n')){const[ref,s]=line.split('\t');if(s==null)continue;const[c,r]=rc(ref),x={c,r};
if(s[0]=='='){x.f=true;try{const z=parse(s.slice(1));x.ast=z[0];x.toks=z[1];}catch{x.ast=null;}order.push([c,r,ref]);}
else x.v=s[0]=="'"?s.slice(1):(s=='TRUE')||(s=='FALSE')?s=='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;cells.set(r*32+c,x);}
const forms=[...cells.values()].filter(x=>x.f);
const deps=f=>{const o=[];for(const t of f.toks||[]){if(t[0]!='r')continue;const[a,b]=t[1].split(':');const p=rc(a);if(b===undefined){const g=cells.get(p[1]*32+p[0]);if(g&&g.f)o.push(g);}else{const q=rc(b),x1=Math.min(p[0],q[0]),y1=Math.min(p[1],q[1]),x2=Math.max(p[0],q[0]),y2=Math.max(p[1],q[1]);for(const g of forms)if(g.c>=x1&&g.c<=x2&&g.r>=y1&&g.r<=y2)o.push(g);}}return o;};
const R2=(f,t,s)=>{if(s.has(f))return false;s.add(f);if(!f.deps)f.deps=deps(f);return f.deps.some(g=>g===t||R2(g,t,s));};
const circ=new Set();for(const f of forms)if(R2(f,f,new Set()))circ.add(f);
V=(c,r)=>{const x=cells.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(circ.has(x))return E('#CIRC!');if(x.v===undefined){const v=x.ast===null?E('#VALUE!'):A(x.ast);x.v=v===null?0:v;}return x.v;};
const f=v=>e(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v+'';return order.map(([c,r,ref])=>ref+'\t'+f(V(c,r))+'\n').join('');}
for(const id of R(I)){const p=I+'/'+id,q=O+'/'+id;let t='';M(q,{recursive:true});try{t=F(p+'/workbook.txt','utf8');W(q+'/values.txt',workbook(t));}catch{W(q+'/values.txt',(t.match(/^[A-Z][1-9]\d{0,2}(?=\t=)/gm)||[]).map(r=>r+'\t#VALUE!\n').join(''));}}
