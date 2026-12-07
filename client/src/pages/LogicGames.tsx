import { useEffect, useMemo, useState } from "react";
import { BrainCircuit, Clock3, RotateCcw, Sparkles, Trophy } from "lucide-react";
import { Link } from "wouter";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useLanguage } from "@/contexts/LanguageContext";

type AgeKey = "kids" | "youth" | "adult";

type ShapeName = "circle" | "square" | "triangle" | "diamond";
type ShapeTone = "blue" | "teal" | "amber" | "violet";

type ShapeMark = {
  shape: ShapeName;
  tone: ShapeTone;
  rotation?: number;
  filled?: boolean;
};

type VisualPuzzle = {
  cells: Array<ShapeMark | null>;
  answers: ShapeMark[];
  label: string;
};

type Question = {
  category: string;
  prompt: string;
  options: string[];
  correct: number;
  visual?: VisualPuzzle;
};

const content = {
  it: {
    title: "Pausa mentale",
    intro: "Fai una pausa con 12 sfide originali di logica, matrici visive, sequenze alfabetiche e ragionamento, ispirate al formato dei quiz classici associati a H. J. Eysenck.",
    learningPath: "Vuoi imparare creando? Scopri 128 esercizi guidati di programmazione e analisi dei dati, con sessioni da 10 minuti.",
    learningPathLink: "Esplora il percorso per giovani professionisti",
    label: "Allenamento cognitivo",
    ageLabel: "Fascia d'età",
    ages: [
      { value: "kids", label: "5–13 anni" },
      { value: "youth", label: "14–17 anni" },
      { value: "adult", label: "18+ anni" },
    ],
    start: "Inizia le 12 sfide",
    advancedTitle: "Vuoi una sfida più complessa?",
    advancedDescription: "Enigmi a più passaggi, codici e deduzioni, in un gioco separato con spiegazioni.",
    advancedLink: "Scopri Enigma: sfida avanzata",
    visualLabel: "Completa la matrice visiva",
    question: "Domanda",
    of: "di",
    choose: "Scegli una risposta",
    continue: "Continua",
    finish: "Vedi risultato",
    resultTitle: "Profilo della sessione",
    correct: "Risposte corrette",
    time: "Tempo",
    restart: "Gioca di nuovo",
    disclaimer: "Quesiti originali a scopo ludico-educativo, ispirati al formato dei quiz di ragionamento classici. Non sono test ufficiali di Eysenck, non misurano né stimano il QI e non costituiscono una valutazione diagnostica.",
    scoreLabels: ["Ottimo allenamento", "Buon risultato", "Ottimo punto di partenza"],
  },
  en: {
    title: "Mind break",
    intro: "Take a mindful break with 12 original challenges in logic, visual matrices, alphabet sequences and reasoning, inspired by classic quizzes associated with H. J. Eysenck.",
    learningPath: "Want to learn by creating? Explore 128 guided coding and data analysis activities, starting with 10-minute sessions.",
    learningPathLink: "Explore the young professionals path",
    label: "Cognitive workout",
    ageLabel: "Age range",
    ages: [
      { value: "kids", label: "Ages 5–13" },
      { value: "youth", label: "Ages 14–17" },
      { value: "adult", label: "Ages 18+" },
    ],
    start: "Start the 12 challenges",
    advancedTitle: "Ready for a tougher challenge?",
    advancedDescription: "Multi-step enigmas, codes, and deduction in a separate game with explanations.",
    advancedLink: "Explore Enigma: advanced challenge",
    visualLabel: "Complete the visual matrix",
    question: "Question",
    of: "of",
    choose: "Choose an answer",
    continue: "Continue",
    finish: "View result",
    resultTitle: "Session profile",
    correct: "Correct answers",
    time: "Time",
    restart: "Play again",
    disclaimer: "Original questions for education and play, inspired by the format of classic reasoning quizzes. They are not official Eysenck tests, do not measure or estimate IQ, and are not a diagnostic assessment.",
    scoreLabels: ["Excellent exercise", "Good result", "Strong starting point"],
  },
};

