// =========================================================================
// --- BASE DE DONNÉES LOGIQUE & MATHÉMATIQUE (140 Mots sur 7 Niveaux) ---
// =========================================================================
const mathData = [
    // NIVEAU 1 : Arithmétique & Nombres de Base (20 mots)
    { en: "Number", fr: "Nombre", emoji: "🔢", level: 1 },
    { en: "Sum", fr: "Somme", emoji: "➕", level: 1 },
    { en: "Total", fr: "Total", emoji: "📊", level: 1 },
    { en: "Plus", fr: "Plus", emoji: "➕", level: 1 },
    { en: "Minus", fr: "Moins", emoji: "➖", level: 1 },
    { en: "Equal", fr: "Égal", emoji: "🟰", level: 1 },
    { en: "Double", fr: "Double", emoji: "✖️", level: 1 },
    { en: "Half", fr: "Moitié", emoji: "➗", level: 1 },
    { en: "Zero", fr: "Zéro", emoji: "0️⃣", level: 1 },
    { en: "Digit", fr: "Chiffre (Unité)", emoji: "🔢", level: 1 },
    { en: "Count", fr: "Compter", emoji: "🔢", level: 1 },
    { en: "Add", fr: "Additionner", emoji: "➕", level: 1 },
    { en: "Subtract", fr: "Soustraire", emoji: "➖", level: 1 },
    { en: "Multiply", fr: "Multiplier", emoji: "✖️", level: 1 },
    { en: "Divide", fr: "Diviser", emoji: "➗", level: 1 },
    { en: "Problem", fr: "Problème", emoji: "❓", level: 1 },
    { en: "Result", fr: "Résultat", emoji: "📊", level: 1 },
    { en: "Share", fr: "Partager / Diviser", emoji: "🍕", level: 1 },
    { en: "Pair", fr: "Paire", emoji: "👥", level: 1 },
    { en: "Whole", fr: "Entier", emoji: "💎", level: 1 },

    // NIVEAU 2 : Calculs Évolués & Fractions (20 mots)
    { en: "Math", fr: "Maths / Mathématiques", emoji: "🧮", level: 2 },
    { en: "Fraction", fr: "Fraction", emoji: "🍰", level: 2 },
    { en: "Decimal", fr: "Décimal", emoji: "🪙", level: 2 },
    { en: "Percentage", fr: "Pourcentage", emoji: "🔣", level: 2 },
    { en: "Average", fr: "Moyenne", emoji: "📊", level: 2 },
    { en: "Ratio", fr: "Ratio / Proportion", emoji: "⚖️", level: 2 },
    { en: "Quarter", fr: "Quart", emoji: "🍕", level: 2 },
    { en: "Third", fr: "Tiers", emoji: "🍕", level: 2 },
    { en: "Odd", fr: "Impair", emoji: "1️⃣", level: 2 },
    { en: "Even", fr: "Pair", emoji: "2️⃣", level: 2 },
    { en: "Prime", fr: "Nombre Premier", emoji: "💎", level: 2 },
    { en: "Multiples", fr: "Multiples", emoji: "🔄", level: 2 },
    { en: "Factor", fr: "Facteur", emoji: "⚙️", level: 2 },
    { en: "Power", fr: "Puissance", emoji: "⚡", level: 2 },
    { en: "Root", fr: "Racine (Carrée)", emoji: "√", level: 2 },
    { en: "Square root", fr: "Carré (Puissance 2)", emoji: "²", level: 2 },
    { en: "Cube power", fr: "Cube (Puissance 3)", emoji: "³", level: 2 },
    { en: "Product", fr: "Produit (Multiplication)", emoji: "📦", level: 2 },
    { en: "Remainder", fr: "Reste (Division)", emoji: "🧩", level: 2 },
    { en: "Calculator", fr: "Calculatrice", emoji: "🧮", level: 2 },

    // NIVEAU 3 : Géométrie de Base & Formes (20 mots)
    { en: "Shape", fr: "Forme", emoji: "🎨", level: 3 },
    { en: "Point", fr: "Point", emoji: "📍", level: 3 },
    { en: "Line", fr: "Ligne", emoji: "➖", level: 3 },
    { en: "Circle", fr: "Cercle", emoji: "⭕", level: 3 },
    { en: "Square shape", fr: "Carré (Forme)", emoji: "⬛", level: 3 },
    { en: "Triangle", fr: "Triangle", emoji: "🔺", level: 3 },
    { en: "Rectangle", fr: "Rectangle", emoji: "🟩", level: 3 },
    { en: "Angle", fr: "Angle", emoji: "📐", level: 3 },
    { en: "Center", fr: "Centre", emoji: "🎯", level: 3 },
    { en: "Side", fr: "Côté", emoji: "📐", level: 3 },
    { en: "Corner", fr: "Coin / Angle", emoji: "📐", level: 3 },
    { en: "Degree", fr: "Degré (Angle)", emoji: "°", level: 3 },
    { en: "Pattern", fr: "Motif / Suite géométrique", emoji: "🎨", level: 3 },
    { en: "Size", fr: "Taille / Grandeur", emoji: "📏", level: 3 },
    { en: "Length", fr: "Longueur", emoji: "📏", level: 3 },
    { en: "Width", fr: "Largeur", emoji: "📏", level: 3 },
    { en: "Height", fr: "Hauteur", emoji: "↕️", level: 3 },
    { en: "Ruler", fr: "Règle", emoji: "📏", level: 3 },
    { en: "Compass tool", fr: "Compas", emoji: "🧭", level: 3 },
    { en: "Grid", fr: "Grille / Repère", emoji: "🪟", level: 3 },

    // NIVEAU 4 : Algèbre & Équations (20 mots)
    { en: "Variable", fr: "Variable", emoji: "🔤", level: 4 },
    { en: "Constant", fr: "Constante", emoji: "🔒", level: 4 },
    { en: "Formula", fr: "Formule", emoji: "📜", level: 4 },
    { en: "Equation", fr: "Équation", emoji: "🟰", level: 4 },
    { en: "Unknown", fr: "Inconnue", emoji: "🕵️", level: 4 },
    { en: "Solve", fr: "Résoudre", emoji: "🧠", level: 4 },
    { en: "Value", fr: "Valeur numérique", emoji: "📊", level: 4 },
    { en: "Symbol", fr: "Symbole", emoji: "🎨", level: 4 },
    { en: "Sign", fr: "Signe (+/-)", emoji: "➕", level: 4 },
    { en: "Bracket", fr: "Parenthèse / Crochet", emoji: "括号", level: 4 },
    { en: "Factorize", fr: "Factoriser", emoji: "⚙️", level: 4 },
    { en: "Expand", fr: "Développer", emoji: "📂", level: 4 },
    { en: "Simplify", fr: "Simplifier", emoji: "✂️", level: 4 },
    { en: "Term", fr: "Terme", emoji: "🧩", level: 4 },
    { en: "Sequence", fr: "Suite / Séquence numérique", emoji: "🔢", level: 4 },
    { en: "Rule system", fr: "Règle / Système", emoji: "⚙️", level: 4 },
    { en: "Matrix", fr: "Matrice", emoji: "🪟", level: 4 },
    { en: "Coefficient", fr: "Coefficient", emoji: "🔢", level: 4 },
    { en: "Function", fr: "Fonction", emoji: "⚙️", level: 4 },
    { en: "Graph", fr: "Graphique", emoji: "📊", level: 4 },

    // NIVEAU 5 : Géométrie Avancée & Mesures (20 mots)
    { en: "Perimeter", fr: "Périmètre", emoji: "🔄", level: 5 },
    { en: "Area", fr: "Aire / Superficie", emoji: "🔲", level: 5 },
    { en: "Volume", fr: "Volume", emoji: "🧊", level: 5 },
    { en: "Radius", fr: "Rayon (Cercle)", emoji: "📏", level: 5 },
    { en: "Diameter", fr: "Diamètre", emoji: "📏", level: 5 },
    { en: "Parallel", fr: "Parallèle", emoji: "||", level: 5 },
    { en: "Perpendicular", fr: "Perpendiculaire", emoji: "⊥", level: 5 },
    { en: "Vertex", fr: "Sommet (Angle/Forme)", emoji: "📍", level: 5 },
    { en: "Diagonal", fr: "Diagonale", emoji: "📉", level: 5 },
    { en: "Polygon", fr: "Polygone", emoji: "⬡", level: 5 },
    { en: "Cube shape", fr: "Cube (Volume)", emoji: "🧊", level: 5 },
    { en: "Sphere", fr: "Sphère", emoji: "🔮", level: 5 },
    { en: "Cylinder", fr: "Cylindre", emoji: "🛢️", level: 5 },
    { en: "Cone", fr: "Cône", emoji: "🍦", level: 5 },
    { en: "Pyramid", fr: "Pyramide", emoji: "🔺", level: 5 },
    { en: "Symmetry", fr: "Symétrie", emoji: "🌓", level: 5 },
    { en: "Translation", fr: "Translation / Déplacement", emoji: "➡️", level: 5 },
    { en: "Scale drawing", fr: "Échelle (Dessin/Plan)", emoji: "📐", level: 5 },
    { en: "Coordinate", fr: "Coordonnée", emoji: "🔢", level: 5 },
    { en: "Dimension", fr: "Dimension", emoji: "📊", level: 5 },

    // NIVEAU 6 : Graphiques, Fonctions & Statistique (20 mots)
    { en: "Statistics", fr: "Statistiques", emoji: "📊", level: 6 },
    { en: "Data", fr: "Données", emoji: "🔢", level: 6 },
    { en: "Diagram", fr: "Diagramme", emoji: "📋", level: 6 },
    { en: "Chart", fr: "Graphique / Courbe", emoji: "📊", level: 6 },
    { en: "Curve", fr: "Courbe", emoji: "〰️", level: 6 },
    { en: "Slope", fr: "Pente / Coefficient directeur", emoji: "📉", level: 6 },
    { en: "Origin", fr: "Origine du repère", emoji: "🎯", level: 6 },
    { en: "Axis", fr: "Axe", emoji: "↕️", level: 6 },
    { en: "Median", fr: "Médiane", emoji: "📊", level: 6 },
    { en: "Mode", fr: "Mode (Statistique)", emoji: "📊", level: 6 },
    { en: "Variance", fr: "Variance", emoji: "📊", level: 6 },
    { en: "Probability", fr: "Probabilité", emoji: "🎲", level: 6 },
    { en: "Chance", fr: "Chance / Hasard", emoji: "🎲", level: 6 },
    { en: "Random", fr: "Aléatoire", emoji: "🔀", level: 6 },
    { en: "Sample", fr: "Échantillon", emoji: "🧫", level: 6 },
    { en: "Maximum", fr: "Maximum", emoji: "🔝", level: 6 },
    { en: "Minimum", fr: "Minimum", emoji: "🔙", level: 6 },
    { en: "Trend", fr: "Tendance / Évolution", emoji: "📈", level: 6 },
    { en: "Percentage stat", fr: "Taux / Pourcentage", emoji: "🔣", level: 6 },
    { en: "Rate", fr: "Ratio de fréquence / Taux", emoji: "📊", level: 6 },

    // NIVEAU 7 : Logique, Trigonométrie & Théorèmes (20 mots)
    { en: "Theorem", fr: "Théorème", emoji: "📜", level: 7 },
    { en: "Proof", fr: "Preuve / Démonstration", emoji: "🧠", level: 7 },
    { en: "Axiom", fr: "Axiome", emoji: "🧱", level: 7 },
    { en: "Sine", fr: "Sinus", emoji: "📐", level: 7 },
    { en: "Cosine", fr: "Cosinus", emoji: "📐", level: 7 },
    { en: "Tangent", fr: "Tangente", emoji: "📐", level: 7 },
    { en: "Hypotenuse", fr: "Hypoténuse", emoji: "📐", level: 7 },
    { en: "Logic", fr: "Logique", emoji: "🧠", level: 7 },
    { en: "Infinity", fr: "Infini", emoji: "♾️", level: 7 },
    { en: "Calculation", fr: "Calcul", emoji: "🧮", level: 7 },
    { en: "Vector", fr: "Vecteur", emoji: "↗️", level: 7 },
    { en: "Integral", fr: "Intégrale", emoji: "∫", level: 7 },
    { en: "Derivative", fr: "Dérivée", emoji: "📈", level: 7 },
    { en: "Limit", fr: "Limite", emoji: "🛑", level: 7 },
    { en: "Set theory", fr: "Ensemble", emoji: "📦", level: 7 },
    { en: "Subset", fr: "Sous-ensemble", emoji: "🧩", level: 7 },
    { en: "Corollary", fr: "Corollaire", emoji: "📜", level: 7 },
    { en: "Conjecture", fr: "Conjecture", emoji: "🔮", level: 7 },
    { en: "Paradox", fr: "Paradoxe", emoji: "🌀", level: 7 },
    { en: "Genius", fr: "Génie / Expert mathématique", emoji: "👑", level: 7 }
];

