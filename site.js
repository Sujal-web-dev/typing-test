var PUB="ca-pub-XXXXXXXXXXXXXXXX";
function loadAds(){if(PUB.indexOf("XXXX")>-1||document.getElementById("adsjs"))return;var s=document.createElement("script");s.id="adsjs";s.async=true;s.crossOrigin="anonymous";s.src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client="+PUB;document.head.appendChild(s)}
(function(){var c=null;try{c=localStorage.getItem("cc")}catch(e){}
if(c==="all"){loadAds();return}if(c==="min")return;
var st=document.createElement("style");st.textContent="#cc{position:fixed;left:12px;right:12px;bottom:12px;z-index:99;max-width:560px;margin:0 auto;background:var(--card,#fff);color:var(--ink,#1d2a4a);border:1.5px solid var(--ink,#1d2a4a);border-radius:12px;padding:12px 14px;font:14px/1.5 system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.25)}#cc p{margin:0 0 8px}#cc button{font:700 14px system-ui,sans-serif;padding:8px 14px;border-radius:8px;border:1.5px solid var(--ink,#1d2a4a);background:var(--card,#fff);color:var(--ink,#1d2a4a);cursor:pointer;margin-right:8px}#cc button.y{background:var(--acc,#2347c9);color:var(--paper,#fff)}";document.head.appendChild(st);
var b=document.createElement("div");b.id="cc";b.setAttribute("role","dialog");b.setAttribute("aria-label","Cookie notice");
b.innerHTML='<p>We use cookies and similar storage to keep the site working, measure traffic and show ads. Read our <a href="privacy-policy.html">Privacy Policy</a>.</p><button class="y" id="ccy">Accept all</button><button id="ccn">Only necessary</button>';
function set(v){try{localStorage.setItem("cc",v)}catch(e){}b.remove();if(v==="all")loadAds()}
function go(){document.body.appendChild(b);document.getElementById("ccy").onclick=function(){set("all")};document.getElementById("ccn").onclick=function(){set("min")}}
if(document.body)go();else document.addEventListener("DOMContentLoaded",go)})();
