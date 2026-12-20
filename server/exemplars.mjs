// exemplars: 一个"水准参照"成品（不是模板，只抄结构节奏，内容必须换成本次需求）。
// 故意做成单文件、无外链、无 emoji、单主色，作为 BUILDER 的成像基准注入。

export const EXEMPLAR_LANDING = `<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>示例：校庆开放日</title>
<style>
:root{
  --bg:#F2F2F7; --surface:#FFFFFF; --line:rgba(60,60,67,.18);
  --ink:#000; --ink2:rgba(60,60,67,.6); --accent:#0071E3; --accentSoft:rgba(0,113,227,.1);
  --r:12px; --r-card:18px; --r-lg:24px;
}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:400 17px/1.5 -apple-system,BlinkMacSystemFont,"SF Pro Text","PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
.wrap{max-width:1080px;margin:0 auto;padding:0 20px 64px}
.nav{display:flex;align-items:center;justify-content:space-between;height:56px;border-bottom:1px solid var(--line)}
.nav b{font-size:17px;letter-spacing:-.01em}
.nav nav{display:flex;gap:20px;font-size:15px;color:var(--ink2)}
.nav nav a{color:inherit;text-decoration:none}
.nav nav a:last-child{color:var(--accent);font-weight:600}
.hero{padding:48px 0 8px;display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:40px;align-items:end}
.kicker{font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:var(--ink2);margin-bottom:12px}
.hero h1{margin:0;font-size:52px;line-height:1.06;letter-spacing:-.03em;font-weight:700}
.hero h1 em{font-style:normal;color:var(--accent)}
.lead{margin:16px 0 24px;font-size:19px;line-height:1.6;color:var(--ink2);max-width:34ch}
.cta{display:inline-flex;align-items:center;gap:10px;height:50px;padding:0 24px;border:0;border-radius:var(--r);
  background:var(--accent);color:#fff;font:600 17px/1 inherit;cursor:pointer}
.cta:active{transform:scale(.985)}
.meta{display:flex;gap:28px;margin-top:28px;padding-top:20px;border-top:1px solid var(--line);font-size:15px;color:var(--ink2)}
.meta b{display:block;color:var(--ink);font-size:20px;font-weight:600;margin-bottom:2px}
.board{background:var(--surface);border-radius:var(--r-lg);padding:24px;box-shadow:0 1px 2px rgba(0,0,0,.05)}
.board h2{margin:0 0 4px;font-size:17px;font-weight:600}
.board p{margin:0 0 18px;font-size:15px;color:var(--ink2)}
.bar{height:8px;border-radius:4px;background:rgba(60,60,67,.12);overflow:hidden}
.bar i{display:block;height:100%;width:78%;background:var(--accent);border-radius:4px}
.board .num{margin-top:12px;font-size:34px;font-weight:700;letter-spacing:-.02em}
.board .num span{font-size:15px;font-weight:400;color:var(--ink2);letter-spacing:0;margin-left:6px}
section{margin-top:56px}
.head{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:20px}
.head h2{margin:0;font-size:28px;letter-spacing:-.02em;font-weight:650}
.head span{font-size:15px;color:var(--ink2)}
.days{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.day{background:var(--surface);border-radius:var(--r-card);padding:20px}
.day h3{margin:0 0 16px;font-size:15px;color:var(--ink2);font-weight:500}
.day h3 b{display:block;color:var(--ink);font-size:22px;font-weight:650;margin-top:4px}
.slot{display:grid;grid-template-columns:46px minmax(0,1fr);gap:12px;padding:12px 0;border-top:1px solid var(--line);font-size:15px}
.slot time{color:var(--accent);font-weight:600}
.slot b{display:block;font-weight:600}
.slot span{color:var(--ink2);font-size:13.5px}
.people{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.person{display:flex;gap:14px;align-items:center;background:var(--surface);border-radius:var(--r-card);padding:16px 18px}
.avatar{width:48px;height:48px;border-radius:50%;background:var(--accentSoft);color:var(--accent);
  display:grid;place-items:center;font-weight:600;font-size:17px;flex:0 0 auto}
.person b{display:block;font-size:16px}
.person span{font-size:13.5px;color:var(--ink2)}
.form{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;background:var(--surface);border-radius:var(--r-lg);padding:24px}
.field{display:flex;flex-direction:column;gap:8px}
.field label{font-size:13.5px;color:var(--ink2)}
.field input,.field select{height:48px;border:1px solid var(--line);border-radius:var(--r);padding:0 14px;
  font:inherit;font-size:16px;background:var(--bg);color:inherit}
.field input:focus{outline:2px solid var(--accent);outline-offset:1px;border-color:transparent}
.wide{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;gap:16px;margin-top:4px}
.wide small{font-size:13.5px;color:var(--ink2)}
footer{margin-top:56px;padding-top:20px;border-top:1px solid var(--line);display:flex;justify-content:space-between;font-size:13.5px;color:var(--ink2)}
@media(max-width:900px){
  .hero{grid-template-columns:1fr;gap:24px}.hero h1{font-size:36px}
  .days,.people,.form{grid-template-columns:1fr}
  section{margin-top:40px}.head h2{font-size:24px}
}
</style></head>
<body>
<div class="wrap">
  <header class="nav"><b>校庆开放日</b><nav><a href="#days">日程</a><a href="#people">讲者</a><a href="#sign">报名</a></nav></header>

  <section class="hero">
    <div>
      <div class="kicker">2026 · 10 月 18 日</div>
      <h1>一天走完<em>三种实验</em>，把课堂交给你</h1>
      <p class="lead">27 个开放环节、4 位校友讲者，现场按场次进场。名额 320，已报 249。</p>
      <button class="cta" type="button" id="hero-sign">占一个名额 →</button>
      <div class="meta">
        <div><b>27</b>开放环节</div><div><b>4</b>校友讲者</div><div><b>320</b>现场名额</div>
      </div>
    </div>
    <aside class="board">
      <h2>报名进度</h2><p>按场次分开放，报满即止</p>
      <div class="bar"><i></i></div>
      <div class="num">249<span>/ 320 席</span></div>
    </aside>
  </section>

  <section id="days">
    <div class="head"><h2>三天日程</h2><span>点场次可查看地点</span></div>
    <div class="days">
      <article class="day"><h3>第 1 天 <b>10·18</b></h3>
        <div class="slot"><time>09:00</time><div><b>开幕式</b><span>礼堂 · 全体</span></div></div>
        <div class="slot"><time>10:30</time><div><b>物理实验开放</b><span>实验楼 3F · 30 人</span></div></div>
        <div class="slot"><time>14:00</time><div><b>机器人工作坊</b><span>创客空间 · 24 人</span></div></div>
      </article>
      <article class="day"><h3>第 2 天 <b>10·19</b></h3>
        <div class="slot"><time>09:00</time><div><b>化学演示</b><span>实验楼 1F · 40 人</span></div></div>
        <div class="slot"><time>13:30</time><div><b>校友分享</b><span>礼堂 · 全体</span></div></div>
      </article>
      <article class="day"><h3>第 3 天 <b>10·20</b></h3>
        <div class="slot"><time>09:30</time><div><b>作品评审</b><span>体育馆 · 自由参观</span></div></div>
        <div class="slot"><time>15:00</time><div><b>闭幕与颁奖</b><span>礼堂 · 全体</span></div></div>
      </article>
    </div>
  </section>

  <section id="people">
    <div class="head"><h2>讲者</h2><span>4 位 · 每人 25 分钟</span></div>
    <div class="people">
      <div class="person"><span class="avatar">陈</span><div><b>陈砚秋</b><span>航天动力研究员 · 中科院力学所</span></div></div>
      <div class="person"><span class="avatar">林</span><div><b>林知远</b><span>算法工程师 · 开源社区维护者</span></div></div>
    </div>
  </section>

  <section id="sign">
    <div class="head"><h2>报名</h2><span>提交后收到确认编号</span></div>
    <form class="form" id="form">
      <div class="field"><label for="n">姓名</label><input id="n" required placeholder="与学籍一致"></div>
      <div class="field"><label for="c">班级</label><input id="c" required placeholder="如 高二 3 班"></div>
      <div class="field"><label for="p">手机号</label><input id="p" inputmode="numeric" placeholder="11 位"></div>
      <div class="field"><label for="s">场次</label><select id="s"><option>10·18 上午</option><option>10·18 下午</option></select></div>
      <div class="wide"><small>凭编号入场，无需打印</small><button class="cta" type="submit">提交报名</button></div>
    </form>
  </section>

  <footer><span>名额 320 · 已报 249</span><span>主办 · 校学生会</span></footer>
</div>
<script id="fc-app">
(function(){
  var btn=document.getElementById('hero-sign'), f=document.getElementById('sign');
  btn.addEventListener('click',function(){ f.scrollIntoView({behavior:'smooth',block:'start'}); });
  document.getElementById('form').addEventListener('submit',function(e){
    e.preventDefault();
    var n=document.getElementById('n').value.trim();
    if(!n){ document.getElementById('n').focus(); return; }
    this.innerHTML='<div class="wide" style="grid-column:1/-1"><b style="font-size:22px">已收到报名</b><small>编号 KX-0251 · 凭此入场</small></div>';
  });
})();
</script>
</body></html>`;