// --- ÉTATS GÉNÉRAUX & STATISTIQUES ---
let currentStreak = 0, maxStreak = 0, totalPoints = 0;
let highScores = { quiz: 0, speak: 0, timeattack: 0 };
let favoriteComponents = [];
let errorHistory = []; 
let unlockedBadges = []; 
let audioSpeed = 1.0;
let filterOnlyFavs = false;
let searchDirection = 'EN_FR';
let globalAudioCtx = null; 
let selectedVocabularyLevel = 1; 

// --- CONFIGURATION DES BADGES DE TRAJECTOIRE LOGIQUE ---
const badgesDatabase = [
    { id: "first_perfect", title: "Isomorphisme Pur ! 🎯", desc: "Un perfect de 10/10 en Session de Résolution. Zéro erreur de calcul.", icon: "🧮", color: "bg-amber-500 shadow-[0_4px_10px_rgba(245,158,11,0.4)]" },
    { id: "streak_15", title: "Théorème Vivant ! 🔥", desc: "Série mythique de 15 variables calculées d'affilée sans aucune aberration.", icon: "🔥", color: "bg-red-500 shadow-[0_4px_10px_rgba(239,68,68,0.4)]" },
    { id: "time_20", title: "Processeur Overclocké 🕒", desc: "20 matrices stabilisées au pas de course en mode Surchauffe Chrono !", icon: "🚀", color: "bg-cyan-500 shadow-[0_4px_10px_rgba(0,240,255,0.4)]" },
    { id: "polyglotte", title: "Grand Mathématicien G.O.A.T 🦾", desc: "Tu as ouvert l'accès aux équations quantiques complexes du niveau 7.", icon: "👑", color: "bg-purple-500 shadow-[0_4px_10px_rgba(168,85,247,0.4)]" }
];

