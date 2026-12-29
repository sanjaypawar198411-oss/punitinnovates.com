(function(){
  "use strict";
  // Starfield
  const c = document.getElementById("starfield");
  if (c) {
    const ctx = c.getContext("2d");
    let w = c.width = innerWidth, h = c.height = innerHeight;
    const stars = Array.from({length: Math.min(120, Math.floor(w*h/14000))}, () => ({
      x: Math.random()*w, y: Math.random()*h, r: Math.random()*1.3+0.3,
      a: Math.random()*0.65+0.15, vx: (Math.random()-0.5)*0.07, vy: (Math.random()-0.5)*0.07,
      tw: Math.random()*6.28, sp: Math.random()*0.02+0.006,
      t: Math.random()>0.78 ? "56,189,248" : "241,245,249"
    }));
    const draw = () => {
      ctx.clearRect(0,0,w,h);
      for (const s of stars) {
        s.x=(s.x+s.vx+w)%w; s.y=(s.y+s.vy+h)%h; s.tw+=s.sp;
        ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,6.283);
        ctx.fillStyle = `rgba(${s.t},${(s.a*(0.55+0.45*Math.sin(s.tw))).toFixed(3)})`;
        ctx.fill();
      }
      requestAnimationFrame(draw);
    };
    addEventListener("resize", () => { w=c.width=innerWidth; h=c.height=innerHeight; });
    draw();
  }

  // Nav scroll & mobile drawer
  const nav = document.querySelector(".navbar");
  const burger = document.querySelector(".nav-hamburger");
  const menu = document.querySelector(".mobile-menu");
  if (nav) addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 24), {passive:true});
  if (burger && menu) burger.addEventListener("click", () => menu.classList.toggle("open"));

  // Hero orb switcher
  const orb = document.getElementById("hero-orb");
  const orbLabel = document.getElementById("hero-orb-label");
  document.querySelectorAll("[data-orb]").forEach(btn => {
    btn.addEventListener("click", () => {
      const m = btn.getAttribute("data-orb");
      document.querySelectorAll("[data-orb]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      if (orb) { orb.className = "orb-core " + (m === "core" ? "" : m); }
      if (orbLabel) orbLabel.textContent = m === "core" ? "VICTOR CORE" : m === "female" ? "NOVA VOICE" : "JARVIS VOICE";
    });
  });

  // Push-to-Talk interactive demo
  const pttPill = document.getElementById("ptt-pill");
  const pttText = document.getElementById("ptt-text");
  const pttKey = document.getElementById("ptt-key");
  if (pttPill && pttKey) {
    const set = on => {
      pttPill.classList.toggle("listening", on);
      pttKey.classList.toggle("active", on);
      pttText.textContent = on ? "Listening... let go to send" : "Hold ` key to talk to Victor";
    };
    pttKey.addEventListener("mousedown", () => set(true));
    pttKey.addEventListener("touchstart", e => { e.preventDefault(); set(true); });
    addEventListener("mouseup", () => set(false));
    addEventListener("touchend", () => set(false));
    addEventListener("keydown", e => { if (e.key === "`" && !e.repeat) set(true); });
    addEventListener("keyup", e => { if (e.key === "`") set(false); });
  }

  // Your World daily picks
  const wp = document.getElementById("world-picks");
  const wr = document.getElementById("world-refresh");
  if (wp) {
    const sets = [
      [["Local-First AI Agents","Privacy-first desktop automation on Windows 10/11.","TECH"],["Sub-200ms Voice Streaming","Natural real-time replies in English, Hindi & Urdu.","AI"],["Daily System Brief","Startup apps checked & focus workspace ready.","MEMORY"]],
      [["Push-to-Talk Workflows","Control files, browser & apps from any screen.","WORKFLOW"],["Bring Your Own API Key","Gemini, OpenAI, Groq & local Ollama supported.","BYOK"],["Victor AI v3.1.20","Latest Gen 3 release live for Windows x64.","RELEASE"]]
    ];
    let i = 0;
    const render = () => {
      const items = sets[i++ % sets.length];
      wp.innerHTML = items.map(([t,s,g]) => `<div class="pick"><div><strong>${t}</strong><span>${s}</span></div><span class="tag">${g}</span></div>`).join("");
    };
    render();
    if (wr) wr.addEventListener("click", render);
  }

  // Call timer
  const ct = document.getElementById("call-timer");
  if (ct) {
    let s = 9;
    setInterval(() => {
      s++;
      ct.textContent = `${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;
    }, 1000);
  }

  // Theme pills for command center HUD
  document.querySelectorAll("[data-hud-theme]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-hud-theme]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const accent = btn.getAttribute("data-hud-theme");
      document.querySelectorAll(".hud-title").forEach(el => el.style.color = accent);
      const frame = document.getElementById("hud-frame");
      if (frame) frame.style.borderColor = accent + "55";
    });
  });

  // FAQ accordions
  document.querySelectorAll(".faq-q").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
  });

  // OS toggle on download page
  document.querySelectorAll("[data-os]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-os]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const t = btn.getAttribute("data-os");
      document.getElementById("panel-win").style.display = t === "win" ? "block" : "none";
      document.getElementById("panel-mac").style.display = t === "mac" ? "block" : "none";
    });
  });
})();
