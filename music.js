/* ============================================================================
   DRLNX SECURITY — MUSIQUE D'AMBIANCE CYBER CALME (100% Web Audio API, 0 MP3)
   Style : Lo-fi cyber / ambient terminal · 70 BPM · Boucle infinie sans coupure
   Muet par défaut · Volume 0% à 30% max (défaut 12%) · Compatible GitHub Pages
   ============================================================================ */
(() => {
  "use strict";

  const KEY_ACTIVE = "musiqueActive";
  const KEY_VOL = "musiqueVolume"; // 0..30 (%)
  const MAX_PCT = 30;
  const DEFAULT_PCT = 12;
  const BPM = 70;
  const BEAT = 60 / BPM;          // ~0.857s
  const BAR = BEAT * 4;           // ~3.428s
  const FADE_IN_SEC = 2.0;        // Fade-in doux 2s
  const FADE_OUT_SEC = 1.0;       // Fade-out doux 1s

  const reducedMotion = () =>
    Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  // Lecture préférences sauvegardées (MUET par défaut)
  let musicActive = false;
  let volPct = DEFAULT_PCT;

  try {
    const savedActive = window.localStorage.getItem(KEY_ACTIVE);
    if (savedActive === "true") musicActive = true;
    const savedVol = Number(window.localStorage.getItem(KEY_VOL));
    if (Number.isFinite(savedVol) && savedVol >= 0 && savedVol <= MAX_PCT) {
      volPct = Math.round(savedVol);
    }
  } catch { /* ignore */ }

  const savePrefs = () => {
    try {
      window.localStorage.setItem(KEY_ACTIVE, musicActive ? "true" : "false");
      window.localStorage.setItem(KEY_VOL, String(volPct));
    } catch { /* ignore */ }
  };

  // Vérifie si le son global est coupé
  const isGlobalSoundMuted = () => {
    try {
      if (window.DRLNXSounds && typeof window.DRLNXSounds.isActive === "function") {
        return !window.DRLNXSounds.isActive();
      }
      const raw = window.localStorage.getItem("sonActive");
      if (raw === "false") return true;
      const mode = window.localStorage.getItem("sonVolume");
      if (mode === "mute") return true;
    } catch { /* ignore */ }
    return false;
  };

  // Mode concentration : Quiz / Simulation / Practice Arena
  const isFocusMode = () => {
    const path = (window.location.pathname || "").toLowerCase();
    if (path.includes("practice-level")) return true;
    if (document.body && (document.body.classList.contains("exam-open") || document.body.classList.contains("sim-open"))) {
      return true;
    }
    const exam = document.getElementById("examPage");
    if (exam && (exam.classList.contains("open") || exam.classList.contains("active"))) return true;
    const sim = document.getElementById("page-simulation");
    if (sim && (sim.classList.contains("open") || sim.classList.contains("active"))) return true;
    const arena = document.getElementById("page-practice-arena");
    if (arena && arena.classList.contains("active")) return true;
    return false;
  };

  // Audio graph (créé paresseusement uniquement sur clic utilisateur)
  let ctx = null;
  let mixBus = null;
  let toneFilter = null;
  let masterGain = null;
  let isPlaying = false;
  let userUnlocked = false;
  let pausedForHidden = false;
  let pausedForGlobalMute = false;
  let schedulerTimer = null;
  let stopTimer = null;
  let barIndex = 0;
  let nextBarTime = 0;
  let activeNodes = new Set();

  // Progression ambiante douce : Am9 -> Fmaj7 -> Cmaj9 -> Em7 (en Hz)
  const PROGRESSION = [
    { bass: 55.00, pad: [110.00, 164.81, 196.00, 246.94], piano: [329.63, 392.00, 493.88, 523.25] }, // Am9
    { bass: 43.65, pad: [87.31,  130.81, 164.81, 220.00], piano: [261.63, 329.63, 392.00, 440.00] }, // Fmaj7
    { bass: 65.41, pad: [130.81, 196.00, 246.94, 293.66], piano: [392.00, 493.88, 587.33, 659.25] }, // Cmaj9
    { bass: 82.41, pad: [82.41,  123.47, 146.83, 196.00], piano: [293.66, 329.63, 392.00, 493.88] }, // Em7
  ];

  // Motifs espacés (en beats dans la mesure, volontairement clairsemés et calmes)
  const PIANO_PATTERNS = [
    [{ b: 0.5, i: 1, v: 0.28 }, { b: 2.5, i: 3, v: 0.22 }],
    [{ b: 1.0, i: 2, v: 0.25 }, { b: 3.0, i: 0, v: 0.20 }],
    [{ b: 0.0, i: 0, v: 0.22 }, { b: 2.0, i: 2, v: 0.26 }],
    [{ b: 1.5, i: 3, v: 0.21 }, { b: 3.25, i: 1, v: 0.18 }],
  ];

  const computeTargetGain = () => {
    const base = Math.max(0, Math.min(MAX_PCT, volPct)) / 100;
    if (base <= 0) return 0.0001;
    // Légèrement plus calme en mode concentration (Quiz / Simulation / Practice Arena)
    const focusFactor = isFocusMode() ? 0.85 : 1.0;
    return Math.max(0.0001, base * focusFactor);
  };

  const applyFocusTone = () => {
    if (!ctx || !toneFilter || !masterGain || !isPlaying) return;
    const now = ctx.currentTime;
    const cutoff = isFocusMode() ? 1150 : 1680;
    try {
      toneFilter.frequency.cancelScheduledValues(now);
      toneFilter.frequency.setTargetAtTime(cutoff, now, 0.45);
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setTargetAtTime(computeTargetGain(), now, 0.35);
    } catch { /* ignore */ }
  };

  const ensureCtx = () => {
    if (ctx) return ctx;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      mixBus = ctx.createGain();
      mixBus.gain.value = 1.0;

      toneFilter = ctx.createBiquadFilter();
      toneFilter.type = "lowpass";
      toneFilter.frequency.value = isFocusMode() ? 1150 : 1680;
      toneFilter.Q.value = 0.5;

      masterGain = ctx.createGain();
      masterGain.gain.value = 0.0001;

      mixBus.connect(toneFilter);
      toneFilter.connect(masterGain);
      masterGain.connect(ctx.destination);
      return ctx;
    } catch {
      return null;
    }
  };

  const trackNode = (node) => {
    activeNodes.add(node);
    node.onended = () => {
      activeNodes.delete(node);
      try { node.disconnect(); } catch { /* ignore */ }
    };
  };

  const clearScheduler = () => {
    if (schedulerTimer) {
      window.clearTimeout(schedulerTimer);
      schedulerTimer = null;
    }
  };

  const stopAllNodes = () => {
    activeNodes.forEach((n) => {
      try { n.stop(); } catch { /* ignore */ }
      try { n.disconnect(); } catch { /* ignore */ }
    });
    activeNodes.clear();
  };

  // Génère une mesure (pad doux + basse très légère + notes piano espacées)
  const scheduleBar = (t0, chord, pattern) => {
    if (!ctx || !mixBus) return;
    const overlap = 0.9; // chevauchement doux pour transition sans coupure
    const dur = BAR + overlap;

    // 1. Pad doux (4 voix sine/triangle très feutrées)
    chord.pad.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, t0);
      // Micro-détune chaleureux lo-fi
      osc.detune.setValueAtTime((idx - 1.5) * 4.5, t0);

      const peak = idx === 0 ? 0.14 : 0.075;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(peak, t0 + 1.15);
      g.gain.setValueAtTime(peak, t0 + BAR - 0.35);
      g.gain.linearRampToValueAtTime(0.0001, t0 + dur);

      osc.connect(g);
      g.connect(mixBus);
      osc.start(t0);
      osc.stop(t0 + dur + 0.05);
      trackNode(osc);
    });

    // 2. Basse très légère (onde sine pure sans attaque brusque)
    const bass = ctx.createOscillator();
    const bg = ctx.createGain();
    bass.type = "sine";
    bass.frequency.setValueAtTime(chord.bass, t0);
    bg.gain.setValueAtTime(0.0001, t0);
    bg.gain.linearRampToValueAtTime(0.18, t0 + 0.9);
    bg.gain.setValueAtTime(0.16, t0 + BAR - 0.4);
    bg.gain.linearRampToValueAtTime(0.0001, t0 + dur);
    bass.connect(bg);
    bg.connect(mixBus);
    bass.start(t0);
    bass.stop(t0 + dur + 0.05);
    trackNode(bass);

    // 3. Petites notes piano espacées (type Rhodes / cloche terminal feutrée)
    pattern.forEach((step) => {
      const noteFreq = chord.piano[step.i % chord.piano.length];
      const nt = t0 + step.b * BEAT;
      const ndur = 2.6;

      const osc = ctx.createOscillator();
      const harm = ctx.createOscillator();
      const ng = ctx.createGain();
      const hg = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(noteFreq, nt);
      harm.type = "triangle";
      harm.frequency.setValueAtTime(noteFreq * 2, nt);

      ng.gain.setValueAtTime(0.0001, nt);
      ng.gain.linearRampToValueAtTime(step.v, nt + 0.045);
      ng.gain.exponentialRampToValueAtTime(0.0001, nt + ndur);

      hg.gain.setValueAtTime(0.0001, nt);
      hg.gain.linearRampToValueAtTime(step.v * 0.16, nt + 0.025);
      hg.gain.exponentialRampToValueAtTime(0.0001, nt + 0.9);

      osc.connect(ng);
      harm.connect(hg);
      ng.connect(mixBus);
      hg.connect(mixBus);

      osc.start(nt);
      harm.start(nt);
      osc.stop(nt + ndur + 0.05);
      harm.stop(nt + 0.95);
      trackNode(osc);
      trackNode(harm);
    });
  };

  // Boucle de planification légère (faible conso batterie sur mobile)
  const runScheduler = () => {
    clearScheduler();
    if (!isPlaying || !ctx || document.hidden) return;
    const lookahead = 1.6;
    while (nextBarTime < ctx.currentTime + lookahead) {
      const chord = PROGRESSION[barIndex % PROGRESSION.length];
      const pat = PIANO_PATTERNS[(barIndex + Math.floor(barIndex / PROGRESSION.length)) % PIANO_PATTERNS.length];
      scheduleBar(nextBarTime, chord, pat);
      nextBarTime += BAR;
      barIndex += 1;
    }
    const checkEvery = window.innerWidth <= 768 ? 650 : 420;
    schedulerTimer = window.setTimeout(runScheduler, checkEvery);
  };

  const startPlayback = (fadeSec = FADE_IN_SEC) => {
    if (stopTimer) {
      window.clearTimeout(stopTimer);
      stopTimer = null;
    }
    if (document.hidden) {
      pausedForHidden = true;
      return;
    }
    if (isGlobalSoundMuted()) {
      pausedForGlobalMute = true;
      return;
    }
    const c = ensureCtx();
    if (!c) return;
    if (c.state === "suspended") {
      c.resume().catch(() => {});
    }
    const now = c.currentTime;
    const target = computeTargetGain();

    masterGain.gain.cancelScheduledValues(now);
    const curVal = Math.max(0.0001, masterGain.gain.value || 0.0001);
    masterGain.gain.setValueAtTime(curVal, now);
    masterGain.gain.linearRampToValueAtTime(target, now + Math.max(0.05, fadeSec));

    toneFilter.frequency.cancelScheduledValues(now);
    toneFilter.frequency.setTargetAtTime(isFocusMode() ? 1150 : 1680, now, 0.35);

    if (!isPlaying) {
      isPlaying = true;
      pausedForHidden = false;
      pausedForGlobalMute = false;
      nextBarTime = now + 0.05;
      runScheduler();
    } else {
      pausedForHidden = false;
      pausedForGlobalMute = false;
      if (!schedulerTimer) runScheduler();
    }
    syncUI();
  };

  const stopPlayback = (fadeSec = FADE_OUT_SEC, suspendAfter = true) => {
    clearScheduler();
    if (!ctx || !masterGain) {
      isPlaying = false;
      syncUI();
      return;
    }
    const now = ctx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    const curVal = Math.max(0.0001, masterGain.gain.value || 0.0001);
    masterGain.gain.setValueAtTime(curVal, now);
    masterGain.gain.linearRampToValueAtTime(0.0001, now + Math.max(0.05, fadeSec));

    if (stopTimer) window.clearTimeout(stopTimer);
    stopTimer = window.setTimeout(() => {
      stopTimer = null;
      isPlaying = false;
      stopAllNodes();
      if (suspendAfter && ctx && ctx.state === "running") {
        ctx.suspend().catch(() => {});
      }
      syncUI();
    }, Math.round(fadeSec * 1000) + 80);
  };

  const isAudible = () => musicActive && isPlaying && !isGlobalSoundMuted() && volPct > 0;

  // Injection CSS légère pour le contrôle musique (identique noir / vert néon)
  const injectStyles = () => {
    if (document.getElementById("drlnx-music-style")) return;
    const style = document.createElement("style");
    style.id = "drlnx-music-style";
    style.textContent = `
      .music-ctl-group{display:inline-flex;align-items:center;gap:6px;flex-shrink:0;overflow:visible}
      .music-toggle-btn{
        width:38px;height:38px;min-width:38px;padding:0;border-radius:8px;box-sizing:border-box;
        border:1px solid rgba(0,255,102,.28);background:var(--panel,#0b1512);
        color:#00ff66;font-size:15px;line-height:1;cursor:pointer;flex-shrink:0;
        display:inline-flex;align-items:center;justify-content:center;
        transition:border-color .18s,box-shadow .18s,opacity .18s;
      }
      .music-toggle-btn:hover{border-color:#00ff66;box-shadow:0 0 12px rgba(0,255,102,.28)}
      .music-toggle-btn.is-on{
        border-color:#00ff66;background:rgba(0,255,102,.12);
        box-shadow:0 0 14px rgba(0,255,102,.22);
      }
      .music-vol-wrap{display:inline-flex;align-items:center;gap:4px}
      .music-vol-slider{
        -webkit-appearance:none;appearance:none;width:54px;height:4px;
        border-radius:99px;background:rgba(0,255,102,.22);outline:none;cursor:pointer;
      }
      .music-vol-slider::-webkit-slider-thumb{
        -webkit-appearance:none;appearance:none;width:11px;height:11px;
        border-radius:50%;background:#00ff66;border:1px solid #04130b;cursor:pointer;
        box-shadow:0 0 6px rgba(0,255,102,.55);
      }
      .music-vol-slider::-moz-range-thumb{
        width:11px;height:11px;border-radius:50%;background:#00ff66;
        border:1px solid #04130b;cursor:pointer;
      }
      .music-vol-pct{font-size:9px;font-weight:800;color:#83a797;min-width:24px;text-align:right;font-variant-numeric:tabular-nums}
      body.light .music-toggle-btn{background:#fff;color:#008c43;border-color:rgba(0,120,55,.32)}
      body.light .music-vol-slider{background:rgba(0,120,55,.22)}
      body.light .music-vol-slider::-webkit-slider-thumb{background:#008c43}
      @media(max-width:1024px){
        .music-vol-pct{display:none}
        .music-vol-slider{width:46px}
      }
      @media(max-width:560px){
        .music-vol-wrap{display:none}
        .music-toggle-btn{width:38px;height:38px;min-width:38px;padding:0;font-size:15px}
      }
    `;
    document.head.appendChild(style);
  };

  const syncUI = () => {
    const active = musicActive && !isGlobalSoundMuted();
    document.querySelectorAll(".js-music-toggle").forEach((btn) => {
      btn.textContent = active ? "🎵" : "🔇";
      btn.classList.toggle("is-on", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.setAttribute(
        "title",
        active
          ? `Musique cyber active (${volPct}%) — cliquer pour couper`
          : isGlobalSoundMuted() && musicActive
            ? "Son global muet — réactivez le son pour la musique"
            : `Musique cyber muette — cliquer pour activer (${volPct}%)`
      );
    });
    document.querySelectorAll(".js-music-vol").forEach((sl) => {
      if (Number(sl.value) !== volPct) sl.value = String(volPct);
      sl.setAttribute("title", `Volume musique : ${volPct}% (max 30%)`);
    });
    document.querySelectorAll(".js-music-pct").forEach((el) => {
      el.textContent = `${volPct}%`;
    });
  };

  const mountControls = () => {
    injectStyles();
    if (document.querySelector(".music-ctl-group")) {
      syncUI();
      return;
    }
    const anchor =
      document.querySelector(".snd-ctl-group") ||
      document.querySelector(".js-sound-toggle");
    if (!anchor || !anchor.parentElement) return;

    const group = document.createElement("div");
    group.className = "music-ctl-group";
    group.innerHTML =
      `<button type="button" class="music-toggle-btn js-music-toggle" aria-label="Musique ambiance" aria-pressed="false">🔇</button>` +
      `<span class="music-vol-wrap">` +
      `<input type="range" class="music-vol-slider js-music-vol" min="0" max="${MAX_PCT}" step="1" value="${volPct}" aria-label="Volume musique">` +
      `<span class="music-vol-pct js-music-pct">${volPct}%</span>` +
      `</span>`;

    // Si le bouton son est dans .snd-sel (practice-level.html), insère après le select volume
    const nextSel = anchor.nextElementSibling && anchor.nextElementSibling.classList.contains("js-sound-mode")
      ? anchor.nextElementSibling
      : anchor;
    nextSel.insertAdjacentElement("afterend", group);
    syncUI();
  };

  const api = {
    isActive: () => musicActive,
    isPlaying: () => isAudible(),
    getVolume: () => volPct,

    setVolume: (pct) => {
      const clamped = Math.max(0, Math.min(MAX_PCT, Math.round(Number(pct) || 0)));
      volPct = clamped;
      savePrefs();
      if (ctx && masterGain && isPlaying) {
        const now = ctx.currentTime;
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setTargetAtTime(computeTargetGain(), now, 0.12);
      }
      syncUI();
    },

    toggle: () => {
      userUnlocked = true;
      if (musicActive && !pausedForGlobalMute) {
        musicActive = false;
        savePrefs();
        stopPlayback(FADE_OUT_SEC, true);
        syncUI();
      } else {
        // Si le son global était coupé, on réactive aussi le son pour respecter le clic explicite sur 🎵
        if (isGlobalSoundMuted()) {
          if (window.DRLNXSounds && typeof window.DRLNXSounds.setVolumeMode === "function") {
            window.DRLNXSounds.setVolumeMode("soft");
          }
        }
        musicActive = true;
        pausedForGlobalMute = false;
        if (volPct === 0) volPct = DEFAULT_PCT;
        savePrefs();
        startPlayback(FADE_IN_SEC);
        syncUI();
      }
    },

    // Appelé automatiquement par sounds.js quand le bouton SON change
    onGlobalSoundChange: (sonActive) => {
      if (!sonActive) {
        if (musicActive || isPlaying) {
          pausedForGlobalMute = true;
          stopPlayback(FADE_OUT_SEC, true);
        }
      } else if (pausedForGlobalMute && musicActive && userUnlocked && !document.hidden) {
        pausedForGlobalMute = false;
        startPlayback(FADE_IN_SEC);
      }
      syncUI();
    },

    // Adapte le filtre si on entre/sort de Quiz, Simulation ou Practice Arena
    refreshFocusMode: () => {
      applyFocusTone();
    },
  };

  window.DRLNXMusic = api;

  // Interactions déléguées (aucun bip fort quand on contrôle la musique)
  document.addEventListener("click", (e) => {
    const btn = e.target && e.target.closest ? e.target.closest(".js-music-toggle") : null;
    if (btn) {
      e.preventDefault();
      api.toggle();
    }
  });

  document.addEventListener("input", (e) => {
    const sl = e.target;
    if (sl && sl.classList && sl.classList.contains("js-music-vol")) {
      api.setVolume(sl.value);
    }
  });

  // Si l'utilisateur avait activé la musique avant un refresh :
  // reprend doucement après son PREMIER clic sur le site (sauf prefers-reduced-motion ou son muet).
  const onFirstGesture = (e) => {
    if (userUnlocked) return;
    const isMusicUI = e.target && e.target.closest && e.target.closest(".music-ctl-group");
    if (isMusicUI) return;
    userUnlocked = true;
    if (musicActive && !reducedMotion() && !isGlobalSoundMuted() && !document.hidden) {
      startPlayback(FADE_IN_SEC);
    }
  };
  document.addEventListener("pointerdown", onFirstGesture, { capture: true, once: true });

  // Pause automatique quand l'onglet est caché (économie batterie mobile)
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (isPlaying || schedulerTimer) {
        pausedForHidden = true;
        stopPlayback(0.35, true);
      }
    } else if (pausedForHidden && musicActive && userUnlocked && !isGlobalSoundMuted()) {
      pausedForHidden = false;
      startPlayback(1.6);
    }
  });

  // Nettoyage à la sortie de page
  window.addEventListener("pagehide", () => {
    clearScheduler();
    stopAllNodes();
  });

  // Observe les transitions Quiz / Simulation pour adapter la douceur du son
  const watchFocusOverlays = () => {
    const observer = new MutationObserver(() => applyFocusTone());
    if (document.body) {
      observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    }
    ["examPage", "page-simulation", "page-practice-arena"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el, { attributes: true, attributeFilter: ["class"] });
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      mountControls();
      watchFocusOverlays();
    });
  } else {
    mountControls();
    watchFocusOverlays();
  }
})();