function getNextExerciseWord() {
    const currentLevelWords = mathData.filter(f => f.level === parseInt(selectedVocabularyLevel));
    const currentLevelErrors = errorHistory.filter(err => err.level === parseInt(selectedVocabularyLevel));
    if (currentLevelErrors.length > 0 && Math.random() < 0.35) {
        return currentLevelErrors[Math.floor(Math.random() * currentLevelErrors.length)];
    }
    return currentLevelWords[Math.floor(Math.random() * currentLevelWords.length)];
}

function checkAndUnlockBadge(badgeId) {
    if (!unlockedBadges.includes(badgeId)) {
        unlockedBadges.push(badgeId);
        localStorage.setItem('oe_unlocked_badges_math', JSON.stringify(unlockedBadges));
        triggerConfetti();
        if(typeof renderBadgesUI === 'function') renderBadgesUI();
    }
}

// --- GESTION INTERACTIVE DU DARK MODE ---
function toggleDarkMode() {
    const html = document.documentElement;
    const icon = document.getElementById('theme-icon');
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        if (icon) icon.className = "fa-solid fa-brain text-brandOrange";
    } else {
        html.classList.add('dark');
        if (icon) icon.className = "fa-solid fa-brain text-brandGreen";
    }
}

// --- MODULE AUDIO SYNC ---
let preferredVoice = null;
function initVoices() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) return;
    let bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && (voice.name.includes('Google') || voice.name.includes('Natural') || voice.name.includes('Neural') || voice.name.includes('Premium')));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && !voice.name.includes('Desktop'));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en'));
    if (bestVoice) preferredVoice = bestVoice;
}
if ('speechSynthesis' in window) {
    if (window.speechSynthesis.onvoiceschanged !== undefined) window.speechSynthesis.onvoiceschanged = initVoices;
    initVoices();
}

