/* ============================================================================
   DRLNX SECURITY — PROFIL UTILISATEUR PERSONNEL CYBER (100% localStorage)
   Avatar photo base64 / 8 avatars cyber SVG · Badge LV doré · Certificats PNG
   Stats en direct · Lié à Practice Arena & Simulateur · FR / HT complet
   ============================================================================ */
(() => {
  "use strict";

  const PROFILE_KEY = "drlnx_profile_v1";

  const svgUri = (inner) =>
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${inner}</svg>`);

  // 8 Avatars cyber aléatoires, chacun avec sa propre couleur néon
  const PRESET_AVATARS = [
    {
      id: "ninja",
      nameFr: "Ninja Hacker",
      nameHt: "Ninja Hacker",
      color: "#00ff66",
      img: svgUri(`
        <rect width="100" height="100" rx="50" fill="#06140d"/>
        <circle cx="50" cy="50" r="44" fill="none" stroke="#00ff66" stroke-width="4"/>
        <circle cx="50" cy="48" r="24" fill="#111d18"/>
        <rect x="28" y="38" width="44" height="14" rx="5" fill="#00ff66" opacity=".2"/>
        <ellipse cx="40" cy="45" rx="6" ry="3.2" fill="#00ff66"/>
        <ellipse cx="60" cy="45" rx="6" ry="3.2" fill="#00ff66"/>
        <path d="M22 82 C26 62, 74 62, 78 82 Z" fill="#0d281b"/>
        <path d="M72 34 L88 26 L80 38 Z" fill="#ff3155"/>
      `),
    },
    {
      id: "girl",
      nameFr: "Fille Hacker",
      nameHt: "Fi Hacker",
      color: "#ff4fa3",
      img: svgUri(`
        <rect width="100" height="100" rx="50" fill="#160612"/>
        <circle cx="50" cy="50" r="44" fill="none" stroke="#ff4fa3" stroke-width="4"/>
        <path d="M24 62 C22 24, 78 24, 76 62 Z" fill="#2c1028"/>
        <circle cx="50" cy="48" r="18" fill="#ffd9cc"/>
        <rect x="33" y="42" width="34" height="10" rx="4" fill="#160612"/>
        <rect x="36" y="45" width="11" height="4" rx="2" fill="#ff4fa3"/>
        <rect x="53" y="45" width="11" height="4" rx="2" fill="#28bfff"/>
        <path d="M28 84 C30 66, 70 66, 72 84 Z" fill="#ff4fa3" opacity=".8"/>
      `),
    },
    {
      id: "robot",
      nameFr: "Robot",
      nameHt: "Robo",
      color: "#28bfff",
      img: svgUri(`
        <rect width="100" height="100" rx="50" fill="#06131c"/>
        <circle cx="50" cy="50" r="44" fill="none" stroke="#28bfff" stroke-width="4"/>
        <line x1="50" y1="14" x2="50" y2="26" stroke="#28bfff" stroke-width="4"/>
        <circle cx="50" cy="14" r="4" fill="#00ff66"/>
        <rect x="27" y="28" width="46" height="36" rx="10" fill="#132a3a" stroke="#28bfff" stroke-width="2.5"/>
        <circle cx="40" cy="44" r="5" fill="#28bfff"/>
        <circle cx="60" cy="44" r="5" fill="#28bfff"/>
        <rect x="38" y="54" width="24" height="4" rx="2" fill="#00ff66"/>
        <rect x="34" y="68" width="32" height="14" rx="6" fill="#0f2432"/>
      `),
    },
    {
      id: "skull",
      nameFr: "Crâne Vert",
      nameHt: "Zo Tèt Vèt",
      color: "#7cff00",
      img: svgUri(`
        <rect width="100" height="100" rx="50" fill="#091204"/>
        <circle cx="50" cy="50" r="44" fill="none" stroke="#7cff00" stroke-width="4"/>
        <path d="M50 20 C31 20, 24 34, 24 49 C24 61, 32 66, 36 68 L36 78 L64 78 L64 68 C68 66, 76 61, 76 49 C76 34, 69 20, 50 20 Z" fill="#19330a" stroke="#7cff00" stroke-width="2.5"/>
        <circle cx="39" cy="47" r="7" fill="#7cff00"/>
        <circle cx="61" cy="47" r="7" fill="#7cff00"/>
        <polygon points="50,55 45,63 55,63" fill="#091204"/>
        <line x1="43" y1="71" x2="43" y2="78" stroke="#091204" stroke-width="3"/>
        <line x1="50" y1="71" x2="50" y2="78" stroke="#091204" stroke-width="3"/>
        <line x1="57" y1="71" x2="57" y2="78" stroke="#091204" stroke-width="3"/>
      `),
    },
    {
      id: "hood",
      nameFr: "Capuche Noir",
      nameHt: "Kapuch Nwa",
      color: "#a855f7",
      img: svgUri(`
        <rect width="100" height="100" rx="50" fill="#0d0716"/>
        <circle cx="50" cy="50" r="44" fill="none" stroke="#a855f7" stroke-width="4"/>
        <path d="M50 18 C28 22, 18 52, 22 82 L78 82 C82 52, 72 22, 50 18 Z" fill="#1a1029" stroke="#a855f7" stroke-width="2"/>
        <ellipse cx="50" cy="50" rx="17" ry="20" fill="#07030d"/>
        <circle cx="43" cy="48" r="3" fill="#a855f7"/>
        <circle cx="57" cy="48" r="3" fill="#a855f7"/>
      `),
    },
    {
      id: "helmet",
      nameFr: "Casque Cyber",
      nameHt: "Kas Cyber",
      color: "#ffbf3f",
      img: svgUri(`
        <rect width="100" height="100" rx="50" fill="#171104"/>
        <circle cx="50" cy="50" r="44" fill="none" stroke="#ffbf3f" stroke-width="4"/>
        <path d="M24 54 C24 28, 76 28, 76 54 L72 74 C60 80, 40 80, 28 74 Z" fill="#2a200b" stroke="#ffbf3f" stroke-width="2.5"/>
        <path d="M30 46 L70 46 L66 60 L34 60 Z" fill="#ffbf3f"/>
        <line x1="36" y1="53" x2="64" y2="53" stroke="#171104" stroke-width="3"/>
      `),
    },
    {
      id: "cat",
      nameFr: "Chat Hacker",
      nameHt: "Chat Hacker",
      color: "#14b8a6",
      img: svgUri(`
        <rect width="100" height="100" rx="50" fill="#041514"/>
        <circle cx="50" cy="50" r="44" fill="none" stroke="#14b8a6" stroke-width="4"/>
        <polygon points="26,42 32,20 44,34" fill="#14b8a6"/>
        <polygon points="74,42 68,20 56,34" fill="#14b8a6"/>
        <circle cx="50" cy="54" r="24" fill="#0f2f2c" stroke="#14b8a6" stroke-width="2.5"/>
        <rect x="33" y="47" width="34" height="9" rx="4" fill="#041514"/>
        <ellipse cx="41" cy="51.5" rx="4.5" ry="2.5" fill="#14b8a6"/>
        <ellipse cx="59" cy="51.5" rx="4.5" ry="2.5" fill="#14b8a6"/>
        <polygon points="50,59 46,63 54,63" fill="#ff6b8b"/>
      `),
    },
    {
      id: "ghost",
      nameFr: "Fantôme",
      nameHt: "Fantom",
      color: "#ff3155",
      img: svgUri(`
        <rect width="100" height="100" rx="50" fill="#160409"/>
        <circle cx="50" cy="50" r="44" fill="none" stroke="#ff3155" stroke-width="4"/>
        <path d="M28 78 L28 46 C28 24, 72 24, 72 46 L72 78 L63 70 L55 78 L50 71 L45 78 L37 70 Z" fill="#2d0a13" stroke="#ff3155" stroke-width="2.5"/>
        <ellipse cx="41" cy="48" rx="5" ry="6.5" fill="#ff3155"/>
        <ellipse cx="59" cy="48" rx="5" ry="6.5" fill="#ff3155"/>
        <rect x="44" y="60" width="12" height="3" rx="1.5" fill="#fff" opacity=".7"/>
      `),
    },
  ];

  const getLang = () => {
    try {
      const v = window.localStorage.getItem("drlnx_lang");
      if (v === "fr" || v === "ht" || v === "en" || v === "es") return v;
    } catch { /* ignore */ }
    return "fr";
  };

  const UI = {
    fr: {
      createTitle: "CRÉE TON PROFIL CYBER",
      createSub: "Personnalise ton identité DRLNX SECURITY (enregistrée localement sur ton appareil).",
      usernameLabel: "Ton Nom de Hacker / Username",
      usernamePh: "ex: DRLNX_Kid, Shadow509, CyberQueen",
      addPhoto: "📸 AJOUTER MA PHOTO",
      pickRandom: "🎲 IGNORER / CHOISIS POUR MOI",
      createBtn: "✅ CRÉER MON PROFIL",
      needName: "Entre un pseudo (au moins 2 caractères).",
      changePhoto: "✏️ CHANGER PHOTO",
      randomAvatar: "🎲 AVATAR ALÉATOIRE",
      changeName: "✏️ CHANGER NOM",
      grade: "Grade actuel",
      level: "NIVEAU",
      xpNext: "pour niveau suivant",
      keys: "Clés obtenues",
      streak: "Streak",
      days: "jour(s) d'affilée",
      badges: "🏆 Réalisations / Badges",
      certs: "📜 Certificats obtenus",
      download: "TÉLÉCHARGER",
      stats: "📊 Statistiques",
      simsOk: "Simulations réussies",
      examsOk: "Examens réussis",
      errors: "Erreurs",
      playTime: "Temps de jeu",
      bestScore: "Meilleur score",
      resetBtn: "🔄 RECOMMENCER À ZÉRO",
      resetConfirm: "Tu es sûr ? Tu vas perdre tout ton XP",
      closeBtn: "❌ FERMER",
      profileTitle: "PROFIL CYBER",
      certIssuedTo: "Certificat délivré à :",
      saveNamePrompt: "Nouveau nom de hacker :",
      openAria: "Ouvrir mon profil cyber",
      locked: "VERROUILLÉ",
    },
    ht: {
      createTitle: "KREYE PWOFIL CYBER OU",
      createSub: "Pèsonalize idantite DRLNX SECURITY ou (anrejistre lokalman sou aparèy ou).",
      usernameLabel: "Non Hacker / Username ou",
      usernamePh: "egz: DRLNX_Kid, Shadow509, CyberQueen",
      addPhoto: "📸 AJOUTE FOTO MWEN",
      pickRandom: "🎲 INYORE / CHWAZI POU MWEN",
      createBtn: "✅ KREYE PWOFIL MWEN",
      needName: "Antre yon non (omwen 2 lèt).",
      changePhoto: "✏️ CHANJE FOTO",
      randomAvatar: "🎲 AVATAR O AZA",
      changeName: "✏️ CHANJE NON",
      grade: "Grad kounye a",
      level: "NIVO",
      xpNext: "pou nivo ki vin apre a",
      keys: "Kle ou jwenn",
      streak: "Streak",
      days: "jou youn dèyè lòt",
      badges: "🏆 Rekonpans / Badges",
      certs: "📜 Sètifika ou jwenn",
      download: "TELECHAJE",
      stats: "📊 Estatistik",
      simsOk: "Similasyon reyisi",
      examsOk: "Egzamen reyisi",
      errors: "Erè",
      playTime: "Tan ou jwe",
      bestScore: "Pi bon nòt",
      resetBtn: "🔄 REKÒMANSE DEPI ZEWO",
      resetConfirm: "Ou sèten ? Ou pral pèdi tout XP ou",
      closeBtn: "❌ FÈMEN",
      profileTitle: "PWOFIL CYBER",
      certIssuedTo: "Sètifika bay pou :",
      saveNamePrompt: "Nouvo non hacker :",
      openAria: "Louvri pwofil cyber mwen",
      locked: "BLOKE",
    },
    en: {
      createTitle: "CREATE YOUR CYBER PROFILE",
      createSub: "Customize your DRLNX SECURITY identity (saved locally on your device).",
      usernameLabel: "Your Hacker Name / Username",
      usernamePh: "e.g. DRLNX_Kid, Shadow509, CyberQueen",
      addPhoto: "📸 ADD MY PHOTO",
      pickRandom: "🎲 SKIP / PICK FOR ME",
      createBtn: "✅ CREATE MY PROFILE",
      needName: "Enter a username (at least 2 characters).",
      changePhoto: "✏️ CHANGE PHOTO",
      randomAvatar: "🎲 RANDOM AVATAR",
      changeName: "✏️ CHANGE NAME",
      grade: "Current Rank",
      level: "LEVEL",
      xpNext: "to next level",
      keys: "Keys earned",
      streak: "Streak",
      days: "day(s) in a row",
      badges: "🏆 Achievements / Badges",
      certs: "📜 Earned Certificates",
      download: "DOWNLOAD",
      stats: "📊 Statistics",
      simsOk: "Simulations passed",
      examsOk: "Exams passed",
      errors: "Errors",
      playTime: "Play time",
      bestScore: "Best score",
      resetBtn: "🔄 START OVER",
      resetConfirm: "Are you sure? You will lose all your XP",
      closeBtn: "❌ CLOSE",
      profileTitle: "CYBER PROFILE",
      certIssuedTo: "Certificate issued to:",
      saveNamePrompt: "New hacker name:",
      openAria: "Open my cyber profile",
      locked: "LOCKED",
    },
    es: {
      createTitle: "CREA TU PERFIL CYBER",
      createSub: "Personaliza tu identidad DRLNX SECURITY (guardada localmente en tu dispositivo).",
      usernameLabel: "Tu Nombre Hacker / Usuario",
      usernamePh: "ej: DRLNX_Kid, Shadow509, CyberQueen",
      addPhoto: "📸 AÑADIR MI FOTO",
      pickRandom: "🎲 OMITIR / ELIGE POR MÍ",
      createBtn: "✅ CREAR MI PERFIL",
      needName: "Escribe un nombre (mínimo 2 caracteres).",
      changePhoto: "✏️ CAMBIAR FOTO",
      randomAvatar: "🎲 AVATAR ALEATORIO",
      changeName: "✏️ CAMBIAR NOMBRE",
      grade: "Rango actual",
      level: "NIVEL",
      xpNext: "para el siguiente nivel",
      keys: "Claves obtenidas",
      streak: "Racha",
      days: "día(s) seguidos",
      badges: "🏆 Logros / Insignias",
      certs: "📜 Certificados obtenidos",
      download: "DESCARGAR",
      stats: "📊 Estadísticas",
      simsOk: "Simulaciones superadas",
      examsOk: "Exámenes aprobados",
      errors: "Errores",
      playTime: "Tiempo de juego",
      bestScore: "Mejor puntuación",
      resetBtn: "🔄 REINICIAR",
      resetConfirm: "¿Estás seguro? Perderás todo tu XP",
      closeBtn: "❌ CERRAR",
      profileTitle: "PERFIL CYBER",
      certIssuedTo: "Certificado entregado a:",
      saveNamePrompt: "Nuevo nombre hacker:",
      openAria: "Abrir mi perfil cyber",
      locked: "BLOQUEADO",
    },
  };

  const GRADES = [
    { min: 0, label: "Cyber Rookie", icon: "🟢" },
    { min: 500, label: "Digital Defender", icon: "🔵" },
    { min: 1500, label: "Security Analyst", icon: "⚡" },
    { min: 3000, label: "Ethical Hacker", icon: "🛡️" },
    { min: 5000, label: "Cyber Master", icon: "👑" },
  ];

  const DEFAULT_BADGES = [
    { id: "spam_hunter", level: 4, icon: "🚫", fr: "Spam Hunter", ht: "Spam Hunter" },
    { id: "phishing_killer", level: 7, icon: "🎣", fr: "Phishing Killer", ht: "Phishing Killer" },
    { id: "password_master", level: 8, icon: "🔐", fr: "Password Master", ht: "Password Master" },
    { id: "network_scout", level: 25, icon: "🌐", fr: "Network Scout", ht: "Network Scout" },
    { id: "web_guardian", level: 50, icon: "🧱", fr: "Web Guardian", ht: "Web Guardian" },
    { id: "soc_responder", level: 75, icon: "🛰️", fr: "SOC Responder", ht: "SOC Responder" },
    { id: "cyber_master", level: 100, icon: "👑", fr: "Cyber Master", ht: "Cyber Master" },
  ];

  const CATS = [
    { id: "beginner", idx: 0, label: "BEGINNER", color: "#00ff66" },
    { id: "intermediate", idx: 1, label: "INTERMEDIATE", color: "#28bfff" },
    { id: "advanced", idx: 2, label: "ADVANCED", color: "#ffbf3f" },
    { id: "expert", idx: 3, label: "EXPERT", color: "#ff6b8b" },
    { id: "master", idx: 4, label: "MASTER", color: "#c084fc" },
  ];

  const readProfile = () => {
    try {
      const p = JSON.parse(window.localStorage.getItem(PROFILE_KEY) || "null");
      if (p && typeof p === "object") {
        p.stats = p.stats || {};
        p.stats.simsPassed = Number(p.stats.simsPassed || 0);
        p.stats.examsPassed = Number(p.stats.examsPassed || 0);
        p.stats.errors = Number(p.stats.errors || 0);
        p.stats.playSeconds = Number(p.stats.playSeconds || 0);
        p.stats.bestScore = Number(p.stats.bestScore || 0);
        return p;
      }
    } catch { /* ignore */ }
    return null;
  };

  const writeProfile = (p) => {
    try { window.localStorage.setItem(PROFILE_KEY, JSON.stringify(p)); } catch { /* ignore */ }
  };

  const readProgressSnapshot = () => {
    const Keys = window.DRLNXKeys;
    const st = Keys && typeof Keys.getArenaStore === "function"
      ? Keys.getArenaStore()
      : (() => {
          try { return JSON.parse(window.localStorage.getItem("drlnx_arena_v1") || "{}"); } catch { return {}; }
        })();

    const xp = Number(st.xp || 0);
    const keysCount = Keys && typeof Keys.getUnlockedKeysCount === "function"
      ? Keys.getUnlockedKeysCount()
      : (Array.isArray(st.niveauxTermines) ? st.niveauxTermines.length : 0);
    const level = Math.max(1, Math.min(100, Number(st.niveauActuel || (keysCount + 1))));
    const streak = Number(st.streak || 0);
    const badges = Array.isArray(st.badges) ? st.badges : [];
    const simDoneCount = Array.isArray(st.simDone) ? st.simDone.length : 0;
    const doneLevels = Array.isArray(st.niveauxTermines) ? st.niveauxTermines : [];

    let gradeIdx = 0;
    for (let i = GRADES.length - 1; i >= 0; i--) {
      if (xp >= GRADES[i].min) { gradeIdx = i; break; }
    }
    const grade = GRADES[gradeIdx];
    const nextGrade = GRADES[gradeIdx + 1] || null;
    const prevMin = grade.min;
    const nextXp = nextGrade ? nextGrade.min : Math.max(5000, xp);
    const xpPct = nextGrade ? Math.min(100, Math.round(((xp - prevMin) / (nextXp - prevMin)) * 100)) : 100;

    return { xp, nextXp, xpPct, level, keysCount, streak, badges, grade, simDoneCount, doneLevels };
  };

  const getAvatarInfo = (profile) => {
    if (!profile) return null;
    if (profile.avatarType === "photo" && profile.photoBase64) {
      return { src: profile.photoBase64, color: "#00ff66", label: profile.username || "" };
    }
    const found = PRESET_AVATARS.find((a) => a.id === profile.avatarId) || PRESET_AVATARS[0];
    return { src: found.img, color: found.color, label: found.nameFr };
  };

  const randomPreset = (excludeId = "") => {
    const pool = PRESET_AVATARS.filter((a) => a.id !== excludeId);
    return pool[Math.floor(Math.random() * pool.length)];
  };

  const esc = (s) =>
    String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  const formatDuration = (sec) => {
    const s = Math.max(0, Math.floor(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    if (h > 0) return `${h}h ${String(m).padStart(2, "0")}m`;
    return `${m}m ${String(r).padStart(2, "0")}s`;
  };

  // Compresse la photo importée en base64 (256×256 max) pour protéger le quota localStorage
  const readFileAsResizedBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => resolve(String(reader.result));
        img.onload = () => {
          const size = 256;
          const canvas = document.createElement("canvas");
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext("2d");
          const min = Math.min(img.width, img.height);
          const sx = (img.width - min) / 2;
          const sy = (img.height - min) / 2;
          ctx.drawImage(img, sx, sy, min, min, 0, 0, size, size);
          resolve(canvas.toDataURL("image/jpeg", 0.82));
        };
        img.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    });

  // Génère et télécharge un certificat PNG officiel avec le Username du profil
  const downloadCategoryCert = (cat) => {
    const p = readProfile();
    const snap = readProgressSnapshot();
    const username = (p && p.username ? p.username : "CYBER HACKER").toUpperCase();
    const lang = getLang();

    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 760;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#050807";
    ctx.fillRect(0, 0, 1200, 760);
    ctx.strokeStyle = cat.color;
    ctx.lineWidth = 6;
    ctx.strokeRect(36, 36, 1128, 688);
    ctx.strokeStyle = "rgba(0,255,102,0.45)";
    ctx.lineWidth = 2;
    ctx.strokeRect(56, 56, 1088, 648);

    ctx.textAlign = "center";
    ctx.fillStyle = "#28bfff";
    ctx.font = "bold 22px monospace";
    ctx.fillText("DRLNX SECURITY ACADEMY  •  PRACTICE ARENA", 600, 130);

    ctx.fillStyle = cat.color;
    ctx.font = "bold 48px monospace";
    ctx.fillText(`CERTIFICAT ${cat.label}`, 600, 220);

    ctx.fillStyle = "#84aa99";
    ctx.font = "24px monospace";
    ctx.fillText(UI[lang].certIssuedTo, 600, 300);

    ctx.fillStyle = "#e6fff1";
    ctx.font = "bold 56px monospace";
    ctx.fillText(username, 600, 386);

    ctx.strokeStyle = cat.color;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(260, 412); ctx.lineTo(940, 412); ctx.stroke();

    ctx.fillStyle = "#00ff66";
    ctx.font = "bold 28px monospace";
    ctx.fillText(`${snap.grade.icon} ${snap.grade.label}  •  ${snap.xp} XP  •  ${snap.keysCount}/100 🔑`, 600, 490);

    ctx.fillStyle = "#84aa99";
    ctx.font = "20px monospace";
    ctx.fillText("20 / 20 niveaux validés — 100% Éthique & Légal", 600, 555);

    ctx.fillStyle = "#28bfff";
    ctx.font = "18px monospace";
    ctx.fillText(`${new Date().toLocaleDateString("fr-FR")}  •  DRLNX SECURITY`, 600, 645);

    const a = document.createElement("a");
    a.download = `DRLNX-CERT-${cat.label}-${username.replace(/[^A-Z0-9_-]/g, "_")}.png`;
    a.href = canvas.toDataURL("image/png");
    a.click();
  };

  // CSS global du bouton profil et de la fenêtre plein écran cyber
  const injectStyles = () => {
    if (document.getElementById("drlnx-profile-style")) return;
    const s = document.createElement("style");
    s.id = "drlnx-profile-style";
    s.textContent = `
      .prof-nav-btn{
        position:relative;width:40px;height:40px;min-width:40px;min-height:40px;
        border-radius:50%;padding:0;margin-right:4px;box-sizing:border-box;
        border:2px solid #00ff66;background:#07140e;color:#e6fff1;
        cursor:pointer;display:inline-flex;align-items:center;justify-content:center;
        flex-shrink:0;box-shadow:0 0 14px rgba(0,255,102,.38);transition:.18s;overflow:visible;
      }
      .prof-nav-btn:hover{transform:scale(1.07);box-shadow:0 0 22px rgba(0,255,102,.65)}
      .prof-nav-btn img{width:100%;height:100%;border-radius:50%;object-fit:cover;display:block}
      .prof-nav-btn .prof-def-ico{font-size:18px;line-height:1}
      .prof-lv-badge{
        position:absolute;right:-5px;bottom:-4px;background:linear-gradient(120deg,#ffd54a,#f59e0b);
        color:#1a1000;font-size:8px;font-weight:900;padding:1px 4px;border-radius:99px;
        border:1px solid #050807;line-height:1.15;letter-spacing:.02em;white-space:nowrap;
        box-shadow:0 2px 6px rgba(0,0,0,.55);
      }

      .prof-overlay{
        position:fixed;inset:0;z-index:9700;display:none;overflow-y:auto;
        background:radial-gradient(circle at 20% 10%,rgba(0,255,102,.11),transparent 35%),radial-gradient(circle at 85% 90%,rgba(40,191,255,.09),transparent 36%),rgba(3,7,6,.96);
        backdrop-filter:blur(10px);padding:20px;font-family:"SFMono-Regular",Consolas,monospace;color:#e6fff1;
      }
      .prof-overlay.open{display:flex;align-items:flex-start;justify-content:center}
      .prof-box{
        width:min(860px,100%);margin:auto;background:#091410;border:2px solid #00ff66;
        border-radius:20px;padding:26px;box-shadow:0 0 56px rgba(0,255,102,.2);
      }
      .prof-box.create{width:min(520px,100%);text-align:center}
      .prof-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:18px;flex-wrap:wrap}
      .prof-eyebrow{font-size:10px;letter-spacing:.18em;color:#28bfff;font-weight:900;text-transform:uppercase}
      .prof-close{padding:8px 14px;border-radius:9px;border:1px solid rgba(255,49,85,.5);background:transparent;color:#ff6b8b;font-weight:900;font-size:11px;cursor:pointer}
      .prof-close:hover{background:rgba(255,49,85,.14);color:#fff}

      .prof-hero{display:flex;gap:22px;align-items:center;flex-wrap:wrap;padding:18px;border-radius:16px;background:#06100c;border:1px solid rgba(0,255,102,.24);margin-bottom:18px}
      .prof-ava-lg{width:118px;height:118px;border-radius:50%;object-fit:cover;border:3px solid #00ff66;box-shadow:0 0 28px rgba(0,255,102,.32);flex-shrink:0;background:#040a07}
      .prof-hero-info{flex:1;min-width:220px}
      .prof-uname{font-size:clamp(22px,4vw,30px);font-weight:900;color:#fff;margin:0 0 4px;word-break:break-word}
      .prof-grade{font-size:13px;font-weight:900;color:#28bfff;margin-bottom:10px}
      .prof-btn-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
      .prof-btn{padding:9px 13px;border-radius:9px;border:1px solid #00ff66;background:#00ff66;color:#02160a;font-size:11px;font-weight:900;cursor:pointer;font-family:inherit}
      .prof-btn.sec{background:transparent;color:#00ff66}
      .prof-btn.blue{background:transparent;border-color:#28bfff;color:#28bfff}
      .prof-btn.red{background:transparent;border-color:#ff3155;color:#ff6b8b}
      .prof-btn:hover{filter:brightness(1.08);transform:translateY(-1px)}

      .prof-bars{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:18px}
      .prof-bar-card{background:#06100c;border:1px solid rgba(0,255,102,.22);border-radius:12px;padding:13px}
      .prof-bar-top{display:flex;justify-content:space-between;font-size:11px;margin-bottom:7px}
      .prof-track{height:10px;border-radius:99px;background:#12241c;overflow:hidden}
      .prof-fill{height:100%;border-radius:99px;background:linear-gradient(90deg,#00ff66,#28bfff);transition:width .5s ease}
      .prof-fill.gold{background:linear-gradient(90deg,#f59e0b,#ffd54a)}

      .prof-kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:18px}
      .prof-kpi{background:#06100c;border:1px solid rgba(0,255,102,.2);border-radius:12px;padding:12px;text-align:center}
      .prof-kpi b{display:block;font-size:20px;color:#00ff66}
      .prof-kpi span{font-size:10px;color:#84aa99}

      .prof-sec-title{font-size:13px;font-weight:900;color:#28bfff;margin:18px 0 10px}
      .prof-badges{display:grid;grid-template-columns:repeat(auto-fill,minmax(125px,1fr));gap:9px}
      .prof-badge{background:#06100c;border:1px solid rgba(255,255,255,.12);border-radius:11px;padding:10px;text-align:center;font-size:10px;color:#84aa99;filter:grayscale(1);opacity:.58}
      .prof-badge.on{filter:none;opacity:1;border-color:#00ff66;color:#e6fff1;background:rgba(0,255,102,.08);box-shadow:0 0 16px rgba(0,255,102,.15)}
      .prof-badge .ico{font-size:24px;display:block;margin-bottom:4px}

      .prof-certs{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:9px}
      .prof-cert{background:#06100c;border:1px solid rgba(255,255,255,.12);border-radius:11px;padding:12px;text-align:center;font-size:11px}
      .prof-cert.on{border-color:#00ff66;background:rgba(0,255,102,.08)}

      .prof-stats{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}
      .prof-stat{background:#06100c;border:1px solid rgba(40,191,255,.22);border-radius:10px;padding:10px;text-align:center}
      .prof-stat b{display:block;font-size:16px;color:#28bfff}
      .prof-stat span{font-size:9px;color:#84aa99}

      .prof-input{width:100%;padding:12px 14px;border-radius:10px;border:1px solid rgba(0,255,102,.35);background:#030806;color:#e6fff1;font:inherit;font-size:14px;outline:none;margin:8px 0 14px;text-align:center}
      .prof-input:focus{border-color:#00ff66;box-shadow:0 0 16px rgba(0,255,102,.25)}

      .prof-foot{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:22px;padding-top:16px;border-top:1px solid rgba(0,255,102,.2)}
      @media(max-width:700px){
        .prof-bars{grid-template-columns:1fr}
        .prof-kpis{grid-template-columns:repeat(2,1fr)}
        .prof-stats{grid-template-columns:repeat(2,1fr)}
        .prof-box{padding:18px}
      }
      @media(max-width:560px){
        .prof-nav-btn{width:40px;height:40px;min-width:40px;min-height:40px;margin-right:4px}
      }
    `;
    document.head.appendChild(s);
  };

  let modalEl = null;
  let fileInputEl = null;

  const ensureModal = () => {
    if (modalEl) return modalEl;
    modalEl = document.createElement("div");
    modalEl.className = "prof-overlay";
    modalEl.id = "drlnxProfileModal";
    modalEl.setAttribute("role", "dialog");
    modalEl.setAttribute("aria-modal", "true");
    document.body.appendChild(modalEl);

    fileInputEl = document.createElement("input");
    fileInputEl.type = "file";
    fileInputEl.accept = "image/*";
    fileInputEl.style.display = "none";
    document.body.appendChild(fileInputEl);

    modalEl.addEventListener("click", (e) => {
      if (e.target === modalEl) closeModal();
    });
    return modalEl;
  };

  const closeModal = () => {
    if (modalEl) modalEl.classList.remove("open");
  };

  const syncNavButton = () => {
    const p = readProfile();
    const snap = readProgressSnapshot();
    const lang = getLang();
    document.querySelectorAll(".js-profile-btn").forEach((btn) => {
      btn.setAttribute("aria-label", UI[lang].openAria);
      if (p) {
        const info = getAvatarInfo(p);
        btn.style.borderColor = info.color;
        btn.style.boxShadow = `0 0 14px ${info.color}66`;
        btn.innerHTML = `<img src="${info.src}" alt="${esc(p.username)}" /><span class="prof-lv-badge">LV ${snap.level}</span>`;
      } else {
        btn.style.borderColor = "#00ff66";
        btn.style.boxShadow = "0 0 14px rgba(0,255,102,.38)";
        btn.innerHTML = `<span class="prof-def-ico">👤</span>`;
      }
    });
  };

  const openCreateModal = () => {
    ensureModal();
    const lang = getLang();
    const T = UI[lang];
    let draft = {
      avatarType: "preset",
      avatarId: PRESET_AVATARS[0].id,
      photoBase64: "",
      username: "",
    };

    const drawCreate = () => {
      const preview = draft.avatarType === "photo" && draft.photoBase64
        ? { src: draft.photoBase64, color: "#00ff66", label: "Photo" }
        : (() => {
            const a = PRESET_AVATARS.find((x) => x.id === draft.avatarId) || PRESET_AVATARS[0];
            return { src: a.img, color: a.color, label: lang === "ht" ? a.nameHt : a.nameFr };
          })();

      modalEl.innerHTML = `
        <div class="prof-box create">
          <div class="prof-eyebrow">DRLNX SECURITY</div>
          <h2 style="margin:8px 0 6px;color:#00ff66;font-size:22px;">${esc(T.createTitle)}</h2>
          <p style="font-size:12px;color:#84aa99;margin:0 0 16px;">${esc(T.createSub)}</p>
          <img src="${preview.src}" alt="Avatar" class="prof-ava-lg" style="margin:0 auto 8px;display:block;border-color:${preview.color};box-shadow:0 0 26px ${preview.color}55;" />
          <div style="font-size:11px;font-weight:900;color:${preview.color};margin-bottom:14px;">${esc(preview.label)}</div>
          <label style="font-size:11px;color:#28bfff;font-weight:900;display:block;">${esc(T.usernameLabel)}</label>
          <input id="profNewName" class="prof-input" maxlength="24" value="${esc(draft.username)}" placeholder="${esc(T.usernamePh)}" />
          <div style="display:grid;gap:8px;margin-bottom:14px;">
            <button type="button" class="prof-btn blue" id="profUploadBtn">${esc(T.addPhoto)}</button>
            <button type="button" class="prof-btn sec" id="profRandBtn">${esc(T.pickRandom)}</button>
          </div>
          <div id="profCreateErr" style="color:#ff6b8b;font-size:11px;min-height:16px;margin-bottom:8px;"></div>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
            <button type="button" class="prof-btn" id="profSaveNewBtn">${esc(T.createBtn)}</button>
            <button type="button" class="prof-close" id="profCloseCreate">${esc(T.closeBtn)}</button>
          </div>
        </div>
      `;

      const nameInput = modalEl.querySelector("#profNewName");
      nameInput.oninput = () => { draft.username = nameInput.value; };
      modalEl.querySelector("#profCloseCreate").onclick = closeModal;

      modalEl.querySelector("#profRandBtn").onclick = () => {
        const picked = randomPreset(draft.avatarId);
        draft.avatarType = "preset";
        draft.avatarId = picked.id;
        draft.photoBase64 = "";
        drawCreate();
      };

      modalEl.querySelector("#profUploadBtn").onclick = () => {
        fileInputEl.onchange = async () => {
          const f = fileInputEl.files && fileInputEl.files[0];
          if (!f) return;
          try {
            draft.photoBase64 = await readFileAsResizedBase64(f);
            draft.avatarType = "photo";
            drawCreate();
          } catch { /* ignore */ }
          fileInputEl.value = "";
        };
        fileInputEl.click();
      };

      modalEl.querySelector("#profSaveNewBtn").onclick = () => {
        const clean = (nameInput.value || "").trim().slice(0, 24);
        if (clean.length < 2) {
          modalEl.querySelector("#profCreateErr").textContent = T.needName;
          return;
        }
        const saved = {
          created: true,
          username: clean,
          avatarType: draft.avatarType,
          avatarId: draft.avatarId,
          photoBase64: draft.photoBase64,
          stats: { simsPassed: 0, examsPassed: 0, errors: 0, playSeconds: 0, bestScore: 0 },
        };
        writeProfile(saved);
        syncNavButton();
        openProfileModal();
      };
    };

    drawCreate();
    modalEl.classList.add("open");
  };

  const openProfileModal = () => {
    const p = readProfile();
    if (!p) { openCreateModal(); return; }
    ensureModal();
    const lang = getLang();
    const T = UI[lang];
    const snap = readProgressSnapshot();
    const av = getAvatarInfo(p);
    const Keys = window.DRLNXKeys;
    const badgeList = (window.DRLNXPracticeData && window.DRLNXPracticeData.BADGES) || DEFAULT_BADGES;

    const simsCount = Math.max(p.stats.simsPassed, snap.simDoneCount);
    const examsCount = Math.max(p.stats.examsPassed, snap.keysCount);

    modalEl.innerHTML = `
      <div class="prof-box">
        <div class="prof-head">
          <div>
            <div class="prof-eyebrow">DRLNX SECURITY · ${esc(T.profileTitle)}</div>
            <h2 style="margin:4px 0 0;font-size:20px;color:#00ff66;">${esc(T.profileTitle)} — ${esc(p.username)}</h2>
          </div>
          <button type="button" class="prof-close" id="profCloseBtn">${esc(T.closeBtn)}</button>
        </div>

        <div class="prof-hero">
          <img src="${av.src}" alt="${esc(p.username)}" class="prof-ava-lg" style="border-color:${av.color};box-shadow:0 0 28px ${av.color}55;" />
          <div class="prof-hero-info">
            <h3 class="prof-uname">${esc(p.username)}</h3>
            <div class="prof-grade">${snap.grade.icon} ${esc(T.grade)} : ${esc(snap.grade.label)}</div>
            <div class="prof-btn-row">
              <button type="button" class="prof-btn blue" id="profChgPhoto">${esc(T.changePhoto)}</button>
              <button type="button" class="prof-btn sec" id="profChgRand">${esc(T.randomAvatar)}</button>
              <button type="button" class="prof-btn sec" id="profChgName">${esc(T.changeName)}</button>
            </div>
          </div>
        </div>

        <div class="prof-bars">
          <div class="prof-bar-card">
            <div class="prof-bar-top"><strong>${esc(T.level)} ${snap.level} / 100</strong><span style="color:#ffd54a;">${snap.level}%</span></div>
            <div class="prof-track"><div class="prof-fill gold" style="width:${snap.level}%;"></div></div>
          </div>
          <div class="prof-bar-card">
            <div class="prof-bar-top"><strong>XP : ${snap.xp} / ${snap.nextXp}</strong><span style="color:#00ff66;">${esc(T.xpNext)}</span></div>
            <div class="prof-track"><div class="prof-fill" style="width:${snap.xpPct}%;"></div></div>
          </div>
        </div>

        <div class="prof-kpis">
          <div class="prof-kpi"><b>🔑 ${snap.keysCount}/100</b><span>${esc(T.keys)}</span></div>
          <div class="prof-kpi"><b>🔥 ${snap.streak}</b><span>${esc(T.streak)} · ${esc(T.days)}</span></div>
          <div class="prof-kpi"><b>${snap.grade.icon} LV ${snap.level}</b><span>${esc(snap.grade.label)}</span></div>
          <div class="prof-kpi"><b>⚡ ${snap.xp}</b><span>XP Total</span></div>
        </div>

        <div class="prof-sec-title">${esc(T.badges)}</div>
        <div class="prof-badges">
          ${badgeList.map((b) => {
            const has = snap.badges.includes(b.id) || snap.doneLevels.includes(b.level);
            return `<div class="prof-badge ${has ? "on" : ""}">
              <span class="ico">${has ? b.icon : "🔒"}</span>
              <strong>${esc(lang === "ht" ? (b.ht || b.fr) : b.fr)}</strong>
              <div style="font-size:9px;opacity:.75;margin-top:2px;">LV ${b.level}</div>
            </div>`;
          }).join("")}
        </div>

        <div class="prof-sec-title">${esc(T.certs)}</div>
        <div class="prof-certs">
          ${CATS.map((c) => {
            const done = Keys && typeof Keys.isCategoryDone === "function" ? Keys.isCategoryDone(c.idx) : false;
            return `<div class="prof-cert ${done ? "on" : ""}">
              <div style="font-weight:900;color:${done ? c.color : "#84aa99"};margin-bottom:6px;">${esc(c.label)} ${done ? "✅" : "🔒"}</div>
              ${done
                ? `<button type="button" class="prof-btn" style="padding:6px 10px;font-size:10px;" data-dl-cat="${c.idx}">${esc(T.download)}</button>`
                : `<span style="font-size:9px;color:#84aa99;">${esc(T.locked)}</span>`}
            </div>`;
          }).join("")}
        </div>

        <div class="prof-sec-title">${esc(T.stats)}</div>
        <div class="prof-stats">
          <div class="prof-stat"><b>${simsCount}</b><span>${esc(T.simsOk)}</span></div>
          <div class="prof-stat"><b>${examsCount}</b><span>${esc(T.examsOk)}</span></div>
          <div class="prof-stat"><b>${p.stats.errors}</b><span>${esc(T.errors)}</span></div>
          <div class="prof-stat"><b>${formatDuration(p.stats.playSeconds)}</b><span>${esc(T.playTime)}</span></div>
          <div class="prof-stat"><b>${p.stats.bestScore}/100</b><span>${esc(T.bestScore)}</span></div>
        </div>

        <div class="prof-foot">
          <button type="button" class="prof-btn red" id="profResetBtn">${esc(T.resetBtn)}</button>
          <button type="button" class="prof-close" id="profCloseFoot">${esc(T.closeBtn)}</button>
        </div>
      </div>
    `;

    modalEl.querySelector("#profCloseBtn").onclick = closeModal;
    modalEl.querySelector("#profCloseFoot").onclick = closeModal;

    modalEl.querySelector("#profChgPhoto").onclick = () => {
      fileInputEl.onchange = async () => {
        const f = fileInputEl.files && fileInputEl.files[0];
        if (!f) return;
        try {
          p.photoBase64 = await readFileAsResizedBase64(f);
          p.avatarType = "photo";
          writeProfile(p);
          syncNavButton();
          openProfileModal();
        } catch { /* ignore */ }
        fileInputEl.value = "";
      };
      fileInputEl.click();
    };

    modalEl.querySelector("#profChgRand").onclick = () => {
      const picked = randomPreset(p.avatarId);
      p.avatarType = "preset";
      p.avatarId = picked.id;
      p.photoBase64 = "";
      writeProfile(p);
      syncNavButton();
      openProfileModal();
    };

    modalEl.querySelector("#profChgName").onclick = () => {
      const next = window.prompt(T.saveNamePrompt, p.username);
      if (next && next.trim().length >= 2) {
        p.username = next.trim().slice(0, 24);
        writeProfile(p);
        syncNavButton();
        openProfileModal();
      }
    };

    modalEl.querySelectorAll("[data-dl-cat]").forEach((btn) => {
      btn.onclick = () => {
        const cat = CATS.find((x) => x.idx === Number(btn.dataset.dlCat));
        if (cat) downloadCategoryCert(cat);
      };
    });

    modalEl.querySelector("#profResetBtn").onclick = () => {
      if (window.confirm(T.resetConfirm)) {
        try { window.localStorage.clear(); } catch { /* ignore */ }
        window.location.reload();
      }
    };

    modalEl.classList.add("open");
  };

  const mountButton = () => {
    injectStyles();
    if (document.querySelector(".js-profile-btn")) {
      syncNavButton();
      return;
    }
    const host =
      document.querySelector(".nav-tools") ||
      document.querySelector(".mtop-tools") ||
      document.querySelector(".top-tools");
    if (!host) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "prof-nav-btn js-profile-btn";
    btn.onclick = () => {
      const p = readProfile();
      if (!p) openCreateModal();
      else openProfileModal();
    };

    // Place tout en haut à droite (avant le bouton burger mobile s'il existe)
    const burger = host.querySelector(".burger");
    if (burger) host.insertBefore(btn, burger);
    else host.appendChild(btn);

    syncNavButton();
  };

  // Compteur léger du temps de jeu (en pause si onglet caché)
  window.setInterval(() => {
    if (document.hidden) return;
    const p = readProfile();
    if (!p) return;
    p.stats.playSeconds += 15;
    writeProfile(p);
  }, 15000);

  // API publique pour relier le simulateur, les examens et les certificats
  window.DRLNXProfile = {
    getProfile: readProfile,
    getUsername: () => {
      const p = readProfile();
      return p && p.username ? p.username : "";
    },
    open: () => (readProfile() ? openProfileModal() : openCreateModal()),
    refresh: syncNavButton,
    recordSim: (passed, score = 0) => {
      const p = readProfile();
      if (!p) return;
      if (passed) p.stats.simsPassed += 1;
      else p.stats.errors += 1;
      if (score > p.stats.bestScore) p.stats.bestScore = Math.min(100, Math.round(score));
      writeProfile(p);
      syncNavButton();
    },
    recordExam: (passed, wrongCount = 0) => {
      const p = readProfile();
      if (!p) return;
      if (passed) p.stats.examsPassed += 1;
      if (wrongCount > 0) p.stats.errors += wrongCount;
      writeProfile(p);
      syncNavButton();
    },
  };

  // Re-synchronise si la langue FR | HT | EN | ES change
  const refreshLangView = () => {
    syncNavButton();
    if (modalEl && modalEl.classList.contains("open")) {
      if (readProfile()) openProfileModal();
      else openCreateModal();
    }
  };
  window.addEventListener("drlnx:langchange", refreshLangView);
  document.addEventListener("click", (e) => {
    const t = e.target && e.target.closest ? e.target.closest("#langFr,#langHt,#btnFr,#btnHt") : null;
    if (t) window.setTimeout(refreshLangView, 30);
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountButton);
  } else {
    mountButton();
  }
})();
