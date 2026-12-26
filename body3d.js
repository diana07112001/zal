// Анатомічне 3D-тіло: WebGL без бібліотек. Модель: BodyParts3D (CC BY 4.0), див. body.json
// Осі: x ліворуч від тіла, y вгору, z уперед. Одиниці: метри.
(()=>{
const A=Math,PI=A.PI,sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len=a=>A.hypot(...a),nrm=a=>mul(a,1/(len(a)||1)),mixv=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u);
const qm=(a,b)=>[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]],qa=(ax,t)=>{const s=A.sin(t/2);return[ax[0]*s,ax[1]*s,ax[2]*s,A.cos(t/2)]},qr=(q,v)=>{const t=mul(crs(q,v),2);return add(add(v,mul(t,q[3])),crs(q,t))};
const q3=(X,Y,Z)=>{const m=[X[0],Y[0],Z[0],X[1],Y[1],Z[1],X[2],Y[2],Z[2]],t=m[0]+m[4]+m[8];let q;if(t>0){const s=A.sqrt(t+1)*2;q=[(m[7]-m[5])/s,(m[2]-m[6])/s,(m[3]-m[1])/s,s/4]}else if(m[0]>m[4]&&m[0]>m[8]){const s=A.sqrt(1+m[0]-m[4]-m[8])*2;q=[s/4,(m[1]+m[3])/s,(m[2]+m[6])/s,(m[7]-m[5])/s]}else if(m[4]>m[8]){const s=A.sqrt(1+m[4]-m[0]-m[8])*2;q=[(m[1]+m[3])/s,s/4,(m[5]+m[7])/s,(m[2]-m[6])/s]}else{const s=A.sqrt(1+m[8]-m[0]-m[4])*2;q=[(m[2]+m[6])/s,(m[5]+m[7])/s,s/4,(m[3]-m[1])/s]}return q};
const qc=q=>[-q[0],-q[1],-q[2],q[3]];
// поворот, що переводить (напрям d0, вісь a0) у (d, a)
const align=(d0,a0,d,a)=>{const fr=(d,a)=>{d=nrm(d);a=nrm(sub(a,mul(d,dot(a,d))));return q3(d,a,crs(d,a))};return qm(fr(d,a),qc(fr(d0,a0)))};
const J={pel:[0,.93,-.03],lum:[0,1.0,-.035],che:[0,1.15,-.03],head:[0,1.47,-.03],hip:[.089,.89,-.021],knee:[.073,.449,-.022],ank:[.07,.075,-.02],sc:[.022,1.40,.02],sh:[.162,1.388,-.023],el:[.212,1.118,-.035],wr:[.252,.883,.017],mcp:[.262,.805,.036]};
const LT=len(sub(J.knee,J.hip)),LS=len(sub(J.ank,J.knee)),LU=len(sub(J.el,J.sh)),LF=len(sub(J.wr,J.el));
const K=.0112,Zed=(x)=>(x-120)*K,Why=y=>(190-y)*K,X=[1,0,0],Y=[0,1,0],Z=[0,0,1];
const HANG=[.045,-.505,.03],HIPS={s:'t',h:[[.075,-.30,.09],[.075,-.30,.09]],p:[1,.1,-.5],tw:.6};
const hang={s:'w',h:[HANG,HANG],p:[.2,0,-1],tw:-1.5,g:1};
// руки: s простір ціль-відносно-плеча (t корпус, w світ) або a (точка з пласкої схеми, x ширина хвата)
const ARM={
'squat:0':{s:'t',h:[[.19,.015,-.075],[.19,.015,-.075]],p:[.1,-1,-.35],tw:-1.5,g:1},'squat:1':{s:'t',h:[[-.10,-.10,.20],[-.10,-.10,.20]],p:[.5,-1,.1],tw:.3,g:.5},'squat:2':{s:'t',h:[[.10,-.46,.10],[.10,-.46,.10]],p:[.5,-.2,-1],g:1},
'bench:0':{s:'w',h:[[.10,.49,.05],[.17,.10,.14]],p:[1,-.75,.45],tw:-1.4,g:1},'bench:1':{s:'w',h:[[.10,.485,.05],[.21,.10,.12]],p:[1,-.75,.45],tw:-1.4,g:1},'bench:2':{s:'a',x:.25,p:[.8,.3,-1],tw:-1.4,flat:1,g:0},
'pull:0':{s:'a',x:.32,p:[.5,-1,-.1],tw:-1.4,g:1},'pull:1':{s:'a',x:.26,p:[.5,-1,-.1],tw:-1.4,g:1},'pull:2':{s:'a',x:.26,p:[.5,-1,-.1],tw:-1.4,g:1},
'calf:0':{R:hang,L:{s:'w',h:[[.20,-.24,.26],[.20,-.33,.26]],p:[.6,-1,-.4],tw:.3,g:1}},'calf:1':{s:'t',h:[[.06,.0,.20],[.06,.0,.20]],p:[.4,-1,.1],g:1},'calf:2':HIPS,
'pallof:0':{s:'t',h:[[-.145,-.10,.20],[-.15,-.08,.46]],p:[1,-.8,-.1],tw:.2,g:1},
'pallof:1':{s:'w',L:{s:'w',h:[[-.05,.50,0],[-.05,.50,0]],p:[0,0,-1]},R:{s:'w',e:[0,-1,0],h:[[.21,-.29,-.05],[.21,-.29,-.05]],p:[0,-1,0]}},
'rdl:0':{s:'a',x:.215,p:[.3,0,-1],tw:-2.7,g:1},'rdl:1':{s:'a',x:.215,p:[.3,0,-1],tw:-2.7,g:1},
'bench:3':{s:'w',h:[[.12,-.12,.12],[.03,-.08,.47]],p:[1,-.55,-.3],tw:-2.5,g:1},'rdl:2':{s:'t',h:[[.12,-.44,.10],[.12,-.44,.10]],p:[.5,-.2,-1],g:1},'bss:2':{s:'t',h:[[.10,-.46,.10],[.10,-.46,.10]],p:[.5,-.2,-1],g:1},'stepup:3':{s:'t',h:[[.10,-.46,.10],[.10,-.46,.10]],p:[.5,-.2,-1],g:1},'ohp:0':{s:'w',h:[[.17,.07,.05],[.06,.49,.02]],p:[.6,-1,.15],tw:-1.4,g:1},'ohp:1':{s:'w',h:[[.08,.01,.12],[.09,.49,.0]],p:[.35,-1,.25],tw:-1.4,g:1},'ohp:2':{s:'w',h:[[.17,.07,.05],[.06,.49,.02]],p:[.6,-1,.15],tw:-1.4,g:1},
'bss:0':hang,'bss:1':HIPS,'stepup:0':hang,'stepup:1':HIPS,'stepup:2':hang,
'row:0':{s:'a',x:.06,p:[.35,-.5,-1],tw:-1.5,g:1},'row:1':{s:'a',L:{s:'a',x:.13,far:1,p:[.2,.3,-1]},R:{s:'a',x:.17,p:[.15,.6,-1],tw:-1.5,g:1}},
'crunch:0':{s:'t',h:[[.10,-.49,-.05],[.10,-.49,-.05]],p:[.15,0,-1],tw:-2.8},'crunch:1':{s:'a',x:.24,p:[1,-.6,.2],tw:-1.4,g:1},'crunch:2':{s:'a',x:.24,p:[1,-.6,.2],tw:-1.4,g:1},
'hip:0':{s:'a',bar:1,x:.30,p:[.3,-1,-.2],tw:-2.8,g:1},'hip:1':{s:'t',h:[[.12,-.48,-.06],[.12,-.43,-.21]],p:[.15,0,-1],tw:-2.8},'hip:2':{s:'a',bar:1,x:.24,p:[.3,-1,-.2],tw:-2.8,g:1},
'abwheel:0':{s:'a',x:.15,p:[.5,.3,-1],tw:-2.5,g:1},'abwheel:1':{L:{s:'a',x:.17,far:1,p:[1,0,0]},R:{s:'a',x:.17,p:[1,0,0]}},
'rot:0':{L:hang,R:{s:'t',e:[.06,-1,.02],h:[[-.12,-.27,.19],[.20,-.27,.15]],p:[.1,-.2,-1],g:1}},'rot:1':{R:{s:'t',h:[[-.02,.22,.16],[-.02,.22,.16]],p:[.2,.3,1]},L:{s:'t',e:[.06,-1,.02],h:[[-.12,-.27,.19],[.22,-.27,.12]],p:[.1,-.2,-1],g:1}},
'wrist:0':{s:'t',h:[[.02,-.29,.36],[.02,-.29,.36]],p:[.3,-1,-.5],tw:-1.5,g:1,wr:[-.8,.75]}};
const ST={p:[{h:[112,110],t:0,f:[112,184]},{h:[112,110],t:0,f:[112,184]}]},SIT={x:[],p:[{h:[104,146],t:24,f:[142,184]},{h:[104,146],t:24,f:[142,184]}]};
Object.assign(ARM,{
'warm:A0':{s:'a',x:.17,p:[.5,-1,-.2],tw:-1.4,g:0,flat:2},
'warm:A1':{s:'t',h:[[-.145,-.16,.30],[-.145,-.10,.30]],p:[1,-.55,-.1],tw:.1,g:0},
'warm:A2':{L:{s:'a',far:1,x:.17,p:[.2,.1,-1],tw:-1.4,g:0,flat:1},R:{s:'t',h:[[.0,.16,-.03],[.0,.16,-.03]],p:[1,.25,.25],tw:-.5,g:.35}},
'warm:B0':{R:{s:'t',h:[[-.08,.10,-.13],[-.08,.10,-.13]],p:[1,.3,.1],tw:-.4,g:1},L:{s:'t',h:[[-.15,-.36,-.13],[-.15,-.36,-.13]],p:[1,.1,-.5],tw:-1,g:1}},
'warm:B1':{L:{s:'a',far:1,x:.17,p:[.2,.1,-1],tw:-1.4,g:0,flat:1},R:{s:'t',h:[[.06,-.05,.49],[.50,.02,.04]],p:[.2,-.3,-1],tw:-.5,g:0}},
'warm:B2':{s:'t',h:[[.25,.13,-.05],[.15,.46,-.06]],p:[.5,-1,.05],tw:-1.4,g:0},
'warm:C0':{s:'t',h:[[.12,-.48,-.06],[.12,-.43,-.21]],p:[.15,0,-1],tw:-2.8},
'warm:C1':HIPS,
'warm:C2':{s:'a',x:.19,p:[.3,.3,-1],tw:-1.4,flat:1,g:0},
'map':{...hang,g:.3},'mob:0':{L:HIPS,R:{s:'w',h:[[.26,-.22,.22],[.26,-.22,.22]],p:[.5,-1,-.4],tw:.3,g:1}},
'mob:1':{s:'t',loop:1,h:[[.06,-.505,.03],[.04,-.02,.505],[.10,.50,.06],[.44,.10,-.22]],p:[[.2,0,-1],[.4,-.9,-.1],[.7,0,.6],[.2,-1,-.2]],tw:-.3,g:0},
'mob:2':{s:'a',x:.20,p:[.8,.2,-1],tw:-1.4,g:0,flat:1},
'mob:3':{s:'a',x:.17,p:[.35,-1,-.35],tw:-1.4,g:0,flat:1},
'mob:4':{s:'a',x:.24,p:[1,-.6,.2],tw:-1.4,g:1},
'mob:5':{R:{s:'t',h:[[-.09,-.08,.485],[-.09,-.08,.485]],p:[.4,-1,0],tw:-1.5,g:0,wr:[.1,1.25]},L:{s:'t',h:[[-.17,-.02,.44],[-.19,.03,.42]],p:[1,-.9,0],tw:-1.3,g:.55}}});
const OPT={'warm:A0':{ab:.05,yaw:.5},'warm:A1':{ab:.42,yaw:.75},'warm:A2':{at:'k',ab:.05,pitch:.0,yaw:.55,free:'LR',tw:[.5,-.95]},'warm:B0':{ab:.05,yaw:-.62},'warm:B1':{ab:.05,yaw:.6,tw:[0,-1.15]},'warm:B2':{ab:.06,yaw:.95},'warm:C0':{ab:.12,yaw:.40},'warm:C1':{ab:.05,yaw:.35,free:'L'},'warm:C2':{flip:1,at:'t',ab:.05,scap:[.26,-.24]},
'mob:0':{side:'L',loop:1,yaw:1.0,ab:.05,free:'L',th:{L:[[.03,-1,.08],[.08,-.10,1],[.95,-.22,.35],[.50,-.85,-.45]]},sh:{L:[[0,-1,-.12],[0,-1,-.10],[.10,-.95,-.32],[.12,-.62,-.78]]}},
'map':{yaw:1.35},'mob:1':{loop:1,yaw:.75,ab:.08},'mob:2':{at:'h',up:.115,yaw:-.75,ab:0,free:'LR',th:{R:[[-.50,-.10,.86],[-.50,-.10,.86]],L:[[.97,-.12,.10],[.97,-.12,.10]]},sh:{R:[[.86,-.06,.50],[.86,-.06,.50]],L:[[.10,-.05,-.99],[.10,-.05,-.99]]}},
'mob:3':{at:'k',kz:-.12,pitch:-.04,yaw:-1.95,ab:0,free:'LR',th:{R:[[-.80,-.58,.12],[-.80,-.42,.44]],L:[[.80,-.58,.12],[.80,-.42,.44]]},sh:{R:[[-.05,-.06,-1],[-.05,-.06,-1]],L:[[.05,-.06,-1],[.05,-.06,-1]]}},
'mob:4':{at:'a',lift:.24,ab:.04,yaw:-.8,shrug:1},'mob:5':{yaw:.75,ab:.08,zoom:1,zr:.46},'pallof:0':{m:ST,ab:.12,yaw:.75},'rot:0':{m:ST,ab:.10,yaw:-.80},'wrist:0':{m:SIT,yaw:1.0,seat:1,zoom:1},'pallof:1':{roll:-PI/2,ab:0,yaw:0,at:'s'},'rot:1':{roll:-PI/2,ab:0,at:'h',up:.17,side:'L',yaw:-2.75},'bench:0':{at:'h',ab:.24,yaw:.35},'bench:1':{at:'h',ab:.24,yaw:.35},'bench:2':{flip:1,at:'t',ab:.05},'abwheel:0':{flip:1,at:'k',ab:.10},'pull:0':{at:'h',ab:.14,yaw:-.85},'pull:1':{at:'a',lift:.24,ab:.05,yaw:-.95},'pull:2':{at:'a',lift:.24,ab:.05,yaw:-.95},'crunch:0':{at:'h',ab:.05,up:.11},'crunch:1':{at:'a',lift:.24,ab:.04,yaw:.8},'crunch:2':{at:'a',lift:.24,ab:.04,yaw:.8},'abwheel:1':{at:'h',ab:.06,up:.12},'squat:0':{ab:.30},'squat:1':{ab:.33},'squat:2':{at:'h',ab:.18},'hip:0':{ab:.16,yaw:.40},'hip:1':{ab:.10,yaw:.1},'hip:2':{ab:.16,yaw:.30},'ohp:0':{at:'h',ab:.18,yaw:.7},'ohp:2':{at:'h',ab:.18,yaw:.7},'ohp:1':{ab:.10,yaw:.7},'row:0':{ab:.10,yaw:-.55},'row:1':{ab:.08,yaw:-.25},'rdl:0':{ab:.05,yaw:-.62},'rdl:1':{ab:.05,yaw:-.62},'bench:3':{at:'h',ab:.18,yaw:.7},'rdl:2':{at:'h',ab:.1,yaw:.55,free:'LR',th:{R:[[-.10,-.06,1],[-.10,-.06,1]],L:[[.10,-.06,1],[.10,-.06,1]]},sh:{R:[[0,-.10,1],[0,-1,-.42]],L:[[0,-.10,1],[0,-1,-.42]]}},'bss:2':{at:'h',ab:.12},'stepup:3':{at:'h',ab:.12},'bss:0':{yaw:.5},'bss:1':{yaw:.5},'stepup:2':{yaw:.5},'calf:0':{yaw:-.7},'calf:1':{yaw:-.7},'calf:2':{yaw:-.7}};
const kf=(a,u,loop)=>{if(!Array.isArray(a[0]))return a;const n=a.length;if(!loop||n<3)return mixv(a[0],a[1]||a[0],u);const x=u*n,i=A.floor(x)%n,t=x-A.floor(x),P=k=>a[(i+k+n)%n],[p0,p1,p2,p3]=[P(-1),P(0),P(1),P(2)];return p1.map((v,k)=>.5*(2*v+(p2[k]-p0[k])*t+(2*p0[k]-5*v+4*p2[k]-p3[k])*t*t+(3*v-p0[k]-3*p2[k]+p3[k])*t*t*t))};
const flip=p=>{const o={...p,t:-p.t};for(const k of['h','f','a','f2','a2'])if(p[k])o[k]=[240-p[k][0],p[k][1]];return o};
const ik2=(d,L1,L2)=>{d=A.max(A.abs(L1-L2)+.001,A.min(d,L1+L2-.0015));return[d,(L1*L1-L2*L2+d*d)/(2*d)]};
// кут стегна й гомілки у площині рухаються за пласкою схемою
const LP1=/^(bss:2|stepup:3)$/;
const flat=(p,q,dir)=>{let x=q[0]-p[0],y=q[1]-p[1];const D=A.hypot(x,y)||1,d=A.min(D,75.9),g=A.sqrt(1444-d*d/4)*dir;x/=D;y/=D;const kx=p[0]+x*d/2-y*g,ky=p[1]+y*d/2+x*g;return[[kx-p[0],ky-p[1]],[p[0]+x*d-kx,p[1]+y*d-ky]]};
function solve(key,m,u,bad){
  const op=OPT[key]||{};if(op.m)m=op.m;const R=bad||{};let[p0,p1]=R.p&&!op.m?R.p:m.p;if(op.loop)p1=p0;if(op.flip){p0=flip(p0);p1=flip(p1)}
  const g=k=>p0[k]&&p1[k]&&(Array.isArray(p0[k])?mixv(p0[k],p1[k],u):p0[k]+(p1[k]-p0[k])*u),h=g('h'),t=g('t')*PI/180,bend=(R.b||0)*A.max(.25,u)*.031,roll=op.roll||0;
  const B=[],set=(i,q,P,Xp)=>B[i]={q,P,X:Xp},at=(i,P)=>add(B[i].X,qr(B[i].q,sub(P,B[i].P)));
  const Q=a=>qm(qa(X,a),qa(Y,roll));
  set(0,Q(t-bend),J.pel,[0,0,0]);set(1,Q(t),J.lum,at(0,J.lum));set(2,Q(t+bend*1.1),J.che,at(1,J.che));set(3,Q((t+bend*1.1)*(A.abs(t)<1.45&&t>0?.72:1)),J.head,at(2,J.head));
  if(/^(warm:C0|hip:1)$/.test(key))set(3,Q(A.max(t,-1.5)),J.head,at(2,J.head));if(op.tw){const w=(op.tw[0]+(op.tw[1]-op.tw[0])*u);set(1,qm(Q(t),qa(Y,w*.35)),J.lum,at(0,J.lum));set(2,qm(Q(t),qa(Y,w)),J.che,at(1,J.che));set(3,qm(Q(t),qa(Y,w*1.05)),J.head,at(2,J.head))}
  const T=B[2].q,mir=(v,s)=>[v[0]*s,v[1],v[2]],out={},FW=qr(B[0].q,Z);
  for(const[s,o]of[[1,4],[-1,12]]){
    const far=s>0,f=far&&g('f2')||g('f'),kd=-1,[th,sh]=flat(h,f,far&&g('f2')?-1:kd),ab=(op.ab??.07)*A.min(1,.35+A.hypot(th[0],0)/30);
    const HP=mir(J.hip,s),KP=mir(J.knee,s),AP=mir(J.ank,s);let hp=at(0,HP);const sd3=s>0?'L':'R',own=op.th?.[sd3];
    let td=nrm([s*A.tan(ab)*38*(op.roll?0:1),-th[1],th[0]]),sd=nrm([s*A.tan(ab)*38*(op.roll?0:1)*.25,-sh[1],sh[0]]);
    if(own){td=nrm(qr(qa(Y,0),kf(own,u,op.loop)));sd=nrm(kf(op.sh[sd3],u,op.loop))}
    // коліно згинається в площині стегна
    const pole=nrm([s*A.sin(ab)*1.1*(op.roll?0:1),0,0].map((v,i)=>v+(op.roll?FW:[0,A.max(0,-(td[2]*0)),1])[i]));let ax=crs(td,sd);ax=len(ax)>.06?nrm(ax):null;
    const r0=nrm(sub(KP,HP)),r1=nrm(sub(AP,KP)),a0=X;let hinge=ax||nrm(crs(op.roll?FW:qr(qa(X,A.atan2(-td[2],-td[1])*-1),Z),mul(td,-1)));if(op.roll)hinge=qr(B[0].q,X);if(own)hinge=nrm(len(crs(td,sd))>.05?crs(td,sd):X);else if(dot(hinge,qr(op.roll?B[0].q:[0,0,0,1],X))<0)hinge=mul(hinge,-1);
    const tq=align(r0,a0,td,hinge),sq=align(r1,a0,sd,hinge);
    set(o+5,tq,HP,hp);const kp=at(o+5,KP);set(o+6,sq,KP,kp);const ap=at(o+6,AP);
    // стопа
    const toe=m.toe&&!R.p?m.toe:null,G=[f[0],f[1]];let pitch;
    if(R.toe)pitch=A.max(0,(184-f[1])/13);else if(toe)pitch=A.atan2(toe[1]-f[1],toe[0]-f[0])-A.atan2(3,12)*.0-.0;else if(f[1]>174||(m.x&&!(op.at==='a')))pitch=0;else pitch=null;
    if(op.flip&&(key==='bench:2'||key==='warm:C2'))pitch=1.05;if(key==='warm:B1'&&far)pitch=1.0;if(key==='warm:A0'&&far)pitch=.55;if(key==='abwheel:0')pitch=1.5;if(key==='crunch:0'||key==='abwheel:1'||(key==='hip:1'&&far))pitch=null;if((key==='bss:0'||key==='bss:1'||key==='stepup:2')&&far)pitch=1.0;if((key==='stepup:0'||key==='stepup:1')&&far)pitch=.5*A.sin(u*PI)+.15;if(key==='squat:2'||(LP1.test(key)&&!far))pitch=-.85;if(LP1.test(key)&&far)pitch=0;if(key==='row:0')pitch=-.55;if(toe)pitch*=.8;if(op.free?.includes(sd3))pitch=null;if(key==='mob:4')pitch=null;
    let fq;if(pitch==null||op.roll){fq=qm(sq,qa(X,.35))}else fq=qm(qa(Y,s*A.min(.32,ab*1.0)),qa(X,pitch));
    set(o+7,fq,AP,ap);out[s>0?'L':'R']={hp,kp,ap};
  }
  // розташування кореня
  const all=(d)=>{for(const b of B)if(b)b.X=add(b.X,d)};let d=[0,0,0];const at2=op.at||'f',L=out.R;
  if(at2==='f'){const f=g('f'),lift=(m.toe&&!R.p)?0:0;d=[0,Why(f[1])+.008-L.ap[1],Zed(f[0])-L.ap[2]];if(f[1]>=183)d[1]=.075-L.ap[1]}
  else if(at2==='h')d=[0,Why(h[1])+(op.up?op.up-Why(h[1]):0)-L.hp[1]+(op.up&&h[1]<176?Why(h[1])-Why(180):0),Zed(h[0])-L.hp[2]];
  else if(at2==='k')d=[0,.055-L.kp[1],(op.kz??Zed(240-150))-L.kp[2]];
  else if(at2==='t'){d=[0,.115-L.ap[1],Zed(g('f')[0])-L.ap[2]]}
  else if(at2==='a'||at2==='s')d=[0,Why(h[1])+(op.lift||0)-L.hp[1],Zed(h[0])-L.hp[2]];
  all(d);for(const k of['L','R'])for(const n of['hp','kp','ap'])out[k][n]=add(out[k][n],d);
  const spec=ARM[key],arms=()=>{for(const[s,o]of[[1,4],[-1,12]]){
    const sp=(s>0?spec.L:spec.R)||spec,SP=mir(J.sh,s),SCp=mir(J.sc,s),EP=mir(J.el,s),WP=mir(J.wr,s),MP=mir(J.mcp,s);
    const goal=S=>sp.bar?add(add(mul(add(out.L.hp,out.R.hp),.5),mul(qr(B[0].q,Z),.10)),add([s*sp.x,0,0],mul(qr(B[0].q,Y),.07))):sp.s==='a'?[s*sp.x,Why(g(sp.far?'a2':'a')[1])+(op.lift||0),Zed(g(sp.far?'a2':'a')[0])]:add(S,sp.s==='t'?qr(T,mir(kf(sp.h,u,sp.loop),s)):mir(kf(sp.h,u,sp.loop),s));
    // лопатка й ключиця допомагають, коли рука йде вгору чи вперед
    let S0=at(2,SP),G0=goal(S0),lo=qr(qc(T),nrm(sub(G0,S0))),el=A.max(0,lo[1]+.25)*.42*(op.shrug?1.25-.95*u:1),fw=A.max(-.2,A.min(.35,lo[2]*.25));if(op.scap)fw=op.scap[0]+(op.scap[1]-op.scap[0])*u;
    const gq=qm(T,qm(qa(Z,s*el),qa(Y,-s*fw)));set(o,gq,SCp,at(2,SCp));
    const PL=kf(sp.p,u,sp.loop);const S=at(o,SP),W=goal(S);let D=sub(W,S);const[dl,a]=ik2(len(D),LU,LF),dn=nrm(D);let pl=sp.s==='t'||sp.s==='a'&&!/^(row:1|abwheel:1|mob:|warm:)/.test(key)?qr(T,mir(PL,s)):mir(PL,s);if(sp.e)pl=sp.s==='t'?qr(T,mir(sp.e,s)):mir(sp.e,s);
    pl=nrm(sub(pl,mul(dn,dot(pl,dn))));const E=add(S,add(mul(dn,a),mul(pl,A.sqrt(A.max(0,LU*LU-a*a))))),Wr=add(S,mul(dn,dl)),ud=nrm(sub(E,S)),fd=nrm(sub(Wr,E));
    // вісь ліктя: спокій (пряма рука, згин уперед)
    const hg=nrm(crs(pl,dn)),r0=nrm(sub(EP,SP)),r1=nrm(sub(WP,EP)),a0=[-1,0,0];
    const uq=align(r0,a0,ud,hg),fq0=align(r1,a0,fd,hg),tw=(sp.tw||0)*s;
    set(o+1,uq,SP,S);set(o+2,qm(qa(fd,tw*.55),fq0),EP,E);const hq0=qm(qa(fd,tw),fq0);let hq=hq0;
    if(sp.wr){hq=qm(qa(nrm(crs(fd,Y)),sp.wr[0]+(sp.wr[1]-sp.wr[0])*u),hq0)}if(sp.flat){const r=nrm(sub(MP,WP)),n=mir([0,.22,.97],s),dF=nrm(sp.flat===2?[s*.12,1,0]:[s*.14,-.03,1]),dN=sp.flat===2?[0,0,1]:[0,-1,0];hq=align(r,nrm(crs(r,n)),dF,nrm(crs(dF,dN)))}
    set(o+3,hq,WP,Wr);const hd=nrm(sub(MP,WP)),pn=mir([0,.22,.97],s),fax=nrm(crs(hd,pn));set(o+4,qm(hq,qa(fax,(sp.g??.2)*1.55)),MP,at(o+3,MP));
    out[s>0?'L':'R'].sh=S;out[s>0?'L':'R'].el=E;out[s>0?'L':'R'].wr=Wr;out[s>0?'L':'R'].palm=add(at(o+3,add(MP,mul(sub(WP,MP),.1))),mul(qr(hq,pn),.035));out[s>0?'L':'R'].hq=hq}};
  arms();
  if(at2==='a'){const w=out.R.wr,a=g('a');all([0,Why(a[1])+(op.lift||0)-.06-w[1],Zed(a[0])-w[2]]);for(const k of['L','R'])for(const n of['hp','kp','ap'])out[k][n]=add(out[k][n],[0,Why(a[1])+(op.lift||0)-.06-w[1],Zed(a[0])-w[2]]);arms()}
  if(at2==='s'){const e=out.R.el;const dy=.045-e[1];all([0,dy,0]);for(const k of['L','R'])for(const n in out[k])if(n!=='hq')out[k][n]=add(out[k][n],[0,dy,0])}
  out.B=B;out.pel=at(0,J.pel);out.back=at(1,[0,1.08,-.09]);out.head=at(3,[0,1.6,0]);out.chest=at(2,[0,1.33,.08]);out.up=qr(T,Y);out.bk=qr(T,[0,0,-1]);out.T=T;return out}