// ---------- 工具 / 自动化台：双栏工作台，主角是结果区 ----------
export const EXEMPLAR_TOOL = `<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>示例：日报整理台</title>
<style>
:root{--bg:#F2F2F7;--surface:#FFF;--line:rgba(60,60,67,.18);--ink:#000;--ink2:rgba(60,60,67,.6);--accent:#0071E3;--soft:rgba(0,113,227,.1);--r:10px;--rc:16px}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:400 17px/1.5 -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
.top{display:flex;align-items:center;justify-content:space-between;height:52px;padding:0 20px;background:rgba(255,255,255,.86);backdrop-filter:blur(20px);border-bottom:1px solid var(--line);position:sticky;top:0;z-index:2}
.top b{font-size:17px}.top span{font-size:15px;color:var(--accent)}
.shell{max-width:1040px;margin:0 auto;padding:24px 20px 56px}
.intro{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;margin-bottom:24px}
.intro h1{margin:0 0 6px;font-size:30px;line-height:1.2;letter-spacing:-.02em}
.intro p{margin:0;font-size:15px;color:var(--ink2);max-width:42ch}
.kpi{display:flex;gap:28px}
.kpi div{text-align:right}.kpi b{display:block;font-size:26px;letter-spacing:-.02em}.kpi span{font-size:13px;color:var(--ink2)}
.panels{display:grid;grid-template-columns:1.15fr .85fr;gap:20px;align-items:start}
.panel{background:var(--surface);border-radius:var(--rc);padding:20px}
.panel h2{margin:0 0 4px;font-size:15px;font-weight:600}
.panel .hint{margin:0 0 14px;font-size:13px;color:var(--ink2)}
textarea{width:100%;min-height:180px;border:0;background:transparent;resize:vertical;font:inherit;font-size:16px;line-height:1.6;color:inherit}
textarea:focus{outline:none}
.panel{box-shadow:inset 0 0 0 1px var(--line)}
.btn{display:inline-flex;align-items:center;justify-content:center;height:48px;padding:0 22px;border:0;border-radius:var(--r);background:var(--accent);color:#fff;font:600 16px/1 inherit;cursor:pointer}
.btn:active{transform:scale(.985)}
.out{font-family:"SF Mono",ui-monospace,monospace;font-size:14px;line-height:1.9;min-height:214px;white-space:pre-wrap}
.out .l{display:block;padding:2px 0;border-bottom:1px solid rgba(60,60,67,.1)}
.out .l i{display:inline-block;width:52px;color:var(--ink2);font-style:normal}
.rowacts{display:flex;gap:8px;margin-top:12px}
.plain{height:40px;padding:0 12px;border:0;background:transparent;color:var(--accent);font:500 15px/1 inherit;cursor:pointer}
section{margin-top:32px}
.head{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:12px}
.head h2{margin:0;font-size:20px;letter-spacing:-.01em}.head span{font-size:13px;color:var(--ink2)}
.list{background:var(--surface);border-radius:var(--rc);overflow:hidden}
.item{display:grid;grid-template-columns:64px 1fr auto;gap:14px;align-items:center;padding:14px 18px;border-top:1px solid var(--line);font-size:15px}
.item:first-child{border-top:0}
.item time{color:var(--ink2);font-size:13px}
.item b{font-weight:600}.item small{display:block;color:var(--ink2);font-size:13px}
.tag{font-size:12px;padding:3px 8px;border-radius:6px;background:var(--soft);color:var(--accent)}
footer{margin-top:32px;display:flex;justify-content:space-between;font-size:13px;color:var(--ink2)}
@media(max-width:860px){.panels{grid-template-columns:1fr}.intro{flex-direction:column;align-items:flex-start}.kpi{width:100%;justify-content:space-between}.kpi div{text-align:left}}
</style></head>
<body>
<header class="top"><b>日报整理台</b><span>设置</span></header>
<div class="shell">
  <div class="intro">
    <div><h1>今天做了什么，贴进来就好</h1><p>把零散的记录粘到左边，右边会整理成可以直接发出的日报。不联网，不上传。</p></div>
    <div class="kpi"><div><b>18</b><span>本周整理</span></div><div><b>4.2 分钟</b><span>平均用时</span></div><div><b>0</b><span>未发送</span></div></div>
  </div>
  <div class="panels">
    <div class="panel"><h2>原始记录</h2><p class="hint">一行一件，支持快捷记法</p>
      <textarea id="src" placeholder="改了登录页的重试逻辑&#10;和产品对了下周排期&#10;修了导出乱码"></textarea>
      <button class="btn" type="button" id="run" data-acceptance="A1">整理成日报</button>
    </div>
    <div class="panel"><h2>日报预览</h2><p class="hint">按「完成 / 进行 / 阻塞」归类</p>
      <div class="out" id="out"><span class="l"><i>完成</i>改了登录页的重试逻辑</span><span class="l"><i>进行</i>和产品对了下周排期</span><span class="l"><i>完成</i>修了导出乱码</span></div>
      <div class="rowacts"><button class="plain" type="button" id="copy">复制</button><button class="plain" type="button" id="clear">清空</button></div>
    </div>
  </div>
  <section>
    <div class="head"><h2>最近整理</h2><span>保留 7 天</span></div>
    <div class="list">
      <div class="item"><time>昨天</time><div><b>12 月 18 日</b><small>3 条记录 · 已复制</small></div><span class="tag">已发送</span></div>
      <div class="item"><time>周一</time><div><b>12 月 15 日</b><small>5 条记录 · 含 1 条阻塞</small></div><span class="tag">已发送</span></div>
      <div class="item"><time>周一</time><div><b>12 月 15 日 · 草稿</b><small>2 条记录 · 未整理</small></div><span class="tag">草稿</span></div>
    </div>
  </section>
  <footer><span>共 18 次 · 本周 5 次</span><span>数据只存在本机浏览器</span></footer>
</div>
<script id="fc-app">
(function(){
  var src=document.getElementById('src'),out=document.getElementById('out');
  document.getElementById('run').addEventListener('click',function(){
    var lines=src.value.split('\n').map(function(s){return s.trim();}).filter(Boolean);
    if(!lines.length){src.focus();return;}
    out.innerHTML=lines.map(function(t){return '<span class="l"><i>'+(/等|待|确认/.test(t)?'进行':'完成')+'</i>'+t+'</span>';}).join('');
  });
  document.getElementById('copy').addEventListener('click',function(){
    try{navigator.clipboard.writeText(out.innerText);}catch(e){}
    this.textContent='已复制';
  });
  document.getElementById('clear').addEventListener('click',function(){src.value='';src.focus();});
})();
</script>
</body></html>`;

