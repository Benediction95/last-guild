/* 프롬 길드 — 블렌더 모델 + 동작 묶음 (병사 5직업 · 총 29종 · 하메팀) */
(function(){
const MD={ok:false,d:null,geo:new Map(),pal:[]};window.MDL=MD;
const b64=(s,T)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new T(u.buffer);};
function geoOf(pt,slots,key){if(key&&MD.geo.has(key))return MD.geo.get(key);
  const V=b64(pt.v,Int16Array),F=b64(pt.f,Uint16Array),C=b64(pt.c,Uint8Array),K=b64(pt.k,Uint8Array);let n=0;for(let i=0;i<C.length;i++)if(slots.includes(K[i]))n++;
  if(!n)return null;const pos=new Float32Array(n*9),col=new Float32Array(n*9);let o=0;
  for(let i=0;i<C.length;i++){if(!slots.includes(K[i]))continue;const c=MD.pal[C[i]];for(let j=0;j<3;j++){const v=F[i*3+j]*3;pos[o]=V[v]/1000;pos[o+1]=V[v+1]/1000;pos[o+2]=V[v+2]/1000;col[o]=c[0];col[o+1]=c[1];col[o+2]=c[2];o+=3;}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));g.computeVertexNormals();g.computeBoundingSphere();if(key)MD.geo.set(key,g);return g;}
MD.load=()=>fetch('mdl/models.json').then(r=>r.json()).then(d=>{MD.d=d;MD.pal=d.pal.map(h=>[parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255]);MD.ok=true;if(MD.onload)MD.onload();}).catch(e=>console.warn('모델 불러오기 실패',e));
const MAT={};const solMat=()=>MAT.sol||(MAT.sol=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85,metalness:.05}));
const sh=m=>{m.castShadow=true;m.receiveShadow=true;return m;};
const ORDER=['body','head','armL','foreL','armR','foreR','legL','shinL','legR','shinR'];
/* ---------- 병사 ---------- */
const CLSUNI={civ:'#6a6460',guitar:'#5a6440',bass:'#3e4434',drum:'#222428',keys:'#7a745a',vocal:'#8c5c2e'};
MD.HATS=['cls','bandana','beanie','cap','none'];MD.BEARDS=['none','short','full'];MD.MASKS=['none','black','sun','skull'];
MD.soldier=function(cls,look){look=look||{};if(!MD.d.sol[cls])cls='guitar';const S=MD.d.sol[cls],AC=MD.d.acc,g=new THREE.Group(),N={};
  const M=c=>new THREE.MeshStandardMaterial({vertexColors:true,roughness:.8,color:new THREE.Color(c)});
  const out=look.outfit&&look.outfit!=='cls'?look.outfit:CLSUNI[cls];
  const mats={0:solMat(),1:M(look.skin||'#c6a083'),2:M(out),4:M(look.hair||'#18120e'),5:M(look.band||'#a8322a')};mats[1].roughness=.7;
  const put=(node,pt,key)=>{for(const sl of [0,1,2,3,4,5]){const ge=geoOf(pt,[sl],key+'/'+sl);if(ge)node.add(sh(new THREE.Mesh(ge,mats[sl]||mats[0])));}};
  const hat=look.hat||'cls';
  for(const nm of ORDER.concat(['hat','hair'])){const pt=S[nm];if(!pt)continue;if(nm==='hat'&&hat!=='cls')continue;const node=new THREE.Group(),par=pt.par?N[pt.par]:g,pp=pt.par?S[pt.par].pv:[0,0,0];node.position.set(pt.pv[0]-pp[0],pt.pv[1]-pp[1],pt.pv[2]-pp[2]);par.add(node);N[nm]=node;put(node,pt,'s/'+cls+'/'+nm);}
  const acc=[];if(hat!=='cls'&&hat!=='none')acc.push(hat);if(look.beard&&look.beard!=='none')acc.push('beard_'+look.beard);if(look.mask&&look.mask!=='none')acc.push('mask_'+look.mask);if(cls!=='civ')acc.push('armband');
  for(const a of acc){const pt=AC&&AC[a];if(!pt)continue;const par=N[pt.par],pp=S[pt.par].pv,node=new THREE.Group();node.position.set(pt.pv[0]-pp[0],pt.pv[1]-pp[1],pt.pv[2]-pp[2]);par.add(node);put(node,pt,'a/'+a);}
  N.legL.knee=N.shinL;N.legR.knee=N.shinR;N.armL.elbow=N.foreL;N.armR.elbow=N.foreR;
  return {g,body:N.body,head:N.head,torso:N.body,legL:N.legL,legR:N.legR,armL:N.armL,armR:N.armR,cols:{skin:mats[1]},gear:[],mdl:cls,A:null};};
