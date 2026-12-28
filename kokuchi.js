/* 総選挙のお知らせ。サイトを開いて最初のページで1回だけ出す(プライバシーポリシー・投票ページ・重ねて開いたチャットでは出さない)。
   「今日は表示しない」にすると、その日は出ない。投票した端末と、締め切った後・Firebase の「ルール」の設定前にも出ない。
   お知らせをやめるときは、下の ON を false にする */
(function(){
"use strict";
var ON=true;
var BASE=((document.currentScript&&document.currentScript.src)||"").replace(/[^\/]*$/,"");
var DB="https://prsk-character-random-default-rtdb.asia-southeast1.firebasedatabase.app/election/closed.json";
if(!ON||/\/(privacy|senkyo|shukei)(\.html)?$/.test(location.pathname)||document.documentElement.classList.contains("pj-embed"))return;
function get(s,k){try{return window[s].getItem(k);}catch(e){return null;}}
function set(s,k,v){try{window[s].setItem(k,v);}catch(e){}}
function today(){var d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();}
if(get("sessionStorage","pjskKokuchi")||get("localStorage","pjskKokuchi")===today()||get("localStorage","pjskVoted")==="1")return;
var T={h:["書き下ろし楽曲\n総選挙2026 開催中！","Original Song Election 2026 is on!","原創歌曲總選舉2026 舉辦中！","오리지널 곡 총선거 2026 진행 중!"],
b:["プロセカの書き下ろし楽曲から、好きな曲を3曲まで選んで投票できます。あなたの推し曲を教えてね！","Vote for up to 3 of your favorite songs written for Project SEKAI!","從世界計畫的原創歌曲中，選出最多3首喜歡的歌曲來投票吧！","프로세카 오리지널 곡 중 좋아하는 곡을 3곡까지 골라 투표해 주세요!"],
go:["投票ページへ","Go vote","前往投票","투표하러 가기"],no:["閉じる","Close","關閉","닫기"],day:["今日は表示しない","Don't show again today","今天不再顯示","오늘은 표시하지 않기"]};
var i=Math.max(0,["ja","en","zh","ko"].indexOf(get("localStorage","pjskLang")));
function el(tag,css,text){var e=document.createElement(tag);e.style.cssText=css;if(text!==undefined)e.textContent=text;return e;}
function show(){
  if(document.getElementById("kk-back"))return;
  set("sessionStorage","pjskKokuchi","1");
  var F="font-family:system-ui,'Hiragino Sans','Noto Sans JP',sans-serif;text-shadow:none;box-sizing:border-box;",was=document.activeElement;
  var back=el("div",F+"position:fixed;left:0;top:0;right:0;bottom:0;z-index:9500;background:rgba(10,6,22,.72);display:flex;align-items:center;justify-content:center;padding:20px;overflow:auto");
  back.id="kk-back";back.setAttribute("data-noi18n","");
  var box=el("div",F+"width:100%;max-width:380px;margin:auto;background:#1c1236;color:#f4eeff;border:2px solid #e9c46a;border-radius:20px;padding:22px 20px 14px;text-align:center;line-height:1.7");
  box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");box.setAttribute("aria-labelledby","kk-h");
  var h=el("h2",F+"margin:0 0 8px;font-size:21px;line-height:1.4;white-space:pre-line;color:#ffe08a;text-align:center",T.h[i]);h.id="kk-h";
  var B=F+"display:block;width:100%;min-height:48px;border-radius:999px;font-size:16px;font-weight:700;line-height:1.4;padding:11px;cursor:pointer;text-decoration:none;";
  var go=el("a",B+"background:#e9c46a;color:#120a22;border:0;margin:0 0 10px",T.go[i]);go.href=BASE+"senkyo.html";
  var no=el("button",B+"background:transparent;color:#f4eeff;border:1.5px solid #cfc6e8;margin:0",T.no[i]);no.type="button";
  var lab=el("label",F+"display:flex;align-items:center;justify-content:center;gap:10px;min-height:48px;font-size:15px;cursor:pointer"),ck=el("input","width:22px;height:22px;margin:0;accent-color:#e9c46a");ck.type="checkbox";ck.id="kk-day";
  lab.appendChild(ck);lab.appendChild(document.createTextNode(T.day[i]));
  function save(){if(ck.checked)set("localStorage","pjskKokuchi",today());}
  function close(){save();document.removeEventListener("keydown",key,true);back.remove();if(was&&was.focus)was.focus({preventScroll:true});}
  function key(e){
    if(e.key==="Escape"){e.stopPropagation();close();}
    else if(e.key==="Tab"){var a=[go,no,ck],n=a.indexOf(document.activeElement);e.preventDefault();a[(n+(e.shiftKey?2+(n<0):1)+3)%3].focus();}
  }
  go.addEventListener("click",save);no.addEventListener("click",close);back.addEventListener("click",function(e){if(e.target===back)close();});document.addEventListener("keydown",key,true);
  [h,el("p",F+"margin:0 0 16px;font-size:15px;color:#f4eeff",T.b[i]),go,no,lab].forEach(function(x){box.appendChild(x);});
  back.appendChild(box);document.body.appendChild(back);go.focus({preventScroll:true});
}
/* 投票を受け付けているときだけ出す */
fetch(DB,{credentials:"omit"}).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(v){if(v!==true)show();}).catch(function(){});
})();