// ---------- 自动化看板：深色 KPI + 时间线 + 表格，主角是 KPI 与状态 ----------
export const EXEMPLAR_DASHBOARD = `<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>示例：值日自动化面板</title>
<style>
:root{--bg:#08090A;--surface:#131416;--line:rgba(255,255,255,.1);--ink:#F5F5F7;--ink2:rgba(245,245,247,.6);--accent:#4FB8A8;--rc:14px}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:400 16px/1.5 -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
.top{display:flex;align-items:center;justify-content:space-between;padding:20px 24px;border-bottom:1px solid var(--line)}
.top h1{margin:0;font-size:22px;letter-spacing:-.02em}
.live{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--ink2)}
.dot{width:7px;height:7px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 3px rgba(79,184,168,.16)}
.shell{max-width:960px;margin:0 auto;padding:20px 24px 56px;display:flex;flex-direction:column;gap:20px}
.kpis{display:grid;grid-template-columns:repeat(3,1fr);background:var(--surface);border-radius:var(--rc);overflow:hidden}
.kpi{padding:20px;border-left:1px solid var(--line)}
.kpi:first-child{border-left:0}
.kpi span{font-size:12px;color:var(--ink2);letter-spacing:.02em}
.kpi b{display:block;margin:6px 0 2px;font-size:34px;letter-spacing:-.02em}
.kpi small{font-size:12px;color:var(--accent)}
.card{background:var(--surface);border-radius:var(--rc);padding:20px}
.card h2{margin:0 0 2px;font-size:15px;font-weight:600}
.card p.sub{margin:0 0 16px;font-size:13px;color:var(--ink2)}
.tl{position:relative;padding-left:22px}
.tl:before{content:"";position:absolute;left:5px;top:6px;bottom:6px;width:1px;background:var(--line)}
.ev{position:relative;padding:10px 0;font-size:14px}
.ev:before{content:"";position:absolute;left:-21px;top:16px;width:7px;height:7px;border-radius:50%;background:var(--line)}
.ev.now:before{background:var(--accent);box-shadow:0 0 0 3px rgba(79,184,168,.18)}
.ev b{font-weight:600}.ev span{display:block;color:var(--ink2);font-size:12.5px;margin-top:2px}
.ev time{float:right;color:var(--ink2);font-size:12.5px}
table{width:100%;border-collapse:collapse;font-size:14px}
th{text-align:left;font-weight:500;font-size:12px;color:var(--ink2);padding:0 0 10px}
td{padding:12px 0;border-top:1px solid var(--line)}
td.num{text-align:right;font-variant-numeric:tabular-nums}
.st{display:inline-flex;align-items:center;gap:6px;font-size:13px}
.st i{width:7px;height:7px;border-radius:50%;background:var(--accent);font-style:normal}
.st.wait i{background:#E8B33B}
.st.off i{background:rgba(255,255,255,.25)}
.row{display:flex;gap:10px;margin-top:16px}
.btn{height:44px;padding:0 18px;border:1px solid var(--line);border-radius:10px;background:transparent;color:var(--ink);font:500 15px/1 inherit;cursor:pointer}
.btn.main{background:var(--accent);color:#062B27;border-color:transparent;font-weight:600}
@media(max-width:760px){.kpis{grid-template-columns:1fr}.kpi{border-left:0;border-top:1px solid var(--line)}.kpi:first-child{border-top:0}.top h1{font-size:19px}}
</style></head>
<body>
<header class="top"><h1>值日与作业提醒</h1><div class="live"><span class="dot"></span>运行中 · 每 15 分钟检查</div></header>
<div class="shell">
  <div class="kpis">
    <div class="kpi"><span>今日已推送</span><b>6</b><small>比上周少 2 次</small></div>
    <div class="kpi"><span>待补交</span><b>3</b><small>2 人已确认</small></div>
    <div class="kpi"><span>下次触发</span><b>18:30</b><small>值日提醒</small></div>
  </div>
  <div class="card">
    <h2>今天的触发记录</h2><p class="sub">按时间倒序，失败的会重试一次</p>
    <div class="tl">
      <div class="ev now"><time>17:05</time><b>作业提交检查</b><span>3 人未交 · 已私信提醒</span></div>
      <div class="ev"><time>12:10</time><b>值日交接提醒</b><span>第 2 组 · 已确认</span></div>
      <div class="ev"><time>07:30</time><b>值日表推送</b><span>群内 @ 全体</span></div>
    </div>
  </div>
  <div class="card">
    <h2>本周轮值</h2><p class="sub">共 6 组，每组 2 人</p>
    <table><thead><tr><th>组</th><th>成员</th><th>日期</th><th style="text-align:right">状态</th></tr></thead><tbody>
      <tr><td>第 2 组</td><td>陈、林</td><td>12·18</td><td class="num"><span class="st"><i></i>今天</span></td></tr>
      <tr><td>第 3 组</td><td>王、赵</td><td>12·19</td><td class="num"><span class="st wait"><i></i>待确认</span></td></tr>
      <tr><td>第 4 组</td><td>李、周</td><td>12·20</td><td class="num"><span class="st off"><i></i>未开始</span></td></tr>
    </tbody></table>
    <div class="row"><button class="btn main" type="button" id="run-now" data-acceptance="A1">立即执行一次</button><button class="btn" type="button" id="pause">暂停自动</button></div>
  </div>
</div>
<script id="fc-app">
(function(){
  document.getElementById('run-now').addEventListener('click',function(){
    var tl=document.querySelector('.tl'),d=document.createElement('div');
    d.className='ev now';d.innerHTML='<time>刚刚</time><b>手动执行</b><span>全部 3 项检查已完成</span>';
    tl.prepend(d);
  });
  document.getElementById('pause').addEventListener('click',function(){
    this.textContent=this.textContent==='暂停自动'?'继续自动':'暂停自动';
  });
})();
</script>
</body></html>`;

