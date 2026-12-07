import { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  Play,
  RotateCcw,
  Undo2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  createCodingChallenge,
  createDataChallenge,
  calculateCategoryScores,
  createStoryChallenge,
  getYoungExplorersGameType,
  getAgeAppropriateCodingMission,
  isStorySequenceCorrect,
  runCodingProgram,
  type CodingLevel,
  type CodingRunResult,
  type MoveCommand,
  type StoryLevel,
} from "@/data/youngProfessionalsInteractive";
import type { AgeGroupId, TrackId } from "@/data/youngProfessionalsCurriculum";
import { Progress } from "@/components/ui/progress";
import { YoungExplorersCodingLab } from "@/components/YoungExplorersCodingLab";
import { YoungProfessionalsCodingLab } from "@/components/YoungProfessionalsCodingLab";
import {
  getDataCategoryLabel,
  getDataLabCopy,
  getDataMissionQuestion,
} from "@/data/youngProfessionalsDataLocalization";

type Props = {
  ageGroup: AgeGroupId;
  exerciseId: string;
  exerciseTitle: string;
  exerciseTask: string;
  exerciseHint: string;
  track: TrackId;
  isItalian: boolean;
  language: string;
  onSolved: () => void;
};

type LegacyLabProps = Omit<
  Props,
  "track" | "exerciseTask" | "exerciseHint" | "language"
>;

const commandInfo: Record<
  MoveCommand,
  { icon: typeof ArrowUp; it: string; en: string }
> = {
  up: { icon: ArrowUp, it: "Su", en: "Up" },
  right: { icon: ArrowRight, it: "Destra", en: "Right" },
  down: { icon: ArrowDown, it: "Giù", en: "Down" },
  left: { icon: ArrowLeft, it: "Sinistra", en: "Left" },
};

function codingFeedback(
  result: CodingRunResult,
  isItalian: boolean,
  theme: "robot" | "lava"
) {
  const isLava = theme === "lava";
  if (result.message === "reached-goal") {
    if (isLava)
      return isItalian
        ? "Percorso sicuro: hai raggiunto la stella senza toccare la lava!"
        : "Safe route: you reached the star without touching the lava!";
    return isItalian
      ? "Percorso corretto: il robot ha raggiunto la meta!"
      : "Correct route: the robot reached the goal!";
  }
  if (result.message === "empty-program")
    return isItalian
      ? "Aggiungi almeno un comando prima di eseguire."
      : "Add at least one command before running.";
  if (result.message === "left-grid")
    return isItalian
      ? `${isLava ? "Il percorso" : "Il robot"} esce dalla griglia al comando ${result.step}.`
      : `${isLava ? "The route" : "The robot"} leaves the grid at command ${result.step}.`;
  if (result.message === "hit-wall")
    return isItalian
      ? isLava
        ? `Hai toccato la lava al comando ${result.step}.`
        : `Il robot incontra un ostacolo al comando ${result.step}.`
      : isLava
        ? `You touched lava at command ${result.step}.`
        : `The robot hits an obstacle at command ${result.step}.`;
  if (result.message === "missing-checkpoint")
    return isItalian
      ? "Hai raggiunto la meta, ma manca un checkpoint nell'ordine richiesto."
      : "You reached the goal, but missed a checkpoint in the required order.";
  return isItalian
    ? isLava
      ? "Sei arrivato in una casella diversa dalla stella. Correggi il percorso e riprova."
      : "Il robot è arrivato in un'altra casella. Modifica i comandi e riprova."
    : isLava
      ? "You stopped on a different square. Adjust the route and try again."
      : "The robot stopped on a different square. Adjust the commands and try again.";
}