export const logicQuestions: Record<"it" | "en", Record<AgeKey, Question[]>> = {
  it: {
    kids: [
{ category: "Sequenze", prompt: "Quale numero viene dopo: 2, 4, 6, 8, ...?", options: ["9", "10", "12", "7"], correct: 1 },
{ category: "Classificazione", prompt: "Quale elemento non appartiene al gruppo: mela, banana, automobile, fragola?", options: ["Mela", "Banana", "Automobile", "Fragola"], correct: 2 },
{ category: "Analogie", prompt: "Il pesce vive nell'acqua: l'uccello vive principalmente nel...?", options: ["Cielo", "Sasso", "Acqua", "Libro"], correct: 0 },
{ category: "Ragionamento", prompt: "Luca ha 3 mele, ne dà 1 a Sara e ne trova 2. Quante ne ha?", options: ["2", "4", "5", "6"], correct: 1 },
{ category: "Pattern", prompt: "Completa lo schema: A, BB, CCC, ...", options: ["DDDD", "DD", "D", "CCCC"], correct: 0 },
{ category: "Deduzione", prompt: "Tutti i cani abbaiano. Fido è un cane. Cosa fa Fido?", options: ["Miagola", "Abbaia", "Vola", "Nuota"], correct: 1 },
{ category: "Spazio", prompt: "Quanti lati hanno due triangoli?", options: ["3", "4", "6", "8"], correct: 2 },
{ category: "Logica", prompt: "Se ieri fosse domani, oggi sarebbe venerdì. Che giorno è oggi?", options: ["Mercoledì", "Giovedì", "Venerdì", "Sabato"], correct: 0 },
{ category: "Sequenza alfabetica", prompt: "Completa la sequenza usando l'alfabeto internazionale A–Z: A, C, E, G, ...", options: ["H", "I", "J", "K"], correct: 1 },
{ category: "Matrice visiva", prompt: "Ogni riga alterna cerchio e triangolo. Quale figura completa la matrice?", options: ["A", "B", "C", "D"], correct: 0, visual: { label: "Matrice 3 per 3 con alternanza di cerchi blu e triangoli arancioni", cells: [{ shape: "circle", tone: "blue" }, { shape: "triangle", tone: "amber" }, { shape: "circle", tone: "blue" }, { shape: "triangle", tone: "amber" }, { shape: "circle", tone: "blue" }, { shape: "triangle", tone: "amber" }, { shape: "circle", tone: "blue" }, { shape: "triangle", tone: "amber" }, null], answers: [ { shape: "circle", tone: "blue" }, { shape: "square", tone: "teal" }, { shape: "triangle", tone: "amber" }, { shape: "diamond", tone: "violet" }, ] } },
{ category: "Matrice visiva", prompt: "Ogni riga e ogni colonna avanza di un quarto di giro. Quale orientamento completa l'ultima casella?", options: ["A", "B", "C", "D"], correct: 2, visual: { label: "Matrice di triangoli blu che ruotano di 90 gradi lungo righe e colonne", cells: [ { shape: "triangle", tone: "blue", rotation: 0 }, { shape: "triangle", tone: "blue", rotation: 90 }, { shape: "triangle", tone: "blue", rotation: 180 }, { shape: "triangle", tone: "blue", rotation: 90 }, { shape: "triangle", tone: "blue", rotation: 180 }, { shape: "triangle", tone: "blue", rotation: 270 }, { shape: "triangle", tone: "blue", rotation: 180 }, { shape: "triangle", tone: "blue", rotation: 270 }, null, ], answers: [ { shape: "triangle", tone: "blue", rotation: 90 }, { shape: "circle", tone: "teal" }, { shape: "triangle", tone: "blue", rotation: 0 }, { shape: "square", tone: "amber" }, ] } },
{ category: "Sequenze numeriche", prompt: "Quale numero completa la serie: 1, 3, 6, 10, ...?", options: ["12", "14", "15", "16"], correct: 2 },
    ],
    youth: [
{ category: "Numeri", prompt: "Quale numero completa la serie: 3, 6, 12, 24, ...?", options: ["36", "48", "30", "42"], correct: 1 },
{ category: "Analogie", prompt: "Termometro sta a temperatura come orologio sta a...?", options: ["Lancetta", "Tempo", "Polso", "Sveglia"], correct: 1 },
{ category: "Intruso", prompt: "Individua il termine estraneo: triangolo, quadrato, cerchio, cubo.", options: ["Triangolo", "Quadrato", "Cerchio", "Cubo"], correct: 3 },
{ category: "Deduzione", prompt: "Anna è più veloce di Giulia. Chiara è più lenta di Giulia. Chi è la più veloce?", options: ["Anna", "Giulia", "Chiara", "Tutte uguali"], correct: 0 },
{ category: "Alfabeto", prompt: "Quale lettera continua: A, C, E, G, ...?", options: ["H", "I", "L", "F"], correct: 1 },
{ category: "Operazioni", prompt: "Trova il numero mancante: 2 (10) 5 | 3 (12) 4 | 6 (? ) 3", options: ["9", "18", "15", "21"], correct: 1 },
{ category: "Corsa", prompt: "Se superi il secondo classificato, in quale posizione ti trovi?", options: ["Prima", "Seconda", "Terza", "Ultima"], correct: 1 },
{ category: "Spazio", prompt: "Quanti lati hanno in totale due triangoli e un quadrato?", options: ["8", "10", "12", "9"], correct: 1 },
{ category: "Sequenza alfanumerica", prompt: "Completa la sequenza nell'alfabeto A–Z: B, E, I, N, T, ... (dopo Z si ricomincia da A).", options: ["X", "Y", "A", "B"], correct: 2 },
{ category: "Matrice visiva", prompt: "Le figure avanzano di una posizione a ogni casella. La colonna centrale è sempre vuota. Quale figura manca?", options: ["A", "B", "C", "D"], correct: 0, visual: { label: "Matrice con cerchio pieno, quadrato vuoto, triangolo pieno e rombo", cells: [{ shape: "circle", tone: "blue" }, { shape: "square", tone: "teal", filled: false }, { shape: "triangle", tone: "amber" }, { shape: "square", tone: "teal" }, { shape: "triangle", tone: "amber", filled: false }, { shape: "diamond", tone: "violet" }, { shape: "triangle", tone: "amber" }, { shape: "diamond", tone: "violet", filled: false }, null], answers: [ { shape: "circle", tone: "blue" }, { shape: "circle", tone: "blue", filled: false }, { shape: "square", tone: "teal" }, { shape: "diamond", tone: "violet" }, ] } },
{ category: "Matrice visiva", prompt: "In ogni riga tutte le figure hanno lo stesso orientamento; ogni riga ruota di un quarto di giro. Quale figura completa la terza riga?", options: ["A", "B", "C", "D"], correct: 1, visual: { label: "Matrice con righe di cerchio, triangolo e quadrato orientati in modo uniforme", cells: [ { shape: "circle", tone: "blue", rotation: 0 }, { shape: "triangle", tone: "amber", rotation: 0 }, { shape: "square", tone: "teal", rotation: 0 }, { shape: "circle", tone: "blue", rotation: 90 }, { shape: "triangle", tone: "amber", rotation: 90 }, { shape: "square", tone: "teal", rotation: 90 }, { shape: "circle", tone: "blue", rotation: 180 }, { shape: "triangle", tone: "amber", rotation: 180 }, null, ], answers: [ { shape: "square", tone: "teal", rotation: 0 }, { shape: "square", tone: "teal", rotation: 180 }, { shape: "diamond", tone: "violet", rotation: 180 }, { shape: "square", tone: "teal", rotation: 90 }, ] } },
{ category: "Numeri alternati", prompt: "Quale numero completa la serie: 3, 6, 9, 18, 21, ...?", options: ["39", "42", "45", "48"], correct: 1 },
    ],
    adult: [
{ category: "Sequenze", prompt: "Quale numero completa: 2, 5, 11, 23, 47, ...?", options: ["94", "95", "89", "91"], correct: 1 },
{ category: "Analogie", prompt: "Acqua sta a tubatura come elettricità sta a...?", options: ["Lampadina", "Cavo", "Interruttore", "Centrale"], correct: 1 },
{ category: "Deduzione", prompt: "Se alcuni Bloop sono Razz e tutti i Razz sono Loo, cosa è certamente vero?", options: ["Tutti i Bloop sono Loo", "Alcuni Bloop sono sicuramente Loo", "Nessun Loo è Bloop", "Tutti i Loo sono Razz"], correct: 1 },
{ category: "Tempo", prompt: "Un orologio avanza di 4 minuti ogni ora. Alle 18:00 reali segnerà...?", options: ["18:20", "18:24", "17:36", "18:30"], correct: 1 },
{ category: "Intruso", prompt: "Individua il termine estraneo: epistemologia, ontologia, etica, fisiologia.", options: ["Epistemologia", "Ontologia", "Etica", "Fisiologia"], correct: 3 },
{ category: "Alfanumerico", prompt: "Quale lettera continua: Z, X, U, Q, L, ...?", options: ["F", "G", "H", "E"], correct: 0 },
{ category: "Spazio", prompt: "Un cubo dipinto viene tagliato in 27 cubetti. Quanti hanno due facce dipinte?", options: ["8", "12", "6", "16"], correct: 1 },
{ category: "Sintesi", prompt: "Se domani fosse ieri, oggi sarebbe lunedì. Che giorno è oggi?", options: ["Sabato", "Domenica", "Martedì", "Mercoledì"], correct: 0 },
{ category: "Sequenza alfabetica", prompt: "Completa la sequenza nell'alfabeto A–Z: Z, W, S, N, H, ...", options: ["D", "C", "B", "A"], correct: 3 },
{ category: "Matrice visiva", prompt: "In ogni riga le figure avanzano di una posizione; il riempimento alterna pieno, vuoto, pieno. Quale figura manca?", options: ["A", "B", "C", "D"], correct: 2, visual: { label: "Matrice con progressione di figure e riempimento alternato", cells: [{ shape: "circle", tone: "blue" }, { shape: "square", tone: "teal", filled: false }, { shape: "triangle", tone: "amber" }, { shape: "square", tone: "teal" }, { shape: "triangle", tone: "amber", filled: false }, { shape: "diamond", tone: "violet" }, { shape: "triangle", tone: "amber" }, { shape: "diamond", tone: "violet", filled: false }, null], answers: [ { shape: "circle", tone: "blue", filled: false }, { shape: "square", tone: "teal" }, { shape: "circle", tone: "blue" }, { shape: "triangle", tone: "amber" }, ] } },
{ category: "Matrice visiva", prompt: "Segui la progressione diagonale: cerchio, quadrato, triangolo, rombo. Quale figura continua?", options: ["A", "B", "C", "D"], correct: 0, visual: { label: "Matrice diagonale con cerchio, quadrato, triangolo e rombo in sequenza", cells: [{ shape: "circle", tone: "blue" }, { shape: "square", tone: "teal" }, { shape: "triangle", tone: "amber" }, { shape: "square", tone: "teal" }, { shape: "triangle", tone: "amber" }, { shape: "diamond", tone: "violet" }, { shape: "triangle", tone: "amber" }, { shape: "diamond", tone: "violet" }, null], answers: [ { shape: "circle", tone: "blue" }, { shape: "square", tone: "teal" }, { shape: "diamond", tone: "violet" }, { shape: "triangle", tone: "amber" }, ] } },
{ category: "Deduzione", prompt: "Tutti i M sono N. Nessun N è P. Alcuni Q sono M. Quale affermazione è certamente vera?", options: ["Tutti i Q sono N", "Alcuni Q non sono P", "Nessun Q è M", "Tutti i P sono M"], correct: 1 },
    ],
  },
  en: {
    kids: [
{ category: "Sequences", prompt: "What comes next: 2, 4, 6, 8, ...?", options: ["9", "10", "12", "7"], correct: 1 },
{ category: "Classification", prompt: "Which item does not belong: apple, banana, car, strawberry?", options: ["Apple", "Banana", "Car", "Strawberry"], correct: 2 },
{ category: "Analogies", prompt: "A fish lives in water. A bird mainly lives in...?", options: ["The sky", "A rock", "Water", "A book"], correct: 0 },
{ category: "Reasoning", prompt: "Luke has 3 apples, gives 1 to Sam and finds 2 more. How many does he have?", options: ["2", "4", "5", "6"], correct: 1 },
{ category: "Pattern", prompt: "Complete the pattern: A, BB, CCC, ...", options: ["DDDD", "DD", "D", "CCCC"], correct: 0 },
{ category: "Deduction", prompt: "All dogs bark. Fido is a dog. What does Fido do?", options: ["Meow", "Bark", "Fly", "Swim"], correct: 1 },
{ category: "Space", prompt: "How many sides do two triangles have?", options: ["3", "4", "6", "8"], correct: 2 },
{ category: "Logic", prompt: "If yesterday were tomorrow, today would be Friday. What day is today?", options: ["Wednesday", "Thursday", "Friday", "Saturday"], correct: 0 },
{ category: "Alphabet sequence", prompt: "Complete the sequence using the international A–Z alphabet: A, C, E, G, ...", options: ["H", "I", "J", "K"], correct: 1 },
{ category: "Visual matrix", prompt: "Each row alternates between a circle and a triangle. Which shape completes the matrix?", options: ["A", "B", "C", "D"], correct: 0, visual: { label: "Three by three matrix alternating blue circles and orange triangles", cells: [{ shape: "circle", tone: "blue" }, { shape: "triangle", tone: "amber" }, { shape: "circle", tone: "blue" }, { shape: "triangle", tone: "amber" }, { shape: "circle", tone: "blue" }, { shape: "triangle", tone: "amber" }, { shape: "circle", tone: "blue" }, { shape: "triangle", tone: "amber" }, null], answers: [ { shape: "circle", tone: "blue" }, { shape: "square", tone: "teal" }, { shape: "triangle", tone: "amber" }, { shape: "diamond", tone: "violet" }, ] } },
{ category: "Visual matrix", prompt: "Each row and column advances by a quarter turn. Which orientation completes the final cell?", options: ["A", "B", "C", "D"], correct: 2, visual: { label: "Matrix of blue triangles rotating 90 degrees along rows and columns", cells: [ { shape: "triangle", tone: "blue", rotation: 0 }, { shape: "triangle", tone: "blue", rotation: 90 }, { shape: "triangle", tone: "blue", rotation: 180 }, { shape: "triangle", tone: "blue", rotation: 90 }, { shape: "triangle", tone: "blue", rotation: 180 }, { shape: "triangle", tone: "blue", rotation: 270 }, { shape: "triangle", tone: "blue", rotation: 180 }, { shape: "triangle", tone: "blue", rotation: 270 }, null, ], answers: [ { shape: "triangle", tone: "blue", rotation: 90 }, { shape: "circle", tone: "teal" }, { shape: "triangle", tone: "blue", rotation: 0 }, { shape: "square", tone: "amber" }, ] } },
{ category: "Number sequences", prompt: "What completes the sequence: 1, 3, 6, 10, ...?", options: ["12", "14", "15", "16"], correct: 2 },
    ],
    youth: [
{ category: "Numbers", prompt: "What completes the sequence: 3, 6, 12, 24, ...?", options: ["36", "48", "30", "42"], correct: 1 },
{ category: "Analogies", prompt: "A thermometer is to temperature as a clock is to...?", options: ["Hand", "Time", "Wrist", "Alarm"], correct: 1 },
{ category: "Odd one out", prompt: "Find the odd term: triangle, square, circle, cube.", options: ["Triangle", "Square", "Circle", "Cube"], correct: 3 },
{ category: "Deduction", prompt: "Anna is faster than Julia. Claire is slower than Julia. Who is fastest?", options: ["Anna", "Julia", "Claire", "All equal"], correct: 0 },
{ category: "Alphabet", prompt: "What comes next: A, C, E, G, ...?", options: ["H", "I", "L", "F"], correct: 1 },
{ category: "Operations", prompt: "Find the missing number: 2 (10) 5 | 3 (12) 4 | 6 (? ) 3", options: ["9", "18", "15", "21"], correct: 1 },
{ category: "Race", prompt: "If you pass the runner in second place, what place are you in?", options: ["First", "Second", "Third", "Last"], correct: 1 },
{ category: "Space", prompt: "How many sides do two triangles and one square have in total?", options: ["8", "10", "12", "9"], correct: 1 },
{ category: "Alphanumeric sequence", prompt: "Complete the A–Z sequence: B, E, I, N, T, ... (after Z, start again at A).", options: ["X", "Y", "A", "B"], correct: 2 },
{ category: "Visual matrix", prompt: "Shapes move forward one position in each cell. The middle column is always outlined. Which shape is missing?", options: ["A", "B", "C", "D"], correct: 0, visual: { label: "Matrix with solid circle, outlined square, solid triangle and diamond", cells: [{ shape: "circle", tone: "blue" }, { shape: "square", tone: "teal", filled: false }, { shape: "triangle", tone: "amber" }, { shape: "square", tone: "teal" }, { shape: "triangle", tone: "amber", filled: false }, { shape: "diamond", tone: "violet" }, { shape: "triangle", tone: "amber" }, { shape: "diamond", tone: "violet", filled: false }, null], answers: [ { shape: "circle", tone: "blue" }, { shape: "circle", tone: "blue", filled: false }, { shape: "square", tone: "teal" }, { shape: "diamond", tone: "violet" }, ] } },
{ category: "Visual matrix", prompt: "All shapes in a row share the same orientation; each new row turns by a quarter turn. Which shape completes row three?", options: ["A", "B", "C", "D"], correct: 1, visual: { label: "Matrix with rows of circles, triangles and squares at matching orientations", cells: [ { shape: "circle", tone: "blue", rotation: 0 }, { shape: "triangle", tone: "amber", rotation: 0 }, { shape: "square", tone: "teal", rotation: 0 }, { shape: "circle", tone: "blue", rotation: 90 }, { shape: "triangle", tone: "amber", rotation: 90 }, { shape: "square", tone: "teal", rotation: 90 }, { shape: "circle", tone: "blue", rotation: 180 }, { shape: "triangle", tone: "amber", rotation: 180 }, null, ], answers: [ { shape: "square", tone: "teal", rotation: 0 }, { shape: "square", tone: "teal", rotation: 180 }, { shape: "diamond", tone: "violet", rotation: 180 }, { shape: "square", tone: "teal", rotation: 90 }, ] } },
{ category: "Alternating numbers", prompt: "What completes the sequence: 3, 6, 9, 18, 21, ...?", options: ["39", "42", "45", "48"], correct: 1 },
    ],
    adult: [
{ category: "Sequences", prompt: "What completes: 2, 5, 11, 23, 47, ...?", options: ["94", "95", "89", "91"], correct: 1 },
{ category: "Analogies", prompt: "Water is to a pipe as electricity is to...?", options: ["Bulb", "Cable", "Switch", "Plant"], correct: 1 },
{ category: "Deduction", prompt: "If some Bloop are Razz and all Razz are Loo, what is certainly true?", options: ["All Bloop are Loo", "Some Bloop are certainly Loo", "No Loo are Bloop", "All Loo are Razz"], correct: 1 },
{ category: "Time", prompt: "A clock gains 4 minutes per hour. When real time is 18:00, what does it show?", options: ["18:20", "18:24", "17:36", "18:30"], correct: 1 },
{ category: "Odd one out", prompt: "Find the odd term: epistemology, ontology, ethics, physiology.", options: ["Epistemology", "Ontology", "Ethics", "Physiology"], correct: 3 },
{ category: "Alphanumeric", prompt: "What comes next: Z, X, U, Q, L, ...?", options: ["F", "G", "H", "E"], correct: 0 },
{ category: "Space", prompt: "A painted cube is cut into 27 equal cubes. How many have exactly two painted faces?", options: ["8", "12", "6", "16"], correct: 1 },
{ category: "Synthesis", prompt: "If tomorrow were yesterday, today would be Monday. What day is today?", options: ["Saturday", "Sunday", "Tuesday", "Wednesday"], correct: 0 },
{ category: "Alphabet sequence", prompt: "Complete the A–Z sequence: Z, W, S, N, H, ...", options: ["D", "C", "B", "A"], correct: 3 },
{ category: "Visual matrix", prompt: "In each row, shapes move forward one position and fill alternates solid, outline, solid. Which shape is missing?", options: ["A", "B", "C", "D"], correct: 2, visual: { label: "Matrix with a shape progression and alternating solid and outlined symbols", cells: [{ shape: "circle", tone: "blue" }, { shape: "square", tone: "teal", filled: false }, { shape: "triangle", tone: "amber" }, { shape: "square", tone: "teal" }, { shape: "triangle", tone: "amber", filled: false }, { shape: "diamond", tone: "violet" }, { shape: "triangle", tone: "amber" }, { shape: "diamond", tone: "violet", filled: false }, null], answers: [ { shape: "circle", tone: "blue", filled: false }, { shape: "square", tone: "teal" }, { shape: "circle", tone: "blue" }, { shape: "triangle", tone: "amber" }, ] } },
{ category: "Visual matrix", prompt: "Follow the diagonal progression: circle, square, triangle, diamond. Which shape continues it?", options: ["A", "B", "C", "D"], correct: 0, visual: { label: "Diagonal matrix with circles, squares, triangles and diamonds in sequence", cells: [{ shape: "circle", tone: "blue" }, { shape: "square", tone: "teal" }, { shape: "triangle", tone: "amber" }, { shape: "square", tone: "teal" }, { shape: "triangle", tone: "amber" }, { shape: "diamond", tone: "violet" }, { shape: "triangle", tone: "amber" }, { shape: "diamond", tone: "violet" }, null], answers: [ { shape: "circle", tone: "blue" }, { shape: "square", tone: "teal" }, { shape: "diamond", tone: "violet" }, { shape: "triangle", tone: "amber" }, ] } },
{ category: "Deduction", prompt: "All M are N. No N are P. Some Q are M. Which statement must be true?", options: ["All Q are N", "Some Q are not P", "No Q are M", "All P are M"], correct: 1 },
    ],
  },
};
const shapeColors: Record<ShapeTone, string> = {
  blue: "#2563eb",
  teal: "#0f766e",
  amber: "#d97706",
  violet: "#7c3aed",
};

