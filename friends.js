/* フレンド・オンライン表示・招待。Firebase の匿名ログインを使う(名前やメールの入力は不要)。
   相手の文字は必ず textContent で出す。だれが何を読み書きできるかは Firebase の「ルール」で決める(このファイルだけでは守れない)。 */
(function(){
"use strict";
var P=window.PJSK_PROFILE_API;if(!P||window.PJSK_FRIENDS)return;window.PJSK_FRIENDS=true;
var VOTE_URL=((document.currentScript&&document.currentScript.src)||"/prsk_character_random/").replace(/[^\/]*$/,"")+"senkyo.html"; /* 総選挙の投票ページ */
var CFG=window.PJSK_FIREBASE||{},READY=!!CFG.apiKey;
var DB_URL="https://prsk-character-random-default-rtdb.asia-southeast1.firebasedatabase.app",SDK="https://www.gstatic.com/firebasejs/13.4.0/";
var GAME="/prsk_character_random/",MSG_MAX=60;
var T={
fr:["フレンド","Friends","好友","친구"],
soon:["フレンド機能は準備中です。","Friends are coming soon.","好友功能準備中。","친구 기능은 준비 중이에요."],
intro:["フレンド機能を使うと、申請・招待・オンライン表示ができます。名前はほかの人にも見えます。本名・学校名・連絡先は、名前や文章に書かないでください。","With Friends you can send requests, invite, and show your online status. Others can see your name. Never write your real name, school or contact details.","使用好友功能可申請、邀請及顯示上線狀態。名字會被他人看到。請勿填寫真名、學校或聯絡方式。","친구 기능으로 신청·초대·접속 표시를 할 수 있어요. 이름은 다른 사람에게 보여요. 본명·학교·연락처는 쓰지 마세요."],
start:["フレンド機能を使う","Start using Friends","開始使用好友功能","친구 기능 사용하기"],
needname:["先にプロフィールで名前を決めてください。","Set your name in Profile first.","請先在個人檔案設定名字。","먼저 프로필에서 이름을 정해 주세요."],
on:["● オンライン","● Online","● 上線","● 온라인"],off:["○ オフライン","○ Offline","○ 離線","○ 오프라인"],
status:["ほかの人への表示","Shown to others","對他人顯示","다른 사람에게 표시"],
mycode:["あなたのフレンドコード","Your friend code","你的好友代碼","내 친구 코드"],copy:["コピー","Copy","複製","복사"],copied:["コピーしました","Copied","已複製","복사했어요"],
addcode:["コードで申請する","Request by code","用代碼申請","코드로 신청"],find:["さがす","Find","搜尋","찾기"],nocode:["そのコードの人はいません。","No one has that code.","找不到此代碼。","그 코드의 사람이 없어요."],
reqs:["届いた申請","Requests","收到的申請","받은 신청"],list:["フレンド","Friends","好友","친구"],vote:["書き下ろし楽曲 総選挙2026","Original Song Election 2026","原創歌曲總選舉2026","오리지널 곡 총선거 2026"],votego:["投票する ›","Vote ›","投票 ›","투표하기 ›"],onl:["オンラインのプレイヤー","Players online","上線中的玩家","접속 중인 플레이어"],
blocked:["ブロックした人","Blocked","已封鎖","차단한 사람"],none:["いません","None","沒有","없어요"],
ask:["フレンド申請","Add friend","加好友","친구 신청"],accept:["承認","Accept","接受","수락"],deny:["拒否","Decline","拒絕","거절"],block:["ブロック","Block","封鎖","차단"],unblock:["解除","Unblock","解除","해제"],
report:["通報","Report","檢舉","신고"],again:["もう一度押すと実行","Tap again to confirm","再按一次確認","한 번 더 누르면 실행"],remove:["削除","Remove","刪除","삭제"],
to:["{n}さんに申請する","Friend request to {n}","向 {n} 申請好友","{n}님에게 친구 신청"],msg:["申請の文章(60文字まで)","Message (up to 60 characters)","申請訊息（最多60字）","신청 문구(60자까지)"],
ex1:["対戦ありがとう!また遊ぼうね","Thanks for the match! Let's play again","謝謝對戰！下次再一起玩","대전 고마워요! 또 놀아요"],
ex2:["推しの話がしたいです!","I'd love to chat about our favorites!","想聊聊推角！","최애 이야기 하고 싶어요!"],
ex3:["一緒にアキネーターで遊びませんか?","Want to play Akinator together?","要一起玩猜猜看嗎？","같이 아키네이터 할래요?"],
ex4:["よかったらフレンドになってください","Please be my friend","可以和我當好友嗎？","친구가 되어 주세요"],
send:["送る","Send","送出","보내기"],back:["もどる","Back","返回","뒤로"],close:["閉じる","Close","關閉","닫기"],
sent:["申請を送りました。","Request sent.","已送出申請。","신청을 보냈어요."],fail:["送れませんでした。","Couldn't send.","無法送出。","보내지 못했어요."],
bad:["URL・@・長い数字は送れません。","Links, @ and long numbers can't be sent.","不能傳送網址、@或長串數字。","링크·@·긴 숫자는 보낼 수 없어요."],
reported:["通報して、ブロックしました。","Reported and blocked.","已檢舉並封鎖。","신고하고 차단했어요."],
neterr:["つながりませんでした。時間をおいて、もう一度試してね。","Couldn't connect. Try again later.","無法連線，請稍後再試。","연결하지 못했어요. 잠시 후 다시 해 주세요."],
invite:["フレンドを招待","Invite friends","邀請好友","친구 초대"],inv:["招待","Invite","邀請","초대"],invsent:["招待しました","Invited","已邀請","초대했어요"],
got:["{n}さんから対戦の招待","{n} invited you to a match","{n} 邀請你對戰","{n}님의 대전 초대"],join:["参加する","Join","加入","참가"],later:["あとで","Later","稍後","나중에"],
chat:["チャット","Chat","聊天","채팅"],
after:["いっしょに遊んだ人","People you just played with","剛剛一起玩的人","방금 함께한 사람"],isfr:["フレンドです","Friends","已是好友","친구예요"],login:["使うと見られます","Start Friends to see more","開始使用後可申請","사용하면 신청할 수 있어요"],
prof:["プロフィール","Profile","個人檔案","프로필"],share:["ひとこと・実績を、ほかの人にも見せる","Show my About me and record to others","向他人公開一句話和紀錄","한마디·기록을 다른 사람에게 공개"],
sharefail:["公開できませんでした。","Couldn't share it.","無法公開。","공개하지 못했어요."],biobad:["URL・@・長い数字を含むひとことは、見せません。","An About me with links, @ or long numbers is not shown.","含網址、@或長串數字的一句話不會公開。","링크·@·긴 숫자가 든 한마디는 공개되지 않아요."],
loading:["読み込み中…","Loading…","讀取中…","불러오는 중…"],private:["ひとこと・実績は公開していません。","About me and record are not shared.","未公開一句話和紀錄。","한마디·기록은 비공개예요."],
badge:["バッジ","Badges","徽章","배지"]};
function lang(){var i=["ja","en","zh","ko"].indexOf(P.get("pjskLang"));if(document.getElementById("lang"))return {en:1,"zh-Hant":2,ko:3}[document.documentElement.lang]||0;return i<0?0:i;}
function t(k,n){var s=T[k][lang()];return n===undefined?s:s.replace("{n}",n);}
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;}
function btn(text,fn,cls){var b=el("button",cls||"fr-b",text);b.type="button";b.addEventListener("click",function(){fn(b);});return b;}
/* 押し間違いを防ぐ: 2回押して実行 */
function twice(text,fn){return btn(text,function(b){if(b.dataset.arm){fn();return;}b.dataset.arm="1";b.textContent=t("again");setTimeout(function(){delete b.dataset.arm;b.textContent=text;},3000);},"fr-b fr-w");}
function clean(s,n){return String(s||"").replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069<>]/g,"").trim().slice(0,n);}
function badText(s){return /https?:|www\.|@|＠|[0-9０-９]{7,}/i.test(s);}
function myName(){var n=clean(P.get("pjskName"),10);return badText(n)?"":n;}
function myIcon(){return P.icon()||"👤";}
var gone=false; /* アカウント削除中は、何も書き直さない */
var F={uid:null,code:"",reqs:{},friends:{},blocks:{},online:{},invites:{},offset:0},D,db,conn,beat,starting=null,view={k:"home"},flash="";
function started(){return P.get("pjskFr")==="1";}
function visible(){return P.get("pjskOnline")==="on";}
function ref(p){return D.ref(db,p);}
/* 右上の💭に出す、セカイチャット(全体)の最新の1通。ブロックした人と、出してはいけない文字は飛ばす */
function worldTop(){
  var w=F.world||{},k=Object.keys(w).sort(),i,m,x="";
  for(i=k.length-1;i>=0;i--){m=w[k[i]];if(!m||F.blocks[m.u])continue;x=clean(m.m,100);if(x&&!badText(x))break;x="";}
  if(window.PJSK_WORLD!==x){window.PJSK_WORLD=x;window.dispatchEvent(new Event("pjskworld"));}
}
/* オンラインの印は5分ごとに更新する(1分ごとだと、全員に届く通信が多すぎるため)。閉じた人の印は、サーバーがすぐ消す */
var BEAT=300000,ALIVE=660000,AWAY=60000;
function isOnline(uid){var o=F.online[uid],now=Date.now()+F.offset,k;for(k in o||{}){if(o[k]&&now-o[k].t<ALIVE)return o[k];}return null;}

