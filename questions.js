// questions.js ── 平行線と角マスター（中2 第4章 2節）
// Lv1 対頂角・補角 / Lv2 平行線の同位角・錯角 / Lv3 三角形の内角・外角。
// 図形は実際の角度どおりに Canvas へ作図するので、見た目と数値が一致する。
'use strict';

const RNG = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
function shuffle(a){ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
const D2R = d => d*Math.PI/180;

const COL_KNOWN='#1d4ed8', COL_ASK='#dc2626', COL_LINE='#6d28d9';

// 交点まわりの wedge（横線＋角度gの斜線）。index: 0:[0,g] 1:[g,180] 2:[180,180+g] 3:[180+g,360]
function wedgeBounds(index,g){
  const b=[[0,g],[g,180],[180,180+g],[180+g,360]];
  return b[index];
}
const wedgeVal = (index,g)=> (index%2===0)? g : 180-g;

// 全設問が持つ学習用メタデータ。採点の根拠、誤答時のつまずき、
// 復習時の重複判定を、出題ごとに一貫して扱う。
function prepareQuestion(q, commonMistake){
  q.correctAnswers=[q.answer];
  q.mistakeReason=commonMistake;
  q.id=`${q.reviewLabel}|${q.answer}|${JSON.stringify(q.fig)}`;
  return q;
}

/* ===== Lv1: 対頂角・補角（2直線の交わり） ===== */
function qCross(){
  const g = pick([35,40,45,50,55,60,65,70,75]);
  const rel = pick(['対頂角','補角','補角']); // 対頂角 or となり合う角（補角）
  const known = RNG(0,3);
  let ask, ans, relText;
  if(rel==='対頂角'){ ask=(known+2)%4; ans=wedgeVal(known,g); relText='対頂角は等しい'; }
  else { ask=(known+1)%4; ans=wedgeVal(ask,g); relText='一直線の角（となり合う角）の和は180°'; }
  const kv = wedgeVal(known,g);
  return prepareQuestion({
    label: `下の図で、∠\\(x\\) の大きさを求めなさい。`,
    fig: { type:'cross', g, marks:[
      { wedge:known, text:kv+'°', color:COL_KNOWN },
      { wedge:ask,   text:'x',    color:COL_ASK }
    ]},
    answer: ans, unit:'°', answerText: ans+'°',
    reviewLabel:`${rel}（${kv}°→x）`,
    hints: rel==='対頂角' ? [
      `向かい合った2つの角を <b>対頂角</b> というよ。`,
      `<b>対頂角は等しい</b>。だから x は ${kv}° と同じ大きさ。`,
      `<b>\\(x=${ans}^{\\circ}\\)</b>`
    ] : [
      `x と ${kv}° は、一直線の上でとなり合っているね。`,
      `一直線の角の和は <b>180°</b>。だから \\(x=180°-${kv}°\\)`,
      `\\(180-${kv}=${ans}\\)　<b>\\(x=${ans}^{\\circ}\\)</b>`
    ],
    solution: rel==='対頂角'
      ? `対頂角は等しいから \\(x=${ans}^{\\circ}\\)`
      : `一直線の角だから \\(x=180°-${kv}°=${ans}°\\)`
  }, rel==='対頂角'
    ? '向かい合う角か、となり合う角かを先に確かめよう。向かい合う対頂角だけが等しい。'
    : 'となり合う角は同じ大きさではないよ。一直線の角の和が180°になることを使おう。');
}

/* ===== Lv2: 平行線（同位角・錯角・対頂角・補角） ===== */
function qParallel(){
  const g = pick([50,55,58,62,65,68,72]);
  const rel = pick(['同位角','同位角','錯角','錯角']);
  let known, ask, ansWedge, relText, hintName, hintRule;
  if(rel==='同位角'){
    const i = pick([0,1,2,3]); known={pt:'P',wedge:i}; ask={pt:'Q',wedge:i};
    relText='同位角は等しい'; hintName='同位角'; hintRule='平行線の同位角は等しい';
  } else if(rel==='錯角'){
    const i = pick([0,1]); known={pt:'P',wedge:i}; ask={pt:'Q',wedge:(i+2)%4};
    relText='錯角は等しい'; hintName='錯角'; hintRule='平行線の錯角は等しい';
  } else if(rel==='対頂角'){
    const i = pick([0,1,2,3]); const pt=pick(['P','Q']); known={pt,wedge:i}; ask={pt,wedge:(i+2)%4};
    relText='対頂角は等しい'; hintName='対頂角'; hintRule='対頂角は等しい';
  } else { // 補角（同じ交点でとなり合う）
    const i = pick([0,1,2,3]); const pt=pick(['P','Q']); known={pt,wedge:i}; ask={pt,wedge:(i+1)%4};
    relText='一直線の角の和は180°'; hintName='となり合う角'; hintRule='一直線の角の和は180°';
  }
  const kv = wedgeVal(known.wedge,g);
  const ans = wedgeVal(ask.wedge,g);
  return prepareQuestion({
    label: `下の図で \\(l\\mathrel{/\\mkern-5mu/}m\\) のとき、∠\\(x\\) の大きさを求めなさい。`,
    fig: { type:'parallel', g, marks:[
      { pt:known.pt, wedge:known.wedge, text:kv+'°', color:COL_KNOWN },
      { pt:ask.pt,   wedge:ask.wedge,   text:'x',    color:COL_ASK }
    ]},
    answer: ans, unit:'°', answerText: ans+'°',
    reviewLabel:`${hintName}（${kv}°→x）`,
    hints: (rel==='補角') ? [
      `x と ${kv}° は同じ交点でとなり合っているね。`,
      `一直線の角の和は <b>180°</b>。\\(x=180°-${kv}°\\)`,
      `\\(180-${kv}=${ans}\\)　<b>\\(x=${ans}^{\\circ}\\)</b>`
    ] : [
      `x と ${kv}° の位置関係は <b>${hintName}</b> だよ。`,
      `${hintRule}。だから x は ${kv}° と等しい。`,
      `<b>\\(x=${ans}^{\\circ}\\)</b>`
    ],
    solution: (rel==='補角')
      ? `一直線の角だから \\(x=180°-${kv}°=${ans}°\\)`
      : `${hintRule}から、\\(x=${ans}^{\\circ}\\)`
  }, rel==='補角'
    ? '平行線の性質を使う前に、同じ交点でとなり合う角かを確認しよう。となり合う角の和は180°。'
    : '平行線では、2つの角の位置が同位角・錯角・対頂角のどれかを図でたどって確かめよう。');
}

/* ===== Lv3: 三角形の内角・外角 ===== */
function makeTriAngles(){
  // β,γ を底角、α を頂角に。すべて 30〜110、和180、5の倍数。
  for(let t=0;t<200;t++){
    const b=pick([35,40,45,50,55,60,65,70,75,80]);
    const c=pick([35,40,45,50,55,60,65,70,75,80]);
    const a=180-b-c;
    if(a>=30 && a<=110) return {a,b,c};
  }
  return {a:60,b:60,c:60};
}
function qTriInterior(){
  const {a,b,c}=makeTriAngles();
  // 3頂点 A(頂), B(左下), C(右下)。角: A=a,B=b,C=c
  const askV = pick(['A','B','C']);
  const map={A:a,B:b,C:c};
  const ans=map[askV];
  const shown=['A','B','C'].filter(v=>v!==askV);
  return prepareQuestion({
    label:`下の三角形で、∠\\(x\\) の大きさを求めなさい。`,
    fig:{ type:'triangle', a,b,c, ask:{vertex:askV,kind:'interior'},
      shown: shown.map(v=>({vertex:v,text:map[v]+'°'})) },
    answer:ans, unit:'°', answerText:ans+'°',
    reviewLabel:`三角形の内角（${shown.map(v=>map[v]).join('°,')}°→x）`,
    hints:[
      `三角形の <b>内角の和は 180°</b> だよ。`,
      `わかっている2つの角は ${map[shown[0]]}° と ${map[shown[1]]}°。\\(x=180°-${map[shown[0]]}°-${map[shown[1]]}°\\)`,
      `\\(180-${map[shown[0]]}-${map[shown[1]]}=${ans}\\)　<b>\\(x=${ans}^{\\circ}\\)</b>`
    ],
    solution:`内角の和は180° → \\(x=180-${map[shown[0]]}-${map[shown[1]]}=${ans}°\\)`
  }, '三角形の内角は3つで180°。分かっている2つを足してから、180°から引こう。');
}
function qTriExterior(){
  const {a,b,c}=makeTriAngles();
  // 外角を求める頂点を選び、残り2つの内角の和が外角
  const exV = pick(['B','C']); // 底の頂点で外角（辺を延長）
  const map={A:a,B:b,C:c};
  const remote=['A','B','C'].filter(v=>v!==exV);
  const ans=map[remote[0]]+map[remote[1]];
  return prepareQuestion({
    label:`下の三角形で、∠\\(x\\)（外角）の大きさを求めなさい。`,
    fig:{ type:'triangle', a,b,c, ask:{vertex:exV,kind:'exterior'},
      shown: remote.map(v=>({vertex:v,text:map[v]+'°'})) },
    answer:ans, unit:'°', answerText:ans+'°',
    reviewLabel:`三角形の外角（${map[remote[0]]}°+${map[remote[1]]}°）`,
    hints:[
      `三角形の <b>外角</b>は、それととなり合わない <b>2つの内角の和</b>に等しいよ。`,
      `となり合わない内角は ${map[remote[0]]}° と ${map[remote[1]]}°。\\(x=${map[remote[0]]}°+${map[remote[1]]}°\\)`,
      `\\(${map[remote[0]]}+${map[remote[1]]}=${ans}\\)　<b>\\(x=${ans}^{\\circ}\\)</b>`
    ],
    solution:`外角＝となり合わない2つの内角の和 → \\(${map[remote[0]]}+${map[remote[1]]}=${ans}°\\)`
  }, '外角にとなり合う内角は足さないよ。外角から離れた2つの内角を選ぼう。');
}

/* ===== セッション生成 ===== */
function generateSession(level, count){
  const out=[], used=new Set();
  // Lv.4 は代表12型のプールから重複しない5型を出す。
  const adv=shuffle([qBowtie,qBoomerang,qZigzag,qSameSideInterior,qParallelTriangle,qParallelTriangleExterior,qQuadrilateralExterior,qSideParallelTriangle,qBrokenDifference,qBrokenExterior,qParallelTriangleBridge,qTripleParallelTransversals]);
  for(let i=0;i<count;i++){
    let q, tries=0;
    do {
      if(level===1) q=qCross();
      else if(level===2) q=qParallel();
      else if(level===3) q=i%2===0? qTriInterior(): qTriExterior();
      else q=adv[i%adv.length]();
      tries++;
    } while(used.has(q.id) && tries<30);
    used.add(q.id); out.push(q);
  }
  return level===4? shuffle(out): out;
}

/* ===== Lv4: 頻出の複合図形5型 ===== */
// 蝶ネクタイ（X字・対頂角）：上の三角形 A,D の角と下の角 B から x(=∠C)
function qBowtie(){
  const A=pick([25,30,35,40,45,50]);
  const D=pick([40,45,50,55,60]);
  let B=pick([35,40,45,50,55,60]);
  let x=A+D-B;
  // x が 20〜110 になるよう調整
  while(!(x>=20&&x<=110)){ B=pick([35,40,45,50,55,60]); x=A+D-B; }
  return prepareQuestion({
    label:`下の図で、AB と CD は点 E で交わっています。∠\\(x\\) の大きさを求めなさい。`,
    fig:{type:'bowtie',A,D,B},
    answer:x, unit:'°', answerText:x+'°',
    reviewLabel:`蝶ネクタイ（対頂角）`,
    hints:[
      `三角形AEDで、∠AED＝180°−${A}°−${D}°＝${180-A-D}°。`,
      `∠CEB は ∠AED の <b>対頂角</b>だから、∠CEB＝${180-A-D}°。`,
      `三角形CEBで \\(x=180^{\\circ}-${180-A-D}^{\\circ}-${B}^{\\circ}\\)＝<b>\\(${x}^{\\circ}\\)</b>`
    ],
    solution:`∠AED＝${180-A-D}°、対頂角で∠CEB＝${180-A-D}°、\\(x=180-${180-A-D}-${B}=${x}^{\\circ}\\)`
  }, '交点Eの角は、上の三角形で求めてから対頂角を使う。いきなり下の三角形だけで考えないようにしよう。');
}
// 矢じり形：へこんだ頂点にできる小さい外側の角 x ＝ 他の3角の和
function qBoomerang(){
  const a=pick([20,25,30,35,40]);     // 上の角
  const b=pick([20,25,30,35]);        // 左下
  const c=pick([25,30,35,40]);        // 右下
  const x=a+b+c;
  if(x>150) return qBoomerang();
  return prepareQuestion({
    label:`下の矢じり形で、へこんだ頂点の外側に赤く示した ∠\\(x\\) の大きさを求めなさい。`,
    fig:{type:'boomerang',a,b,c},
    answer:x, unit:'°', answerText:x+'°',
    reviewLabel:`矢じり形（へこみの外側）`,
    hints:[
      `求めるのは、へこんだ頂点に赤く示した <b>小さい外側の角</b>だよ。`,
      `補助線で2つの三角形に分けると、\\(x=${a}°+${b}°+${c}°\\) と分かる。`,
      `\\(${a}+${b}+${c}=${x}\\)　<b>\\(x=${x}^{\\circ}\\)</b>`
    ],
    solution:`へこんだ頂点の小さい外側の角＝他の3角の和　\\(${a}+${b}+${c}=${x}°\\)`
  }, '赤いxは四角形の凹角ではなく、その外側の小さい角だよ。ほかの3角を足そう。');
}
// 平行線の折れ線（ホチキス型）：x ＝ α+β
function qZigzag(){
  const al=pick([35,40,45,50,55,60]);
  const be=pick([25,30,35,40,45]);
  const x=al+be;
  return prepareQuestion({
    label:`下の図で \\(l\\mathrel{/\\mkern-5mu/}m\\) のとき、∠\\(x\\) の大きさを求めなさい。`,
    fig:{type:'zigzag',al,be},
    answer:x, unit:'°', answerText:x+'°',
    reviewLabel:`平行線の折れ線`,
    hints:[
      `折れ曲がった点を通り、l・m に <b>平行な補助線</b>をひこう。`,
      `すると x は2つの錯角に分かれる。上が${al}°、下が${be}°。\\(x=${al}°+${be}°\\)`,
      `\\(${al}+${be}=${x}\\)　<b>\\(x=${x}^{\\circ}\\)</b>`
    ],
    solution:`補助線をひくと錯角に分かれる　\\(x=${al}+${be}=${x}°\\)`
  }, '平行線と平行な補助線を折れ曲がった点に引いて、\\(x\\) を2つの角に分けて考えよう。');
}

// 平行線の同側内角：和は180°
function qSameSideInterior(){
  const g=pick([45,50,55,60,65,70,75]);
  const ans=180-g;
  return prepareQuestion({
    label:`下の図で \\(l\\mathrel{/\\mkern-5mu/}m\\) のとき、同じ側にある ∠\\(x\\) の大きさを求めなさい。`,
    fig:{type:'parallel',g,marks:[
      {pt:'P',wedge:0,text:g+'°',color:COL_KNOWN},
      {pt:'Q',wedge:3,text:'x',color:COL_ASK}
    ]},
    answer:ans,unit:'°',answerText:ans+'°',
    reviewLabel:`同側内角（和が180°）`,
    hints:[
      `平行線にはさまれ、横切る線の <b>同じ側</b>にある2角を見つけよう。`,
      `平行線の同側内角の和は <b>180°</b>。\\(x=180°-${g}°\\)`,
      `\\(180-${g}=${ans}\\)　<b>\\(x=${ans}^{\\circ}\\)</b>`
    ],
    solution:`同側内角の和は180°だから \\(x=180-${g}=${ans}°\\)`
  }, '同側内角は等しいとは限らないよ。平行線の同じ側にある内角の和が180°になる。');
}

// 平行線＋三角形：錯角で底角を移し、内角和を使う
function qParallelTriangle(){
  const b=pick([35,40,45,50,55,60]);
  const c=pick([40,45,50,55,60,65]);
  const x=180-b-c;
  return prepareQuestion({
    label:`下の図で \\(l\\mathrel{/\\mkern-5mu/}m\\) のとき、三角形の ∠\\(x\\) の大きさを求めなさい。`,
    fig:{type:'parallelTriangle',mode:'interior',b,c,x},
    answer:x,unit:'°',answerText:x+'°',
    reviewLabel:`平行線＋三角形`,
    hints:[
      `上の ${b}° と三角形の左下の角は、平行線の <b>錯角</b>だから等しいよ。`,
      `三角形の内角は ${b}°、${c}°、x。和は <b>180°</b>。`,
      `\\(x=180-${b}-${c}=${x}\\)　<b>\\(x=${x}^{\\circ}\\)</b>`
    ],
    solution:`錯角から左下の角は${b}°。三角形の内角の和より \\(x=180-${b}-${c}=${x}°\\)`
  }, '平行線の角を錯角で三角形へ移してから、内角の和を使おう。');
}

// 平行線＋三角形の外角
function qParallelTriangleExterior(){
  const b=pick([35,40,45,50,55,60]);
  const a=pick([35,40,45,50,55,60]);
  const x=a+b;
  return prepareQuestion({
    label:`下の図で \\(l\\mathrel{/\\mkern-5mu/}m\\) のとき、三角形の外角 ∠\\(x\\) の大きさを求めなさい。`,
    fig:{type:'parallelTriangle',mode:'exterior',b,c:180-a-b,a,x},
    answer:x,unit:'°',answerText:x+'°',
    reviewLabel:`平行線＋三角形の外角`,
    hints:[
      `上の ${b}° と三角形の左下の角は、平行線の <b>錯角</b>だから等しいよ。`,
      `三角形の外角は、となり合わない2つの内角の和。\\(x=${b}°+${a}°\\)`,
      `\\(${b}+${a}=${x}\\)　<b>\\(x=${x}^{\\circ}\\)</b>`
    ],
    solution:`錯角から左下の角は${b}°。外角の性質より \\(x=${b}+${a}=${x}°\\)`
  }, '外角にとなり合う内角は足さないよ。離れた2つの内角を足そう。');
}

// 四角形＋外角（等脚台形で図と角度を厳密に一致させる）
function qQuadrilateralExterior(){
  const p=pick([50,55,60,65,70]);
  const top=180-p;
  return prepareQuestion({
    label:`下の四角形で、辺を延長してできる外角 ∠\\(x\\) の大きさを求めなさい。`,
    fig:{type:'quadrilateralExterior',p,top},
    answer:p,unit:'°',answerText:p+'°',
    reviewLabel:`四角形＋外角`,
    hints:[
      `四角形の内角の和は <b>360°</b>。左上の内角を求めよう。`,
      `左上の内角は \\(360-${p}-${p}-${top}=${top}°\\)。xとは一直線の角だよ。`,
      `\\(x=180-${top}=${p}\\)　<b>\\(x=${p}^{\\circ}\\)</b>`
    ],
    solution:`四角形の内角は${top}°。一直線の角より \\(x=180-${top}=${p}°\\)`
  }, 'xは四角形の内角ではなく、辺を延長してできる外角。まず内角の和360°を使おう。');
}

// 三角形の一辺と、別頂点から出る半直線が平行
function qSideParallelTriangle(){
  const a=pick([50,55,60,65,70,75]);
  const b=pick([35,40,45,50,55,60]);
  const c=180-a-b;
  return prepareQuestion({
    label:`下の図で \\(AB\\mathrel{/\\mkern-5mu/}CE\\) のとき、∠\\(x\\) の大きさを求めなさい。`,
    fig:{type:'sideParallelTriangle',a,b,c},answer:a,unit:'°',answerText:a+'°',
    reviewLabel:`三角形＋平行な半直線`,
    hints:[`CE と AB は <b>平行</b>。ACを横切る1本の線として見よう。`,`∠\\(x\\) と ${a}° は、平行線にできる <b>錯角</b>だから等しい。`,`<b>\\(x=${a}^{\\circ}\\)</b>`],
    solution:`\\(AB\\mathrel{/\\mkern-5mu/}CE\\) より錯角が等しいので、\\(x=${a}°\\)`
  }, '三角形の内角を全部計算しなくても、ABとCEの平行に注目すると錯角で直接求められる。');
}

// 平行線の折れ線（差で求める型）
function qBrokenDifference(){
  const top=pick([20,25,30,35,40]);
  const x=pick([25,30,35,40,45,50]);
  const turn=top+x;
  return prepareQuestion({
    label:`下の図で \\(l\\mathrel{/\\mkern-5mu/}m\\) のとき、折れ線がつくる ∠\\(x\\) の大きさを求めなさい。`,
    fig:{type:'brokenDifference',top,turn,x},answer:x,unit:'°',answerText:x+'°',
    reviewLabel:`平行線の折れ線（差）`,
    hints:[`折れ点を通り、l・mに <b>平行な補助線</b>を引こう。`,`折れ点の ${turn}° は、上の ${top}° と \\(x\\) に分かれる。\\(${top}+x=${turn}\\)`,`\\(x=${turn}-${top}=${x}\\)　<b>\\(x=${x}^{\\circ}\\)</b>`],
    solution:`補助線と錯角より \\(${top}+x=${turn}\\)。したがって \\(x=${x}°\\)`
  }, '折れ角をそのまま足さず、補助線で上の角と下の角に分けて差を求めよう。');
}

// 平行線の折れ線（外角を含む回転型）
function qBrokenExterior(){
  const exterior=pick([120,125,130,135,140]);
  const x=pick([25,30,35,40,45,50]);
  const turn=x+180-exterior;
  return prepareQuestion({
    label:`下の図で \\(l\\mathrel{/\\mkern-5mu/}m\\) のとき、外角を使って ∠\\(x\\) の大きさを求めなさい。`,
    fig:{type:'brokenExterior',exterior,turn,x},answer:x,unit:'°',answerText:x+'°',
    reviewLabel:`平行線の折れ線（外角）`,
    hints:[`下の ${exterior}° と一直線になる角は \\(180°-${exterior}°\\) だよ。`,`折れ点の ${turn}° は、\\(x\\) と \\(180°-${exterior}°\\) の和。`,`\\(x=${turn}-(180-${exterior})=${x}\\)　<b>\\(x=${x}^{\\circ}\\)</b>`],
    solution:`下の内側の角は${180-exterior}°。よって \\(x=${turn}-${180-exterior}=${x}°\\)`
  }, '外角をそのまま使わず、まず一直線の角で内側の角に直そう。');
}

// 2本の平行線を横切る三角形＋外角
function qParallelTriangleBridge(){
  const base=pick([95,100,105,110]);
  const x=pick([30,35,40,45,50,55]);
  const exterior=base+x;
  return prepareQuestion({
    label:`下の図で \\(l\\mathrel{/\\mkern-5mu/}m\\) のとき、三角形の頂角 ∠\\(x\\) の大きさを求めなさい。`,
    fig:{type:'parallelTriangleBridge',base,exterior,x},answer:x,unit:'°',answerText:x+'°',
    reviewLabel:`平行線をまたぐ三角形`,
    hints:[`下の ${exterior}° から、平行線の性質で三角形の右下の角を求めよう。`,`右下の角は \\(180°-${exterior}°\\)。三角形の内角の和を使おう。`,`\\(x=180-${base}-(180-${exterior})=${x}\\)　<b>\\(x=${x}^{\\circ}\\)</b>`],
    solution:`右下の角は${180-exterior}°。内角の和より \\(x=${exterior}-${base}=${x}°\\)`
  }, '下の外角を、平行線で三角形の右下の内角へ移してから内角の和を使おう。');
}

// 3本の平行線＋2本の横断線
function qTripleParallelTransversals(){
  const a=pick([25,30,35,40,45,50]);
  const b=pick([25,30,35,40,45,50]);
  const x=a+b;
  return prepareQuestion({
    label:`3本の平行線 \\(l\\mathrel{/\\mkern-5mu/}m\\mathrel{/\\mkern-5mu/}n\\) に2本の直線が交わるとき、∠\\(x\\) を求めなさい。`,
    fig:{type:'tripleParallel',a,b,x},answer:x,unit:'°',answerText:x+'°',
    reviewLabel:`3本の平行線＋2本の横断線`,
    hints:[`中央の平行線 m によって、\\(x\\) を2つの角に分けて考えよう。`,`錯角により、\\(x\\) は ${a}° と ${b}° に分けられる。`,`\\(x=${a}+${b}=${x}\\)　<b>\\(x=${x}^{\\circ}\\)</b>`],
    solution:`交点を通る平行線と錯角より \\(x=${a}+${b}=${x}°\\)`
  }, '3本を一度に追わず、交点を通る平行線でxを2つの錯角に分けよう。');
}

/* ===================================================================
   図形描画
=================================================================== */
function drawFigure(ctx, S, fig){
  ctx.clearRect(0,0,S,S);
  ctx.fillStyle='#fbfcff'; ctx.fillRect(0,0,S,S);
  if(!fig) return;
  if(fig.type==='cross') drawCross(ctx,S,fig);
  else if(fig.type==='parallel') drawParallel(ctx,S,fig);
  else if(fig.type==='triangle') drawTriangle(ctx,S,fig);
  else if(fig.type==='bowtie') drawBowtie(ctx,S,fig);
  else if(fig.type==='boomerang') drawBoomerang(ctx,S,fig);
  else if(fig.type==='zigzag') drawZigzag(ctx,S,fig);
  else if(fig.type==='parallelTriangle') drawParallelTriangle(ctx,S,fig);
  else if(fig.type==='quadrilateralExterior') drawQuadrilateralExterior(ctx,S,fig);
  else if(fig.type==='sideParallelTriangle') drawSideParallelTriangle(ctx,S,fig);
  else if(fig.type==='brokenDifference') drawBrokenDifference(ctx,S,fig);
  else if(fig.type==='brokenExterior') drawBrokenExterior(ctx,S,fig);
  else if(fig.type==='parallelTriangleBridge') drawParallelTriangleBridge(ctx,S,fig);
  else if(fig.type==='tripleParallel') drawTripleParallel(ctx,S,fig);
}

// モデル座標の点群を S×S キャンバスに余白付きで等倍フィットする map を返す
function fitMap(pts, S, margin){
  const m=margin==null?40:margin;
  const xs=pts.map(p=>p.x), ys=pts.map(p=>p.y);
  const minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
  const sc=Math.min((S-2*m)/Math.max(maxX-minX,1e-6),(S-2*m)/Math.max(maxY-minY,1e-6));
  const ox=(S-(maxX-minX)*sc)/2, oy=(S-(maxY-minY)*sc)/2;
  return p=>({x:ox+(p.x-minX)*sc, y:oy+(p.y-minY)*sc});
}
function vinter(P,u,Q,v){
  const den=u.x*(-v.y)-u.y*(-v.x);
  if(Math.abs(den)<1e-9) throw new Error('図形を作れない角度の組み合わせです');
  const t=((Q.x-P.x)*(-v.y)-(Q.y-P.y)*(-v.x))/den;
  return {x:P.x+t*u.x,y:P.y+t*u.y};
}
function vunit(a,b){ const dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1; return {x:dx/l,y:dy/l}; }

function line(ctx,x1,y1,x2,y2,color,w,dash){
  ctx.save(); ctx.strokeStyle=color||COL_LINE; ctx.lineWidth=w||3; ctx.lineCap='round';
  if(dash) ctx.setLineDash(dash);
  ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke(); ctx.restore();
}
function dot(ctx,x,y,color){ ctx.save(); ctx.fillStyle=color||COL_LINE; ctx.beginPath(); ctx.arc(x,y,3.5,0,Math.PI*2); ctx.fill(); ctx.restore(); }
function txt(ctx,x,y,t,color,size,italic){
  ctx.save(); ctx.fillStyle=color||'#241f33';
  ctx.font=`${italic?'italic ':''}700 ${size||17}px Outfit, sans-serif`;
  ctx.textAlign='center'; ctx.textBaseline='middle';
  ctx.lineWidth=5; ctx.lineJoin='round'; ctx.strokeStyle='#fbfcff';
  ctx.strokeText(t,x,y); ctx.fillText(t,x,y); ctx.restore();
}
function parallelMark(ctx,x,y,color){
  line(ctx,x-8,y-7,x,y,color||COL_LINE,2);
  line(ctx,x,y,x-8,y+7,color||COL_LINE,2);
}
// 角の弧（canvas角 a1→a2[度]）＋ラベル
function arcDeg(ctx,V,a1,a2,r,text,color){
  const r1=D2R(a1), r2=D2R(a2);
  ctx.save(); ctx.strokeStyle=color; ctx.lineWidth=2.6;
  ctx.beginPath(); ctx.arc(V.x,V.y,r,r1,r2); ctx.stroke();
  const mid=D2R((a1+a2)/2);
  txt(ctx, V.x+(r+15)*Math.cos(mid), V.y+(r+15)*Math.sin(mid), text, color, text==='x'?18:15, text==='x');
  ctx.restore();
}
// 角の弧（2点方向、短いほう）
function arcCorner(ctx,V,P1,P2,r,text,color){
  let d1=Math.atan2(P1.y-V.y,P1.x-V.x), d2=Math.atan2(P2.y-V.y,P2.x-V.x);
  let diff=d2-d1; while(diff<=-Math.PI)diff+=2*Math.PI; while(diff>Math.PI)diff-=2*Math.PI;
  ctx.save(); ctx.strokeStyle=color; ctx.lineWidth=2.6;
  ctx.beginPath(); ctx.arc(V.x,V.y,r,d1,d1+diff,diff<0); ctx.stroke();
  const mid=d1+diff/2;
  txt(ctx, V.x+(r+15)*Math.cos(mid), V.y+(r+15)*Math.sin(mid), text, color, text==='x'?18:15, text==='x');
  ctx.restore();
}

function drawCross(ctx,S,fig){
  const O={x:S/2,y:S/2}, L=S*0.40, g=fig.g;
  // 横線
  line(ctx,O.x-L,O.y,O.x+L,O.y,COL_LINE,3);
  // 斜線（下向き角 g）
  const u={x:Math.cos(D2R(g)),y:Math.sin(D2R(g))};
  line(ctx,O.x-L*u.x,O.y-L*u.y,O.x+L*u.x,O.y+L*u.y,COL_LINE,3);
  dot(ctx,O.x,O.y);
  fig.marks.forEach((m,i)=>{ const b=wedgeBounds(m.wedge,g); arcDeg(ctx,O,b[0],b[1],26+(i?8:0),m.text,m.color); });
}

function drawParallel(ctx,S,fig){
  const g=fig.g, yT=S*0.30, yB=S*0.70, mL=S*0.10, mR=S*0.90;
  // 平行線 l, m
  line(ctx,mL,yT,mR,yT,COL_LINE,3);
  line(ctx,mL,yB,mR,yB,COL_LINE,3);
  parallelMark(ctx,mL+45,yT); parallelMark(ctx,mL+45,yB);
  txt(ctx,mR-6,yT-14,'l',COL_LINE,16,true);
  txt(ctx,mR-6,yB-14,'m',COL_LINE,16,true);
  // 横向き矢印（平行の印）
  // 透過線（transversal）：中心を通り、下向き角 g
  const M={x:S/2,y:S/2}, u={x:Math.cos(D2R(g)),y:Math.sin(D2R(g))};
  const tT=(yT-M.y)/u.y, tB=(yB-M.y)/u.y;
  const P={x:M.x+tT*u.x,y:yT}, Q={x:M.x+tB*u.x,y:yB};
  // 端を延長
  const ext=S*0.12;
  line(ctx,P.x-ext*u.x,P.y-ext*u.y,Q.x+ext*u.x,Q.y+ext*u.y,COL_LINE,3);
  txt(ctx,P.x-ext*u.x-4,P.y-ext*u.y-6,'n',COL_LINE,16,true);
  dot(ctx,P.x,P.y); dot(ctx,Q.x,Q.y);
  const pts={P,Q};
  fig.marks.forEach((m,i)=>{ const b=wedgeBounds(m.wedge,g); arcDeg(ctx,pts[m.pt],b[0],b[1],24,m.text,m.color); });
}

function drawTriangle(ctx,S,fig){
  // モデル座標（y下向き）で構築 → フィット
  const L=200, B0={x:0,y:0}, C0={x:L,y:0};
  const b=fig.b, c=fig.c;
  const ub={x:Math.cos(D2R(b)),y:-Math.sin(D2R(b))};
  const uc={x:-Math.cos(D2R(c)),y:-Math.sin(D2R(c))};
  const A0=vinter(B0,ub,C0,uc);
  // 外角の延長端も収集対象に
  const pts=[A0,B0,C0];
  let Pext=null;
  if(fig.ask.kind==='exterior'){
    const v0= fig.ask.vertex==='B'? B0 : C0;
    const other= fig.ask.vertex==='B'? C0 : B0;
    const d=vunit(other,v0);
    Pext={x:v0.x+d.x*L*0.45,y:v0.y+d.y*L*0.45}; pts.push(Pext);
  }
  const map=fitMap(pts,S,46);
  const A=map(A0),B=map(B0),C=map(C0);
  const V={A,B,C};
  line(ctx,A.x,A.y,B.x,B.y,COL_LINE,3);
  line(ctx,B.x,B.y,C.x,C.y,COL_LINE,3);
  line(ctx,C.x,C.y,A.x,A.y,COL_LINE,3);
  dot(ctx,A.x,A.y);dot(ctx,B.x,B.y);dot(ctx,C.x,C.y);
  txt(ctx,A.x,A.y-15,'A','#6b6280',14);
  txt(ctx,B.x-14,B.y+12,'B','#6b6280',14);
  txt(ctx,C.x+14,C.y+12,'C','#6b6280',14);
  const nb={A:[B,C],B:[A,C],C:[A,B]};
  (fig.shown||[]).forEach(s2=>{ const v=V[s2.vertex]; const ns=nb[s2.vertex]; arcCorner(ctx,v,ns[0],ns[1],22,s2.text,COL_KNOWN); });
  const av=fig.ask.vertex, v=V[av], ns=nb[av];
  if(fig.ask.kind==='interior'){
    arcCorner(ctx,v,ns[0],ns[1],22,'x',COL_ASK);
  } else {
    const P=map(Pext);
    line(ctx,v.x,v.y,P.x,P.y,COL_ASK,2.6,[5,3]);
    arcCorner(ctx,v,P,A,20,'x',COL_ASK);
  }
}

/* 蝶ネクタイ（X字） */
function drawBowtie(ctx,S,fig){
  const Aa=fig.A, Dd=fig.D, Bb=fig.B;
  // 上三角形 A,D,E をモデルで構築
  const w=200, A0={x:0,y:0}, D0={x:w,y:0};
  const uA={x:Math.cos(D2R(Aa)),y:Math.sin(D2R(Aa))};       // A から下向き右
  const uD={x:-Math.cos(D2R(Dd)),y:Math.sin(D2R(Dd))};      // D から下向き左
  const E0=vinter(A0,uA,D0,uD);
  const angE=180-Aa-Dd, angC=Aa+Dd-Bb;
  const d1=vunit(A0,E0), d2=vunit(D0,E0);                   // E から先（B,C方向）
  const EB=120, EC=EB*Math.sin(D2R(Bb))/Math.sin(D2R(angC));
  const B0={x:E0.x+d1.x*EB,y:E0.y+d1.y*EB};
  const C0={x:E0.x+d2.x*EC,y:E0.y+d2.y*EC};
  const map=fitMap([A0,D0,E0,B0,C0],S,46);
  const A=map(A0),D=map(D0),E=map(E0),B=map(B0),C=map(C0);
  line(ctx,A.x,A.y,B.x,B.y,COL_LINE,3);   // A-E-B
  line(ctx,D.x,D.y,C.x,C.y,COL_LINE,3);   // D-E-C
  line(ctx,A.x,A.y,D.x,D.y,COL_LINE,3);   // 上辺
  line(ctx,C.x,C.y,B.x,B.y,COL_LINE,3);   // 下辺
  [A,D,E,B,C].forEach(p=>dot(ctx,p.x,p.y));
  txt(ctx,A.x-13,A.y-6,'A','#6b6280',14); txt(ctx,D.x+13,D.y-6,'D','#6b6280',14);
  txt(ctx,E.x+14,E.y,'E','#6b6280',13);
  txt(ctx,B.x+13,B.y+6,'B','#6b6280',14); txt(ctx,C.x-13,C.y+6,'C','#6b6280',14);
  arcCorner(ctx,A,B,D,20,Aa+'°',COL_KNOWN);
  arcCorner(ctx,D,A,C,20,Dd+'°',COL_KNOWN);
  arcCorner(ctx,B,A,C,20,Bb+'°',COL_KNOWN);
  arcCorner(ctx,C,D,B,20,'x',COL_ASK);
}

/* ブーメラン（矢じり） */
function drawBoomerang(ctx,S,fig){
  const a=fig.a,b=fig.b,c=fig.c, x=a+b+c;
  const L=220, B0={x:0,y:0}, C0={x:L,y:0};       // 底の2頂点（左B,右C）
  const beta=b+(180-x)/2, gamma=c+(180-x)/2;     // ∠ABC, ∠ACB
  const dbc=(180-x)/2, dcb=(180-x)/2;            // ∠DBC, ∠DCB
  // A（頂点・上）
  const uAB={x:Math.cos(D2R(beta)),y:-Math.sin(D2R(beta))};
  const uAC={x:-Math.cos(D2R(gamma)),y:-Math.sin(D2R(gamma))};
  const A0=vinter(B0,uAB,C0,uAC);
  // D（へこみ・上だが A より下）
  const uDB={x:Math.cos(D2R(dbc)),y:-Math.sin(D2R(dbc))};
  const uDC={x:-Math.cos(D2R(dcb)),y:-Math.sin(D2R(dcb))};
  const D0=vinter(B0,uDB,C0,uDC);
  const map=fitMap([A0,B0,C0,D0],S,46);
  const A=map(A0),B=map(B0),C=map(C0),D=map(D0);
  line(ctx,A.x,A.y,B.x,B.y,COL_LINE,3);   // 外辺 左
  line(ctx,A.x,A.y,C.x,C.y,COL_LINE,3);   // 外辺 右
  line(ctx,B.x,B.y,D.x,D.y,COL_LINE,3);   // へこみ 左
  line(ctx,C.x,C.y,D.x,D.y,COL_LINE,3);   // へこみ 右
  [A,B,C,D].forEach(p=>dot(ctx,p.x,p.y));
  txt(ctx,A.x,A.y-14,'A','#6b6280',14);
  txt(ctx,B.x-14,B.y+10,'B','#6b6280',14);
  txt(ctx,C.x+14,C.y+10,'C','#6b6280',14);
  txt(ctx,D.x,D.y+16,'D','#6b6280',14);
  arcCorner(ctx,A,B,C,20,a+'°',COL_KNOWN);
  arcCorner(ctx,B,A,D,18,b+'°',COL_KNOWN);
  arcCorner(ctx,C,D,A,18,c+'°',COL_KNOWN);
  arcCorner(ctx,D,B,C,16,'x',COL_ASK);
}

/* 平行線の折れ線（ホチキス型） */
function drawZigzag(ctx,S,fig){
  const al=fig.al, be=fig.be;
  const topY=0, botY=200, Q={x:0,y:100};
  const Lp=(Q.y-topY)/Math.sin(D2R(al));
  const Lr=(botY-Q.y)/Math.sin(D2R(be));
  const P={x:Q.x+Lp*Math.cos(D2R(al)), y:Q.y-Lp*Math.sin(D2R(al))};   // l 上
  const R={x:Q.x+Lr*Math.cos(D2R(be)), y:Q.y+Lr*Math.sin(D2R(be))};   // m 上
  const lx0=Math.min(P.x,Q.x,R.x)-60, lx1=Math.max(P.x,Q.x,R.x)+60;
  const map=fitMap([{x:lx0,y:topY},{x:lx1,y:topY},{x:lx0,y:botY},{x:lx1,y:botY},Q],S,44);
  const mP=map(P), mQ=map(Q), mR=map(R);
  const lL=map({x:lx0,y:topY}), lR=map({x:lx1,y:topY}), mL=map({x:lx0,y:botY}), mR2=map({x:lx1,y:botY});
  line(ctx,lL.x,lL.y,lR.x,lR.y,COL_LINE,3);     // l
  line(ctx,mL.x,mL.y,mR2.x,mR2.y,COL_LINE,3);   // m
  parallelMark(ctx,lL.x+38,lL.y); parallelMark(ctx,mL.x+38,mL.y);
  txt(ctx,lR.x-8,lL.y-12,'l',COL_LINE,16,true);
  txt(ctx,mR2.x-8,mL.y-12,'m',COL_LINE,16,true);
  line(ctx,mP.x,mP.y,mQ.x,mQ.y,COL_LINE,3);
  line(ctx,mQ.x,mQ.y,mR.x,mR.y,COL_LINE,3);
  [mP,mQ,mR].forEach(p=>dot(ctx,p.x,p.y));
  // 角：P で l と PQ（=al）, R で m と RQ（=be）, Q で x
  arcCorner(ctx,mP,lL,mQ,18,al+'°',COL_KNOWN);
  arcCorner(ctx,mR,mQ,mL,18,be+'°',COL_KNOWN);
  arcCorner(ctx,mQ,mP,mR,20,'x',COL_ASK);
}

/* 平行線＋三角形 */
function drawParallelTriangle(ctx,S,fig){
  const L=200, B0={x:0,y:0}, C0={x:L,y:0};
  const ub={x:Math.cos(D2R(fig.b)),y:-Math.sin(D2R(fig.b))};
  const uc={x:-Math.cos(D2R(fig.c)),y:-Math.sin(D2R(fig.c))};
  const A0=vinter(B0,ub,C0,uc);
  const left=Math.min(-55,A0.x-90), right=Math.max(L+55,A0.x+90);
  const lL0={x:left,y:A0.y},lR0={x:right,y:A0.y};
  const mL0={x:left,y:0},mR0={x:right,y:0};
  const map=fitMap([lL0,lR0,mL0,mR0,A0,B0,C0],S,42);
  const A=map(A0),B=map(B0),C=map(C0),lL=map(lL0),lR=map(lR0),mL=map(mL0),mR=map(mR0);
  line(ctx,lL.x,lL.y,lR.x,lR.y,COL_LINE,3);
  line(ctx,mL.x,mL.y,mR.x,mR.y,COL_LINE,3);
  parallelMark(ctx,lR.x-45,lL.y); parallelMark(ctx,mR.x-45,mL.y);
  line(ctx,A.x,A.y,B.x,B.y,COL_LINE,3);
  line(ctx,A.x,A.y,C.x,C.y,COL_LINE,3);
  [A,B,C].forEach(p=>dot(ctx,p.x,p.y));
  txt(ctx,lR.x-8,lR.y-14,'l',COL_LINE,16,true);
  txt(ctx,mR.x-8,mR.y-14,'m',COL_LINE,16,true);
  txt(ctx,A.x,A.y-14,'A','#6b6280',14);
  txt(ctx,B.x-13,B.y+12,'B','#6b6280',14);
  txt(ctx,C.x+13,C.y+12,'C','#6b6280',14);
  arcCorner(ctx,A,lL,B,18,fig.b+'°',COL_KNOWN);
  if(fig.mode==='exterior'){
    arcCorner(ctx,A,B,C,25,fig.a+'°',COL_KNOWN);
    arcCorner(ctx,C,A,mR,20,'x',COL_ASK);
  }else{
    arcCorner(ctx,C,A,B,18,fig.c+'°',COL_KNOWN);
    arcCorner(ctx,A,B,C,25,'x',COL_ASK);
  }
}

/* 四角形＋外角（等脚台形） */
function drawQuadrilateralExterior(ctx,S,fig){
  const W=240,H=130,off=H/Math.tan(D2R(fig.p));
  const A0={x:0,y:H},B0={x:W,y:H},C0={x:W-off,y:0},D0={x:off,y:0};
  const E0={x:D0.x-95,y:0};
  const map=fitMap([A0,B0,C0,D0,E0],S,44);
  const A=map(A0),B=map(B0),C=map(C0),D=map(D0),E=map(E0);
  line(ctx,A.x,A.y,B.x,B.y,COL_LINE,3);
  line(ctx,B.x,B.y,C.x,C.y,COL_LINE,3);
  line(ctx,C.x,C.y,D.x,D.y,COL_LINE,3);
  line(ctx,D.x,D.y,A.x,A.y,COL_LINE,3);
  line(ctx,D.x,D.y,E.x,E.y,COL_LINE,2.6,[6,4]);
  [A,B,C,D].forEach(p=>dot(ctx,p.x,p.y));
  txt(ctx,A.x-13,A.y+10,'A','#6b6280',14);
  txt(ctx,B.x+13,B.y+10,'B','#6b6280',14);
  txt(ctx,C.x+12,C.y-10,'C','#6b6280',14);
  txt(ctx,D.x,D.y-14,'D','#6b6280',14);
  arcCorner(ctx,A,B,D,20,fig.p+'°',COL_KNOWN);
  arcCorner(ctx,B,C,A,20,fig.p+'°',COL_KNOWN);
  arcCorner(ctx,C,D,B,20,fig.top+'°',COL_KNOWN);
  arcCorner(ctx,D,E,A,20,'x',COL_ASK);
}

function segmentParallelMark(ctx,P,Q){
  const u=vunit(P,Q), n={x:-u.y,y:u.x}, c={x:(P.x+Q.x)/2,y:(P.y+Q.y)/2};
  [-4,4].forEach(k=>line(ctx,c.x+u.x*k-n.x*6,c.y+u.y*k-n.y*6,c.x+u.x*k+n.x*6,c.y+u.y*k+n.y*6,COL_LINE,1.8));
}

/* 三角形＋平行な半直線 */
function drawSideParallelTriangle(ctx,S,fig){
  const B0={x:0,y:0},C0={x:200,y:0};
  const ub={x:Math.cos(D2R(fig.b)),y:-Math.sin(D2R(fig.b))};
  const uc={x:-Math.cos(D2R(fig.c)),y:-Math.sin(D2R(fig.c))};
  const A0=vinter(B0,ub,C0,uc), E0={x:C0.x+ub.x*115,y:C0.y+ub.y*115};
  const map=fitMap([A0,B0,C0,E0],S,44),A=map(A0),B=map(B0),C=map(C0),E=map(E0);
  line(ctx,A.x,A.y,B.x,B.y,COL_LINE,3); line(ctx,B.x,B.y,C.x,C.y,COL_LINE,3); line(ctx,C.x,C.y,A.x,A.y,COL_LINE,3); line(ctx,C.x,C.y,E.x,E.y,COL_LINE,3);
  [A,B,C,E].forEach(p=>dot(ctx,p.x,p.y)); segmentParallelMark(ctx,A,B); segmentParallelMark(ctx,C,E);
  txt(ctx,A.x,A.y-14,'A','#6b6280',14);txt(ctx,B.x-13,B.y+12,'B','#6b6280',14);txt(ctx,C.x,C.y+14,'C','#6b6280',14);txt(ctx,E.x+12,E.y-8,'E','#6b6280',14);
  arcCorner(ctx,A,B,C,22,fig.a+'°',COL_KNOWN); arcCorner(ctx,B,C,A,20,fig.b+'°',COL_KNOWN); arcCorner(ctx,C,A,E,22,'x',COL_ASK);
}

/* 平行線の折れ線（差） */
function drawBrokenDifference(ctx,S,fig){
  const V0={x:0,y:100}, P0={x:100/Math.tan(D2R(fig.top)),y:0}, Q0={x:100/Math.tan(D2R(fig.x)),y:200};
  const left=-65,right=Math.max(P0.x,Q0.x)+65;
  const map=fitMap([{x:left,y:0},{x:right,y:0},{x:left,y:200},{x:right,y:200},V0,P0,Q0],S,44);
  const V=map(V0),P=map(P0),Q=map(Q0),lL=map({x:left,y:0}),lR=map({x:right,y:0}),mL=map({x:left,y:200}),mR=map({x:right,y:200});
  line(ctx,lL.x,lL.y,lR.x,lR.y,COL_LINE,3);line(ctx,mL.x,mL.y,mR.x,mR.y,COL_LINE,3);parallelMark(ctx,lL.x+35,lL.y);parallelMark(ctx,mL.x+35,mL.y);
  line(ctx,P.x,P.y,V.x,V.y,COL_LINE,3);line(ctx,V.x,V.y,Q.x,Q.y,COL_LINE,3);[P,V,Q].forEach(p=>dot(ctx,p.x,p.y));
  txt(ctx,lR.x-8,lR.y-13,'l',COL_LINE,16,true);txt(ctx,mR.x-8,mR.y-13,'m',COL_LINE,16,true);
  arcCorner(ctx,P,lL,V,18,fig.top+'°',COL_KNOWN);arcCorner(ctx,V,P,Q,22,fig.turn+'°',COL_KNOWN);arcCorner(ctx,Q,V,mL,18,'x',COL_ASK);
}

/* 平行線の折れ線（外角） */
function drawBrokenExterior(ctx,S,fig){
  const delta=180-fig.exterior,V0={x:0,y:100};
  const up={x:Math.cos(D2R(-fig.x)),y:Math.sin(D2R(-fig.x))},down={x:Math.cos(D2R(delta)),y:Math.sin(D2R(delta))};
  const P0={x:V0.x+up.x*(-100/up.y),y:0},Q0={x:V0.x+down.x*(100/down.y),y:200};
  const P20={x:P0.x+up.x*55,y:P0.y+up.y*55},Q20={x:Q0.x+down.x*55,y:Q0.y+down.y*55};
  const left=-70,right=Math.max(P20.x,Q20.x)+70;
  const map=fitMap([{x:left,y:0},{x:right,y:0},{x:left,y:200},{x:right,y:200},V0,P20,Q20],S,42);
  const V=map(V0),P=map(P0),Q=map(Q0),P2=map(P20),Q2=map(Q20),lL=map({x:left,y:0}),lR=map({x:right,y:0}),mL=map({x:left,y:200}),mR=map({x:right,y:200});
  line(ctx,lL.x,lL.y,lR.x,lR.y,COL_LINE,3);line(ctx,mL.x,mL.y,mR.x,mR.y,COL_LINE,3);parallelMark(ctx,lL.x+35,lL.y);parallelMark(ctx,mL.x+35,mL.y);
  line(ctx,V.x,V.y,P2.x,P2.y,COL_LINE,3);line(ctx,V.x,V.y,Q2.x,Q2.y,COL_LINE,3);[P,V,Q].forEach(p=>dot(ctx,p.x,p.y));
  txt(ctx,lL.x+8,lL.y-13,'l',COL_LINE,16,true);txt(ctx,mL.x+8,mL.y-13,'m',COL_LINE,16,true);
  arcCorner(ctx,P,lR,P2,18,'x',COL_ASK);arcCorner(ctx,V,P,Q,22,fig.turn+'°',COL_KNOWN);arcCorner(ctx,Q,Q2,mL,18,fig.exterior+'°',COL_KNOWN);
}

/* 平行線をまたぐ三角形 */
function drawParallelTriangleBridge(ctx,S,fig){
  const B0={x:0,y:0},C0={x:145,y:0};
  const ub={x:Math.cos(D2R(-fig.base)),y:Math.sin(D2R(-fig.base))},uc={x:Math.cos(D2R(-fig.exterior)),y:Math.sin(D2R(-fig.exterior))};
  const A0=vinter(B0,ub,C0,uc), down={x:-uc.x,y:-uc.y},D0={x:C0.x+down.x*(190/down.y),y:190};
  const left=Math.min(A0.x,D0.x)-60,right=Math.max(C0.x,D0.x)+60;
  const map=fitMap([{x:left,y:0},{x:right,y:0},{x:left,y:190},{x:right,y:190},A0,B0,C0,D0],S,42);
  const A=map(A0),B=map(B0),C=map(C0),D=map(D0),lL=map({x:left,y:0}),lR=map({x:right,y:0}),mL=map({x:left,y:190}),mR=map({x:right,y:190});
  line(ctx,lL.x,lL.y,lR.x,lR.y,COL_LINE,3);line(ctx,mL.x,mL.y,mR.x,mR.y,COL_LINE,3);parallelMark(ctx,lR.x-38,lR.y);parallelMark(ctx,mR.x-38,mR.y);
  line(ctx,A.x,A.y,B.x,B.y,COL_LINE,3);line(ctx,A.x,A.y,D.x,D.y,COL_LINE,3);[A,B,C,D].forEach(p=>dot(ctx,p.x,p.y));
  txt(ctx,lR.x-8,lR.y-13,'l',COL_LINE,16,true);txt(ctx,mR.x-8,mR.y-13,'m',COL_LINE,16,true);
  arcCorner(ctx,B,C,A,20,fig.base+'°',COL_KNOWN);arcCorner(ctx,D,C,mR,18,fig.exterior+'°',COL_KNOWN);arcCorner(ctx,A,B,C,22,'x',COL_ASK);
}

/* 3本の平行線＋2本の横断線 */
function drawTripleParallel(ctx,S,fig){
  const O0={x:0,y:130},d1={x:Math.cos(D2R(fig.a)),y:Math.sin(D2R(fig.a))},d2={x:Math.cos(D2R(180-fig.b)),y:Math.sin(D2R(180-fig.b))};
  const atY=(d,y)=>({x:O0.x+d.x*((y-O0.y)/d.y),y});
  const P0=atY(d1,0),R0=atY(d2,260),A0=atY(d1,260),B0=atY(d2,0),left=Math.min(P0.x,R0.x,A0.x,B0.x)-55,right=Math.max(P0.x,R0.x,A0.x,B0.x)+55;
  const map=fitMap([{x:left,y:0},{x:right,y:260},P0,R0,A0,B0,O0],S,40),O=map(O0),P=map(P0),R=map(R0),A=map(A0),B=map(B0);
  const ys=[0,130,260].map(y=>({L:map({x:left,y}),R:map({x:right,y})}));
  ys.forEach((v,i)=>{line(ctx,v.L.x,v.L.y,v.R.x,v.R.y,COL_LINE,3);parallelMark(ctx,v.R.x-35,v.R.y);txt(ctx,v.R.x-7,v.R.y-12,['l','m','n'][i],COL_LINE,15,true)});
  line(ctx,P.x,P.y,A.x,A.y,COL_LINE,3);line(ctx,B.x,B.y,R.x,R.y,COL_LINE,3);[P,R,O].forEach(p=>dot(ctx,p.x,p.y));
  arcCorner(ctx,P,ys[0].R,A,17,fig.a+'°',COL_KNOWN);arcCorner(ctx,R,B,ys[2].R,17,fig.b+'°',COL_KNOWN);arcCorner(ctx,O,A,B,22,'x',COL_ASK);
}