function setAudioSpeed(speed) {
    audioSpeed = speed;
    const btnNormal = document.getElementById('speed-normal');
    const btnSlow = document.getElementById('speed-slow');
    if (btnNormal && btnSlow) {
        if (speed === 1.0) {
            btnNormal.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg font-black shadow-sm border border-brandGreen";
            btnSlow.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg flex items-center gap-1 hover:bg-gray-800 font-bold border border-white/10";
        } else {
            btnNormal.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg font-bold hover:bg-gray-800 border border-white/10";
            btnSlow.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg flex items-center gap-1 font-black shadow-sm border border-brandGreen";
        }
    }
}

function playAudio(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = audioSpeed;
        if (!preferredVoice) initVoices();
        if (preferredVoice) utterance.voice = preferredVoice;
        window.speechSynthesis.speak(utterance);
    } else {
        const encodedText = encodeURIComponent(text.toLowerCase());
        const audioUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en&client=tw-ob&q=${encodedText}`;
        const audio = new Audio(audioUrl);
        audio.playbackRate = audioSpeed;
        audio.play().catch(e => console.log("Audio failure:", e));
    }
}

function playSoundEffect(type) {
    if (!window.AudioContext && !window.webkitAudioContext) return;
    if (!globalAudioCtx) globalAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (globalAudioCtx.state === 'suspended') globalAudioCtx.resume();
    const osc = globalAudioCtx.createOscillator();
    const gain = globalAudioCtx.createGain();
    osc.connect(gain); gain.connect(globalAudioCtx.destination);
    if (type === 'success') {
        osc.frequency.setValueAtTime(587.33, globalAudioCtx.currentTime); 
        osc.frequency.setValueAtTime(880.00, globalAudioCtx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.08, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.3);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.3);
    } else if (type === 'fail') {
        osc.frequency.setValueAtTime(220.00, globalAudioCtx.currentTime);
        osc.frequency.setValueAtTime(130.81, globalAudioCtx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.12, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.4);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.4);
    }
}

function triggerConfetti() {
    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = ['#FFD700', '#00F0FF', '#6C5CE7', '#FF007F'][Math.floor(Math.random() * 4)];
        confetti.style.transform = `scale(${Math.random() * 0.8 + 0.5})`;
        confetti.style.animationDelay = Math.random() * 1.2 + 's';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }
}

// --- HISTORIQUE DES ANOMALIES ---
function registerError(compObj) {
    if (!errorHistory.some(f => f.en === compObj.en)) {
        errorHistory.push(compObj);
        localStorage.setItem('oe_error_history_math', JSON.stringify(errorHistory));
    }
}
function removeError(englishName) {
    errorHistory = errorHistory.filter(f => f.en !== englishName);
    localStorage.setItem('oe_error_history_math', JSON.stringify(errorHistory));
}

function getUserPlayerLevel() {
    return Math.floor(totalPoints / 150) + 1;
}

// --- TITRES ET PROGRESSION ---
function updateLevelAndTitle() {
    const pLevel = getUserPlayerLevel();
    const levelEl = document.getElementById('user-level');
    const titleEl = document.getElementById('user-title');
    if (levelEl) levelEl.innerText = pLevel;

    let title = "Calculateur Novice 🧮";
    if (pLevel >= 3) title = "Geomètre du Dimanche 📐";
    if (pLevel >= 6) title = "Séquenceur de Matrices Senior ⚙️";
    if (pLevel >= 5) checkAndUnlockBadge("polyglotte"); 
    if (pLevel >= 9) title = "Ingénieur Algorithmique 💻";
    if (pLevel >= 12) title = "Maître de la Chaire Logique 🏛️";
    if (pLevel >= 15) title = "Génie Analytique Suprême G.O.A.T 🌍";

    if (titleEl) titleEl.innerText = title;
    if (typeof updateLevelLockUI === 'function') updateLevelLockUI();
}

function resetStats() {
    if (confirm("Confirmer la purge de la console et la réinitialisation complète de ton niveau de logique ?")) {
        const keysToRemove = ['oe_total_points_math', 'oe_high_quiz_math', 'oe_high_speak_math', 'oe_high_timeattack_math', 'oe_max_streak_math', 'oe_fav_math', 'oe_error_history_math', 'oe_unlocked_badges_math'];
        keysToRemove.forEach(key => localStorage.removeItem(key));
        totalPoints = 0; highScores = { quiz: 0, speak: 0, timeattack: 0 }; maxStreak = 0; currentStreak = 0; errorHistory = []; unlockedBadges = []; favoriteComponents = [];
        document.getElementById('total-points').innerText = totalPoints;
        document.getElementById('streak-count').innerText = currentStreak;
        document.getElementById('stat-high-quiz').innerText = 0;
        document.getElementById('stat-high-speak').innerText = 0;
        document.getElementById('stat-high-timeattack').innerText = 0;
        document.getElementById('stat-max-streak').innerText = 0;
        updateLevelAndTitle();
        if (typeof renderDict === 'function') renderDict();
        if (typeof updateFlashcard === 'function') updateFlashcard();
        if (typeof renderBadgesUI === 'function') renderBadgesUI();
        if (typeof renderErrorHistory === 'function') renderErrorHistory();
        alert("Matrice réinitialisée ! Console de calcul parée pour un nouveau boot.");
    }
}

function saveStats() {
    localStorage.setItem('oe_total_points_math', totalPoints);
    localStorage.setItem('oe_high_quiz_math', highScores.quiz);
    localStorage.setItem('oe_high_speak_math', highScores.speak); 
    localStorage.setItem('oe_high_timeattack_math', highScores.timeattack);
    localStorage.setItem('oe_max_streak_math', maxStreak);
}

function loadStats() {
    totalPoints = parseInt(localStorage.getItem('oe_total_points_math')) || 0;
    highScores.quiz = parseInt(localStorage.getItem('oe_high_quiz_math')) || 0;
    highScores.speak = parseInt(localStorage.getItem('oe_high_speak_math')) || 0; 
    highScores.timeattack = parseInt(localStorage.getItem('oe_high_timeattack_math')) || 0;
    maxStreak = parseInt(localStorage.getItem('oe_max_streak_math')) || 0;
    favoriteComponents = JSON.parse(localStorage.getItem('oe_fav_math')) || [];
    errorHistory = JSON.parse(localStorage.getItem('oe_error_history_math')) || [];
    unlockedBadges = JSON.parse(localStorage.getItem('oe_unlocked_badges_math')) || [];
    
    document.documentElement.classList.add('dark');
    
    const totalPointsEl = document.getElementById('total-points');
    if (totalPointsEl) totalPointsEl.innerText = totalPoints;
    updateLevelAndTitle();
}