// ---------- 表单：顶部步骤条 + 分组行 + 底部固定提交 + 结果面板 ----------
export const EXEMPLAR_FORM = `<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>示例：家长会报名</title>
<style>
:root{--bg:#F2F2F7;--surface:#FFF;--line:rgba(60,60,67,.18);--ink:#000;--ink2:rgba(60,60,67,.6);--accent:#007AFF;--rc:14px}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:400 16px/1.5 -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;padding-bottom:104px}
.top{position:sticky;top:0;background:rgba(255,255,255,.9);backdrop-filter:blur(20px);border-bottom:1px solid var(--line);z-index:2}
.bar{height:3px;background:rgba(0,122,255,.14)}.bar i{display:block;height:100%;width:66%;background:var(--accent)}
.tnav{display:flex;align-items:center;justify-content:space-between;height:50px;padding:0 18px}
.tnav b{font-size:16px}.tnav span{font-size:14px;color:var(--accent)}
.wrap{max-width:560px;margin:0 auto;padding:20px 18px}
.lead{margin:0 0 6px;font-size:24px;line-height:1.3;letter-spacing:-.01em}
.sub{margin:0 0 20px;font-size:14px;color:var(--ink2)}
.steps{display:flex;gap:8px;margin-bottom:20px}
.step{flex:1;font-size:12px;color:var(--ink2)}
.step b{display:block;height:3px;border-radius:2px;background:rgba(60,60,67,.14);margin-bottom:6px}
.step.on{color:var(--ink)}.step.on b{background:var(--accent)}
fieldset{border:0;margin:0 0 20px;padding:0}
legend{font-size:13px;color:var(--ink2);margin-bottom:8px;padding-left:2px}
.grp{background:var(--surface);border-radius:var(--rc);overflow:hidden}
.f{display:grid;grid-template-columns:88px 1fr;align-items:center;min-height:52px;padding:0 16px;border-top:1px solid var(--line)}
.f:first-child{border-top:0}
.f label{font-size:15px}
.f input,.f select,.f textarea{border:0;background:transparent;font:inherit;font-size:16px;text-align:right;color:inherit;padding:8px 0}
.f input:focus,.f select:focus{outline:none;color:var(--accent)}
.f textarea{grid-column:1/-1;text-align:left;min-height:76px;resize:vertical}
.f .err{grid-column:1/-1;font-size:13px;color:#FF3B30;padding-bottom:8px}
.note{font-size:13px;color:var(--ink2);margin:8px 2px 0}
.bottom{position:fixed;left:0;right:0;bottom:0;background:rgba(255,255,255,.92);backdrop-filter:blur(20px);border-top:1px solid var(--line);padding:10px 18px calc(10px + env(safe-area-inset-bottom));display:flex;align-items:center;gap:14px}
.bottom .sum{flex:1;font-size:13px;color:var(--ink2)}
.bottom .sum b{display:block;font-size:15px;color:var(--ink)}
.ok{height:50px;padding:0 26px;border:0;border-radius:10px;background:var(--accent);color:#fff;font:600 16px/1 inherit;cursor:pointer}
.result{display:none;text-align:center;padding:40px 20px}
.result.show{display:block}
.result .tick{width:52px;height:52px;border-radius:50%;border:2px solid var(--accent);color:var(--accent);display:grid;place-items:center;margin:0 auto 16px;font-size:24px}
.result h2{margin:0 0 8px;font-size:22px}
.result p{margin:0 0 20px;font-size:15px;color:var(--ink2)}
@media(min-width:700px){.bottom{position:static;background:transparent;border:0;padding:0;justify-content:flex-end}}
</style></head>
<body>
<div class="top"><div class="bar"><i></i></div><div class="tnav"><b>家长会报名</b><span>取消</span></div></div>
<div class="wrap">
  <h1 class="lead">12 月 26 日 14:00，二楼报告厅</h1>
  <p class="sub">一位家长一份，座位按到场顺序，报名后凭短信入场。</p>
  <div class="steps"><div class="step on"><b></b>填写信息</div><div class="step on"><b></b>选择场次</div><div class="step"><b></b>提交确认</div></div>
  <form id="f" data-acceptance="A1">
    <fieldset><legend>学生信息</legend><div class="grp">
      <div class="f"><label for="n">姓名</label><input id="n" required placeholder="与学生一致"></div>
      <div class="f"><label for="c">班级</label><input id="c" required placeholder="如 八年级 11 班"></div>
      <div class="f"><label for="r">关系</label><select id="r"><option>父亲</option><option>母亲</option><option>其他亲属</option></select></div>
    </div></fieldset>
    <fieldset><legend>场次与联系</legend><div class="grp">
      <div class="f"><label for="s">场次</label><select id="s"><option>14:00 第一场</option><option>16:00 第二场</option></select></div>
      <div class="f"><label for="p">手机号</label><input id="p" inputmode="numeric" placeholder="接收入场短信"></div>
      <div class="f"><label for="q">想问老师</label><textarea id="q" placeholder="选填，老师会提前看到"></textarea></div>
    </div></fieldset>
    <p class="note">提交后 1 分钟内收到短信；如需改期，回复短信即可。</p>
    <div class="bottom"><div class="sum"><b>14:00 · 第一场</b>剩余 32 座</div><button class="ok" type="submit">提交报名</button></div>
  </form>
  <div class="result" id="ok"><div class="tick">✓</div><h2>已报名</h2><p>编号 PT-0071 · 短信已发至你的手机</p><button class="ok" type="button" id="again">再填一份</button></div>
</div>
<script id="fc-app">
(function(){
  var f=document.getElementById('f');
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var n=document.getElementById('n');
    if(!n.value.trim()){n.focus();return;}
    f.style.display='none';document.getElementById('ok').classList.add('show');
  });
  document.getElementById('again').addEventListener('click',function(){
    document.getElementById('ok').classList.remove('show');f.style.display='';f.reset();
  });
})();
</script>
</body></html>`;