/* ---------- WebGL ---------- */
let gl,cv,P1,P2,data,vb,ib,cube,cyl,state='idle';
const VS=`precision highp float;attribute vec4 p;attribute vec4 n;attribute vec4 b;attribute vec4 w;attribute vec2 u;attribute vec2 gt;
uniform vec4 Q[20];uniform vec4 D[20];uniform mat4 VP;uniform vec3 lo,sz,eye;uniform float H[21];uniform float flat_;
varying vec3 vn,vp;varying vec4 c;varying vec2 fb;varying float hl;varying float ty;
vec3 tr(vec4 r,vec4 d,vec3 x){return x+2.*cross(r.xyz,cross(r.xyz,x)+r.w*x)+2.*(r.w*d.xyz-d.w*r.xyz+cross(r.xyz,d.xyz));}
void main(){vec3 x=lo+p.xyz*sz;ivec3 i=ivec3(b.xyz+.5);vec4 q0=Q[i.x],q1=Q[i.y],q2=Q[i.z];float s1=dot(q0,q1)<0.?-w.y:w.y,s2=dot(q0,q2)<0.?-w.z:w.z;
vec4 r=q0*w.x+q1*s1+q2*s2,d=D[i.x]*w.x+D[i.y]*s1+D[i.z]*s2;float l=length(r);r/=l;d/=l;
vec3 y=tr(r,d,x);if(gt.x>15.5)y=tr(q0,D[i.x],x)*w.x+tr(q1,D[i.y],x)*w.y+tr(q2,D[i.z],x)*w.z;
vec3 m=n.xyz;m=m+2.*cross(r.xyz,cross(r.xyz,m)+r.w*m);if(flat_>.5){y.xz+=y.y*vec2(.10,-.22);y.y=.003;}
vn=m;vp=y;c=vec4(n.w*.5+.5,b.w/255.,0.,0.);fb=vec2(u.x,x.y);ty=gt.x>15.5?gt.x-16.:gt.x;int g=int(gt.y+.5);hl=0.;for(int k=0;k<21;k++)if(k==g)hl=H[k];gl_Position=VP*vec4(y,1.);}`;
const FS=`precision highp float;varying vec3 vn,vp;varying vec4 c;varying vec2 fb;varying float hl;varying float ty;uniform vec3 eye;uniform float flat_,pulse,bad,dim;uniform vec3 R,U;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){if(flat_>.5){gl_FragColor=vec4(.16,.10,.15,.20);return;}
vec3 V=normalize(eye-vp),N=normalize(vn);if(dot(N,V)<0.)N=-N;float ao=c.x,te=c.y;vec3 al;float sp=.25,gs=22.;float f=0.;
if(ty<.5){f=ns(vec2(fb.x*5.2,fb.y*26.))*.55+ns(vec2(fb.x*13.,fb.y*60.))*.45;float st=abs(fract(fb.x*3.1+ns(vec2(fb.x*2.,fb.y*14.))*1.3)-.5)*2.;st=smoothstep(.0,.42,st);vec3 base=mix(vec3(.56,.30,.27),vec3(.70,.43,.38),f);
 if(hl>.5){vec3 on=hl<1.5?mix(vec3(.66,.0,.05),vec3(1.,.13,.13),f):mix(vec3(.80,.33,.05),vec3(1.,.60,.22),f);base=mix(base,on,.96);base*=hl<1.5?.80+.34*pulse:.90+.14*pulse;base*=mix(.66,1.,st);}
 else{base=mix(base,vec3(dot(base,vec3(.35,.45,.2)))*vec3(1.16,1.,.96),.30)*1.06,base=mix(base,mix(vec3(.70,.62,.61),vec3(.86,.79,.77),f)*mix(.86,1.,st),dim);}
 al=mix(base,vec3(.90,.84,.76),te*(hl>.5?.55:.86));sp=mix(.34,.5,te);gs=30.;N=normalize(N+R*((f-.5)*.34+(st-.7)*.16)*(1.-te));}
else if(ty<1.5){al=vec3(.90,.85,.74);sp=.18;}
else if(ty<2.5){al=vec3(.86,.68,.60);sp=.14;gs=14.;}
else if(ty<3.5){f=ns(vec2(fb.x*6.,fb.y*20.));al=mix(vec3(.80,.72,.66),vec3(.90,.85,.79),f);sp=.45;gs=34.;}
else{f=ns(vec2(vp.x*300.,vp.y*60.));al=mix(vec3(.17,.10,.11),vec3(.30,.19,.18),f);sp=.2;}
vec3 F=cross(R,U);vec3 k=normalize(-R*.55+U*.8+F*.75),l2=normalize(R*.8+U*.15+F*.5);
float d=max(dot(N,k),0.)*.80+max(dot(N,l2),0.)*.26,am=.40+.16*dot(N,U);float o=mix(.22,1.,pow(ao,.75));
vec3 col=al*(d*mix(.55,1.,ao)*vec3(1.05,1.,.95)+am*o*vec3(.95,.97,1.05));vec3 Hh=normalize(k+V);col+=sp*pow(max(dot(N,Hh),0.),gs)*o;float fr=pow(1.-max(dot(N,V),0.),3.);col+=fr*vec3(.30,.27,.30)*o;
if(ty<.5&&hl>.5&&hl<1.5)col+=al*.22*pulse*(.5+.5*fr);gl_FragColor=vec4(pow(col,vec3(.94)),1.);}`;
const VS2=`precision highp float;attribute vec3 p;attribute vec3 n;uniform mat4 VP,M;uniform float flat_;varying vec3 N,W;void main(){vec4 y=M*vec4(p,1.);N=mat3(M[0].xyz,M[1].xyz,M[2].xyz)*(n/vec3(dot(M[0].xyz,M[0].xyz),dot(M[1].xyz,M[1].xyz),dot(M[2].xyz,M[2].xyz)));if(flat_>.5){y.xz+=y.y*vec2(.10,-.22);y.y=.003;}W=y.xyz;gl_Position=VP*y;}`;
const FS2=`precision highp float;varying vec3 N,W;uniform vec3 eye,col,R,U;uniform float flat_,met,al;void main(){if(flat_>.5){gl_FragColor=vec4(.16,.10,.15,.20);return;}vec3 n=normalize(N),V=normalize(eye-W),F=cross(R,U),k=normalize(-R*.55+U*.8+F*.75);if(dot(n,V)<0.)n=-n;float d=max(dot(n,k),0.);vec3 c=col*(.48+.62*d+.10*dot(n,U));c+=met*pow(max(dot(n,normalize(k+V)),0.),40.);c+=pow(1.-max(dot(n,V),0.),3.)*.14;gl_FragColor=vec4(c,1.)*al;}`;
const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={},a={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name.replace('[0]','');u[n]=gl.getUniformLocation(p,n)}for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_ATTRIBUTES);i++){const n=gl.getActiveAttrib(p,i).name;a[n]=gl.getAttribLocation(p,n)}return{p,u,a}};
const buf=(t,d)=>{const b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,d,gl.STATIC_DRAW);return b};
const b64=s=>{const r=atob(s),a=new Uint8Array(r.length);for(let i=0;i<r.length;i++)a[i]=r.charCodeAt(i);return a};
let CT={};
function centers(){const v=new DataView(data.v.buffer),S=data.st,C={};for(let o=0;o<v.byteLength;o+=S){const ty=v.getUint8(o+6)%16,g=v.getUint8(o+7);if(ty||!g)continue;const p=[0,1,2].map(i=>data.lo[i]+v.getUint16(o+i*2,true)/65535*data.sz[i]);if(A.abs(p[0])<.004)continue;const k=g+(p[0]>0?'L':'R'),c=C[k]=C[k]||{n:0,p:[0,0,0],m:[0,0,0],b:{},a:[9,9,9],z:[-9,-9,-9]};const e=A.pow(v.getInt8(o+11)/254+.5,2)+.01;c.n+=e;for(let i=0;i<3;i++){c.p[i]+=p[i]*e;c.m[i]+=v.getInt8(o+8+i)/127*e;c.a[i]=A.min(c.a[i],p[i]);c.z[i]=A.max(c.z[i],p[i])}for(let i=0;i<3;i++){const q=v.getUint8(o+12+i);c.b[q]=(c.b[q]||0)+v.getUint8(o+16+i)}}
  for(const k in C){const c=C[k];c.p=c.p.map(x=>x/c.n);c.m=nrm(c.m);c.r=len(sub(c.z,c.a))/2;c.b=+Object.entries(c.b).sort((x,y)=>y[1]-x[1])[0][0]}CT=C}
