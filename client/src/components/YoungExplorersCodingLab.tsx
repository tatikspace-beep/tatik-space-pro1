import { useEffect, useState } from "react";
import { Check, Play, RotateCcw, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { YoungExplorersGameType } from "@/data/youngProfessionalsInteractive";

type Props = {
  gameType: Exclude<YoungExplorersGameType, "robot-route" | "lava" | "story" | "maze">;
  exerciseTitle: string;
  isItalian: boolean;
  onSolved: () => void;
};

type Copy = { it: string; en: string };
type Action = { id: string; emoji: string; it: string; en: string };
type SequenceMission = { prompt: Copy; hint: Copy; actions: Action[]; solution: string[] };

const sequenceMissions: Partial<Record<Props["gameType"], SequenceMission>> = {
  movement: {
    prompt: { it: "Prepara l'avvio e guida il personaggio fino all'oggetto.", en: "Set the start event and guide the character to the object." },
    hint: { it: "Prima si avvia la scena, poi il personaggio si muove e raggiunge l'oggetto.", en: "Start the scene first, then move the character to the object." },
    actions: [
      { id: "move", emoji: "➡️", it: "Muovi il personaggio", en: "Move the character" },
      { id: "start", emoji: "🟢", it: "Quando si avvia la scena", en: "When the scene starts" },
      { id: "object", emoji: "🍎", it: "Raggiungi l'oggetto", en: "Reach the object" },
    ],
    solution: ["start", "move", "object"],
  },
  dance: {
    prompt: { it: "Costruisci una danza con due movimenti e ripeti la sequenza.", en: "Build a dance with two moves and repeat the sequence." },
    hint: { it: "Scegli i due movimenti prima del blocco che li ripete.", en: "Place both moves before the block that repeats them." },
    actions: [
      { id: "turn", emoji: "🌀", it: "Gira", en: "Turn" },
      { id: "step", emoji: "👣", it: "Fai un passo", en: "Take a step" },
      { id: "repeat", emoji: "🔁", it: "Ripeti 3 volte", en: "Repeat 3 times" },
    ],
    solution: ["step", "turn", "repeat"],
  },
  appearance: {
    prompt: { it: "Programma il personaggio: piccolo, grande, poi di nuovo piccolo.", en: "Program the character: small, big, then small again." },
    hint: { it: "La prima e l'ultima dimensione devono essere uguali.", en: "The first and last sizes should match." },
    actions: [
      { id: "small", emoji: "🐭", it: "Piccolo", en: "Small" },
      { id: "big", emoji: "🐘", it: "Grande", en: "Big" },
    ],
    solution: ["small", "big", "small"],
  },
  "space-meeting": {
    prompt: { it: "Fai incontrare il razzo e il pianeta, poi mostra una reazione.", en: "Make the rocket meet the planet, then show a reaction." },
    hint: { it: "Il pianeta reagisce solo dopo che il razzo lo raggiunge.", en: "The planet reacts only after the rocket reaches it." },
    actions: [
      { id: "react", emoji: "💫", it: "Il pianeta reagisce", en: "The planet reacts" },
      { id: "rocket", emoji: "🚀", it: "Il razzo si muove", en: "The rocket moves" },
      { id: "meet", emoji: "🪐", it: "I personaggi si incontrano", en: "The characters meet" },
    ],
    solution: ["rocket", "meet", "react"],
  },
  "two-scenes": {
    prompt: { it: "Raggiungi la porta, entra nella seconda scena e saluta.", en: "Reach the door, enter the second scene, and say hello." },
    hint: { it: "La seconda scena può iniziare solo dopo aver raggiunto la porta.", en: "The second scene can begin only after reaching the door." },
    actions: [
      { id: "greet", emoji: "👋", it: "Saluta", en: "Say hello" },
      { id: "door", emoji: "🚪", it: "Raggiungi la porta", en: "Reach the door" },
      { id: "scene", emoji: "🏠", it: "Entra nella seconda scena", en: "Enter the second scene" },
    ],
    solution: ["door", "scene", "greet"],
  },
  "fish-loop": {
    prompt: { it: "Avvia il ciclo, fai nuotare il pesce e ripeti il movimento.", en: "Start the loop, move the fish, and repeat the movement." },
    hint: { it: "Il movimento deve stare dentro il ciclo; l'avvio viene prima.", en: "Put the movement inside the loop; the start event comes first." },
    actions: [
      { id: "swim", emoji: "🐟", it: "Fai nuotare il pesce", en: "Make the fish swim" },
      { id: "loop", emoji: "🔁", it: "Ripeti il movimento", en: "Repeat the movement" },
      { id: "start", emoji: "▶️", it: "Avvia il ciclo", en: "Start the loop" },
    ],
    solution: ["start", "swim", "loop"],
  },
};

function LabCard({ title, description, isItalian, children }: { title: string; description: string; isItalian: boolean; children: React.ReactNode }) {
  return (
    <Card className="border-primary/20 bg-primary/[0.03]">
      <CardHeader>
        <CardDescription>{isItalian ? "Laboratorio interattivo · Programmazione" : "Interactive lab · Coding"}</CardDescription>
        <CardTitle className="text-lg">{title}</CardTitle>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardHeader>
      <CardContent className="space-y-4">{children}</CardContent>
    </Card>
  );
}

function SequenceOrderLab({ exerciseTitle, isItalian, mission, onSolved }: {
  exerciseTitle: string;
  isItalian: boolean;
  mission: SequenceMission;
  onSolved: () => void;
}) {
  const [sequence, setSequence] = useState<string[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [result, setResult] = useState<boolean | null>(null);
  const [completed, setCompleted] = useState(false);
  const label = (copy: Copy) => isItalian ? copy.it : copy.en;

  const verify = () => {
    const correct = sequence.length === mission.solution.length
      && sequence.every((id, index) => id === mission.solution[index]);
    setResult(correct);
    if (correct && !completed) {
      setCompleted(true);
      onSolved();
    }
  };

  return (
    <LabCard title={exerciseTitle} description={label(mission.prompt)} isItalian={isItalian}>
      <p className="text-sm">{isItalian ? "Metti i passaggi nell'ordine giusto, poi provali." : "Put the steps in the right order, then test them."}</p>
      <div role="list" aria-label={isItalian ? "Sequenza dei blocchi" : "Block sequence"} className="grid min-h-20 grid-cols-3 gap-2 rounded-md border bg-background p-3">
        {sequence.length
          ? sequence.map((id, index) => {
              const action = mission.actions.find(item => item.id === id);
              return (
                <div key={`${id}-${index}`} role="listitem" className="flex flex-col items-center justify-center rounded-md bg-muted p-2 text-center text-sm">
                  <span className="text-xl" aria-hidden="true">{action?.emoji}</span>
                  <span>{index + 1}. {action ? (isItalian ? action.it : action.en) : id}</span>
                </div>
              );
            })
          : <p className="col-span-3 self-center text-center text-sm text-muted-foreground">{isItalian ? "I blocchi appariranno qui." : "Blocks will appear here."}</p>}
      </div>
      <div className="flex flex-wrap gap-2" aria-label={isItalian ? "Blocchi disponibili" : "Available blocks"}>
        {mission.actions.map(action => (
          <Button key={action.id} type="button" size="sm" variant="outline" disabled={sequence.length >= mission.solution.length} onClick={() => { setSequence(current => [...current, action.id]); setResult(null); }}>
            <span className="mr-1" aria-hidden="true">{action.emoji}</span>{isItalian ? action.it : action.en}
          </Button>
        ))}
        <Button type="button" size="sm" variant="ghost" disabled={!sequence.length} onClick={() => { setSequence(current => current.slice(0, -1)); setResult(null); }}>
          <Undo2 className="mr-1 h-4 w-4" />{isItalian ? "Annulla ultimo" : "Undo last"}
        </Button>
        <Button type="button" size="sm" variant="ghost" disabled={!sequence.length} onClick={() => { setSequence([]); setResult(null); }}>
          <RotateCcw className="mr-1 h-4 w-4" />{isItalian ? "Svuota" : "Clear"}
        </Button>
      </div>
      <p className="text-xs text-muted-foreground">{sequence.length}/{mission.solution.length} {isItalian ? "blocchi" : "blocks"}</p>
      <div className="flex flex-wrap gap-2">
        <Button type="button" onClick={verify} disabled={sequence.length !== mission.solution.length}>
          <Play className="mr-2 h-4 w-4" />{isItalian ? "Prova il programma" : "Run the program"}
        </Button>
        <Button type="button" variant="ghost" aria-expanded={showHint} onClick={() => setShowHint(value => !value)}>
          {showHint ? (isItalian ? "Nascondi suggerimento" : "Hide hint") : (isItalian ? "Mostra suggerimento" : "Show hint")}
        </Button>
      </div>
      {showHint && <p role="note" className="rounded-md border bg-background p-3 text-sm text-muted-foreground">{label(mission.hint)}</p>}
      {result !== null && <p role="status" aria-live="polite" className={`text-sm font-medium ${result ? "text-emerald-700 dark:text-emerald-300" : "text-destructive"}`}>
        {result ? (isItalian ? "Programma corretto! Hai completato la prova." : "Correct program! You completed the challenge.") : (isItalian ? "L'ordine non è corretto. Modifica i blocchi e riprova." : "The order is not correct. Adjust the blocks and try again.")}
      </p>}
    </LabCard>
  );
}

const raceRounds = [
  { greenSpeed: 2, blueSpeed: 3, greenDistance: 4, blueDistance: 5 },
  { greenSpeed: 3, blueSpeed: 1, greenDistance: 6, blueDistance: 4 },
  { greenSpeed: 2, blueSpeed: 3, greenDistance: 4, blueDistance: 3 },
];

function RaceLab({ exerciseTitle, isItalian, onSolved }: Omit<Props, "gameType">) {
  const [roundIndex, setRoundIndex] = useState(0);
  const [greenDistance, setGreenDistance] = useState(raceRounds[0].greenDistance);
  const [blueDistance, setBlueDistance] = useState(raceRounds[0].blueDistance);
  const [selectedWinner, setSelectedWinner] = useState<"green" | "blue" | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);
  const round = raceRounds[roundIndex];
  const actualWinner = greenDistance / round.greenSpeed <= blueDistance / round.blueSpeed ? "green" : "blue";

  const checkRace = () => {
    if (selectedWinner !== actualWinner) {
      setFeedback(isItalian ? "Non ancora: confronta distanza e velocità e riprova." : "Not yet: compare distance and speed, then try again.");
      return;
    }
    if (roundIndex === raceRounds.length - 1) {
      setCompleted(true);
      setFeedback(isItalian ? "Hai confrontato tutte le gare!" : "You compared all the races!");
      onSolved();
      return;
    }
    const nextRound = raceRounds[roundIndex + 1];
    setRoundIndex(index => index + 1);
    setGreenDistance(nextRound.greenDistance);
    setBlueDistance(nextRound.blueDistance);
    setSelectedWinner(null);
    setFeedback(isItalian ? "Esatto! Ecco la gara successiva." : "Correct! Here comes the next race.");
  };

  return (
    <LabCard title={exerciseTitle} description={isItalian ? "Regola le distanze, confronta i parametri e scegli quale tartaruga arriva prima." : "Adjust the distances, compare the parameters, and choose which turtle finishes first."} isItalian={isItalian}>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{isItalian ? `Gara ${completed ? raceRounds.length : roundIndex + 1} di ${raceRounds.length}` : `Race ${completed ? raceRounds.length : roundIndex + 1} of ${raceRounds.length}`}</span>
        <span>{completed ? raceRounds.length : roundIndex}/{raceRounds.length} {isItalian ? "gare superate" : "races passed"}</span>
      </div>
      <Progress value={((completed ? raceRounds.length : roundIndex) / raceRounds.length) * 100} aria-label={`${completed ? raceRounds.length : roundIndex} of ${raceRounds.length} races passed`} />
      <label className="grid gap-1 text-sm">
        <span>🐢 {isItalian ? "Tartaruga verde" : "Green turtle"} · {isItalian ? "velocità" : "speed"} {round.greenSpeed}</span>
        <span>{greenDistance} {isItalian ? "caselle" : "squares"}</span>
        <input aria-label={isItalian ? "Distanza tartaruga verde" : "Green turtle distance"} type="range" min={1} max={8} value={greenDistance} onChange={event => { setGreenDistance(Number(event.target.value)); setFeedback(null); }} />
      </label>
      <label className="grid gap-1 text-sm">
        <span>🐢 {isItalian ? "Tartaruga blu" : "Blue turtle"} · {isItalian ? "velocità" : "speed"} {round.blueSpeed}</span>
        <span>{blueDistance} {isItalian ? "caselle" : "squares"}</span>
        <input aria-label={isItalian ? "Distanza tartaruga blu" : "Blue turtle distance"} type="range" min={1} max={8} value={blueDistance} onChange={event => { setBlueDistance(Number(event.target.value)); setFeedback(null); }} />
      </label>
      <p className="font-medium">{isItalian ? "Quale tartaruga arriverà prima?" : "Which turtle will finish first?"}</p>
      <div className="flex flex-wrap gap-2">
        {(["green", "blue"] as const).map(winner => (
          <Button key={winner} type="button" variant={selectedWinner === winner ? "default" : "outline"} onClick={() => { setSelectedWinner(winner); setFeedback(null); }}>
            🐢 {winner === "green" ? (isItalian ? "Verde" : "Green") : (isItalian ? "Blu" : "Blue")}
          </Button>
        ))}
        <Button type="button" onClick={checkRace} disabled={!selectedWinner || completed}>
          <Check className="mr-2 h-4 w-4" />{isItalian ? "Verifica la gara" : "Check the race"}
        </Button>
      </div>
      {feedback && <p role="status" aria-live="polite" className="text-sm">{feedback}</p>}
    </LabCard>
  );
}

function StarsLab({ exerciseTitle, isItalian, onSolved }: Omit<Props, "gameType">) {
  const [activated, setActivated] = useState<number[]>([]);
  const effects = [
    { emoji: "✨", it: "Scintille", en: "Sparkles" },
    { emoji: "🌟", it: "La stella brilla", en: "The star shines" },
    { emoji: "💫", it: "La stella gira", en: "The star spins" },
  ];

  const activate = (index: number) => {
    if (activated.includes(index)) return;
    const next = [...activated, index];
    setActivated(next);
    if (next.length === effects.length) onSolved();
  };

  return (
    <LabCard title={exerciseTitle} description={isItalian ? "Tocca tutte e tre le stelle: ognuna attiva un movimento diverso." : "Tap all three stars: each one triggers a different movement."} isItalian={isItalian}>
      <p className="text-sm">{activated.length}/3 {isItalian ? "stelle attivate" : "stars activated"}</p>
      <Progress value={(activated.length / effects.length) * 100} aria-label={`${activated.length} of 3 stars activated`} />
      <div className="grid gap-3 sm:grid-cols-3">
        {effects.map((effect, index) => (
          <Button key={effect.it} type="button" variant={activated.includes(index) ? "secondary" : "outline"} className="min-h-24 flex-col gap-2" onClick={() => activate(index)} disabled={activated.includes(index)}>
            <span className={`text-3xl ${activated.includes(index) ? "animate-bounce" : ""}`} aria-hidden="true">{activated.includes(index) ? effect.emoji : "⭐"}</span>
            <span>{isItalian ? `Stella ${index + 1}` : `Star ${index + 1}`}</span>
            {activated.includes(index) && <span className="text-xs">{isItalian ? effect.it : effect.en}</span>}
          </Button>
        ))}
      </div>
    </LabCard>
  );
}

const messageColors = [
  { id: "red", it: "Rosso", en: "Red", emoji: "🔴" },
  { id: "blue", it: "Blu", en: "Blue", emoji: "🔵" },
  { id: "yellow", it: "Giallo", en: "Yellow", emoji: "🟡" },
] as const;

function MessageLab({ exerciseTitle, isItalian, onSolved }: Omit<Props, "gameType">) {
  const [roundIndex, setRoundIndex] = useState(0);
  const [senderColor, setSenderColor] = useState("red");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);
  const receiverColor = messageColors[roundIndex].id;

  const sendMessage = () => {
    if (senderColor !== receiverColor) {
      setFeedback(isItalian ? "Il personaggio non ha ricevuto il messaggio: scegli lo stesso colore." : "The character did not receive the message: choose the matching color.");
      return;
    }
    if (roundIndex === messageColors.length - 1) {
      setCompleted(true);
      setFeedback(isItalian ? "Messaggio ricevuto! Tutti e tre i colori funzionano." : "Message received! All three colors work.");
      onSolved();
      return;
    }
    setRoundIndex(index => index + 1);
    setSenderColor("red");
    setFeedback(isItalian ? "Messaggio ricevuto! Prova il colore successivo." : "Message received! Try the next color.");
  };

  return (
    <LabCard title={exerciseTitle} description={isItalian ? "Invia il messaggio con il colore che il secondo personaggio sta aspettando." : "Send a message with the color the second character is waiting for."} isItalian={isItalian}>
      <p className="text-sm">{isItalian ? `Prova ${completed ? 3 : roundIndex + 1} di 3 · Il personaggio ascolta ${messageColors[roundIndex].it.toLowerCase()}.` : `Try ${completed ? 3 : roundIndex + 1} of 3 · The character is listening for ${messageColors[roundIndex].en.toLowerCase()}.`}</p>
      <Progress value={((completed ? messageColors.length : roundIndex) / messageColors.length) * 100} aria-label={`${completed ? messageColors.length : roundIndex} of 3 messages delivered`} />
      <fieldset className="space-y-2">
        <legend className="text-sm font-medium">{isItalian ? "Scegli il colore del messaggio" : "Choose the message color"}</legend>
        <div className="flex flex-wrap gap-2">
          {messageColors.map(color => (
            <Button key={color.id} type="button" variant={senderColor === color.id ? "default" : "outline"} onClick={() => { setSenderColor(color.id); setFeedback(null); }}>
              {color.emoji} {isItalian ? color.it : color.en}
            </Button>
          ))}
        </div>
      </fieldset>
      <Button type="button" onClick={sendMessage} disabled={completed}>
        <Play className="mr-2 h-4 w-4" />{isItalian ? "Invia messaggio" : "Send message"}
      </Button>
      {feedback && <p role="status" aria-live="polite" className="text-sm">{feedback}</p>}
    </LabCard>
  );
}