// ---------- 小游戏：舞台 + HUD + 开始遮罩 + 结算卡（初始隐藏） ----------
export const EXEMPLAR_GAME = `<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>示例：反应力挑战</title>
<style>
:root{--bg:#000;--surface:#1C1C1E;--line:rgba(84,84,88,.65);--ink:#fff;--ink2:rgba(255,255,255,.6);--accent:#FF9F0A}
*{box-sizing:border-box}
body{margin:0;min-height:100dvh;background:var(--bg);color:var(--ink);display:flex;align-items:center;justify-content:center;padding:16px;font:400 15px/1.45 -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif}
.stage{width:min(420px,100%);min-height:min(720px,calc(100dvh - 32px));display:grid;grid-template-rows:auto auto 1fr auto;gap:16px;background:var(--surface);border-radius:26px;padding:20px}
header h1{margin:0;font-size:28px;letter-spacing:-.02em}
header p{margin:4px 0 0;font-size:13px;color:var(--ink2)}
.hud{display:grid;grid-template-columns:repeat(3,1fr);border-radius:14px;overflow:hidden;background:#141416}
.hud>div{height:64px;display:grid;place-items:center;align-content:center;gap:2px;border-left:1px solid var(--line)}
.hud>div:first-child{border-left:0}
.hud span{font-size:11px;color:var(--ink2)}
.hud b{font-size:28px;font-variant-numeric:tabular-nums;letter-spacing:-.02em}
.arena{position:relative;min-height:340px;border-radius:20px;background:radial-gradient(circle at 50% 45%,rgba(255,159,10,.08),#000 70%);border:1px dashed rgba(255,255,255,.14);overflow:hidden;touch-action:none}
.target{position:absolute;width:96px;height:96px;border-radius:50%;background:var(--accent);display:grid;place-items:center;color:#000;font-weight:700;cursor:pointer;transition:transform .08s}
.target:active{transform:scale(.92)}
.mask{position:absolute;inset:0;background:rgba(0,0,0,.62);backdrop-filter:blur(20px);display:grid;place-items:center;gap:10px;align-content:center;text-align:center;padding:24px}
.mask p{margin:0;font-size:13px;color:var(--ink2);max-width:22ch}
.mask button{height:50px;padding:0 24px;border:0;border-radius:10px;background:var(--accent);color:#000;font:600 16px/1 inherit;cursor:pointer}
.sheet{position:absolute;inset:auto 0 0;background:#2C2C2E;border-radius:26px 26px 20px 20px;padding:14px 20px 20px;display:none}
.sheet.show{display:block}
.grab{width:36px;height:5px;border-radius:3px;background:rgba(255,255,255,.3);margin:0 auto 14px}
.sheet h2{margin:0 0 4px;font-size:18px}.sheet p{margin:0 0 14px;font-size:13px;color:var(--ink2)}
.sheet .big{font-size:40px;font-variant-numeric:tabular-nums;letter-spacing:-.02em;margin-bottom:12px}
footer{display:flex;align-items:center;justify-content:space-between;gap:12px}
footer span{font-size:13px;color:var(--ink2)}
footer button{height:44px;padding:0 18px;border:0;border-radius:10px;background:rgba(255,159,10,.16);color:var(--accent);font:600 15px/1 inherit;cursor:pointer}
</style></head>
<body>
<div class="stage">
  <header><h1>反应力挑战</h1><p>30 秒内击中尽可能多的圆点</p></header>
  <div class="hud"><div><span>得分</span><b id="score" data-acceptance="A1">0</b></div><div><span>剩余</span><b id="time">30</b></div><div><span>连击</span><b id="combo">0</b></div></div>
  <div class="arena" id="arena">
    <div class="mask" id="mask"><button type="button" id="start" data-acceptance="A2">开始</button><p>点击圆点得分，连击不中断有加成</p></div>
    <div class="sheet" id="sheet"><div class="grab"></div><h2>本局结束</h2><p>再来一局会重置连击</p><div class="big" id="final">0 分</div><button type="button" id="again" style="height:46px;width:100%;border:0;border-radius:10px;background:#FF9F0A;color:#000;font:600 16px/1 inherit">再来一局</button></div>
  </div>
  <footer><span>最佳 42 分</span><button type="button" id="restart">重开</button></footer>
</div>
<script id="fc-app">
(function(){
  var score=0,left=30,combo=0,timer=null,el=document.getElementById('arena');
  var $=function(id){return document.getElementById(id);};
  function spawn(){
    var old=el.querySelector('.target'); if(old) old.remove();
    var t=document.createElement('button'); t.type='button'; t.className='target'; t.textContent='+1';
    t.style.left=(10+Math.random()*60)+'%'; t.style.top=(10+Math.random()*60)+'%';
    t.addEventListener('click',function(){ score+=1+Math.floor(combo/5); combo++; paint(); t.remove(); spawn(); });
    el.appendChild(t);
  }
  function paint(){ $('score').textContent=score; $('combo').textContent=combo; $('time').textContent=left; }
  function stop(){ clearInterval(timer); timer=null; var t=el.querySelector('.target'); if(t) t.remove();
    $('final').textContent=score+' 分'; $('sheet').classList.add('show'); $('mask').style.display='none'; }
  function begin(){
    score=0;combo=0;left=30;paint(); $('sheet').classList.remove('show'); $('mask').style.display='none';
    spawn(); clearInterval(timer);
    timer=setInterval(function(){ left-=1; paint(); if(left<=0) stop(); },1000);
  }
  $('start').addEventListener('click',begin);
  $('again').addEventListener('click',begin);
  $('restart').addEventListener('click',function(){ clearInterval(timer); score=0;combo=0;left=30;paint();
    $('sheet').classList.remove('show'); $('mask').style.display='grid'; var t=el.querySelector('.target'); if(t) t.remove(); });
})();
</script>
</body></html>`;

