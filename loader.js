/* ============================================================================
   DRLNX SECURITY — LOADING CYBER RÉUTILISABLE (module-01..05.html)
   Se joue à CHAQUE chargement / refresh · 2.5s max · PASSER >> · Scroll top
   ============================================================================ */
(() => {
  "use strict";
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.scrollTo(0, 0);
  window.addEventListener("load", () => window.scrollTo(0, 0));
  window.addEventListener("pageshow", () => window.scrollTo(0, 0));

  const reducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const style = document.createElement("style");
  style.textContent = `
    body.m-booting{overflow:hidden!important;height:100vh!important;width:100vw!important}
    .mloader{position:fixed;inset:0;width:100vw;height:100vh;height:100dvh;overflow:hidden;z-index:9999;background:#020504;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;font-family:"SFMono-Regular",Consolas,monospace;transition:opacity .32s ease,visibility .32s ease}
    .mloader.done{opacity:0;visibility:hidden;pointer-events:none}
    .mloader.flash{background:#031f10}
    .mloader-logo{font-size:clamp(24px,6vw,44px);font-weight:900;letter-spacing:.18em;color:#00ff66;text-shadow:0 0 22px rgba(0,255,102,.45);min-height:1.2em;text-align:center}
    .mloader-term{width:min(520px,100%);min-height:110px;margin:16px 0;padding:12px 15px;background:rgba(5,12,9,.88);border-left:2px solid #00ff66;font-size:clamp(11px,2.4vw,13px);line-height:1.7;color:#b8ffd2}
    .mloader-term .ok{color:#00ff66;font-weight:900}
    .mloader-ascii{font-size:clamp(12px,3vw,16px);font-weight:900;color:#00ff66;letter-spacing:.08em}
    .mloader-ascii .pct{color:#28bfff;margin-left:6px}
    .mloader-unlock{margin-top:12px;min-height:30px;font-size:clamp(14px,3vw,20px);font-weight:900;letter-spacing:.14em;color:#00ff66;opacity:0;transition:opacity .15s}
    .mloader-unlock.show{opacity:1}
    .mloader-skip{position:absolute;right:16px;bottom:14px;background:rgba(7,16,12,.9);color:#84aa99;border:1px solid rgba(0,255,102,.32);border-radius:6px;padding:6px 10px;font-size:10px;font-weight:800;cursor:pointer;font-family:inherit}
    .mloader-skip:hover{color:#00ff66;border-color:#00ff66}
    .mloader-foot{position:absolute;left:16px;right:96px;bottom:18px;font-size:10px;letter-spacing:.12em;color:#84aa99;text-align:center}
  `;
  document.head.appendChild(style);

  const run = () => {
    const el = document.createElement("div");
    el.className = "mloader";
    el.setAttribute("role", "status");
    el.innerHTML =
      '<div class="mloader-logo" id="mLdrLogo">DRLNX_</div>' +
      '<div class="mloader-term" id="mLdrTerm"></div>' +
      '<div class="mloader-ascii" id="mLdrAscii">[░░░░░░░░░░] <span class="pct">0%</span></div>' +
      '<div class="mloader-unlock" id="mLdrUnlock">🔓 ACCESS GRANTED</div>' +
      '<div class="mloader-foot">DRLNX SECURITY - 100% ÉTHIQUE &amp; LÉGAL ▊</div>' +
      '<button type="button" class="mloader-skip" id="mLdrSkip">PASSER &gt;&gt;</button>';
    document.body.classList.add("m-booting");
    document.body.appendChild(el);

    const logo = el.querySelector("#mLdrLogo");
    const term = el.querySelector("#mLdrTerm");
    const ascii = el.querySelector("#mLdrAscii");
    const unlock = el.querySelector("#mLdrUnlock");
    const skip = el.querySelector("#mLdrSkip");
    const timers = [];
    let done = false;

    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    const finish = () => {
      if (done) return;
      done = true;
      timers.forEach((id) => clearTimeout(id));
      document.body.classList.remove("m-booting");
      el.classList.add("done");
      window.scrollTo(0, 0);
      setTimeout(() => el.remove(), 380);
    };

    const setBar = (p) => {
      const pct = Math.max(0, Math.min(100, Math.round(p)));
      const n = Math.round(pct / 10);
      ascii.innerHTML = "[" + "█".repeat(n) + "░".repeat(10 - n) + '] <span class="pct">' + pct + "%</span>";
    };

    skip.onclick = finish;

    if (reducedMotion) {
      logo.textContent = "DRLNX SECURITY";
      term.innerHTML = '<div>&gt; <span class="ok">[OK]</span> INITIALISATION...</div>';
      setBar(100);
      later(finish, 500);
      return;
    }

    const target = "DRLNX SECURITY";
    const chars = "#01X";
    const t0 = performance.now();
    const decrypt = () => {
      if (done) return;
      const p = Math.min(1, (performance.now() - t0) / 460);
      const rev = Math.floor(p * target.length);
      logo.textContent = target.split("").map((c, i) => (c === " " || i < rev ? c : chars[Math.floor(Math.random() * chars.length)])).join("");
      if (p < 1) later(decrypt, 32);
      else logo.textContent = target;
    };
    decrypt();

    const lines = [
      "> INITIALISATION DU SYSTÈME...",
      "> [OK] Connexion sécurisée...",
      "> [OK] Firewall activé...",
      "> [OK] Cryptage AES-256...",
      "> [OK] Accès autorisé - Bienvenue",
    ];
    lines.forEach((ln, i) => {
      later(() => {
        if (done) return;
        const d = document.createElement("div");
        d.innerHTML = ln.replace("[OK]", '<span class="ok">[OK]</span>');
        term.appendChild(d);
      }, 480 + i * 190);
    });

    later(() => {
      if (done) return;
      const b0 = performance.now();
      const tick = (now) => {
        if (done) return;
        const p = Math.min(1, (now - b0) / 680);
        setBar(p * 100);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, 1500);

    later(() => {
      if (done) return;
      setBar(100);
      el.classList.add("flash");
      unlock.classList.add("show");
      if (window.DRLNXSounds) window.DRLNXSounds.boot();
      later(finish, 300);
    }, 2200);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
