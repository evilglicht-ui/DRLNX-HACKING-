/* ============================================================================
   DRLNX SECURITY — MUSIQUE D'AMBIANCE CYBER + BIBLIOTHÈQUE MP3 (IndexedDB)
   Par défaut : musique calme 70 BPM (Web Audio API, 0 MP3 externe)
   Supporte les fichiers MP3 personnels de l'utilisateur sauvegardés en IndexedDB
   Volume 0% à 100% (défaut 12%) · Lecture continue entre pages · GitHub Pages OK
   ============================================================================ */
(() => {
  "use strict";

  const KEY_ACTIVE = "musiqueActive";
  const KEY_VOL = "musiqueVolume"; // 0..100 (%)
  const KEY_TRACK = "drlnx_custom_track_id";
  const KEY_TRACK_TIME = "drlnx_custom_track_time";
  const DB_NAME = "drlnx_music_db";
  const STORE_NAME = "tracks";

  const MAX_PCT = 100;
  const DEFAULT_PCT = 12;
  const BPM = 70;
  const BEAT = 60 / BPM;
  const BAR = BEAT * 4;
  const FADE_IN_SEC = 2.0;
  const FADE_OUT_SEC = 1.0;

  const reducedMotion = () =>
    Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  // Préférences sauvegardées
  let musicActive = false;
  let volPct = DEFAULT_PCT;
  let currentTrackId = "default";

  try {
    if (window.localStorage.getItem(KEY_ACTIVE) === "true") musicActive = true;
    const sv = Number(window.localStorage.getItem(KEY_VOL));
    if (Number.isFinite(sv) && sv >= 0 && sv <= MAX_PCT) volPct = Math.round(sv);
    const tid = window.localStorage.getItem(KEY_TRACK);
    if (tid) currentTrackId = tid;
  } catch { /* ignore */ }

  const savePrefs = () => {
    try {
      window.localStorage.setItem(KEY_ACTIVE, musicActive ? "true" : "false");
      window.localStorage.setItem(KEY_VOL, String(volPct));
      window.localStorage.setItem(KEY_TRACK, currentTrackId || "default");
    } catch { /* ignore */ }
  };

  // ---------------- IndexedDB pour sauvegarder les MP3 personnels ----------------
  const openDb = () =>
    new Promise((resolve, reject) => {
      if (!window.indexedDB) { reject(new Error("IndexedDB unavailable")); return; }
      const req = window.indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: "id" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });

  const dbPutTrack = async (record) => {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).put(record);
      tx.oncomplete = () => resolve(record);
      tx.onerror = () => reject(tx.error);
    });
  };

  const dbGetTrack = async (id) => {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const req = tx.objectStore(STORE_NAME).get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  };

  const dbListTracks = async () => {
    try {
      const db = await openDb();
      return new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, "readonly");
        const req = tx.objectStore(STORE_NAME).getAll();
        req.onsuccess = () => {
          const rows = (req.result || []).map((r) => ({ id: r.id, name: r.name, addedAt: r.addedAt || 0 }));
          rows.sort((a, b) => a.addedAt - b.addedAt);
          resolve(rows);
        };
        req.onerror = () => resolve([]);
      });
    } catch { return []; }
  };

  const dbDeleteTrack = async (id) => {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  };

  const dbClearTracks = async () => {
    try {
      const db = await openDb();
      return new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch { /* ignore */ }
  };

  // ---------------- Helpers son global / mode concentration ----------------
  const isGlobalSoundMuted = () => {
    try {
      if (window.DRLNXSounds && typeof window.DRLNXSounds.isActive === "function") {
        return !window.DRLNXSounds.isActive();
      }
      if (window.localStorage.getItem("sonActive") === "false") return true;
      if (window.localStorage.getItem("sonVolume") === "mute") return true;
    } catch { /* ignore */ }
    return false;
  };

  const isFocusMode = () => {
    const path = (window.location.pathname || "").toLowerCase();
    if (path.includes("practice-level")) return true;
    if (document.body && (document.body.classList.contains("exam-active") || document.body.classList.contains("sim-open"))) return true;
    const exam = document.getElementById("examPage");
    if (exam && exam.classList.contains("active")) return true;
    const sim = document.getElementById("page-simulation");
    if (sim && (sim.classList.contains("open") || sim.classList.contains("active"))) return true;
    return false;
  };

  // ---------------- Moteur Web Audio (musique calme par défaut) ----------------
  let ctx = null;
  let mixBus = null;
  let toneFilter = null;
  let masterGain = null;
  let isPlayingSynth = false;
  let schedulerTimer = null;
  let stopTimer = null;
  let barIndex = 0;
  let nextBarTime = 0;
  const activeNodes = new Set();

  // ---------------- Moteur HTMLAudio (MP3 personnel en boucle) ----------------
  let customAudioEl = null;
  let customObjUrl = null;
  let isPlayingCustom = false;
  let userUnlocked = false;
  let pausedForHidden = false;
  let pausedForGlobalMute = false;

  const PROGRESSION = [
    { bass: 55.00, pad: [110.00, 164.81, 196.00, 246.94], piano: [329.63, 392.00, 493.88, 523.25] },
    { bass: 43.65, pad: [87.31,  130.81, 164.81, 220.00], piano: [261.63, 329.63, 392.00, 440.00] },
    { bass: 65.41, pad: [130.81, 196.00, 246.94, 293.66], piano: [392.00, 493.88, 587.33, 659.25] },
    { bass: 82.41, pad: [82.41,  123.47, 146.83, 196.00], piano: [293.66, 329.63, 392.00, 493.88] },
  ];
  const PIANO_PATTERNS = [
    [{ b: 0.5, i: 1, v: 0.28 }, { b: 2.5, i: 3, v: 0.22 }],
    [{ b: 1.0, i: 2, v: 0.25 }, { b: 3.0, i: 0, v: 0.20 }],
    [{ b: 0.0, i: 0, v: 0.22 }, { b: 2.0, i: 2, v: 0.26 }],
    [{ b: 1.5, i: 3, v: 0.21 }, { b: 3.25, i: 1, v: 0.18 }],
  ];

  // Courbe douce : 12% reste très calme, 100% confortable
  const computeSynthGain = () => {
    const base = Math.max(0, Math.min(MAX_PCT, volPct)) / 100;
    if (base <= 0) return 0.0001;
    const focus = isFocusMode() ? 0.85 : 1.0;
    return Math.max(0.0001, base * 0.45 * focus);
  };
  const computeAudioVol = () => Math.max(0, Math.min(1, (volPct / 100) * (isFocusMode() ? 0.85 : 1.0)));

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
    } catch { return null; }
  };

  const trackNode = (node) => {
    activeNodes.add(node);
    node.onended = () => {
      activeNodes.delete(node);
      try { node.disconnect(); } catch { /* ignore */ }
    };
  };

  const clearScheduler = () => {
    if (schedulerTimer) { window.clearTimeout(schedulerTimer); schedulerTimer = null; }
  };

  const stopAllNodes = () => {
    activeNodes.forEach((n) => {
      try { n.stop(); } catch { /* ignore */ }
      try { n.disconnect(); } catch { /* ignore */ }
    });
    activeNodes.clear();
  };

  const scheduleBar = (t0, chord, pattern) => {
    if (!ctx || !mixBus) return;
    const dur = BAR + 0.9;
    chord.pad.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, t0);
      osc.detune.setValueAtTime((idx - 1.5) * 4.5, t0);
      const peak = idx === 0 ? 0.14 : 0.075;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(peak, t0 + 1.15);
      g.gain.setValueAtTime(peak, t0 + BAR - 0.35);
      g.gain.linearRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g); g.connect(mixBus);
      osc.start(t0); osc.stop(t0 + dur + 0.05);
      trackNode(osc);
    });
    const bass = ctx.createOscillator();
    const bg = ctx.createGain();
    bass.type = "sine";
    bass.frequency.setValueAtTime(chord.bass, t0);
    bg.gain.setValueAtTime(0.0001, t0);
    bg.gain.linearRampToValueAtTime(0.18, t0 + 0.9);
    bg.gain.setValueAtTime(0.16, t0 + BAR - 0.4);
    bg.gain.linearRampToValueAtTime(0.0001, t0 + dur);
    bass.connect(bg); bg.connect(mixBus);
    bass.start(t0); bass.stop(t0 + dur + 0.05);
    trackNode(bass);
    pattern.forEach((step) => {
      const freq = chord.piano[step.i % chord.piano.length];
      const nt = t0 + step.b * BEAT;
      const osc = ctx.createOscillator();
      const harm = ctx.createOscillator();
      const ng = ctx.createGain();
      const hg = ctx.createGain();
      osc.type = "sine"; osc.frequency.setValueAtTime(freq, nt);
      harm.type = "triangle"; harm.frequency.setValueAtTime(freq * 2, nt);
      ng.gain.setValueAtTime(0.0001, nt);
      ng.gain.linearRampToValueAtTime(step.v, nt + 0.045);
      ng.gain.exponentialRampToValueAtTime(0.0001, nt + 2.6);
      hg.gain.setValueAtTime(0.0001, nt);
      hg.gain.linearRampToValueAtTime(step.v * 0.16, nt + 0.025);
      hg.gain.exponentialRampToValueAtTime(0.0001, nt + 0.9);
      osc.connect(ng); harm.connect(hg);
      ng.connect(mixBus); hg.connect(mixBus);
      osc.start(nt); harm.start(nt);
      osc.stop(nt + 2.65); harm.stop(nt + 0.95);
      trackNode(osc); trackNode(harm);
    });
  };

  const runScheduler = () => {
    clearScheduler();
    if (!isPlayingSynth || !ctx || document.hidden) return;
    while (nextBarTime < ctx.currentTime + 1.6) {
      const chord = PROGRESSION[barIndex % PROGRESSION.length];
      const pat = PIANO_PATTERNS[(barIndex + Math.floor(barIndex / PROGRESSION.length)) % PIANO_PATTERNS.length];
      scheduleBar(nextBarTime, chord, pat);
      nextBarTime += BAR;
      barIndex += 1;
    }
    schedulerTimer = window.setTimeout(runScheduler, window.innerWidth <= 768 ? 650 : 420);
  };

  const startSynth = (fadeSec = FADE_IN_SEC) => {
    stopCustomAudio(false);
    if (stopTimer) { window.clearTimeout(stopTimer); stopTimer = null; }
    if (document.hidden) { pausedForHidden = true; return; }
    if (isGlobalSoundMuted()) { pausedForGlobalMute = true; return; }
    const c = ensureCtx();
    if (!c) return;
    if (c.state === "suspended") c.resume().catch(() => {});
    const now = c.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value || 0.0001), now);
    masterGain.gain.linearRampToValueAtTime(computeSynthGain(), now + Math.max(0.05, fadeSec));
    toneFilter.frequency.setTargetAtTime(isFocusMode() ? 1150 : 1680, now, 0.35);
    if (!isPlayingSynth) {
      isPlayingSynth = true;
      nextBarTime = now + 0.05;
      runScheduler();
    } else if (!schedulerTimer) runScheduler();
    pausedForHidden = false;
    pausedForGlobalMute = false;
  };

  const stopSynth = (fadeSec = FADE_OUT_SEC, suspendAfter = true) => {
    clearScheduler();
    if (!ctx || !masterGain) { isPlayingSynth = false; return; }
    const now = ctx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value || 0.0001), now);
    masterGain.gain.linearRampToValueAtTime(0.0001, now + Math.max(0.05, fadeSec));
    if (stopTimer) window.clearTimeout(stopTimer);
    stopTimer = window.setTimeout(() => {
      stopTimer = null;
      isPlayingSynth = false;
      stopAllNodes();
      if (suspendAfter && ctx && ctx.state === "running") ctx.suspend().catch(() => {});
    }, Math.round(fadeSec * 1000) + 60);
  };

  const stopCustomAudio = (forgetTime = false) => {
    isPlayingCustom = false;
    if (customAudioEl) {
      try {
        if (!forgetTime) window.localStorage.setItem(KEY_TRACK_TIME, String(customAudioEl.currentTime || 0));
        else window.localStorage.removeItem(KEY_TRACK_TIME);
        customAudioEl.pause();
      } catch { /* ignore */ }
    }
  };

  const startCustomAudio = async (trackId) => {
    stopSynth(0.4, true);
    if (document.hidden) { pausedForHidden = true; return false; }
    if (isGlobalSoundMuted()) { pausedForGlobalMute = true; return false; }
    try {
      const rec = await dbGetTrack(trackId);
      if (!rec || !rec.blob) {
        currentTrackId = "default";
        savePrefs();
        startSynth(FADE_IN_SEC);
        return false;
      }
      if (!customAudioEl) {
        customAudioEl = new Audio();
        customAudioEl.loop = true;
        customAudioEl.preload = "auto";
        customAudioEl.addEventListener("timeupdate", () => {
          try { window.localStorage.setItem(KEY_TRACK_TIME, String(customAudioEl.currentTime || 0)); } catch { /* ignore */ }
        });
      }
      if (customAudioEl.dataset.trackId !== trackId) {
        if (customObjUrl) URL.revokeObjectURL(customObjUrl);
        customObjUrl = URL.createObjectURL(rec.blob);
        customAudioEl.src = customObjUrl;
        customAudioEl.dataset.trackId = trackId;
        const savedT = Number(window.localStorage.getItem(KEY_TRACK_TIME) || 0);
        if (Number.isFinite(savedT) && savedT > 0) {
          customAudioEl.addEventListener("loadedmetadata", () => {
            try { if (savedT < customAudioEl.duration) customAudioEl.currentTime = savedT; } catch { /* ignore */ }
          }, { once: true });
        }
      }
      customAudioEl.volume = computeAudioVol();
      await customAudioEl.play();
      isPlayingCustom = true;
      pausedForHidden = false;
      pausedForGlobalMute = false;
      return true;
    } catch {
      return false;
    }
  };

  const startActiveTrack = (fadeSec = FADE_IN_SEC) => {
    if (currentTrackId && currentTrackId !== "default") {
      startCustomAudio(currentTrackId);
    } else {
      startSynth(fadeSec);
    }
  };

  const stopAllMusic = (fadeSec = FADE_OUT_SEC) => {
    stopSynth(fadeSec, true);
    stopCustomAudio(false);
  };

  const notifyListeners = () => {
    window.dispatchEvent(new CustomEvent("drlnx:musicchange"));
  };

  const api = {
    isActive: () => musicActive,
    isPlaying: () => (isPlayingSynth || isPlayingCustom) && musicActive && !isGlobalSoundMuted() && volPct > 0,
    getVolume: () => volPct,
    getCurrentTrackId: () => currentTrackId || "default",

    setVolume: (pct) => {
      volPct = Math.max(0, Math.min(MAX_PCT, Math.round(Number(pct) || 0)));
      savePrefs();
      if (ctx && masterGain && isPlayingSynth) {
        const now = ctx.currentTime;
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setTargetAtTime(computeSynthGain(), now, 0.1);
      }
      if (customAudioEl) customAudioEl.volume = computeAudioVol();
      notifyListeners();
    },

    setActive: (on) => {
      userUnlocked = true;
      musicActive = Boolean(on);
      if (musicActive) {
        if (isGlobalSoundMuted() && window.DRLNXSounds && window.DRLNXSounds.setVolumeMode) {
          window.DRLNXSounds.setVolumeMode("soft");
        }
        if (volPct <= 0) volPct = DEFAULT_PCT;
        savePrefs();
        startActiveTrack(FADE_IN_SEC);
      } else {
        savePrefs();
        stopAllMusic(FADE_OUT_SEC);
      }
      notifyListeners();
    },

    toggle: () => api.setActive(!(musicActive && !pausedForGlobalMute)),

    // Gestion MP3 personnels (IndexedDB)
    addCustomTrack: async (file) => {
      const id = "trk_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7);
      const record = { id, name: file.name || "Track.mp3", blob: file, addedAt: Date.now() };
      await dbPutTrack(record);
      return { id: record.id, name: record.name, addedAt: record.addedAt };
    },
    listCustomTracks: dbListTracks,
    deleteCustomTrack: async (id) => {
      await dbDeleteTrack(id);
      if (currentTrackId === id) {
        currentTrackId = "default";
        savePrefs();
        stopCustomAudio(true);
        if (musicActive && userUnlocked && !isGlobalSoundMuted()) startSynth(FADE_IN_SEC);
      }
      notifyListeners();
    },
    playCustomTrack: async (id) => {
      userUnlocked = true;
      currentTrackId = id;
      musicActive = true;
      try { window.localStorage.removeItem(KEY_TRACK_TIME); } catch { /* ignore */ }
      savePrefs();
      if (isGlobalSoundMuted() && window.DRLNXSounds && window.DRLNXSounds.setVolumeMode) {
        window.DRLNXSounds.setVolumeMode("soft");
      }
      await startCustomAudio(id);
      notifyListeners();
    },
    useDefaultTrack: () => {
      userUnlocked = true;
      currentTrackId = "default";
      musicActive = true;
      try { window.localStorage.removeItem(KEY_TRACK_TIME); } catch { /* ignore */ }
      savePrefs();
      if (isGlobalSoundMuted() && window.DRLNXSounds && window.DRLNXSounds.setVolumeMode) {
        window.DRLNXSounds.setVolumeMode("soft");
      }
      stopCustomAudio(true);
      startSynth(FADE_IN_SEC);
      notifyListeners();
    },
    clearAllTracks: async () => {
      stopCustomAudio(true);
      currentTrackId = "default";
      await dbClearTracks();
      notifyListeners();
    },

    onGlobalSoundChange: (sonActive) => {
      if (!sonActive) {
        if (musicActive || isPlayingSynth || isPlayingCustom) {
          pausedForGlobalMute = true;
          stopAllMusic(FADE_OUT_SEC);
        }
      } else if (pausedForGlobalMute && musicActive && userUnlocked && !document.hidden) {
        pausedForGlobalMute = false;
        startActiveTrack(FADE_IN_SEC);
      }
      notifyListeners();
    },

    refreshFocusMode: () => {
      if (ctx && toneFilter && masterGain && isPlayingSynth) {
        const now = ctx.currentTime;
        toneFilter.frequency.setTargetAtTime(isFocusMode() ? 1150 : 1680, now, 0.45);
        masterGain.gain.setTargetAtTime(computeSynthGain(), now, 0.35);
      }
      if (customAudioEl) customAudioEl.volume = computeAudioVol();
    },
  };

  window.DRLNXMusic = api;

  // Reprend doucement après le 1er clic si musique active avant refresh
  const onFirstGesture = () => {
    if (userUnlocked) return;
    userUnlocked = true;
    if (musicActive && !reducedMotion() && !isGlobalSoundMuted() && !document.hidden) {
      startActiveTrack(FADE_IN_SEC);
    }
  };
  document.addEventListener("pointerdown", onFirstGesture, { capture: true, once: true });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (isPlayingSynth || isPlayingCustom || schedulerTimer) {
        pausedForHidden = true;
        stopAllMusic(0.35);
      }
    } else if (pausedForHidden && musicActive && userUnlocked && !isGlobalSoundMuted()) {
      pausedForHidden = false;
      startActiveTrack(1.5);
    }
  });

  window.addEventListener("pagehide", () => {
    clearScheduler();
    if (customAudioEl) {
      try { window.localStorage.setItem(KEY_TRACK_TIME, String(customAudioEl.currentTime || 0)); } catch { /* ignore */ }
    }
    stopAllNodes();
  });

  const watchFocusOverlays = () => {
    const observer = new MutationObserver(() => api.refreshFocusMode());
    if (document.body) observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    ["examPage", "page-simulation", "page-practice-arena"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el, { attributes: true, attributeFilter: ["class"] });
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", watchFocusOverlays);
  } else {
    watchFocusOverlays();
  }
})();