const shapeNames = {
  it: {
    circle: "cerchio",
    square: "quadrato",
    triangle: "triangolo",
    diamond: "rombo",
    blue: "blu",
    teal: "verde petrolio",
    amber: "arancione",
    violet: "viola",
    solid: "pieno",
    outline: "vuoto",
  },
  en: {
    circle: "circle",
    square: "square",
    triangle: "triangle",
    diamond: "diamond",
    blue: "blue",
    teal: "teal",
    amber: "orange",
    violet: "violet",
    solid: "solid",
    outline: "outlined",
  },
} as const;

function describeShape(mark: ShapeMark, locale: "it" | "en") {
  const names = shapeNames[locale];
  const fill = mark.filled === false ? names.outline : names.solid;
  const orientation = mark.rotation === undefined ? "" : `, ${mark.rotation}°`;
  return `${names[mark.shape]}, ${names[mark.tone]}, ${fill}${orientation}`;
}

function ShapeGraphic({ mark }: { mark: ShapeMark }) {
  const color = shapeColors[mark.tone];
  const fill = mark.filled === false ? "none" : color;

  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className="h-9 w-9 shrink-0">
      <g transform={`rotate(${mark.rotation ?? 0} 24 24)`} fill={fill} stroke={color} strokeWidth="3" strokeLinejoin="round">
        {mark.shape === "circle" ? <circle cx="24" cy="24" r="15" /> : mark.shape === "square" ? <rect x="9" y="9" width="30" height="30" rx="3" /> : mark.shape === "triangle" ? <path d="M24 7 42 39H6Z" /> : <path d="M24 5 43 24 24 43 5 24Z" />}
      </g>
    </svg>
  );
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const remainder = (seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainder}`;
}

export default function LogicGames() {
  const { language } = useLanguage();
  const locale = language === "it" ? "it" : "en";
  const text = content[locale];
  const [ageKey, setAgeKey] = useState<AgeKey>("adult");
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [elapsed, setElapsed] = useState(0);

  const activeQuestions = useMemo<Question[]>(() => logicQuestions[locale][ageKey], [ageKey, locale]);

  useEffect(() => {
    if (!started || finished) return;
    const timer = window.setInterval(() => setElapsed(value => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [started, finished]);

  const begin = () => {
    setStarted(true);
    setFinished(false);
    setQuestionIndex(0);
    setSelected(null);
    setScore(0);
    setElapsed(0);
  };

  const restart = () => {
    setStarted(false);
    setFinished(false);
    setQuestionIndex(0);
    setSelected(null);
    setScore(0);
    setElapsed(0);
  };

  const continueQuiz = () => {
    if (selected === null) return;
    const newScore = score + (selected === activeQuestions[questionIndex].correct ? 1 : 0);
    setScore(newScore);
    if (questionIndex === activeQuestions.length - 1) {
      setFinished(true);
      return;
    }
    setQuestionIndex(value => value + 1);
    setSelected(null);
  };

  const scoreRatio = score / activeQuestions.length;
  const scoreLabel = scoreRatio >= 0.8 ? text.scoreLabels[0] : scoreRatio >= 0.55 ? text.scoreLabels[1] : text.scoreLabels[2];
  const progress = ((questionIndex + (started ? 1 : 0)) / activeQuestions.length) * 100;
  const currentQuestion = activeQuestions[questionIndex];

  return (
    <main className="min-h-screen bg-background">
      <Seo title={`${text.title} | Tatik.space`} description={text.intro} path="/pausa-mentale" language={locale} />
      <section className="border-b bg-gradient-to-b from-primary/10 to-background">
        <div className="container max-w-5xl px-4 py-12 md:py-16">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1 text-sm text-muted-foreground">
            <BrainCircuit className="h-4 w-4 text-primary" /> {text.label}
          </div>
          <h1 className="max-w-3xl text-3xl font-bold tracking-tight md:text-5xl">{text.title}</h1>
          <p className="mt-5 max-w-3xl text-lg text-muted-foreground">{text.intro}</p>
          <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <Button asChild>
              <Link href="/pausa-mentale/percorso">{text.learningPathLink}</Link>
            </Button>
            <p className="max-w-xl text-sm text-muted-foreground">{text.learningPath}</p>
          </div>
        </div>
      </section>

      <section className="container max-w-5xl px-4 py-8 md:py-12">
        {!started ? (
          <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>{text.ageLabel}</CardTitle>
                <CardDescription>{text.disclaimer}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <select value={ageKey} onChange={event => setAgeKey(event.target.value as AgeKey)} className="h-11 w-full rounded-md border border-input bg-background px-3">
                  {text.ages.map(age => (
                    <option key={age.value} value={age.value}>
                      {age.label}
                    </option>
                  ))}
                </select>
                <Button type="button" className="w-full" onClick={begin}>
                  <Sparkles className="mr-2 h-4 w-4" /> {text.start}
                </Button>
              </CardContent>
            </Card>
            <Card className="flex flex-col">
              <CardHeader>
                <CardTitle>{text.advancedTitle}</CardTitle>
                <CardDescription>{text.advancedDescription}</CardDescription>
              </CardHeader>
              <CardContent className="mt-auto">
                <Button asChild variant="outline" className="w-full">
                  <Link href="/sfida-logica-avanzata">{text.advancedLink}</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        ) : finished ? (
          <Card className="mx-auto max-w-2xl overflow-hidden">
            <div className="bg-primary px-6 py-8 text-center text-primary-foreground">
              <Trophy className="mx-auto mb-3 h-10 w-10" />
              <CardTitle className="text-primary-foreground">{text.resultTitle}</CardTitle>
              <p className="mt-2 text-2xl font-bold">{scoreLabel}</p>
            </div>
            <CardContent className="grid gap-4 pt-6 sm:grid-cols-2">
              <div className="rounded-lg border p-4 text-center">
                <p className="text-sm text-muted-foreground">{text.correct}</p>
                <p className="mt-1 text-3xl font-bold">
                  {score}/{activeQuestions.length}
                </p>
              </div>
              <div className="rounded-lg border p-4 text-center">
                <p className="text-sm text-muted-foreground">{text.time}</p>
                <p className="mt-1 text-3xl font-bold">{formatTime(elapsed)}</p>
              </div>
              <div className="sm:col-span-2">
                <p className="mb-5 text-sm text-muted-foreground">{text.disclaimer}</p>
                <Button type="button" variant="outline" className="w-full" onClick={restart}>
                  <RotateCcw className="mr-2 h-4 w-4" /> {text.restart}
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="mx-auto max-w-2xl">
            <CardHeader className="space-y-4">
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="font-medium">
                  {text.question} {questionIndex + 1} {text.of} {activeQuestions.length}
                </span>
                <span className="inline-flex items-center gap-1 text-muted-foreground">
                  <Clock3 className="h-4 w-4" /> {formatTime(elapsed)}
                </span>
              </div>
              <Progress value={progress} aria-label={`${text.question} ${questionIndex + 1}`} />
              <CardDescription>{currentQuestion.category}</CardDescription>
              <CardTitle className="text-xl md:text-2xl">{currentQuestion.prompt}</CardTitle>
              {currentQuestion.visual && (
                <div role="img" aria-label={`${text.visualLabel}: ${currentQuestion.visual.label}`} className="mx-auto grid w-full max-w-[15rem] grid-cols-3 gap-2 rounded-lg border bg-muted/30 p-3">
                  {currentQuestion.visual.cells.map((cell, index) => (
                    <div key={index} className="flex aspect-square items-center justify-center rounded-md border bg-background">
                      {cell ? (
                        <ShapeGraphic mark={cell} />
                      ) : (
                        <span aria-hidden="true" className="text-2xl font-semibold text-muted-foreground">
                          ?
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardHeader>
            <CardContent className="space-y-3">
              {currentQuestion.options.map((option, index) => {
                const visualAnswer = currentQuestion.visual?.answers[index];
                const accessibleLabel = visualAnswer ? `${String.fromCharCode(65 + index)}: ${describeShape(visualAnswer, locale)}` : option;

                return (
                  <button key={`${option}-${index}`} type="button" aria-label={accessibleLabel} onClick={() => setSelected(index)} className={`flex w-full items-center gap-3 rounded-lg border p-4 text-left transition-colors ${selected === index ? "border-primary bg-primary/10 text-primary" : "hover:border-primary/60 hover:bg-accent"}`}>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold">{String.fromCharCode(65 + index)}</span>
                    {visualAnswer ? <ShapeGraphic mark={visualAnswer} /> : <span>{option}</span>}
                  </button>
                );
              })}
              <Button type="button" className="mt-2 w-full" disabled={selected === null} onClick={continueQuiz}>
                {questionIndex === activeQuestions.length - 1 ? text.finish : text.continue}
              </Button>
            </CardContent>
          </Card>
        )}
      </section>
    </main>
  );
}
