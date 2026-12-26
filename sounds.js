/* ============================================================================
   DRLNX SECURITY — SYSTÈME DE SON CYBER (100% Web Audio API, 0 fichier MP3)
   Compatible GitHub Pages · Volume plafonné à 30% max · Muet par défaut
   ============================================================================ */
(() => {
  "use strict";

  const KEY_ACTIVE = "sonActive";
  const KEY_VOL = "sonVolume"; // "loud" | "soft" | "mute"
  const KEY_PCT = "sonVolumePct"; // 0..100
  const MAX_VOL = 0.35; // Plafond doux anti-saturation
  const reducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let ctx = null;
  let simKeyTimer = null;
  let simScanTimer = null;
  let lastHoverTs = 0;

  const readBool = (k, fallback) => {
    try {
      const v = window.localStorage.getItem(k);
      if (v === "true") return true;
      if (v === "false") return false;
    } catch { /* ignore */ }
    return fallback;
  };

  let explicitlyMuted = false;
  let volMode = "soft"; // "loud" | "soft" | "mute"
  let volPct = 45;      // 0..100 (défaut doux 45%)
  let unlockedByUser = false;
  let sonActive = false;

  try {
    const savedActive = window.localStorage.getItem(KEY_ACTIVE);
    const savedVol = window.localStorage.getItem(KEY_VOL);
    const savedPct = Number(window.localStorage.getItem(KEY_PCT));
    if (Number.isFinite(savedPct) && savedPct >= 0 && savedPct <= 100) volPct = Math.round(savedPct);
    if (savedVol === "loud" || savedVol === "soft" || savedVol === "mute") volMode = savedVol;
    if (savedActive === "false" || volMode === "mute") {
      explicitlyMuted = true;
      sonActive = false;
    } else if (savedActive === "true") {
      sonActive = true;
    }
  } catch { /* ignore */ }

  const getMasterGain = () => {
    if (!sonActive || volMode === "mute" || volPct <= 0) return 0;
    return (volPct / 100) * MAX_VOL;
  };

  const ensureCtx = () => {
    try {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
      }
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      return ctx;
    } catch {
      return null;
    }
  };

  const savePrefs = () => {
    try {
      window.localStorage.setItem(KEY_ACTIVE, sonActive ? "true" : "false");
      window.localStorage.setItem(KEY_VOL, volMode);
      window.localStorage.setItem(KEY_PCT, String(volPct));
    } catch { /* ignore */ }
  };

  const syncButtons = () => {
    document.querySelectorAll(".js-sound-toggle").forEach((btn) => {
      btn.textContent = sonActive ? "🔊" : "🔇";
      btn.setAttribute("aria-pressed", sonActive ? "true" : "false");
      btn.setAttribute("title", sonActive ? "Son activé (cliquer pour couper)" : "Son muet (cliquer pour activer)");
    });
    document.querySelectorAll(".js-sound-mode").forEach((sel) => {
      sel.value = !sonActive ? "mute" : volMode;
    });
    const oldBtn = document.getElementById("soundToggleBtn");
    if (oldBtn) oldBtn.textContent = sonActive ? "🔊 Son : ON" : "🔇 Son : OFF";
    const gBtn = document.getElementById("gameSoundBtn");
    if (gBtn) gBtn.textContent = sonActive ? "🔊 Son : ON" : "🔇 Son : OFF";
  };

  const tone = (freq, dur, type = "sine", volRatio = 1, startOffset = 0, endFreq = null) => {
    const master = getMasterGain();
    if (master <= 0) return;
    const c = ensureCtx();
    if (!c) return;
    try {
      const now = c.currentTime + startOffset;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq && endFreq > 0) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, now + dur);
      }
      const peak = Math.min(MAX_VOL, master * volRatio);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peak, now + Math.min(0.012, dur * 0.25));
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch { /* ignore */ }
  };

  const noiseBurst = (dur = 0.03, filterFreq = 1800, volRatio = 0.28, startOffset = 0) => {
    const master = getMasterGain();
    if (master <= 0) return;
    const c = ensureCtx();
    if (!c) return;
    try {
      const len = Math.max(1, Math.floor(c.sampleRate * dur));
      const buf = c.createBuffer(1, len, c.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = c.createBufferSource();
      src.buffer = buf;
      const filter = c.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = filterFreq;
      filter.Q.value = 1.4;
      const gain = c.createGain();
      const now = c.currentTime + startOffset;
      gain.gain.setValueAtTime(Math.min(MAX_VOL, master * volRatio), now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(c.destination);
      src.start(now);
      src.stop(now + dur + 0.01);
    } catch { /* ignore */ }
  };

  const api = {
    isActive: () => sonActive,
    getVolumeMode: () => volMode,
    getVolumePct: () => volPct,
    setVolumePct: (pct) => {
      const clamped = Math.max(0, Math.min(100, Math.round(Number(pct) || 0)));
      volPct = clamped;
      if (clamped === 0) {
        sonActive = false;
        volMode = "mute";
        explicitlyMuted = true;
      } else {
        sonActive = true;
        volMode = clamped >= 65 ? "loud" : "soft";
        explicitlyMuted = false;
        ensureCtx();
      }
      savePrefs();
      syncButtons();
      if (window.DRLNXMusic && typeof window.DRLNXMusic.onGlobalSoundChange === "function") {
        window.DRLNXMusic.onGlobalSoundChange(sonActive);
      }
    },
    setActive: (on) => {
      api.setVolumeMode(on ? (volMode === "mute" ? "soft" : volMode) : "mute");
    },
    setVolumeMode: (mode) => {
      if (mode === "mute") {
        volMode = "mute";
        sonActive = false;
        explicitlyMuted = true;
        api.stopSimAudio();
      } else if (mode === "soft" || mode === "loud") {
        volMode = mode;
        if (volPct <= 0) volPct = mode === "loud" ? 80 : 45;
        sonActive = true;
        explicitlyMuted = false;
        ensureCtx();
      }
      savePrefs();
      syncButtons();
      if (window.DRLNXMusic && typeof window.DRLNXMusic.onGlobalSoundChange === "function") {
        window.DRLNXMusic.onGlobalSoundChange(sonActive);
      }
      if (sonActive) api.click();
    },
    toggle: () => {
      if (sonActive) {
        api.setVolumeMode("mute");
      } else {
        api.setVolumeMode(volMode === "mute" ? "soft" : volMode);
      }
    },
    unlockFromGesture: () => {
      if (unlockedByUser) return;
      unlockedByUser = true;
      if (!explicitlyMuted) {
        sonActive = true;
        if (volMode === "mute") volMode = "soft";
        ensureCtx();
        savePrefs();
        syncButtons();
      }
    },

    // 1. Survol bouton / carte : bip radar aigu 1200Hz, 0.05s
    hover: () => {
      const now = Date.now();
      if (now - lastHoverTs < 65) return;
      lastHoverTs = now;
      tone(1200, 0.05, "sine", 0.16);
    },

    // 2. Clic bouton / COMMENCER / RETOUR : click terminal 800Hz, 0.08s
    click: () => {
      tone(800, 0.08, "triangle", 0.35, 0, 520);
    },

    // 3. Loading démarrage : 3 bips montants + ACCESS GRANTED
    boot: () => {
      if (reducedMotion()) return;
      tone(440, 0.09, "sine", 0.28, 0.0);
      tone(660, 0.09, "sine", 0.30, 0.16);
      tone(880, 0.12, "sine", 0.32, 0.32);
      tone(523.25, 0.28, "triangle", 0.26, 0.56);
      tone(659.25, 0.28, "triangle", 0.24, 0.56);
      tone(1046.5, 0.34, "sine", 0.28, 0.58);
    },

    // 4. Débloquer Module / Niveau : cadenas qui s'ouvre + 500 -> 1000 -> 1500Hz
    unlock: () => {
      noiseBurst(0.05, 2400, 0.28, 0);
      tone(500, 0.11, "triangle", 0.42, 0.04, 1000);
      tone(1000, 0.12, "sine", 0.45, 0.15, 1500);
      tone(1500, 0.22, "sine", 0.42, 0.27);
    },

    // 5. Bonne réponse Quiz : ACCESS GRANTED ding + 2 notes montantes + confetti sonore
    accessGranted: () => {
      tone(660, 0.1, "sine", 0.4, 0.0);
      tone(880, 0.11, "sine", 0.42, 0.09);
      tone(1174.66, 0.22, "sine", 0.45, 0.18);
      noiseBurst(0.08, 3200, 0.16, 0.20);
      tone(1568, 0.08, "sine", 0.22, 0.28);
    },

    // 6. Mauvaise réponse : buzz grave rouge 150Hz 0.3s + glitch
    accessDenied: () => {
      tone(150, 0.30, "sawtooth", 0.45, 0, 118);
      tone(125, 0.18, "square", 0.22, 0.08, 95);
      noiseBurst(0.10, 620, 0.22, 0.04);
    },

    // 7. Quiz terminé / Module terminé : fanfare cyber 5 notes montantes
    moduleDone: () => {
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((f, i) => tone(f, 0.18, "triangle", 0.42, i * 0.095));
      tone(1318.5, 0.38, "sine", 0.36, 0.48);
    },

    // 8. 100 Questions / Champion : grande fanfare + applaudissement synthétisé
    champion: () => {
      const notes = [523.25, 659.25, 783.99, 1046.5, 987.77, 1318.5, 1568];
      notes.forEach((f, i) => tone(f, 0.22, "triangle", 0.45, i * 0.11));
      // Applaudissement synthétisé (salves de bruit filtré douces)
      for (let i = 0; i < 14; i++) {
        noiseBurst(0.09, 1300 + (i % 4) * 350, 0.18, 0.72 + i * 0.085);
      }
    },

    // 9. Simulation Hacking : frappe légère + scan toutes les 3s (toujours arrêté à la sortie)
    startSimAudio: () => {
      api.stopSimAudio();
      if (reducedMotion()) return;
      simKeyTimer = window.setInterval(() => {
        if (!sonActive) return;
        noiseBurst(0.025, 2200 + Math.random() * 900, 0.12);
      }, 155);
      simScanTimer = window.setInterval(() => {
        if (!sonActive) return;
        tone(920, 0.09, "sine", 0.20, 0, 1320);
        tone(740, 0.06, "triangle", 0.16, 0.14);
      }, 3000);
    },
    stopSimAudio: () => {
      if (simKeyTimer) { window.clearInterval(simKeyTimer); simKeyTimer = null; }
      if (simScanTimer) { window.clearInterval(simScanTimer); simScanTimer = null; }
    },

    // 10. Bouton WhatsApp : ding de notification
    whatsapp: () => {
      tone(987.77, 0.09, "sine", 0.36, 0);
      tone(1318.5, 0.18, "sine", 0.38, 0.08);
    },

    // 11. Switch langue FR | HT
    langSwitch: () => {
      tone(700, 0.055, "sine", 0.28, 0, 1050);
    },

    // Synchroniser les icônes UI
    syncButtons,
  };

  window.DRLNXSounds = api;

  // Premier clic : déverrouille Web Audio API (si pas explicitement coupé avant)
  const firstGesture = (e) => {
    const isCtl = e.target && e.target.closest && e.target.closest(".js-sound-toggle, .js-sound-mode, .music-ctl-group");
    if (!isCtl) api.unlockFromGesture();
  };
  document.addEventListener("pointerdown", firstGesture, { capture: true, once: true });

  // Écouteurs globaux légers sur boutons / cartes / WhatsApp / langue
  document.addEventListener("DOMContentLoaded", () => {
    syncButtons();

    document.addEventListener("pointerenter", (e) => {
      const target = e.target;
      if (!target || !target.closest) return;
      if (target.matches("button, a.btn, .nav-link, .hub-card, .mod-lock-card, .arena-card, .game-pack-card")) {
        api.hover();
      }
    }, true);

    document.addEventListener("click", (e) => {
      const el = e.target && e.target.closest ? e.target.closest("button, a") : null;
      if (!el) return;
      if (el.classList.contains("js-sound-toggle")) {
        api.toggle();
        return;
      }
      if (el.closest(".music-ctl-group")) {
        return;
      }
      if (el.id === "langFr" || el.id === "langHt" || el.id === "btnFr" || el.id === "btnHt") {
        api.langSwitch();
        return;
      }
      if (el.tagName === "A" && el.href && el.href.includes("wa.me")) {
        api.whatsapp();
        return;
      }
      if (el.id === "soundToggleBtn" || el.id === "gameSoundBtn") {
        window.setTimeout(() => api.toggle(), 0);
        return;
      }
      api.click();
    }, true);

    document.addEventListener("change", (e) => {
      const el = e.target;
      if (el && el.classList && el.classList.contains("js-sound-mode")) {
        api.setVolumeMode(el.value);
      }
    });
  });
})();