function StoryLab({
  isItalian,
  onSolved,
}: Pick<Props, "isItalian" | "onSolved">) {
  const [activeLevel, setActiveLevel] = useState<StoryLevel>(1);
  const [completedLevels, setCompletedLevels] = useState<StoryLevel[]>([]);
  const [sequence, setSequence] = useState<string[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [result, setResult] = useState<boolean | null>(null);
  const challenge = useMemo(
    () => createStoryChallenge(activeLevel),
    [activeLevel]
  );

  const selectLevel = (level: StoryLevel) => {
    setActiveLevel(level);
    setSequence([]);
    setResult(null);
    setShowHint(false);
  };

  const verify = () => {
    const isCorrect = isStorySequenceCorrect(challenge, sequence);
    setResult(isCorrect);
    if (isCorrect && !completedLevels.includes(activeLevel)) {
      const nextCompleted = [...completedLevels, activeLevel];
      setCompletedLevels(nextCompleted);
      if (nextCompleted.length === 3) onSolved();
    }
  };

  return (
    <Card className="border-primary/20 bg-primary/[0.03]">
      <CardHeader>
        <CardDescription>
          {isItalian
            ? "Laboratorio interattivo · Programmazione"
            : "Interactive lab · Coding"}
        </CardDescription>
        <CardTitle className="text-lg">
          {isItalian ? "Costruisci la storia" : "Build the story"}
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          {isItalian
            ? "Scegli le tre scene e mettile nell'ordine giusto per raccontare una storia."
            : "Choose the three scenes and put them in the right order to tell a story."}
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label={isItalian ? "Livelli della storia" : "Story levels"}
        >
          {([1, 2, 3] as const).map(level => (
            <Button
              key={level}
              type="button"
              size="sm"
              variant={activeLevel === level ? "default" : "outline"}
              role="tab"
              aria-selected={activeLevel === level}
              onClick={() => selectLevel(level)}
            >
              {level}. {isItalian ? "Storia" : "Story"}
              {completedLevels.includes(level) ? " ✓" : ""}
            </Button>
          ))}
        </div>
        <div className="space-y-2">
          <div className="flex justify-between gap-3 text-xs text-muted-foreground">
            <span>
              {isItalian
                ? `Storia ${activeLevel} di 3`
                : `Story ${activeLevel} of 3`}
            </span>
            <span>
              {completedLevels.length}/3{" "}
              {isItalian ? "completate" : "completed"}
            </span>
          </div>
          <Progress
            value={(completedLevels.length / 3) * 100}
            aria-label={`${completedLevels.length} of 3 stories completed`}
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm">
              {isItalian
                ? "Quale scena viene prima, dopo e alla fine?"
                : "Which scene comes first, next, and last?"}
            </p>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              aria-expanded={showHint}
              onClick={() => setShowHint(value => !value)}
            >
              {showHint
                ? isItalian
                  ? "Nascondi suggerimento"
                  : "Hide hint"
                : isItalian
                  ? "Mostra suggerimento"
                  : "Show hint"}
            </Button>
          </div>
          {showHint && (
            <p
              role="note"
              className="rounded-md border bg-background p-3 text-sm text-muted-foreground"
            >
              {isItalian ? challenge.hintIt : challenge.hintEn}
            </p>
          )}
        </div>
        <div
          role="list"
          aria-label={isItalian ? "Sequenza della storia" : "Story sequence"}
          className="grid min-h-24 grid-cols-3 gap-2 rounded-md border bg-background p-3"
        >
          {sequence.length ? (
            sequence.map((id, index) => {
              const action = challenge.actions.find(item => item.id === id);
              return (
                <div
                  key={`${id}-${index}`}
                  role="listitem"
                  className="flex flex-col items-center justify-center gap-1 rounded-md bg-muted p-2 text-center text-sm"
                >
                  <span className="text-xl" aria-hidden="true">
                    {action?.emoji}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {index + 1}.
                  </span>
                  <span>
                    {action ? (isItalian ? action.it : action.en) : id}
                  </span>
                </div>
              );
            })
          ) : (
            <p className="col-span-3 self-center text-center text-sm text-muted-foreground">
              {isItalian
                ? "Aggiungi le scene qui, nell'ordine che scegli."
                : "Add scenes here in the order you choose."}
            </p>
          )}
        </div>
        <div
          className="flex flex-wrap gap-2"
          aria-label={isItalian ? "Scene disponibili" : "Available scenes"}
        >
          {challenge.actions.map(action => (
            <Button
              key={action.id}
              type="button"
              size="sm"
              variant="outline"
              disabled={
                sequence.length >= challenge.solution.length ||
                sequence.includes(action.id)
              }
              onClick={() => {
                setSequence(current => [...current, action.id]);
                setResult(null);
              }}
            >
              <span className="mr-1" aria-hidden="true">
                {action.emoji}
              </span>{" "}
              {isItalian ? action.it : action.en}
            </Button>
          ))}
          <Button
            type="button"
            size="sm"
            variant="ghost"
            disabled={!sequence.length}
            onClick={() => {
              setSequence(current => current.slice(0, -1));
              setResult(null);
            }}
          >
            <Undo2 className="mr-1 h-4 w-4" />{" "}
            {isItalian ? "Annulla ultimo" : "Undo last"}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            disabled={!sequence.length}
            onClick={() => {
              setSequence([]);
              setResult(null);
            }}
          >
            <RotateCcw className="mr-1 h-4 w-4" />{" "}
            {isItalian ? "Svuota" : "Clear"}
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          {isItalian
            ? `${sequence.length}/${challenge.solution.length} scene selezionate`
            : `${sequence.length}/${challenge.solution.length} scenes selected`}
        </p>
        <Button
          type="button"
          onClick={verify}
          disabled={sequence.length !== challenge.solution.length}
        >
          <Check className="mr-2 h-4 w-4" />{" "}
          {isItalian ? "Verifica la storia" : "Check the story"}
        </Button>
        {result !== null && (
          <p
            role="status"
            aria-live="polite"
            className={`text-sm font-medium ${result ? "text-emerald-700 dark:text-emerald-300" : "text-destructive"}`}
          >
            {result
              ? isItalian
                ? "Bella storia! Le scene sono nell'ordine giusto."
                : "Great story! The scenes are in the right order."
              : isItalian
                ? "L'ordine non è ancora corretto. Cambia la sequenza e riprova."
                : "The order is not quite right. Change the sequence and try again."}
          </p>
        )}
        {completedLevels.length === 3 && (
          <p
            role="status"
            className="rounded-md border border-emerald-500/30 bg-emerald-500/5 p-3 font-medium text-emerald-700 dark:text-emerald-300"
          >
            {isItalian
              ? "Hai completato tutte e tre le storie!"
              : "You completed all three stories!"}
          </p>
        )}
      </CardContent>
    </Card>
  );
}

function CodingLab({
  ageGroup,
  exerciseId,
  exerciseTitle,
  isItalian,
  onSolved,
}: LegacyLabProps) {
  const [activeLevel, setActiveLevel] = useState<CodingLevel>(1);
  const [completedLevels, setCompletedLevels] = useState<CodingLevel[]>([]);
  const [showHint, setShowHint] = useState(false);
  const challenge = useMemo(
    () => createCodingChallenge(ageGroup, exerciseId, activeLevel),
    [activeLevel, ageGroup, exerciseId]
  );
  const isLava = challenge.theme === "lava";
  const isMaze = ageGroup === "5-7" && exerciseId.endsWith("coding-14");
  const [commands, setCommands] = useState<MoveCommand[]>([]);
  const [result, setResult] = useState<CodingRunResult | null>(null);
  const [position, setPosition] = useState(challenge.start);

  const selectLevel = (level: CodingLevel) => {
    setActiveLevel(level);
    setCommands([]);
    setResult(null);
    setPosition(challenge.start);
    setShowHint(false);
  };

  const addCommand = (command: MoveCommand) => {
    setCommands(current =>
      current.length >= 30 ? current : [...current, command]
    );
    setResult(null);
    setPosition(challenge.start);
  };

  const run = () => {
    const nextResult = runCodingProgram(challenge, commands);
    setResult(nextResult);
    setPosition(nextResult.position);
    if (nextResult.success) {
      const nextCompleted = completedLevels.includes(activeLevel)
        ? completedLevels
        : [...completedLevels, activeLevel];
      setCompletedLevels(nextCompleted);
      if (nextCompleted.length === 3) onSolved();
    }
  };

  const levelNames: Record<CodingLevel, { it: string; en: string }> = {
    1: { it: "Percorso", en: "Route" },
    2: { it: "Checkpoint", en: "Checkpoint" },
    3: { it: "Sequenza completa", en: "Full sequence" },
  };
  const robotInstructions: Record<CodingLevel, { it: string; en: string }> = {
    1: {
      it: "Raggiungi la stella evitando i muri.",
      en: "Reach the star while avoiding the walls.",
    },
    2: {
      it: "Passa dal cristallo in basso a sinistra prima della meta.",
      en: "Visit the crystal in the bottom-left before reaching the goal.",
    },
    3: {
      it: "Raccogli i cristalli nell'ordine indicato, poi raggiungi la stella.",
      en: "Collect the crystals in order, then reach the star.",
    },
  };
  const lavaInstructions: Record<CodingLevel, { it: string; en: string }> = {
    1: {
      it: "Raggiungi la stella senza toccare le caselle di lava.",
      en: "Reach the star without touching the lava tiles.",
    },
    2: {
      it: "Raggiungi la stella passando prima dal sasso in basso a destra.",
      en: "Reach the star, visiting the stepping stone at the bottom-right first.",
    },
    3: {
      it: "Passa dal sasso in alto a sinistra, poi da quello in basso a destra e raggiungi la stella.",
      en: "Visit the stepping stone at the top-left, then the bottom-right one, and reach the star.",
    },
  };
  const robotHints: Record<CodingLevel, { it: string; en: string }> = {
    1: {
      it: "Segui il bordo sinistro fino in fondo, poi vai a destra fino alla stella.",
      en: "Follow the left edge to the bottom, then move right to the star.",
    },
    2: {
      it: "Il cristallo è nell'angolo in basso a sinistra: raggiungilo prima di andare a destra.",
      en: "The crystal is in the bottom-left corner: reach it before moving right.",
    },
    3: {
      it: "Vai a destra fino al cristallo in alto, scendi fino in fondo, vai a sinistra fino al secondo cristallo e torna a destra alla stella.",
      en: "Move right to the top crystal, go down, move left to the second crystal, then right to the star.",
    },
  };
  const lavaHints: Record<CodingLevel, { it: string; en: string }> = {
    1: {
      it: "Segui il bordo sinistro verso l'alto, poi attraversa il bordo superiore.",
      en: "Follow the left edge upward, then cross along the top edge.",
    },
    2: {
      it: "Segui il bordo in basso fino al sasso, poi sali lungo il bordo destro.",
      en: "Follow the bottom edge to the stepping stone, then go up along the right edge.",
    },
    3: {
      it: "Dallo start sali a sinistra, attraversa in alto, scendi a destra fino al sasso e risali alla stella.",
      en: "Go up the left edge, cross the top, descend to the bottom-right stone, then return to the star.",
    },
  };
  const mazeInstructions: Record<CodingLevel, { it: string; en: string }> = {
    1: {
      it: "Trova un percorso fino all'uscita senza urtare i muri.",
      en: "Find a route to the exit without hitting the walls.",
    },
    2: {
      it: "Raggiungi il checkpoint e poi l'uscita.",
      en: "Reach the checkpoint and then the exit.",
    },
    3: {
      it: "Visita i due checkpoint nell'ordine indicato prima di uscire.",
      en: "Visit both checkpoints in order before exiting.",
    },
  };
  const mazeHints: Record<CodingLevel, { it: string; en: string }> = {
    1: {
      it: "Prova un tratto alla volta e correggi il comando che porta contro un muro.",
      en: "Test one part at a time and fix the command that hits a wall.",
    },
    2: {
      it: "Passa dal checkpoint in basso a sinistra prima di raggiungere l'uscita.",
      en: "Visit the bottom-left checkpoint before reaching the exit.",
    },
    3: {
      it: "Raggiungi prima il checkpoint in alto a destra, poi quello in basso a sinistra.",
      en: "Reach the top-right checkpoint first, then the bottom-left one.",
    },
  };
  const levelInstructions = isLava
    ? lavaInstructions
    : isMaze
      ? mazeInstructions
      : robotInstructions;
  const levelHints = isLava ? lavaHints : isMaze ? mazeHints : robotHints;

  return (
    <Card className="border-primary/20 bg-primary/[0.03]">
      <CardHeader>
        <CardDescription>
          {isItalian
            ? "Laboratorio interattivo · Programmazione"
            : "Interactive lab · Coding"}
        </CardDescription>
        <CardTitle className="text-lg">
          {isItalian
            ? isLava
              ? "Attraversa il pavimento di lava"
              : isMaze
                ? exerciseTitle
                : "Programma il robot"
            : isLava
              ? "Cross the lava floor"
              : isMaze
                ? exerciseTitle
                : "Program the robot"}
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          {isItalian
            ? isLava
              ? "Trova un percorso sicuro tra le caselle di lava, eseguilo e correggilo se serve."
              : isMaze
                ? "Esplora il labirinto, raggiungi i checkpoint ed esegui il debug del percorso."
                : "Completa tutti e tre i livelli: costruisci una sequenza, eseguila e correggila in base al risultato."
            : isLava
              ? "Find a safe route across the lava tiles, run it, and adjust it if needed."
              : isMaze
                ? "Explore the maze, reach the checkpoints, and debug the route."
                : "Complete all three levels: build a sequence, run it, and adjust it based on the result."}
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label={isItalian ? "Livelli Coding" : "Coding levels"}
        >
          {([1, 2, 3] as const).map(level => (
            <Button
              key={level}
              type="button"
              size="sm"
              variant={activeLevel === level ? "default" : "outline"}
              role="tab"
              aria-selected={activeLevel === level}
              onClick={() => selectLevel(level)}
            >
              {level}. {isItalian ? levelNames[level].it : levelNames[level].en}
              {completedLevels.includes(level) ? " ✓" : ""}
            </Button>
          ))}
        </div>
        <div className="space-y-1">
          <div className="flex justify-between gap-3 text-xs text-muted-foreground">
            <span>
              {isItalian
                ? `Livello ${activeLevel} di 3`
                : `Level ${activeLevel} of 3`}
            </span>
            <span>
              {completedLevels.length}/3{" "}
              {isItalian ? "completati" : "completed"}
            </span>
          </div>
          <Progress
            value={(completedLevels.length / 3) * 100}
            aria-label={`${completedLevels.length} of 3 levels completed`}
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm">
              {isItalian
                ? levelInstructions[activeLevel].it
                : levelInstructions[activeLevel].en}
            </p>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              aria-expanded={showHint}
              onClick={() => setShowHint(value => !value)}
            >
              {showHint
                ? isItalian
                  ? "Nascondi suggerimento"
                  : "Hide hint"
                : isItalian
                  ? "Mostra suggerimento"
                  : "Show hint"}
            </Button>
          </div>
          {showHint && (
            <p
              role="note"
              className="rounded-md border bg-background p-3 text-sm text-muted-foreground"
            >
              {isItalian
                ? levelHints[activeLevel].it
                : levelHints[activeLevel].en}
            </p>
          )}
          {completedLevels.length === 3 && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-emerald-500/30 bg-emerald-500/5 p-3">
              <p
                role="status"
                className="font-medium text-emerald-700 dark:text-emerald-300"
              >
                {isItalian
                  ? isLava
                    ? "Hai superato tutti i percorsi sulla lava!"
                    : "Tutti i livelli superati."
                  : isLava
                    ? "You completed all lava routes!"
                    : "All levels passed."}
              </p>
            </div>
          )}
        </div>
        <div
          role="grid"
          aria-label={
            isItalian
              ? isLava
                ? "Griglia del pavimento di lava"
                : isMaze
                  ? "Griglia del labirinto"
                  : "Griglia del robot"
              : isLava
                ? "Lava floor grid"
                : isMaze
                  ? "Maze grid"
                  : "Robot grid"
          }
          className="mx-auto grid max-w-sm gap-1 rounded-lg border bg-background p-2"
          style={{
            gridTemplateColumns: `repeat(${challenge.size}, minmax(0, 1fr))`,
          }}
        >
          {Array.from(
            { length: challenge.size * challenge.size },
            (_, index) => {
              const x = index % challenge.size;
              const y = Math.floor(index / challenge.size);
              const isRobot = position.x === x && position.y === y;
              const isGoal = challenge.goal.x === x && challenge.goal.y === y;
              const isWall = challenge.walls.some(
                wall => wall.x === x && wall.y === y
              );
              const checkpointIndex = challenge.checkpoints.findIndex(
                checkpoint => checkpoint.x === x && checkpoint.y === y
              );
              return (
                <div
                  key={`${x}-${y}`}
                  role="gridcell"
                  aria-label={
                    isRobot
                      ? isLava
                        ? isItalian
                          ? "Esploratore"
                          : "Explorer"
                        : "Robot"
                      : isGoal
                        ? isItalian
                          ? "Meta"
                          : "Goal"
                        : checkpointIndex >= 0
                          ? `${isItalian ? "Checkpoint" : "Checkpoint"} ${checkpointIndex + 1}`
                          : isWall
                            ? isItalian
                              ? isLava
                                ? "Lava"
                                : "Muro"
                              : isLava
                                ? "Lava"
                                : "Wall"
                            : `${x}, ${y}`
                  }
                  className={`flex aspect-square items-center justify-center rounded border text-xl ${
                    isWall
                      ? isLava
                        ? "border-red-400 bg-red-100 dark:bg-red-950"
                        : "bg-muted"
                      : isGoal
                        ? "border-amber-400 bg-amber-100 dark:bg-amber-950"
                        : "bg-card"
                  }`}
                >
                  {isRobot
                    ? isLava
                      ? "🚶"
                      : "🤖"
                    : isWall
                      ? isLava
                        ? "🔥"
                        : "🧱"
                      : isGoal
                        ? "⭐"
                        : checkpointIndex >= 0
                          ? isLava
                            ? "🪨"
                            : "💎"
                          : ""}
                </div>
              );
            }
          )}
        </div>
        <div
          className="flex flex-wrap gap-2"
          aria-label={isItalian ? "Aggiungi comando" : "Add command"}
        >
          {(Object.keys(commandInfo) as MoveCommand[]).map(command => {
            const info = commandInfo[command];
            const Icon = info.icon;
            return (
              <Button
                key={command}
                type="button"
                size="sm"
                variant="outline"
                onClick={() => addCommand(command)}
                disabled={commands.length >= 30}
              >
                <Icon className="mr-1 h-4 w-4" />{" "}
                {isItalian ? info.it : info.en}
              </Button>
            );
          })}
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => {
              setCommands(current => current.slice(0, -1));
              setResult(null);
              setPosition(challenge.start);
            }}
            disabled={!commands.length}
          >
            <Undo2 className="mr-1 h-4 w-4" />{" "}
            {isItalian ? "Annulla ultimo" : "Undo last"}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => {
              setCommands([]);
              setResult(null);
              setPosition(challenge.start);
            }}
            disabled={!commands.length}
          >
            <RotateCcw className="mr-1 h-4 w-4" />{" "}
            {isItalian ? "Svuota" : "Clear"}
          </Button>
        </div>
        <div
          className="flex min-h-11 flex-wrap items-center gap-2 rounded-md border bg-background p-2"
          aria-label={isItalian ? "Sequenza di comandi" : "Command sequence"}
        >
          {commands.length ? (
            commands.map((command, index) => (
              <span
                key={`${command}-${index}`}
                className="rounded bg-muted px-2 py-1 text-sm"
              >
                {isItalian ? commandInfo[command].it : commandInfo[command].en}
              </span>
            ))
          ) : (
            <span className="text-sm text-muted-foreground">
              {isItalian
                ? "I tuoi comandi appariranno qui."
                : "Your commands will appear here."}
            </span>
          )}
        </div>
        <p className="text-xs text-muted-foreground">
          {isItalian
            ? `${commands.length}/30 comandi · checkpoint raccolti: ${result?.checkpointsVisited ?? 0}/${challenge.checkpoints.length}`
            : `${commands.length}/30 commands · checkpoints collected: ${result?.checkpointsVisited ?? 0}/${challenge.checkpoints.length}`}
        </p>
        <Button type="button" onClick={run}>
          <Play className="mr-2 h-4 w-4" />{" "}
          {isItalian ? "Esegui programma" : "Run program"}
        </Button>
        {result && (
          <p
            role="status"
            aria-live="polite"
            className={`text-sm font-medium ${result.success ? "text-emerald-700 dark:text-emerald-300" : "text-destructive"}`}
          >
            {result.success && <Check className="mr-1 inline h-4 w-4" />}
            {codingFeedback(result, isItalian, challenge.theme)}
          </p>
        )}
      </CardContent>
    </Card>
  );
}