/* ---------- 탈것 (험비) ---------- */
MD.veh=function(names){const g=new THREE.Group(),N={},V=MD.d.veh,mat=MAT.veh||(MAT.veh=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.75,metalness:.15}));
  for(const nm of names){const pt=V[nm];if(!pt)continue;const node=new THREE.Group(),par=pt.par&&N[pt.par]?N[pt.par]:g,pp=pt.par&&V[pt.par]?V[pt.par].pv:[0,0,0];node.position.set(pt.pv[0]-pp[0],pt.pv[1]-pp[1],pt.pv[2]-pp[2]);par.add(node);N[nm]=node;node.add(sh(new THREE.Mesh(geoOf(pt,[0,1,2,3,4,5],'v/'+nm),mat)));}
  g.userData.N=N;return g;};
MD.boss=function(prefix){const g=new THREE.Group(),N={},V=MD.d.boss||{},mat=MAT.boss||(MAT.boss=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.7,metalness:.12})),gm=MAT.bossG||(MAT.bossG=new THREE.MeshBasicMaterial({vertexColors:true}));
  for(const nm of Object.keys(V)){if(!nm.startsWith(prefix))continue;const pt=V[nm],node=new THREE.Group(),par=pt.par&&N[pt.par]?N[pt.par]:g,pp=pt.par&&V[pt.par]?V[pt.par].pv:[0,0,0];node.position.set(pt.pv[0]-pp[0],pt.pv[1]-pp[1],pt.pv[2]-pp[2]);par.add(node);N[nm.slice(prefix.length)]=node;
    const g1=geoOf(pt,[0,1,2,3,4],'b/'+nm);if(g1)node.add(sh(new THREE.Mesh(g1,mat)));const g2=geoOf(pt,[5],'bg/'+nm);if(g2)node.add(new THREE.Mesh(g2,gm));}
  g.userData.N=N;return g;};
/* ---------- 무기 ---------- */
MD.gunKey=function(w){if(!w)return null;const c=w.cat,t=w.ty||'',n=w.n||'';
  if(c==='knife'){const M={n6:'karambit',n8:'kukri',n9:'machete',n10:'hatchet',n11:'fireaxe',n12:'shovel',n13:'crowbar',n14:'bat',n15:'nailbat',n16:'baton',n17:'katana',n18:'chainsaw',n19:'knuckle'};return M[w.id]||'knife';}
  if(c==='pistol')return /대구경/.test(t)?'pistolbig':/무음/.test(t)?'pistol':'pistolsup';
  if(c==='smg'){if(/단축/.test(t))return 'carbine';if(w.sup||/SD|K7/.test(n))return 'smgsup';if(/톰슨|MP40|PPSh|스텐/.test(n))return 'smgold';return 'smg';}
  if(c==='mg'){if(/미니건|개틀링/.test(n+t))return 'minigun';if(/중기관총/.test(t))return 'hmg';if(/다목적/.test(t))return 'gpmg';return 'lmg';}
  if(c==='sniper'){if(/대물/.test(t))return 'amr';if(/지정사수|반자동/.test(t))return 'dmr';if(/볼트액션 소총/.test(t))return 'oldrifle';return 'bolt';}
  return 'smg';};
const FAM={bolt:'rifle',amr:'rifle',dmr:'rifle',oldrifle:'rifle',smg:'rifle',smgsup:'rifle',smgold:'rifle',carbine:'rifle',lmg:'mg',gpmg:'mg',hmg:'heavy',minigun:'heavy',pistol:'pistol',pistolsup:'pistol',pistolbig:'pistol',
  knife:'stab',karambit:'stab',knuckle:'punch',kukri:'slash',machete:'slash',hatchet:'slash',crowbar:'slash',baton:'slash',katana:'heavym',fireaxe:'heavym',shovel:'heavym',bat:'heavym',nailbat:'heavym',chainsaw:'saw'};
MD.fam=k=>FAM[k]||'rifle';
const L2H={katana:[0,0,-.12],fireaxe:[0,0,-.1],shovel:[0,0,-.12],bat:[0,0,-.08],nailbat:[0,0,-.08]};
MD.gun=function(w){const g=new THREE.Group(),k=typeof w==='string'?w:MD.gunKey(w);if(!k||!MD.ok)return g;const pt=MD.d.gun[k];if(!pt)return g;
  g.add(sh(new THREE.Mesh(geoOf(pt,[0,1,2,3],'g/'+k),MAT.gun||(MAT.gun=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.5,metalness:.35})))));
  const G=Object.assign({},MD.d.grip[k]);if(L2H[k])G.L=L2H[k];g.userData={key:k,fam:MD.fam(k),G};return g;};