/* ---- 接続 ---- */
var mods=null;
function load(){
  if(mods)return mods;
  mods=Promise.all([import(SDK+"firebase-app.js"),import(SDK+"firebase-database.js"),import(SDK+"firebase-auth.js")]).then(function(m){
    var app=m[0].initializeApp({apiKey:CFG.apiKey,authDomain:CFG.authDomain,projectId:CFG.projectId,appId:CFG.appId,databaseURL:DB_URL},"friends");
    D=m[1];db=D.getDatabase(app);
    D.onValue(ref(".info/serverTimeOffset"),function(s){F.offset=s.val()||0;});
    D.onValue(ref("online"),function(s){F.online=s.val()||{};paint();},function(){});
    rest();
    return {auth:m[2],app:app};
  });
  mods.catch(function(){mods=null;});
  return mods;
}
/* 見ていないタブは、1分たったら接続を切る(同時に100人までのため)。戻ってきたら、すぐつなぎなおす。対戦の部屋にいる間は切らない */
function rest(){
  var timer=0,off=false;
  function busy(){try{var v=window.PJSK_VS&&window.PJSK_VS();return !!(v&&v.code);}catch(e){return false;}}
  function check(){
    clearTimeout(timer);
    if(!document.hidden){if(off){off=false;D.goOnline(db);}return;}
    if(!off)timer=setTimeout(function(){if(!document.hidden)return;if(busy()){check();return;}off=true;D.goOffline(db);},AWAY);
  }
  document.addEventListener("visibilitychange",check);window.addEventListener("pageshow",check);check();
}
/* 未読の通知マーク: 個別チャットとグループの、最新の1通だけを見る。読んだ場所は端末の pjskRead に残す */
var last={},watched={},inGroups={};
function readMap(){try{return JSON.parse(P.get("pjskRead")||"{}")||{};}catch(e){return {};}}
function mark(){
  var r=readMap(),u={},k,m,nc=P.get("pjskNotiChat")==="off",nv=P.get("pjskNotiVote")==="off";for(k in last){m=last[k];if((k==="vote"?!nv:!nc)&&m&&m.u!==F.uid&&!F.blocks[m.u]&&!(r[k]>=m.k))u[k]=1;}
  F.unread=u;var has=Object.keys(u).length>0;
  if(window.PJSK_UNREAD!==has){window.PJSK_UNREAD=has;window.dispatchEvent(new Event("pjskunread"));}
  window.dispatchEvent(new Event("pjskmark"));
}
function unwatch(key){if(watched[key])watched[key]();delete watched[key];delete last[key];}
function watchLast(key,path){
  if(watched[key])return;var dead=false,off=D.onValue(D.query(ref(path),D.orderByKey(),D.limitToLast(1)),function(s){
    var v=s.val()||{},k=Object.keys(v)[0];last[key]=k?{k:k,u:v[k].u}:null;mark();
  },function(){dead=true;delete watched[key];delete last[key];mark();});
  if(!dead)watched[key]=off;
}
/* 投票チャット(総選挙): 締め切りまで、最新の1通を見る。締め切りは chat.html の VOTE_END と同じ */
var VOTE_END=1798901940000,voteOff=null;
function watchVote(){
  if(voteOff||Date.now()>=VOTE_END)return;
  voteOff=D.onValue(D.query(ref("election/feed"),D.orderByChild("t"),D.limitToLast(1)),function(s){
    var v=s.val()||{},k=Object.keys(v)[0];last.vote=k&&v[k].t?{k:v[k].t,u:k}:null;mark();
  },function(){delete last.vote;mark();});
  setTimeout(function(){if(voteOff)voteOff();delete last.vote;mark();},Math.min(2147483000,VOTE_END-Date.now()));
}
function watchChats(){
  var want={},k;
  for(k in F.friends)want["dm:"+k]="dm/"+(F.uid<k?F.uid+"/"+k:k+"/"+F.uid);
  for(k in inGroups)want["g:"+k]="groups/"+k+"/msgs";
  for(k in watched)if(!want[k])unwatch(k);
  for(k in want)watchLast(k,want[k]);
  mark();
}
window.addEventListener("storage",function(e){if(/^pjsk(Read|Noti)/.test(e.key)&&F.uid)mark();});
function signIn(){
  if(starting)return starting;
  /* Googleでログイン中なら、そのまま使う(匿名で入り直すと、アカウントが外れるため) */
  starting=load().then(function(m){var a=m.auth.getAuth(m.app);return a.authStateReady().then(function(){return a.currentUser?{user:a.currentUser}:m.auth.signInAnonymously(a);});}).then(function(c){
    F.uid=c.user.uid;return ensureUser();
  }).then(function(){
    [["requests","reqs"],["friends","friends"],["blocks","blocks"],["invites","invites"]].forEach(function(x){
      D.onValue(ref(x[0]+"/"+F.uid),function(s){F[x[1]]=s.val()||{};if(x[1]==="blocks"){worldTop();mark();}if(x[1]==="friends")watchChats();paint();},function(){});
    });
    D.onValue(D.query(ref("world"),D.orderByKey(),D.limitToLast(10)),function(s){F.world=s.val()||{};worldTop();},function(){F.world={};worldTop();});
    D.onValue(ref("myGroups/"+F.uid),function(s){inGroups=s.val()||{};watchChats();},function(){});
    watchVote();publishCard().catch(function(){});beat=setInterval(presence,BEAT);setInterval(paint,60000);D.onValue(ref(".info/connected"),function(s){if(s.val()===true)presence();});paint();
  });
  starting.catch(function(){starting=null;});
  return starting;
}
/* フレンドコード: まぎらわしい字を除いた8文字 */
function newCode(){var a="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",r=new Uint8Array(8),s="",i;crypto.getRandomValues(r);for(i=0;i<8;i++)s+=a[r[i]%32];return s;}
function ensureUser(){
  if(gone)return Promise.resolve();
  return D.get(ref("users/"+F.uid)).then(function(s){
    var u=s.val();
    if(u&&u.c){F.code=u.c;return D.set(ref("users/"+F.uid),{n:myName()||u.n,i:myIcon(),c:u.c});}
    var c=newCode();
    return D.set(ref("codes/"+c),F.uid).then(function(){F.code=c;return D.set(ref("users/"+F.uid),{n:myName(),i:myIcon(),c:c});});
  });
}
/* オンライン表示を「オン」にしている間だけ、一覧に名前を出す。閉じると消える */
function presence(){
  if(!F.uid||gone)return;
  if(!conn)conn=D.push(ref("online/"+F.uid)).key;
  var r=ref("online/"+F.uid+"/"+conn);
  if(visible()&&myName()){D.onDisconnect(r).remove();D.set(r,{n:myName(),i:myIcon(),t:D.serverTimestamp()}).catch(function(){});}
  else{D.remove(r).catch(function(){});}
}
/* プロフィール(ひとこと・実績)は、本人が「見せる」をオンにしたときだけ cards に置く。オフにすると消す */
function shares(){return P.get("pjskCard")==="on";}
function publishCard(){
  if(gone||!F.uid||!P.card)return Promise.resolve();
  if(!shares())return D.remove(ref("cards/"+F.uid));
  var c=P.card();c.b=clean(c.b,30);if(badText(c.b))c.b="";
  return D.set(ref("cards/"+F.uid),c);
}
function setVisible(on){P.set("pjskOnline",on?"on":"off");if(!on&&F.uid){D.remove(ref("online/"+F.uid)).catch(function(){});}presence();paint();}