function VoiceLab({ exerciseTitle, isItalian, onSolved }: Omit<Props, "gameType">) {
  const phrases = isItalian
    ? ["Ciao, avventura!", "Ho trovato una stella!", "Andiamo insieme!"]
    : ["Hello, adventure!", "I found a star!", "Let's go together!"];
  const [phrase, setPhrase] = useState(phrases[0]);
  const [played, setPlayed] = useState(false);
  const [added, setAdded] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => () => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  const playPhrase = () => {
    if ("speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined") {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(phrase);
      utterance.lang = isItalian ? "it-IT" : "en-US";
      utterance.onstart = () => setPlayed(true);
      utterance.onerror = () => {
        setPlayed(false);
        setFeedback(isItalian ? "La voce non è riuscita a riprodurre la frase. Riprova o scegli un'altra frase." : "Speech could not play the phrase. Try again or choose another phrase.");
      };
      window.speechSynthesis.speak(utterance);
      setPlayed(true);
      setFeedback(isItalian ? "La frase è stata inviata alla voce del dispositivo." : "The phrase was sent to your device's speech voice.");
    } else {
      setFeedback(isItalian ? "La sintesi vocale non è disponibile; puoi usare la frase mostrata come copione." : "Speech is unavailable; you can use the displayed phrase as a script.");
      setPlayed(true);
    }
  };

  const addToScene = () => {
    setAdded(true);
    onSolved();
  };

  return (
    <LabCard title={exerciseTitle} description={isItalian ? "Scegli una frase pronta, ascoltala e inseriscila nella scena. Non serve registrare la voce." : "Choose a sample phrase, listen to it, and add it to the scene. No voice recording is needed."} isItalian={isItalian}>
      <div className="flex flex-wrap gap-2">
        {phrases.map(option => <Button key={option} type="button" variant={phrase === option ? "default" : "outline"} onClick={() => { setPhrase(option); setPlayed(false); setAdded(false); setFeedback(null); }}>{option}</Button>)}
      </div>
      <div className="rounded-md border bg-background p-4 text-center text-lg" aria-live="polite">🗨️ {phrase}</div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" onClick={playPhrase}><Play className="mr-2 h-4 w-4" />{isItalian ? "Ascolta la frase" : "Play the phrase"}</Button>
        <Button type="button" onClick={addToScene} disabled={!played || added}><Check className="mr-2 h-4 w-4" />{isItalian ? "Aggiungi alla scena" : "Add to scene"}</Button>
      </div>
      {feedback && <p role="status" aria-live="polite" className="text-sm">{feedback}</p>}
      {added && <p role="status" className="font-medium text-emerald-700 dark:text-emerald-300">{isItalian ? "La frase è pronta nella scena." : "The phrase is ready in the scene."}</p>}
    </LabCard>
  );
}