// ---------- 长文：目录 + 正文 + 引用 + 结尾反馈 ----------
export const EXEMPLAR_ARTICLE = `<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>示例：一次研学的复盘</title>
<style>
:root{--ink:#111;--ink2:#6E6E6E;--line:rgba(0,0,0,.12);--accent:#9A3412;--bg:#fff}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:400 17px/1.75 -apple-system,BlinkMacSystemFont,"Songti SC","PingFang SC",serif}
.page{max-width:680px;margin:0 auto;padding:32px 20px 96px}
.cat{font-size:13px;color:var(--accent);letter-spacing:.04em;margin-bottom:12px}
h1{margin:0 0 14px;font-size:34px;line-height:1.25;letter-spacing:-.02em}
.summary{margin:0 0 16px;font-size:16px;line-height:1.7;color:var(--ink2)}
.byline{display:flex;gap:10px;align-items:center;font-size:13px;color:var(--ink2);padding-bottom:20px;border-bottom:1px solid var(--line)}
.byline i{width:28px;height:28px;border-radius:50%;background:rgba(154,52,18,.1);color:var(--accent);display:grid;place-items:center;font-style:normal;font-size:13px}
.toc{margin:24px 0 8px;background:#FAF7F2;border-radius:12px;padding:14px 16px}
.toc b{display:block;font-size:13px;color:var(--ink2);font-weight:500;margin-bottom:6px}
.toc a{display:block;padding:8px 0;font-size:14px;color:var(--ink);text-decoration:none;border-top:1px solid rgba(0,0,0,.06)}
.toc a:first-of-type{border-top:0}
.toc a span{color:var(--ink2);margin-right:8px;font-variant-numeric:tabular-nums}
h2{margin:40px 0 12px;font-size:22px;line-height:1.4;letter-spacing:-.01em}
p{margin:0 0 16px}
blockquote{margin:20px 0;padding:2px 0 2px 16px;border-left:2px solid var(--accent);font-size:15px;color:var(--ink2)}
.fig{margin:20px 0;font-size:13px;color:var(--ink2)}
.fig .box{height:150px;border-radius:10px;background:linear-gradient(0deg,transparent,transparent),repeating-linear-gradient(135deg,rgba(154,52,18,.08) 0 10px,transparent 10px 20px);margin-bottom:8px}
.data{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin:20px 0;padding:16px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.data div b{display:block;font-size:24px;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.data div span{font-size:13px;color:var(--ink2)}
.end{margin-top:40px;padding-top:20px;border-top:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;gap:16px}
.end span{font-size:14px;color:var(--ink2)}
.end button{height:40px;padding:0 16px;border:1px solid var(--line);border-radius:10px;background:transparent;color:var(--ink);font:500 14px/1 inherit;cursor:pointer}
</style></head>
<body><article class="page">
  <div class="cat" data-acceptance="A1">研学复盘</div>
  <h1>三天跑了四个采样点，我改掉了两个想当然</h1>
  <p class="summary">出发前我以为难点是交通和取样，回来后发现真正花时间的是记录格式——四个点用了四套表，回来对齐花了整整两天。</p>
  <div class="byline"><i>曾</i><div>曾浩然 · 2026 年 12 月 18 日 · 阅读约 6 分钟</div></div>
  <nav class="toc"><b>本文目录</b><a href="#s1"><span>01</span>出发前的三个假设</a><a href="#s2"><span>02</span>采样当天发生了什么</a><a href="#s3"><span>03</span>下次我会先做这三件事</a></nav>

  <h2 id="s1">出发前的三个假设</h2>
  <p>第一个假设是"点位间距不大，一天足够"。实际两个点之间车程 40 分钟，加上等潮位，一天只能跑两个。</p>
  <p>第二个假设是"手机拍照足够"。水样的浊度在照片里几乎看不出来，必须现场记数值。</p>
  <blockquote>能提前固定的不是路线，是记录字段。字段固定了，路线怎么变都能拼回去。</blockquote>

  <h2 id="s2">采样当天发生了什么</h2>
  <div class="fig"><div class="box"></div>四个点位的浊度对比，第三点明显偏高</div>
  <div class="data"><div><b>4</b><span>采样点位</span></div><div><b>11</b><span>有效样本</span></div><div><b>2 天</b><span>数据对齐耗时</span></div></div>
  <p>第三个点在机场跑道下游 400 米，降雨后 6 小时的浊度是其余三点平均值的 2.3 倍。这个差异当天就看得出来，但我没有当场记录，回来靠照片推断，可靠性打了折扣。</p>

  <h2 id="s3">下次我会先做这三件事</h2>
  <p>一，出发前把记录表定成一套字段，所有点位共用；二，现场只记数值不写字，描述留给晚上补；三，每个点拍一张带标尺的对照图。</p>
  <div class="end"><span>这篇对你有用吗</span><div><button type="button" id="yes" data-acceptance="A2">有用</button> <button type="button" id="no">没用</button></div></div>
</article>
<script id="fc-app">
(function(){
  document.getElementById('yes').addEventListener('click',function(){ this.textContent='已记录'; });
  document.getElementById('no').addEventListener('click',function(){ this.textContent='已记录'; });
})();
</script>
</body></html>`;