/* ---- 操作 ---- */
function say(k){flash=t(k);paint();clearTimeout(say.h);say.h=setTimeout(function(){flash="";paint();},4000);}
function sendRequest(to,m){
  m=clean(m,MSG_MAX);
  if(badText(m)){say("bad");return;}
  D.set(ref("requests/"+to+"/"+F.uid),{n:myName(),i:myIcon(),m:m,t:D.serverTimestamp()}).then(function(){view={k:"home"};say("sent");},function(){view={k:"home"};say("fail");});
}
function accept(from){
  var r=F.reqs[from],u={};if(!r)return;
  u["friends/"+F.uid+"/"+from]={n:r.n,i:r.i};u["friends/"+from+"/"+F.uid]={n:myName(),i:myIcon()};u["requests/"+F.uid+"/"+from]=null;
  D.update(ref("/"),u).catch(function(){say("neterr");});
}
function deny(from){D.remove(ref("requests/"+F.uid+"/"+from)).catch(function(){say("neterr");});}
function unfriend(o){var u={};u["friends/"+F.uid+"/"+o]=null;u["friends/"+o+"/"+F.uid]=null;return D.update(ref("/"),u).catch(function(){say("neterr");});}
function block(o,n){
  return D.set(ref("blocks/"+F.uid+"/"+o),n||"?").then(function(){
    D.remove(ref("requests/"+F.uid+"/"+o)).catch(function(){});D.remove(ref("invites/"+F.uid+"/"+o)).catch(function(){});return unfriend(o);
  },function(){say("neterr");});
}
function report(from){
  var r=F.reqs[from];if(!r)return;
  D.set(D.push(ref("friendReports")),{by:F.uid,of:from,n:r.n,m:r.m,t:D.serverTimestamp()}).then(function(){return block(from,r.n);}).then(function(){say("reported");},function(){say("neterr");});
}