function CatchStarLab({ exerciseTitle, isItalian, onSolved }: Omit<Props, "gameType">) {
  const targets = [2, 5, 0];
  const [caught, setCaught] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  const catchStar = (cell: number) => {
    if (cell !== targets[caught]) {
      setFeedback(isItalian ? "La stella è in un'altra casella. Riprova!" : "The star is in another square. Try again!");
      return;
    }
    const nextCaught = caught + 1;
    setCaught(nextCaught);
    setFeedback(isItalian ? "Presa! La stella si è spostata." : "Caught! The star moved.");
    if (nextCaught === targets.length) {
      setFeedback(isItalian ? "Hai preso tutte le stelle!" : "You caught all the stars!");
      onSolved();
    }
  };

  return (
    <LabCard title={exerciseTitle} description={isItalian ? "Tocca la stella quando compare. Dopo ogni presa si sposta in una nuova casella." : "Tap the star when it appears. It moves to a new square after each catch."} isItalian={isItalian}>
      <p className="text-sm">{caught}/3 {isItalian ? "stelle prese" : "stars caught"}</p>
      <Progress value={(caught / targets.length) * 100} aria-label={`${caught} of 3 stars caught`} />
      <div role="grid" aria-label={isItalian ? "Griglia di gioco" : "Game grid"} className="mx-auto grid max-w-xs grid-cols-3 gap-2">
        {Array.from({ length: 9 }, (_, cell) => (
          <Button key={cell} type="button" variant="outline" className="aspect-square text-2xl" aria-label={cell === targets[caught] ? (isItalian ? "Prendi la stella" : "Catch the star") : (isItalian ? "Casella vuota" : "Empty square")} onClick={() => catchStar(cell)} disabled={caught === targets.length}>
            {cell === targets[caught] ? "⭐" : ""}
          </Button>
        ))}
      </div>
      {feedback && <p role="status" aria-live="polite" className="text-sm">{feedback}</p>}
    </LabCard>
  );
}