/* ---------- 계산 도구 ---------- */
const V3=THREE.Vector3,clamp=(v,a,b)=>v<a?a:v>b?b:v,ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);},lerp=(a,b,t)=>a+(b-a)*t,TAU=Math.PI*2;
const bump=(p,a,b,c,d)=>ss(a,b,p)*(1-ss(c,d,p));
const L1=.3,L2=.305,_u=new V3(),_v=new V3(),_w=new V3(),_U=new V3(),_P=new V3(),_W=new V3(),_m1=new THREE.Matrix4(),_m2=new THREE.Matrix4(),_q=new THREE.Quaternion(),_e=new THREE.Euler(),_t=new V3(),_D=new V3();
function ik(arm,T,pole){_D.copy(T).sub(arm.position);const d=clamp(_D.length(),.1,L1+L2-.004);const cg=clamp((L1*L1+L2*L2-d*d)/(2*L1*L2),-1,1),bend=Math.PI-Math.acos(cg);
  arm.elbow.rotation.set(-bend,0,0);_u.set(0,-L1-L2*Math.cos(bend),L2*Math.sin(bend)).normalize();_v.set(0,-L1,0);_v.addScaledVector(_u,-_v.dot(_u)).normalize();_w.crossVectors(_u,_v);
  _U.copy(_D).normalize();_P.copy(pole);_P.addScaledVector(_U,-_P.dot(_U));if(_P.lengthSq()<1e-6)_P.set(0,-1,0).addScaledVector(_U,-_U.y);_P.normalize();_W.crossVectors(_U,_P);
  _m1.makeBasis(_u,_v,_w);_m2.makeBasis(_U,_P,_W);_m2.multiply(_m1.transpose());arm.quaternion.setFromRotationMatrix(_m2);}
const POLE_R=new V3(.75,-1,-.35).normalize(),POLE_L=new V3(-.35,-1,-.1).normalize(),POLE_L2=new V3(-.9,-.6,-.2).normalize();
/* ---------- 동작: 걷기·뛰기·앉기 (몸·다리) ---------- */
// 각 동작은 위상(0~1)을 받아 자세를 돌려준다. 다리: 양수=뒤로, 무릎: 양수=굽힘
function gait(o,ph,A,k0,K,bob,lean,side){const t=ph*TAU,sL=Math.sin(t),cL=Math.cos(t);
  o.lx+=A*sL;o.rx-=A*sL;o.lk+=k0+K*Math.pow(Math.max(0,-cL),1.2)+.12*Math.max(0,sL);o.rk+=k0+K*Math.pow(Math.max(0,cL),1.2)+.12*Math.max(0,-sL);
  o.by+=bob*Math.cos(2*t)-bob*.4;o.bx+=lean;o.bz+=.035*sL*(A>.6?.6:1);o.bry+=.07*sL*(A>.6?1.4:1);o.hx-=lean*.6;}
const CLIP={
  idle:(o,ph,T)=>{o.by+=.004*Math.sin(T*1.9);o.bx+=.03+.01*Math.sin(T*1.9);o.lx-=.04;o.rx+=.05;o.lz-=.04;o.rz+=.05;o.lk+=.07;o.rk+=.09;o.hy+=.12*Math.sin(T*.37);},
  walk:(o,ph)=>gait(o,ph,.44,.06,.8,.022,.06),
  run:(o,ph)=>{gait(o,ph,.86,.14,1.55,.045,.22);o.by+=.03;},
  cidle:(o,ph,T)=>{o.by-=.36;o.bx+=.3;o.lx-=.95;o.rx-=.5;o.lk+=1.75;o.rk+=1.47;o.rz+=.1;o.lz-=.12;o.by+=.003*Math.sin(T*1.9);o.hx-=.22;},
  cwalk:(o,ph)=>{const t=ph*TAU,s=Math.sin(t),c=Math.cos(t);o.by+=-.38+.02*Math.cos(2*t);o.bx+=.8;o.lx+=-1.7+.4*s;o.rx+=-1.7-.4*s;o.lk+=1.32-.38*s+.55*Math.max(0,-c);o.rk+=1.32+.38*s+.55*Math.max(0,c);o.lz-=.08;o.rz+=.08;o.bry+=.06*s;o.hx-=.55;},
};
function zeroPose(o){o.by=o.bx=o.bz=o.bry=o.hx=o.hy=o.lx=o.rx=o.lz=o.rz=o.lk=o.rk=o.alx=o.arx=o.alz=o.arz=o.ale=o.are=0;return o;}
function addPose(o,f,w,ph,T){if(w<.001)return;const t=zeroPose({});f(t,ph,T);for(const k in t)o[k]+=t[k]*w;}
/* ---------- 무기 쥐는 자세 [총 위치, 총 회전(숙임·좌우·기울임)] ---------- */
const HOLD={
  rifle:{rdy:[[.1,1.26,.32],[.4,-.34,.14]],aim:[[.13,1.53,.45],[0,0,0]],run:[[.04,1.33,.25],[.42,-.98,.42]],low:[[.08,.98,.14],[1.25,-.3,.35]]},
  mg:{rdy:[[.16,1.13,.26],[.1,-.1,0]],aim:[[.14,1.5,.47],[0,0,0]],run:[[.06,1.24,.22],[.32,-.85,.3]],low:[[.12,.95,.12],[.9,-.2,.2]]},
  heavy:{rdy:[[.13,1.07,.2],[.12,0,0]],aim:[[.13,1.12,.25],[-.02,0,0]],run:[[.1,1.12,.18],[.28,-.45,.12]],low:[[.13,.95,.12],[.6,0,0]]},
  pistol:{rdy:[[.03,1.2,.34],[.8,0,0]],aim:[[.03,1.57,.55],[0,0,0]],run:[[.16,1.2,.22],[1.15,-.15,0]],low:[[.18,1.02,.12],[1.4,0,0]]},
  stab:{rdy:[[.2,1.22,.3],[-.15,-.1,0]],aim:[[.16,1.36,.4],[-.05,-.1,0]],run:[[.24,1.16,.14],[.4,0,0]],low:[[.25,1.0,.05],[1,0,0]]},
  punch:{rdy:[[.16,1.36,.3],[-.2,0,0]],aim:[[.14,1.45,.36],[0,0,0]],run:[[.2,1.3,.2],[0,0,0]],low:[[.22,1.05,.05],[.8,0,0]]},
  slash:{rdy:[[.22,1.24,.24],[-.95,0,.1]],aim:[[.2,1.38,.3],[-1.2,0,.1]],run:[[.25,1.15,.1],[.1,0,0]],low:[[.25,1.0,.05],[1,0,0]]},
  heavym:{rdy:[[.1,1.2,.3],[-1.05,-.35,0]],aim:[[.1,1.3,.32],[-1.2,-.3,0]],run:[[.05,1.32,.24],[-.6,-1.0,.2]],low:[[.1,1.0,.15],[.8,-.3,0]]},
  saw:{rdy:[[.1,1.08,.3],[.12,0,0]],aim:[[.1,1.12,.34],[.05,0,0]],run:[[.1,1.1,.26],[.3,-.3,0]],low:[[.1,.95,.15],[.6,0,0]]}};
