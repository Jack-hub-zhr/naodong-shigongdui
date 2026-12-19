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