// ---------- 商品：主图位 + 价格 + 规格 + 分组行 + 底部条 ----------
export const EXEMPLAR_PRODUCT = `<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>示例：帆布袋</title>
<style>
:root{--bg:#08090B;--surface:#12141A;--line:#23262D;--ink:#F2F3F5;--ink2:rgba(242,243,245,.62);--accent:#4FB8A8;--rc:18px}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:400 16px/1.5 -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;padding-bottom:96px}
.top{display:flex;align-items:center;justify-content:space-between;height:52px;padding:0 18px;position:sticky;top:0;background:rgba(8,9,11,.9);backdrop-filter:blur(16px);z-index:2}
.top span{font-size:15px;color:var(--accent)}
.shell{max-width:860px;margin:0 auto;padding:12px 18px 32px}
.stage{display:grid;grid-template-columns:1.1fr .9fr;gap:24px;align-items:start}
.visual{aspect-ratio:4/3;border-radius:var(--rc);background:radial-gradient(circle at 35% 30%,rgba(79,184,168,.18),transparent 60%),#16181E;display:grid;place-items:center;position:relative;overflow:hidden}
.visual b{font-size:13px;color:var(--ink2);position:absolute;left:16px;bottom:14px;font-weight:400}
.bag{width:120px;height:140px;border-radius:8px 8px 6px 6px;background:linear-gradient(160deg,#2A2E36,#1B1E24);position:relative}
.bag:before{content:"";position:absolute;left:22px;right:22px;top:-26px;height:34px;border:3px solid #2A2E36;border-bottom:0;border-radius:40px 40px 0 0}
.head h1{margin:0 0 6px;font-size:26px;line-height:1.25;letter-spacing:-.02em}
.head .price{display:flex;align-items:baseline;gap:8px;margin:10px 0 4px}
.head .price b{font-size:28px;color:var(--accent);font-variant-numeric:tabular-nums}
.head .price span{font-size:13px;color:var(--ink2)}
.head .stock{font-size:13px;color:var(--ink2)}
.specs{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0 4px}
.chip{height:38px;padding:0 14px;border:1px solid var(--line);border-radius:10px;background:transparent;color:var(--ink);font:400 14px/1 inherit;cursor:pointer}
.chip[aria-pressed="true"]{border-color:transparent;background:rgba(79,184,168,.16);color:var(--accent)}
.group{margin-top:20px;border:1px solid var(--line);border-radius:var(--rc);overflow:hidden}
.row{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:50px;padding:0 16px;border-top:1px solid var(--line);font-size:14px}
.row:first-child{border-top:0}
.row b{font-weight:500}.row span{color:var(--ink2);font-size:13px}
details{padding:0 16px 14px}
details summary{cursor:pointer;font-size:14px;color:var(--accent);list-style:none;padding:12px 0}
details p{margin:0;font-size:14px;line-height:1.7;color:var(--ink2)}
.buy{position:fixed;left:0;right:0;bottom:0;background:rgba(12,13,17,.92);backdrop-filter:blur(20px);border-top:1px solid var(--line);padding:12px 18px calc(12px + env(safe-area-inset-bottom));display:flex;align-items:center;gap:16px}
.buy .p{flex:1;font-size:13px;color:var(--ink2)}.buy .p b{display:block;font-size:19px;color:var(--ink)}
.buy button{height:50px;min-width:150px;border:0;border-radius:12px;background:var(--accent);color:#062B27;font:600 16px/1 inherit;cursor:pointer}
@media(max-width:760px){.stage{grid-template-columns:1fr;gap:16px}.head h1{font-size:23px}}
</style></head>
<body>
<header class="top"><b>社团周边</b><span>分享</span></header>
<div class="shell">
  <div class="stage">
    <div class="visual"><div class="bag"></div><b>实物为米白帆布，印花单面</b></div>
    <div class="head">
      <h1>社团帆布袋 · 第二版</h1>
      <div class="price"><b>¥ 68</b><span>含运费 · 校内自提减 10</span></div>
      <div class="stock">现货 43 件 · 48 小时内发出</div>
      <div class="specs" data-acceptance="A1"><button class="chip" type="button" aria-pressed="true">米白</button><button class="chip" type="button" aria-pressed="false">墨绿</button></div>
      <div class="group">
        <div class="row"><b>规格</b><span>38 × 42 cm · 12 oz</span></div>
        <div class="row"><b>材质</b><span>纯棉帆布，无内衬</span></div>
        <div class="row"><b>印量</b><span>本批 120 件</span></div>
      </div>
      <div class="group">
        <details open><summary>发货与售后</summary><p>校内自提在社团活动室，工作日 12:30–13:10；寄送用中通，偏远地区补差。七天无理由，印花瑕疵免费换。</p></details>
      </div>
    </div>
  </div>
</div>
<div class="buy"><div class="p"><b>¥ 68</b>已选 米白 · 1 件</div><button type="button" id="add" data-acceptance="A2">加入订单</button></div>
<script id="fc-app">
(function(){
  var chips=document.querySelectorAll('.chip');
  chips.forEach(function(c){ c.addEventListener('click',function(){
    chips.forEach(function(x){ x.setAttribute('aria-pressed','false'); });
    c.setAttribute('aria-pressed','true');
    document.querySelector('.buy .p').innerHTML='<b>¥ 68</b>已选 '+c.textContent+' · 1 件';
  }); });
  document.getElementById('add').addEventListener('click',function(){ this.textContent='已加入'; });
})();
</script>
</body></html>`;