const KICK={rifle:1,mg:.7,heavy:.35,pistol:.8,stab:0,punch:0,slash:0,heavym:0,saw:0};
/* 재장전 왼손 경로: [진행도, 'g'(총 기준) 또는 'b'(몸 기준), x,y,z] */
const RLP={rifle:[[0,'L'],[.15,'g',0,-.1,.14],[.3,'b',-.12,1.08,.17],[.45,'b',-.12,1.08,.17],[.6,'g',0,-.12,.14],[.7,'g',0,-.08,.14],[.82,'g',-.05,.1,.04],[.92,'L'],[1,'L']],
  bolt:[[0,'L'],[.12,'g',-.03,.1,.05],[.25,'b',-.12,1.1,.17],[.36,'g',-.02,.1,.04],[.48,'b',-.12,1.1,.17],[.6,'g',-.02,.1,.04],[.72,'b',-.12,1.1,.17],[.84,'g',-.02,.1,.04],[.94,'L'],[1,'L']],
  mg:[[0,'L'],[.12,'g',-.02,.16,.1],[.25,'g',-.02,.2,.1],[.36,'g',-.1,-.02,.16],[.5,'b',-.14,1.0,.12],[.62,'b',-.14,1.0,.12],[.74,'g',-.1,-.02,.16],[.84,'g',-.02,.2,.1],[.92,'L'],[1,'L']],
  heavy:[[0,'L'],[.15,'g',.12,.08,.06],[.35,'b',-.05,1.02,-.22],[.55,'b',-.05,1.02,-.22],[.75,'g',.12,.08,.06],[.9,'L'],[1,'L']],
  pistol:[[0,'L'],[.15,'g',0,-.13,-.03],[.32,'b',-.14,1.08,.15],[.5,'b',-.14,1.08,.15],[.68,'g',0,-.13,-.03],[.78,'g',0,-.06,-.03],[.86,'g',-.02,.08,.02],[.95,'L'],[1,'L']]};
const RLG={rifle:[[.06,1.32,.34],[.35,-.3,.6]],mg:[[.12,1.15,.3],[.15,-.2,.4]],heavy:[[.13,1.05,.2],[.2,.2,.2]],pistol:[[.04,1.35,.38],[.4,0,.5]]};
const _gp=new V3(),_gm=new THREE.Matrix4(),_gl=new V3(),_tR=new V3(),_tL=new V3(),_tB=new V3();
function mix(a,b,t,out){out[0][0]=lerp(a[0][0],b[0][0],t);out[0][1]=lerp(a[0][1],b[0][1],t);out[0][2]=lerp(a[0][2],b[0][2],t);out[1][0]=lerp(a[1][0],b[1][0],t);out[1][1]=lerp(a[1][1],b[1][1],t);out[1][2]=lerp(a[1][2],b[1][2],t);return out;}
const cp=a=>[[a[0][0],a[0][1],a[0][2]],[a[1][0],a[1][1],a[1][2]]];
function rlTarget(path,p,gun,out){let i=0;while(i<path.length-2&&path[i+1][0]<=p)i++;const a=path[i],b=path[i+1],t=ss(0,1,(p-a[0])/Math.max(.001,b[0]-a[0]));
  const pt=(k,o)=>{if(k[1]==='L')return o.copy(gun.L);if(k[1]==='g')return o.set(k[2],k[3],k[4]).applyMatrix4(_gm);return o.set(k[2],k[3],k[4]);};
  pt(a,_tB);pt(b,out);return out.lerp(_tB,1-t);}
