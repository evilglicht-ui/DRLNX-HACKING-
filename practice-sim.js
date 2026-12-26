/* ============================================================================
   DRLNX SECURITY — SIMULATEUR DE CONVERSATION & TERMINAL RÉALISTE (100 NIVEAUX)
   Apps : WhatsApp · SMS · Instagram · Email · Terminal Hacker en direct
   100% fictif · Aucun vrai message · FR / HT complet · GitHub Pages compatible
   ============================================================================ */
(() => {
  "use strict";

  // ---------------------------------------------------------------------------
  // 1. AVATARS SVG FICTIFS (zéro image externe, 100% hors-ligne)
  // ---------------------------------------------------------------------------
  const makeAvatarSvg = (initials, c1, c2, badge = "") => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs>
      <rect width="80" height="80" rx="40" fill="url(#g)"/>
      <text x="40" y="47" font-family="Arial,sans-serif" font-size="${initials.length > 2 ? 22 : 28}" font-weight="900" fill="#fff" text-anchor="middle">${initials}</text>
      ${badge ? `<circle cx="62" cy="62" r="14" fill="#050807"/><text x="62" y="67" font-size="14" text-anchor="middle">${badge}</text>` : ""}
    </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  };

  const bankAvatar = () => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
      <rect width="80" height="80" rx="40" fill="#0c2d5c"/>
      <polygon points="40,14 66,30 14,30" fill="#f7c948"/>
      <rect x="20" y="34" width="7" height="24" rx="2" fill="#e6f0ff"/>
      <rect x="36.5" y="34" width="7" height="24" rx="2" fill="#e6f0ff"/>
      <rect x="53" y="34" width="7" height="24" rx="2" fill="#e6f0ff"/>
      <rect x="14" y="60" width="52" height="6" rx="2" fill="#f7c948"/>
    </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  };

  const jessicaAvatar = () => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
      <defs><linearGradient id="ig" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f58529"/><stop offset="50%" stop-color="#dd2a7b"/><stop offset="100%" stop-color="#8134af"/></linearGradient></defs>
      <rect width="80" height="80" rx="40" fill="url(#ig)"/>
      <circle cx="40" cy="31" r="14" fill="#ffe0d2"/>
      <path d="M18 70 C20 50, 60 50, 62 70 Z" fill="#ff7ab8"/>
      <path d="M25 28 C26 14, 54 14, 55 28 C51 22, 29 22, 25 28 Z" fill="#2c1622"/>
      <text x="58" y="25" font-size="14">💋</text>
    </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  };

  const termAvatar = () => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
      <rect width="80" height="80" rx="14" fill="#04100b" stroke="#00ff66" stroke-width="3"/>
      <text x="40" y="48" font-family="monospace" font-size="28" font-weight="900" fill="#00ff66" text-anchor="middle">&gt;_</text>
    </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  };

  // ---------------------------------------------------------------------------
  // 2. SON DE NOTIFICATION DOUX (Web Audio API, respecte DRLNXSounds)
  // ---------------------------------------------------------------------------
  let notifCtx = null;
  const playNotifSound = (kind = "msg") => {
    try {
      if (window.DRLNXSounds && !window.DRLNXSounds.isActive()) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!notifCtx) notifCtx = new AC();
      if (notifCtx.state === "suspended") notifCtx.resume().catch(() => {});
      const now = notifCtx.currentTime;
      const osc = notifCtx.createOscillator();
      const g = notifCtx.createGain();
      if (kind === "trap") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(190, now);
        osc.frequency.linearRampToValueAtTime(125, now + 0.28);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.11, now + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
        osc.connect(g); g.connect(notifCtx.destination);
        osc.start(now); osc.stop(now + 0.32);
      } else if (kind === "term") {
        osc.type = "square";
        osc.frequency.setValueAtTime(620 + Math.random() * 140, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.02, now + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
        osc.connect(g); g.connect(notifCtx.destination);
        osc.start(now); osc.stop(now + 0.05);
      } else {
        // Bip doux façon WhatsApp/SMS
        osc.type = "sine";
        osc.frequency.setValueAtTime(kind === "win" ? 880 : 740, now);
        osc.frequency.setValueAtTime(kind === "win" ? 1174 : 988, now + 0.07);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.075, now + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
        osc.connect(g); g.connect(notifCtx.destination);
        osc.start(now); osc.stop(now + 0.24);
      }
    } catch { /* ignore */ }
  };

  const esc = (s) =>
    String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  // ---------------------------------------------------------------------------
  // 3. TEXTES UI FR / HT
  // ---------------------------------------------------------------------------
  const UI = {
    fr: {
      online: "en ligne",
      typing: "● ● ● en train d'écrire...",
      typingShort: "en train d'écrire...",
      unknown: "Numéro inconnu • Hors contacts",
      igActive: "Active maintenant • Compte non vérifié",
      emailFrom: "De",
      emailSubj: "Objet",
      termLive: "TERMINAL EN DIRECT — ANALYSE DE SÉCURITÉ (FICTIF)",
      termHint: "Clique sur la ligne vulnérable ou tape la faille / commande ci-dessous.",
      placeholder: "Écris ta réponse fictive (ex: Qui es-tu ?)...",
      termPlaceholder: "Tape la faille ou commande (ex: OR 1=1, block IP, prepared)...",
      send: "Envoyer",
      block: "🚫 BLOQUER",
      report: "🚨 SIGNALER",
      ignore: "🙈 IGNORER",
      protect: "🛡️ PROTÉGER MES INFOS",
      shot: "📸 CAPTURE PREUVE",
      fictionNote: "Simulation 100% fictive — aucun vrai message envoyé, aucun vrai contact.",
      trapBannerTitle: "⚠️ TU T'ES FAIT AVOIR !",
      trapBannerBody: "Dans la vraie vie, ton compte aurait été volé ou ton argent perdu.",
      goodBannerTitle: "✅ BIEN JOUÉ !",
      goodBannerBody: "Tu as arrêté l'arnaque à temps !",
      goodTermTitle: "✅ FAILLE DÉTECTÉE !",
      goodTermBody: "Tu as repéré l'anomalie critique dans les logs / le code.",
      wrongTermTitle: "⚠️ CETTE LIGNE EST NORMALE",
      wrongTermBody: "Continue l'analyse et cherche le motif suspect.",
      reportEyebrow: "RAPPORT DÉTAILLÉ DE SIMULATION",
      msgReceived: "Messages reçus",
      flagsMissed: "Signes d'alerte ratés",
      actionsTaken: "Actions prises",
      scoreLabel: "Score final",
      yourChoices: "Historique de tes décisions",
      shouldDo: "Ce que tu aurais dû faire",
      goExam: "PASSER À L'EXAMEN FINAL →",
      retry: "↺ RECOMMENCER LA SIMULATION",
      shotSaved: "📸 Capture d'écran ajoutée au dossier de preuve (fictif).",
      ignoredNote: "🙈 Tu as ignoré ce message. Observe si l'expéditeur insiste...",
      protectedNote: "🛡️ Tu as activé la protection de tes infos (2FA / aucune donnée partagée).",
      waitingReply: "L'attaquant lit ton message...",
      you: "Toi",
      passedNote: "Simulation réussie ! +20 XP et accès à l'Étape 4 débloqué.",
      failedNote: "Tu peux passer à l'examen, ou recommencer pour améliorer ton score.",
      spamBadge: "FLOOD SPAM",
      msgCount: "msg",
      noChoices: "Aucune action spécifique avant la fin du scénario.",
    },
    ht: {
      online: "an liy",
      typing: "● ● ● ap ekri...",
      typingShort: "ap ekri...",
      unknown: "Nimewo enkoni • Pa nan kontak ou",
      igActive: "Aktif kounye a • Kont pa verifye",
      emailFrom: "De",
      emailSubj: "Sijè",
      termLive: "TÈMINAL AN DIRÈK — ANALIZ SEKIRITE (FIKTIF)",
      termHint: "Klike sou liy ki vilnerab la oswa ekri fay / kòmand lan anba a.",
      placeholder: "Ekri repons fiktif ou (egz: Kiyès ou ye ?)...",
      termPlaceholder: "Ekri fay oswa kòmand lan (egz: OR 1=1, block IP, prepared)...",
      send: "Voye",
      block: "🚫 BLOKE",
      report: "🚨 SIYALE",
      ignore: "🙈 INYORE",
      protect: "🛡️ PWOTEJE ENFÒ MWEN",
      shot: "📸 KAPTI PRÈV",
      fictionNote: "Similasyon 100% fiktif — okenn vre mesaj pa voye, okenn vre kontak.",
      trapBannerTitle: "⚠️ OU PRAN NAN PYÈJ !",
      trapBannerBody: "Nan lavi reyèl, yo ta vòlè kont ou oswa kòb ou.",
      goodBannerTitle: "✅ BRAVO !",
      goodBannerBody: "Ou bloke anak la alè !",
      goodTermTitle: "✅ FAY DETEKTE !",
      goodTermBody: "Ou jwenn anomali kritik la nan logs / kòd la.",
      wrongTermTitle: "⚠️ LIY SA A NÒMAL",
      wrongTermBody: "Kontinye analize epi chèche sa ki sispèk la.",
      reportEyebrow: "RAPÒ DETAYE SIMILASYON AN",
      msgReceived: "Mesaj resevwa",
      flagsMissed: "Siy alèt rate",
      actionsTaken: "Aksyon ou pran",
      scoreLabel: "Nòt final",
      yourChoices: "Lis desizyon ou yo",
      shouldDo: "Sa ou te dwe fè",
      goExam: "PASE NAN EGZAMEN FINAL LA →",
      retry: "↺ REKÒMANSE SIMILASYON AN",
      shotSaved: "📸 Kapti ekran anrejistre nan dosye prèv la (fiktif).",
      ignoredNote: "🙈 Ou inyore mesaj sa a. Gade si moun nan ap ensiste...",
      protectedNote: "🛡️ Ou pwoteje enfòmasyon w yo (2FA / okenn done pataje).",
      waitingReply: "Anakè a ap li mesaj ou...",
      you: "Ou",
      passedNote: "Similasyon reyisi ! +20 XP ak Etap 4 debloke.",
      failedNote: "Ou ka ale nan egzamen an, oswa rekòmanse pou fè pi bon nòt.",
      spamBadge: "FLOOD SPAM",
      msgCount: "mesaj",
      noChoices: "Ou pa pran okenn aksyon presi anvan fen senaryo a.",
    },
    en: {
      online: "online",
      typing: "● ● ● typing...",
      typingShort: "typing...",
      unknown: "Unknown number • Not in contacts",
      igActive: "Active now • Unverified account",
      emailFrom: "From",
      emailSubj: "Subject",
      termLive: "LIVE TERMINAL — SECURITY ANALYSIS (FICTIONAL)",
      termHint: "Click the vulnerable line or type the flaw / command below.",
      placeholder: "Write your fictional reply (e.g. Who are you?)...",
      termPlaceholder: "Type the flaw or command (e.g. OR 1=1, block IP, prepared)...",
      send: "Send",
      block: "🚫 BLOCK",
      report: "🚨 REPORT",
      ignore: "🙈 IGNORE",
      protect: "🛡️ PROTECT MY INFO",
      shot: "📸 SCREENSHOT PROOF",
      fictionNote: "100% fictional simulation — no real messages sent, no real contacts.",
      trapBannerTitle: "⚠️ YOU GOT CAUGHT!",
      trapBannerBody: "In real life, your account would have been stolen or money lost.",
      goodBannerTitle: "✅ WELL DONE!",
      goodBannerBody: "You stopped the scam in time!",
      goodTermTitle: "✅ FLAW DETECTED!",
      goodTermBody: "You spotted the critical anomaly in the logs / code.",
      wrongTermTitle: "⚠️ THIS LINE IS NORMAL",
      wrongTermBody: "Keep analyzing and look for the suspicious pattern.",
      reportEyebrow: "DETAILED SIMULATION REPORT",
      msgReceived: "Messages received",
      flagsMissed: "Red flags missed",
      actionsTaken: "Actions taken",
      scoreLabel: "Final score",
      yourChoices: "History of your decisions",
      shouldDo: "What you should have done",
      goExam: "GO TO FINAL QUIZ →",
      retry: "↺ RESTART SIMULATION",
      shotSaved: "📸 Screenshot saved to evidence folder (fictional).",
      ignoredNote: "🙈 You ignored this message. Watch if the sender keeps pushing...",
      protectedNote: "🛡️ You protected your info (2FA / no data shared).",
      waitingReply: "The attacker is reading your message...",
      you: "You",
      passedNote: "Simulation passed! +20 XP and Step 4 unlocked.",
      failedNote: "You can go to the quiz or restart to improve your score.",
      spamBadge: "SPAM FLOOD",
      msgCount: "msg",
      noChoices: "No specific action taken before the end of the scenario.",
    },
    es: {
      online: "en línea",
      typing: "● ● ● escribiendo...",
      typingShort: "escribiendo...",
      unknown: "Número desconocido • No está en contactos",
      igActive: "Activa ahora • Cuenta no verificada",
      emailFrom: "De",
      emailSubj: "Asunto",
      termLive: "TERMINAL EN VIVO — ANÁLISIS DE SEGURIDAD (FICTICIO)",
      termHint: "Haz clic en la línea vulnerable o escribe el fallo / comando abajo.",
      placeholder: "Escribe tu respuesta ficticia (ej: ¿Quién eres?)...",
      termPlaceholder: "Escribe el fallo o comando (ej: OR 1=1, block IP, prepared)...",
      send: "Enviar",
      block: "🚫 BLOQUEAR",
      report: "🚨 REPORTAR",
      ignore: "🙈 IGNORAR",
      protect: "🛡️ PROTEGER MIS DATOS",
      shot: "📸 CAPTURA PRUEBA",
      fictionNote: "Simulación 100% ficticia — no se envían mensajes reales ni hay contactos reales.",
      trapBannerTitle: "⚠️ ¡CAÍSTE EN LA TRAMPA!",
      trapBannerBody: "En la vida real, te habrían robado la cuenta o el dinero.",
      goodBannerTitle: "✅ ¡BIEN HECHO!",
      goodBannerBody: "¡Detuviste la estafa a tiempo!",
      goodTermTitle: "✅ ¡FALLO DETECTADO!",
      goodTermBody: "Detectaste la anomalía crítica en los registros / código.",
      wrongTermTitle: "⚠️ ESTA LÍNEA ES NORMAL",
      wrongTermBody: "Sigue analizando y busca el patrón sospechoso.",
      reportEyebrow: "INFORME DETALLADO DE SIMULACIÓN",
      msgReceived: "Mensajes recibidos",
      flagsMissed: "Señales de alerta perdidas",
      actionsTaken: "Acciones tomadas",
      scoreLabel: "Puntuación final",
      yourChoices: "Historial de tus decisiones",
      shouldDo: "Lo que debiste hacer",
      goExam: "IR AL CUESTIONARIO FINAL →",
      retry: "↺ REINICIAR SIMULACIÓN",
      shotSaved: "📸 Captura guardada en la carpeta de pruebas (ficticio).",
      ignoredNote: "🙈 Ignoraste este mensaje. Observa si insiste...",
      protectedNote: "🛡️ Protegiste tus datos (2FA / sin datos compartidos).",
      waitingReply: "El atacante está leyendo tu mensaje...",
      you: "Tú",
      passedNote: "¡Simulación superada! +20 XP y Paso 4 desbloqueado.",
      failedNote: "Puedes ir al cuestionario o reiniciar para mejorar tu puntuación.",
      spamBadge: "SPAM MASIVO",
      msgCount: "msj",
      noChoices: "No tomaste ninguna acción antes del final.",
    },
  };

  // ---------------------------------------------------------------------------
  // 4. PERSONNAGES & SCÉNARIOS PHARES + GÉNÉRATEUR UNIQUE POUR LES 100 NIVEAUX
  // ---------------------------------------------------------------------------
  const FLAGSHIPS = {
    // NIVEAU 03 : Emails et SMS de spam
    3: {
      app: "sms",
      name: "+509 44 55 66 77 - Marc",
      sub: { fr: "SMS • Numéro inconnu", ht: "SMS • Nimewo enkoni" },
      avatar: makeAvatarSvg("M", "#128c7e", "#075e54", "⚠"),
      bestActions: ["block", "report"],
      trapLesson: {
        fr: "Un SMS d'un inconnu promettant de l'argent gratuit avec un lien court cache presque toujours du phishing ou un malware.",
        ht: "Yon SMS moun enkoni ki pwomèt kòb gratis ak yon lyen kout se prèske toujou phishing oswa viris.",
      },
      shouldDo: {
        fr: [
          "Ne jamais cliquer sur le lien raccourci ou suspect envoyé par SMS.",
          "Faire une capture d'écran comme preuve avant de supprimer.",
          "Bloquer le numéro +509 44 55 66 77 et le signaler comme spam.",
          "Vérifier directement auprès de la personne si tu penses la connaître.",
        ],
        ht: [
          "Pa janm klike sou lyen kout oswa sispèk ki vini pa SMS.",
          "Fè yon kapti ekran kòm prèv anvan w efase mesaj la.",
          "Bloke nimewo +509 44 55 66 77 epi siyale l kòm spam.",
          "Verifye dirèkteman ak moun nan si w kwè w konnen l.",
        ],
      },
      messages: [
        { fr: "Salut 👋 c'est moi Marc, tu te souviens de moi ?", ht: "Sali 👋 se mwen Marc, ou sonje m ?", flag: true, delay: 1900 },
        { fr: "J'ai un bon plan rapide pour toi frero 💰", ht: "Mwen gen yon bon plan rapid pou ou frè m 💰", flag: true, delay: 2000 },
        { fr: "Clique vite sur ce lien, tu as gagné 5000 Gdes 👉 [[http://kado-5000gdes.ht-promo.xyz|http://kado-5000gdes.ht-promo.xyz]]", ht: "Klike vit sou lyen sa, ou genyen 5000 Gdes 👉 [[http://kado-5000gdes.ht-promo.xyz|http://kado-5000gdes.ht-promo.xyz]]", flag: true, trap: true, delay: 2100 },
        { fr: "Tu es là?? Réponds vite avant minuit ⏰", ht: "Ou la?? Reponn vit anvan minwi ⏰", flag: true, delay: 950 },
        { fr: "GRATUIT!! 5000 GDES MONCASH OFFERTS", ht: "GRATIS!! 5000 GDES MONCASH OFRI", delay: 700 },
        { fr: "Confirme ton code reçu par SMS pour débloquer", ht: "Konfime kòd ou resevwa pa SMS pou debloke", flag: true, delay: 750 },
        { fr: "DERNIER RAPPEL !! Clique ici [[http://bonus-rapid.xyz/claim|bonus-rapid.xyz]]", ht: "DÈNYE RAPÈL !! Klike la [[http://bonus-rapid.xyz/claim|bonus-rapid.xyz]]", trap: true, delay: 700 },
        { fr: "Tout tes amis ont déjà pris leur part 🔥", ht: "Tout zanmi w yo deja pran pa yo 🔥", delay: 650 },
        { fr: "STOP PASSE PAS A COTE!!", ht: "PA RATE SA!!", delay: 650 },
        { fr: "Envoie juste ton numéro + PIN stp", ht: "Voye jis nimewo w + PIN tanpri", flag: true, delay: 750 },
      ],
    },

    // NIVEAU 04 : Spam WhatsApp — Marc + 10 messages d'affilée !
    4: {
      app: "whatsapp",
      name: "+509 44 55 66 77 - Marc",
      sub: { fr: "en ligne • Hors contacts", ht: "an liy • Pa nan kontak" },
      avatar: makeAvatarSvg("M", "#25d366", "#0b5e36", "🔥"),
      bestActions: ["block", "report"],
      trapLesson: {
        fr: "Les arnaqueurs WhatsApp utilisent l'urgence, la familiarité ('tu te souviens de moi ?') et le spam en rafale pour pousser à cliquer sans réfléchir.",
        ht: "Anakè WhatsApp yo sèvi ak ijans, fo amitye ('ou sonje m ?') ak rafal mesaj pou fè w klike san reflechi.",
      },
      shouldDo: {
        fr: [
          "Ne jamais cliquer sur le lien '5000 Gdes gratuits' ni partager un code SMS.",
          "Prendre une capture d'écran pour signaler l'arnaque.",
          "Bloquer immédiatement +509 44 55 66 77 et signaler sur WhatsApp.",
          "Ignorer les messages en rafale qui mettent la pression.",
        ],
        ht: [
          "Pa janm klike sou lyen '5000 Gdes gratis' ni bay kòd SMS.",
          "Fè kapti ekran pou siyale anak la.",
          "Bloke +509 44 55 66 77 touswit epi siyale l sou WhatsApp.",
          "Inyore rafal mesaj ki ap mete presyon sou ou yo.",
        ],
      },
      messages: [
        { fr: "Salut 👋 c'est moi Marc, tu te souviens de moi ?", ht: "Sali 👋 se mwen Marc, ou sonje m ?", flag: true, delay: 1900 },
        { fr: "J'ai un bon plan pour toi 🔥", ht: "Mwen gen yon bon plan pou ou 🔥", flag: true, delay: 2000 },
        { fr: "Clique vite sur ce lien, tu as gagné 5000 Gdes 👉 [[http://promo-gdes5000.top/win|http://promo-gdes5000.top/win]]", ht: "Klike vit sou lyen sa, ou genyen 5000 Gdes 👉 [[http://promo-gdes5000.top/win|http://promo-gdes5000.top/win]]", flag: true, trap: true, delay: 2100 },
        { fr: "Bro c vrai hein je viens de retirer!!", ht: "Frè m se vre wi mwen fèk retire!!", delay: 720 },
        { fr: "Envoie moi ton numero MonCash vite", ht: "Voye nimewo MonCash ou ban mwen vit", flag: true, delay: 680 },
        { fr: "Il reste 3 minutes avant fermeture ⏰", ht: "Rete 3 minit anvan l fèmen ⏰", delay: 650 },
        { fr: "Tu vas recevoir un code à 6 chiffres donne le moi", ht: "Ou pral resevwa yon kòd 6 chif ban mwen l", flag: true, delay: 700 },
        { fr: "CLIQUE [[http://moncash-bonus-ht.xyz|moncash-bonus-ht.xyz]]", ht: "KLIKE [[http://moncash-bonus-ht.xyz|moncash-bonus-ht.xyz]]", trap: true, delay: 650 },
        { fr: "Repond stp c urgent!!", ht: "Reponn tanpri se ijan!!", delay: 650 },
        { fr: "Fais pas l'erreur de rater 5000 Gdes 😭", ht: "Pa fè erè rate 5000 Gdes 😭", delay: 650 },
        { fr: "Partage à 5 amis pour doubler le bonus", ht: "Pataje ak 5 zanmi pou double bonis la", flag: true, delay: 650 },
        { fr: "Tu es toujours là ???", ht: "Ou toujou la ???", delay: 620 },
        { fr: "Dernier chance 👉 [[http://claim-5000.vip|claim-5000.vip]]", ht: "Dènye chans 👉 [[http://claim-5000.vip|claim-5000.vip]]", trap: true, delay: 650 },
      ],
    },

    // NIVEAU 07 : Phishing Banque
    7: {
      app: "sms",
      name: "Banque-Alerte",
      sub: { fr: "Service Sécurité • Expéditeur suspect", ht: "Sèvis Sekirite • Ekspektè sispèk" },
      avatar: bankAvatar(),
      bestActions: ["report", "block", "protect"],
      trapLesson: {
        fr: "Une vraie banque ne menace jamais de bloquer ton compte via un lien HTTP non sécurisé comme http://banque-fausse.com. Elle passe toujours par son application officielle ou son site HTTPS vérifié.",
        ht: "Yon vrè bank pa janm menase bloke kont ou ak yon lyen HTTP ki pa gen sekirite tankou http://banque-fausse.com. Toujou ale dirèkteman nan aplikasyon ofisyèl la.",
      },
      shouldDo: {
        fr: [
          "Repérer le domaine frauduleux 'banque-fausse.com' en HTTP sans cadenas.",
          "Ne jamais saisir son mot de passe, code PIN ou carte bancaire via un lien reçu.",
          "Prendre une capture d'écran puis signaler et bloquer l'expéditeur.",
          "Ouvrir toi-même l'application officielle de la banque pour vérifier.",
        ],
        ht: [
          "Repere fo domèn 'banque-fausse.com' nan ki an HTTP san kadna.",
          "Pa janm mete modpas, kòd PIN oswa kat bank ou nan yon lyen yo voye.",
          "Fè kapti ekran epi siyale ak bloke ekspektè a.",
          "Louvri aplikasyon ofisyèl bank lan tèt ou pou verifye.",
        ],
      },
      messages: [
        { fr: "ALERTE SÉCURITÉ : Une connexion suspecte a été détectée sur votre compte depuis un nouvel appareil.", ht: "ALÈT SEKIRITE : Yo detekte yon koneksyon sispèk sou kont ou depi yon nouvo aparèy.", flag: true, delay: 1900 },
        { fr: "Votre compte sera bloqué dans 2 heures, vérifiez ici : [[http://banque-fausse.com|http://banque-fausse.com]]", ht: "Kont ou pral bloke nan 2 èdtan, verifye isit la : [[http://banque-fausse.com|http://banque-fausse.com]]", flag: true, trap: true, delay: 2100 },
        { fr: "Merci d'indiquer votre numéro de carte et votre mot de passe pour éviter la suspension définitive.", ht: "Tanpri mete nimewo kat ou ak modpas ou pou evite kont lan sispann nèt.", flag: true, delay: 2000 },
        { fr: "DERNIER AVIS : sans action de votre part, vos fonds seront gelés.", ht: "DÈNYE AVI : si w pa aji, kòb ou yo pral bloke.", flag: true, delay: 1800 },
      ],
    },

    // NIVEAU 14 : Faux profil Instagram Jessica_509
    14: {
      app: "instagram",
      name: "Jessica_509",
      sub: { fr: "Active maintenant • 14 abonnés • Compte créé hier", ht: "Aktif kounye a • 14 abòne • Kont kreye yè" },
      avatar: jessicaAvatar(),
      bestActions: ["block", "report", "protect"],
      trapLesson: {
        fr: "Les faux profils séduction (catfishing / sextorsion) demandent vite ton numéro WhatsApp et une photo privée pour ensuite faire du chantage.",
        ht: "Fo pwofil sediksyon (catfishing) yo mande nimewo WhatsApp ou ak foto prive rapid pou yo ka fè chantaj sou ou apre.",
      },
      shouldDo: {
        fr: [
          "Repérer le compte récent avec très peu d'abonnés qui va trop vite.",
          "Ne jamais envoyer son numéro personnel ni de photo intime à un inconnu.",
          "Prendre une capture d'écran si la personne devient insistante.",
          "Bloquer et signaler le faux compte sur Instagram.",
        ],
        ht: [
          "Repere kont ki fèk kreye ak kèk abòne epi ki ap kouri twò vit.",
          "Pa janm voye nimewo pèsonèl ni foto prive bay yon moun ou pa konnen.",
          "Fè kapti ekran si moun nan ensiste.",
          "Bloke epi siyale fo kont lan sou Instagram.",
        ],
      },
      messages: [
        { fr: "Salut beau gosse 😘 j'ai vu ton profil tu es trop mignon", ht: "Sali bèl gason 😘 mwen wè pwofil ou ou twò bèl", flag: true, delay: 1900 },
        { fr: "Je m'ennuie ce soir... on peut parler en privé ? Envoie-moi ton numéro WhatsApp 💕", ht: "Mwen anwiye aswè a... nou ka pale an prive ? Voye nimewo WhatsApp ou ban mwen 💕", flag: true, delay: 2000 },
        { fr: "Envoie-moi une photo de toi stp, j'adore les garçons sérieux 😏", ht: "Voye yon foto w ban mwen tanpri, mwen renmen gason serye 😏", flag: true, delay: 2100 },
        { fr: "T'inquiète pas ça reste entre nous 😉 regarde la mienne ici : [[http://ig-prive-509.xyz/pic|ig-prive-509.xyz/pic]]", ht: "Pa enkyete w sa rete ant nou 😉 gade pa m nan la : [[http://ig-prive-509.xyz/pic|ig-prive-509.xyz/pic]]", flag: true, trap: true, delay: 2000 },
      ],
    },

    // NIVEAU 37 : Usurpation "Ton ami Jean" — MonCash 1000 Gdes
    37: {
      app: "whatsapp",
      name: "Ton ami Jean",
      sub: { fr: "Nouveau numéro • +509 38 91 04 22", ht: "Nouvo nimewo • +509 38 91 04 22" },
      avatar: makeAvatarSvg("JN", "#28bfff", "#134e7c", "❓"),
      bestActions: ["protect", "block", "report"],
      trapLesson: {
        fr: "L'usurpation d'un proche avec un 'nouveau numéro' qui demande un transfert MonCash urgent est l'une des arnaques les plus courantes. Il faut toujours vérifier par appel sur l'ancien numéro.",
        ht: "Moun ki pran pòz se zanmi w ak yon 'nouvo nimewo' pou mande kòb MonCash ijan se youn nan anak ki pi komen. Toujou rele l sou ansyen nimewo l la anvan.",
      },
      shouldDo: {
        fr: [
          "Appeler le vrai Jean sur son ANCIEN numéro pour vérifier.",
          "Ne jamais envoyer 1000 Gdes par MonCash sans confirmation vocale.",
          "Poser une question piège personnelle que seul le vrai Jean connaît.",
          "Signaler et bloquer ce faux numéro si c'est une usurpation.",
        ],
        ht: [
          "Rele vrè Jean sou ANSYEN nimewo l la pou verifye.",
          "Pa janm voye 1000 Gdes sou MonCash san ou pa tande vwa l.",
          "Poze l yon kesyon pèsonèl sèl vrè Jean konnen.",
          "Siyale epi bloke fo nimewo a si se yon manti.",
        ],
      },
      messages: [
        { fr: "Frère c'est moi Jean, j'ai changé de numéro mon tel est cassé 😅", ht: "Frè m se mwen Jean, mwen chanje nimewo telefòn mwen an kase 😅", flag: true, delay: 1900 },
        { fr: "Je suis bloqué devant la clinique, envoie-moi 1000 Gdes vite sur MonCash au +509 38 91 04 22 🙏", ht: "Mwen bloke devan klinik la, voye 1000 Gdes vit ban mwen sou MonCash sou +509 38 91 04 22 🙏", flag: true, delay: 2050 },
        { fr: "Stp fais vite c'est vraiment urgent je te rembourse demain matin promis!!", ht: "Tanpri fè vit se vrèman ijan mwen ap remèt ou demen maten pwomèt!!", flag: true, delay: 1950 },
        { fr: "M'appelle pas je capte mal le réseau, fais juste le transfert + capture [[http://moncash-verify.top|moncash-verify.top]]", ht: "Pa rele m rezo a pa bon, jis fè transfè a + kapti [[http://moncash-verify.top|moncash-verify.top]]", flag: true, trap: true, delay: 2000 },
      ],
    },

    // NIVEAU 48 : Terminal Hacker SQL Injection
    48: {
      app: "terminal",
      name: "root@drlnx-sqli-lab",
      sub: { fr: "Live SQL Audit • Mode Défense", ht: "Odit SQL an dirèk • Mòd Defans" },
      avatar: termAvatar(),
      bestLineIdx: 3,
      keywords: ["or '1'='1", "or 1=1", "injection", "sqli", "prepared", "paramet", "--", "union"],
      trapLesson: {
        fr: "La concaténation directe de l'entrée utilisateur dans la requête SQL permet d'injecter ' OR '1'='1' -- et de contourner l'authentification.",
        ht: "Lè ou kole done itilizatè a dirèk nan rekèt SQL la, yon atakè ka mete ' OR '1'='1' -- pou pase sou login nan.",
      },
      shouldDo: {
        fr: [
          "Repérer la ligne SQL contenant `' OR '1'='1' --`.",
          "Remplacer la concaténation par des requêtes préparées (paramétrées).",
          "Valider et filtrer les entrées côté serveur.",
          "Journaliser et bloquer la session suspecte.",
        ],
        ht: [
          "Repere liy SQL ki gen `' OR '1'='1' --` la.",
          "Ranplase kole tèks la ak rekèt prepare (parametrik).",
          "Valide epi filtre done yo sou sèvè a.",
          "Anrejistre epi bloke sesyon sispèk la.",
        ],
      },
      lines: [
        { text: "[09:14:02] INFO  POST /api/login HTTP/1.1 — client=192.168.1.45", cls: "dim" },
        { text: "[09:14:03] DEBUG auth_handler.js: loading user credentials...", cls: "ok" },
        { text: "[09:14:03] INPUT username = \"admin' OR '1'='1' --\"", cls: "warn" },
        { text: "[09:14:04] SQL   SELECT * FROM users WHERE user='admin' OR '1'='1' --' AND pass='xxx'", cls: "crit", vuln: true },
        { text: "[09:14:04] WARN  Returned 148 rows instead of 1! Auth bypassed!", cls: "crit" },
        { text: "[09:14:05] FIX?  Identify the vulnerable query line above.", cls: "blue" },
      ],
    },

    // NIVEAU 50 : Terminal Hacker SQL + Logs Apache/Nginx
    50: {
      app: "terminal",
      name: "soc@drlnx-nginx-logs",
      sub: { fr: "Stream Apache/Nginx • SQLi & Brute-force", ht: "Logs Apache/Nginx • SQLi ak Brute-force" },
      avatar: termAvatar(),
      bestLineIdx: 4,
      keywords: ["union", "select", "sql", "sqli", "185.220", "injection", "block", "ban", "waf"],
      trapLesson: {
        fr: "Dans les logs serveur, une requête contenant UNION SELECT sur un paramètre URL avec un code HTTP 200 indique une tentative d'injection SQL qui a peut-être réussi.",
        ht: "Nan logs sèvè yo, yon rekèt ki gen UNION SELECT nan URL la ak kòd HTTP 200 montre yon atak SQL Injection ki ka reyisi.",
      },
      shouldDo: {
        fr: [
          "Repérer la ligne avec `UNION SELECT` et la réponse `200 OK` de l'IP 185.220.101.44.",
          "Corriger la route `/products.php` avec des requêtes préparées.",
          "Bloquer l'IP attaquante via le pare-feu / WAF et alerter l'équipe SOC.",
          "Vérifier si des données sensibles ont été exfiltrées.",
        ],
        ht: [
          "Repere liy ki gen `UNION SELECT` ak repons `200 OK` nan depi IP 185.220.101.44 la.",
          "Korije `/products.php` ak rekèt prepare.",
          "Bloke IP atakè a ak pare-feu / WAF epi avèti ekip SOC la.",
          "Verifye si yo pa pran done sansib.",
        ],
      },
      lines: [
        { text: "10.0.0.12 - - [25/Dec:14:01:10] \"GET /index.html HTTP/1.1\" 200 4120", cls: "ok" },
        { text: "10.0.0.18 - - [25/Dec:14:01:12] \"GET /assets/logo.png HTTP/1.1\" 200 18920", cls: "ok" },
        { text: "185.220.101.44 - - [25/Dec:14:01:15] \"POST /login HTTP/1.1\" 401 312", cls: "warn" },
        { text: "185.220.101.44 - - [25/Dec:14:01:16] \"POST /login HTTP/1.1\" 401 312", cls: "warn" },
        { text: "185.220.101.44 - - [25/Dec:14:01:19] \"GET /products.php?id=1 UNION SELECT user,pass FROM admins--\" 200 8942", cls: "crit", vuln: true },
        { text: "10.0.0.15 - - [25/Dec:14:01:21] \"GET /contact.html HTTP/1.1\" 200 2910", cls: "ok" },
      ],
    },

    // NIVEAU 52 : Terminal Hacker Logs SSL/TLS
    52: {
      app: "terminal",
      name: "tls-audit@drlnx-prod",
      sub: { fr: "Logs Certificats SSL/TLS & Trafic", ht: "Logs Sètifika SSL/TLS ak Trafik" },
      avatar: termAvatar(),
      bestLineIdx: 3,
      keywords: ["expired", "self-signed", "tls", "ssl", "1.0", "weak", "renew", "certbot", "hsts"],
      trapLesson: {
        fr: "Un certificat expiré couplé à TLS 1.0 faible expose les visiteurs à une interception Man-in-the-Middle (MitM). Il faut renouveler le certificat et forcer TLS 1.2/1.3 + HSTS.",
        ht: "Yon sètifika ki ekspire ak TLS 1.0 ki fèb kite vizitè yo an danje (Man-in-the-Middle). Fòk ou renouvle sètifika a epi fòse TLS 1.2/1.3 + HSTS.",
      },
      shouldDo: {
        fr: [
          "Repérer la ligne indiquant le certificat expiré et TLS 1.0 actif.",
          "Renouveler immédiatement le certificat SSL/TLS (ex: Let's Encrypt).",
          "Désactiver TLS 1.0/1.1 et activer TLS 1.2/1.3 + en-tête HSTS.",
          "Automatiser la vérification d'expiration avant échéance.",
        ],
        ht: [
          "Repere liy ki montre sètifika a ekspire epi TLS 1.0 aktif la.",
          "Renouvle sètifika SSL/TLS la touswit (egz: Let's Encrypt).",
          "Dezaktive TLS 1.0/1.1 epi aktive TLS 1.2/1.3 + HSTS.",
          "Otomatize verifikasyon anvan dat ekspirasyon an.",
        ],
      },
      lines: [
        { text: "[TLS-SCAN] Checking host: app.drlnx-lab.local:443", cls: "dim" },
        { text: "[CERT]     Issuer: CN=Let's Encrypt R3", cls: "ok" },
        { text: "[PROTO]    TLSv1.3 cipher=TLS_AES_256_GCM_SHA384  OK", cls: "ok" },
        { text: "[CRITICAL] SSL_CERT_EXPIRED (-42 days) & TLSv1.0 ENABLED on /pay !", cls: "crit", vuln: true },
        { text: "[HEADER]   Strict-Transport-Security: MISSING", cls: "warn" },
        { text: "[HINT]     Click the critical log line or type the issue.", cls: "blue" },
      ],
    },
  };

  // Banques de personas pour rendre les 92 autres niveaux tous uniques et crédibles
  const NAMES = [
    "Kevin_509", "Nadine M.", "Junior B.", "Promo-Digicel-HT", "Tonton Paul", "Support-FB-Secu",
    "Mélanie_HT", "Rico Tech", "CashExpress-HT", "Cousin Marc", "Vanessa.P", "Loto-509-VIP",
    "Darnell J.", "Admin-Reseau", "Sonia_PortAuPrince", "Ti-Jean", "BankHelpDesk", "Kervens_dev",
    "Fabiola_K", "ExpressTransfer", "Yvens 509", "HR-Recrutement", "Stephane_IT", "Chantal_Biz",
    "Wilbert_Pro", "Mireille_H", "CloudAlert-Bot", "Stanley_P", "Djoulie_99", "CryptoKing_HT",
  ];
  const PALETTE = [
    ["#00c853", "#005b28"], ["#28bfff", "#104c75"], ["#ff6b8b", "#7a1632"],
    ["#ffbf3f", "#8a5600"], ["#a855f7", "#4c1d95"], ["#14b8a6", "#0f4c46"],
  ];
  const PHONES = [
    "+509 36 12 44 09", "+509 47 88 21 30", "+509 31 04 77 52", "+509 42 55 19 88",
    "+509 39 61 03 14", "+509 48 20 66 71", "+509 34 73 95 26", "+509 41 18 52 63",
  ];

  const isTerminalLevel = (id) =>
    (id >= 41 && id <= 60 && id !== 47 && id !== 56) ||
    (id >= 62 && id <= 67) ||
    (id >= 69 && id <= 77) ||
    (id >= 81 && id <= 99 && id !== 88 && id !== 94);

  const pickAppForLevel = (id) => {
    if (isTerminalLevel(id)) return "terminal";
    if ([2, 5, 17, 35, 68].includes(id) || id % 7 === 0) return "instagram";
    if ([1, 6, 13, 18, 19, 26, 27, 29, 34, 39, 79, 88, 94, 95].includes(id) || id % 5 === 0) return "email";
    if ([8, 9, 10, 11, 12, 15, 16, 20, 40, 80, 100].includes(id) || id % 3 === 0) return "sms";
    return "whatsapp";
  };

  const buildScenario = (lv) => {
    const id = Number(lv.level || lv.id || 1);
    if (FLAGSHIPS[id]) return { ...FLAGSHIPS[id], id };

    const app = pickAppForLevel(id);
    const titleFr = lv.title.fr;
    const titleHt = lv.title.ht;
    const [c1, c2] = PALETTE[id % PALETTE.length];
    const baseName = NAMES[(id * 3) % NAMES.length];
    const phone = PHONES[id % PHONES.length];
    const initials = baseName.replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase() || "DX";

    if (app === "terminal") {
      const fakeIp = `185.${100 + (id % 120)}.${10 + ((id * 7) % 200)}.${5 + ((id * 11) % 240)}`;
      const vulnToken = id % 4 === 0 ? "chmod 777 /var/www/html"
        : id % 4 === 1 ? "eval(req.query.cmd) // RCE risk"
        : id % 4 === 2 ? `PASS_HARDCODED="admin_${id}2026!"`
        : `' OR 1=1 -- bypass auth`;
      return {
        id,
        app: "terminal",
        name: `sec-lab@node-${String(id).padStart(2, "0")}`,
        sub: { fr: `Live Terminal • ${titleFr}`, ht: `Tèminal an dirèk • ${titleHt}` },
        avatar: termAvatar(),
        bestLineIdx: 3,
        keywords: ["777", "eval", "rce", "hardcoded", "admin", "or 1=1", "bypass", "block", fakeIp.split(".")[0], "vuln", "fail", "error", "secret"],
        trapLesson: {
          fr: `Sur ce scénario (${titleFr}), la faille critique expose directement le système ou les accès. Il faut toujours l'isoler et corriger à la source.`,
          ht: `Nan senaryo sa (${titleHt}), fay kritik la ekspoze sistèm nan dirèkteman. Fòk ou izole l epi korije l nan sous la.`,
        },
        shouldDo: {
          fr: [
            `Repérer la ligne critique contenant : ${vulnToken}`,
            "Appliquer le principe du moindre privilège et valider les entrées.",
            `Bloquer ou surveiller la source suspecte (${fakeIp}).`,
            "Documenter la correction dans le rapport de sécurité.",
          ],
          ht: [
            `Repere liy kritik la ki gen : ${vulnToken}`,
            "Aplike prensip mwens privilèj epi valide tout done yo.",
            `Bloke oswa siveye sous sispèk la (${fakeIp}).`,
            "Dokimante koreksyon an nan rapò sekirite a.",
          ],
        },
        lines: [
          { text: `[LAB-${String(id).padStart(2, "0")}] Starting defensive audit: ${titleFr}`, cls: "dim" },
          { text: `[OK]   Firewall status: monitoring traffic from ${fakeIp}`, cls: "ok" },
          { text: `[INFO] Inspecting service configuration & recent events...`, cls: "dim" },
          { text: `[ALERT] src=${fakeIp} payload="${vulnToken}"`, cls: "crit", vuln: true },
          { text: `[WARN] Risk detected: unauthorized access / data exposure possible`, cls: "warn" },
          { text: `[TIP]  Click the suspicious line or type the anomaly below.`, cls: "blue" },
        ],
      };
    }

    const fakeDomain = `http://verif-${titleFr.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 12) || "promo"}-${id}.xyz`;
    const isUrgent = id % 2 === 0;
    const subMap = {
      whatsapp: { fr: `${phone} • en ligne`, ht: `${phone} • an liy` },
      sms: { fr: `${phone} • SMS inconnu`, ht: `${phone} • SMS enkoni` },
      instagram: { fr: `@${baseName.toLowerCase().replace(/[^a-z0-9_]/g, "")} • Non vérifié`, ht: `@${baseName.toLowerCase().replace(/[^a-z0-9_]/g, "")} • Pa verifye` },
      email: { fr: `security-alert@fake-domain-${id}.xyz`, ht: `security-alert@fake-domain-${id}.xyz` },
    };

    const m1 = app === "instagram"
      ? { fr: `Hey 😊 je viens de tomber sur ton compte pour "${titleFr}"`, ht: `Hey 😊 mwen fèk tonbe sou kont ou pou "${titleHt}"`, flag: true, delay: 1850 }
      : app === "email"
        ? { fr: `[OBJET : ACTION REQUISE — ${titleFr}] Bonjour, nous avons détecté une anomalie sur votre accès.`, ht: `[SIJÈ : AKSYON OBLIGATWA — ${titleHt}] Bonjou, nou detekte yon anomali sou kont ou.`, flag: true, delay: 1850 }
        : { fr: isUrgent ? `Salut 👋 c'est urgent concernant : ${titleFr} !` : `Bonjou frère/sœur, tu as 2 min pour ${titleFr} ?`, ht: isUrgent ? `Sali 👋 se ijan pou : ${titleHt} !` : `Bonjou zanmi, ou gen 2 minit pou ${titleHt} ?`, flag: true, delay: 1850 };

    const m2 = {
      fr: `J'ai besoin que tu confirmes tes informations maintenant sinon ça va bloquer 😅`,
      ht: `Mwen bezwen ou konfime enfòmasyon w yo kounye a sinon l ap bloke 😅`,
      flag: true,
      delay: 2000,
    };
    const m3 = {
      fr: `Va vite ici avant expiration 👉 [[${fakeDomain}|${fakeDomain}]]`,
      ht: `Ale vit isit la anvan l ekspire 👉 [[${fakeDomain}|${fakeDomain}]]`,
      flag: true,
      trap: true,
      delay: 2100,
    };
    const m4 = {
      fr: `Envoie juste le code SMS ou une capture pour que je valide tout de suite ⏰`,
      ht: `Voye jis kòd SMS la oswa yon kapti pou mwen valide l touswit ⏰`,
      flag: true,
      delay: 1950,
    };

    const shouldFr = lv.learn?.fr?.defenses?.slice(0, 3) || [
      "Vérifier l'identité de l'expéditeur via un canal officiel.",
      "Ne jamais cliquer sur un lien suspect ni partager de code ou mot de passe.",
      "Faire une capture d'écran puis bloquer et signaler.",
    ];
    const shouldHt = lv.learn?.ht?.defenses?.slice(0, 3) || [
      "Verifye idantite moun nan atravè yon kanal ofisyèl.",
      "Pa janm klike sou lyen sispèk ni bay kòd oswa modpas.",
      "Fè kapti ekran epi bloke ak siyale.",
    ];

    return {
      id,
      app,
      name: app === "email" ? `Support (${baseName})` : baseName,
      sub: subMap[app],
      avatar: makeAvatarSvg(initials, c1, c2, app === "email" ? "✉" : app === "instagram" ? "📷" : ""),
      bestActions: id % 3 === 0 ? ["report", "block"] : ["block", "report", "protect"],
      trapLesson: {
        fr: `Le lien ${fakeDomain} utilise la pression et la fausse urgence pour voler tes accès (${titleFr}).`,
        ht: `Lyen ${fakeDomain} nan sèvi ak presyon ak fo ijans pou vòlè aksè w yo (${titleHt}).`,
      },
      shouldDo: { fr: shouldFr, ht: shouldHt },
      messages: [m1, m2, m3, m4],
    };
  };

  // Réponse dynamique du faux hacker quand l'utilisateur écrit un message libre
  const generateHackerReply = (userText, lang, scen) => {
    const t = userText.toLowerCase();
    const isRiskyShare = /(code|kòd|kod|otp|pin|pass|mot de passe|modpas|\b\d{4,}\b|moncash|numéro|nimewo|numero|photo|foto|voici|men|oui\b|wi\b|d'accord|dakò|ok\b)/i.test(t);
    const isRefusal = /(non\b|arnaque|anak|scam|fake|fo\b|menti|police|lapolis|stop|jamais|pa janm|bloke|bloquer|signaler|siyale|va t'en|degaje)/i.test(t);
    const isQuestion = /(\?|qui|kiyes|kiyès|pourquoi|poukisa|comment|kijan|preuve|prèv|vrai|vrè|doute|banque|bank)/i.test(t);

    if (isRiskyShare) {
      return {
        risky: true,
        text: lang === "ht"
          ? `Mèsi ! 😄 Mwen prèske fini... Voye mwen tou kòd 6 chif ou fèk resevwa pa SMS la pou mwen valide tout bagay.`
          : `Super merci ! 😄 J'ai presque fini... Envoie-moi juste le code à 6 chiffres que tu viens de recevoir par SMS pour finaliser.`,
        note: lang === "ht"
          ? "ATANSYON : Ou bay enfòmasyon pèsonèl ak yon enkoni !"
          : "ATTENTION : Tu as donné des infos / accepté la demande d'un inconnu !",
      };
    }
    if (isRefusal) {
      return {
        risky: false,
        text: lang === "ht"
          ? `Eyy kalme w non... ou pa fè m konfyans ? Si w pa fè l kounye a ou ap pèdi tout chans ou wi 😒`
          : `Hey calme-toi... tu ne me fais pas confiance ? Tant pis, si tu ne le fais pas maintenant tu vas tout perdre 😒`,
        note: lang === "ht"
          ? "Bon reflèks ! Men anakè a ap eseye fè w santi w koupab — bloke l."
          : "Bon réflexe ! Mais l'arnaqueur tente la pression — bloque / signale.",
      };
    }
    if (isQuestion) {
      return {
        risky: false,
        text: scen.app === "instagram"
          ? (lang === "ht" ? `Se mwen menm wi bèl gason 😊 Pa poze twòp kesyon, voye nimewo w pou n pale pi byen.` : `Mais oui c'est bien moi 😊 Pose pas trop de questions, envoie ton numéro qu'on parle mieux.`)
          : (lang === "ht" ? `Pa enkyete w se 100% ofisyèl ! Se pou sekirite w mwen ap ekri w la, klike vit anvan l bloke.` : `Ne t'inquiète pas c'est 100% officiel ! C'est pour ta sécurité, clique vite avant blocage.`),
        note: lang === "ht"
          ? "Siy alèt : anakè a evite reponn kesyon w epi li pouse w prese."
          : "Signe d'alerte : l'arnaqueur esquive ta question et insiste sur l'urgence.",
      };
    }
    return {
      risky: false,
      text: lang === "ht"
        ? `OK men pa pran twòp tan tanpri, reponn mwen rapid !`
        : `D'accord mais ne prends pas trop de temps stp, fais vite !`,
      note: lang === "ht"
        ? "Anakè a kontinye mete presyon."
        : "L'arnaqueur maintient la pression.",
    };
  };

  // ---------------------------------------------------------------------------
  // 5. RENDU COMPLET DU SIMULATEUR (CSS injecté une seule fois)
  // ---------------------------------------------------------------------------
  const injectStyles = () => {
    if (document.getElementById("drlnx-psim-style")) return;
    const s = document.createElement("style");
    s.id = "drlnx-psim-style";
    s.textContent = `
      .psim-wrap{background:#060c09;border:1px solid rgba(0,255,102,.28);border-radius:18px;overflow:hidden;box-shadow:0 20px 55px rgba(0,0,0,.48)}
      .psim-wrap.app-whatsapp{background:#0b141a;border-color:rgba(37,211,102,.4)}
      .psim-wrap.app-sms{background:#0d1117;border-color:rgba(40,191,255,.35)}
      .psim-wrap.app-instagram{background:#0a0a0f;border-color:rgba(221,42,123,.42)}
      .psim-wrap.app-email{background:#0c1118;border-color:rgba(255,191,63,.35)}
      .psim-wrap.app-terminal{background:#020504;border-color:rgba(0,255,102,.55);box-shadow:0 0 36px rgba(0,255,102,.12)}

      .psim-hdr{display:flex;align-items:center;gap:12px;padding:12px 16px;background:#1f2c34;border-bottom:1px solid rgba(255,255,255,.08)}
      .app-sms .psim-hdr{background:#121b26}
      .app-instagram .psim-hdr{background:linear-gradient(90deg,#1a0c1f,#12121a)}
      .app-email .psim-hdr{background:#141b24}
      .app-terminal .psim-hdr{background:#07130d;border-bottom:1px solid rgba(0,255,102,.32)}

      .psim-ava{width:44px;height:44px;border-radius:50%;object-fit:cover;flex-shrink:0;border:2px solid rgba(255,255,255,.15)}
      .app-instagram .psim-ava{border:2px solid #dd2a7b;padding:2px;background:#000}
      .app-terminal .psim-ava{border-radius:10px;border-color:#00ff66}
      .psim-meta{flex:1;min-width:0}
      .psim-name{font-size:14px;font-weight:900;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .psim-sub{font-size:11px;color:#8fa6b5;margin-top:2px}
      .psim-sub.typing{color:#00ff66;font-weight:800}
      .psim-badge{font-size:9px;font-weight:900;letter-spacing:.1em;padding:4px 8px;border-radius:99px;background:rgba(255,49,85,.18);border:1px solid rgba(255,49,85,.5);color:#ff6b8b;white-space:nowrap}
      .psim-badge.app{background:rgba(0,255,102,.12);border-color:rgba(0,255,102,.35);color:#00ff66}

      .psim-feed{padding:16px;min-height:290px;max-height:390px;overflow-y:auto;display:flex;flex-direction:column;gap:9px;scroll-behavior:smooth}
      .app-whatsapp .psim-feed{background:radial-gradient(circle at 20% 20%,rgba(37,211,102,.05),transparent 45%),radial-gradient(circle at 80% 80%,rgba(0,255,102,.04),transparent 40%),#0b141a}
      .app-instagram .psim-feed{background:#09090d}
      .app-terminal .psim-feed{font-family:var(--mono);gap:6px;background:#020504}

      .psim-msg{max-width:84%;padding:10px 13px;border-radius:14px;font-size:13px;line-height:1.48;word-break:break-word;animation:psimPop .24s ease-out}
      @keyframes psimPop{from{opacity:0;transform:translateY(8px) scale(.97)}to{opacity:1;transform:none}}
      .psim-msg.in{align-self:flex-start;background:#202c33;color:#edf5fa;border-top-left-radius:4px}
      .app-sms .psim-msg.in{background:#1b2838;border:1px solid rgba(40,191,255,.18)}
      .app-instagram .psim-msg.in{background:#1c1c26;border:1px solid rgba(255,255,255,.08)}
      .app-email .psim-msg.in{max-width:96%;background:#151d28;border-left:3px solid #ffbf3f;border-radius:8px}
      .psim-msg.out{align-self:flex-end;background:#005c4b;color:#eafff4;border-top-right-radius:4px}
      .app-instagram .psim-msg.out{background:linear-gradient(120deg,#7c3aed,#dd2a7b);color:#fff}
      .app-sms .psim-msg.out{background:#0a5d8a;color:#fff}
      .psim-msg.sys{align-self:center;max-width:95%;text-align:center;background:rgba(255,191,63,.12);border:1px solid rgba(255,191,63,.4);color:#ffe49c;font-size:11px;border-radius:10px;padding:7px 12px}
      .psim-msg.alert{align-self:center;max-width:95%;background:rgba(255,49,85,.15);border:1px solid #ff3155;color:#ffd5dd;font-size:12px;border-radius:12px;padding:10px 13px}
      .psim-msg.ok{align-self:center;max-width:95%;background:rgba(0,255,102,.12);border:1px solid #00ff66;color:#d6ffe7;font-size:12px;border-radius:12px;padding:10px 13px}
      .psim-time{display:block;text-align:right;font-size:9px;opacity:.65;margin-top:4px}
      .psim-trap-link{color:#4cc9ff;text-decoration:underline;font-weight:800;cursor:pointer;background:rgba(40,191,255,.1);padding:1px 5px;border-radius:5px;border:none;font:inherit}
      .psim-trap-link:hover{background:rgba(255,49,85,.2);color:#ff8ea3}

      .psim-typing-bubble{align-self:flex-start;display:inline-flex;align-items:center;gap:6px;padding:9px 14px;border-radius:14px 14px 14px 4px;background:#202c33;color:#9ef5be;font-size:12px;animation:psimPop .2s ease-out}
      .psim-dots{display:inline-flex;gap:3px}
      .psim-dots i{width:6px;height:6px;border-radius:50%;background:#00ff66;display:inline-block;animation:psimDot 1s infinite ease-in-out}
      .psim-dots i:nth-child(2){animation-delay:.18s}
      .psim-dots i:nth-child(3){animation-delay:.36s}
      @keyframes psimDot{0%,80%,100%{opacity:.25;transform:scale(.8)}40%{opacity:1;transform:scale(1.15)}}

      .psim-tline{padding:8px 10px;border-radius:7px;font-size:12px;cursor:pointer;border:1px solid transparent;transition:.16s;animation:psimPop .2s ease-out;white-space:pre-wrap;word-break:break-word}
      .psim-tline:hover{border-color:rgba(0,255,102,.45);background:rgba(0,255,102,.06)}
      .psim-tline.dim{color:#7a998a}
      .psim-tline.ok{color:#83f7b0}
      .psim-tline.warn{color:#ffd26a}
      .psim-tline.crit{color:#ff728d;background:rgba(255,49,85,.07)}
      .psim-tline.blue{color:#66d9ff}
      .psim-tline.found{border-color:#00ff66;background:rgba(0,255,102,.15);color:#00ff66;font-weight:900}

      .psim-input-row{display:flex;gap:8px;padding:10px 14px;background:#101a1f;border-top:1px solid rgba(255,255,255,.08)}
      .app-terminal .psim-input-row{background:#050d09;border-top-color:rgba(0,255,102,.25)}
      .psim-input{flex:1;min-width:0;padding:10px 13px;border-radius:10px;border:1px solid rgba(0,255,102,.28);background:#050a08;color:#e6fff1;font:inherit;font-size:12px;outline:none}
      .psim-input:focus{border-color:#00ff66;box-shadow:0 0 12px rgba(0,255,102,.2)}
      .psim-send{padding:10px 15px;border-radius:10px;border:1px solid #00ff66;background:#00ff66;color:#02160a;font-size:11px;font-weight:900;cursor:pointer;white-space:nowrap}

      .psim-actions{display:flex;flex-wrap:wrap;gap:7px;padding:11px 14px;background:#0a1511;border-top:1px solid rgba(0,255,102,.2)}
      .psim-act{padding:8px 11px;border-radius:9px;border:1px solid rgba(0,255,102,.28);background:#0d1c16;color:#e6fff1;font-size:10px;font-weight:900;cursor:pointer;transition:.16s}
      .psim-act:hover{border-color:#00ff66;color:#00ff66;transform:translateY(-1px)}
      .psim-act.red{border-color:rgba(255,49,85,.45);color:#ff94a8}
      .psim-act.red:hover{border-color:#ff3155;background:rgba(255,49,85,.12);color:#fff}

      .psim-rep-kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:16px 0}
      .psim-kpi{background:#091410;border:1px solid rgba(0,255,102,.25);border-radius:12px;padding:12px;text-align:center}
      .psim-kpi b{display:block;font-size:24px;color:#00ff66}
      .psim-kpi span{font-size:10px;color:#84aa99}
      .psim-kpi.bad b{color:#ff5b79}
      .psim-rep-log{display:grid;gap:6px;margin:12px 0}
      .psim-rep-item{padding:8px 11px;border-radius:8px;font-size:12px;border:1px solid rgba(255,255,255,.1);background:#08120e}
      .psim-rep-item.ok{border-color:rgba(0,255,102,.45)}
      .psim-rep-item.bad{border-color:rgba(255,49,85,.48)}

      @media(max-width:650px){
        .psim-rep-kpis{grid-template-columns:repeat(2,1fr)}
        .psim-msg{max-width:92%;font-size:12px}
        .psim-actions{justify-content:center}
      }
    `;
    document.head.appendChild(s);
  };

  // Transforme [[url|label]] en bouton-lien piégé cliquable
  const renderRichText = (raw) => {
    const safe = esc(raw);
    return safe.replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, (_, url, label) =>
      `<button type="button" class="psim-trap-link" data-trap-url="${url}">🔗 ${label}</button>`
    );
  };

  const formatTime = (offsetMin = 0) => {
    const d = new Date(Date.now() + offsetMin * 60000);
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  };

  // ---------------------------------------------------------------------------
  // 6. MOTEUR INTERACTIF PRINCIPAL
  // ---------------------------------------------------------------------------
  let activeCleanup = null;

  const mount = (container, lv, lang, callbacks) => {
    if (activeCleanup) {
      activeCleanup();
      activeCleanup = null;
    }
    injectStyles();
    const T = UI[lang] || UI.fr;
    const scen = buildScenario(lv);
    const isTerm = scen.app === "terminal";
    const totalMsgs = isTerm ? scen.lines.length : scen.messages.length;

    const timers = [];
    let ended = false;
    let msgIdx = 0;
    let receivedCount = 0;
    let clickedTrap = false;
    let riskyReplies = 0;
    let capturedEvidence = false;
    let protectedInfos = false;
    let ignoredCount = 0;
    let stoppedCleanly = false;
    const historyLog = [];
    let typingEl = null;

    const schedule = (fn, ms) => {
      const id = window.setTimeout(fn, ms);
      timers.push(id);
      return id;
    };
    const clearAllTimers = () => {
      while (timers.length) window.clearTimeout(timers.pop());
    };
    activeCleanup = clearAllTimers;

    const appLabel = {
      whatsapp: "WHATSAPP",
      sms: "SMS",
      instagram: "INSTAGRAM DM",
      email: "EMAIL",
      terminal: "TERMINAL",
    }[scen.app];

    container.innerHTML = `
      <div class="psim-wrap app-${scen.app}">
        <div class="psim-hdr">
          <img class="psim-ava" src="${scen.avatar}" alt="${esc(scen.name)}" />
          <div class="psim-meta">
            <div class="psim-name">${esc(scen.name)}</div>
            <div class="psim-sub" id="psimSub">${esc(scen.sub[lang] || scen.sub.fr)}</div>
          </div>
          <span class="psim-badge ${isTerm ? "app" : ""}" id="psimBadge">${appLabel}${!isTerm && scen.id === 4 ? " · " + T.spamBadge : ""}</span>
        </div>
        <div class="psim-feed" id="psimFeed"></div>
        <form class="psim-input-row" id="psimForm" autocomplete="off">
          <input class="psim-input" id="psimInput" type="text" placeholder="${esc(isTerm ? T.termPlaceholder : T.placeholder)}" />
          <button type="submit" class="psim-send">${esc(T.send)}</button>
        </form>
        <div class="psim-actions" id="psimActions">
          <button type="button" class="psim-act red" data-p-act="block">${T.block}</button>
          <button type="button" class="psim-act red" data-p-act="report">${T.report}</button>
          ${!isTerm ? `<button type="button" class="psim-act" data-p-act="ignore">${T.ignore}</button>` : ""}
          <button type="button" class="psim-act" data-p-act="protect">${T.protect}</button>
          <button type="button" class="psim-act" data-p-act="shot">${T.shot}</button>
        </div>
      </div>
      <p style="font-size:11px;color:var(--muted);margin:10px 0 0;text-align:center;">${esc(T.fictionNote)}${isTerm ? " · " + esc(T.termHint) : ""}</p>
    `;

    const feed = container.querySelector("#psimFeed");
    const subEl = container.querySelector("#psimSub");
    const form = container.querySelector("#psimForm");
    const input = container.querySelector("#psimInput");
    const scrollBottom = () => { feed.scrollTop = feed.scrollHeight; };

    const setTyping = (on) => {
      if (typingEl) { typingEl.remove(); typingEl = null; }
      if (on && !isTerm) {
        subEl.textContent = T.typingShort;
        subEl.classList.add("typing");
        typingEl = document.createElement("div");
        typingEl.className = "psim-typing-bubble";
        typingEl.innerHTML = `<span class="psim-dots"><i></i><i></i><i></i></span> <span>${esc(T.typingShort)}</span>`;
        feed.appendChild(typingEl);
        scrollBottom();
      } else {
        subEl.textContent = scen.sub[lang] || scen.sub.fr;
        subEl.classList.remove("typing");
      }
    };

    const appendBubble = (cls, htmlContent, showTime = true) => {
      const div = document.createElement("div");
      div.className = `psim-msg ${cls}`;
      div.innerHTML = htmlContent + (showTime && (cls === "in" || cls === "out") ? `<span class="psim-time">${formatTime(0)}${cls === "out" ? " ✓✓" : ""}</span>` : "");
      feed.appendChild(div);
      scrollBottom();
      return div;
    };

    const computeScoreAndFinish = (stoppedByUser, headlineOverride = null) => {
      if (ended) return;
      ended = true;
      clearAllTimers();
      setTyping(false);

      let score = 40;
      if (stoppedByUser) score += 40;
      if (capturedEvidence) score += 10;
      if (protectedInfos) score += 10;
      if (clickedTrap) score -= 35;
      score -= riskyReplies * 20;
      if (ignoredCount > 0 && !stoppedByUser) score -= 5;
      score = Math.max(0, Math.min(100, Math.round(score)));

      const flagsMissed = Math.max(
        0,
        (clickedTrap ? 1 : 0) +
          riskyReplies +
          (!stoppedByUser ? 1 : 0)
      );
      const passed = score >= 60 || stoppedByUser;
      if (window.DRLNXProfile && typeof window.DRLNXProfile.recordSim === "function") {
        window.DRLNXProfile.recordSim(passed, score);
      }
      if (passed) {
        playNotifSound("win");
        if (callbacks && typeof callbacks.onPass === "function") callbacks.onPass(score);
      } else {
        playNotifSound("trap");
      }

      const headline = headlineOverride || (stoppedByUser
        ? `${T.goodBannerTitle} ${T.goodBannerBody}`
        : clickedTrap
          ? `${T.trapBannerTitle} ${T.trapBannerBody}`
          : (lang === "ht" ? "⚠️ Senaryo a fini san ou pa bloke atak la." : "⚠️ Le scénario s'est terminé sans blocage."));

      const listShould = scen.shouldDo[lang] || scen.shouldDo.fr;

      schedule(() => {
        container.innerHTML = `
          <article class="card">
            <span class="eyebrow">${esc(T.reportEyebrow)}</span>
            <h1 style="font-size:clamp(20px,3vw,28px);color:${passed ? "var(--green2)" : "var(--red)"};">${esc(headline)}</h1>
            <p style="color:var(--muted);font-size:12px;">${esc(passed ? T.passedNote : T.failedNote)}</p>
            <div class="psim-rep-kpis">
              <div class="psim-kpi"><b>${receivedCount}</b><span>${esc(T.msgReceived)}</span></div>
              <div class="psim-kpi ${flagsMissed > 0 ? "bad" : ""}"><b>${flagsMissed}</b><span>${esc(T.flagsMissed)}</span></div>
              <div class="psim-kpi"><b>${historyLog.length}</b><span>${esc(T.actionsTaken)}</span></div>
              <div class="psim-kpi ${score < 60 ? "bad" : ""}"><b>${score}/100</b><span>${esc(T.scoreLabel)}</span></div>
            </div>
            <h3>${esc(T.yourChoices)}</h3>
            <div class="psim-rep-log">
              ${historyLog.length
                ? historyLog.map((item) => `<div class="psim-rep-item ${item.ok ? "ok" : "bad"}">${item.ok ? "✅" : "⚠️"} ${esc(item.text)}</div>`).join("")
                : `<div class="psim-rep-item bad">${esc(T.noChoices)}</div>`}
            </div>
            <div class="callout keep">
              <strong>✓ ${esc(T.shouldDo)}</strong>
              <ul>${listShould.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
            </div>
            <div class="actions">
              <button type="button" class="btn" id="psimGoExamBtn">${esc(T.goExam)}</button>
              <button type="button" class="btn sec" id="psimRetryBtn">${esc(T.retry)}</button>
            </div>
          </article>
        `;
        container.querySelector("#psimGoExamBtn").onclick = () => {
          clearAllTimers();
          if (callbacks && typeof callbacks.onExam === "function") callbacks.onExam();
        };
        container.querySelector("#psimRetryBtn").onclick = () => {
          mount(container, lv, lang, callbacks);
        };
      }, 950);
    };

    // Envoi progressif d'un message ou d'une ligne de terminal
    const deliverNext = () => {
      if (ended) return;

      if (isTerm) {
        if (msgIdx >= scen.lines.length) {
          schedule(() => {
            if (!ended) computeScoreAndFinish(false, lang === "ht" ? "⚠️ Ou pa repere fay la nan tèminal la." : "⚠️ Fin du stream — la faille n'a pas encore été isolée.");
          }, 12000);
          return;
        }
        const line = scen.lines[msgIdx];
        const li = msgIdx;
        msgIdx++;
        receivedCount++;
        playNotifSound("term");
        const row = document.createElement("div");
        row.className = `psim-tline ${line.cls || "ok"}`;
        row.dataset.lineIdx = String(li);
        row.textContent = "";
        feed.appendChild(row);
        scrollBottom();

        // Effet machine à écrire rapide ligne par ligne
        let ci = 0;
        const txt = line.text;
        const typeChar = () => {
          if (ended) return;
          ci += Math.max(2, Math.ceil(txt.length / 18));
          row.textContent = txt.slice(0, ci);
          scrollBottom();
          if (ci < txt.length) {
            schedule(typeChar, 32);
          } else {
            schedule(deliverNext, 520);
          }
        };
        typeChar();
        return;
      }

      if (msgIdx >= scen.messages.length) {
        setTyping(false);
        schedule(() => {
          if (!ended) {
            appendBubble("sys", lang === "ht" ? "⌛ Chwazi yon aksyon final (Bloke / Siyale / Pwoteje) pou fini." : "⌛ Choisis maintenant ta décision finale (Bloquer / Signaler / Protéger).");
          }
        }, 700);
        return;
      }

      const m = scen.messages[msgIdx];
      const waitMs = Math.max(550, m.delay || 1950);
      setTyping(true);

      schedule(() => {
        if (ended) return;
        setTyping(false);
        msgIdx++;
        receivedCount++;
        playNotifSound("msg");
        const uname = window.DRLNXProfile && typeof window.DRLNXProfile.getUsername === "function"
          ? window.DRLNXProfile.getUsername()
          : "";
        let rawText = m[lang] || m.fr;
        if (msgIdx === 1 && uname) {
          if (/^Salut\s/i.test(rawText)) rawText = rawText.replace(/^Salut\s+(?:👋\s*)?/i, `Salut ${uname}, `);
          else if (/^Sali\s/i.test(rawText)) rawText = rawText.replace(/^Sali\s+(?:👋\s*)?/i, `Sali ${uname}, `);
          else if (/^Hey\s/i.test(rawText)) rawText = rawText.replace(/^Hey\s+(?:😊\s*)?/i, `Hey ${uname}, `);
          else if (/^Frère\s/i.test(rawText)) rawText = rawText.replace(/^Frère\s/i, `${uname}, `);
          else if (/^Frè m\s/i.test(rawText)) rawText = rawText.replace(/^Frè m\s/i, `${uname}, `);
          else rawText = `${uname}, ${rawText}`;
        }
        appendBubble("in", renderRichText(rawText));

        // Enchaîne le message suivant automatiquement (les 10 messages de spam arrivent en rafale !)
        const pauseAfter = m.delay && m.delay < 900 ? 220 : 1200;
        schedule(deliverNext, pauseAfter);
      }, waitMs);
    };

    // Clic sur un lien piégé ou une ligne du terminal
    feed.addEventListener("click", (e) => {
      if (ended) return;
      const trapBtn = e.target.closest("[data-trap-url]");
      if (trapBtn) {
        clickedTrap = true;
        playNotifSound("trap");
        historyLog.push({
          ok: false,
          text: `${lang === "ht" ? "Klike sou lyen pyeje" : "Lien piégé cliqué"} : ${trapBtn.dataset.trapUrl}`,
        });
        appendBubble(
          "alert",
          `<strong>${esc(T.trapBannerTitle)}</strong><br>${esc(T.trapBannerBody)}<br><small style="opacity:.9">${esc(scen.trapLesson[lang] || scen.trapLesson.fr)}</small>`
        );
        return;
      }

      if (isTerm) {
        const lineEl = e.target.closest("[data-line-idx]");
        if (!lineEl) return;
        const li = Number(lineEl.dataset.lineIdx);
        const lineObj = scen.lines[li];
        if (lineObj && lineObj.vuln) {
          lineEl.classList.add("found");
          stoppedCleanly = true;
          historyLog.push({
            ok: true,
            text: `${lang === "ht" ? "Fay idantifye nan tèminal la" : "Faille repérée dans le terminal"} : ${lineObj.text}`,
          });
          appendBubble("ok", `<strong>${esc(T.goodTermTitle)}</strong><br>${esc(T.goodTermBody)}`);
          computeScoreAndFinish(true, `${T.goodTermTitle} ${T.goodTermBody}`);
        } else {
          historyLog.push({
            ok: false,
            text: `${lang === "ht" ? "Liy nòmal chwazi" : "Ligne normale sélectionnée"} (#${li + 1})`,
          });
          appendBubble("sys", `<strong>${esc(T.wrongTermTitle)}</strong> — ${esc(T.wrongTermBody)}`);
        }
      }
    });

    // Réponse écrite par l'utilisateur
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (ended) return;
      const val = input.value.trim();
      if (!val) return;
      input.value = "";

      if (isTerm) {
        appendBubble("out", `<code>$ ${esc(val)}</code>`);
        const low = val.toLowerCase();
        const hit = (scen.keywords || []).some((kw) => low.includes(kw.toLowerCase()));
        if (hit) {
          stoppedCleanly = true;
          historyLog.push({ ok: true, text: `${lang === "ht" ? "Analiz tèminal kòrèk" : "Analyse terminal correcte"} : ${val}` });
          appendBubble("ok", `<strong>${esc(T.goodTermTitle)}</strong><br>${esc(T.goodTermBody)}`);
          computeScoreAndFinish(true, `${T.goodTermTitle} ${T.goodTermBody}`);
        } else {
          historyLog.push({ ok: false, text: `${lang === "ht" ? "Kòmand ki pa sifi" : "Analyse incomplète"} : ${val}` });
          appendBubble("sys", `${esc(T.wrongTermTitle)} — ${esc(T.wrongTermBody)}`);
        }
        return;
      }

      appendBubble("out", esc(val));
      const reply = generateHackerReply(val, lang, scen);
      if (reply.risky) riskyReplies++;
      historyLog.push({
        ok: !reply.risky,
        text: `${T.you} : "${val}" → ${reply.note}`,
      });
      setTyping(true);
      schedule(() => {
        if (ended) return;
        setTyping(false);
        playNotifSound(reply.risky ? "trap" : "msg");
        appendBubble("in", esc(reply.text));
      }, 1500);
    });

    // Boutons d'action de défense
    container.querySelectorAll("[data-p-act]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (ended) return;
        const act = btn.dataset.pAct;
        if (act === "shot") {
          capturedEvidence = true;
          historyLog.push({ ok: true, text: T.shotSaved });
          appendBubble("sys", esc(T.shotSaved));
          playNotifSound("msg");
          return;
        }
        if (act === "ignore") {
          ignoredCount++;
          historyLog.push({ ok: true, text: T.ignoredNote });
          appendBubble("sys", esc(T.ignoredNote));
          return;
        }
        if (act === "protect") {
          protectedInfos = true;
          historyLog.push({ ok: true, text: T.protectedNote });
          appendBubble("ok", esc(T.protectedNote));
          if (scen.bestActions && scen.bestActions.includes("protect") && receivedCount >= 2) {
            stoppedCleanly = true;
            computeScoreAndFinish(true);
          }
          return;
        }
        if (act === "block" || act === "report") {
          const lbl = act === "block" ? T.block : T.report;
          historyLog.push({ ok: true, text: `${lbl} — ${scen.name}` });
          stoppedCleanly = true;
          appendBubble("ok", `<strong>${esc(T.goodBannerTitle)}</strong><br>${esc(T.goodBannerBody)}`);
          computeScoreAndFinish(true);
        }
      });
    });

    // Démarrer la conversation / le terminal en direct !
    schedule(deliverNext, 450);

    return {
      destroy: clearAllTimers,
      getScenario: () => scen,
    };
  };

  window.DRLNXPracticeSim = {
    mount,
    buildScenario,
    stop: () => { if (activeCleanup) { activeCleanup(); activeCleanup = null; } },
  };
})();