function ProjectLab({ exerciseTitle, isItalian, onSolved }: Omit<Props, "gameType">) {
  const characters = ["🐱", "🤖", "🦖"];
  const goals = ["⭐", "🚪", "💎"];
  const rules = isItalian ? ["Tocca la meta", "Raccogli 3 oggetti", "Raggiungi l'uscita"] : ["Touch the goal", "Collect 3 items", "Reach the exit"];
  const [character, setCharacter] = useState("");
  const [goal, setGoal] = useState("");
  const [rule, setRule] = useState("");
  const [tested, setTested] = useState(false);
  const count = [character, goal, rule].filter(Boolean).length;

  const testGame = () => {
    setTested(true);
    onSolved();
  };

  return (
    <LabCard title={exerciseTitle} description={isItalian ? "Costruisci un mini-gioco scegliendo protagonista, meta e regola per vincere; poi provalo." : "Build a mini-game by choosing a character, goal, and win rule, then test it."} isItalian={isItalian}>
      <p className="text-sm">{count}/3 {isItalian ? "scelte fatte" : "choices made"}</p>
      <Progress value={(count / 3) * 100} aria-label={`${count} of 3 game choices made`} />
      <fieldset className="space-y-2">
        <legend className="font-medium">{isItalian ? "Scegli il protagonista" : "Choose a character"}</legend>
        <div className="flex gap-2">{characters.map(item => <Button key={item} type="button" variant={character === item ? "default" : "outline"} aria-pressed={character === item} onClick={() => { setCharacter(item); setTested(false); }}>{item}</Button>)}</div>
      </fieldset>
      <fieldset className="space-y-2">
        <legend className="font-medium">{isItalian ? "Scegli la meta" : "Choose a goal"}</legend>
        <div className="flex gap-2">{goals.map(item => <Button key={item} type="button" variant={goal === item ? "default" : "outline"} aria-pressed={goal === item} onClick={() => { setGoal(item); setTested(false); }}>{item}</Button>)}</div>
      </fieldset>
      <fieldset className="space-y-2">
        <legend className="font-medium">{isItalian ? "Scegli la regola per vincere" : "Choose a win rule"}</legend>
        <div className="flex flex-wrap gap-2">{rules.map(item => <Button key={item} type="button" size="sm" variant={rule === item ? "default" : "outline"} aria-pressed={rule === item} onClick={() => { setRule(item); setTested(false); }}>{item}</Button>)}</div>
      </fieldset>
      {character && goal && <p className="rounded-md border bg-background p-3 text-center text-3xl" aria-label={isItalian ? "Anteprima del gioco" : "Game preview"}>{character} → {goal}</p>}
      <Button type="button" onClick={testGame} disabled={count !== 3 || tested}><Play className="mr-2 h-4 w-4" />{isItalian ? "Prova il mio gioco" : "Test my game"}</Button>
      {tested && <p role="status" className="font-medium text-emerald-700 dark:text-emerald-300">{isItalian ? `Hai vinto: ${rule}!` : `You won: ${rule}!`}</p>}
    </LabCard>
  );
}

export function YoungExplorersCodingLab(props: Props) {
  const mission = sequenceMissions[props.gameType];
  if (mission) {
    return <SequenceOrderLab exerciseTitle={props.exerciseTitle} isItalian={props.isItalian} mission={mission} onSolved={props.onSolved} />;
  }
  if (props.gameType === "race") return <RaceLab {...props} />;
  if (props.gameType === "stars") return <StarsLab {...props} />;
  if (props.gameType === "message") return <MessageLab {...props} />;
  if (props.gameType === "voice") return <VoiceLab {...props} />;
  if (props.gameType === "catch-star") return <CatchStarLab {...props} />;
  return <ProjectLab {...props} />;
}
