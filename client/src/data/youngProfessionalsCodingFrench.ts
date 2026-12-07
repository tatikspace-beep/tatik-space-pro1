import type { AgeGroupId } from "./youngProfessionalsCurriculum";

type CodingActivityCopy = {
  title: string;
  goal: string;
  task: string;
  hint: string;
};

export const CODING_ACTIVITY_FR: Record<
  AgeGroupId,
  readonly CodingActivityCopy[]
> = {
  "5-7": [
    {
      title: "Le robot à flèches",
      goal: "Séquences et instructions",
      task: "Dessine une grille de 4 × 4 cases. Choisis une peluche comme robot et un autre jouet comme objectif. Prépare des flèches pour avancer, tourner à droite et à gauche, puis construis et teste un parcours.",
      hint: "Donne une instruction à la fois. Si le robot se trompe, ne change qu'une seule flèche.",
    },
    {
      title: "Le sol est en lave",
      goal: "Planification et correction",
      task: "Observe la grille avec les cases de lave. Programme un parcours sûr jusqu'à l'étoile, puis essaie une autre séquence et corrige-la sans toucher la lave.",
      hint: "Suis le bord gauche vers le haut, puis traverse le bord supérieur.",
    },
    {
      title: "Une histoire en trois commandes",
      goal: "Ordre des actions",
      task: "Choisis un personnage et raconte ce qu'il fait au début, au milieu et à la fin. Représente les trois actions par des dessins ou des blocs ScratchJr.",
      hint: "Déplace une action et vérifie comment l'histoire change.",
    },
    {
      title: "Le personnage bouge",
      goal: "Événement de démarrage et mouvement",
      task: "Dans ScratchJr, choisis un arrière-plan et un personnage. Ajoute un bloc de démarrage et des blocs de mouvement pour l'approcher d'un objet.",
      hint: "Commence par quelques pas et observe la position finale.",
    },
    {
      title: "Répète la danse",
      goal: "Répétition",
      task: "Crée une danse avec deux mouvements différents. Utilise le bloc Répéter pour exécuter la séquence trois fois, puis compare-la à la version sans boucle.",
      hint: "Place dans Répéter uniquement les mouvements que tu veux refaire.",
    },
    {
      title: "La course des tortues",
      goal: "Comparer des paramètres",
      task: "Choisis deux personnages et prépare une petite course. Modifie la distance parcourue par chacun et observe lequel arrive en premier.",
      hint: "Ne change qu'un nombre à la fois pour comprendre son effet.",
    },
    {
      title: "Grand, petit, invisible",
      goal: "Apparence et séquence",
      task: "Change la taille d'un personnage : petit, grand, puis à nouveau petit. Ajoute une pause entre les actions.",
      hint: "Vérifie que la séquence recommence depuis le début à chaque fois.",
    },
    {
      title: "Étoiles sonores",
      goal: "Événements au toucher",
      task: "Ajoute trois étoiles à la scène. Programme chacune pour qu'elle réagisse au toucher par un son ou un mouvement différent.",
      hint: "Teste chaque étoile séparément avant de les essayer toutes ensemble.",
    },
    {
      title: "Une rencontre dans l'espace",
      goal: "Événements et interaction",
      task: "Fais avancer une fusée vers une planète. Quand les deux personnages se rencontrent, fais tourner la planète ou affiche un message.",
      hint: "Fais d'abord fonctionner la rencontre, puis ajoute l'effet.",
    },
    {
      title: "Le message coloré",
      goal: "Communication entre personnages",
      task: "Fais envoyer un message coloré par un personnage et programme un deuxième personnage pour qu'il réagisse à sa réception.",
      hint: "L'envoi et la réception doivent utiliser la même couleur.",
    },
    {
      title: "Une porte, deux scènes",
      goal: "Séquence narrative",
      task: "Crée deux pages. Sur la première, le personnage atteint une porte. Sur la deuxième, il entre dans une nouvelle pièce et dit bonjour.",
      hint: "Décide d'abord ce qui doit se passer avant de passer à la deuxième page.",
    },
    {
      title: "La voix du personnage",
      goal: "Audio et narration",
      task: "Enregistre une courte phrase pour un personnage et place-la au bon moment de l'histoire. Demande à un adulte de t'aider avec l'autorisation du micro.",
      hint: "Enregistre une phrase simple ; ne donne pas ton nom complet ni d'informations personnelles.",
    },
    {
      title: "Des poissons en mouvement",
      goal: "Boucles continues",
      task: "Crée un aquarium avec deux poissons qui se déplacent en répétant une séquence. Ajoute un moyen simple d'arrêter ou de relancer la scène.",
      hint: "Utilise une boucle sans fin uniquement pour une action qui doit continuer.",
    },
    {
      title: "Le labyrinthe bienveillant",
      goal: "Précision et débogage",
      task: "Dessine un labyrinthe avec quelques couloirs. Programme le personnage pour atteindre la sortie, teste le parcours et corrige les pas qui le font heurter un mur.",
      hint: "S'il se bloque, reviens au dernier point correct et modifie la commande suivante.",
    },
    {
      title: "Attrape l'étoile",
      goal: "Concevoir une règle de jeu",
      task: "Crée un jeu simple : le personnage se dirige vers une étoile et célèbre quand il la touche. Teste la règle plusieurs fois.",
      hint: "Crée une règle à la fois : le mouvement, la rencontre avec l'étoile, puis la célébration.",
    },
    {
      title: "Projet : mon jeu",
      goal: "Conception et test",
      task: "Dessine un écran de jeu avec un héros, un objectif et deux objets. Construis la scène, essaie de jouer et explique à un adulte comment gagner.",
      hint: "Les jeunes enfants doivent réaliser cette activité avec un adulte.",
    },
  ],
  "8-10": [
    {
      title: "Explorer les coordonnées",
      goal: "Coordonnées X et Y",
      task: "Dans Scratch, crée un sprite et place-le au centre, puis dans chacun des quatre coins à l'aide des coordonnées. Étiquette chaque position.",
      hint: "Change une coordonnée à la fois et observe dans quelle direction le sprite se déplace.",
    },
    {
      title: "Une animation fluide",
      goal: "Boucles et costumes",
      task: "Alterne deux costumes d'un sprite dans une boucle et ajoute une courte pause. Ajuste le délai jusqu'à ce que le mouvement semble naturel.",
      hint: "Sans pause, la boucle peut aller trop vite pour être visible.",
    },
    {
      title: "Commandes au clavier",
      goal: "Événements et entrées",
      task: "Crée un personnage contrôlé avec les flèches du clavier. Ajoute des limites pour qu'il ne sorte pas de l'écran.",
      hint: "Teste d'abord une direction, puis applique la même idée aux autres.",
    },
    {
      title: "Le mur invisible",
      goal: "Conditions",
      task: "Dessine un labyrinthe coloré. Si le personnage touche un mur, renvoie-le à l'endroit précédent ou au point de départ.",
      hint: "Teste la détection des collisions avant de terminer tout le labyrinthe.",
    },
    {
      title: "Un bouton d'effets",
      goal: "Événements et apparence",
      task: "Ajoute un bouton qui change la couleur et la taille d'un sprite lorsqu'on clique dessus. Ajoute un deuxième clic pour rétablir son apparence.",
      hint: "Réinitialise les effets au démarrage du projet.",
    },
    {
      title: "Le personnage pose une question",
      goal: "Entrées et réponses",
      task: "Fais demander au personnage quel animal est préféré et utilise la réponse pour créer une phrase. Pour les essais, utilise uniquement des réponses inventées.",
      hint: "Ne recueille pas de vrais noms, coordonnées ou informations personnelles.",
    },
    {
      title: "Des points pour la pomme",
      goal: "Variables",
      task: "Crée une variable Points qui commence à zéro et augmente quand le joueur touche une pomme. Ajoute un écran de fin lorsque le score atteint cinq.",
      hint: "Remets le score à zéro lorsque le jeu recommence.",
    },
    {
      title: "Le chronomètre du jeu",
      goal: "Temps et conditions",
      task: "Ajoute un compte à rebours de 30 secondes. À la fin, arrête le mouvement et affiche le score.",
      hint: "Lance le chronomètre au démarrage, pas seulement lorsque le message final apparaît.",
    },
    {
      title: "Des clones qui tombent",
      goal: "Répétition et objets",
      task: "Fais apparaître des copies de petites étoiles en haut de l'écran à intervalles réguliers. Supprime chaque étoile lorsqu'elle atteint le bas.",
      hint: "Supprime les copies qui ne sont plus visibles pour éviter d'encombrer le jeu.",
    },
    {
      title: "Un quiz en deux questions",
      goal: "Messages et conditions",
      task: "Crée un quiz avec deux questions à choix multiples. Affiche une réponse différente selon que le choix est correct ou non, puis mets à jour le score.",
      hint: "Invente les questions et ne demande pas d'informations personnelles au joueur.",
    },
    {
      title: "Des messages entre sprites",
      goal: "Coordonner des événements",
      task: "Fais envoyer un message par un sprite lorsqu'il atteint l'objectif ; un autre sprite doit réagir en affichant une phrase.",
      hint: "Choisis des noms de messages clairs et vérifie que l'envoi et la réception correspondent.",
    },
    {
      title: "Un son au bon moment",
      goal: "Événements et séquence",
      task: "Ajoute un son au démarrage et un autre à la fin du jeu, mais aucun pendant le déplacement. Vérifie que les événements sont distincts.",
      hint: "Utilise les sons de la bibliothèque de l'application ou des enregistrements autorisés par un adulte.",
    },
    {
      title: "Le labyrinthe à niveaux",
      goal: "Conception modulaire",
      task: "Crée deux niveaux de difficulté croissante. Quand le joueur atteint la sortie du premier, passe au deuxième.",
      hint: "Replace le personnage à sa position de départ dans chaque niveau.",
    },
    {
      title: "Détective des bugs",
      goal: "Débogage",
      task: "Duplique un petit projet et introduis un bug sans danger, par exemple un score qui augmente deux fois. Trouve et corrige le bloc responsable.",
      hint: "Observe le comportement, formule une hypothèse et teste une seule modification à la fois.",
    },
    {
      title: "Projet : attraper des objets",
      goal: "Combiner des notions",
      task: "Construis un jeu avec des commandes, des objets à ramasser, un score et une condition de fin. Écris les règles et demande à quelqu'un de le tester.",
      hint: "Commence par une version minimale qui fonctionne ; ajoute les effets ensuite.",
    },
    {
      title: "Projet : version 2",
      goal: "Tests et améliorations",
      task: "Demande à une personne de tester le jeu. Note un problème, corrige-le et compare la première version à la version mise à jour.",
      hint: "Demande un avis sur le jeu ; ne recueille pas les informations personnelles de la personne qui le teste.",
    },
  ],
  "11-13": [
    {
      title: "Entrée et sortie",
      goal: "Variables et conversions",
      task: "Écris un programme Python qui demande un nombre et affiche son double et son triple. Gère les entrées numériques et teste aussi une entrée invalide.",
      hint: "input() renvoie du texte : convertis la valeur et gère ValueError.",
    },
    {
      title: "Convertisseur d'unités",
      goal: "Opérateurs et fonctions",
      task: "Crée une fonction qui convertit des kilomètres en mètres et une autre qui convertit des minutes en secondes. Ajoute trois tests avec les résultats attendus.",
      hint: "Donne un nom explicite à chaque fonction et renvoie le résultat.",
    },
    {
      title: "Turtle : polygones",
      goal: "Boucles et angles",
      task: "Utilise turtle et une boucle for pour dessiner un triangle, un carré et un hexagone. Réutilise une fonction qui reçoit le nombre de côtés.",
      hint: "L'angle extérieur est égal à 360 divisé par le nombre de côtés.",
    },
    {
      title: "Une liste de courses inventée",
      goal: "Listes et indexation",
      task: "Crée une liste de cinq produits inventés. Ajoute un élément, supprime-en un et affiche le premier et le dernier.",
      hint: "Vérifie la longueur de la liste avant d'accéder à un index.",
    },
    {
      title: "Devine le nombre",
      goal: "Boucles et conditions",
      task: "Génère un nombre aléatoire entre 1 et 20 et demande des essais jusqu'à ce qu'il soit trouvé. Indique si chaque proposition est trop élevée ou trop basse.",
      hint: "Limite le nombre d'essais et prévois un message de sortie clair.",
    },
    {
      title: "Pierre, feuille, ciseaux",
      goal: "Choix et logique",
      task: "Laisse l'utilisateur choisir un coup, génère celui de l'ordinateur et détermine s'il y a égalité ou qui gagne. Teste toutes les combinaisons.",
      hint: "Vérifie d'abord l'égalité, puis les trois conditions de victoire.",
    },
    {
      title: "Une fonction de comptage",
      goal: "Fonctions et agrégations",
      task: "Écris une fonction qui reçoit une liste de nombres et renvoie le minimum, le maximum et la moyenne. Vérifie les listes vides et les décimales.",
      hint: "Ne divise pas par zéro lorsque la liste est vide.",
    },
    {
      title: "Un dictionnaire de scores",
      goal: "Dictionnaires et mises à jour",
      task: "Crée un dictionnaire avec des noms d'équipes inventés et leurs scores. Mets un score à jour et affiche l'équipe qui a le plus de points.",
      hint: "Utilise des noms fictifs, pas ceux de tes camarades.",
    },
    {
      title: "Rechercher un élément",
      goal: "Recherche linéaire",
      task: "Écris une fonction qui recherche une valeur dans une liste et renvoie sa position ou un message si elle est absente. Teste le premier élément, le dernier et une valeur introuvable.",
      hint: "Décide ce que la fonction doit renvoyer avant de l'écrire.",
    },
    {
      title: "Trier sans sort()",
      goal: "Algorithmes de tri",
      task: "Trie une courte liste de nombres avec un algorithme simple de ton choix. Affiche la liste après chaque étape pour observer les changements.",
      hint: "Utilise peu de valeurs et note la règle de l'algorithme.",
    },
    {
      title: "Lire un CSV",
      goal: "Fichiers et lignes structurées",
      task: "Crée à la main un CSV avec des données de livres inventées. Lis ses lignes avec le module csv de Python et affiche les titres et le nombre de pages. N'utilise pas de données personnelles.",
      hint: 'Utilise newline="" et le module csv au lieu de découper le texte manuellement.',
    },
    {
      title: "Un petit quiz",
      goal: "Structures de données et score",
      task: "Enregistre trois questions dans une liste de dictionnaires, affiche les choix et calcule le score final. Ajoute une explication pour la bonne réponse.",
      hint: "Sépare le texte de la question, les choix et la réponse attendue.",
    },
    {
      title: "Déboguer avec une hypothèse",
      goal: "Tests et débogage",
      task: "Écris trois tests simples pour une fonction qui calcule une moyenne. Introduis volontairement un bug de cas limite, puis corrige-le à partir du message du test.",
      hint: "Reproduis l'erreur avec le plus petit exemple possible.",
    },
    {
      title: "Compteur de mots",
      goal: "Chaînes et dictionnaires",
      task: "Analyse une phrase inventée, normalise les majuscules et la ponctuation, puis compte combien de fois chaque mot apparaît.",
      hint: "N'entre pas de texte privé et ne copie pas les messages d'autres personnes.",
    },
    {
      title: "Projet : aventure à choix",
      goal: "Assembler un programme",
      task: "Crée une histoire textuelle avec trois choix, un inventaire et au moins deux fins. Dessine le diagramme des choix avant de programmer.",
      hint: "Utilise de petites fonctions pour les scènes et vérifie que chaque choix mène à une fin.",
    },
    {
      title: "Projet : améliorer le code",
      goal: "Refactorisation et présentation",
      task: "Organise l'aventure en fonctions, ajoute des instructions et teste chaque parcours. Présente un choix de conception et un bug que tu as corrigé.",
      hint: "Garde une copie fonctionnelle avant de modifier le code.",
    },
  ],
  "14-17": [
    {
      title: "Python : types et conversions",
      goal: "Types, entrées et validation",
      task: "Écris un outil en ligne de commande pour convertir des unités de mesure. Valide les entrées non numériques et hors limites ; sépare la conversion de l'interface en fonctions.",
      hint: "Les fonctions de conversion devraient être pures et disposer de tests indépendants.",
    },
    {
      title: "Fonctions avec contrat",
      goal: "Interfaces et tests",
      task: "Implémente des fonctions pour calculer la moyenne et la médiane. Définis le comportement pour les entrées vides, les décimales et les valeurs invalides, puis ajoute des tests unitaires.",
      hint: "Rends explicites les préconditions, le type renvoyé et les exceptions possibles.",
    },
    {
      title: "Collections et complexité",
      goal: "Listes, tuples et dictionnaires",
      task: "Résous le même problème de comptage avec une liste et un dictionnaire. Compare leur lisibilité et le travail nécessaire sur des jeux de données synthétiques de plus en plus grands.",
      hint: "Choisis une structure en fonction des opérations les plus fréquentes du programme.",
    },
    {
      title: "Analyseur de texte",
      goal: "Chaînes et entrées non fiables",
      task: "Crée un analyseur pour des lignes dans un format que tu définis. Gère les lignes incomplètes, les espaces et les séparateurs inattendus sans arrêter tout le programme.",
      hint: "Valide chaque champ avant de l'utiliser et renvoie des erreurs compréhensibles.",
    },
    {
      title: "Recherche et tri",
      goal: "Algorithmes et complexité",
      task: "Implémente une recherche linéaire et une recherche binaire sur des données triées. Vérifie les entrées vides, les valeurs absentes et les doublons ; compare le nombre de comparaisons.",
      hint: "La recherche binaire nécessite que les données soient déjà triées.",
    },
    {
      title: "Lire et écrire un CSV",
      goal: "Entrées-sorties de fichiers robustes",
      task: "Lis un CSV synthétique, valide ses en-têtes et ses valeurs, calcule un résumé et écris-le dans un nouveau fichier. Ne remplace pas l'original.",
      hint: "Utilise pathlib et csv ; gère les fichiers manquants et les lignes mal formées.",
    },
    {
      title: "Gérer les erreurs clairement",
      goal: "Exceptions et journalisation",
      task: "Gère explicitement un fichier absent, un format incorrect et une entrée invalide. Consigne un message utile sans masquer les exceptions inattendues.",
      hint: "N'utilise pas un except général qui transforme chaque erreur en réussite.",
    },
    {
      title: "Modules et paquets",
      goal: "Organiser le code",
      task: "Sépare un petit programme en modules pour la logique, les entrées-sorties et l'interface en ligne de commande. Définis un point d'entrée et vérifie les imports depuis le dossier du projet.",
      hint: "Évite de lancer des opérations ou de lire des fichiers pendant un import.",
    },
    {
      title: "Des classes avec des responsabilités",
      goal: "Programmation orientée objet essentielle",
      task: "Modélise une bibliothèque imaginaire avec les classes Book et Catalog. Ajoute une recherche et un emprunt, puis teste les cas d'un livre disponible et déjà emprunté.",
      hint: "Utilise des objets uniquement s'ils simplifient l'état et le comportement ; évite les classes décoratives.",
    },
    {
      title: "Tests automatisés",
      goal: "Tests unitaires et cas limites",
      task: "Écris des tests pytest pour une fonction qui normalise des données. Inclus des valeurs valides, vides et mal formées, avec un résultat attendu pour chacune.",
      hint: "Un test doit vérifier le comportement observable, pas les détails internes.",
    },
    {
      title: "Utiliser une API publique en toute sécurité",
      goal: "HTTP et JSON",
      task: "Interroge un point d'accès public documenté, valide le statut et le schéma de la réponse, et n'affiche que des champs non personnels. Respecte les limites et les conditions du service.",
      hint: "Ne mets pas de clés secrètes dans le code et n'envoie pas de données personnelles ; demande la supervision d'un adulte.",
    },
    {
      title: "Des requêtes résilientes",
      goal: "Délais d'attente et réponses en échec",
      task: "Ajoute des délais d'attente, la gestion des statuts HTTP et la validation des champs à un client pédagogique. Teste une réponse vide et une requête inaccessible.",
      hint: "Ne relance pas les requêtes sans limite et n'ignore pas les erreurs réseau.",
    },
    {
      title: "SQL paramétré",
      goal: "Requêtes et sécurité des données",
      task: "Crée une base de données SQLite locale avec des données inventées. Écris des requêtes SELECT et des filtres paramétrés, puis vérifie les résultats avec des tests.",
      hint: "Ne construis pas de requêtes en concaténant des valeurs fournies par l'utilisateur.",
    },
    {
      title: "Un petit outil en ligne de commande",
      goal: "Arguments et facilité d'utilisation",
      task: "Crée un outil en ligne de commande qui accepte le chemin d'un CSV et la colonne à analyser. Affiche l'aide, valide les arguments et renvoie des codes de sortie adaptés.",
      hint: "Utilise argparse et des messages courts ; n'affiche pas l'intégralité du jeu de données.",
    },
    {
      title: "Projet : analyseur de données local",
      goal: "Conception de bout en bout",
      task: "Crée un outil qui lit un CSV synthétique, valide les données, calcule des statistiques et enregistre les résultats et un graphique. Documente l'installation et les limites.",
      hint: "Sépare les entrées, les calculs et les sorties, et teste les transformations.",
    },
    {
      title: "Projet : revue professionnelle",
      goal: "Qualité, documentation et démonstration",
      task: "Passe le projet en revue : ajoute un README, des tests de cas limites et un exemple reproductible. Présente tes choix techniques et une limite encore présente.",
      hint: "Utilise uniquement des données fictives ou des données publiques dont la licence est vérifiée.",
    },
  ],
};