const mpos=(s,g)=>['L','R'].map(k=>{const c=CT[g+k];if(!c)return null;const b=s.B[c.b],n=qr(b.q,c.m);return{p:add(add(b.X,qr(b.q,sub(c.p,b.P))),mul(n,.035)),n,r:c.r,k}}).filter(Boolean);
function face(key,m,u,ids){const s=solve(key,m,u),op=OPT[key]||{},L=ids.slice(0,1).flatMap(g=>mpos(s,g)),y0=op.yaw??.42;if(/^(hip|bench|crunch:0|abwheel|squat:2|rot:1|warm:[ABC][012])/.test(key))return y0;let best=null,bv=-9;for(const q of L){const h=A.hypot(q.n[0],q.n[2]);const y=h<.25?y0:A.atan2(q.n[2],-q.n[0]),v=A.cos(y-y0)+(q.k===op.side?1:0);if(v>bv){bv=v;best=y}}return best??y0}
function setup(){
  P1=prog(VS,FS);P2=prog(VS2,FS2);vb=buf(gl.ARRAY_BUFFER,data.v);ib=buf(gl.ELEMENT_ARRAY_BUFFER,data.i);
  const cb=[];for(let a=0;a<3;a++)for(const s of[-1,1]){const n=[0,0,0];n[a]=s;const b=(a+1)%3,c=(a+2)%3,v=(i,j)=>{const p=[0,0,0];p[a]=s*.5;p[b]=i*.5;p[c]=j*.5;cb.push(...p,...n)};v(-1,-1);v(1,-1);v(1,1);v(-1,-1);v(1,1);v(-1,1)}cube={b:buf(gl.ARRAY_BUFFER,new Float32Array(cb)),n:cb.length/6};
  const cy=[],N=36;for(let i=0;i<N;i++){const a=i/N*2*PI,b=(i+1)/N*2*PI,pa=[0,A.cos(a),A.sin(a)],pb=[0,A.cos(b),A.sin(b)],v=(x,q,n)=>cy.push(x*.5,q[1]*.5,q[2]*.5,...n);v(-1,pa,pa);v(1,pa,pa);v(1,pb,pb);v(-1,pa,pa);v(1,pb,pb);v(-1,pb,pb);for(const x of[-1,1]){const n=[x,0,0];v(x,[0,0,0],n);v(x,pa,n);v(x,pb,n)}}cyl={b:buf(gl.ARRAY_BUFFER,new Float32Array(cy)),n:cy.length/6}}