/* ---------- 병사 동작 ---------- */
// s: {mv,run,cr,aim,dirF,dirS,inside,gun(Group|null),rl(0~1|-1),fireT,swing(0~1|-1),swap(0~1|-1),dead,T}
MD.animSoldier=function(h,s,dt){const A=h.A||(h.A={ph:0,w:{idle:1,walk:0,run:0,cidle:0,cwalk:0},aim:0,hold:null,deadT:0}),o=zeroPose({});
  if(s.dead){A.deadT+=dt;const k=ss(0,.25,A.deadT),k2=ss(.15,.6,A.deadT);// 무릎 꺾이고 앞으로 엎어짐
    h.body.position.set(0,-.3*k*(1-k2)+.14*k2,0);h.body.rotation.set(.35*k+(1.5-.35)*k2,0,.12*k2);h.head.rotation.set(-.5*k2,.6*k2,0);
    h.legL.rotation.set(-.8*k*(1-k2)+.05*k2,0,-.08*k2);h.legR.rotation.set(-.5*k*(1-k2)-.1*k2,0,.12*k2);h.legL.knee.rotation.set(1.4*k*(1-k2)+.15*k2,0,0);h.legR.knee.rotation.set(1.1*k*(1-k2)+.4*k2,0,0);
    h.armL.rotation.set(-1.2*k-1.5*k2,0,-.5*k2);h.armR.rotation.set(-.6*k-1.2*k2,0,.7*k2);h.armL.elbow.rotation.set(-.4,0,0);h.armR.elbow.rotation.set(-.9,0,0);return;}
  A.deadT=0;
  const sp=s.mv>.05;A.ph=(A.ph+dt*(sp?(s.run?1.75:s.cr?.95:1.2):0)*(s.dirF<-.3?-1:1)+1)%1;
  const tw={idle:!sp&&!s.cr?1:0,walk:sp&&!s.run&&!s.cr?1:0,run:sp&&s.run?1:0,cidle:!sp&&s.cr?1:0,cwalk:sp&&s.cr?1:0};let tot=0;
  for(const k in A.w){A.w[k]+=(tw[k]-A.w[k])*Math.min(1,dt*10);tot+=A.w[k];}
  for(const k in A.w)addPose(o,CLIP[k],A.w[k]/tot,A.ph,s.T);
  // 옆걸음: 다리를 옆으로 벌림
  // 옆걸음: 앞뒤 다리 흔들림을 옆으로 벌렸다 모으는 걸음으로 바꾸고, 엉덩이 흔들림은 없앰
  {const w=sp?clamp((Math.abs(s.dirS||0)-.2)/.6,0,1):0;A.sw=(A.sw||0)+(w-(A.sw||0))*Math.min(1,dt*8);const W=A.sw;
   if(W>.01){const sx=Math.sign(s.dirS||1);o.lz+=-o.lx*.5*sx*W;o.rz+=-o.rx*.5*sx*W;o.lx*=1-.8*W;o.rx*=1-.8*W;o.bz*=1-.9*W;o.bry*=1-.9*W;o.bx*=1-.5*W;}}
  const gun=s.gun,G=gun&&gun.userData.G,fam=gun&&gun.userData.fam;
  A.aim+=((s.aim&&gun?1:0)-A.aim)*Math.min(1,dt*12);
  if(gun&&G){const H=HOLD[fam],run=A.w.run;let P=A.hold||(A.hold=cp(H.rdy));const tg=cp(H.rdy);mix(tg,H.run,run*(1-A.aim),tg);mix(tg,H.aim,A.aim,tg);
    if(s.rl>=0&&RLG[fam==='rifle'?'rifle':fam])mix(tg,RLG[fam==='rifle'?'rifle':fam],bump(s.rl,0,.12,.86,1),tg);
    if(s.swap>=0)mix(tg,H.low,1-ss(.15,1,s.swap),tg);
    mix(P,tg,Math.min(1,dt*14),P);const gp=cp(P);
    // 사격 반동
    const kk=KICK[fam]||0;if(kk&&s.fireT<.5){const e=Math.exp(-s.fireT*20);gp[0][2]-=.07*kk*e;gp[1][0]-=.22*kk*e;gp[0][1]+=.015*kk*e;o.bx-=.03*kk*e;if(fam==='heavy'||fam==='mg'){gp[0][0]+=(Math.random()-.5)*.008*e;gp[0][1]+=(Math.random()-.5)*.008*e;}}
    // 근접 휘두르기
    if(s.swing>=0){const t=s.swing,sw=gp;
      if(fam==='stab'||fam==='punch'){const k=bump(t,.05,.22,.42,.85);sw[0][0]+=-.06*k;sw[0][1]+=.16*k;sw[0][2]+=.42*k;sw[1][0]+=-.05*k;o.bry-=.3*k;o.bx+=.08*k;}
      else if(fam==='saw'){const k=bump(t,.0,.15,.6,1);sw[0][2]+=.25*k;sw[0][1]+=.06*k+(Math.random()-.5)*.02*k;}
      else{const up=bump(t,0,.22,.25,.32),dn=bump(t,.24,.38,.55,1);const two=fam==='heavym';
        sw[0][0]+=(two?.15:.1)*up+(two?-.15:-.4)*dn;sw[0][1]+=(two?.55:.5)*up+(two?-.25:-.15)*dn;sw[0][2]+=-.3*up+(two?.35:.2)*dn;
        sw[1][0]+=-1.6*up+(two?2.0:1.9)*dn;sw[1][1]+=(two?.2:.4)*up+(two?-.1:1.0)*dn;sw[1][2]+=(two?0:.4)*dn;o.bry+=.35*up-.5*dn;o.bx+=.12*dn;}}
    gun.position.set(gp[0][0],gp[0][1],gp[0][2]);_e.set(gp[1][0],gp[1][1],gp[1][2],'YXZ');gun.quaternion.setFromEuler(_e);gun.updateMatrix();_gm.copy(gun.matrix);
    if(!G.Lv)G.Lv=G.L?new V3(G.L[0],G.L[1],G.L[2]):null;
    // 오른손: 손잡이 (볼트액션은 쏜 뒤 노리쇠 당김)
    _tR.set(0,0,0).applyMatrix4(_gm);
    if(G.bolt&&s.fireT>.1&&s.fireT<.8&&s.rl<0){const k=Math.sin(Math.PI*clamp((s.fireT-.1)/.7,0,1));_tL.set(G.bolt[0],G.bolt[1],G.bolt[2]).applyMatrix4(_gm);_tL.z-=.08*bump(s.fireT,.25,.35,.5,.6);_tR.lerp(_tL,k);}
    ik(h.armR,_tR,POLE_R);
    // 왼손
    let lt=null;if(G.Lv){const gl={L:_gl.copy(G.Lv).applyMatrix4(_gm)};lt=gl.L;
      if(s.rl>=0){const path=RLP[G.bolt?'bolt':fam==='rifle'?'rifle':fam];if(path)lt=rlTarget(path,s.rl,gl,_tL);}}
    else if(fam==='pistol'){lt=_gl.set(G.L?G.L[0]:-.03,G.L?G.L[1]:-.03,G.L?G.L[2]:0).applyMatrix4(_gm);}
    if(fam==='pistol'){const one=A.w.run*(1-A.aim);if(s.rl>=0)lt=rlTarget(RLP.pistol,s.rl,{L:_gl.set(-.03,-.03,0).applyMatrix4(_gm)},_tL);if(one>.5)lt=null;}
    if(lt)ik(h.armL,lt,fam==='heavy'?POLE_L2:POLE_L);
    else{h.armL.rotation.set(-.25+(fam==='stab'||fam==='slash'?-.5:0)+Math.sin(A.ph*TAU)*.45*A.w.run,0,-.12);h.armL.elbow.rotation.set(-.9-.5*A.w.run,0,0);}
    o.hx+=.1*A.aim;if(fam==='heavy')o.bx-=.06;else o.bx+=.06*A.aim;
  }else{ // 맨손 (합주실 안)
    const t=A.ph*TAU,sw=Math.sin(t),a=A.w.walk*.5+A.w.run*.9+A.w.cwalk*.3;h.armL.rotation.set(-sw*a,0,-.08);h.armR.rotation.set(sw*a,0,.08);h.armL.elbow.rotation.set(-.25-.9*A.w.run,0,0);h.armR.elbow.rotation.set(-.25-.9*A.w.run,0,0);}
  // 발이 땅에 닿게 몸 높이 보정
  {const hy=o.by+Math.cos(o.bx),fy=(x,k)=>hy-.46*Math.cos(o.bx+x)-.54*Math.cos(o.bx+x+k),m=Math.min(fy(o.lx,o.lk),fy(o.rx,o.rk));if(m<0||A.w.run<.5)o.by-=m*(A.w.run<.5?1:m<0?1:0);}
  // 적용
  h.body.position.set(0,o.by,0);h.body.rotation.set(o.bx,o.bry,o.bz);h.head.rotation.set(o.hx,o.hy,0);
  h.legL.rotation.set(o.lx,0,o.lz);h.legR.rotation.set(o.rx,0,o.rz);h.legL.knee.rotation.set(o.lk,0,0);h.legR.knee.rotation.set(o.rk,0,0);};
