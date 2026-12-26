/* ============================================================================
   DRLNX SECURITY — PRACTICE ARENA : 100 NIVEAUX RÉELS (5 CATÉGORIES × 20)
   100% bilingue FR / HT · 100% éducatif, défensif et fictif · GitHub Pages
   ============================================================================ */
(() => {
  "use strict";

  const CATEGORIES = [
    { id: "beginner", idx: 0, start: 1, end: 20, label: "BEGINNER", icon: "🟢", color: "#00ff66" },
    { id: "intermediate", idx: 1, start: 21, end: 40, label: "INTERMEDIATE", icon: "🔵", color: "#28bfff" },
    { id: "advanced", idx: 2, start: 41, end: 60, label: "ADVANCED", icon: "⚡", color: "#ffbf3f" },
    { id: "expert", idx: 3, start: 61, end: 80, label: "EXPERT", icon: "🛡️", color: "#ff6b8b" },
    { id: "master", idx: 4, start: 81, end: 100, label: "MASTER", icon: "👑", color: "#c084fc" },
  ];

  const GRADES = [
    { min: 0, label: "Cyber Rookie", icon: "🟢" },
    { min: 500, label: "Digital Defender", icon: "🔵" },
    { min: 1500, label: "Security Analyst", icon: "⚡" },
    { min: 3000, label: "Ethical Hacker", icon: "🛡️" },
    { min: 5000, label: "Cyber Master", icon: "👑" },
  ];

  const BADGES = [
    { id: "spam_hunter", level: 4, icon: "🚫", fr: "Spam Hunter", ht: "Spam Hunter" },
    { id: "phishing_killer", level: 7, icon: "🎣", fr: "Phishing Killer", ht: "Phishing Killer" },
    { id: "password_master", level: 8, icon: "🔐", fr: "Password Master", ht: "Password Master" },
    { id: "network_scout", level: 25, icon: "🌐", fr: "Network Scout", ht: "Network Scout" },
    { id: "web_guardian", level: 50, icon: "🧱", fr: "Web Guardian", ht: "Web Guardian" },
    { id: "soc_responder", level: 75, icon: "🛰️", fr: "SOC Responder", ht: "SOC Responder" },
    { id: "cyber_master", level: 100, icon: "👑", fr: "Cyber Master", ht: "Cyber Master" },
  ];

  // 100 titres & scénarios uniques couvrant exactement chaque catégorie demandée
  // Format : [titleFr, titleHt, topicFr, topicHt, simType, alertFr, defenseFr]
  const TOPICS = [
    // BEGINNER (1–20)
    ["Hygiène numérique de base", "Ijyèn nimerik debaz", "protéger ses appareils au quotidien", "pwoteje aparèy ou chak jou", "triage", "mises à jour ignorées et écran déverrouillé", "verrouillage automatique, mises à jour et sauvegardes"],
    ["Repérer un faux compte", "Repere yon fo kont", "identifier un profil usurpé sur les réseaux", "idantifye yon fo pwofil sou rezo yo", "triage", "photo volée, création récente, demandes d'argent", "vérifier l'ancienneté et l'identité hors ligne"],
    ["Emails et SMS de spam", "Imèl ak SMS spam", "reconnaître les messages de masse indésirables", "rekonèt mesaj spam an mas", "triage", "fautes, promesses irréalistes, liens raccourcis", "marquer comme spam et ne jamais répondre"],
    ["Spam & arnaques sur WhatsApp", "Spam ak arnaque sou WhatsApp", "détecter et stopper un inconnu qui te spam sur WhatsApp", "detekte epi bloke yon enkoni k ap spam ou sou WhatsApp", "whatsapp30", "messages répétitifs à la même heure, liens suspects, demandes d'argent ou de code", "ne pas répondre, bloquer, signaler et protéger ses infos personnelles"],
    ["Sécurité de son compte Facebook", "Sekirite kont Facebook", "empêcher le piratage de son compte social", "anpeche pirataj kont Facebook ou", "triage", "alertes de connexion inconnues et faux tags", "activer la 2FA et vérifier les appareils connectés"],
    ["Arnaques en ligne & transferts", "Arnaque sou entènèt", "déjouer les faux vendeurs et faux prêts", "evite fo vandè ak fo prè", "triage", "paiement d'avance demandé via canal non traçable", "refuser tout transfert urgent sans preuve vérifiée"],
    ["Phishing classique par email", "Phishing klasik pa imèl", "identifier les faux emails bancaires", "idantifye fo imèl labank", "email", "urgence artificielle et domaine expéditeur falsifié", "inspecter la vraie URL href et contacter l'organisme directement"],
    ["Créer un mot de passe robuste", "Kreye yon modpas solid", "remplacer 123456 par une phrase secrète 14+", "ranplase 123456 ak yon fraz sekrè 14+", "triage", "mots courts, dates de naissance ou prénoms", "14+ caractères uniques avec lettres, chiffres et symboles"],
    ["Activer la double authentification (2FA)", "Aktive 2FA", "protéger ses comptes même si le mot de passe fuite", "pwoteje kont yo menm si modpas la koule", "triage", "demande inattendue de validation de code", "utiliser une app TOTP plutôt que le SMS"],
    ["Faux concours & faux cadeaux", "Fo konkou ak fo kado", "éviter les pièges de gains gratuits", "evite pyèj kado gratis", "triage", "promesse d'iPhone gratuit contre partage ou frais", "vérifier sur le site officiel de la marque"],
    ["Sécuriser son téléphone Android", "Sekirize telefòn Android", "bloquer les applis douteuses hors Play Store", "bloke aplikasyon danjere deyò Play Store", "triage", "APK inconnu et batterie qui se vide vite", "activer Play Protect et éviter les sources inconnues"],
    ["Permissions d'applications mobiles", "Pèmisyon aplikasyon mobil", "refuser l'accès caméra/micro inutile", "refize aksè kamera/mikwo initil", "triage", "calculatrice qui demande tes contacts et SMS", "appliquer le principe du moindre privilège"],
    ["Que faire en cas de compte compromis ?", "Kisa pou fè si kont ou pirate ?", "reprendre le contrôle rapidement", "reprann kontwòl vit", "triage", "messages envoyés à ton insu ou mot de passe changé", "changer le mot de passe, révoquer les sessions et activer la 2FA"],
    ["Smishing (phishing par SMS)", "Smishing (phishing pa SMS)", "repérer les faux SMS de colis ou banque", "repere fo SMS koli oswa labank", "triage", "numéro étranger et lien bit.ly urgent", "ne jamais cliquer et vérifier via l'app officielle"],
    ["Vishing (arnaque téléphonique)", "Vishing (arnaque pa telefòn)", "reconnaître un faux conseiller au téléphone", "rekonèt yon fo konseye nan telefòn", "triage", "demande de code OTP à voix haute sous pression", "raccrocher et rappeler le numéro officiel"],
    ["Quishing (QR codes piégés)", "Quishing (QR code pyeje)", "vérifier où mène un QR code avant d'ouvrir", "verifye kote yon QR code mennen", "triage", "autocollant collé sur un panneau ou PDF inconnu", "lire l'aperçu du domaine avant toute connexion"],
    ["Confidentialité des photos & GPS", "Konfidansyalite foto ak GPS", "éviter de partager sa position ou ses papiers", "evite pataje pozisyon ak papye pèsonèl", "triage", "billets, cartes ou badges visibles sur photo", "flouter les données sensibles et couper la géolocalisation"],
    ["Sauvegardes 3-2-1 pour débutant", "Sovgad 3-2-1", "ne jamais perdre ses fichiers importants", "pa janm pèdi fichye enpòtan ou", "triage", "un seul exemplaire stocké sans copie hors ligne", "3 copies, 2 supports différents, 1 hors ligne"],
    ["Mises à jour logicielles", "Mizajou lojisyèl", "fermer les failles connues avant exploitation", "fèmen fay yo konnen anvan atak", "triage", "logiciels obsolètes avec popups de faille", "activer les mises à jour automatiques officielles"],
    ["Examen final BEGINNER", "Egzamen final BEGINNER", "valider tous les réflexes essentiels du débutant", "valide tout refleks esansyèl debutan", "triage", "scénario combiné spam + phishing + mot de passe", "appliquer la méthode vérifier → bloquer → signaler"],

    // INTERMEDIATE (21–40)
    ["Comprendre son adresse IP", "Konprann adrès IP", "distinguer IP publique et IP privée", "distenge IP piblik ak IP prive", "network", "exposition involontaire de l'IP publique en live", "ne jamais exposer son routeur ni ouvrir des ports inutiles"],
    ["Bases des réseaux locaux (LAN)", "Baz rezo lokal (LAN)", "comprendre routeur, switch et passerelle", "konprann routeur, switch ak passerelle", "network", "appareils inconnus connectés au réseau maison", "segmenter le réseau invité et changer les mots de passe admin"],
    ["Ports réseau courants (80, 443, 22)", "Pò rezo komen", "savoir quels services correspondent aux ports", "konnen ki sèvis ki sou ki pò", "network", "port sensible comme Telnet (23) laissé ouvert", "fermer les ports inutiles et filtrer via pare-feu"],
    ["Comment fonctionne le DNS", "Kijan DNS fonksyone", "repérer une redirection DNS douteuse", "repere yon redireksyon DNS sispèk", "network", "site officiel qui charge une page inconnue", "utiliser un DNS chiffré (DoH/DoT) fiable"],
    ["HTTP vs HTTPS en pratique", "HTTP vs HTTPS an pratik", "comprendre le chiffrement TLS du trafic", "konprann chifreman TLS trafik la", "network", "formulaire de connexion servi en HTTP simple", "refuser de saisir un mot de passe sans HTTPS"],
    ["Analyser un en-tête d'email", "Analize tèt yon imèl", "lire From, Return-Path, SPF et DKIM", "li From, Return-Path, SPF ak DKIM", "email", "Return-Path différent du champ From officiel", "vérifier SPF/DKIM/DMARC avant d'accorder confiance"],
    ["Repérer un fichier suspect (.exe, .scr)", "Repere yon fichye sispèk", "identifier les doubles extensions piégées", "idantifye doub ekstansyon pyeje", "triage", "facture.pdf.exe ou script .vbs inattendu", "ne jamais ouvrir et analyser via sandbox autorisée"],
    ["Comprendre les malwares", "Konprann malwares", "différencier virus, cheval de Troie et spyware", "distenge viris, trojan ak spyware", "triage", "logiciel piraté ou crack demandant de couper l'antivirus", "télécharger uniquement depuis des sources officielles"],
    ["Défense contre les ransomwares", "Defans kont ransomware", "réagir face au chiffrement de fichiers", "reyaji devan chifreman fichye", "triage", "demande de rançon après pièce jointe ouverte", "déconnecter du réseau immédiatement et restaurer depuis sauvegarde"],
    ["Risques des Wi-Fi publics", "Risk Wi-Fi piblik", "éviter l'interception sur hotspot gratuit", "evite entèsepsyon sou Wi-Fi gratis", "network", "réseau ouvert sans mot de passe au nom trompeur", "activer un VPN et préférer le partage 4G/5G"],
    ["Sécuriser son routeur Wi-Fi (WPA3)", "Sekirize routeur Wi-Fi (WPA3)", "remplacer WEP/WPS et le mot de passe usine", "ranplase WEP/WPS ak modpas izin", "network", "WPS actif et mot de passe admin par défaut", "activer WPA2/WPA3 et désactiver l'admin distant"],
    ["Chiffrement symétrique vs asymétrique", "Chifreman simetrik vs asimetrik", "comprendre clés partagées et paire publique/privée", "konprann kle pataje ak kle piblik/prive", "network", "échange d'une clé secrète en clair par email", "utiliser des protocoles éprouvés (AES-256, RSA/ECC)"],
    ["Maîtriser un gestionnaire de mots de passe", "Metrize yon jestyonè modpas", "organiser un coffre-fort Bitwarden/KeePass", "òganize yon kòf Bitwarden/KeePass", "triage", "mot de passe maître faible ou non sauvegardé", "phrase maître longue + 2FA + sauvegarde chiffrée"],
    ["Fuites de données (Data Breaches)", "Fwit done (Data Breaches)", "réagir si son email apparaît dans une fuite", "reyaji si imèl ou nan yon fwit", "triage", "alerte de compromission sur un ancien service", "changer immédiatement le mot de passe partout où il était réutilisé"],
    ["Cookies & traceurs web", "Cookies ak trasè web", "protéger sa vie privée dans le navigateur", "pwoteje vi prive ou nan navigatè", "network", "cookies tiers et extensions trop permissives", "nettoyer régulièrement et limiter les permissions"],
    ["VPN : fonctionnement réel et limites", "VPN : fonksyonman ak limit", "savoir ce qu'un VPN protège (et ne protège pas)", "konnen sa VPN pwoteje ak limit li", "network", "faux VPN gratuit revendant les données", "choisir un service vérifié et rester vigilant au phishing"],
    ["Pare-feu personnel (Firewall)", "Pare-feu pèsonèl", "bloquer les connexions entrantes non sollicitées", "bloke koneksyon k ap antre san pèmisyon", "network", "pare-feu désactivé après installation d'un jeu", "maintenir le pare-feu actif avec règle par défaut bloquer"],
    ["Mises à jour routeur & objets IoT", "Mizajou routeur ak aparèy IoT", "isoler caméras et TV connectées", "izole kamera ak TV konekte", "network", "caméra avec mot de passe par défaut admin/admin", "placer l'IoT sur un VLAN invité et mettre à jour le firmware"],
    ["Signalement & réponse rapide", "Siyale epi reyaji vit", "documenter un incident sans tout effacer", "dokimante yon ensidan san efase prèv", "triage", "suppression précipitée des preuves d'attaque", "capturer les détails utiles et contacter son équipe sécurité"],
    ["Examen final INTERMEDIATE", "Egzamen final INTERMEDIATE", "valider réseaux, DNS, TLS, malware et défense", "valide rezo, DNS, TLS, malwares ak defans", "network", "incident combinant email suspect et trafic HTTP", "appliquer la chaîne d'analyse complète"],

    // ADVANCED (41–60)
    ["Découvrir Linux pour la défense", "Dekouvri Linux pou defans", "comprendre l'architecture du système Linux", "konprann achitekti sistèm Linux", "terminal", "usage quotidien en compte root", "utiliser un compte standard et sudo avec discernement"],
    ["Commandes essentielles du terminal", "Kòmand esansyèl tèminal", "naviguer et lire les fichiers (ls, cd, cat, grep)", "navige epi li fichye (ls, cd, cat, grep)", "terminal", "commandes copiées sans lecture préalable", "vérifier chaque commande dans un terminal de labo"],
    ["Permissions Linux (rwx, chmod, chown)", "Pèmisyon Linux (rwx, chmod, chown)", "corriger des fichiers sensibles trop ouverts", "korije fichye sansib ki twò ouvè", "terminal", "chmod 777 appliqué sur un fichier de config", "appliquer 600/640 et le moindre privilège"],
    ["Initiation au scripting Bash défensif", "Inisyasyon Bash defansif", "automatiser la lecture de journaux", "otomatize lekti logs", "terminal", "variables non protégées dans un script", "citer les variables \"$var\" et valider les entrées"],
    ["Bases Python pour la cybersécurité", "Baz Python pou sibèsekirite", "analyser des fichiers texte et logs proprement", "analize fichye tèks ak logs pwòp", "terminal", "usage dangereux de eval() sur saisie externe", "utiliser des parseurs sûrs et des listes blanches"],
    ["Structure des requêtes HTTP (GET/POST)", "Estrikti rekèt HTTP (GET/POST)", "lire en-têtes, corps et codes de statut", "li tèt, kò ak kòd estati", "web", "identifiants passés dans une URL GET", "utiliser POST + HTTPS + en-têtes sécurisés"],
    ["Introduction à l'OWASP Top 10", "Entwodiksyon OWASP Top 10", "connaître les failles web majeures", "konnen gwo fay web yo", "web", "absence de contrôle d'accès côté serveur", "tester chaque autorisation côté serveur"],
    ["SQL Injection : comprendre & corriger", "SQL Injection : konprann ak korije", "éliminer la concaténation SQL vulnérable", "elimine konkatenasyon SQL ki vilnerab", "web", "requête construite par collage direct de chaîne", "requêtes préparées paramétrées (?) systématiquement"],
    ["XSS stocké & réfléchi : défense", "XSS estoke ak reflechi : defans", "empêcher l'exécution de scripts injectés", "anpeche ekzekisyon script ki enjekte", "web", "utilisation d'innerHTML sur du texte utilisateur", "échapper la sortie, utiliser textContent et CSP"],
    ["Lecture de logs serveur Apache/Nginx", "Lekti logs Apache/Nginx", "repérer force brute et scans massifs", "repere brute-force ak eskàn an mas", "terminal", "centaines de 401/404 depuis une même IP", "rate-limiting, fail2ban et alertes automatiques"],
    ["En-têtes de sécurité HTTP (CSP, HSTS)", "Tèt sekirite HTTP (CSP, HSTS)", "durcir son site avec 4 en-têtes clés", "ranfòse sit ou ak 4 tèt kle", "web", "site chargeable dans une iframe malveillante", "activer CSP, HSTS, X-Frame-Options et X-Content-Type-Options"],
    ["Certificats SSL/TLS & renouvellement", "Sètifika SSL/TLS", "vérifier chaîne de confiance et expiration", "verifye chèn konfyans ak ekspirasyon", "network", "TLS 1.0/1.1 obsolète encore accepté", "forcer TLS 1.2/1.3 et renouvellement auto"],
    ["Hachage & sel (Argon2id vs MD5)", "Hash ak sèl (Argon2id vs MD5)", "abandonner MD5/SHA-1 pour les mots de passe", "abandone MD5/SHA-1 pou modpas", "web", "mots de passe hachés en MD5 sans sel", "migrer vers Argon2id ou bcrypt avec sel unique"],
    ["Pare-feu Linux (UFW / iptables)", "Pare-feu Linux (UFW)", "écrire une règle restrictive par défaut", "ekri yon règ restriktif pa defo", "terminal", "port d'administration ouvert à 0.0.0.0/0", "deny incoming par défaut, autoriser uniquement le nécessaire"],
    ["Comprendre les scans défensifs en labo", "Konprann eskàn defansif nan lab", "vérifier ses propres ports ouverts localement", "verifye pwòp pò ouvè ou lokalman", "terminal", "lancer un scan sur une IP sans autorisation écrite", "n'auditer que son labo isolé ou un périmètre signé"],
    ["Protection CSRF & cookies SameSite", "Pwoteksyon CSRF ak SameSite", "bloquer les requêtes forgées inter-sites", "bloke rekèt fo ant sit", "web", "cookie de session sans HttpOnly ni SameSite", "activer HttpOnly, Secure, SameSite et jetons CSRF"],
    ["Upload de fichiers sécurisé", "Telechajman fichye an sekirite", "empêcher le dépôt de scripts exécutables", "anpeche depo script egzekitab", "web", "validation uniquement sur l'extension côté navigateur", "liste blanche MIME/extension + stockage hors webroot"],
    ["Journalisation & rotation des logs", "Jounalizasyon ak wotasyon logs", "conserver une trace fiable sans saturer le disque", "kenbe tras fyab san ranpli disk", "terminal", "logs désactivés ou effacés en moins de 24h", "centraliser et protéger les journaux en lecture seule"],
    ["Durcissement SSH (clés & disable root)", "Ranfòsman SSH", "protéger l'administration distante Linux", "pwoteje administrasyon distans Linux", "terminal", "root login autorisé avec mot de passe simple", "authentification par clé SSH + PermitRootLogin no"],
    ["Examen final ADVANCED", "Egzamen final ADVANCED", "combiner Linux, logs, OWASP, SQLi et XSS", "konbine Linux, logs, OWASP, SQLi ak XSS", "web", "audit d'un mini-serveur web de démonstration", "identifier chaque faille et proposer le correctif"],

    // EXPERT (61–80)
    ["Méthodologie d'audit & périmètre", "Metodoloji odit ak perimèt", "rédiger les règles d'engagement avant tout test", "ekri règ angajman anvan nenpòt tès", "triage", "démarrer un test sans accord écrit ni contact d'urgence", "valider contrat, horaires, cibles et plan d'arrêt"],
    ["Reconnaissance passive autorisée", "Rekonesans pasif otorize", "recenser ses propres domaines publics exposés", "resanse pwòp domèn piblik ki ekspoze", "network", "sous-domaine oublié resté en ligne sans patch", "inventaire régulier et suppression des actifs orphelins"],
    ["Cartographie de surface d'attaque", "Katografi sifas atak", "lister API, ports, sous-domaines et services", "liste API, pò, sou-domèn ak sèvis", "network", "interface admin exposée directement sur Internet", "placer derrière VPN et contrôle d'accès strict"],
    ["Analyse des ports en laboratoire isolé", "Analiz pò nan lab izole", "corriger les services inutiles exposés", "korije sèvis initil ki ekspoze", "terminal", "base de données (3306/5432) accessible publiquement", "lier uniquement sur localhost/réseau privé"],
    ["Détecter & stopper la force brute", "Detekte ak bloke brute-force", "déployer rate-limiting, CAPTCHA et blocage IP", "mete rate-limiting ak blokaj IP", "terminal", "aucune limite d'essais sur l'API /login", "blocage progressif + alertes SOC + 2FA"],
    ["IDS vs IPS : détection et blocage", "IDS vs IPS : deteksyon ak blokaj", "comprendre alertes et signatures réseau", "konprann alèt ak siyati rezo", "network", "alertes ignorées à cause d'un bruit excessif", "tuner les règles et hiérarchiser par criticité"],
    ["Gestion d'un incident de sécurité", "Jesyon yon ensidan sekirite", "appliquer la boucle Identifier → Contenir → Éradiquer", "aplike bouk Idantifye → Kontni → Eradike", "triage", "redémarrer le serveur en détruisant la mémoire vive", "isoler sans détruire les preuves forensiques"],
    ["Phishing avancé & Business Email Compromise", "Phishing avanse ak BEC", "contrer l'usurpation de direction", "bloke fo imèl direksyon", "email", "demande urgente de changement de RIB par email", "double validation humaine sur canal officiel"],
    ["Sécurité des sessions & JWT", "Sekirite sesyon ak JWT", "éviter expiration infinie et algorithme none", "evite ekspirasyon infini ak alg=none", "web", "jeton stocké en localStorage accessible via XSS", "cookie HttpOnly + rotation + durée courte"],
    ["Durcissement avancé d'un serveur Linux", "Ranfòsman avanse sèvè Linux", "mises à jour de sécurité, AppArmor/SELinux, auditd", "mizajou sekirite, AppArmor/SELinux, auditd", "terminal", "services exécutés en root sans isolation", "utilisateurs dédiés et profils d'isolation stricts"],
    ["Défense contre les attaques DDoS", "Defans kont atak DDoS", "limiter l'impact via CDN, cache et filtrage", "limite enpak ak CDN, kach ak filtraj", "network", "serveur d'origine exposé directement sans protection", "masquer l'IP d'origine derrière CDN/WAF"],
    ["Sécurisation des API REST", "Sekirite API REST", "contrôler auth, scopes et pagination", "kontwole otantifikasyon ak limit", "web", "IDOR permettant d'accéder aux données d'un voisin", "vérifier l'appartenance de chaque ressource côté serveur"],
    ["Analyse d'alertes proxy & WAF", "Analiz alèt proxy ak WAF", "distinguer faux positif et vraie tentative", "distenge fo pozitif ak vrè tantativ", "web", "WAF en mode détection seule sans blocage", "valider les règles puis activer le blocage ciblé"],
    ["Gestion sécurisée des secrets", "Jesyon sekirite sekrè yo", "bannir les clés API du code source Git", "retire kle API nan kòd Git la", "web", "clé secrète poussée dans un dépôt public", "révoquer immédiatement et utiliser variables env/vault"],
    ["Micro-segmentation réseau", "Mikwo-segmantasyon rezo", "limiter le mouvement latéral en cas de brèche", "limite mouvman lateral si gen brèch", "network", "réseau plat où chaque poste atteint tous les serveurs", "séparer postes, serveurs, admin et invités"],
    ["Revue de code défensive", "Revizyon kòd defansif", "repérer injections et défauts d'autorisation", "repere enjeksyon ak erè otorizasyon", "web", "routes sensibles dépourvues de middleware auth", "check-list sécurité obligatoire à chaque pull request"],
    ["Détection d'anomalies de connexion", "Deteksyon anomali koneksyon", "voyage impossible et connexions hors horaires", "vwayaj enposib ak koneksyon lannwit", "terminal", "connexion réussie depuis 2 pays en 5 minutes", "révoquer la session et imposer changement de mot de passe + 2FA"],
    ["Plan de continuité & PCA/PRA", "Plan kontinwite PCA/PRA", "tester réellement la restauration des sauvegardes", "teste restorasyon sovgad yo tout bon", "triage", "sauvegardes jamais testées ni isolées", "exercices trimestriels de restauration complète"],
    ["Rapport d'audit professionnel", "Rapò odit pwofesyonèl", "prioriser par risque (Critique/Haut/Moyen/Faible)", "klase pa risk (Kritik/Wo/Mwayen/Ba)", "triage", "rapport technique incompréhensible par la direction", "résumé exécutif + preuves propres + correctifs concrets"],
    ["Examen final EXPERT", "Egzamen final EXPERT", "valider audit, IDS/IPS, incident, JWT et API", "valide odit, IDS/IPS, ensidan, JWT ak API", "web", "scénario d'intrusion simulée complète", "contenir, documenter et durcir chaque couche"],

    // MASTER (81–100)
    ["Architecture de sécurité Zero Trust", "Achitekti Zero Trust", "ne jamais faire confiance par défaut même en interne", "pa janm fè konfyans pa defo menm anndan", "network", "confiance totale accordée à tout appareil du LAN", "vérifier identité, appareil et contexte à chaque requête"],
    ["Threat Intelligence défensive", "Threat Intelligence defansif", "exploiter les IOC et tendances d'attaques", "sèvi ak IOC ak tandans atak", "triage", "indicateurs collectés mais jamais corrélés", "alimenter les règles SIEM et pare-feu en continu"],
    ["Corrélation de logs avancée", "Korelasyon logs avanse", "relier plusieurs faibles signaux pour voir l'attaque", "konekte ti siyal pou wè atak la", "terminal", "journaux isolés par serveur sans vue globale", "normaliser et corréler dans un outil central"],
    ["Organisation d'un SOC", "Òganizasyon yon SOC", "rôles Tier 1, Tier 2, Tier 3 et escalation", "wòl Tier 1, Tier 2, Tier 3", "triage", "escalades floues causant des délais critiques", "playbooks clairs et SLA définis par gravité"],
    ["SIEM pédagogique : détection", "SIEM pedagojik : deteksyon", "écrire une règle d'alerte sur échecs + élévation", "ekri yon règ alèt sou echèk + elevasyon", "terminal", "aucune alerte sur ajout d'un compte admin", "règle de corrélation immédiate + revue humaine"],
    ["Réponse à incident avancée (NIST)", "Repons a ensidan avanse (NIST)", "Préparation, Détection, Confinement, Leçons apprises", "Preparasyon, Deteksyon, Kontniman, Leson", "triage", "aucun retour d'expérience après crise", "post-mortem sans blâme et mise à jour des défenses"],
    ["Bases de la forensique numérique", "Baz forensik nimerik", "préserver intégrité par empreinte SHA-256", "prezève entegrite ak SHA-256", "terminal", "travailler directement sur l'original du disque", "toujours analyser une copie vérifiée par hash"],
    ["Simulation de crise ransomware fictif", "Similasyon kriz ransomware", "gérer communication, isolation et restauration", "jere kominikasyon, izolasyon ak restorasyon", "triage", "paiement aveugle sans garantie ni enquête", "isoler, préserver preuves, restaurer sauvegardes saines"],
    ["Sécurité Cloud (IAM & moindres privilèges)", "Sekirite Cloud (IAM)", "éviter buckets publics et comptes admin globaux", "evite buckets piblik ak kont admin global", "web", "stockage cloud ouvert en lecture à tout Internet", "IAM strict, chiffrement, audit trails activés"],
    ["Sécurité des conteneurs (Docker)", "Sekirite kontènè (Docker)", "images minimales et exécution non-root", "imaj minimal ak egzekisyon non-root", "terminal", "conteneur lancé en --privileged avec secrets en dur", "scan d'images, non-root et gestionnaire de secrets"],
    ["Sécurité avancée des API & webhooks", "Sekirite avanse API ak webhooks", "signatures HMAC, rate-limit et validation schéma", "siyati HMAC, rate-limit ak validasyon", "web", "webhook acceptant n'importe quelle requête sans signature", "vérifier HMAC + horodatage anti-rejeu"],
    ["Chaîne logicielle & dépendances (Supply Chain)", "Chèn lojisyèl (Supply Chain)", "auditer les paquets npm/pip avant déploiement", "odite pakè yo anvan deplwaman", "web", "paquets obsolètes à vulnérabilités critiques", "lockfile, audits automatiques et revues de mises à jour"],
    ["Plan global de défense d'une PME", "Plan defans global yon PME", "prioriser les actions à fort impact/coût réduit", "priyorize aksyon ki gen gwo enpak", "triage", "budget dépensé uniquement en outils sans formation", "combiner hygiène, 2FA, sauvegardes, monitoring et formation"],
    ["Gestion de crise & communication", "Jesyon kriz ak kominikasyon", "informer clients et autorités de façon transparente", "enfòme kliyan yo avèk transparans", "triage", "silence ou informations contradictoires pendant la crise", "porte-parole unique et faits vérifiés"],
    ["Gouvernance & conformité (ISO / RGPD)", "Gouvènans ak konfòmite", "classifier les données et réduire la rétention", "klasifye done yo epi limite dire estokaj", "triage", "collecte massive de données sans besoin métier", "minimisation, chiffrement et registre d'accès"],
    ["Défense contre le mouvement latéral", "Defans kont mouvman lateral", "surveiller authentifications anormales inter-serveurs", "siveye koneksyon anòmal ant sèvè", "network", "compte de service partagé avec droits admin", "comptes dédiés, rotation et alertes de déplacement"],
    ["Modélisation des menaces (Threat Modeling)", "Modelizasyon menas", "anticiper les risques dès la conception (STRIDE)", "antisipe risk depi konsepsyon", "web", "sécurité ajoutée seulement la veille de la mise en ligne", "intégrer la revue de menaces dès le design"],
    ["Blue Team : exercice de détection", "Blue Team : egzèsis deteksyon", "qualifier 5 alertes critiques sous pression", "kalifye 5 alèt kritik anba presyon", "terminal", "mauvaise priorisation laissant passer la vraie brèche", "trier par impact métier et preuves techniques"],
    ["Mission finale : Défendre DRLNX Lab", "Misyon final : Defann DRLNX Lab", "protéger l'infrastructure fictive de bout en bout", "pwoteje enfrastrikti fiktif la nèt", "network", "chaîne d'attaques fictives multi-couches", "coordonner identité, réseau, web, logs et continuité"],
    ["EXAMEN FINAL MASTER", "EGZAMEN FINAL MASTER", "validation ultime du parcours Cyber Master", "validasyon ultim pakou Cyber Master", "web", "scénario complet de synthèse des 5 catégories", "prouver la maîtrise éthique, technique et défensive"],
  ];

  // Simulation 30 messages WhatsApp fictifs POUR LE NIVEAU 4
  const WHATSAPP_30_MSGS = [
    ["+1 (555) 010-9911", "Salut ! Tu es dispo ? J'ai un plan urgent pour gagner 500$ aujourd'hui.", "block", "Inconnu + promesse d'argent facile : signal de spam."],
    ["Maman", "N'oublie pas de passer à la maison ce soir pour dîner ❤️", "ignore", "Contact connu et message normal (ici tu peux répondre ou laisser)."],
    ["+234 800 000 01", "FÉLICITATIONS ! Vous avez gagné un iPhone 16. Cliquez : bit.ly/win16-ht", "report", "Faux concours + lien raccourci suspect : à signaler."],
    ["+1 (809) 555-0192", "Envoie-moi vite le code à 6 chiffres que tu viens de recevoir par SMS !", "protect", "Vol de code 2FA/OTP : ne JAMAIS partager un code."],
    ["+1 (555) 014-8820", "Bonjour, vous avez été sélectionné pour un poste à 80$/heure sans entretien.", "block", "Fausse offre d'emploi trop belle pour être vraie."],
    ["+1 (555) 014-8820", "Répondez OUI pour réserver votre place immédiatement !", "block", "Relance insistante du même numéro inconnu."],
    ["+1 (555) 014-8820", "Dernier rappel : cliquez ici avant minuit http://job-fast.xyz", "report", "Troisième message répétitif + lien .xyz : spam confirmé."],
    ["Groupe Famille", "Quelqu'un a les photos de l'anniversaire de dimanche ?", "ignore", "Message légitime d'un groupe connu."],
    ["+1 (555) 018-4402", "URGENT : votre compte WhatsApp expire dans 2h, vérifiez ici : wa-verif.top", "report", "Fausse alerte d'expiration WhatsApp + domaine .top."],
    ["+1 (555) 019-7731", "C'est moi ton cousin, mon téléphone est cassé, envoie 50$ sur ce numéro.", "protect", "Arnaque à l'usurpation : toujours vérifier par appel vocal sur l'ancien numéro."],
    ["+1 (555) 019-7731", "Je te rembourse demain matin promis, fais vite stp !", "block", "Pression émotionnelle et urgence financière."],
    ["+44 7000 000123", "Crypto x10 garanti en 24h ! Rejoins ce groupe VIP maintenant.", "report", "Arnaque crypto classique : profit garanti = fraude."],
    ["+1 (555) 011-3344", "T'es qui ? Pourquoi tu m'as écrit ?", "ignore", "Simple erreur de numéro : ignorer sans partager d'info."],
    ["+1 (555) 012-6677", "Photo_Privee_De_Toi.apk — regarde ce qu'ils disent de toi !", "report", "Fichier .apk piégé : malware Android, ne JAMAIS ouvrir."],
    ["+1 (555) 015-9900", "Support Technique : donnez votre mot de passe email pour sécuriser le compte.", "protect", "Un vrai support ne demande JAMAIS ton mot de passe."],
    ["+1 (555) 016-2211", "VOTRE COLIS EST BLOQUÉ. Payez 3$ de douane : colis-ht.click", "report", "Smishing colis avec domaine douteux .click."],
    ["Collègue Luc", "Salut, on confirme la réunion demain à 10h ?", "ignore", "Message professionnel normal d'un contact connu."],
    ["+1 (555) 017-5544", "Transférez ce message à 10 contacts pour recevoir un bonus crédit gratuit !", "ignore", "Chaîne virale mensongère : ne pas transférer."],
    ["+1 (555) 017-5544", "Envoie ton numéro de carte pour recevoir ton bonus !", "protect", "Demande de données bancaires : refuser et protéger ses infos."],
    ["+1 (555) 017-5544", "Tu vas rater le bonus si tu ne réponds pas en 2 minutes !", "block", "Harcèlement par relances répétitives."],
    ["+1 (555) 018-9988", "Investissez 100$ et retirez 1000$ ce soir même, preuve en photo !", "report", "Faux témoignages + rendement impossible = pyramide/arnaque."],
    ["+1 (555) 019-1122", "Salut mon amour, j'ai vu ton profil, envoie une photo de ta pièce d'identité.", "protect", "Usurpation d'identité : ne jamais envoyer sa carte d'identité."],
    ["+1 (555) 013-7788", "Clique sur ce lien pour voir qui a visité ton profil WhatsApp !", "report", "Cette fonction n'existe pas sur WhatsApp : lien piège."],
    ["+1 (555) 014-3322", "Bonjour, j'ai fait un virement par erreur sur votre compte, renvoyez le code.", "protect", "Arnaque au faux virement / vol de compte."],
    ["+1 (555) 014-3322", "ALLO ?? RÉPONDS VITE !", "block", "Agressivité et pression typiques d'un fraudeur."],
    ["+1 (555) 014-3322", "Je vais signaler ton numéro si tu ne m'envoies pas le code !", "report", "Menace / intimidation : signaler et bloquer immédiatement."],
    ["Ami Marc", "On se voit après le cours pour réviser le Module 01 ?", "ignore", "Message amical légitime."],
    ["+1 (555) 016-8899", "Nouveau groupe de prêt sans papier 0% intérêt : envoyez frais de dossier.", "report", "Faux prêt demandant des frais d'avance."],
    ["+1 (555) 010-4455", "Votre compte bancaire est suspendu, saisissez votre PIN ici : bnk-sec.xyz", "protect", "Phishing bancaire : protéger son PIN et vérifier via l'app officielle."],
    ["+1 (555) 010-4455", "Dernière chance avant fermeture définitive !!!", "report", "Spam malveillant répété : signaler + bloquer définitivement."],
  ];

  // Générateur de 5 vraies questions uniques liées au thème de chaque niveau
  const buildQuestions = (lvl, titleFr, titleHt, alertFr, defenseFr, catLabel) => [
    {
      q: {
        fr: `[${catLabel} · Niv. ${lvl}] Quel est le principal signe d'alerte concernant « ${titleFr} » ?`,
        ht: `[${catLabel} · Niv. ${lvl}] Ki prensipal siy alèt pou « ${titleHt} » ?`,
      },
      opts: {
        fr: [alertFr, "Une mise à jour officielle vérifiée", "Un message normal d'un contact de confiance", "Un chiffrement HTTPS valide avec domaine exact"],
        ht: [alertFr, "Yon mizajou ofisyèl verifye", "Yon mesaj nòmal yon zanmi", "Yon koneksyon HTTPS ofisyèl"],
      },
      correct: 0,
      exp: {
        fr: `Le signe clé à surveiller est : ${alertFr}.`,
        ht: `Prensipal siy pou siveye se : ${alertFr}.`,
      },
    },
    {
      q: {
        fr: `Quelle est la meilleure défense contre ce risque (${titleFr}) ?`,
        ht: `Ki pi bon defans kont risk sa a (${titleHt}) ?`,
      },
      opts: {
        fr: ["Ignorer la sécurité par rapidité", defenseFr, "Partager ses codes par message", "Désactiver les protections"],
        ht: ["Inyore sekirite pou ale vit", defenseFr, "Pataje kòd ou pa mesaj", "Koupe pwoteksyon yo"],
      },
      correct: 1,
      exp: {
        fr: `Bonne pratique : ${defenseFr}.`,
        ht: `Bon pratik : ${defenseFr}.`,
      },
    },
    {
      q: {
        fr: `Dans un cadre légal et éthique, comment s'entraîner sur « ${titleFr} » ?`,
        ht: `Nan yon kad legal ak etik, kijan pou antrene sou « ${titleHt} » ?`,
      },
      opts: {
        fr: ["Sur le compte d'un voisin", "Sur un réseau public sans accord", "Dans un labo fictif isolé ou avec autorisation écrite", "Sur une entreprise au hasard"],
        ht: ["Sou kont yon vwazen", "Sou Wi-Fi piblik san akò", "Nan yon lab fiktif izole oswa ak otorizasyon ekri", "Sou nenpòt konpayi"],
      },
      correct: 2,
      exp: {
        fr: "L'entraînement doit toujours se faire en labo isolé ou avec autorisation écrite signée.",
        ht: "Antrènman dwe fèt nan lab izole oswa ak otorizasyon ekri siyen.",
      },
    },
    {
      q: {
        fr: `Quelle erreur grave faut-il absolument éviter sur ce sujet ?`,
        ht: `Ki gwo erè pou evite nèt sou sijè sa a ?`,
      },
      opts: {
        fr: ["Vérifier calmement la source", "Sauvegarder ses données", "Signaler un incident suspect", "Agir dans l'urgence sans vérifier ni protéger ses accès"],
        ht: ["Verifye sous la avèk kalm", "Fè sovgad done ou", "Siyale yon ensidan sispèk", "Aji nan ijans san verifye ni pwoteje aksè yo"],
      },
      correct: 3,
      exp: {
        fr: "L'urgence et la précipitation sont les armes principales des attaquants.",
        ht: "Ijans se prensipal zam atakan yo pou fè moun fè erè.",
      },
    },
    {
      q: {
        fr: `Face à un comportement suspect détecté au Niveau ${lvl}, quel réflexe suit un défenseur DRLNX ?`,
        ht: `Devan yon aksyon sispèk nan Nivo ${lvl}, ki refleks yon defansè DRLNX genyen ?`,
      },
      opts: {
        fr: ["Bloquer / contenir, vérifier par canal officiel et documenter", "Répondre pour négocier", "Cliquer pour vérifier ce qui s'ouvre", "Diffuser le lien à ses amis"],
        ht: ["Bloke / kontni, verifye sou kanal ofisyèl epi dokimante", "Reponn pou negosye", "Klike pou wè sa k ap ouvri", "Pataje lyen an ak zanmi"],
      },
      correct: 0,
      exp: {
        fr: "La règle d'or : vérifier hors-bande, contenir le risque, protéger ses informations et documenter.",
        ht: "Règ lò a : verifye, bloke risk la, pwoteje enfòmasyon w epi dokimante.",
      },
    },
  ];

  // Exemples interactifs (4 par niveau)
  const buildExamples = (lvl, titleFr, alertFr, defenseFr) => [
    {
      labelFr: `Cas A : Alerte réelle détectée (${titleFr})`,
      labelHt: `Ka A : Alèt reyèl detekte`,
      snippet: `Signal observé : ${alertFr}`,
      isThreat: true,
      expFr: `MENACE — Il faut appliquer : ${defenseFr}.`,
      expHt: `MENAS — Fòk ou aplike : ${defenseFr}.`,
    },
    {
      labelFr: `Cas B : Comportement légitime vérifié`,
      labelHt: `Ka B : Konpòtman lejitim verifye`,
      snippet: `Source officielle connue, aucune demande de code ni d'urgence.`,
      isThreat: false,
      expFr: `SÛR — La source est légitime et vérifiée, aucune pression ni demande sensible.`,
      expHt: `AN SEKIRITE — Sous la lejitim epi pa gen okenn ijans ni demann kòd.`,
    },
    {
      labelFr: `Cas C : Demande urgente non vérifiée`,
      labelHt: `Ka C : Demann ijan ki pa verifye`,
      snippet: `« Faites cette action dans les 5 minutes sinon perte définitive ! »`,
      isThreat: true,
      expFr: `MENACE — La pression temporelle cherche à court-circuiter ta vérification.`,
      expHt: `MENAS — Presyon tan an fèt pou anpeche w verifye.`,
    },
    {
      labelFr: `Cas D : Bonne pratique défensive`,
      labelHt: `Ka D : Bon pratik defansif`,
      snippet: `Action : ${defenseFr}`,
      isThreat: false,
      expFr: `SÛR / RECOMMANDÉ — C'est exactement le réflexe défensif attendu au Niveau ${lvl}.`,
      expHt: `AN SEKIRITE / REKÒMANDE — Se egzakteman bon refleks defansif la.`,
    },
  ];

  // Scénarios de simulation pour les 99 autres niveaux (le Niveau 4 utilise WHATSAPP_30_MSGS)
  const buildSimEvents = (lvl, titleFr, alertFr, defenseFr, simType) => [
    { from: simType.toUpperCase() + "_SENSOR", text: `[ÉVÉNEMENT 1] Détection initiale : ${alertFr}`, best: "report", tip: `Signaler et vérifier la cause : ${alertFr}.` },
    { from: "SYSTEM_LOG", text: `[ÉVÉNEMENT 2] Rapport de routine normal (statut OK, source connue).`, best: "ignore", tip: "Événement légitime — aucune action intrusive requise." },
    { from: "UNKNOWN_ACTOR", text: `[ÉVÉNEMENT 3] Demande directe de mot de passe, code 2FA ou accès privilégié.`, best: "protect", tip: "Ne jamais partager ses identifiants ni codes d'accès." },
    { from: "ALERT_DESK", text: `[ÉVÉNEMENT 4] Tentative répétée non autorisée liée à « ${titleFr} ».`, best: "block", tip: `Bloquer / contenir immédiatement puis appliquer : ${defenseFr}.` },
    { from: "UNKNOWN_ACTOR", text: `[ÉVÉNEMENT 5] Relance insistante demandant d'ignorer la procédure sécurité.`, best: "report", tip: "Signaler et conserver les preuves sans répondre." },
    { from: "LAB_CHECK", text: `[ÉVÉNEMENT 6] Confirmation défensive : ${defenseFr}.`, best: "protect", tip: "Appliquer durablement la mesure de protection recommandée." },
  ];

  const LEVELS = TOPICS.map((row, idx) => {
    const lvl = idx + 1;
    const cat = CATEGORIES[Math.floor(idx / 20)];
    const [titleFr, titleHt, topicFr, topicHt, simType, alertFr, defenseFr] = row;
    return {
      level: lvl,
      catIdx: cat.idx,
      catId: cat.id,
      catLabel: cat.label,
      catColor: cat.color,
      title: { fr: titleFr, ht: titleHt },
      simType,
      learn: {
        fr: {
          situation: `Au Niveau ${lvl} (${cat.label}), tu vas apprendre à ${topicFr}.`,
          happens: `Dans une situation réelle, un attaquant exploite souvent : ${alertFr}. Comprendre ce mécanisme te permet de réagir avant qu'un dommage ne survienne.`,
          signs: [alertFr, "Sentiment d'urgence ou de peur artificielle", "Demande d'action hors de la procédure habituelle"],
          risks: ["Vol de compte ou d'informations personnelles", "Perte financière ou compromission d'appareil", "Propagation du risque à tes contacts ou ton entreprise"],
          defenses: [defenseFr, "Vérifier par un autre canal officiel connu (hors-bande)", "Documenter et signaler tout incident suspect"],
          mistakes: ["Répondre ou cliquer dans la précipitation", "Partager un code 2FA, un mot de passe ou une pièce d'identité", "Tester ou répliquer une attaque sur un système réel sans autorisation"],
        },
        ht: {
          situation: `Nan Nivo ${lvl} (${cat.label}), ou pral aprann ${topicHt}.`,
          happens: `Nan yon sitiyasyon reyèl, yon atakan souvan itilize : ${alertFr}.`,
          signs: [alertFr, "Presyon ijans oswa laperèz", "Demann aksyon ki pa nòmal"],
          risks: ["Vòl kont oswa enfòmasyon pèsonèl", "Pèt lajan oswa aparèy konpwomèt", "Risk pou zanmi w oswa konpayi w"],
          defenses: [defenseFr, "Verifye sou yon lòt kanal ofisyèl", "Dokimante epi siyale ensidan an"],
          mistakes: ["Klike oswa reponn nan ijans", "Pataje kòd 2FA oswa modpas", "Teste san otorizasyon ekri"],
        },
      },
      examples: buildExamples(lvl, titleFr, alertFr, defenseFr),
      simMessages: lvl === 4
        ? WHATSAPP_30_MSGS.map(([from, text, best, tip]) => ({ from, text, best, tip }))
        : buildSimEvents(lvl, titleFr, alertFr, defenseFr, simType),
      exam: buildQuestions(lvl, titleFr, titleHt, alertFr, defenseFr, cat.label),
    };
  });

  window.DRLNXPracticeData = {
    CATEGORIES,
    GRADES,
    BADGES,
    LEVELS,
    getLevel: (n) => LEVELS[Number(n) - 1] || null,
    getGrade: (xp) => {
      let cur = GRADES[0];
      for (const g of GRADES) { if (xp >= g.min) cur = g; }
      return cur;
    },
  };
})();
