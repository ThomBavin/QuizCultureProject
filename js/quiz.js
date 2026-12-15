// Moteur de quiz — HTML/CSS/JS pur, sans base de données.
// Score et classement stockés dans localStorage.

const BLOCS = {
  informatique: { titre: "Informatique", questions: QUESTIONS_INFORMATIQUE }
  // pays: { titre: "Pays", questions: QUESTIONS_PAYS },   <- à ajouter plus tard
};

const DUREE_CHRONO = 90;      // secondes (comme le badge "Chrono 90s")
const NB_QUESTIONS = 10;
const CLE_CLASSEMENT = "quizculture_classement";

// --- Éléments du DOM ---
const zoneQuiz = document.getElementById("quiz");
const ecranAccueil = document.getElementById("quiz-accueil");
const ecranJeu = document.getElementById("quiz-jeu");
const ecranFin = document.getElementById("quiz-fin");
const elQuestion = document.getElementById("quiz-question");
const elChoix = document.getElementById("quiz-choix");
const elProgression = document.getElementById("quiz-progression");
const elBarre = document.getElementById("quiz-barre");
const elChrono = document.getElementById("quiz-chrono");
const elExplication = document.getElementById("quiz-explication");
const btnSuivant = document.getElementById("quiz-suivant");
const elScore = document.getElementById("quiz-score");
const elMessage = document.getElementById("quiz-message");
const elClassement = document.getElementById("quiz-classement");
const badgeChrono = document.querySelector(".badge-chrono");

// --- État ---
let questions = [];
let indexQuestion = 0;
let score = 0;
let tempsRestant = DUREE_CHRONO;
let minuteur = null;
let blocActuel = "";
let verrouille = false;

