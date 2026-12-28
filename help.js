/* 設定メニューに「通知のオン・オフ」「遊び方」「不具合・要望」を足す。profile.js が friends.js の後に読み込む */
(function(){
"use strict";
var VOTE_END=1798901940000,SLOTS=["1","2","3","4","5"];
var menu=document.getElementById("pf-menu"),FR=window.PJSK_FR;
if(!menu)return;
var BASE=((document.currentScript&&document.currentScript.src)||"").replace(/[^\/]*$/,"");
var T={
nc:["チャットの通知","Chat alerts","聊天通知","채팅 알림"],nv:["投票の通知","Vote alerts","投票通知","투표 알림"],
how:["遊び方","How to use","使用說明","사용 방법"],open:["開く","Open","開啟","열기"],
fb:["不具合・要望","Bug / request","問題回報・建議","오류·건의"],write:["書く","Write","填寫","쓰기"],
note:["運営者だけが読みます。本名・学校名・連絡先・パスワードは書かないでね。本文と一緒に、ページ名と端末・ブラウザの種類も送ります。","Only the site owner reads this. Don't write your real name, school, contact details or passwords. The page name and your device and browser type are sent with it.","只有站長會看到。請勿填寫真名、學校、聯絡方式或密碼。頁面名稱及裝置、瀏覽器類型會一併送出。","운영자만 읽어요. 실명·학교·연락처·비밀번호는 쓰지 마세요. 페이지 이름과 기기·브라우저 종류도 함께 보내요."],
bug:["不具合","Bug","問題","오류"],req:["要望","Request","建議","건의"],
body:["内容(200文字まで)","Details (up to 200 characters)","內容（最多200字）","내용(200자까지)"],
send:["送る","Send","送出","보내기"],close:["閉じる","Close","關閉","닫기"],
sending:["送っています…","Sending…","傳送中…","보내는 중…"],
sent:["送りました。ありがとうございます！","Sent. Thank you!","已送出，謝謝！","보냈어요. 고마워요!"],
full:["送れるのは5件までです。","You can send up to 5.","最多可傳送5則。","5건까지만 보낼 수 있어요."],
empty:["内容を書いてください。","Please write something.","請填寫內容。","내용을 써 주세요."],
fail:["送れませんでした。時間をおいて、もう一度試してね。","Couldn't send. Try again later.","無法送出，請稍後再試。","보내지 못했어요. 잠시 후 다시 해 주세요."]};
function get(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function set(k,v){try{localStorage.setItem(k,v);}catch(e){}}
function t(k){var i=document.getElementById("lang")?({en:1,"zh-Hant":2,ko:3}[document.documentElement.lang]||0):Math.max(0,["ja","en","zh","ko"].indexOf(get("pjskLang")));return T[k][i];}
function el(tag,text,cls){var e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;e.setAttribute("data-noi18n","");return e;}
var style=el("style",".hp-b{box-sizing:border-box;min-width:64px;height:36px;margin:0;padding:0 14px;border:1.5px solid #4a3a7a;border-radius:999px;background:#fff;color:#1d1533;font:700 13px/33px system-ui,sans-serif;text-align:center;text-decoration:none;cursor:pointer;box-shadow:none;width:auto}.hp-b.on{background:#4a3a7a;color:#fff}"
+"#hp-back{position:fixed;left:0;top:0;right:0;bottom:0;background:rgba(10,6,22,.66);z-index:9200;display:flex;align-items:flex-start;justify-content:center;padding:24px 14px;overflow:auto}#hp-back[hidden]{display:none}"
+"#hp-box{box-sizing:border-box;width:100%;max-width:420px;background:#fff;color:#1d1533;border-radius:18px;padding:16px;font:14px/1.7 system-ui,sans-serif;text-align:left}#hp-box h2{font-size:18px;margin:0 0 6px;color:#1d1533;text-shadow:none}"
+"#hp-box textarea{box-sizing:border-box;width:100%;font-size:16px;padding:8px;border:1.5px solid #8a7ab8;border-radius:10px;background:#fff;color:#1d1533}#hp-box .row{display:flex;gap:8px;margin:8px 0;flex-wrap:wrap}");
document.head.appendChild(style);
var lines=[];
function line(k,control){var d=el("div",undefined,"pf-line"),s=el("span",t(k));d.appendChild(s);d.appendChild(control);menu.appendChild(d);lines.push([s,k]);return d;}
/* 通知のオン・オフ: オフにすると、未読の赤い丸と NEW を出さない(端末ごと) */
var toggles=[];
function toggle(k,key){
  var b=el("button","","hp-b");b.type="button";
  function paint(){var on=get(key)!=="off";b.textContent=on?"ON":"OFF";b.className="hp-b"+(on?" on":"");b.setAttribute("aria-pressed",String(on));b.setAttribute("aria-label",t(k));}
  b.addEventListener("click",function(){set(key,get(key)==="off"?"on":"off");paint();if(FR&&FR.mark&&FR.state.uid)FR.mark();});
  paint();toggles.push(paint);return line(k,b);
}
if(FR&&FR.ready){toggle("nc","pjskNotiChat");if(Date.now()<VOTE_END)toggle("nv","pjskNotiVote");}
var how=el("a",t("open"),"hp-b");how.href=BASE+"howto.html";how.target="_top";line("how",how);
/* 不具合・要望: feedback/{自分のID}/{1〜5} に、新しく書くだけ。運営者は Firebase の画面で読む */
var back,box;
function close(){back.hidden=true;box.textContent="";}
function device(){return String(navigator.userAgent).slice(0,200);}
function submit(kind,text){
  return FR.load().then(function(m){var a=m.auth.getAuth(m.app);return a.authStateReady().then(function(){return a.currentUser?{user:a.currentUser}:m.auth.signInAnonymously(a);});}).then(function(c){
    var D=FR.db(),base="feedback/"+c.user.uid;
    return D.get(FR.ref(base)).then(function(s){
      var used=s.val()||{},free=SLOTS.filter(function(n){return !used[n];})[0];
      if(!free)return "full";
      return D.set(FR.ref(base+"/"+free),{k:kind,m:text,p:location.pathname.slice(-40),d:device(),t:D.serverTimestamp()}).then(function(){return "sent";});
    });
  });
}
function openBox(){
  menu.hidden=true;box.textContent="";
  var h=el("h2",t("fb"));h.id="hp-h";box.appendChild(h);box.appendChild(el("p",t("note")));
  var kind="bug",kinds=el("div",undefined,"row"),ks=[];
  ["bug","req"].forEach(function(k){var b=el("button",t(k),"hp-b"+(k===kind?" on":""));b.type="button";b.addEventListener("click",function(){kind=k;ks.forEach(function(x){x.className="hp-b"+(x===b?" on":"");x.setAttribute("aria-pressed",String(x===b));});});b.setAttribute("aria-pressed",String(k===kind));ks.push(b);kinds.appendChild(b);});
  box.appendChild(kinds);
  var lab=el("label",t("body")),ta=el("textarea");lab.htmlFor=ta.id="hp-text";ta.rows=5;ta.maxLength=200;box.appendChild(lab);box.appendChild(ta);
  var msg=el("p","");msg.id="hp-msg";msg.setAttribute("role","status");box.appendChild(msg);
  var row=el("div",undefined,"row"),send=el("button",t("send"),"hp-b on"),x=el("button",t("close"),"hp-b");send.type=x.type="button";send.id="hp-send";x.id="hp-close";
  send.addEventListener("click",function(){
    var text=ta.value.trim();if(!text){msg.textContent=t("empty");return;}
    send.disabled=true;msg.textContent=t("sending");
    submit(kind,text).then(function(r){msg.textContent=t(r);if(r==="sent")ta.value="";send.disabled=false;},function(){msg.textContent=t("fail");send.disabled=false;});
  });
  x.addEventListener("click",close);row.appendChild(send);row.appendChild(x);box.appendChild(row);back.hidden=false;
}
if(FR&&FR.ready){
  back=el("div");back.id="hp-back";back.hidden=true;box=el("div");box.id="hp-box";box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");box.setAttribute("aria-labelledby","hp-h");back.appendChild(box);document.body.appendChild(back);
  back.addEventListener("click",function(e){if(e.target===back)close();});
  /* 文字を打っている間は、ページ側のキー操作を動かさない */
  back.addEventListener("keydown",function(e){if(e.key==="Escape")close();e.stopPropagation();});
  var w=el("button",t("write"),"hp-b");w.type="button";w.id="hp-fb";w.addEventListener("click",openBox);line("fb",w);
}
function redraw(){lines.forEach(function(x){x[0].textContent=t(x[1]);});toggles.forEach(function(f){f();});how.textContent=t("open");var w=document.getElementById("hp-fb");if(w)w.textContent=t("write");}
window.addEventListener("pjsklang",redraw);window.addEventListener("pageshow",redraw);
new MutationObserver(redraw).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();