function DataLab({
  ageGroup,
  exerciseId,
  exerciseTitle,
  exerciseTask,
  exerciseHint,
  language,
  onSolved,
}: Omit<Props, "track" | "isItalian">) {
  const copy = getDataLabCopy(language);
  const challenge = useMemo(
    () => createDataChallenge(exerciseId, ageGroup),
    [ageGroup, exerciseId]
  );
  const formatCategory = (category: string) =>
    getDataCategoryLabel(language, category);
  const [filter, setFilter] = useState("all");
  const [sortAscending, setSortAscending] = useState<boolean | null>(null);
  const [answer, setAnswer] = useState("");
  const [wasChecked, setWasChecked] = useState<boolean | null>(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answeredCorrectly, setAnsweredCorrectly] = useState(false);
  const [showChart, setShowChart] = useState(false);
  const [challengeCompleted, setChallengeCompleted] = useState(false);

  const visibleRows = challenge.records
    .filter(record => filter === "all" || record.category === filter)
    .sort((left, right) => {
      if (sortAscending === null) return 0;
      if (left.value === null) return right.value === null ? 0 : 1;
      if (right.value === null) return -1;
      return sortAscending
        ? left.value - right.value
        : right.value - left.value;
    });
  const currentQuestion = challenge.questions[questionIndex];
  const categoryScores = calculateCategoryScores(
    challenge.records,
    challenge.categories,
    currentQuestion.metric
  );
  const highestScore = Math.max(...categoryScores.map(item => item.score), 1);

  const checkAnswer = () => {
    if (answeredCorrectly) {
      if (questionIndex === challenge.questions.length - 1) {
        setChallengeCompleted(true);
        onSolved();
        return;
      }
      setQuestionIndex(index => index + 1);
      setAnswer("");
      setWasChecked(null);
      setAnsweredCorrectly(false);
      return;
    }
    const isCorrect = answer === currentQuestion.answer;
    setWasChecked(isCorrect);
    if (isCorrect) setAnsweredCorrectly(true);
  };

  const missionTitle = exerciseTitle;
  const questionProgress = `${copy.question} ${questionIndex + 1}/${challenge.questions.length}`;
  const completedQuestions = questionIndex + (answeredCorrectly ? 1 : 0);

  return (
    <Card className="border-primary/20 bg-primary/[0.03]">
      <CardHeader>
        <CardDescription>{copy.labTitle}</CardDescription>
        <CardTitle className="text-lg">{missionTitle}</CardTitle>
        <p className="text-sm text-muted-foreground">{exerciseTask}</p>
        <p className="text-sm text-muted-foreground">{copy.labIntro}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{questionProgress}</span>
            <span>
              {completedQuestions}/{challenge.questions.length} {copy.passed}
            </span>
          </div>
          <Progress
            value={(completedQuestions / challenge.questions.length) * 100}
            aria-label={`${completedQuestions}/${challenge.questions.length} ${copy.passed}`}
          />
        </div>
        <p className="text-sm text-muted-foreground">{exerciseHint}</p>
        <div className="flex flex-wrap items-end gap-3">
          <label className="grid gap-1 text-sm">
            <span>{copy.filter}</span>
            <select
              aria-label={copy.filter}
              value={filter}
              onChange={event => {
                setFilter(event.target.value);
                setWasChecked(null);
              }}
              className="h-10 rounded-md border bg-background px-3"
            >
              <option value="all">{copy.all}</option>
              {challenge.categories.map(category => (
                <option key={category} value={category}>
                  {formatCategory(category)}
                </option>
              ))}
            </select>
          </label>
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              setSortAscending(current => (current === null ? true : !current))
            }
          >
            {copy.sortValue}{" "}
            {sortAscending === null ? "" : sortAscending ? "↑" : "↓"}
          </Button>
          <span className="text-xs text-muted-foreground">
            {visibleRows.length} {copy.visibleRows}
          </span>
        </div>
        <div className="overflow-x-auto rounded-md border bg-background">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted/60">
              <tr>
                <th scope="col" className="px-3 py-2">
                  {copy.item}
                </th>
                <th scope="col" className="px-3 py-2">
                  {copy.category}
                </th>
                <th scope="col" className="px-3 py-2">
                  {copy.value}
                </th>
              </tr>
            </thead>
            <tbody>
              {visibleRows.map(record => (
                <tr key={record.item} className="border-t">
                  <td className="px-3 py-2">
                    {copy.record} {record.item.replace("item-", "")}
                  </td>
                  <td className="px-3 py-2">
                    {formatCategory(record.category)}
                  </td>
                  <td className="px-3 py-2 tabular-nums">
                    {record.value ?? "—"}
                  </td>
                </tr>
              ))}
              {!visibleRows.length && (
                <tr>
                  <td
                    colSpan={3}
                    className="px-3 py-4 text-center text-muted-foreground"
                  >
                    {copy.noRows}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="space-y-3">
          <Button
            type="button"
            variant="outline"
            aria-expanded={showChart}
            onClick={() => setShowChart(value => !value)}
          >
            {showChart ? copy.hideChart : copy.showChart}
          </Button>
          {showChart && (
            <div
              role="img"
              aria-label={copy.chartDescription}
              className="space-y-3 rounded-md border bg-background p-4"
            >
              <p className="text-sm font-medium">{copy.fullDataset}</p>
              {categoryScores.map(({ category, score }) => (
                <div
                  key={category}
                  className="grid grid-cols-[5rem_1fr_3rem] items-center gap-2 text-sm"
                >
                  <span className="truncate">{formatCategory(category)}</span>
                  <div className="h-3 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{ width: `${(score / highestScore) * 100}%` }}
                    />
                  </div>
                  <span className="text-right tabular-nums">
                    {Number.isInteger(score) ? score : score.toFixed(1)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
        <fieldset className="space-y-2">
          <legend className="font-medium">
            {getDataMissionQuestion(
              language,
              currentQuestion.metric,
              currentQuestion.direction
            )}
          </legend>
          <div className="flex flex-wrap gap-2">
            {challenge.categories.map(category => (
              <label
                key={category}
                className={`flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm ${answer === category ? "border-primary bg-primary/10" : "bg-background"}`}
              >
                <input
                  type="radio"
                  name={`data-answer-${exerciseId}-${questionIndex}`}
                  value={category}
                  checked={answer === category}
                  disabled={answeredCorrectly}
                  onChange={() => {
                    setAnswer(category);
                    setWasChecked(null);
                  }}
                />
                {formatCategory(category)}
              </label>
            ))}
          </div>
        </fieldset>
        <Button
          type="button"
          onClick={checkAnswer}
          disabled={!answer || challengeCompleted}
        >
          <Check className="mr-2 h-4 w-4" />
          {!answeredCorrectly
            ? copy.checkAnswer
            : questionIndex === challenge.questions.length - 1
              ? copy.finishChallenge
              : copy.nextQuestion}
        </Button>
        {wasChecked !== null && (
          <p
            role="status"
            aria-live="polite"
            className={`text-sm font-medium ${wasChecked ? "text-emerald-700 dark:text-emerald-300" : "text-destructive"}`}
          >
            {wasChecked ? copy.success : copy.failure}
          </p>
        )}
        {challengeCompleted && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-emerald-500/30 bg-emerald-500/5 p-3">
            <p className="font-medium text-emerald-700 dark:text-emerald-300">
              {copy.finishChallenge}!
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function YoungProfessionalsExerciseLab(props: Props) {
  const gameType =
    props.track === "coding" && props.ageGroup === "5-7"
      ? getYoungExplorersGameType(props.exerciseId)
      : null;
  const codingMission =
    props.track === "coding"
      ? getAgeAppropriateCodingMission(props.ageGroup, props.exerciseId)
      : null;

  if (gameType === "story") {
    return <StoryLab isItalian={props.isItalian} onSolved={props.onSolved} />;
  }
  if (codingMission) {
    return (
      <YoungProfessionalsCodingLab
        mission={codingMission}
        exerciseTitle={props.exerciseTitle}
        exerciseTask={props.exerciseTask}
        exerciseHint={props.exerciseHint}
        isItalian={props.isItalian}
        onSolved={props.onSolved}
      />
    );
  }
  if (
    gameType === "movement" ||
    gameType === "dance" ||
    gameType === "race" ||
    gameType === "appearance" ||
    gameType === "stars" ||
    gameType === "space-meeting" ||
    gameType === "message" ||
    gameType === "two-scenes" ||
    gameType === "voice" ||
    gameType === "fish-loop" ||
    gameType === "catch-star" ||
    gameType === "project"
  ) {
    return (
      <YoungExplorersCodingLab
        gameType={gameType}
        exerciseTitle={props.exerciseTitle}
        isItalian={props.isItalian}
        onSolved={props.onSolved}
      />
    );
  }
  return props.track === "coding" ? (
    <CodingLab
      ageGroup={props.ageGroup}
      exerciseId={props.exerciseId}
      exerciseTitle={props.exerciseTitle}
      isItalian={props.isItalian}
      onSolved={props.onSolved}
    />
  ) : (
    <DataLab
      ageGroup={props.ageGroup}
      exerciseId={props.exerciseId}
      exerciseTitle={props.exerciseTitle}
      exerciseTask={props.exerciseTask}
      exerciseHint={props.exerciseHint}
      language={props.language}
      onSolved={props.onSolved}
    />
  );
}