/* ---- アカウント削除: 本人が消せるものを全部消す。1つでも消せなければ失敗にして、もう一度できるようにする ----
   通報の記録と、相手がまだ承認していない申請・フレンドでなくなった人とのチャットは、ここからは探せないので残る */
function erase(uid){
  gone=true;clearInterval(beat);
  function val(p){return D.get(ref(p)).then(function(s){return s.val()||{};});}
  function del(p){return D.remove(ref(p));}
  function each(o,fn){return Object.keys(o).reduce(function(q,k){return q.then(function(){return fn(k,o[k]);});},Promise.resolve());}
  function mine(path){return val(path).then(function(m){return each(m,function(k,v){if(v&&v.u===uid)return del(path+"/"+k);});});}
  return load().then(function(){
    /* 不具合・要望。ルールを公開する前は読めないので、失敗しても削除は続ける */
    return val("feedback/"+uid).then(function(m){return each(m,function(k){return del("feedback/"+uid+"/"+k);});}).catch(function(){}).then(function(){return val("friends/"+uid);}).then(function(fr){return each(fr,function(o){
      return mine("dm/"+(uid<o?uid+"/"+o:o+"/"+uid)).then(function(){var u={};u["friends/"+uid+"/"+o]=null;u["friends/"+o+"/"+uid]=null;return D.update(ref("/"),u);});
    });});
  }).then(function(){
    return val("myGroups/"+uid).then(function(gs){return each(gs,function(g){
      /* 読めない(外された・消された)グループは、自分の一覧からだけ消す */
      return val("groups/"+g+"/o").then(function(o){
        if(o===uid){
          return val("groups/"+g+"/m").then(function(m){var u={};Object.keys(m).forEach(function(x){u["myGroups/"+x+"/"+g]=null;});u["myGroups/"+uid+"/"+g]=null;return D.update(ref("/"),u);}).then(function(){return del("groups/"+g);});
        }
        return mine("groups/"+g+"/msgs").then(function(){return del("groups/"+g+"/m/"+uid);}).then(function(){return del("myGroups/"+uid+"/"+g);});
      },function(){return del("myGroups/"+uid+"/"+g);});
    });});
  }).then(function(){
    /* 全体チャットは、まだ使われていないと読めないことがある */
    return D.get(ref("world")).then(function(s){return each(s.val()||{},function(k,v){if(v&&v.u===uid)return del("world/"+k);});},function(){});
  }).then(function(){
    return val("requests/"+uid).then(function(r){return each(r,function(k){return del("requests/"+uid+"/"+k);});});
  }).then(function(){
    return val("invites/"+uid).then(function(r){return each(r,function(k){return del("invites/"+uid+"/"+k);});});
  }).then(function(){
    return val("blocks/"+uid).then(function(r){return each(r,function(k){return del("blocks/"+uid+"/"+k);});});
  }).then(function(){
    return val("worldLast/"+uid).then(function(w){if(w.t)return del("worldLast/"+uid);});
  }).then(function(){
    /* 総選挙の投票。ルールの設定前で読めないときは、投票も無いので飛ばす */
    return D.get(ref("election/votes/"+uid)).then(function(s){return s.exists();},function(e){if(/permission/i.test(String(e&&(e.code||e.message))))return false;throw e;}).then(function(x){if(x)return del("election/feed/"+uid).then(function(){return del("election/votes/"+uid);});});
  }).then(function(){return del("cards/"+uid);}).then(function(){return del("online/"+uid);}).then(function(){
    return val("users/"+uid).then(function(u){return (u.c?del("codes/"+u.c):Promise.resolve()).then(function(){return del("users/"+uid);});});
  }).catch(function(e){gone=false;throw e;});
}

