/* プロフィールと実績(全ページ共通・右上のボタン)。保存はこの端末のブラウザ(ローカルストレージ)だけ。どこにも送らない */
(function(){
"use strict";
if(window.PJSK_PROFILE)return;window.PJSK_PROFILE=true;
/* フレンド機能(friends.js)は、このファイルと同じ場所から読み込む */
var BASE=((document.currentScript&&document.currentScript.src)||"").replace(/[^\/]*$/,"");
var ICONS=["🎵","🎤","🎸","🎧","🌸","⭐","🌙","🐱","🐰","🍀","🔥","💎"],mem={};
function get(k){try{var v=localStorage.getItem(k);return v===null&&k in mem?mem[k]:v;}catch(e){return k in mem?mem[k]:null;}}
function set(k,v){mem[k]=v;try{localStorage.setItem(k,v);}catch(e){}}
function json(k){try{var o=JSON.parse(get(k)||"null");return o&&typeof o==="object"?o:{};}catch(e){return {};}}
function num(v){v=Math.floor(+v);return v>0&&isFinite(v)?v:0;}
function cleanName(s){return String(s||"").replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069<>]/g,"").trim().slice(0,10);}
/* 画面の翻訳と同じ言語にする(翻訳があるページは <html lang> に今の言語が入る) */
function lang(){if(document.getElementById("lang"))return {en:1,"zh-Hant":2,ko:3}[document.documentElement.lang]||0;var i=["ja","en","zh","ko"].indexOf(get("pjskLang"));return i<0?0:i;}
var T={
chat:["チャット","Chat","聊天","채팅"],sekai:["セカイチャット","Sekai Chat","世界聊天室","세카이 채팅"],
edit:["編集する","Edit","編輯","편집"],
set:["設定","Settings","設定","설정"],home:["← タイトルへ戻る","← Title","← 回標題","← 타이틀로"],sound:["効果音","Sound","音效","효과음"],
lg:["言語を切り替える","Change language","切換語言","언어 바꾸기"],
prof:["プロフィール","Profile","個人檔案","프로필"],name:["名前(10文字まで)","Name (up to 10 characters)","名字（最多10字）","이름(10자까지)"],
note:["名前は「みんなで対戦」で相手に表示されます。本名や連絡先は入れないでね。","Your name is shown to opponents in Versus. Don't enter your real name or contact details.","名字會在對戰中顯示給對手，請勿輸入真名或聯絡方式。","이름은 대전 상대에게 보여요. 본명이나 연락처는 넣지 마세요."],
icon:["アイコン","Icon","圖示","아이콘"],bio:["ひとこと(30文字まで)","About me (up to 30 characters)","一句話（最多30字）","한마디(30자까지)"],
rec:["遊んだ実績","My record","遊玩紀錄","플레이 기록"],
local:["名前とアイコンは、対戦・チャット・フレンド機能でほかの人に見えます。ひとことと実績は、「ほかの人にも見せる」をオンにしたときだけ見えます。","Others see your name and icon in Versus, chat and Friends. Your About me and record are shown only if you turn on sharing.","名字和圖示會在對戰、聊天和好友功能中顯示。一句話和紀錄僅在開啟公開時顯示。","이름과 아이콘은 대전·채팅·친구 기능에서 보여요. 한마디와 기록은 공개를 켰을 때만 보여요."],
draw:["ガチャを引いた回数","Gacha draws","抽轉蛋次數","뽑기 횟수"],chara:["出たキャラ","Characters drawn","抽到的角色","나온 캐릭터"],song:["出た楽曲","Songs drawn","抽到的歌曲","나온 악곡"],
vc:["対戦(キャラ)","Versus (characters)","對戰（角色）","대전(캐릭터)"],vs:["対戦(楽曲)","Versus (songs)","對戰（歌曲）","대전(악곡)"],
ac:["推しを当てた回数","Characters guessed","猜中角色次數","캐릭터를 맞힌 횟수"],as:["曲を当てた回数","Songs guessed","猜中歌曲次數","곡을 맞힌 횟수"],days:["遊んだ日数","Days played","遊玩天數","플레이한 날"],
wld:["{w}勝 {l}敗 {d}分","{w}W {l}L {d}D","{w}勝 {l}敗 {d}平","{w}승 {l}패 {d}무"],times:["{n}回","{n}","{n}次","{n}회"],kinds:["{n}種類","{n}","{n}種","{n}종"],dd:["{n}日","{n}","{n}天","{n}일"],
badge:["バッジ","Badges","徽章","배지"],close:["閉じる","Close","關閉","닫기"],
b1:["はじめの一歩","First step","第一步","첫걸음"],b1d:["ガチャを1回引く","Draw once","抽1次","1번 뽑기"],
b2:["ガチャ100回","100 draws","抽滿100次","뽑기 100회"],b2d:["ガチャを100回引く","Draw 100 times","抽100次","100번 뽑기"],
b3:["キャラ図鑑","All characters","角色全收集","캐릭터 도감"],b3d:["キャラ26種類を出す","Draw all 26 characters","抽到26名角色","캐릭터 26명 뽑기"],
b4:["曲あつめ","Song collector","歌曲收藏家","곡 수집가"],b4d:["楽曲50種類を出す","Draw 50 different songs","抽到50首歌","50곡 뽑기"],
b5:["初勝利","First win","首勝","첫 승리"],b5d:["対戦で1回勝つ","Win one match","對戰勝1場","대전 1승"],
b6:["対戦の達人","Versus master","對戰達人","대전의 달인"],b6d:["対戦で10回勝つ","Win 10 matches","對戰勝10場","대전 10승"],
b7:["以心伝心","Mind reader","心有靈犀","이심전심"],b7d:["アキネーターで10回当ててもらう","Get 10 correct guesses","讓遊戲猜中10次","10번 맞히게 하기"],
b8:["ガチャ500回","500 draws","抽滿500次","뽑기 500회"],b8d:["ガチャを500回引く","Draw 500 times","抽500次","500번 뽑기"],
b9:["曲はかせ","Song expert","歌曲博士","곡 박사"],b9d:["楽曲200種類を出す","Draw 200 different songs","抽到200首歌","200곡 뽑기"],
b10:["曲の図鑑","Song encyclopedia","歌曲圖鑑","곡 도감"],b10d:["楽曲500種類を出す","Draw 500 different songs","抽到500首歌","500곡 뽑기"],
b11:["はじめての曲当て","First song guess","第一次猜中歌","첫 곡 맞히기"],b11d:["曲を1回当ててもらう","Get 1 song guessed","讓遊戲猜中1首歌","곡을 1번 맞히게 하기"],
b12:["曲当て名人","Song guess pro","猜歌達人","곡 맞히기 달인"],b12d:["曲を30回当ててもらう","Get 30 songs guessed","讓遊戲猜中30次歌","곡을 30번 맞히게 하기"],
b13:["推し当て名人","Character guess pro","猜角色達人","최애 맞히기 달인"],b13d:["推しを30回当ててもらう","Get 30 characters guessed","讓遊戲猜中30次角色","캐릭터를 30번 맞히게 하기"],
b14:["対戦の王者","Versus champion","對戰王者","대전 챔피언"],b14d:["対戦で30回勝つ","Win 30 matches","對戰勝30場","대전 30승"],
b15:["常連さん","Regular","常客","단골"],b15d:["7日遊ぶ","Play on 7 days","遊玩7天","7일 플레이"],
b16:["セカイの住人","SEKAI resident","世界的居民","세카이 주민"],b16d:["30日遊ぶ","Play on 30 days","遊玩30天","30일 플레이"]};
function t(k,o){var s=T[k][lang()];for(var p in o||{})s=s.replace("{"+p+"}",o[p]);return s;}
function statRows(s){return [["draw",t("times",{n:s.draw})],["chara",t("kinds",{n:s.chara})],["song",t("kinds",{n:s.song})],["vc",t("wld",s.v)],["vs",t("wld",s.u)],["ac",t("times",{n:s.ac})],["as",t("times",{n:s.as})],["days",t("dd",{n:s.days})]];}
function badges(s){var w=s.v.w+s.u.w;return [[1,s.draw>=1],[2,s.draw>=100],[3,s.chara>=26],[4,s.song>=50],[5,w>=1],[6,w>=10],[7,s.ac+s.as>=10],[8,s.draw>=500],[9,s.song>=200],[10,s.song>=500],[11,s.as>=1],[12,s.as>=30],[13,s.ac>=30],[14,w>=30],[15,s.days>=7],[16,s.days>=30]];}
/* ほかの人に見せる場合の内容(friends.js が使う)と、受け取った内容の表示用の文字 */
function card(){var s=stats();return {b:String(json("pjskProfile").bio||"").slice(0,30),draw:s.draw,chara:s.chara,song:s.song,vw:s.v.w,vl:s.v.l,vd:s.v.d,uw:s.u.w,ul:s.u.l,ud:s.u.d,ac:s.ac,as:s.as,days:s.days};}
function cardView(c){
  var s={draw:num(c.draw),chara:num(c.chara),song:num(c.song),v:{w:num(c.vw),l:num(c.vl),d:num(c.vd)},u:{w:num(c.uw),l:num(c.ul),d:num(c.ud)},ac:num(c.ac),as:num(c.as),days:num(c.days)};
  return {rows:statRows(s).map(function(r){return [t(r[0]),r[1]];}),badges:badges(s).filter(function(b){return b[1];}).map(function(b){return "🏅 "+t("b"+b[0]);})};
}
/* 遊んだ日 と、アキネーターで「あたり!」を押した回数 */
function ach(){return json("pjskAch");}
(function(){var a=ach(),d=new Date(),day=d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();if(a.last!==day){a.last=day;a.days=num(a.days)+1;set("pjskAch",JSON.stringify(a));}})();
document.addEventListener("click",function(e){
  var y=e.target&&e.target.closest&&e.target.closest("#yes");if(!y||y.disabled)return;
  var k=/uta\.html/.test(location.pathname)?"uta":/oshi(26)?\.html/.test(location.pathname)?"oshi":"";if(!k)return;
  var now=Date.now();if(now-(window.__achAt||0)<1500)return;window.__achAt=now;
  var a=ach();a[k]=num(a[k])+1;set("pjskAch",JSON.stringify(a));
},true);
function stats(){
  var a=ach(),c=json("pjskCnt").c||{},s=json("pjskCntSong").s||{},v=json("pjskVsRec"),u=json("pjskUtaVsRec");
  return {draw:num(get("pjskTotal")),chara:Object.keys(c).length,song:Object.keys(s).length,v:{w:num(v.w),l:num(v.l),d:num(v.d)},u:{w:num(u.w),l:num(u.l),d:num(u.d)},ac:num(a.oshi),as:num(a.uta),days:num(a.days)};
}
var PILL="box-sizing:border-box;height:36px;min-height:0;margin:0;border:1.5px solid #4a3a7a;border-radius:999px;background:rgba(255,255,255,.95);color:#1d1533;box-shadow:none;text-shadow:none;transform:none;clip-path:none;font:700 13px/1.2 system-ui,sans-serif;cursor:pointer;white-space:nowrap";
/* 上の1行: 左に「タイトルへ戻る」、右に「💭チャット」「国の絵文字(翻訳)」「⚙設定」。設定の中に 効果音・プロフィール */
var CSS="#pf-row{display:flex;align-items:center;flex-wrap:wrap;gap:8px;padding:6px 0;position:relative;z-index:100;width:100%;box-sizing:border-box}"
+"#pf-row .pf-home,#pf-row #tomodes,#pf-gear{"+PILL+";position:static;display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;width:auto;padding:0 12px;text-decoration:none}"
+"#pf-row .pf-home[hidden],#pf-row #tomodes[hidden]{display:none!important}#pf-row .pf-home::before,#pf-row #tomodes::before,#pf-row .pf-home::after,#pf-row #tomodes::after{display:none}"
+"#pf-wrap{margin-left:auto;position:relative;display:flex;gap:8px}"
+"#pf-chat{"+PILL+";position:static;width:auto;min-width:44px;max-width:9.5em;padding:0 10px;display:block;line-height:32px;overflow:hidden;text-overflow:ellipsis}"
+"#pf-chat.pf-new{position:relative;box-shadow:0 0 0 2px #ff3b5c}#pf-chat.pf-new::after{content:'';position:absolute;top:3px;right:3px;width:9px;height:9px;border-radius:50%;background:#ff3b5c}"
+"#pf-lang,#pf-fr{"+PILL+";position:static;width:44px;padding:0;font-size:20px;display:flex;align-items:center;justify-content:center;flex:none}#pf-lang[hidden]{display:none}"
+"#pj-chat{position:fixed;left:0;top:0;right:0;bottom:0;background:rgba(10,6,22,.45);z-index:9050;display:flex;align-items:flex-end;justify-content:center}#pj-chat[hidden]{display:none}"
+"#pj-chat-box{width:100%;max-width:520px;height:78vh;height:78dvh;display:flex;flex-direction:column;background:#090520;border:1.5px solid #6b5a99;border-bottom:0;border-radius:18px 18px 0 0;overflow:hidden}"
+"#pj-chat-top{display:flex;align-items:center;justify-content:space-between;gap:8px;background:#fff;color:#1d1533;padding:4px 8px 4px 14px;font:700 15px/1.4 system-ui,sans-serif}"
+"#pj-chat-x{"+PILL+";position:static;width:36px;padding:0;flex:none}"
+"#pj-chat-f{flex:1;width:100%;min-height:0;border:0;display:block}"
+"html.pj-embed #pf-row,html.pj-embed #fr-online,html.pj-embed #fr-toast{display:none!important}"
+"#pf-menu{position:absolute;right:0;top:42px;width:250px;background:#fff;color:#1d1533;border:1.5px solid #4a3a7a;border-radius:16px;padding:6px 12px;box-shadow:0 10px 28px rgba(0,0,0,.3);font:700 14px/1.4 system-ui,sans-serif;text-align:left}#pf-menu[hidden]{display:none}"
+".pf-line{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:48px}.pf-line+.pf-line{border-top:1px solid #e4def4}.pf-line>span{white-space:nowrap}"
+"#pf-menu #snd,#pf-menu #fx-snd,#pf-menu #pf-snd,#pf-menu #pf-btn{"+PILL+";position:static;float:none;width:auto;min-width:0}"
+"#pf-menu #snd,#pf-menu #fx-snd,#pf-menu #pf-snd{width:56px;padding:0;display:flex;align-items:center;justify-content:center;font-size:17px}"
+"#pf-menu #snd{font-size:0}#pf-menu #snd::before{display:none}#pf-menu #snd::after{content:'🔊';font-size:17px}#pf-menu #snd[aria-pressed=false]::after{content:'🔇'}"
+"#pf-menu #pf-btn{display:flex;align-items:center;gap:6px;padding:0 12px 0 8px;max-width:160px}#pf-btn i{font-style:normal;font-size:18px}#pf-btn span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}"
+"#pf-back{position:fixed;left:0;top:0;right:0;bottom:0;background:rgba(10,6,22,.66);z-index:9000;display:flex;align-items:flex-start;justify-content:center;padding:24px 14px;overflow:auto}"
+"#pf-back[hidden]{display:none}"
+"#pf-box{width:100%;max-width:420px;background:#fff;color:#1d1533;border-radius:18px;padding:16px;font:14px/1.6 system-ui,sans-serif;text-align:left;box-sizing:border-box}"
+"#pf-box *{box-sizing:border-box}#pf-box h2,#pf-box h3{margin:6px 0;color:#1d1533;text-shadow:none;font-size:18px;text-align:left}#pf-box h3{font-size:15px}"
+"#pf-box label{display:block;margin:8px 0 2px;font-weight:700}#pf-box input{width:100%;font-size:16px;padding:8px;border:1.5px solid #8a7ab8;border-radius:8px;background:#fff;color:#1d1533}"
+"#pf-box small{display:block;color:#55497a}#pf-icons{display:flex;flex-wrap:wrap;gap:6px}"
+"#pf-icons button{font-size:20px;width:42px;height:42px;border-radius:10px;border:2px solid #d6cdee;background:#fff;cursor:pointer}#pf-icons button[aria-pressed=true]{border-color:#6a3fd1;background:#efe8ff}"
+"#pf-stats{display:grid;grid-template-columns:1fr auto;gap:2px 12px;margin:0}#pf-stats dd{margin:0;font-weight:700;text-align:right}"
+"#pf-badges{display:grid;grid-template-columns:1fr 1fr;gap:8px;list-style:none;padding:0;margin:6px 0}#pf-badges li{border:2px solid #ddd;border-radius:12px;padding:6px 8px;color:#777;font-size:12px}#pf-badges li.on{border-color:#d9a400;background:#fff6d6;color:#1d1533}#pf-badges b{display:block;font-size:13px}"
+"#pf-close{display:block;width:100%;margin-top:10px;font:700 15px system-ui;padding:10px;border:0;border-radius:999px;background:#4a3a7a;color:#fff;cursor:pointer}";
function el(tag,attr,text){var e=document.createElement(tag);for(var k in attr||{})e.setAttribute(k,attr[k]);if(text!==undefined)e.textContent=text;return e;}
var btn,back,opener;
function paintBtn(){var p=json("pjskProfile"),n=cleanName(get("pjskName"));btn.textContent="";btn.appendChild(el("i",{"aria-hidden":"true"},ICONS.indexOf(p.icon)>=0?p.icon:"👤"));btn.appendChild(el("span",{},n||t("edit")));btn.setAttribute("aria-label",t("prof"));}
function paintBox(){
  var p=json("pjskProfile"),s=stats(),box=back.firstChild;box.textContent="";
  box.appendChild(el("h2",{id:"pf-h"},t("prof")));
  var l=el("label",{"for":"pf-name"},t("name")),i=el("input",{id:"pf-name",maxlength:"10",autocomplete:"off"});i.value=cleanName(get("pjskName"));
  i.addEventListener("input",function(){var v=cleanName(i.value);set("pjskName",v);var o=document.getElementById("vsname");if(o)o.value=v;paintBtn();window.dispatchEvent(new Event("pjskname"));});
  box.appendChild(l);box.appendChild(i);box.appendChild(el("small",{},t("note")));
  box.appendChild(el("label",{},t("icon")));var g=el("div",{id:"pf-icons",role:"group"});
  ICONS.forEach(function(c){var b=el("button",{type:"button","aria-pressed":String(p.icon===c)},c);b.addEventListener("click",function(){var q=json("pjskProfile");q.icon=c;set("pjskProfile",JSON.stringify(q));[].forEach.call(g.children,function(x){x.setAttribute("aria-pressed",String(x===b));});paintBtn();});g.appendChild(b);});
  box.appendChild(g);
  var bi=el("input",{id:"pf-bio",maxlength:"30",autocomplete:"off"});bi.value=String(p.bio||"").slice(0,30);bi.addEventListener("input",function(){var q=json("pjskProfile");q.bio=bi.value.slice(0,30);set("pjskProfile",JSON.stringify(q));});
  box.appendChild(el("label",{"for":"pf-bio"},t("bio")));box.appendChild(bi);
  box.appendChild(el("h3",{},t("rec")));var d=el("dl",{id:"pf-stats"});
  statRows(s).forEach(function(r){d.appendChild(el("dt",{},t(r[0])));d.appendChild(el("dd",{"data-k":r[0]},r[1]));});
  box.appendChild(d);
  box.appendChild(el("h3",{},t("badge")));var u=el("ul",{id:"pf-badges"});
  badges(s).forEach(function(b){var li=el("li",b[1]?{"class":"on"}:{});li.appendChild(el("b",{},(b[1]?"🏅 ":"🔒 ")+t("b"+b[0])));li.appendChild(document.createTextNode(t("b"+b[0]+"d")));u.appendChild(li);});
  box.appendChild(u);box.appendChild(el("small",{},t("local")));
  var c=el("button",{type:"button",id:"pf-close"},t("close"));c.addEventListener("click",close);box.appendChild(c);
  window.dispatchEvent(new CustomEvent("pjskprofile",{detail:box}));
}
function open(){opener=gear;paintBox();back.hidden=false;back.scrollTop=0;document.getElementById("pf-close").focus({preventScroll:true});}
function close(){back.hidden=true;paintBtn();if(opener&&opener.focus)opener.focus({preventScroll:true});}
var gear,menu,chatBtn,chatBack,chatFrame,langBtn;
/* 翻訳: 今の言語の国の絵文字を出し、押すたびに 日本語→English→繁體中文→한국어 と切り替える */
var LANGS=["ja","en","zh","ko"],FLAGS=["🇯🇵","🇺🇸","🇹🇼","🇰🇷"],NAMES=["日本語","English","繁體中文","한국어"];
/* 💭の横に出す、セカイチャットの最新の1通(5文字まで) */
function preview(){var a=Array.from(window.PJSK_WORLD||"");return a.slice(0,5).join("")+(a.length>5?"…":"");}
function paintLang(){var s=$id("lang");if(!langBtn)return;langBtn.hidden=!s;if(!s)return;var i=Math.max(0,LANGS.indexOf(s.value));langBtn.textContent=FLAGS[i];var l=t("lg")+" ("+NAMES[i]+")";langBtn.setAttribute("aria-label",l);langBtn.title=l;}
function nextLang(){var s=$id("lang");if(!s)return;s.value=LANGS[(LANGS.indexOf(s.value)+1)%LANGS.length];s.dispatchEvent(new Event("change",{bubbles:true}));paintLang();}
/* どの画面でも開けるチャット: 今のページの上に、chat.html を重ねて表示する(ページは移動しない)。重ねて開いた側は embed=1 */
var EMBED=/[?&]embed=1(&|$)/.test(location.search)&&window.parent!==window;
function paintChat(){
  if(chatBtn){var w=preview(),v="💭"+w;if(chatBtn.textContent!==v)chatBtn.textContent=v;var nw=!!window.PJSK_UNREAD;chatBtn.classList.toggle("pf-new",nw);var cl=(nw?"● ":"")+t("sekai")+(w?": "+w:"");chatBtn.setAttribute("aria-label",cl);chatBtn.title=cl;}
  if(chatBack){$id("pj-chat-h").textContent=t("sekai");$id("pj-chat-x").setAttribute("aria-label",t("close"));chatFrame.title=t("sekai");}
}
function openChat(hash){
  if(EMBED){if(hash)location.hash=hash;return;}
  if(!chatBack){
    chatBack=el("div",{id:"pj-chat","data-noi18n":""});
    var box=el("div",{id:"pj-chat-box",role:"dialog","aria-modal":"true","aria-labelledby":"pj-chat-h"}),head=el("div",{id:"pj-chat-top"});
    var x=el("button",{type:"button",id:"pj-chat-x"},"✕");x.addEventListener("click",closeChat);
    head.appendChild(el("b",{id:"pj-chat-h"}));head.appendChild(x);
    chatFrame=el("iframe",{id:"pj-chat-f"});chatFrame.src=BASE+"chat.html?embed=1"+(hash?"#"+hash:"");
    box.appendChild(head);box.appendChild(chatFrame);chatBack.appendChild(box);document.body.appendChild(chatBack);
    chatBack.addEventListener("click",function(e){if(e.target===chatBack)closeChat();});
  }else if(hash){try{chatFrame.contentWindow.location.hash=hash;}catch(e){}}
  chatBack.hidden=false;paintChat();
}
function closeChat(){if(chatBack){chatBack.hidden=true;chatBtn.focus({preventScroll:true});}}
function $id(i){return document.getElementById(i);}
/* ページごとに別の場所にあるボタンを集める。効果音は設定の中、戻るは左端へ。翻訳の選択欄は隠して、国の絵文字のボタンから切り替える */
function gather(){
  var row=$id("pf-row"),wrap=$id("pf-wrap"),snd=$id("snd")||$id("fx-snd"),ls=menu.querySelector('[data-line="sound"]');
  if(snd){var own=$id("pf-snd");if(own)own.remove();if(snd.parentNode!==ls)ls.appendChild(snd);}
  else if(!$id("pf-snd")){var b=el("button",{type:"button",id:"pf-snd","data-noi18n":""});b.addEventListener("click",function(){set("pjskSound",get("pjskSound")==="off"?"on":"off");paintSnd();});ls.appendChild(b);paintSnd();}
  var lang=$id("lang");if(lang)lang.style.setProperty("display","none","important");
  var h=$id("nav-title")||document.querySelector("a.back,a.top,a.pf-home");
  /* 入口(タイトル)のページには戻るを出さない */
  if(!h&&location.pathname!=="/"&&location.pathname!=="/index.html")h=el("a",{href:"/"});
  if(h&&h.parentNode!==row){h.classList.add("pf-home");h.setAttribute("data-noi18n","");row.insertBefore(h,row.firstChild);}
  var m=$id("tomodes");if(m&&m.parentNode!==row)row.insertBefore(m,wrap);
}
function paintSnd(){var b=$id("pf-snd");if(!b)return;var on=get("pjskSound")!=="off";b.textContent=on?"🔊":"🔇";b.setAttribute("aria-pressed",String(on));b.setAttribute("aria-label",t("sound"));}
function paintBar(){
  gear.textContent="⚙ "+t("set");
  [].forEach.call(menu.querySelectorAll(".pf-line>span[data-k2]"),function(x){x.textContent=t(x.getAttribute("data-k2"));});
  var h=document.querySelector("#pf-row .pf-home");if(h&&h.textContent!==t("home"))h.textContent=t("home");
  paintSnd();paintBtn();paintChat();paintLang();
}
function showMenu(on){menu.hidden=!on;gear.setAttribute("aria-expanded",String(on));}
function start(){
  var st=el("style",{},CSS);document.head.appendChild(st);
  var row=el("div",{id:"pf-row"}),wrap=el("div",{id:"pf-wrap"});
  gear=el("button",{type:"button",id:"pf-gear","aria-expanded":"false","aria-controls":"pf-menu","data-noi18n":""});
  menu=el("div",{id:"pf-menu"});menu.hidden=true;
  ["sound","prof"].forEach(function(k){var d=el("div",{"class":"pf-line","data-line":k});d.appendChild(el("span",{"data-k2":k,"data-noi18n":""}));menu.appendChild(d);});
  btn=el("button",{type:"button",id:"pf-btn","aria-haspopup":"dialog","data-noi18n":""});menu.querySelector('[data-line="prof"]').appendChild(btn);
  if(!EMBED&&!/chat\.html$/.test(location.pathname)){chatBtn=el("button",{type:"button",id:"pf-chat","aria-haspopup":"dialog","data-noi18n":""});chatBtn.addEventListener("click",function(){showMenu(false);openChat();});wrap.appendChild(chatBtn);}
  if(EMBED)document.documentElement.classList.add("pj-embed");
  if(!EMBED){langBtn=el("button",{type:"button",id:"pf-lang","data-noi18n":""});langBtn.hidden=true;langBtn.addEventListener("click",function(){showMenu(false);nextLang();});wrap.appendChild(langBtn);}
  wrap.appendChild(gear);wrap.appendChild(menu);row.appendChild(wrap);
  var host=document.querySelector("main")||document.body;host.insertBefore(row,host.firstChild);
  back=el("div",{id:"pf-back","data-noi18n":""});back.hidden=true;back.appendChild(el("div",{id:"pf-box",role:"dialog","aria-modal":"true","aria-labelledby":"pf-h"}));document.body.appendChild(back);
  gear.addEventListener("click",function(){showMenu(menu.hidden);});
  btn.addEventListener("click",function(){showMenu(false);open();});
  back.addEventListener("click",function(e){if(e.target===back)close();});
  document.addEventListener("click",function(e){if(!menu.hidden&&!wrap.contains(e.target))showMenu(false);},true);
  document.addEventListener("keydown",function(e){if(e.key==="Escape"){if(chatBack&&!chatBack.hidden)closeChat();else if(!back.hidden)close();else if(!menu.hidden){showMenu(false);gear.focus();}}if(back.contains(e.target))e.stopPropagation();},true);
  function redraw(){paintBar();if(!back.hidden)paintBox();}
  window.addEventListener("pjskworld",paintChat);window.addEventListener("pjskunread",paintChat);window.addEventListener("pjsklang",redraw);window.addEventListener("pageshow",redraw);
  document.addEventListener("change",function(e){if(e.target&&e.target.id==="lang")setTimeout(redraw,50);});
  new MutationObserver(redraw).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  gather();paintBar();setTimeout(function(){gather();paintBar();},300);
  window.PJSK_PROFILE_API={get:get,set:set,del:function(k){delete mem[k];try{localStorage.removeItem(k);}catch(e){}},close:close,openChat:openChat,card:card,cardView:cardView,icon:function(){var i=json("pjskProfile").icon;return ICONS.indexOf(i)>=0?i:"";}};
  (function next(list){if(!list.length)return;var sc=document.createElement("script");sc.src=BASE+list[0];sc.onload=sc.onerror=function(){next(list.slice(1));};document.head.appendChild(sc);})(["kokuchi.js","firebase-config.js","friends.js","help.js","account.js"]);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
