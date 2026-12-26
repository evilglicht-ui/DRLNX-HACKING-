/* ============================================================================
   DRLNX SECURITY — FENÊTRE PARAMÈTRES PLEIN ÉCRAN (5 sections complètes)
   A) 🌐 Langue (FR / HT / EN / ES) · B) 🎵 Ma Musique MP3 (IndexedDB)
   C) 🔊 Volume (2 sliders 0-100% + ON/OFF) · D) 🎨 Affichage
   E) 👤 Mon Compte · Pure JS · Compatible GitHub Pages
   ============================================================================ */
(() => {
  "use strict";

  const LANG_KEY = "drlnx_lang";
  const THEME_KEY = "drlnx_theme";
  const NOTIF_KEY = "drlnx_notif";

  const getLang = () => {
    try {
      const v = window.localStorage.getItem(LANG_KEY);
      if (v === "fr" || v === "ht" || v === "en" || v === "es") return v;
    } catch { /* ignore */ }
    return "fr";
  };

  const getNotifOn = () => {
    try { return window.localStorage.getItem(NOTIF_KEY) !== "false"; } catch { return true; }
  };

  const T_MAP = {
    fr: {
      btnLbl: "PARAMÈTRES",
      title: "⚙️ PARAMÈTRES",
      secNav: "🧭 NAVIGATION RAPIDE",
      navItems: { accueil: "Accueil", apprentissage: "Apprentissage", defis: "Défis", jeux: "JEUX", "practice-arena": "Practice Arena", services: "Services", contact: "Contact" },
      secLang: "A) 🌐 LANGUE",
      secMusic: "B) 🎵 MA MUSIQUE PERSONNELLE",
      addMusic: "📁 AJOUTER MA MUSIQUE",
      myMusic: "Mes Musiques",
      play: "▶️ JOUER",
      playing: "🔊 EN COURS",
      del: "🗑️ SUPPRIMER",
      defMusic: "🎲 MUSIQUE PAR DÉFAUT",
      noCustom: "Aucune musique MP3 ajoutée. Utilise la musique calme par défaut.",
      musicSaved: "Musique sauvegardée sur ton appareil.",
      secVol: "C) 🔊 VOLUME",
      volMusic: "Volume Musique 🎵",
      volSfx: "Volume Effets Sonores 🔊",
      soundOn: "🔊 SON : ON",
      soundOff: "🔇 SON : OFF",
      musicOn: "🎵 MUSIQUE : ON",
      musicOff: "🔇 MUSIQUE : OFF",
      secDisplay: "D) 🎨 AFFICHAGE",
      themeDark: "🌙 MODE SOMBRE (cliquer pour Clair)",
      themeLight: "☀️ MODE CLAIR (cliquer pour Sombre)",
      openSim: "💬 MESSAGES / SIMULATION",
      notifOn: "🔔 NOTIFICATIONS : ON",
      notifOff: "🔕 NOTIFICATIONS : OFF",
      secAccount: "E) 👤 MON COMPTE",
      viewProfile: "👤 VOIR MON PROFIL",
      resetAll: "🔄 RECOMMENCER À ZÉRO",
      resetConfirm: "Tu es sûr ? Tu vas perdre tout ton XP, tes clés et ta progression.",
      closeBtn: "❌ FERMER LES PARAMÈTRES",
    },
    ht: {
      btnLbl: "PARAMÈT",
      title: "⚙️ PARAMÈT",
      secNav: "🧭 NAVIGASYON RAPID",
      navItems: { accueil: "Akèy", apprentissage: "Aprantisaj", defis: "Defi", jeux: "JWÈT", "practice-arena": "Practice Arena", services: "Sèvis", contact: "Kontak" },
      secLang: "A) 🌐 LANG",
      secMusic: "B) 🎵 MIZIK PÈSONÈL MWEN",
      addMusic: "📁 AJOUTE MIZIK MWEN",
      myMusic: "Mizik Mwen Yo",
      play: "▶️ JWE",
      playing: "🔊 AP JWE",
      del: "🗑️ EFASE",
      defMusic: "🎲 MIZIK PA DEFO",
      noCustom: "Pa gen mizik MP3 ajoute ankò. Ap itilize mizik kalm pa defo a.",
      musicSaved: "Mizik la anrejistre sou aparèy ou.",
      secVol: "C) 🔊 VOLIM",
      volMusic: "Volim Mizik 🎵",
      volSfx: "Volim Efè Sonò 🔊",
      soundOn: "🔊 SON : ON",
      soundOff: "🔇 SON : OFF",
      musicOn: "🎵 MIZIK : ON",
      musicOff: "🔇 MIZIK : OFF",
      secDisplay: "D) 🎨 AFICHAJ",
      themeDark: "🌙 MÒD NWA (klike pou Klè)",
      themeLight: "☀️ MÒD KLÈ (klike pou Nwa)",
      openSim: "💬 MESAJ / SIMILASYON",
      notifOn: "🔔 NOTIFIKASYON : ON",
      notifOff: "🔕 NOTIFIKASYON : OFF",
      secAccount: "E) 👤 KONT MWEN",
      viewProfile: "👤 WÈ PWOFIL MWEN",
      resetAll: "🔄 REKÒMANSE DEPI ZEWO",
      resetConfirm: "Ou sèten ? Ou pral pèdi tout XP ou, kle ou ak pwogrè w.",
      closeBtn: "❌ FÈMEN PARAMÈT YO",
    },
    en: {
      btnLbl: "SETTINGS",
      title: "⚙️ SETTINGS",
      secNav: "🧭 QUICK NAVIGATION",
      navItems: { accueil: "Home", apprentissage: "Learning Center", defis: "Challenges", jeux: "Games", "practice-arena": "Practice Arena", services: "Services", contact: "Contact" },
      secLang: "A) 🌐 LANGUAGE",
      secMusic: "B) 🎵 MY PERSONAL MUSIC",
      addMusic: "📁 ADD MY MUSIC",
      myMusic: "My Music",
      play: "▶️ PLAY",
      playing: "🔊 PLAYING",
      del: "🗑️ DELETE",
      defMusic: "🎲 DEFAULT MUSIC",
      noCustom: "No custom MP3 added yet. Using the calm default ambient music.",
      musicSaved: "Track saved on your device.",
      secVol: "C) 🔊 VOLUME",
      volMusic: "Music Volume 🎵",
      volSfx: "Sound Effects Volume 🔊",
      soundOn: "🔊 SOUND: ON",
      soundOff: "🔇 SOUND: OFF",
      musicOn: "🎵 MUSIC: ON",
      musicOff: "🔇 MUSIC: OFF",
      secDisplay: "D) 🎨 DISPLAY",
      themeDark: "🌙 DARK MODE (tap for Light)",
      themeLight: "☀️ LIGHT MODE (tap for Dark)",
      openSim: "💬 MESSAGES / SIMULATION",
      notifOn: "🔔 NOTIFICATIONS: ON",
      notifOff: "🔕 NOTIFICATIONS: OFF",
      secAccount: "E) 👤 MY ACCOUNT",
      viewProfile: "👤 VIEW PROFILE",
      resetAll: "🔄 START OVER FROM ZERO",
      resetConfirm: "Are you sure? You will lose all your XP, keys, and progress.",
      closeBtn: "❌ CLOSE SETTINGS",
    },
    es: {
      btnLbl: "AJUSTES",
      title: "⚙️ AJUSTES",
      secNav: "🧭 NAVEGACIÓN RÁPIDA",
      navItems: { accueil: "Inicio", apprentissage: "Centro de Aprendizaje", defis: "Desafíos", jeux: "Juegos", "practice-arena": "Practice Arena", services: "Servicios", contact: "Contacto" },
      secLang: "A) 🌐 IDIOMA",
      secMusic: "B) 🎵 MI MÚSICA PERSONAL",
      addMusic: "📁 AÑADIR MI MÚSICA",
      myMusic: "Mi Música",
      play: "▶️ REPRODUCIR",
      playing: "🔊 SONANDO",
      del: "🗑️ ELIMINAR",
      defMusic: "🎲 MÚSICA PREDETERMINADA",
      noCustom: "No hay archivos MP3 añadidos. Usando la música tranquila predeterminada.",
      musicSaved: "Pista guardada en tu dispositivo.",
      secVol: "C) 🔊 VOLUMEN",
      volMusic: "Volumen Música 🎵",
      volSfx: "Volumen Efectos 🔊",
      soundOn: "🔊 SONIDO: ON",
      soundOff: "🔇 SONIDO: OFF",
      musicOn: "🎵 MÚSICA: ON",
      musicOff: "🔇 MÚSICA: OFF",
      secDisplay: "D) 🎨 PANTALLA",
      themeDark: "🌙 MODO OSCURO (toca para Claro)",
      themeLight: "☀️ MODO CLARO (toca para Oscuro)",
      openSim: "💬 MENSAJES / SIMULACIÓN",
      notifOn: "🔔 NOTIFICACIONES: ON",
      notifOff: "🔕 NOTIFICACIONES: OFF",
      secAccount: "E) 👤 MI CUENTA",
      viewProfile: "👤 VER MI PERFIL",
      resetAll: "🔄 REINICIAR DESDE CERO",
      resetConfirm: "¿Estás seguro? Perderás todo tu XP, claves y progreso.",
      closeBtn: "❌ CERRAR AJUSTES",
    },
  };

  const esc = (s) =>
    String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  const injectStyles = () => {
    if (document.getElementById("drlnx-settings-style")) return;
    const s = document.createElement("style");
    s.id = "drlnx-settings-style";
    s.textContent = `
      .cfg-nav-btn{
        height:40px;padding:0 11px;border-radius:10px;flex-shrink:0;box-sizing:border-box;
        border:1px solid rgba(0,255,102,.42);background:rgba(10,22,17,.95);color:#00ff66;
        font-family:"SFMono-Regular",Consolas,monospace;font-size:11px;font-weight:900;
        cursor:pointer;display:inline-flex;align-items:center;gap:6px;white-space:nowrap;
        transition:.18s;
      }
      .cfg-nav-btn:hover{border-color:#00ff66;background:rgba(0,255,102,.14);box-shadow:0 0 14px rgba(0,255,102,.28)}
      @media(max-width:460px){
        .cfg-nav-btn .lbl{display:none}
        .cfg-nav-btn{width:40px;padding:0;justify-content:center;font-size:17px}
      }
      body.light .cfg-nav-btn{background:#fff;color:#008c43;border-color:rgba(0,120,55,.35)}

      .cfg-overlay{
        position:fixed;inset:0;z-index:9750;display:none;overflow-y:auto;padding:18px;
        background:radial-gradient(circle at 18% 12%,rgba(0,255,102,.12),transparent 36%),radial-gradient(circle at 82% 85%,rgba(40,191,255,.1),transparent 36%),rgba(3,7,6,.96);
        backdrop-filter:blur(10px);font-family:"SFMono-Regular",Consolas,monospace;color:#e6fff1;
      }
      .cfg-overlay.open{display:flex;align-items:flex-start;justify-content:center}
      .cfg-box{
        width:min(820px,100%);margin:auto;background:#091410;border:2px solid #00ff66;
        border-radius:20px;padding:24px;box-shadow:0 0 54px rgba(0,255,102,.2);
      }
      .cfg-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:18px;flex-wrap:wrap}
      .cfg-head h2{margin:0;color:#00ff66;font-size:clamp(20px,3.2vw,26px)}
      .cfg-sec{background:#06100c;border:1px solid rgba(0,255,102,.22);border-radius:14px;padding:16px;margin-bottom:14px}
      .cfg-sec-t{font-size:11px;font-weight:900;letter-spacing:.12em;color:#28bfff;margin:0 0 12px;text-transform:uppercase}
      .cfg-grid-4{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
      .cfg-grid-2{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
      .cfg-nav-grid{display:flex;flex-wrap:wrap;gap:7px}
      .cfg-chip{
        padding:11px 10px;border-radius:10px;border:1px solid rgba(0,255,102,.28);
        background:#0b1a14;color:#e6fff1;font:inherit;font-size:11px;font-weight:900;
        cursor:pointer;text-align:center;transition:.16s;
      }
      .cfg-chip:hover{border-color:#00ff66;color:#00ff66}
      .cfg-chip.active{background:#00ff66;color:#02160a;border-color:#00ff66;box-shadow:0 0 18px rgba(0,255,102,.32)}
      .cfg-chip.blue{border-color:rgba(40,191,255,.45);color:#28bfff}
      .cfg-chip.blue:hover{background:rgba(40,191,255,.12)}
      .cfg-chip.red{border-color:rgba(255,49,85,.5);color:#ff6b8b}
      .cfg-chip.red:hover{background:rgba(255,49,85,.14);color:#fff}

      .cfg-slider-row{margin-bottom:14px}
      .cfg-slider-top{display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px;font-weight:800}
      .cfg-slider{width:100%;accent-color:#00ff66;cursor:pointer;height:6px}

      .cfg-tracks{display:grid;gap:8px;margin-top:12px}
      .cfg-track{
        display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;
        padding:9px 11px;border-radius:9px;border:1px solid rgba(0,255,102,.22);background:#0a1812;font-size:11px;
      }
      .cfg-track.active{border-color:#00ff66;background:rgba(0,255,102,.1)}
      .cfg-track-name{flex:1;min-width:140px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:800}
      .cfg-track-btns{display:flex;gap:6px}
      .cfg-mini{padding:6px 9px;border-radius:7px;border:1px solid rgba(0,255,102,.32);background:transparent;color:#00ff66;font:inherit;font-size:10px;font-weight:900;cursor:pointer}
      .cfg-mini.on{background:#00ff66;color:#02160a}
      .cfg-mini.del{border-color:rgba(255,49,85,.5);color:#ff6b8b}

      .cfg-close-big{width:100%;margin-top:8px;padding:13px;border-radius:11px;border:1px solid rgba(255,49,85,.55);background:transparent;color:#ff6b8b;font:inherit;font-size:12px;font-weight:900;cursor:pointer}
      .cfg-close-big:hover{background:rgba(255,49,85,.14);color:#fff}

      @media(max-width:650px){
        .cfg-grid-4{grid-template-columns:repeat(2,1fr)}
        .cfg-grid-2{grid-template-columns:1fr}
        .cfg-box{padding:16px}
      }
    `;
    document.head.appendChild(s);
  };

  let modalEl = null;
  let audioInputEl = null;

  const ensureModal = () => {
    if (modalEl) return modalEl;
    modalEl = document.createElement("div");
    modalEl.className = "cfg-overlay";
    modalEl.id = "drlnxSettingsModal";
    modalEl.setAttribute("role", "dialog");
    modalEl.setAttribute("aria-modal", "true");
    document.body.appendChild(modalEl);

    audioInputEl = document.createElement("input");
    audioInputEl.type = "file";
    audioInputEl.accept = "audio/mpeg,audio/mp3,audio/*";
    audioInputEl.style.display = "none";
    document.body.appendChild(audioInputEl);

    modalEl.addEventListener("click", (e) => {
      if (e.target === modalEl) close();
    });
    return modalEl;
  };

  const applyLanguageGlobal = (code) => {
    const clean = ["fr", "ht", "en", "es"].includes(code) ? code : "fr";
    try { window.localStorage.setItem(LANG_KEY, clean); } catch { /* ignore */ }
    document.documentElement.lang = clean;
    if (typeof window.DRLNXApplyLang === "function") {
      window.DRLNXApplyLang(clean);
    }
    if (window.DRLNXProfile && typeof window.DRLNXProfile.refresh === "function") {
      window.DRLNXProfile.refresh();
    }
    document.querySelectorAll(".js-cfg-lbl").forEach((el) => { el.textContent = T_MAP[clean].btnLbl; });
    window.dispatchEvent(new CustomEvent("drlnx:langchange", { detail: { lang: clean } }));
  };

  const close = () => {
    if (modalEl) modalEl.classList.remove("open");
  };

  const renderTracksInto = async (container, T) => {
    const Music = window.DRLNXMusic;
    const tracks = Music && typeof Music.listCustomTracks === "function" ? await Music.listCustomTracks() : [];
    const activeId = Music && typeof Music.getCurrentTrackId === "function" ? Music.getCurrentTrackId() : "default";

    if (!tracks.length) {
      container.innerHTML = `<div style="font-size:11px;color:#84aa99;">${esc(T.noCustom)}</div>`;
      return;
    }
    container.innerHTML = tracks.map((tr) => {
      const isOn = activeId === tr.id;
      return `<div class="cfg-track ${isOn ? "active" : ""}">
        <span class="cfg-track-name">🎵 ${esc(tr.name)}</span>
        <div class="cfg-track-btns">
          <button type="button" class="cfg-mini ${isOn ? "on" : ""}" data-play-trk="${esc(tr.id)}">${esc(isOn ? T.playing : T.play)}</button>
          <button type="button" class="cfg-mini del" data-del-trk="${esc(tr.id)}">${esc(T.del)}</button>
        </div>
      </div>`;
    }).join("");

    container.querySelectorAll("[data-play-trk]").forEach((b) => {
      b.onclick = async () => {
        if (Music) await Music.playCustomTrack(b.dataset.playTrk);
        if (modalEl.classList.contains("open")) open();
      };
    });
    container.querySelectorAll("[data-del-trk]").forEach((b) => {
      b.onclick = async () => {
        if (Music) await Music.deleteCustomTrack(b.dataset.delTrk);
        if (modalEl.classList.contains("open")) open();
      };
    });
  };

  const open = () => {
    ensureModal();
    const lang = getLang();
    const T = T_MAP[lang];
    const Sounds = window.DRLNXSounds;
    const Music = window.DRLNXMusic;
    const isLight = document.body.classList.contains("light");
    const notifOn = getNotifOn();
    const soundOn = Sounds ? Sounds.isActive() : false;
    const sfxPct = Sounds && Sounds.getVolumePct ? Sounds.getVolumePct() : 45;
    const musicOn = Music ? Music.isActive() : false;
    const musPct = Music ? Music.getVolume() : 12;

    const navKeys = ["accueil", "apprentissage", "defis", "jeux", "practice-arena", "services", "contact"];
    const onIndex = typeof window.DRLNXNavigate === "function";

    modalEl.innerHTML = `
      <div class="cfg-box">
        <div class="cfg-head">
          <h2>${esc(T.title)}</h2>
          <button type="button" class="cfg-mini del" id="cfgCloseTop">✕</button>
        </div>

        <div class="cfg-sec">
          <div class="cfg-sec-t">${esc(T.secNav)}</div>
          <div class="cfg-nav-grid">
            ${navKeys.map((k) => `<button type="button" class="cfg-chip" data-cfg-nav="${k}">${esc(T.navItems[k])}</button>`).join("")}
          </div>
        </div>

        <div class="cfg-sec">
          <div class="cfg-sec-t">${esc(T.secLang)}</div>
          <div class="cfg-grid-4">
            <button type="button" class="cfg-chip ${lang==="fr"?"active":""}" data-cfg-lang="fr">🇫🇷 FRANÇAIS</button>
            <button type="button" class="cfg-chip ${lang==="ht"?"active":""}" data-cfg-lang="ht">🇭🇹 KREYÒL</button>
            <button type="button" class="cfg-chip ${lang==="en"?"active":""}" data-cfg-lang="en">🇺🇸 ENGLISH</button>
            <button type="button" class="cfg-chip ${lang==="es"?"active":""}" data-cfg-lang="es">🇪🇸 ESPAÑOL</button>
          </div>
        </div>

        <div class="cfg-sec">
          <div class="cfg-sec-t">${esc(T.secMusic)}</div>
          <div class="cfg-grid-2">
            <button type="button" class="cfg-chip blue" id="cfgAddMp3">${esc(T.addMusic)}</button>
            <button type="button" class="cfg-chip ${Music && Music.getCurrentTrackId()==="default" && musicOn ? "active" : ""}" id="cfgDefMusic">${esc(T.defMusic)}</button>
          </div>
          <div style="font-size:11px;font-weight:900;color:#00ff66;margin-top:12px;">${esc(T.myMusic)}</div>
          <div class="cfg-tracks" id="cfgTrackList"></div>
          <div id="cfgMusicNote" style="font-size:10px;color:#28bfff;margin-top:6px;"></div>
        </div>

        <div class="cfg-sec">
          <div class="cfg-sec-t">${esc(T.secVol)}</div>
          <div class="cfg-slider-row">
            <div class="cfg-slider-top"><span>${esc(T.volMusic)}</span><span id="cfgMusPct">${musPct}%</span></div>
            <input type="range" class="cfg-slider" id="cfgMusSlider" min="0" max="100" step="1" value="${musPct}">
          </div>
          <div class="cfg-slider-row">
            <div class="cfg-slider-top"><span>${esc(T.volSfx)}</span><span id="cfgSfxPct">${sfxPct}%</span></div>
            <input type="range" class="cfg-slider" id="cfgSfxSlider" min="0" max="100" step="1" value="${sfxPct}">
          </div>
          <div class="cfg-grid-2">
            <button type="button" class="cfg-chip ${soundOn?"active":""}" id="cfgSoundToggle">${esc(soundOn ? T.soundOn : T.soundOff)}</button>
            <button type="button" class="cfg-chip ${musicOn?"active":""}" id="cfgMusicToggle">${esc(musicOn ? T.musicOn : T.musicOff)}</button>
          </div>
        </div>

        <div class="cfg-sec">
          <div class="cfg-sec-t">${esc(T.secDisplay)}</div>
          <div class="cfg-grid-2">
            <button type="button" class="cfg-chip" id="cfgThemeToggle">${esc(isLight ? T.themeLight : T.themeDark)}</button>
            <button type="button" class="cfg-chip blue" id="cfgOpenSim">${esc(T.openSim)}</button>
          </div>
          <button type="button" class="cfg-chip ${notifOn?"active":""}" id="cfgNotifToggle" style="width:100%;margin-top:8px;">${esc(notifOn ? T.notifOn : T.notifOff)}</button>
        </div>

        <div class="cfg-sec">
          <div class="cfg-sec-t">${esc(T.secAccount)}</div>
          <div class="cfg-grid-2">
            <button type="button" class="cfg-chip" id="cfgViewProfile">${esc(T.viewProfile)}</button>
            <button type="button" class="cfg-chip red" id="cfgResetAll">${esc(T.resetAll)}</button>
          </div>
        </div>

        <button type="button" class="cfg-close-big" id="cfgCloseBtn">${esc(T.closeBtn)}</button>
      </div>
    `;

    modalEl.querySelector("#cfgCloseTop").onclick = close;
    modalEl.querySelector("#cfgCloseBtn").onclick = close;

    // Navigation
    modalEl.querySelectorAll("[data-cfg-nav]").forEach((btn) => {
      btn.onclick = () => {
        const target = btn.dataset.cfgNav;
        close();
        if (onIndex) window.DRLNXNavigate(target, true, "smooth");
        else window.location.href = `./index.html#${target}`;
      };
    });

    // Langue FR / HT / EN / ES
    modalEl.querySelectorAll("[data-cfg-lang]").forEach((btn) => {
      btn.onclick = () => {
        applyLanguageGlobal(btn.dataset.cfgLang);
        open();
      };
    });

    // Musique MP3 IndexedDB
    renderTracksInto(modalEl.querySelector("#cfgTrackList"), T);
    modalEl.querySelector("#cfgAddMp3").onclick = () => {
      audioInputEl.onchange = async () => {
        const f = audioInputEl.files && audioInputEl.files[0];
        if (!f || !Music) return;
        try {
          const added = await Music.addCustomTrack(f);
          await Music.playCustomTrack(added.id);
          const note = modalEl.querySelector("#cfgMusicNote");
          if (note) note.textContent = `✅ ${T.musicSaved}`;
          open();
        } catch { /* ignore */ }
        audioInputEl.value = "";
      };
      audioInputEl.click();
    };
    modalEl.querySelector("#cfgDefMusic").onclick = () => {
      if (Music) Music.useDefaultTrack();
      open();
    };

    // Sliders volume 0-100%
    const musSlider = modalEl.querySelector("#cfgMusSlider");
    musSlider.oninput = () => {
      const v = Number(musSlider.value);
      modalEl.querySelector("#cfgMusPct").textContent = v + "%";
      if (Music) Music.setVolume(v);
    };
    const sfxSlider = modalEl.querySelector("#cfgSfxSlider");
    sfxSlider.oninput = () => {
      const v = Number(sfxSlider.value);
      modalEl.querySelector("#cfgSfxPct").textContent = v + "%";
      if (Sounds && Sounds.setVolumePct) Sounds.setVolumePct(v);
    };
    modalEl.querySelector("#cfgSoundToggle").onclick = () => {
      if (Sounds) Sounds.toggle();
      open();
    };
    modalEl.querySelector("#cfgMusicToggle").onclick = () => {
      if (Music) Music.toggle();
      open();
    };

    // Affichage
    modalEl.querySelector("#cfgThemeToggle").onclick = () => {
      const nextLight = !document.body.classList.contains("light");
      document.body.classList.toggle("light", nextLight);
      try { window.localStorage.setItem(THEME_KEY, nextLight ? "light" : "dark"); } catch { /* ignore */ }
      open();
    };
    modalEl.querySelector("#cfgOpenSim").onclick = () => {
      close();
      window.location.href = "./practice-level.html?level=4&step=3";
    };
    modalEl.querySelector("#cfgNotifToggle").onclick = () => {
      const next = !getNotifOn();
      try { window.localStorage.setItem(NOTIF_KEY, next ? "true" : "false"); } catch { /* ignore */ }
      open();
    };

    // Compte
    modalEl.querySelector("#cfgViewProfile").onclick = () => {
      close();
      if (window.DRLNXProfile && typeof window.DRLNXProfile.open === "function") {
        window.DRLNXProfile.open();
      }
    };
    modalEl.querySelector("#cfgResetAll").onclick = async () => {
      if (window.confirm(T.resetConfirm)) {
        try {
          if (Music && Music.clearAllTracks) await Music.clearAllTracks();
          window.localStorage.clear();
        } catch { /* ignore */ }
        window.location.reload();
      }
    };

    modalEl.classList.add("open");
  };

  const mountButton = () => {
    injectStyles();
    if (document.querySelector(".js-cfg-open-btn")) return;
    const host =
      document.querySelector(".nav-tools") ||
      document.querySelector(".mtop-tools") ||
      document.querySelector(".top-tools");
    if (!host) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cfg-nav-btn js-cfg-open-btn";
    btn.innerHTML = `<span>⚙️</span><span class="lbl js-cfg-lbl">${esc(T_MAP[getLang()].btnLbl)}</span>`;
    btn.setAttribute("aria-label", T_MAP[getLang()].btnLbl);
    btn.onclick = open;
    host.appendChild(btn);
  };

  window.DRLNXSettings = { open, close, setLanguage: applyLanguageGlobal, getLang, isNotifEnabled: getNotifOn };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountButton);
  } else {
    mountButton();
  }
})();
