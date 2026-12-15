// Bloc INFORMATIQUE : 10 questions.
// Pour ajouter un autre bloc, crée un fichier identique (ex: questions-pays.js)
// avec une variable différente et ajoute-la dans BLOCS (voir quiz.js).
const QUESTIONS_INFORMATIQUE = [
  {
    question: "Que signifie le sigle HTML ?",
    choix: ["HyperText Markup Language", "High Tech Modern Language", "HyperTransfer Markup Link", "Home Tool Markup Language"],
    reponse: 0,
    explication: "HTML = HyperText Markup Language, le langage de balisage qui structure les pages web."
  },
  {
    question: "Quel langage sert à mettre en forme une page web (couleurs, mises en page) ?",
    choix: ["SQL", "CSS", "PHP", "Python"],
    reponse: 1,
    explication: "CSS (Cascading Style Sheets) gère l'apparence des éléments HTML."
  },
  {
    question: "Que signifie « RAM » ?",
    choix: ["Read Access Memory", "Random Access Memory", "Rapid Allocation Module", "Run Active Memory"],
    reponse: 1,
    explication: "La RAM (mémoire vive) stocke temporairement les données utilisées par les programmes en cours."
  },
  {
    question: "Quel protocole sécurise les échanges entre ton navigateur et un site ?",
    choix: ["FTP", "HTTP", "HTTPS", "SMTP"],
    reponse: 2,
    explication: "HTTPS chiffre la communication (TLS) ; le « S » signifie Secure."
  },
  {
    question: "Quelle est l'adresse IP locale la plus courante pour « localhost » ?",
    choix: ["192.168.0.1", "10.0.0.1", "127.0.0.1", "8.8.8.8"],
    reponse: 2,
    explication: "127.0.0.1 désigne la machine locale elle-même (boucle locale)."
  },
  {
    question: "Quel système d'exploitation est basé sur le noyau Linux ?",
    choix: ["Debian", "Windows 11", "macOS", "iOS"],
    reponse: 0,
    explication: "Debian est une distribution GNU/Linux, tout comme Ubuntu."
  },
  {
    question: "En JavaScript, quel mot-clé déclare une variable modifiable ?",
    choix: ["const", "let", "fixed", "static"],
    reponse: 1,
    explication: "`let` déclare une variable réassignable ; `const` une constante."
  },
  {
    question: "Que fait la commande SQL SELECT ?",
    choix: ["Supprime des données", "Ajoute une table", "Lit des données", "Crée un utilisateur"],
    reponse: 2,
    explication: "SELECT interroge la base et retourne les lignes demandées."
  },
  {
    question: "Combien y a-t-il de bits dans un octet ?",
    choix: ["4", "8", "16", "32"],
    reponse: 1,
    explication: "1 octet = 8 bits."
  },
  {
    question: "Quel outil permet de gérer les versions d'un projet en équipe ?",
    choix: ["Git", "Excel", "Photoshop", "Bluetooth"],
    reponse: 0,
    explication: "Git suit l'historique du code ; GitHub héberge les dépôts en ligne."
  }
];
