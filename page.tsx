"use client";

import { useEffect, useMemo, useState } from "react";

const chapters = [
  {n:1,icon:"⚖",title:"會計恆等式",sub:"先搞懂錢從哪裡來、用到哪裡去",tag:"基礎地基",color:"sage"},
  {n:2,icon:"⇄",title:"借貸法則",sub:"借是左、貸是右，不等於借錢還錢",tag:"分錄核心",color:"orange"},
  {n:3,icon:"✓",title:"調整與結帳",sub:"把收入費用放回正確的期間",tag:"會計循環",color:"gold"},
  {n:4,icon:"♧",title:"股權投資",sub:"持股比例決定財報處理方式",tag:"投資判讀",color:"green"},
  {n:5,icon:"↗",title:"損益與 EPS",sub:"獲利怎麼來？一股能分到多少？",tag:"績效衡量",color:"orange"},
  {n:6,icon:"▥",title:"財報分析",sub:"用比率替企業做一場健康檢查",tag:"實戰應用",color:"sage"},
];

const quiz = [
  {q:"公司用現金 10 萬元買設備，會計恆等式怎麼變？",opts:["資產總額增加 10 萬","資產內部一增一減","負債增加 10 萬"],a:1,why:"設備增加、現金減少，都是資產內部移動，因此資產總額不變。"},
  {q:"資產增加時，通常記在哪一方？",opts:["借方（左邊）","貸方（右邊）","看老闆心情"],a:0,why:"資產增加記借方；負債、權益、收入增加通常記貸方。"},
  {q:"已完成服務但客戶下月才付款，本月要認列收入嗎？",opts:["不用，收到錢再說","要，採應計基礎","年底再決定"],a:1,why:"應計基礎看收入是否已賺得，不以現金收付時間決定。"},
  {q:"持股未達 20%，通常採用哪一類處理？",opts:["公允價值法","權益法","直接合併"],a:0,why:"通常未達 20% 不具重大影響，採公允價值衡量；仍須注意實際影響力。"},
  {q:"計算基本 EPS 時，OCI 是否直接列入分子？",opts:["是","否","只有股價上漲時"],a:1,why:"EPS 以歸屬普通股股東的本期淨利為基礎，不直接納入 OCI。"},
  {q:"流動比率主要觀察什麼？",opts:["短期償債能力","每股市價","董事長持股"],a:0,why:"流動比率＝流動資產÷流動負債，衡量短期清償能力。"},
];