async function load(){
  if(state!=='idle')return state==='ok';state='load';api.why='gl';
  try{cv=document.createElement('canvas');const o={alpha:true,antialias:true,stencil:true,premultipliedAlpha:true,powerPreference:'low-power'};gl=cv.getContext('webgl',o);if(!gl||gl.getParameter(gl.MAX_VERTEX_UNIFORM_VECTORS)<80)throw Error('webgl');
    api.why='net';const r=await fetch('body.json');if(!r.ok)throw Error('http '+r.status);const j=await r.json();api.why='gl';data={lo:j.lo,sz:j.hi.map((v,i)=>v-j.lo[i]),n:j.tris*3,st:j.stride,v:b64(j.vb),i:b64(j.ib)};setup();centers();
    cv.addEventListener('webglcontextlost',e=>{e.preventDefault();state='lost'});cv.addEventListener('webglcontextrestored',()=>{setup();state='ok'});state='ok';api.ready=true}catch(e){state='no';api.error=String(e)}
  return state==='ok'}
const persp=(f,a,n,r)=>{const t=1/A.tan(f/2);return[t/a,0,0,0,0,t,0,0,0,0,(r+n)/(n-r),-1,0,0,2*r*n/(n-r),0]},mm=(a,b)=>{const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)o[j*4+i]+=a[k*4+i]*b[j*4+k];return o};
// снаряди й меблі
const M=(q,p,s)=>{const x=mul(qr(q,X),s[0]),y=mul(qr(q,Y),s[1]),z=mul(qr(q,Z),s[2]);return new Float32Array([...x,0,...y,0,...z,0,...p,1])},I=[0,0,0,1];
const from=(d)=>{d=nrm(d);const a=A.abs(d[1])<.9?Y:Z,z=nrm(crs(d,a));return q3(d,crs(z,d),z)};
const STEEL=[.62,.62,.66],DARK=[.25,.19,.24],PAD=[.97,.95,.96],GOLD=[.97,.80,.42],ROSE=[.93,.62,.70];
function props(key,m,s,u){
  const o=[],op=OPT[key]||{},Bx=(p,z,c,q=I,met=.1)=>o.push([cube,M(q,p,z),c,met]),Cy=(p,z,c,q=I,met=.35)=>o.push([cyl,M(q,p,z),c,met]),rod=(a,b,r,c)=>{const d=sub(b,a);Cy(mul(add(a,b),.5),[len(d),r,r],c,from(d))};
  const sole=(w,h)=>{const q=s.B[15].q,c=LP1.test(key)?[0,s.R.ap[1],s.R.ap[2]]:mul(add(s.L.ap,s.R.ap),.5);Bx(add(c,qr(q,[0,-.105,.05])),[w,.03,h],DARK,q)};
  const L=s.L.palm,R=s.R.palm,mid=mul(add(L,R),.5),bar=(p,w=1.9,pl=.44)=>{Cy(p,[w,.028,.028],STEEL,I,.6);for(const k of[-1,1]){Cy(add(p,[k*(w/2-.24),0,0]),[.05,pl,pl],GOLD);o.at(-1).side=k;Cy(add(p,[k*(w/2-.195),0,0]),[.035,pl*.72,pl*.72],ROSE);o.at(-1).side=k;Cy(add(p,[k*(w/2-.285),0,0]),[.03,.06,.06],STEEL,I,.6)}},db=(p,q)=>{Cy(p,[.13,.03,.03],STEEL,q,.6);for(const k of[-1,1])Cy(add(p,qr(q,[k*.085,0,0])),[.06,.12,.12],GOLD,q)};
  if(key!=='squat:2'&&!LP1.test(key)&&!key.startsWith('warm'))for(const d of m.x||[]){const n=d.match(/-?[\d.]+/g).map(Number);if(d.includes('h')){const x=n[0]-4,y=n[1],w=n[2]+8,hh=n[7]+8;if(op.flip)continue;const big=hh>20,W=big?.62:hh<9?.34:.30;Bx([key==='row:1'?.19:0,Why(y+hh/2)+(/^bench/.test(key)?.015:op.at==='h'?-.045:0),Zed(x+w/2)],[/calf|stepup/.test(key)?.55:/pull/.test(key)&&y<140?.5:/^hip/.test(key)?1.0:W,hh*K,w*K],/pull/.test(key)&&y<140?DARK:PAD)}else if(d.includes('L')){const a=[0,Why(n[1]),Zed(n[0])],b=[0,Why(n[3]),Zed(n[2])];if(A.abs(n[3]-n[1])>40&&/ohp|bench:3|rdl:2/.test(key)){const c=mul(add(a,b),.5),dd=sub(b,a);Bx(add(c,[0,0,-.02]),[.32,len(dd),.07],PAD,qa(X,A.atan2(dd[2],dd[1])))}else for(const k of[-1,1])rod(add(a,[k*.12+(key==='row:1'?.19:0),0,0]),add(b,[k*.12+(key==='row:1'?.19:0),0,0]),.035,DARK)}}
  if(/^bench:[01]|^ohp:0|^ohp:2/.test(key)===false&&op.seat)Bx([0,Why(156),Zed(104)-.05],[.42,.09,.40],PAD);
  if(key==='squat:0')bar(add(mid,[0,0,0]));if(/^(bench:0|rdl:0|ohp:1)$/.test(key))bar(mid,key==='rdl:0'?1.75:1.9);
  if(key==='hip:0'){const h=mul(add(s.L.hp,s.R.hp),.5),f=qr(s.B[0].q,Z);const p=add(add(h,mul(f,.155)),mul(qr(s.B[0].q,Y),.0));bar(p,1.75);Cy(p,[.42,.09,.09],ROSE)}
  if(key==='hip:2'){const h=mul(add(s.L.hp,s.R.hp),.5),f=qr(s.B[0].q,Z);Bx(add(h,mul(f,.108)),[.52,.13,.08],ROSE,s.B[0].q)}
  if(key==='squat:1')db(add(mid,[0,-.06,.0]),qa(Z,PI/2));
  for(const k of['L','R'])if(key==='calf:0'){if(k==='R')db(s.R.palm,qa(Y,PI/2));else{Cy([L[0],.8,L[2]],[1.6,.045,.045],DARK,qa(Z,PI/2));Bx([L[0],.015,L[2]],[.34,.03,.34],DARK)}}else if(/^(bench:1|ohp:0)$/.test(key))db(s[k].palm,I);else if(/^(bss:0|stepup:0|stepup:2)$/.test(key)||key==='rdl:1')db(s[k].palm,key==='rdl:1'?I:qa(Y,PI/2));
  if(key==='row:1')db(R,qa(Y,PI/2));if(key==='rot:1')db(L,qa(Y,PI/2));if(key==='wrist:0'){db(L,I);db(R,I)}
  if(key==='pull:0'){Cy(mid,[1.05,.03,.03],STEEL,I,.6);rod(mid,[0,2.35,Zed(116)],.012,DARK);Cy([0,2.35,Zed(116)],[.05,.14,.14],DARK)}
  if(/^pull:[12]|^crunch:[12]|^mob:4/.test(key)){Cy([0,mid[1],mid[2]],[1.25,.035,.035],STEEL,I,.6);for(const k of[-1,1])rod([k*.62,mid[1],mid[2]],[k*.62,0,mid[2]],.05,DARK);if(key==='pull:1'){const f=s.R.ap;rod([f[0]*.5,mid[1],mid[2]],[f[0],f[1]-.065,f[2]+.05],.022,ROSE);Cy([f[0],f[1]-.07,f[2]+.05],[.12,.03,.05],ROSE)}}
  if(key==='row:0'){Cy(mid,[.16,.03,.03],STEEL);rod(mid,[0,Why(112),Zed(236)],.012,DARK);sole(.5,.36)}
  if(key==='mob:0'){Cy([R[0],.8,R[2]],[1.6,.045,.045],DARK,qa(Z,PI/2));Bx([R[0],.015,R[2]],[.34,.03,.34],DARK)}
  if(key==='warm:A0')Bx([.27,1.05,Zed(175)+.03],[1.0,2.1,.05],PAD);if(key==='warm:B2')Bx([0,1.05,s.B[2].X[2]-.17],[1.3,2.1,.05],PAD);
  if(key==='warm:B0'){const q=s.B[2].q,c=s.B[2].X;rod(add(c,qr(q,[0,.56,-.135])),add(c,qr(q,[0,-.46,-.135])),.03,GOLD)}
  if(/^mob:[23]/.test(key))Bx([0,.004,.05],[1.25,.012,1.9],ROSE);
  if(key==='pallof:0'||key==='rot:0'){const H=key==='pallof:0'?mid:R,py=key==='pallof:0'?1.27:1.10,pz=.24;rod(H,[1.04,py,pz],.012,DARK);Bx([1.10,.95,pz],[.10,1.9,.14],DARK);Cy([1.04,py,pz],[.03,.10,.10],STEEL);Cy(H,[.12,.03,.03],STEEL,qa(Z,PI/2))}
  if(key==='abwheel:0'){Cy(mid,[.42,.03,.03],STEEL);Cy([0,mid[1],mid[2]],[.06,.19,.19],GOLD)}
  if(key==='calf:1'){const p=add(mul(add(s.L.sh,s.R.sh),.5),[0,.085,.0]);for(const k of[-1,1]){Bx(add(p,[k*.15,0,.02]),[.12,.06,.22],ROSE);rod(add(p,[k*.15,0,.1]),add(p,[k*.15,0,.55]),.04,DARK)}rod(add(p,[-.2,0,.55]),add(p,[.2,0,.55]),.04,DARK)}
  if(key==='bench:3')for(const k of[1,-1]){const h=k>0?L:R,t=[k*.40,Why(44),Zed(96)];rod(h,add(h,[k*.10,0,-.02]),.03,STEEL);rod(add(h,[k*.10,0,-.02]),t,.035,DARK);Cy(h,[.14,.035,.035],STEEL);rod(t,[k*.40,.02,Zed(80)],.05,DARK);if(k>0)Cy(t,[.80,.05,.05],DARK)}
  if(key==='rdl:2'){const c=mul(add(s.L.ap,s.R.ap),.5),kn=mul(add(s.L.kp,s.R.kp),.5),d=nrm(sub(c,kn)),rl=add(add(c,mul(d,-.05)),mul([0,-d[2],d[1]],.085));Cy(rl,[.40,.10,.10],ROSE);rod([.24,kn[1],kn[2]],[.24,rl[1],rl[2]],.035,DARK);rod([.24,rl[1],rl[2]],rl,.03,DARK);rod([.24,kn[1],kn[2]],[.24,.02,kn[2]-.05],.05,DARK);Bx(add(kn,[0,.085,-.10]),[.40,.07,.13],ROSE);rod([.24,kn[1]+.085,kn[2]-.10],[.24,kn[1],kn[2]],.03,DARK)}
  if(key==='ohp:2')for(const k of[1,-1]){const h=k>0?L:R;rod(h,[k*.36,Why(60),Zed(70)],.035,DARK);Cy(h,[.14,.035,.035],STEEL);rod([k*.36,Why(60),Zed(70)],[k*.36,.02,Zed(70)],.05,DARK);if(k>0)Cy([0,Why(60),Zed(70)],[.72,.05,.05],DARK)}
  if(key==='squat:2'||LP1.test(key)){const q=qa(X,-.75);Bx([0,Why(154)-.04,Zed(84)],[.42,.09,.42],PAD,qa(X,-.12));const a=[0,Why(150),Zed(76)],b=[0,Why(104),Zed(36)];Bx(add(mul(add(a,b),.5),[0,-.06,-.06]),[.42,len(sub(a,b))+.1,.09],PAD,qa(X,A.atan2(b[2]-a[2],b[1]-a[1])));sole(.62,.50);for(const h of[L,R])Cy(h,[.03,.03,.03],STEEL),rod(add(h,[0,.07,.03]),add(h,[0,-.14,-.06]),.03,STEEL);}
  return o}