/* ---------- 하메팀 동작 ---------- */
// 출력: bx,bz,by,hx,hz,lL,lR,kL,kR,aL,aR,aLz,aRz,eL,eR
const ZG={walker:{A:.42,K:.7,lean:.2,arm:-1.35,sway:.18,limp:.35},runner:{A:.95,K:1.6,lean:.48,arm:.5,sway:1.1,limp:0},brute:{A:.38,K:.55,lean:.28,arm:-.25,sway:.3,limp:0,wide:.38},
  boomer:{A:.3,K:.45,lean:.05,arm:-.5,sway:.2,limp:0,wide:.45,roll:.12},riot:{A:.4,K:.6,lean:.12,arm:-.9,sway:.1,limp:0},screamer:{A:.4,K:.65,lean:-.05,arm:-.3,sway:.3,limp:.2,headBack:.5},
  spitter:{A:.38,K:.6,lean:.4,arm:-.2,sway:.25,limp:.2},stalker:{A:.6,K:1.3,lean:.38,arm:-.35,sway:.5,limp:0,low:.22},ampman:{A:.4,K:.6,lean:.18,arm:-.6,sway:.2,limp:0},conductor:{A:.38,K:.55,lean:.05,arm:-.4,sway:.15,limp:0}};
MD.zPose=function(z,now){z.crawl=0;zPose1(z,now);if(z.crawl){// 팔 흔들림이 몸을 들어 올리지 않게: 중간 자세로 높이를 정해 고정
    const sv=[z.aL,z.aR,z.eL,z.eR];z.aL=z.aR=-2.4;z.eL=z.eR=-.6;z.by=0;zGround(z,false);z.by=Math.max(z.by,.02);[z.aL,z.aR,z.eL,z.eR]=sv;return;}
  if(!z.leapF&&!(z.stun>0))zGround(z,z.kind==='runner'||z.kind==='stalker');};