/* ---- 画面 ---- */
var CSS="#fr-back{position:fixed;left:0;top:0;right:0;bottom:0;background:rgba(10,6,22,.66);z-index:9100;display:flex;align-items:flex-start;justify-content:center;padding:24px 14px;overflow:auto}#fr-back[hidden]{display:none}"
+"#fr-box,#fr-online,#fr-toast,.fr-panel{box-sizing:border-box;background:#fff;color:#1d1533;border-radius:16px;padding:12px 14px;font:14px/1.6 system-ui,sans-serif;text-align:left;text-shadow:none}#fr-box{width:100%;max-width:420px}"
+"#fr-box *,#fr-online *,#fr-toast *,.fr-panel *{box-sizing:border-box;text-shadow:none}#fr-box h2,#fr-box h3{margin:8px 0 4px;color:#1d1533;font-size:17px;text-align:left}#fr-box h3{font-size:15px;border-top:1px solid #e4def4;padding-top:8px}"
+".fr-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:4px 0}.fr-row>b{flex:1 1 90px;min-width:0;overflow-wrap:anywhere}.fr-row>q{flex:1 1 100%;overflow-wrap:anywhere;background:#f3effc;border-radius:8px;padding:4px 8px}"
+".fr-b,.fr-main{font:700 13px system-ui,sans-serif;border:1.5px solid #4a3a7a;background:#fff;color:#1d1533;border-radius:999px;padding:6px 12px;cursor:pointer;margin:0;width:auto;min-height:0;box-shadow:none}.fr-main{background:#4a3a7a;color:#fff}.fr-w{color:#a3173a;border-color:#a3173a}"
+".fr-dot{font-weight:700;color:#777}.fr-dot.on{color:#14803c}#fr-box input,#fr-box textarea{font-size:16px;padding:8px;border:1.5px solid #8a7ab8;border-radius:8px;background:#fff;color:#1d1533;width:100%}#fr-code{font:700 20px monospace;letter-spacing:.1em}"
+"#fr-online{margin:4px 0 8px;width:100%;padding:8px 12px}#fr-online summary{cursor:pointer;font-weight:700}"
+"#fr-vote{box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;min-height:46px;margin:0 0 10px;padding:9px 14px;border:2px solid #fff;border-radius:16px;background:#c4005f;color:#fff;font:700 15px/1.4 system-ui,sans-serif;text-align:left;text-decoration:none;text-shadow:none;letter-spacing:normal}#fr-vote[hidden]{display:none}#fr-vote span{color:#fff;text-shadow:none}#fr-vote span+span{flex:none;font-size:14px}#fr-vote:focus-visible{outline:3px solid #1d1533;outline-offset:2px}"
+"#fr-toast{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));max-width:420px;margin:0 auto;z-index:9200;border:2px solid #4a3a7a;box-shadow:0 8px 24px rgba(0,0,0,.35)}"
+".fr-panel{margin:10px 0}#pf-fr.fr-new{position:relative;box-shadow:0 0 0 2px #ff3b5c}#pf-fr.fr-new::after{content:'';position:absolute;top:3px;right:3px;width:9px;height:9px;border-radius:50%;background:#ff3b5c}";
var voteBtn,back,box,online,toast,panel,after,roomSent="",roomMates={},invited={};
function open(k){view=k||{k:"home"};back.hidden=false;draw();}
/* 全体チャットの名前を押したとき: 相手のプロフィール */
function profile(uid,n,i){
  if(!back||!F.uid||uid===F.uid)return;
  var v={k:"card",to:uid,n:clean(n,10)||"？",i:String(i||"").slice(0,4),c:null,loading:true};
  flash="";box.textContent="";delete box.dataset.sig;open(v);
  function done(c){v.c=c;v.loading=false;draw();}
  D.get(ref("cards/"+uid)).then(function(s){done(s.val());},function(){done(null);});
}
function closeBtn(){var x=btn(t("close"),function(){back.hidden=true;box.textContent="";},"fr-main");x.id="fr-close";x.style.width="100%";x.style.marginTop="10px";return x;}
function drawCard(){
  var v=view,to=v.to,on=!!isOnline(to);
  var sig=JSON.stringify([to,v.loading,v.c,!!F.friends[to],!!F.reqs[to],!!F.blocks[to],on,flash,lang()]);
  if(box.dataset.sig===sig&&box.querySelector("#fr-card"))return; /* 変わっていなければ描き直さない(2回押しの1回目を消さない) */
  box.dataset.sig=sig;box.textContent="";var w=el("div");w.id="fr-card";box.appendChild(w);
  w.appendChild(el("h2","",t("prof")));
  var f=el("p","",flash);f.id="fr-flash";f.setAttribute("role","status");w.appendChild(f);
  var h=row(v.n,v.i);h.appendChild(el("span","fr-dot"+(on?" on":""),on?t("on"):t("off")));w.appendChild(h);
  var c=v.c,bio=c?clean(c.b,30):"";if(badText(bio))bio="";
  if(v.loading)w.appendChild(el("p","",t("loading")));
  else if(!c||!P.cardView)w.appendChild(el("p","",t("private")));
  else{
    var q=P.cardView(c);if(bio){var r=el("div","fr-row");r.appendChild(el("q","",bio));w.appendChild(r);}
    q.rows.forEach(function(x){var r=el("div","fr-row");r.appendChild(el("span","",x[0]));var val=el("b","",x[1]);val.style.textAlign="right";r.appendChild(val);w.appendChild(r);});
    if(q.badges.length){w.appendChild(el("h3","",t("badge")));w.appendChild(el("p","",q.badges.join("　")));}
  }
  var a=el("div","fr-row");a.id="fr-acts";
  if(F.friends[to])a.appendChild(el("span","fr-dot",t("isfr")));
  else if(F.reqs[to])a.appendChild(btn(t("accept"),function(){accept(to);},"fr-main"));
  else if(!F.blocks[to])a.appendChild(btn(t("ask"),function(){open({k:"compose",to:to,n:v.n,prev:v});},"fr-main"));
  if(!F.blocks[to])a.appendChild(twice(t("block"),function(){block(to,v.n);}));
  else a.appendChild(btn(t("unblock"),function(){D.remove(ref("blocks/"+F.uid+"/"+to)).catch(function(){say("neterr");});}));
  if(bio&&!F.blocks[to])a.appendChild(twice(t("report"),function(){
    D.set(D.push(ref("cardReports")),{by:F.uid,of:to,n:v.n,b:c.b,t:D.serverTimestamp()}).then(function(){return block(to,v.n);}).then(function(){say("reported");},function(){say("neterr");});
  }));
  w.appendChild(a);w.appendChild(closeBtn());
}
function row(name,icon){var r=el("div","fr-row");r.appendChild(el("b","",(icon||"👤")+" "+name));return r;}
function askBtn(uid,name){
  if(uid===F.uid)return el("span","");
  if(F.friends[uid])return el("span","fr-dot",t("isfr"));
  return btn(t("ask"),function(){if(!F.uid){open();return;}open({k:"compose",to:uid,n:name});});
}
function onlineRows(into){
  var n=0,uid,o;
  for(uid in F.online){o=isOnline(uid);if(!o||uid===F.uid||F.blocks[uid])continue;n++;var r=row(clean(o.n,10),o.i);r.appendChild(askBtn(uid,clean(o.n,10)));into.appendChild(r);if(n>=50)break;}
  if(!n)into.appendChild(el("div","",t("none")));
  return n;
}
function section(title,obj,fn){box.appendChild(el("h3","",title));var k,n=0;for(k in obj){n++;box.appendChild(fn(k,obj[k]));}if(!n)box.appendChild(el("div","",t("none")));}
function draw(){
  if(back.hidden)return;
  if(view.k==="compose"&&box.querySelector("textarea")){var fe=box.querySelector("#fr-flash");if(fe)fe.textContent=flash;return;} /* 書いている途中は、お知らせだけ書きかえる */
  if(view.k==="card"){drawCard();return;}
  var keep=box.querySelector("#fr-in"),kv=keep?keep.value:"",focus=document.activeElement===keep;
  box.textContent="";box.appendChild(el("h2","",t("fr")));
  var f=el("p","",flash);f.id="fr-flash";f.setAttribute("role","status");box.appendChild(f);
  if(!READY){box.appendChild(el("p","",t("soon")));}
  else if(!started()||!F.uid){
    box.appendChild(el("p","",t("intro")));
    box.appendChild(btn(t("start"),function(){if(!myName()){say("needname");return;}P.set("pjskFr","1");signIn().catch(function(){say("neterr");});},"fr-main"));
  }else if(view.k==="compose"){
    box.appendChild(el("p","",t("to",view.n)));var l=el("label","",t("msg")),ta=el("textarea");ta.maxLength=MSG_MAX;ta.rows=3;ta.id="fr-msg";l.htmlFor="fr-msg";box.appendChild(l);box.appendChild(ta);
    var ex=el("div","fr-row");["ex1","ex2","ex3","ex4"].forEach(function(k){ex.appendChild(btn(t(k),function(){ta.value=t(k).slice(0,MSG_MAX);}));});box.appendChild(ex);
    var to=view.to,go=el("div","fr-row");go.appendChild(btn(t("send"),function(){sendRequest(to,ta.value);},"fr-main"));var prev=view.prev;go.appendChild(btn(t("back"),function(){view=prev||{k:"home"};box.textContent="";draw();}));box.appendChild(go);
  }else{
    var s=el("div","fr-row");s.appendChild(el("b","",t("status")));var sb=btn(visible()?t("on"):t("off"),function(){setVisible(!visible());});sb.id="fr-vis";sb.setAttribute("aria-pressed",String(visible()));s.appendChild(sb);box.appendChild(s);
    box.appendChild(el("h3","",t("mycode")));var c=el("div","fr-row"),code=el("b","",F.code);code.id="fr-code";c.appendChild(code);c.appendChild(btn(t("copy"),function(b){navigator.clipboard.writeText(F.code).then(function(){b.textContent=t("copied");},function(){getSelection().selectAllChildren(code);});}));box.appendChild(c);
    box.appendChild(el("h3","",t("addcode")));var a=el("div","fr-row"),i=el("input");i.id="fr-in";i.maxLength=8;i.value=kv;i.autocomplete="off";i.style.flex="1 1 120px";i.style.width="auto";i.setAttribute("aria-label",t("addcode"));a.appendChild(i);
    a.appendChild(btn(t("find"),function(){var v=i.value.trim().toUpperCase();if(!/^[A-Z2-9]{8}$/.test(v)){say("nocode");return;}D.get(ref("codes/"+v)).then(function(x){var uid=x.val();if(!uid||uid===F.uid){say("nocode");return;}return D.get(ref("users/"+uid)).then(function(y){view={k:"compose",to:uid,n:clean((y.val()||{}).n,10)};box.textContent="";draw();});}).catch(function(){say("neterr");});}));box.appendChild(a);
    section(t("reqs"),F.reqs,function(k,r){var d=row(clean(r.n,10),r.i);if(r.m)d.appendChild(el("q","",clean(r.m,MSG_MAX)));d.appendChild(btn(t("accept"),function(){accept(k);},"fr-main"));d.appendChild(btn(t("deny"),function(){deny(k);}));d.appendChild(twice(t("block"),function(){block(k,r.n);}));d.appendChild(twice(t("report"),function(){report(k);}));return d;});
    section(t("list"),F.friends,function(k,r){var o=isOnline(k),d=row(clean(o?o.n:r.n,10),r.i);d.appendChild(el("span","fr-dot"+(o?" on":""),o?t("on"):t("off")));d.appendChild(btn(t("chat"),function(){var h="dm="+encodeURIComponent(k);back.hidden=true;box.textContent="";if(/\/chat\.html$/.test(location.pathname))location.hash=h;else if(P.openChat)P.openChat(h);else location.href=GAME+"chat.html#"+h;},"fr-main"));d.appendChild(twice(t("remove"),function(){unfriend(k);}));d.appendChild(twice(t("block"),function(){block(k,r.n);}));return d;});
    box.appendChild(el("h3","",t("onl")));onlineRows(box);
    section(t("blocked"),F.blocks,function(k,n){var d=row(clean(n,10),"🚫");d.appendChild(btn(t("unblock"),function(){D.remove(ref("blocks/"+F.uid+"/"+k)).catch(function(){say("neterr");});}));return d;});
    if(focus){box.querySelector("#fr-in").focus();}
  }
  box.appendChild(closeBtn());
}
/* アキネーター・対戦以外のページ: オンラインの人の一覧 */
function paintOnline(){
  if(voteBtn){voteBtn.firstChild.textContent="🗳 "+t("vote");voteBtn.lastChild.textContent=t("votego");}
  if(!online)return;
  var o=online.open,n=0,uid;for(uid in F.online){if(isOnline(uid)&&uid!==F.uid&&!F.blocks[uid])n++;}
  online.textContent="";online.appendChild(el("summary","","🟢 "+t("onl")+" ("+n+")"));
  if(!F.uid)online.appendChild(btn(t("fr")+" — "+t("login"),function(){open();}));
  onlineRows(online);online.open=o;
}
/* 届いた招待 */
function paintToast(){
  var k,from=null,v;for(k in F.invites){v=F.invites[k];if(v&&Date.now()+F.offset-v.t<600000&&!F.blocks[k]){from=k;break;}}
  toast.textContent="";toast.hidden=!from;if(!from)return;v=F.invites[from];
  toast.appendChild(el("div","",t("got",clean(v.n,10))));var r=el("div","fr-row");
  r.appendChild(btn(t("join"),function(){
    var page=v.g==="uta_room"?"uta.html":"oshi.html",code=String(v.r).replace(/[^0-9]/g,"");
    D.remove(ref("invites/"+F.uid+"/"+from)).catch(function(){}).then(function(){
      var same=location.pathname.slice(-page.length)===page;location.href=GAME+page+"#invite="+code;if(same)location.reload();
    });
  },"fr-main"));
  r.appendChild(btn(t("later"),function(){D.remove(ref("invites/"+F.uid+"/"+from)).catch(function(){});}));toast.appendChild(r);
}
/* 対戦の部屋: 招待と、対戦後の申請 */
function paintRoomBits(){
  var v=window.PJSK_VS&&window.PJSK_VS(),waitRoom=document.getElementById("vs-room"),end=document.getElementById("v-vsend");
  if(!waitRoom||!F.uid)return;
  if(v&&v.code){
    var key=v.g+"/"+v.code+"/"+v.slot;
    if(roomSent!==key){roomLeave();roomSent=key;D.set(ref("roomIds/"+key),F.uid).then(function(){D.onDisconnect(ref("roomIds/"+key)).remove();},function(){roomSent="";});}
    D.get(ref("roomIds/"+v.g+"/"+v.code)).then(function(s){
      var ids=s.val()||{},changed=false;
      v.members.forEach(function(m){var u=ids[m.slot];if(u&&u!==F.uid&&!F.blocks[u]){var n=m.nm||("P"+m.slot);if(roomMates[u]!==n){roomMates[u]=n;changed=true;}}});
      if(changed)paintMates();
    }).catch(function(){});
    var sig=JSON.stringify([Object.keys(F.friends),Object.keys(F.friends).map(function(k){return !!isOnline(k);}),v.code,invited,lang()]);
    if(panel.dataset.sig!==sig){
      panel.dataset.sig=sig;panel.textContent="";panel.appendChild(el("b","",t("invite")));var n=0,k;
      for(k in F.friends){(function(k){n++;var o=isOnline(k),d=row(clean(o?o.n:F.friends[k].n,10),F.friends[k].i);d.appendChild(el("span","fr-dot"+(o?" on":""),o?t("on"):t("off")));
        d.appendChild(invited[v.code+k]?el("span","",t("invsent")):btn(t("inv"),function(){D.set(ref("invites/"+k+"/"+F.uid),{g:v.g,r:v.code,n:myName(),t:D.serverTimestamp()}).then(function(){invited[v.code+k]=1;paint();},function(){say("fail");});}));panel.appendChild(d);})(k);}
      if(!n)panel.appendChild(el("div","",t("none")));
    }
    if(panel.parentNode!==waitRoom)waitRoom.appendChild(panel);
    panel.hidden=v.playing;
  }else{roomLeave();panel.hidden=true;}
  if(end&&after.parentNode!==end){end.insertBefore(after,document.getElementById("vschat"));}
}
function roomLeave(){if(roomSent&&F.uid){D.remove(ref("roomIds/"+roomSent)).catch(function(){});roomSent="";roomMates={};paintMates();}}
function paintMates(){
  after.textContent="";var k,n=0;after.appendChild(el("b","",t("after")));
  for(k in roomMates){n++;var d=row(roomMates[k]);d.appendChild(askBtn(k,roomMates[k]));after.appendChild(d);}
  after.hidden=!n;
}
var mateSig="";
window.PJSK_FR={mark:mark,load:load,erase:erase,offline:function(){if(!conn||!F.uid)return Promise.resolve();return D.remove(ref("online/"+F.uid+"/"+conn)).catch(function(){});},ready:READY,state:F,started:function(){return !!F.uid;},lang:lang,open:function(){if(back)open();},profile:profile,ref:ref,db:function(){return D;},isOnline:isOnline,name:myName,icon:myIcon,clean:clean,bad:badText,block:block};
function paint(){
  if(!back)return;
  var b=document.getElementById("pf-fr");if(b){var n=Object.keys(F.reqs).length,name=t("fr")+(n?" ("+n+")":"");b.classList.toggle("fr-new",n>0);b.setAttribute("aria-label",name);b.title=name;}
  var sig=JSON.stringify([Object.keys(F.friends),Object.keys(F.blocks),lang()]);if(sig!==mateSig){mateSig=sig;paintMates();}
  draw();paintOnline();paintToast();paintRoomBits();window.dispatchEvent(new Event("pjskfr"));
}
function start(){
  document.head.appendChild(el("style","",CSS));
  back=el("div");back.id="fr-back";back.hidden=true;back.setAttribute("data-noi18n","");box=el("div");box.id="fr-box";box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");back.appendChild(box);document.body.appendChild(back);
  back.addEventListener("click",function(e){if(e.target===back){back.hidden=true;box.textContent="";}});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!back.hidden){back.hidden=true;box.textContent="";}else if(!back.hidden&&back.contains(e.target))e.stopPropagation();},true);
  toast=el("div");toast.id="fr-toast";toast.hidden=true;toast.setAttribute("data-noi18n","");document.body.appendChild(toast);
  panel=el("div","fr-panel");panel.setAttribute("data-noi18n","");panel.hidden=true;after=el("div","fr-panel");after.setAttribute("data-noi18n","");after.hidden=true;
  /* 上の1行の「言語」の左に、フレンドのボタン */
  var wrap=document.getElementById("pf-wrap");
  if(wrap){var fb=el("button","","🤝");fb.type="button";fb.id="pf-fr";fb.setAttribute("data-noi18n","");fb.setAttribute("aria-haspopup","dialog");fb.addEventListener("click",function(){var menu=document.getElementById("pf-menu");if(menu)menu.hidden=true;open();});wrap.insertBefore(fb,document.getElementById("pf-lang")||document.getElementById("pf-gear"));}
  /* プロフィールの中にも */
  window.addEventListener("pjskprofile",function(e){
    var d=el("div","fr-row");d.id="fr-prof";
    d.appendChild(el("span","fr-dot"+(F.uid&&visible()?" on":""),F.uid&&visible()?t("on"):t("off")));
    d.appendChild(btn(t("fr"),function(){P.close();open();},"fr-main"));
    var h=e.detail.querySelector("h2");e.detail.insertBefore(d,h?h.nextSibling:e.detail.firstChild);
    var bio=e.detail.querySelector("#pf-bio");if(!F.uid||!bio||!P.card)return;
    var lab=el("label","fr-row"),ck=el("input"),note=el("small","");ck.type="checkbox";ck.id="fr-share";ck.checked=shares();ck.style.width="20px";ck.style.height="20px";
    lab.appendChild(ck);lab.appendChild(document.createTextNode(t("share")));
    function warn(){note.textContent=ck.checked&&badText(bio.value)?t("biobad"):"";}
    function send(){publishCard().catch(function(){if(shares()){P.set("pjskCard","off");ck.checked=false;note.textContent=t("sharefail");}});}
    ck.addEventListener("change",function(){P.set("pjskCard",ck.checked?"on":"off");warn();send();});
    bio.addEventListener("input",function(){warn();if(!shares())return;clearTimeout(publishCard.h);publishCard.h=setTimeout(send,800);});
    bio.parentNode.insertBefore(lab,bio.nextSibling);bio.parentNode.insertBefore(note,lab.nextSibling);warn();
  });
  window.addEventListener("pjskname",function(){clearTimeout(start.h);start.h=setTimeout(function(){if(F.uid&&myName()){ensureUser().catch(function(){});presence();}},800);});
  var p=location.pathname;
  if(READY&&!/privacy\.html$/.test(p)){
    online=el("details");online.id="fr-online";online.setAttribute("data-noi18n","");
    var rowEl=document.getElementById("pf-row");rowEl.parentNode.insertBefore(online,rowEl.nextSibling);
    /* 総選挙の投票ページへのボタン。投票ページ自身と、重ねて開いたチャットには出さない。締め切ったら(election/closed が true)自動で消える */
    if(!/senkyo(\.html)?$/.test(p)&&!document.documentElement.classList.contains("pj-embed")){
      voteBtn=el("a");voteBtn.id="fr-vote";voteBtn.href=VOTE_URL;voteBtn.setAttribute("data-noi18n","");voteBtn.appendChild(el("span"));voteBtn.appendChild(el("span"));
      online.parentNode.insertBefore(voteBtn,online.nextSibling);
    }
    load().then(function(){
      paint();if(voteBtn)D.onValue(ref("election/closed"),function(s){voteBtn.hidden=s.val()===true;},function(){});
    }).catch(function(){online.hidden=true;});
  }
  window.addEventListener("pjsklang",paint);new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  setInterval(function(){if(F.uid)paintRoomBits();},1500);
  if(READY&&started()&&myName())signIn().catch(function(){});
  paint();
  /* 招待から来たとき: 対戦の画面を開いて、番号を入れて入る */
  var m=/^#invite=(\d{6})$/.exec(location.hash),openB=document.getElementById("vsopen");
  if(m&&openB){history.replaceState(null,"",location.pathname+location.search);var go=function(){openB.click();setTimeout(function(){var c=document.getElementById("vscode");if(c){c.value=m[1];document.getElementById("vsgo").click();}},700);};if(document.readyState==="complete")setTimeout(go,300);else window.addEventListener("load",function(){setTimeout(go,300);});}
}
start();
})();