const side=(op,y,s)=>op.side?s[op.side]:A.sin(y+PI/2)>=-.2?s.R:s.L;
const fits={};
function frame(key,m,u,o){ // o:{w,h,dpr,yaw,mus:{idx:1|2},bad,pulse,small}
  if(state!=='ok')return null;const W=A.round(o.w*o.dpr),H=A.round(o.h*o.dpr);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
  const op=OPT[key]||{},s=solve(key,m,u,o.bad);
  // кадрування за крайніми точками руху
  const fk=key+(o.bad?'b':'');let ft=fits[fk];if(!ft){let a=[1e9,1e9,1e9],b=[-1e9,-1e9,-1e9];for(const t of op.loop?[0,.25,.5,.75]:[0,.5,1]){const q=solve(key,m,t,o.bad);for(const v of[q.head,add(q.head,[0,.13,0]),q.pel,...['L','R'].flatMap(k=>[q[k].kp,q[k].ap,q[k].el,q[k].wr,add(q[k].ap,[0,-.07,.12]),q[k].palm,...(/^(bench:[01]|ohp:[01]|squat:0)$/.test(key)?[add(q[k].palm,[0,.17,.1]),add(q[k].palm,[0,.1,-.1])]:[])])])for(let i=0;i<3;i++){a[i]=A.min(a[i],v[i]);b[i]=A.max(b[i],v[i])}}if(!/^(pull:[12]|crunch:[12]|mob:4)/.test(key))a[1]=A.min(a[1],0);ft=fits[fk]={c:mul(add(a,b),.5),v:A.max((b[1]-a[1])*.5*1.07+.03,.34),x:b[0]-a[0],z:b[2]-a[2]};if(op.zoom){const w=s.R.wr;ft.c=[w[0]*.7,w[1]+.02,w[2]-(op.zr?.22:.08)];ft.r=op.zr||.36;ft.v=0}}
  if(o.focus==='m'){const Fd=[A.cos(o.yaw),0,-A.sin(o.yaw)],L=(o.main||[]).map(g=>mpos(s,g).sort((a,b)=>dot(a.n,Fd)-dot(b.n,Fd))[0]).filter(q=>q&&dot(q.n,Fd)<.35);const Q=L.length?L:(o.main||[]).slice(0,1).map(g=>mpos(s,g)[0]).filter(Boolean);if(Q.length){let c=[0,0,0];Q.forEach(q=>c=add(c,mul(q.p,1/Q.length)));ft={c,r:A.min(.5,A.max(...Q.map(q=>len(sub(q.p,c))+q.r*.85))+.09)}}}
  else if(o.focus){const N=side(op,o.yaw,s);ft=o.focus==='a'?{c:add(N.palm,mul(sub(N.el,N.palm),.22)),r:.19}:{c:add(N.ap,[0,.0,.05]),r:.24}}
  const fov=.42,asp=W/H,yaw=o.yaw,fr=ft.v?A.max(ft.v,A.max(.5*(A.abs(A.sin(yaw))*ft.x+A.abs(A.cos(yaw))*ft.z)*1.1+.07,.36)/asp):ft.r/A.min(1,asp),dist=fr/A.tan(fov/2),pt=op.pitch??.10,F=[A.cos(yaw)*A.cos(pt),-A.sin(pt),-A.sin(yaw)*A.cos(pt)],eye=sub(ft.c,mul(F,dist)),Rr=nrm(crs(F,Y)),Up=crs(Rr,F),Vw=[Rr[0],Up[0],-F[0],0,Rr[1],Up[1],-F[1],0,Rr[2],Up[2],-F[2],0,-dot(Rr,eye),-dot(Up,eye),dot(F,eye),1],VP=mm(persp(fov,asp,dist*.3,dist*3),Vw);
  const Q=new Float32Array(80),D=new Float32Array(80);s.B.forEach((b,i)=>{const q=b.q,t=sub(b.X,qr(q,b.P)),d=qm([t[0]/2,t[1]/2,t[2]/2,0],q);Q.set(q,i*4);D.set(d,i*4)});const Hl=new Float32Array(21);for(const k in o.mus)Hl[k]=o.mus[k];
  gl.viewport(0,0,W,H);gl.clearColor(0,0,0,0);gl.clearStencil(0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT|gl.STENCIL_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);
  const P=props(key,m,s,u);
  const body=f=>{const{p,u:U,a}=P1;gl.useProgram(p);gl.uniform4fv(U.Q,Q);gl.uniform4fv(U.D,D);gl.uniformMatrix4fv(U.VP,false,VP);gl.uniform3fv(U.lo,data.lo);gl.uniform3fv(U.sz,data.sz);gl.uniform3fv(U.eye,eye);gl.uniform1fv(U.H,Hl);gl.uniform1f(U.flat_,f);gl.uniform1f(U.pulse,o.pulse||0);gl.uniform1f(U.dim,Object.keys(o.mus||{}).length?.86:0);gl.uniform3fv(U.R,Rr);gl.uniform3fv(U.U,Up);
    gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);const S=data.st,at=(n,c,t,nn,off)=>{if(a[n]==null)return;gl.enableVertexAttribArray(a[n]);gl.vertexAttribPointer(a[n],c,t,nn,S,off)};
    at('p',3,gl.UNSIGNED_SHORT,true,0);at('gt',2,gl.UNSIGNED_BYTE,false,6);at('n',4,gl.BYTE,true,8);at('b',4,gl.UNSIGNED_BYTE,false,12);at('w',4,gl.UNSIGNED_BYTE,true,16);at('u',2,gl.SHORT,true,20);
    gl.drawElements(gl.TRIANGLES,data.n,gl.UNSIGNED_SHORT,0);for(const k in a)gl.disableVertexAttribArray(a[k])};
  const near=-A.sign(F[0]),ghost=g=>g.side&&g.side===near&&A.abs(F[0])>.35;const gear=(f,gh)=>{const{p,u:U,a}=P2;gl.useProgram(p);gl.uniformMatrix4fv(U.VP,false,VP);gl.uniform3fv(U.eye,eye);gl.uniform1f(U.flat_,f);gl.uniform1f(U.al,gh?.30:1);gl.uniform3fv(U.R,Rr);gl.uniform3fv(U.U,Up);for(const it of P){if(!f&&!!gh!==!!ghost(it))continue;const[g,mt,c,me]=it;gl.bindBuffer(gl.ARRAY_BUFFER,g.b);gl.enableVertexAttribArray(a.p);gl.vertexAttribPointer(a.p,3,gl.FLOAT,false,24,0);gl.enableVertexAttribArray(a.n);gl.vertexAttribPointer(a.n,3,gl.FLOAT,false,24,12);gl.uniformMatrix4fv(U.M,false,mt);gl.uniform3fv(U.col,c);gl.uniform1f(U.met,me);gl.drawArrays(gl.TRIANGLES,0,g.n)}gl.disableVertexAttribArray(a.p);gl.disableVertexAttribArray(a.n)};
  gl.disable(gl.BLEND);gear(0);body(0);if(!o.focus&&P.some(ghost)){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.colorMask(false,false,false,false);gear(0,1);gl.colorMask(true,true,true,true);gl.depthFunc(gl.LEQUAL);gear(0,1);gl.depthFunc(gl.LESS);gl.disable(gl.BLEND)}
  if(!op.zoom){gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.enable(gl.STENCIL_TEST);gl.stencilFunc(gl.EQUAL,0,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.INCR);gl.depthMask(false);gear(1);body(1);gl.depthMask(true);gl.disable(gl.STENCIL_TEST)}
  const pr=v=>{const x=VP[0]*v[0]+VP[4]*v[1]+VP[8]*v[2]+VP[12],y=VP[1]*v[0]+VP[5]*v[1]+VP[9]*v[2]+VP[13],w=VP[3]*v[0]+VP[7]*v[1]+VP[11]*v[2]+VP[15];return[(x/w+1)/2,(1-y/w)/2]};
  const N=side(op,yaw,s),g=s,ms={};for(const k in o.mus){const q=mpos(s,k).map(q=>({...q,d:dot(q.n,F)})).sort((a,b)=>a.d-b.d)[0];if(q)ms[k]=[...pr(q.p),q.d<(o.mus[k]===1?.45:.2)]}return{ms,h:[pr(N.hp),pr(add(N.hp,mul(g.bk,.2)))],b:[pr(g.back),pr(add(g.back,mul(g.bk,.2)))],s:[pr(N.sh),pr(add(N.sh,add(mul(g.bk,.15),mul(g.up,.12))))],kn:[pr(N.kp),pr(add(N.kp,mul(nrm(sub(N.kp,mul(add(N.hp,N.ap),.5))),.2)))],f:[pr(add(N.ap,[0,-.04,.03])),pr(add(N.ap,[0,-.04,-.25]))],el:[pr(N.el),pr(add(N.el,mul(nrm(sub(N.el,mul(add(N.sh,N.wr),.5))),.2)))],a:[pr(N.palm),pr(add(N.palm,[0,.12,.16]))],t:[pr(g.chest),pr(add(g.chest,[0,.1,.2]))]}}
const api=window.Body3D={load,retry(){if(state==='no')state='idle'},frame,face,ready:false,yaw:k=>(OPT[k]||{}).yaw??.42,get canvas(){return cv},get state(){return state},solve};
})();