function zGround(z,flight){const bx=z.bx||0,by=z.by||0,c=Math.cos(bx),hy=by+c,sy=by+1.56*c;
  const leg=(x,k)=>{const a=bx+(x||0),kn=hy-.46*Math.cos(a);return Math.min(kn-.06,kn-.54*Math.cos(a+(k||0)));},arm=(x,e)=>{const a=bx+(x||0),el=sy-.3*Math.cos(a);return Math.min(el,el-.33*Math.cos(a+(e||0)));};
  const m=Math.min(leg(z.lL,z.kL),leg(z.lR,z.kR),arm(z.aL,z.eL),arm(z.aR,z.eR));if(m<0||!flight)z.by=by-m;else if(m>.25)z.by=by-(m-.25);}
function zPose1(z,now){const k=z.kind,ph=z.phase||0,s=Math.sin(ph),c=Math.cos(ph),Z=ZG[k]||ZG.walker;z.hx=0;z.aLz=z.aRz=0;z.eL=z.eR=-.12;z.by=z.by&&z.leap?z.by:0;
  if(z.stun>0){z.bz=Math.sin(now/60)*.08;z.bx=.3;z.hx=.5;z.lL=z.lR=0;z.kL=z.kR=.3;z.aL=z.aR=-.2;z.eL=z.eR=-.3;z.hz=Math.sin(now/45)*.3;return;}
  if(z.eat){const b=Math.sin(now/140+(+z.id||0)),c2=Math.sin(now/230+(+z.id||0)*2);z.bx=1.15;z.bz=.06*c2;z.lL=-1.25;z.lR=-1.15;z.kL=2.55;z.kR=2.45;z.aL=-1.0+.35*b;z.aR=-1.0-.35*b;z.eL=-.6-.3*Math.max(0,b);z.eR=-.6-.3*Math.max(0,-b);z.aLz=-.2;z.aRz=.2;z.hx=.35+.25*Math.abs(c2);z.hz=.2*b;return;}
  if(z.leapF){z.aL=z.aR=-2.6;z.lL=.6;z.lR=-.4;z.kL=1.2;z.kR=.6;z.bx=.5;z.eL=z.eR=-.2;return;}
  if(k==='crawler'){const q=ph*.45,c2=Math.sin(q),pl=(Math.sin(q)+1)/2,pr=1-pl;   // 팔로 바닥을 짚고 몸을 끌어당김, 다리는 질질
    z.bx=1.42;z.lL=.04+c2*.04;z.lR=.04-c2*.04;z.kL=.12;z.kR=.18;
    z.aL=-2.9+pl*1.0;z.aR=-2.9+pr*1.0;z.eL=-.15-pl*.9;z.eR=-.15-pr*.9;z.aLz=-.3;z.aRz=.3;z.hx=-1.0;z.hz=c2*.06;z.bz=c2*.03;z.crawl=1;return;}
  // 다리 (절뚝: 오른다리 끌기)
  const A=Z.A,lim=Z.limp||0;z.lL=s*A;z.lR=-s*A*(1-lim*.5);z.kL=.06+Z.K*Math.pow(Math.max(0,-c),1.2);z.kR=.06+Z.K*(1-lim*.7)*Math.pow(Math.max(0,c),1.2);
  z.bx=Z.lean+(Z.low||0);z.by=(Z.low?-Z.low:0)+.025*Math.cos(2*ph)*(A>.6?2:1)-(lim?.03*Math.max(0,-s):0);z.bz=(Z.roll||.05)*s+(lim?.06*Math.max(0,s):0);
  z.lL=Math.min(z.lL,.5);z.lR=Math.min(z.lR,.5);
  if(Z.low){z.kL+=.5;z.kR+=.5;z.lL-=.35;z.lR-=.35;}
  if(Z.wide){z.aLz=-Z.wide;z.aRz=Z.wide;}
  // 팔
  if(k==='runner'){z.aL=-s*Z.sway+Z.arm*.2;z.aR=s*Z.sway+Z.arm*.2;z.eL=-1.2;z.eR=-1.2;z.aLz=-.25;z.aRz=.25;z.hx=-.35;}
  else{z.aL=Z.arm+s*Z.sway*.5+Math.sin(now/700+(+z.id||0))*.08;z.aR=Z.arm-s*Z.sway*.5+Math.sin(now/650+(+z.id||0)*1.3)*.08;z.eL=-.15-.2*Math.max(0,s);z.eR=-.15-.2*Math.max(0,-s);}
  if(k==='riot'){z.aL=-1.25;z.eL=-.9;z.aLz=.2;}
  if(k==='conductor'){z.aR=-.6+Math.sin(now/200)*.8;z.aRz=.3+Math.sin(now/310)*.4;z.eR=-.4+Math.sin(now/170)*.3;}
  z.hz=Math.sin(ph*.5)*.18+(lim?.1:0);z.hx=(Z.headBack?-Z.headBack:0)+Math.sin(now/900+(+z.id||0))*.1;
  // 공격: 두 팔을 치켜들었다 내려찍기
  if(z.att>0){const t=1-clamp(z.att/.45,0,1),up=bump(t,0,.35,.4,.55),dn=bump(t,.38,.55,.8,1);
    if(k==='screamer'){const k2=bump(t,0,.2,.8,1);z.aL=z.aR=-2.7*k2;z.aLz=-.6*k2;z.aRz=.6*k2;z.hx=-.8*k2;z.bx-=.2*k2;}
    else if(k==='spitter'){const k2=bump(t,0,.3,.6,1);z.bx+=.4*k2;z.hx+=.5*k2;z.aL=z.aR=.3*k2;}
    else{z.aL=lerp(z.aL,-2.8,up);z.aR=lerp(z.aR,-2.6,up);z.aL=lerp(z.aL,-.9,dn);z.aR=lerp(z.aR,-.7,dn);z.eL=z.eR=-.6*up-.1;z.bx+=-.15*up+.35*dn;z.aLz=-.2*dn;z.aRz=.2*dn;}}};
