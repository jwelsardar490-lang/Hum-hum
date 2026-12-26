(() => {
  if (window.__SNIPER_BOT_LOADED__) return; window.__SNIPER_BOT_LOADED__ = true;
  const BASE_URL = "https://sniper-bot-ecd8.onrender.com";
  // Load the hosted stylesheet and logo from Render, not from the trading-site origin.
  if (!document.querySelector('link[data-sniper-style="1"]')) {
    const css = document.createElement("link");
    css.rel = "stylesheet"; css.href = BASE_URL + "/style.css"; css.dataset.sniperStyle = "1";
    document.head.appendChild(css);
  }
  const root=document.getElementById("sniper-root") || document.body.appendChild(Object.assign(document.createElement("div"),{id:"sniper-root"}));
  const el=(tag,cls,html="")=>{const n=document.createElement(tag);if(cls)n.className=cls;n.innerHTML=html;return n};
  const panel=el("section","sniper-float");
  panel.innerHTML=`<header class="sniper-head"><img class="sniper-logo" src="${BASE_URL}/sniper-logo.png"><div><div class="sniper-title">SNIPER BOT</div><div class="sniper-time">TIME: <span id="sn-time">--:--:--</span></div></div><div class="head-actions"><button class="icon-btn" id="min">−</button><button class="icon-btn" id="close">×</button></div></header>
  <div class="sniper-body"><div class="statusrow"><span class="online">AI ENGINE ONLINE</span><span class="ready" id="status">LOCKED</span></div>
  <div class="modes"><button class="mode active" id="standard">1m Standard</button><button class="mode" id="auto"><span class="bolt">⚡</span> 5s Auto Mode</button></div>
  <div class="autocontrol"><button class="action start" id="start">▶ Start Auto</button><button class="action stop" id="stop">■ Stop Auto</button></div>
  <div class="scanner" id="scanner"><div class="scan-grid"></div><div class="scan-label">AI SIGNAL SCANNER</div><div class="scan-title" id="scan-title">Next Candle??</div><div class="candles">${[0,1,2,3,4,5,6,7].map((x)=>`<i class="candle ${x%2?'red':''}"></i>`).join("")}</div><div class="wave"><svg viewBox="0 0 300 70" preserveAspectRatio="none"><path d="M0 35 C25 -5 50 -5 75 35 S125 75 150 35 S200 -5 225 35 S275 75 300 35"/></svg></div></div>
  <div class="latest"><div class="signal-icon" id="sig-icon">⌁</div><div><small>LATEST SIGNAL</small><div class="signal-word" id="signal">READY</div><div class="signal-hint" id="hint">Verify access key to begin</div></div><div class="countdown" id="timer">--:--:--</div></div>
  <div class="license" id="license"><input id="key" type="password" placeholder="Enter access key" autocomplete="off"><button id="verify">VERIFY</button></div><div class="toast" id="toast"></div>
  <button class="generate" id="generate" disabled>GENERATE SIGNAL</button>
  <div class="foot"><span>• ULTRA AI ENGINE</span><span>SNIPER / UI</span></div><div class="notice">Demo signal generator only. No live market feed and no real orders are placed.</div></div>`;
  root.appendChild(panel);
  const mini=el("button","mini",`<img src="${BASE_URL}/sniper-logo.png" alt="Open SNIPER BOT">`);mini.type="button";mini.classList.add("hidden");root.appendChild(mini);
  const $=id=>panel.querySelector("#"+id);let verified=false,mode="standard",autoTimer=null,clock=null;
  const now=()=>new Date().toLocaleTimeString();
  const setToast=t=>{$("toast").textContent=t};
  function showPanel(){panel.classList.remove("hidden");mini.classList.add("hidden")}
  function showMini(){panel.classList.add("hidden");mini.classList.remove("hidden")}
  $("min").onclick=showMini;mini.onclick=showPanel;$("close").onclick=()=>{stopAuto();panel.remove();mini.remove();window.__SNIPER_BOT_LOADED__=false};
  $("standard").onclick=()=>{mode="standard";$("standard").classList.add("active");$("auto").classList.remove("active");$("scanner").classList.remove("auto");$("scan-title").textContent="Next Candle??";$("hint").textContent="Manual one-minute demo signal";stopAuto()};
  $("auto").onclick=()=>{mode="auto";$("auto").classList.add("active");$("standard").classList.remove("active");$("scanner").classList.add("auto");$("scan-title").textContent="⚡ 5S AUTO READY";$("hint").textContent="Auto signal cycle: every 5 seconds"};
  $("verify").onclick=async()=>{setToast("Verifying…");try{const r=await fetch(location.origin+"/api/verify",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({key:$("key").value})});const d=await r.json();if(!r.ok)throw new Error(d.message||"Verification failed");verified=true;$("status").textContent="ACCESS GRANTED";$("license").classList.add("hidden");$("generate").disabled=false;setToast("Access verified. Signal controls unlocked.");$("hint").textContent="Ready to scan";}catch(e){verified=false;setToast(e.message)}};
  function signal(){const up=Math.random()>.5;$("signal").textContent=up?"UP":"DOWN";$("signal").className="signal-word "+(up?"up":"down");$("sig-icon").textContent=up?"↑":"↓";$("hint").textContent=(mode==="auto"?"5s AUTO DEMO • ":"1m STANDARD DEMO • ")+(up?"UP direction":"DOWN direction");$("timer").textContent=mode==="auto"?"00:00:05":"01:00";$("scan-title").textContent=up?"BULLISH MOMENTUM":"BEARISH MOMENTUM";}
  function scan(){if(!verified){setToast("Verify access key first.");return}$("scanner").classList.add("running");$("scan-title").textContent="SCANNING MARKET…";$("signal").textContent="ANALYZING";$("signal").className="signal-word";$("hint").textContent="Demo animation in progress";$("sig-icon").textContent="⌁";$("generate").disabled=true;let left=4;$("timer").textContent="00:0"+left;const t=setInterval(()=>{left--;$("timer").textContent="00:0"+Math.max(left,0);if(left<=0){clearInterval(t);$("scanner").classList.remove("running");signal();$("generate").disabled=false}},1000)}
  $("generate").onclick=scan;
  function stopAuto(){if(autoTimer){clearInterval(autoTimer);autoTimer=null}if($("stop"))$("stop").textContent="■ Stop Auto"}
  $("start").onclick=()=>{if(!verified){setToast("Verify access key first.");return}if(mode!=="auto"){$("auto").click()}if(autoTimer)return;$("scan-title").textContent="⚡ 5S AUTO ACTIVE";$("stop").textContent="■ Stop Auto";scan();autoTimer=setInterval(()=>{if(verified)scan()},5000)};
  $("stop").onclick=()=>{stopAuto();$("scan-title").textContent="⚡ 5S AUTO PAUSED";$("hint").textContent="Auto mode paused"};
  // Drag panel by its header; touch and mouse supported.
  const head=panel.querySelector(".sniper-head");let drag=null;
  head.addEventListener("pointerdown",e=>{if(e.target.closest("button"))return;const r=panel.getBoundingClientRect();drag={x:e.clientX-r.left,y:e.clientY-r.top};head.setPointerCapture(e.pointerId)});
  head.addEventListener("pointermove",e=>{if(!drag)return;panel.style.left=(e.clientX-drag.x)+"px";panel.style.top=(e.clientY-drag.y)+"px";panel.style.transform="none"});
  head.addEventListener("pointerup",()=>drag=null);
  const tick=()=>{$("sn-time").textContent=now()};tick();clock=setInterval(tick,1000);
})();