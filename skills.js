// 낙성대 라스트 길드 — 직업별 스킬 250개 (연주 주법 기반)
// 형식: 이름/유형/이펙트/추가효과
// 유형: cone 부채꼴 · nova 주변 폭발 · aoe 지정 폭발 · proj 투사체 · line 직선 · chain 연쇄 · dash 돌진 · zone 장판
//       turret 소환 · buff 강화 · heal 회복 · rain 연속 낙하 · multi 연타 · pull 끌어모으기 · shield 보호막
// 추가효과: knock 넉백 · stun 기절 · slow 둔화 · burn 화상 · crit 치명 · pierce 관통 · haste 가속 · dmgup 공격력 · regen 재생
window.CLASS_INFO={
  drum:{name:'드러머',color:'#e8805f',hp:340,basic:'nova'},
  bass:{name:'베이시스트',color:'#7aa6e0',hp:320,basic:'heavy'},
  guitar:{name:'기타리스트',color:'#f0c674',hp:290,basic:'slash'},
  keys:{name:'키보디스트',color:'#b58cf0',hp:260,basic:'bolt'},
  vocal:{name:'보컬',color:'#7ad4b0',hp:270,basic:'wave'}
};
window.SKILL_RAW={
drum:`킥 드럼/nova/slam/knock,스네어 롤/multi/hit/,림샷/proj/disc/crit,크로스스틱/cone/xslash/,고스트 노트/proj/plasmashot/slow,플램/cone/slash/stun,드래그/line/thrust/,파라디들/multi/xslash/,더블 스트로크 롤/multi/hit/crit,싱글 스트로크 롤/multi/spin/,버즈 롤/zone/emp/slow,프레스 롤/aoe/smash/stun,블라스트 비트/rain/boom/,더블 베이스 연타/nova/quake/knock,트윈 페달 폭주/buff/thunder/haste,크래시 심벌/aoe/crit/stun,라이드 벨/chain/zap/,차이나 심벌/cone/firering/burn,스플래시 심벌/nova/feathers/,하이햇 오픈/proj/disc/pierce,하이햇 클로즈/shield/emp/,탐 필인/rain/smash/,플로어 탐 강타/aoe/earthspike/knock,셔플 그루브/buff/healring/regen,하프타임 그루브/zone/quake/slow,투스텝 비트/dash/land/,모타운 비트/buff/mana/dmgup,디스코 비트/turret/plasma/,보사노바 리듬/heal/healring/,삼바 바투카다/rain/firering/burn,셋잇단 필인/multi/crit/,폴리리듬/chain/chain/,오스티나토/turret/disc/,리니어 필/line/whip/,심벌 초크/pull/implode/stun,스틱 트릭/proj/missiles/,스틱 투척/proj/thrust/pierce,브러시 스윕/cone/spin/slow,말렛 롤/multi/smash/,팀발레스 연타/rain/hit/,카우벨/nova/strike/stun,탬버린 쉐이크/zone/feathers/,드럼 솔로/rain/thunder/crit,앙상블 킥/nova/darkboom/knock,피니시 크래시/aoe/boom/burn,메트로놈 클릭/buff/circle/haste,카운트인/buff/mana/dmgup,그루브 락/shield/nova/,드럼 브레이크/dash/slam/stun,스테이지 쿵/aoe/quake/knock`,
bass:`슬랩/cone/smash/knock,팝/proj/plasmashot/crit,썸핑/nova/slam/,핑거 피킹/proj/disc/,피크 다운/line/thrust/,팜 뮤트/zone/quake/slow,고스트 노트/proj/zap/slow,워킹 베이스/dash/land/,옥타브 점프/dash/slam/knock,하모닉스/chain/zap/,투핸드 탭핑/multi/hit/,슬라이드/line/whip/,해머링 온/multi/smash/,풀링 오프/pull/implode/,글리산도/line/chain/,레이킹/cone/xslash/,더블 썸/multi/crit/knock,트레몰로 피킹/multi/spin/,셔플 베이스/buff/healring/regen,레게 원드롭/aoe/boom/stun,펑크 그루브/buff/mana/dmgup,디스코 옥타브/turret/plasma/,서브 드롭/aoe/darkboom/slow,808 붐/nova/darkboom/knock,퍼즈 베이스/zone/emp/burn,오버드라이브 베이스/cone/firering/burn,프렛리스 글라이드/proj/missiles/slow,코드 플레이/aoe/smash/,루트 페달/zone/circle/slow,리프 반복/turret/disc/,데드 노트/proj/hit/stun,스타카토/rain/hit/,레가토/heal/healring/,벤딩/pull/hands/slow,비브라토/zone/thunder/,업라이트 슬랩/aoe/earthspike/knock,아르코 보잉/line/strike/,스트링 스킵/chain/chain/,크로매틱 런/rain/missiles/,펜타토닉 런/proj/fireball/burn,브릿지 뮤트/shield/emp/,드롭 D 튜닝/buff/thunder/dmgup,로우 B 현/nova/quake/stun,DI 직결/chain/zap/,피드백 저음/zone/hands/slow,그루브 포켓/buff/circle/haste,베이스 솔로/rain/strike/crit,언더그라운드 덥/pull/implode/stun,스피커 콘 폭발/aoe/boom/knock,저음 장벽/shield/nova/`,
guitar:`파워코드/cone/firering/,다운 피킹/cone/slash/,얼터네이트 피킹/multi/xslash/,트레몰로 피킹/multi/spin/,스윕 피킹/line/chain/,이코노미 피킹/proj/disc/,투핸드 태핑/multi/hit/crit,해머링 온/aoe/smash/stun,풀링 오프/pull/implode/,레가토 런/proj/missiles/,슬라이드/dash/land/,벤딩/pull/hands/slow,유니즌 벤딩/chain/zap/,비브라토/zone/thunder/,와미 다이브/aoe/darkboom/slow,다이브 밤/dash/slam/knock,피치 하모닉스/proj/plasmashot/crit,내추럴 하모닉스/chain/chain/,팜 뮤트 척/cone/smash/knock,갤럽 리프/rain/hit/,브릿지 리프/line/whip/,스트러밍/cone/spin/,컷팅/multi/crit/,아르페지오/proj/missiles/pierce,하이브리드 피킹/proj/disc/pierce,치킨 피킹/rain/feathers/,보틀넥 슬라이드/line/thrust/slow,피드백 하울링/nova/thunder/knock,와우 페달/zone/emp/slow,딜레이 에코/turret/plasma/,리버브 샤워/rain/starfall/,퍼즈 웨이브/cone/firering/burn,오버드라이브 스매시/aoe/boom/burn,디스토션 월/shield/nova/,코러스 쉬머/heal/healring/,페이저 스윕/line/strike/,플랜저 제트/dash/thunder/,옥타버 분열/proj/fireball/burn,루퍼 반복/turret/disc/,펜타토닉 질주/buff/mana/haste,블루스 링/buff/circle/dmgup,크로매틱 질주/rain/missiles/,셰레드 솔로/rain/strike/crit,솔로 클라이맥스/aoe/pillar/stun,넥 슬램/cone/xslash/stun,픽 투척/proj/thrust/,스트링 스크래치/cone/whip/,앰프 스택 폭발/aoe/darkboom/knock,스테이지 다이브/dash/slam/stun,기타 파괴/nova/boom/burn`,
keys:`글리산도/line/chain/,아르페지오/proj/missiles/,코드 스탭/cone/xslash/,서스테인 페달/zone/circle/slow,옥타브 연타/multi/hit/,트릴/multi/zap/,트레몰로/zone/thunder/,스타카토/rain/hit/,레가토/heal/healring/,클러스터 코드/aoe/smash/stun,블록 코드/shield/nova/,워킹 레프트핸드/dash/land/,스트라이드/dash/slam/knock,부기우기/buff/mana/haste,몬투노/turret/disc/,오르간 스웰/nova/holypillar/knock,레슬리 회전/zone/spin/,드로우바 풀/pull/implode/,퍼커시브 오르간/rain/smash/,피아노 해머/aoe/earthspike/knock,하프시코드 튕김/proj/disc/pierce,일렉 피아노 트레몰로/chain/zap/,클라비넷 펑크/cone/whip/,신스 아르페지에이터/turret/plasma/,신스 리드/line/strike/,신스 패드/heal/feathers/,포르타멘토/proj/plasmashot/,피치 벤드 휠/pull/hands/slow,모듈레이션 휠/zone/emp/slow,필터 스윕/cone/firering/burn,레조넌스 비명/nova/thunder/stun,LFO 워블/zone/quake/slow,사이드체인 펌프/nova/slam/knock,8비트 칩튠/rain/missiles/,노이즈 오실레이터/aoe/plasma/,샘플러 리트리거/multi/crit/crit,보코더/chain/chain/,오토 반주/turret/disc/,템포 업/buff/circle/haste,키 체인지/buff/mana/dmgup,코드 진행/rain/starfall/,페달 포인트/zone/circle/,크레셴도/aoe/boom/knock,피아니시모/shield/emp/,포르티시모/nova/darkboom/knock,카덴차/rain/strike/crit,그랜드 피날레/aoe/holypillar/stun,건반 쓸기/cone/spin/,마스터 볼륨/buff/thunder/dmgup,화음 폭격/rain/boom/burn`,
vocal:`벨팅/cone/firering/,팔세토/proj/plasmashot/,헤드보이스/line/strike/,휘슬 레지스터/line/chain/stun,스크리밍/cone/thunder/knock,그로울링/aoe/darkboom/slow,프라이 스크림/cone/emp/,그런트/nova/quake/knock,비브라토/zone/thunder/,멜리스마/proj/missiles/,런 앤 리프/rain/missiles/,애드리브/multi/crit/,하모니/heal/healring/,코러스/turret/plasma/,아카펠라/shield/feathers/,비트박스/multi/hit/,랩 플로우/proj/disc/,속사포 랩/multi/zap/,스캣/rain/hit/,요들/chain/chain/,허밍/heal/feathers/,휘파람/proj/disc/pierce,호흡 조절/buff/healring/regen,롱톤/line/thrust/,샤우팅/nova/thunder/stun,하이노트/aoe/holypillar/stun,고음 돌파/dash/thunder/,가성 전환/dash/land/,브레스 사운드/zone/emp/slow,에어리 보이스/buff/feathers/haste,소울 래핑/pull/hands/,가스펠 런/rain/starfall/,판소리 득음/aoe/smite/stun,트로트 꺾기/cone/whip/,오페라 아리아/nova/holypillar/knock,데스 그로울/aoe/hands/slow,콜 앤 리스폰스/chain/zap/,떼창 유도/buff/mana/dmgup,앙코르/heal/healring/,무대 인사/shield/nova/,마이크 스윙/cone/spin/knock,마이크 드롭/aoe/slam/stun,확성기/line/whip/,메가폰 사이렌/zone/emp/,에코 보컬/turret/disc/,오토튠/proj/plasmashot/crit,보코더 합창/rain/zap/,피드백 비명/nova/darkboom/knock,자장가/zone/circle/stun,응원가/buff/circle/haste`
};
(function(){
  const h=(s)=>{let x=2166136261;for(let i=0;i<s.length;i++){x^=s.charCodeAt(i);x=Math.imul(x,16777619);}return (x>>>0)/4294967296;};
  const CD={cone:3,nova:6,aoe:6,proj:2.4,line:4,chain:5,dash:7,zone:9,turret:18,buff:20,heal:16,rain:9,multi:4.5,pull:8,shield:18};
  const MODT={knock:'넉백',stun:'1.5초 기절',slow:'3초 둔화',burn:'3초 화상',crit:'치명타 확률 +40%',pierce:'관통'};
  const BUFT={haste:'이동·공격 속도 +40%',dmgup:'주는 피해 +35%',regen:'초당 체력 3% 회복'};
  const DB={};
  for(const cls in window.SKILL_RAW){
    DB[cls]=window.SKILL_RAW[cls].split(',').map((row,i)=>{
      const [name,type,fx,mod]=row.split('/');const r=h(cls+name),r2=h(name+cls+'2');
      const s={id:cls+'_'+i,cls,name,type,fx,mod:mod||'',cd:Math.round(CD[type]*(.85+r*.3)*10)/10};
      switch(type){
        case 'cone':s.range=+(7+r2*3).toFixed(1);s.half=+(.45+r*.25).toFixed(2);s.pow=1.7+r2*.5;s.desc=`앞쪽 부채꼴 ${s.range}m에 공격력 ${Math.round(s.pow*100)}% 피해`;break;
        case 'nova':s.radius=+(5+r2*2.5).toFixed(1);s.pow=1.3+r*.5;s.desc=`주변 ${s.radius}m 폭발, 공격력 ${Math.round(s.pow*100)}% 피해`;break;
        case 'aoe':s.radius=+(3.5+r2*2).toFixed(1);s.range=13;s.pow=1.9+r*.6;s.desc=`커서 위치 반경 ${s.radius}m에 공격력 ${Math.round(s.pow*100)}% 피해`;break;
        case 'proj':s.count=r2<.45?1:r2<.8?3:5;s.pow=(s.count===1?1.6:s.count===3?.9:.7)+r*.3;s.speed=17;s.pierce=s.mod==='pierce'||r>.75;s.desc=`음파탄 ${s.count}발 발사, 각 공격력 ${Math.round(s.pow*100)}% 피해${s.pierce&&s.mod!=='pierce'?', 관통':''}`;break;
        case 'line':s.len=+(11+r2*4).toFixed(1);s.width=1.7;s.pow=1.7+r*.5;s.desc=`커서 방향 ${s.len}m 직선에 공격력 ${Math.round(s.pow*100)}% 피해`;break;
        case 'chain':s.jumps=4+Math.floor(r2*4);s.pow=1.3+r*.4;s.desc=`좀비 ${s.jumps}마리에게 튕기는 전격, 공격력 ${Math.round(s.pow*100)}% 피해`;break;
        case 'dash':s.range=+(9+r2*4).toFixed(1);s.radius=3.5;s.pow=1.8+r*.5;s.desc=`커서 쪽으로 ${s.range}m 돌진, 착지 반경 ${s.radius}m에 ${Math.round(s.pow*100)}% 피해`;break;
        case 'zone':s.radius=+(4+r2*1.5).toFixed(1);s.dur=Math.round(4+r*3);s.pow=.35+r2*.15;s.desc=`커서 위치에 ${s.dur}초 지속 장판, 0.5초마다 공격력 ${Math.round(s.pow*100)}% 피해`;break;
        case 'turret':s.dur=Math.round(12+r*6);s.pow=.55+r2*.25;s.desc=`${s.dur}초간 가까운 좀비를 쏘는 스피커 소환 (발당 ${Math.round(s.pow*100)}%)`;break;
        case 'buff':s.dur=Math.round(6+r*4);s.desc=`${s.dur}초간 ${BUFT[s.mod]||'주는 피해 +35%'}`;break;
        case 'heal':s.pct=Math.round(25+r*20);s.desc=`체력 ${s.pct}% 즉시 회복`;break;
        case 'rain':s.count=6+Math.floor(r2*6);s.radius=5.5;s.pow=.8+r*.3;s.desc=`커서 주변에 ${s.count}번 낙하 공격, 각 공격력 ${Math.round(s.pow*100)}% 피해`;break;
        case 'multi':s.count=5+Math.floor(r2*4);s.pow=.42+r*.15;s.desc=`앞쪽에 ${s.count}연타, 각 공격력 ${Math.round(s.pow*100)}% 피해`;break;
        case 'pull':s.radius=+(6+r2*2).toFixed(1);s.pow=1.2+r*.4;s.desc=`커서 반경 ${s.radius}m 좀비를 끌어모은 뒤 ${Math.round(s.pow*100)}% 피해`;break;
        case 'shield':s.dur=Math.round(5+r*3);s.pct=Math.round(30+r2*25);s.desc=`${s.dur}초간 최대 체력 ${s.pct}% 보호막`;break;
      }
      if(s.mod&&MODT[s.mod]&&!(type==='proj'&&s.mod==='pierce'&&false))s.desc+=` · ${MODT[s.mod]}`;
      s.desc+=` · 재사용 ${s.cd}초`;
      return s;});
  }
  window.SKILL_DB=DB;
})();