// 쓰러짐: 무릎 꺾이고 앞으로 엎어짐
MD.zDeath=function(z){const t=z.deadT;const k1=ss(0,.25,t),k2=ss(.18,.6,t);z.kL=1.3*k1*(1-k2);z.kR=1.1*k1*(1-k2);z.lL=-.6*k1*(1-k2);z.lR=-.4*k1*(1-k2);
  z.bx=.3*k1+(1.5-.3)*k2;z.by=-.35*k1*(1-k2)+.1*k2-(t>2?(t-2)*.6:0);z.aL=-1.2*k1-1.4*k2;z.aR=-.8*k1-1.8*k2;z.aLz=-.5*k2;z.aRz=.4*k2;z.eL=z.eR=-.3;z.hx=.4*k2;z.hz=.3*k2;z.bz=.1*k2;};
/* ---------- 하메팀 인스턴스 메시 ---------- */
MD.zParts=null;
MD.initZ=function(parent,cap){const P=MD.d.zom.base,mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85});const R={};
  for(const nm of ORDER){R[nm]=[];for(const sl of [0,1,2,3]){const g=geoOf(P[nm],[sl],'z/'+nm+'/'+sl);if(!g)continue;const m=new THREE.InstancedMesh(g,mat,cap);m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);m.setColorAt(0,new THREE.Color(1,1,1));m.frustumCulled=false;m.castShadow=true;m.count=0;m.userData={cap,n:0,sl};parent.add(m);R[nm].push(m);}}
  R.kit={};const KP=MD.d.zom.kit||{};for(const nm in KP){R.kit[nm]=[];for(const sl of [0,1,2,3]){const g=geoOf(KP[nm],[sl],'zk/'+nm+'/'+sl);if(!g)continue;const m=new THREE.InstancedMesh(g,mat,Math.min(cap,160));m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);m.setColorAt(0,new THREE.Color(1,1,1));m.frustumCulled=false;m.castShadow=true;m.count=0;m.userData={cap:Math.min(cap,160),n:0,sl};parent.add(m);R.kit[nm].push(m);}}
  R.pv={};for(const nm of ORDER){const pt=P[nm],pp=pt.par?P[pt.par].pv:[0,0,0];R.pv[nm]=[pt.pv[0]-pp[0],pt.pv[1]-pp[1],pt.pv[2]-pp[2]];}MD.zParts=R;return R;};
const WHITE=new THREE.Color(1,1,1);
MD.zPut=function(nm,mat,cols){const L=MD.zParts[nm];for(const m of L){const u=m.userData;if(u.n>=u.cap)continue;m.setMatrixAt(u.n,mat);m.setColorAt(u.n,u.sl===0?WHITE:cols[u.sl]);u.n++;}};
MD.zKit=function(kind,bone,mat,cols){const L=MD.zParts.kit&&MD.zParts.kit['k_'+kind+'_'+bone];if(!L)return;for(const m of L){const u=m.userData;if(u.n>=u.cap)continue;m.setMatrixAt(u.n,mat);m.setColorAt(u.n,u.sl===0?WHITE:cols[u.sl]);u.n++;}};
MD.zFlush=function(){if(!MD.zParts)return;const all=ORDER.map(nm=>MD.zParts[nm]).concat(Object.values(MD.zParts.kit||{}));for(const L of all)for(const m of L){m.count=m.userData.n;m.userData.n=0;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;}};
})();
