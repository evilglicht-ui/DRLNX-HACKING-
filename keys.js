/* ============================================================================
   DRLNX SECURITY — SYSTÈME DE CLÉS & VERROUILLAGE ANTI-SAUT (100% Client JS)
   Vérifie chaque niveau/module via code signé DRLNX-... stocké en localStorage
   ============================================================================ */
(() => {
  "use strict";

  const ACAD_KEY = "drlnx_academy_v1";
  const ARENA_KEY = "drlnx_arena_v1";
  const SALT = "DRLNX_SEC_HT_2026_KEYSIG";

  // Empreinte déterministe légère pour empêcher la modification manuelle simple de localStorage
  const computeKey = (scope, id) => {
    const input = `${SALT}::${scope}::${id}`;
    let h1 = 0x811c9dc5;
    let h2 = 0x9e3779b9;
    for (let i = 0; i < input.length; i++) {
      const c = input.charCodeAt(i);
      h1 ^= c;
      h1 = Math.imul(h1, 0x01000193) >>> 0;
      h2 ^= (c + i * 17);
      h2 = Math.imul(h2, 0x85ebca6b) >>> 0;
    }
    const p1 = h1.toString(36).toUpperCase().padStart(7, "0").slice(0, 6);
    const p2 = h2.toString(36).toUpperCase().padStart(7, "0").slice(0, 4);
    return `DRLNX-${scope.toUpperCase()}${id}-${p1}-${p2}`;
  };

  const readJson = (k) => {
    try { return JSON.parse(window.localStorage.getItem(k) || "null"); } catch { return null; }
  };
  const writeJson = (k, v) => {
    try { window.localStorage.setItem(k, JSON.stringify(v)); } catch { /* ignore */ }
  };

  const getArenaStore = () => {
    const s = readJson(ARENA_KEY);
    if (s && typeof s === "object") {
      return {
        niveauActuel: Number(s.niveauActuel || 1),
        xp: Number(s.xp || 0),
        niveauxTermines: Array.isArray(s.niveauxTermines) ? s.niveauxTermines : [],
        keys: (s.keys && typeof s.keys === "object") ? s.keys : {},
        badges: Array.isArray(s.badges) ? s.badges : [],
        certificats: Array.isArray(s.certificats) ? s.certificats : [],
        streak: Number(s.streak || 0),
        lastVisitDay: typeof s.lastVisitDay === "string" ? s.lastVisitDay : "",
        simDone: Array.isArray(s.simDone) ? s.simDone : [],
        exDone: Array.isArray(s.exDone) ? s.exDone : [],
        learnDone: Array.isArray(s.learnDone) ? s.learnDone : [],
      };
    }
    return {
      niveauActuel: 1, xp: 0, niveauxTermines: [], keys: {}, badges: [],
      certificats: [], streak: 0, lastVisitDay: "", simDone: [], exDone: [], learnDone: [],
    };
  };

  const saveArenaStore = (st) => writeJson(ARENA_KEY, st);

  const isValidPracticeKey = (lvl) => {
    const st = getArenaStore();
    const expected = computeKey("LV", lvl);
    const savedKey = st.keys[String(lvl)];
    let flagOk = false;
    try {
      flagOk =
        window.localStorage.getItem(`niveau${lvl}_termine`) === "true" &&
        window.localStorage.getItem(`cleNiveau${lvl}`) === expected;
    } catch { /* ignore */ }
    return (st.niveauxTermines.includes(lvl) && savedKey === expected) || flagOk;
  };

  const issuePracticeKey = (lvl) => {
    const st = getArenaStore();
    const code = computeKey("LV", lvl);
    if (!st.niveauxTermines.includes(lvl)) st.niveauxTermines.push(lvl);
    st.niveauxTermines.sort((a, b) => a - b);
    st.keys[String(lvl)] = code;
    if (lvl + 1 <= 100 && st.niveauActuel < lvl + 1) st.niveauActuel = lvl + 1;
    try {
      window.localStorage.setItem(`niveau${lvl}_termine`, "true");
      window.localStorage.setItem(`cleNiveau${lvl}`, code);
    } catch { /* ignore */ }
    saveArenaStore(st);
    return code;
  };

  const isPracticeUnlocked = (lvl) => {
    const n = Number(lvl);
    if (!Number.isInteger(n) || n < 1 || n > 100) return false;
    if (n === 1) return true;
    return isValidPracticeKey(n - 1);
  };

  const getUnlockedKeysCount = () => {
    let count = 0;
    for (let i = 1; i <= 100; i++) {
      if (isValidPracticeKey(i)) count++;
    }
    return count;
  };

  const isCategoryDone = (catIdx) => {
    const start = catIdx * 20 + 1;
    const end = start + 19;
    for (let i = start; i <= end; i++) {
      if (!isValidPracticeKey(i)) return false;
    }
    return true;
  };

  const isCategoryUnlocked = (catIdx) => {
    if (catIdx === 0) return true;
    return isCategoryDone(catIdx - 1);
  };

  // Clés Modules 01..05 (synchronisées avec drlnx_academy_v1)
  const issueModKey = (modId) => {
    const code = computeKey("MOD", modId);
    try {
      window.localStorage.setItem(`module_${modId}_termine`, "true");
      window.localStorage.setItem(`cleModule_${modId}`, code);
    } catch { /* ignore */ }
    const acad = readJson(ACAD_KEY) || {};
    acad.modKeys = acad.modKeys || {};
    acad.modKeys[modId] = code;
    writeJson(ACAD_KEY, acad);
    return code;
  };

  const isModDone = (modId) => {
    const acad = readJson(ACAD_KEY);
    if (!acad) return false;
    const completedFlag = Array.isArray(acad.completedModules) && acad.completedModules.includes(modId);
    const stepsOk = acad.stepProgress && Number(acad.stepProgress[modId] || 0) >= 5;
    if (!(completedFlag || stepsOk)) return false;
    // Vérification clé si présente (ou auto-scellement pour la progression existante valide avant mise à jour)
    const expected = computeKey("MOD", modId);
    const saved = acad.modKeys && acad.modKeys[modId];
    if (!saved) {
      issueModKey(modId);
      return true;
    }
    return saved === expected;
  };

  const isModUnlocked = (modId) => {
    const order = ["m1", "m2", "m3", "m4", "m5"];
    const idx = order.indexOf(modId);
    if (idx <= 0) return idx === 0;
    return isModDone(order[idx - 1]);
  };

  const showLockedPopup = (prevLabel, targetHref) => {
    let el = document.getElementById("drlnxKeyLockModal");
    if (!el) {
      el = document.createElement("div");
      el.id = "drlnxKeyLockModal";
      el.style.cssText =
        "position:fixed;inset:0;z-index:9950;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(2,5,4,0.94);backdrop-filter:blur(8px);";
      el.innerHTML =
        '<div style="width:min(480px,100%);background:#0a1411;border:2px solid #ff3155;border-radius:16px;padding:28px 24px;text-align:center;color:#e6fff1;font-family:monospace;box-shadow:0 0 46px rgba(255,49,85,0.28);">' +
        '<div style="font-size:50px;margin-bottom:10px;">🔒</div>' +
        '<h3 style="margin:0 0 10px;color:#ff3155;font-size:20px;">NIVEAU VERROUILLÉ</h3>' +
        '<p id="drlnxKeyLockMsg" style="margin:0 0 20px;font-size:13px;line-height:1.6;color:#e6fff1;"></p>' +
        '<button type="button" id="drlnxKeyLockOk" style="padding:12px 20px;border-radius:9px;border:1px solid #00ff66;background:#00ff66;color:#02160a;font-weight:900;cursor:pointer;font-family:monospace;">COMPRIS</button>' +
        "</div>";
      document.body.appendChild(el);
    }
    const lang = (window.localStorage && window.localStorage.getItem("drlnx_lang")) || "fr";
    const msgEl = document.getElementById("drlnxKeyLockMsg");
    if (msgEl) {
      msgEl.textContent = lang === "ht"
        ? `🔒 NIVO BLOKE — Ou dwe fini ${prevLabel} anvan pou w jwenn KLE a 🔑`
        : `🔒 NIVEAU VERROUILLÉ — Tu dois d'abord terminer ${prevLabel} pour obtenir la CLÉ 🔑`;
    }
    el.style.display = "flex";
    const okBtn = document.getElementById("drlnxKeyLockOk");
    okBtn.onclick = () => {
      el.style.display = "none";
      if (targetHref) window.location.href = targetHref;
    };
  };

  window.DRLNXKeys = {
    computeKey,
    getArenaStore,
    saveArenaStore,
    isValidPracticeKey,
    issuePracticeKey,
    isPracticeUnlocked,
    getUnlockedKeysCount,
    isCategoryDone,
    isCategoryUnlocked,
    issueModKey,
    isModDone,
    isModUnlocked,
    showLockedPopup,
  };
})();