export default function Home(){
 const [active,setActive]=useState(0); const [done,setDone]=useState<number[]>([]); const [answers,setAnswers]=useState<Record<number,number>>({});
 const [assets,setAssets]=useState(100); const [liab,setLiab]=useState(40); const [epsProfit,setEpsProfit]=useState(120); const [shares,setShares]=useState(30);
 useEffect(()=>{try{setDone(JSON.parse(localStorage.getItem("acct-done")||"[]"))}catch{}},[]);
 const complete=(n:number)=>{const next=[...new Set([...done,n])];setDone(next);localStorage.setItem("acct-done",JSON.stringify(next))};
 const score=useMemo(()=>quiz.filter((x,i)=>answers[i]===x.a).length,[answers]);
 const scroll=(id:string)=>document.getElementById(id)?.scrollIntoView({behavior:"smooth"});
 return <main>
  <header><a className="brand" onClick={()=>scroll("top")}><span>▣</span> 會計小白互動學院</a><nav><button onClick={()=>scroll("map")}>課程地圖</button><button onClick={()=>scroll("lab")}>互動練習</button><button onClick={()=>scroll("quiz")}>小測驗</button></nav><div className="streak">🔥 完成 {done.length}/6</div></header>
  <section className="hero" id="top"><div className="hero-copy"><p className="eyebrow">115 管研 · LAWRENCE 的會計重修室</p><h1>會計不用硬背，<br/><em>看懂錢的移動</em>就會了。</h1><p className="lead">從借貸法則到財報分析，把六章課程拆成生活故事、互動計算與立即回饋。每天 15 分鐘，慢慢把霧撥開。</p><button className="primary" onClick={()=>scroll("map")}>▶ 開始第一關</button><div className="promise"><span>☺ 情境式練習</span><span>◎ 循序漸進</span><span>✿ 即時回饋</span></div></div>
   <div className="notebook"><span className="clip">⌇</span><p className="tab">今天先記這個</p><h2>資產 <b>=</b> 負債 ＋ 權益</h2><div className="equation"><div><strong>資產</strong><small>錢用在哪裡</small><i>現金、設備</i></div><b>=</b><div><strong>負債</strong><small>向別人借的</small><i>銀行借款</i></div><b>＋</b><div><strong>權益</strong><small>股東自己的</small><i>股本、盈餘</i></div></div><p className="note">💡 把公司想成一杯珍奶：杯子裡所有配料是「資產」，買配料的錢不是借來的，就是老闆投入的。</p></div>
  </section>
  <section className="map" id="map"><div className="section-title"><div><p>YOUR LEARNING PATH</p><h2>六關課程地圖</h2></div><div className="progress"><b>{done.length}/6</b><span><i style={{width:`${done.length/6*100}%`}}/></span></div></div><div className="chapter-grid">{chapters.map((c,i)=><button key={c.n} className={`chapter ${active===i?"active":""} ${done.includes(c.n)?"done":""}`} onClick={()=>{setActive(i);scroll("lesson")}}><span className="num">{done.includes(c.n)?"✓":c.n}</span><i className={`ico ${c.color}`}>{c.icon}</i><small>{c.tag}</small><h3>{c.title}</h3><p>{c.sub}</p><b>開始學習 →</b></button>)}</div></section>
  <section className="lesson" id="lesson"><aside><p>第 {active+1} 關</p><h2>{chapters[active].title}</h2><div className="steps"><span className="on">1 先懂概念</span><span>2 動手算算</span><span>3 完成測驗</span></div></aside><article>{active===0&&<><label>一句話搞懂</label><h2>資產是「錢去了哪裡」；負債與權益是「錢從哪裡來」。</h2><div className="story">🧋 你拿自己的 60 元、跟同學借 40 元，買了一杯 100 元珍奶。<br/><b>珍奶 100（資產）＝借款 40（負債）＋自己的錢 60（權益）</b></div><h3>移動滑桿，看看等式如何自己平衡</h3><div className="sliders"><label>資產 <b>{assets} 萬</b><input type="range" min="0" max="200" value={assets} onChange={e=>setAssets(+e.target.value)}/></label><label>負債 <b>{liab} 萬</b><input type="range" min="0" max={assets} value={Math.min(liab,assets)} onChange={e=>setLiab(+e.target.value)}/></label></div><div className="result">權益＝資產－負債＝<strong>{assets-Math.min(liab,assets)} 萬</strong></div></>}
  {active===1&&<><label>借貸不是借錢還錢</label><h2>借方只代表左邊，貸方只代表右邊。</h2><div className="dc"><div><h3>借方 Debit</h3><p>資產增加 ↑</p><p>費用增加 ↑</p></div><div><h3>貸方 Credit</h3><p>負債增加 ↑</p><p>權益、收入增加 ↑</p></div></div><div className="story">公司用現金 10 萬買設備：<b>借：設備 10 萬／貸：現金 10 萬</b>。一項資產增加、另一項資產減少。</div></>}
  {active===2&&<><label>會計的期末大掃除</label><h2>調整是歸對期間；結帳是把暫時帳戶歸零。</h2><div className="cycle"><span>交易</span>→<span>分錄</span>→<span>過帳</span>→<span>試算</span>→<span>調整</span>→<span>財報</span>→<span>結帳</span></div><div className="story">12 月已使用電費但 1 月才繳：12 月仍要認列<b>水電費用與應付費用</b>，這就是應計基礎。</div></>}
  {active===3&&<><label>先看影響力，再選方法</label><h2>持股比例是線索，實際控制與影響力才是核心。</h2><table><tbody><tr><th>通常持股</th><th>關係</th><th>常見處理</th></tr><tr><td>未達 20%</td><td>無重大影響</td><td>FVPL／指定 FVOCI</td></tr><tr><td>20%～50%</td><td>重大影響</td><td>權益法</td></tr><tr><td>超過 50%</td><td>控制</td><td>合併財報</td></tr></tbody></table><p className="tip">提醒：比例只是一般判斷，不是唯一標準。</p></>}
  {active===4&&<><label>別只看公司賺多少</label><h2>EPS 告訴你：每一股普通股能分到多少盈餘。</h2><div className="formula">EPS ＝（歸屬普通股淨利－特別股股利）÷ 加權平均流通股數</div><div className="sliders"><label>淨利 <b>{epsProfit} 億</b><input type="range" min="0" max="500" value={epsProfit} onChange={e=>setEpsProfit(+e.target.value)}/></label><label>股數 <b>{shares} 億股</b><input type="range" min="1" max="100" value={shares} onChange={e=>setShares(+e.target.value)}/></label></div><div className="result">簡化 EPS＝<strong>{(epsProfit/shares).toFixed(2)} 元</strong></div><p className="tip">OCI 不直接進入 EPS；股票股利會增加股數，可能稀釋 EPS。</p></>}
  {active===5&&<><label>企業健康檢查表</label><h2>不要迷信單一比率，要跨年度、同產業一起比較。</h2><div className="ratios"><div><b>流動比率</b><span>流動資產 ÷ 流動負債</span><small>短期償債</small></div><div><b>ROA</b><span>淨利 ÷ 平均資產</span><small>資產效率</small></div><div><b>ROE</b><span>淨利 ÷ 平均權益</span><small>股東報酬</small></div><div><b>負債比率</b><span>總負債 ÷ 總資產</span><small>財務風險</small></div></div></>}
  <button className="complete" onClick={()=>complete(active+1)}>{done.includes(active+1)?"✓ 本關已完成":"完成本關，點亮進度"}</button></article></section>
  <section className="lab" id="lab"><p className="eyebrow">MINI LAB</p><h2>三秒借貸判斷器</h2><p>先判斷科目類別，再看增加或減少。這比死背快得多。</p><div className="rule-grid"><div><h3>資產、費用</h3><b>增加 → 借方</b><span>減少 → 貸方</span></div><div><h3>負債、權益、收入</h3><b>增加 → 貸方</b><span>減少 → 借方</span></div></div><details><summary>生活題：答應請飲料但尚未付款，怎麼看？</summary><p>若飲料已交付，你已發生義務：<b>借記相關費用、貸記應付帳款（負債）</b>。只是口頭說「改天請」且尚未形成可衡量交易，通常還不入帳。</p></details></section>
  <section className="quiz" id="quiz"><div><p className="eyebrow">QUICK CHECK</p><h2>六題小白畢業測驗</h2><p>答錯不是失敗，是幫大腦找到還沒接好的那條線。</p><div className="score"><strong>{score}</strong><span>/ 6<br/>目前答對</span></div></div><div>{quiz.map((q,i)=><article key={q.q}><h3>{i+1}. {q.q}</h3><div>{q.opts.map((o,j)=><button className={answers[i]===j?(j===q.a?"correct":"wrong"):""} onClick={()=>setAnswers({...answers,[i]:j})} key={o}>{o}</button>)}</div>{answers[i]!==undefined&&<p className="feedback">{answers[i]===q.a?"答對了！":"再想一下。"} {q.why}</p>}</article>)}</div></section>
  <footer><b>會計小白互動學院</b><p>依據 NTUST EMBA 會計學六章教材設計 · 115 管研 Lawrence</p><button onClick={()=>{localStorage.removeItem("acct-done");setDone([]);setAnswers({})}}>重新開始學習</button></footer>
 </main>
}
