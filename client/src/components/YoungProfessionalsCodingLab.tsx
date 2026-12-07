import { useState } from "react";
import { Check, Play, RotateCcw, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { AgeAppropriateCodingMission } from "@/data/youngProfessionalsInteractive";

type Props = {
  mission: AgeAppropriateCodingMission;
  exerciseTitle: string;
  exerciseTask: string;
  exerciseHint: string;
  isItalian: boolean;
  onSolved: () => void;
};

const instruction = {
  Scratch: {
    it: "Ricostruisci i blocchi Scratch nell'ordine corretto e verifica il flusso.",
    en: "Arrange the Scratch blocks in the correct order and check the flow.",
  },
  Python: {
    it: "Assembla le istruzioni Python nell'ordine corretto e verifica la logica.",
    en: "Arrange the Python statements in the correct order and check the logic.",
  },
};

export function YoungProfessionalsCodingLab({
  mission,
  exerciseTitle,
  exerciseTask,
  exerciseHint,
  isItalian,
  onSolved,
}: Props) {
  const [sequence, setSequence] = useState<number[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [result, setResult] = useState<boolean | null>(null);
  const [completed, setCompleted] = useState(false);
  const choices = [1, 2, 0];

  const addStep = (step: number) => {
    setSequence(current => current.includes(step) ? current : [...current, step]);
    setResult(null);
  };

  const verify = () => {
    const correct = sequence.every((step, index) => step === index)
      && sequence.length === mission.steps.length;
    setResult(correct);
    if (correct && !completed) {
      setCompleted(true);
      onSolved();
    }
  };

  return (
    <Card className="border-primary/20 bg-primary/[0.03]">
      <CardHeader>
        <CardDescription>
          {mission.language} · {isItalian ? "Laboratorio interattivo" : "Interactive lab"}
        </CardDescription>
        <CardTitle className="text-lg">{exerciseTitle}</CardTitle>
        <p className="text-sm text-muted-foreground">{exerciseTask}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="font-medium">
          {isItalian ? instruction[mission.language].it : instruction[mission.language].en}
        </p>
        <div
          role="list"
          aria-label={isItalian ? "Sequenza del programma" : "Program sequence"}
          className="grid min-h-24 gap-2 rounded-md border bg-background p-3"
        >
          {sequence.length
            ? sequence.map((step, index) => (
                <div key={step} role="listitem" className="flex items-start gap-3 rounded-md bg-muted p-2">
                  <span className="shrink-0 text-xs text-muted-foreground">{index + 1}.</span>
                  <code className="whitespace-pre-wrap break-words text-xs sm:text-sm">{mission.steps[step]}</code>
                </div>
              ))
            : <p className="self-center text-center text-sm text-muted-foreground">
                {isItalian ? "Le istruzioni selezionate appariranno qui." : "Selected statements will appear here."}
              </p>}
        </div>
        <div className="grid gap-2" aria-label={isItalian ? "Istruzioni disponibili" : "Available statements"}>
          {choices.map(step => (
            <Button
              key={step}
              type="button"
              size="sm"
              variant="outline"
              className="h-auto justify-start whitespace-normal py-2 text-left"
              disabled={sequence.includes(step) || completed}
              onClick={() => addStep(step)}
            >
              <code className="whitespace-pre-wrap break-words text-xs sm:text-sm">{mission.steps[step]}</code>
            </Button>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">
          {sequence.length}/{mission.steps.length} {isItalian ? "istruzioni" : "statements"}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="ghost"
            disabled={!sequence.length || completed}
            onClick={() => { setSequence(current => current.slice(0, -1)); setResult(null); }}
          >
            <Undo2 className="mr-1 h-4 w-4" />{isItalian ? "Annulla ultimo" : "Undo last"}
          </Button>
          <Button
            type="button"
            variant="ghost"
            disabled={!sequence.length || completed}
            onClick={() => { setSequence([]); setResult(null); }}
          >
            <RotateCcw className="mr-1 h-4 w-4" />{isItalian ? "Svuota" : "Clear"}
          </Button>
          <Button type="button" onClick={verify} disabled={sequence.length !== mission.steps.length || completed}>
            <Play className="mr-2 h-4 w-4" />
            {isItalian ? "Verifica il programma" : "Check the program"}
          </Button>
          <Button type="button" variant="ghost" aria-expanded={showHint} onClick={() => setShowHint(value => !value)}>
            {showHint ? (isItalian ? "Nascondi suggerimento" : "Hide hint") : (isItalian ? "Mostra suggerimento" : "Show hint")}
          </Button>
        </div>
        {showHint && <p role="note" className="rounded-md border bg-background p-3 text-sm text-muted-foreground">{exerciseHint}</p>}
        {result !== null && (
          <p role="status" aria-live="polite" className={`text-sm font-medium ${result ? "text-emerald-700 dark:text-emerald-300" : "text-destructive"}`}>
            {result
              ? (isItalian ? "Programma corretto! Hai completato la sfida." : "Correct program! You completed the challenge.")
              : (isItalian ? "L'ordine non è corretto. Riordina le istruzioni e riprova." : "The order is not correct. Rearrange the statements and try again.")}
          </p>
        )}
        {completed && (
          <p className="flex items-center gap-2 rounded-md border border-emerald-500/30 bg-emerald-500/5 p-3 font-medium text-emerald-700 dark:text-emerald-300">
            <Check className="h-4 w-4" />
            {isItalian ? "Sfida completata." : "Challenge complete."}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
