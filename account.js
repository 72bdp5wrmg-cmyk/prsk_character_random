/* アカウント: Googleでログインすると、名前・アイコン・ひとこと・実績を、別の端末やブラウザでも使える。
   保存先は private/<自分の番号>。本人しか読み書きできない(Firebase の「ルール」で決める)。パスワードはこのサイトに入力しない。 */
(function(){
"use strict";
var P=window.PJSK_PROFILE_API,FR=window.PJSK_FR;
if(!P||!FR||!FR.ready||window.PJSK_ACCOUNT||document.documentElement.classList.contains("pj-embed"))return;window.PJSK_ACCOUNT=true;
/* アカウントと一緒に移す保存内容。効果音と言語は端末ごとのまま */
var KEYS=["pjskName","pjskProfile","pjskTotal","pjskCnt","pjskCntSong","pjskVsRec","pjskUtaVsRec","pjskAch","pjskFr","pjskOnline","pjskCard"];
var T={
h:["アカウント","Account","帳號","계정"],
intro:["Googleでログインすると、名前・アイコン・実績を、別の端末でも使えます。","Sign in with Google to use your name, icon and record on other devices.","使用 Google 登入後，可在其他裝置使用名字、圖示和紀錄。","Google로 로그인하면 다른 기기에서도 이름·아이콘·기록을 쓸 수 있어요."],
login:["Googleでログイン","Sign in with Google","使用 Google 登入","Google로 로그인"],
logout:["ログアウト(アカウントを切り替える)","Sign out (switch accounts)","登出（切換帳號）","로그아웃 (계정 전환)"],
as:["ログイン中: ","Signed in: ","登入中：","로그인 중: "],
again:["もう一度押すと実行","Tap again to confirm","再按一次確認","한 번 더 누르면 실행"],
lose:["このGoogleアカウントには、すでにデータがあります。切り替えると、今のログインしていない状態のフレンドは引き継がれません。","This Google account already has data. If you switch, friends added while signed out will not carry over.","此 Google 帳號已有資料。切換後，未登入時的好友不會保留。","이 Google 계정에는 이미 데이터가 있어요. 전환하면 로그인하지 않은 상태의 친구는 이어지지 않아요."],
sw:["このアカウントに切り替える","Switch to this account","切換到此帳號","이 계정으로 전환"],
wait:["読み込み中…","Loading…","讀取中…","불러오는 중…"],
popup:["ログインの画面を開けませんでした。SafariやChromeで開いて、もう一度試してね。","Couldn't open the sign-in window. Open this page in Safari or Chrome and try again.","無法開啟登入視窗。請用 Safari 或 Chrome 開啟後再試。","로그인 창을 열지 못했어요. Safari나 Chrome에서 다시 시도해 주세요."],
off:["Googleログインは準備中です。","Google sign-in is coming soon.","Google 登入準備中。","Google 로그인은 준비 중이에요."],
fail:["つながりませんでした。時間をおいて、もう一度試してね。","Couldn't connect. Try again later.","無法連線，請稍後再試。","연결하지 못했어요. 잠시 후 다시 시도해 주세요."]};
function t(k){return T[k][FR.lang()];}
var M=null,auth=null,pending=null,msg="",host=null,queue=Promise.resolve();
function ls(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function snap(){var o={};KEYS.forEach(function(k){var v=ls(k);if(v!==null)o[k]=v;});return o;}
function put(o){KEYS.forEach(function(k){if(typeof o[k]==="string")P.set(k,o[k]);else P.del(k);});}
function str(o){return JSON.stringify(KEYS.map(function(k){return typeof o[k]==="string"?o[k]:null;}));}
/* 2台で別々に遊んだとき: 数は大きいほうを残し、文字はこの端末のものを残す */
function mix(a,b){
  if(a===undefined)return b;if(b===undefined)return a;
  if(typeof a==="number"&&typeof b==="number")return Math.max(a,b);
  if(a&&b&&typeof a==="object"&&typeof b==="object"){var o={},k;for(k in b)o[k]=b[k];for(k in a)o[k]=mix(a[k],b[k]);return o;}
  return a;
}
function merge(a,b){
  var o={};KEYS.forEach(function(k){var x=a[k],y=b[k],v;
    if(x===undefined||y===undefined)v=x===undefined?y:x;
    else{try{var p=JSON.parse(x),q=JSON.parse(y);v=typeof p==="number"||(p&&typeof p==="object")?JSON.stringify(mix(p,q)):x;}catch(e){v=x;}}
    if(v!==undefined)o[k]=v;});
  return o;
}
function google(u){return !!u&&!u.isAnonymous&&(u.providerData||[]).some(function(p){return p.providerId==="google.com";});}
function node(uid){return FR.ref("private/"+uid);}
function read(uid){return FR.db().get(node(uid)).then(function(s){var v=s.val();if(!v)return null;var d={};try{d=JSON.parse(v.d)||{};}catch(e){}return {t:v.t,d:d};});}
function write(uid){
  var d=snap(),D=FR.db();
  return D.set(node(uid),{d:JSON.stringify(d),t:D.serverTimestamp()}).then(function(){P.set("pjskBase",str(d));return read(uid);}).then(function(c){if(c)P.set("pjskSyncT",String(c.t));});
}
/* 同期は1つずつ順番に */
function sync(full){
  var u=auth&&auth.currentUser;if(!google(u)||ls("pjskAcct")!==u.uid)return queue;
  queue=queue.catch(function(){}).then(function(){
    var dirty=str(snap())!==ls("pjskBase");
    if(!full&&!dirty)return;
    return read(u.uid).then(function(c){
      if(!c)return write(u.uid);
      if(String(c.t)!==ls("pjskSyncT")){
        if(dirty){put(merge(snap(),c.d));return write(u.uid).then(repaint);}
        put(c.d);P.set("pjskBase",str(c.d));P.set("pjskSyncT",String(c.t));repaint();return;
      }
      if(dirty)return write(u.uid);
    });
  });
  return queue;
}
function repaint(){window.dispatchEvent(new Event("pjsklang"));}
/* ログインした直後。前の持ち主の内容を、別のアカウントに混ぜない */
function adopt(u){
  var prev=ls("pjskAcct")||"";
  return u.getIdToken(true).then(function(){
    if(prev===u.uid)return sync(true);
    return read(u.uid).then(function(c){
      if(c){if(!prev)P.set("pjskGuest",JSON.stringify(snap()));put(c.d);P.set("pjskAcct",u.uid);P.set("pjskBase",str(c.d));P.set("pjskSyncT",String(c.t));return;}
      if(prev)put({});
      P.del("pjskGuest");P.set("pjskAcct",u.uid);return write(u.uid);
    });
  });
}
function fail(e){
  var c=(e&&e.code)||"";pending=null;
  msg=/popup-closed|cancelled-popup/.test(c)?"":/popup-blocked|disallowed|not-supported|web-storage/.test(c)?"popup":/operation-not-allowed|unauthorized-domain/.test(c)?"off":"fail";
  draw();
}
function done(r){return adopt(r.user||r).then(function(){location.reload();});}
/* ボタンを押した直後に開かないと、ログインの画面がふさがれるので、先に読み込んでおく */
function login(){
  var G=M.auth.GoogleAuthProvider,prov=new G(),u=auth.currentUser;prov.setCustomParameters({prompt:"select_account"});msg="";
  var go=u&&u.isAnonymous?M.auth.linkWithPopup(u,prov):M.auth.signInWithPopup(auth,prov);
  go.then(done).catch(function(e){
    if(e&&e.code==="auth/credential-already-in-use"){
      var cred=G.credentialFromError(e);
      if(ls("pjskFr")==="1"){pending=cred;draw();return;}
      return M.auth.signInWithCredential(auth,cred).then(done);
    }
    throw e;
  }).catch(fail);
}
function logout(){
  var u=auth.currentUser;msg="";
  /* 保存できないときは、ログアウトしない(内容を失わないように) */
  sync(true).then(function(){return FR.offline();}).then(function(){return M.auth.signOut(auth);}).then(function(){
    var g={};try{g=JSON.parse(ls("pjskGuest")||"{}")||{};}catch(e){}
    if(u){put(g);["pjskAcct","pjskBase","pjskSyncT","pjskGuest"].forEach(P.del);}
    location.reload();
  }).catch(fail);
}
function mask(s){return String(s||"").replace(/^(.{1,3})[^@]*@/,"$1***@");}
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;}
function button(id,text,fn,twice){
  var b=el("button","fr-main",text);b.type="button";b.id=id;
  b.addEventListener("click",function(){if(twice&&!b.dataset.arm){b.dataset.arm="1";b.textContent=t("again");setTimeout(function(){delete b.dataset.arm;b.textContent=text;},3000);return;}fn();});
  return b;
}
function draw(){
  if(!host||!host.isConnected)return;
  host.textContent="";host.appendChild(el("h3","",t("h")));
  if(!auth){host.appendChild(el("small","",msg?t(msg):t("wait")));return;}
  var u=auth.currentUser;
  if(google(u)&&ls("pjskAcct")===u.uid){
    var mail=u.email||((u.providerData||[])[0]||{}).email;
    host.appendChild(el("p","",t("as")+mask(mail)));host.appendChild(button("ac-out",t("logout"),logout,true));
  }else if(pending){
    host.appendChild(el("small","",t("lose")));
    host.appendChild(button("ac-switch",t("sw"),function(){var c=pending;pending=null;FR.offline().then(function(){return M.auth.signInWithCredential(auth,c);}).then(done).catch(fail);},true));
  }else{
    host.appendChild(el("small","",t("intro")));host.appendChild(button("ac-in",t("login"),login));
  }
  if(msg)host.appendChild(el("small","",t(msg)));
}
var ready=null;
function prepare(){
  if(ready)return ready;
  ready=FR.load().then(function(m){
    M=m;var a=m.auth.getAuth(m.app);
    return a.authStateReady().then(function(){auth=a;});
  });
  ready.catch(function(){ready=null;msg="fail";draw();});
  return ready;
}
window.addEventListener("pjskprofile",function(e){
  host=el("div");host.id="ac-box";
  var before=e.detail.querySelector("label");e.detail.insertBefore(host,before);
  msg="";draw();prepare().then(draw,function(){});
});
/* ログイン中の端末は、開いたとき・戻ってきたとき・閉じる前と、20秒ごとに保存する */
function resume(){prepare().then(function(){var u=auth.currentUser;if(!google(u))return;if(ls("pjskAcct")===u.uid)return sync(true);return done({user:u});}).catch(function(){});}
if(ls("pjskAcct"))resume();
document.addEventListener("visibilitychange",function(){if(ls("pjskAcct")&&auth)sync(document.visibilityState==="visible").catch(function(){});});
setInterval(function(){if(auth)sync(false).catch(function(){});},20000);
})();