// Mélange Fisher-Yates
function melanger(tableau) {
  const copie = [...tableau];
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

function afficherEcran(ecran) {
  [ecranAccueil, ecranJeu, ecranFin].forEach(e => e.hidden = true);
  ecran.hidden = false;
}

// --- Démarrage ---
function demarrerQuiz(cleBloc) {
  const bloc = BLOCS[cleBloc];
  if (!bloc) return;
  blocActuel = cleBloc;
  questions = melanger(bloc.questions).slice(0, NB_QUESTIONS);
  indexQuestion = 0;
  score = 0;
  tempsRestant = DUREE_CHRONO;
  afficherEcran(ecranJeu);
  afficherChrono();
  lancerChrono();
  afficherQuestion();
}

function lancerChrono() {
  clearInterval(minuteur);
  minuteur = setInterval(() => {
    tempsRestant--;
    afficherChrono();
    if (tempsRestant <= 0) terminerQuiz(true);
  }, 1000);
}

function afficherChrono() {
  const texte = tempsRestant + "s";
  elChrono.textContent = texte;
  elChrono.classList.toggle("urgent", tempsRestant <= 15);
  if (badgeChrono) badgeChrono.textContent = "Chrono " + texte;
}

// --- Questions ---
function afficherQuestion() {
  verrouille = false;
  const q = questions[indexQuestion];
  elQuestion.textContent = q.question;
  elProgression.textContent = `Question ${indexQuestion + 1} / ${questions.length}`;
  elBarre.style.width = (indexQuestion / questions.length) * 100 + "%";
  elExplication.hidden = true;
  elExplication.textContent = "";
  btnSuivant.hidden = true;
  elChoix.innerHTML = "";

  q.choix.forEach((texte, i) => {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.className = "quiz-choix-btn";
    bouton.textContent = texte;
    bouton.addEventListener("click", () => repondre(i, bouton));
    elChoix.appendChild(bouton);
  });
}

function repondre(i, bouton) {
  if (verrouille) return;
  verrouille = true;
  const q = questions[indexQuestion];
  const boutons = elChoix.querySelectorAll(".quiz-choix-btn");

  boutons.forEach(b => b.disabled = true);
  boutons[q.reponse].classList.add("correct");

  if (i === q.reponse) {
    score++;
  } else {
    bouton.classList.add("faux");
  }

  elExplication.textContent = q.explication;
  elExplication.hidden = false;
  btnSuivant.textContent = indexQuestion === questions.length - 1 ? "Voir mon score" : "Question suivante";
  btnSuivant.hidden = false;
  btnSuivant.focus();
}

btnSuivant.addEventListener("click", () => {
  if (indexQuestion < questions.length - 1) {
    indexQuestion++;
    afficherQuestion();
  } else {
    terminerQuiz(false);
  }
});

// --- Fin & classement ---
function terminerQuiz(tempsEcoule) {
  clearInterval(minuteur);
  elBarre.style.width = "100%";
  elScore.textContent = `${score} / ${questions.length}`;

  let msg;
  if (tempsEcoule) msg = "⏱️ Temps écoulé !";
  else if (score === questions.length) msg = "🏆 Parfait, bravo !";
  else if (score >= questions.length * 0.7) msg = "👏 Très bien joué !";
  else if (score >= questions.length * 0.4) msg = "👍 Pas mal, tu peux encore progresser.";
  else msg = "📚 Courage, retente ta chance !";
  elMessage.textContent = msg;

  afficherEcran(ecranFin);
  afficherClassement();
}

function lireClassement() {
  try {
    return JSON.parse(localStorage.getItem(CLE_CLASSEMENT)) || [];
  } catch (e) {
    return [];
  }
}

function enregistrerScore(pseudo) {
  const classement = lireClassement();
  classement.push({
    pseudo: pseudo.trim() || "Anonyme",
    bloc: BLOCS[blocActuel].titre,
    score: score,
    temps: DUREE_CHRONO - Math.max(tempsRestant, 0),
    date: new Date().toLocaleDateString("fr-FR")
  });
  // meilleur score d'abord, puis le plus rapide
  classement.sort((a, b) => b.score - a.score || a.temps - b.temps);
  localStorage.setItem(CLE_CLASSEMENT, JSON.stringify(classement.slice(0, 10)));
}

function afficherClassement() {
  elClassement.innerHTML = "";
  const classement = lireClassement();
  if (classement.length === 0) {
    elClassement.innerHTML = "<li>Aucun score enregistré pour l'instant.</li>";
    return;
  }
  classement.forEach(ligne => {
    const li = document.createElement("li");
    li.textContent = `${ligne.pseudo} — ${ligne.bloc} : ${ligne.score}/${NB_QUESTIONS} en ${ligne.temps}s (${ligne.date})`;
    elClassement.appendChild(li);
  });
}

document.getElementById("quiz-form-score").addEventListener("submit", e => {
  e.preventDefault();
  const champ = document.getElementById("quiz-pseudo");
  enregistrerScore(champ.value);
  champ.value = "";
  afficherClassement();
  e.target.querySelector("button").disabled = true;
});

document.getElementById("quiz-rejouer").addEventListener("click", () => {
  document.querySelector("#quiz-form-score button").disabled = false;
  demarrerQuiz(blocActuel);
});

document.getElementById("quiz-accueil-retour").addEventListener("click", () => {
  clearInterval(minuteur);
  tempsRestant = DUREE_CHRONO;
  if (badgeChrono) badgeChrono.textContent = "Chrono 90s";
  document.querySelector("#quiz-form-score button").disabled = false;
  afficherEcran(ecranAccueil);
});

// Boutons de choix de bloc (data-bloc="informatique")
document.querySelectorAll("[data-bloc]").forEach(btn => {
  btn.addEventListener("click", () => demarrerQuiz(btn.dataset.bloc));
});

afficherEcran(ecranAccueil);


const toggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    // 1. Appliquer le thème sauvegardé (ou la préférence du système) au chargement
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      body.classList.add('dark-mode');
      toggleBtn.textContent = '☀️ Clair';
    }

    // 2. Basculer au clic et sauvegarder le choix
    toggleBtn.addEventListener('click', () => {
      body.classList.toggle('dark-mode');
      const isDark = body.classList.contains('dark-mode');

      toggleBtn.textContent = isDark ? '☀️ Clair' : '🌙 Sombre';
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });