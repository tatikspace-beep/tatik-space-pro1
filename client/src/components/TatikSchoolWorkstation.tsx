import { useEffect, useState, type FormEvent } from "react";
import { useLocation } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
  DEBUG_SOLUTIONS,
  GUIDED_PATHS,
  SCHOOL_MANUALS,
  UI_UX_RULES,
  WORKSTATION_RECIPES,
  type SchoolManualLesson,
  type WorkstationRecipe,
} from "@/lib/schoolWorkstationData";
import { useLanguage } from "@/contexts/LanguageContext";
import { formatSchoolWorkstationText, getSchoolWorkstationCopy } from "@/lib/schoolWorkstationCopy";
import { getSchoolManualLessonContent, getSchoolManualMetadata } from "@/lib/schoolManualLessonLocalization";
import { toast } from "sonner";

const SCHOOL_MANUAL_PROGRESS_KEY = "tatik-school-manual-progress";
const SCHOOL_MANUAL_LESSON_COUNT = SCHOOL_MANUALS.reduce((total, manual) => total + manual.lessons.length, 0);

export default function TatikSchoolWorkstation() {
  const { language } = useLanguage();
  const copy = getSchoolWorkstationCopy(language);
  const categoryLabels: Record<WorkstationRecipe["category"], string> = {
    Frontend: copy.frontend,
    Backend: copy.backend,
    Database: copy.database,
    "Data Analysis": copy.dataAnalysis,
    "UI & UX": copy.uiUx,
  };
  const [, setLocation] = useLocation();
  const [selectedRecipe, setSelectedRecipe] = useState<WorkstationRecipe>(WORKSTATION_RECIPES[0]);
  const [editorCode, setEditorCode] = useState(WORKSTATION_RECIPES[0].code);
  const [rightTab, setRightTab] = useState<"preview" | "xray" | "lesson">("preview");
  const [mentorMode, setMentorMode] = useState<"guide" | "debug">("guide");
  const [query, setQuery] = useState("");
  const [mentorReply, setMentorReply] = useState<{ title: string; text: string; url?: string } | null>(null);
  const [lessonStep, setLessonStep] = useState(0);
  const [category, setCategory] = useState("all");
  const [selectedManualId, setSelectedManualId] = useState(SCHOOL_MANUALS[0].id);
  const [selectedManualLessonId, setSelectedManualLessonId] = useState(SCHOOL_MANUALS[0].lessons[0].id);
  const [exerciseDrafts, setExerciseDrafts] = useState<Record<string, string>>({});
  const [completedManualLessons, setCompletedManualLessons] = useState<string[]>([]);

  const selectedManual = SCHOOL_MANUALS.find((manual) => manual.id === selectedManualId) ?? SCHOOL_MANUALS[0];
  const selectedManualMetadata = getSchoolManualMetadata(language, selectedManual.id, selectedManual);
  const selectedManualLesson: SchoolManualLesson = selectedManual.lessons.find((lesson) =>
    lesson.id === selectedManualLessonId,
  ) ?? selectedManual.lessons[0];
  const selectedManualLessonContent = getSchoolManualLessonContent(
    language,
    selectedManual.id,
    selectedManualLesson.section,
    selectedManualLesson,
  );
  const selectedManualLessonIndex = selectedManual.lessons.findIndex((lesson) =>
    lesson.id === selectedManualLesson.id,
  );
  const exerciseAnswer = exerciseDrafts[selectedManualLesson.id] ?? "";

  useEffect(() => {
    try {
      const savedProgress = localStorage.getItem(SCHOOL_MANUAL_PROGRESS_KEY);
      if (!savedProgress) return;
      const parsed: unknown = JSON.parse(savedProgress);
      if (!Array.isArray(parsed) || !parsed.every((id): id is string => typeof id === "string")) {
        throw new Error("Saved school manual progress has an invalid format");
      }
      setCompletedManualLessons(parsed);
    } catch (error) {
      console.error("School manual progress could not be loaded", error);
      toast.error(copy.progressLoadFailed);
    }
  }, [copy.progressLoadFailed]);

  useEffect(() => {
    setEditorCode(selectedRecipe.code);
    setRightTab("preview");
    setLessonStep(0);
  }, [selectedRecipe]);

  const selectRecipe = (recipe: WorkstationRecipe) => {
    setSelectedRecipe(recipe);
    setMentorReply(null);
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(editorCode);
      toast.success(copy.codeCopied);
    } catch {
      toast.error(copy.copyCodeFailed);
    }
  };

  const copyManualAnswer = async () => {
    try {
      await navigator.clipboard.writeText(exerciseAnswer);
      toast.success(copy.solutionCopied);
    } catch (error) {
      console.error("School manual code copy failed", error);
      toast.error(copy.copySolutionFailed);
    }
  };

  const selectManual = (manualId: string) => {
    setSelectedManualId(manualId);
    const manual = SCHOOL_MANUALS.find((item) => item.id === manualId) ?? SCHOOL_MANUALS[0];
    setSelectedManualLessonId(manual.lessons[0].id);
  };

  const markManualLessonCompleted = () => {
    if (!exerciseAnswer.trim() || completedManualLessons.includes(selectedManualLesson.id)) return;
    const updatedProgress = [...completedManualLessons, selectedManualLesson.id];
    setCompletedManualLessons(updatedProgress);
    try {
      localStorage.setItem(SCHOOL_MANUAL_PROGRESS_KEY, JSON.stringify(updatedProgress));
    } catch (error) {
      console.error("School manual progress could not be saved", error);
      toast.error(copy.progressSaveFailed);
    }
  };

  const openInEditor = () => {
    const extension = selectedRecipe.lang === "python" ? "py"
      : selectedRecipe.lang === "sql" ? "sql"
      : selectedRecipe.lang === "css" ? "css"
      : "html";
    localStorage.setItem("template_to_open", JSON.stringify({
      code: editorCode,
      name: selectedRecipe.title,
      fileName: `scuole-${selectedRecipe.id}.${extension}`,
    }));
    setLocation("/editor");
  };

  const submitMentor = (event: FormEvent) => {
    event.preventDefault();
    const clean = query.trim();
    if (!clean) return;

    if (mentorMode === "debug") {
      const lower = clean.toLowerCase();
      const match = DEBUG_SOLUTIONS.find((item) =>
        item.patterns.some((pattern) => lower.includes(pattern)),
      );
      setMentorReply(match
        ? { title: match.title, text: match.fix }
        : {
            title: "Analisi generale dell'errore",
            text: "Leggi prima la riga indicata dal messaggio: controlla nomi delle variabili, tipi dei dati e parentesi o virgolette non chiuse.",
            url: "https://developer.mozilla.org/docs/Web/JavaScript/Reference/Errors",
          });
    } else {
      const lower = clean.toLowerCase();
      const guideTerms: Record<string, string[]> = {
        "fe-whatsapp": ["whatsapp", "contatto", "chat", "messaggio", "numero", "link esterno"],
        "fe-carousel": ["carosello", "slider", "immagini", "galleria", "foto", "slide"],
        "da-clean": ["pulire", "csv", "pandas", "null", "nan", "duplicati", "dataset", "dato mancante"],
        "db-sql": ["sql", "database", "tabella", "query", "select", "group by", "media", "statistica"],
      };
      const match = WORKSTATION_RECIPES.find((recipe) =>
        (guideTerms[recipe.id] || []).some((term) => lower.includes(term)),
      ) ?? WORKSTATION_RECIPES.find((recipe) =>
        `${recipe.title} ${recipe.description} ${recipe.category}`.toLowerCase().includes(lower),
      );
      if (match) {
        selectRecipe(match);
        setMentorReply({
          title: `Ricetta caricata: ${match.title}`,
          text: "Puoi modificarla nell'editor, seguire la spiegazione passo dopo passo o consultare l'analisi X-Ray.",
          url: match.officialSource.url,
        });
      } else {
        setMentorReply({
          title: "Scegli una guida ufficiale",
          text: "Prova parole come WhatsApp, carosello, pulizia dati o SQL. Puoi anche seguire uno dei percorsi guidati.",
        });
      }
    }
    setQuery("");
  };

  return (
    <Card className="overflow-hidden border-primary/20">
      <CardHeader className="border-b bg-muted/20">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <Badge variant="secondary" className="mb-2">{copy.headerBadge}</Badge>
            <CardTitle className="text-2xl">{copy.headerTitle}</CardTitle>
            <p className="mt-1 text-sm text-muted-foreground">
              {copy.headerDescription}
            </p>
          </div>
          <div className="rounded-xl border bg-background px-4 py-2 text-center">
            <div className="text-xs text-muted-foreground">{copy.moduleCount}</div>
            <div className="text-xl font-bold text-primary">{WORKSTATION_RECIPES.length}</div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-5 p-4 md:p-6">
        <div className="grid gap-3 md:grid-cols-2">
          {GUIDED_PATHS.map((path) => (
            <div key={path.id} className="flex items-center justify-between rounded-xl border p-3">
              <span className="text-sm font-semibold">{path.title}</span>
              <div className="flex gap-1">
                {path.steps.map((stepId, index) => {
                  const recipe = WORKSTATION_RECIPES.find((item) => item.id === stepId);
                  if (!recipe) return null;
                  return (
                    <Button key={stepId} size="sm" variant={selectedRecipe.id === stepId ? "default" : "outline"}
                      onClick={() => selectRecipe(recipe)}>
                      {index + 1}
                    </Button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <section className="rounded-xl border border-primary/20 p-4">
          <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <Badge variant="secondary" className="mb-2">{copy.learningBadge}</Badge>
              <h3 className="text-lg font-bold">{copy.learningTitle}</h3>
              <p className="mt-1 text-xs text-muted-foreground">
                {formatSchoolWorkstationText(copy.learningSummary, {
                  manuals: SCHOOL_MANUALS.length,
                  lessons: SCHOOL_MANUAL_LESSON_COUNT,
                })}
              </p>
            </div>
            <label className="flex min-w-52 flex-col gap-1 text-xs font-semibold">
              {copy.selectedManual}
              <select
                value={selectedManual.id}
                onChange={(event) => selectManual(event.target.value)}
                className="h-10 rounded-md border bg-background px-3 text-sm"
              >
                {SCHOOL_MANUALS.map((manual) => (
                  <option key={manual.id} value={manual.id}>
                    {getSchoolManualMetadata(language, manual.id, manual).title}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="mb-4 flex gap-2 overflow-x-auto pb-1" aria-label={copy.carouselAria}>
            {SCHOOL_MANUALS.map((manual) => (
              <button
                key={manual.id}
                type="button"
                onClick={() => selectManual(manual.id)}
                className={`min-w-36 rounded-lg border px-3 py-2 text-left text-xs ${
                  selectedManual.id === manual.id ? "border-primary bg-primary/10" : "bg-background"
                }`}
              >
                <strong className="block truncate">{manual.language}</strong>
                <span className="mt-1 block text-muted-foreground">{manual.lessons.length} {copy.topics}</span>
              </button>
            ))}
          </div>

          <div className="grid gap-4 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-4">
              <div className="rounded-lg border bg-muted/20 p-3">
                <div className="text-sm font-semibold">{selectedManualMetadata.title}</div>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">{selectedManualMetadata.summary}</p>
                <p className="mt-2 text-xs font-semibold text-primary">
                  {formatSchoolWorkstationText(copy.progress, {
                    done: completedManualLessons.filter((id) => selectedManual.lessons.some((lesson) => lesson.id === id)).length,
                    total: selectedManual.lessons.length,
                  })}
                </p>
                <Button className="mt-3 w-full" variant="outline" size="sm" asChild>
                  <a href={`/manuali/${selectedManual.fileName}`} target="_blank" rel="noopener noreferrer">
                    {copy.openPdf}
                  </a>
                </Button>
              </div>
              <nav aria-label={`${copy.topics}: ${selectedManualMetadata.title}`} className="max-h-[34rem] space-y-1.5 overflow-y-auto pr-1">
                {selectedManual.lessons.map((lesson, index) => (
                  <button
                    key={lesson.id}
                    type="button"
                    aria-current={selectedManualLesson.id === lesson.id ? "step" : undefined}
                    onClick={() => setSelectedManualLessonId(lesson.id)}
                    className={`w-full rounded-lg border p-2.5 text-left text-xs ${
                      selectedManualLesson.id === lesson.id ? "border-primary bg-primary/10" : "bg-background hover:border-primary/50"
                    }`}
                  >
                    <span className="flex items-start justify-between gap-2">
                      <span>
                        <strong className="mr-1 text-primary">{lesson.section}</strong>
                        <span className="font-semibold">
                          {getSchoolManualLessonContent(language, selectedManual.id, lesson.section, lesson).title}
                        </span>
                      </span>
                      {completedManualLessons.includes(lesson.id) && <span aria-label={copy.completed}>✓</span>}
                    </span>
                    <span className="mt-1 block text-muted-foreground">
                      {formatSchoolWorkstationText(copy.topicPosition, { index: index + 1, total: selectedManual.lessons.length })}
                    </span>
                  </button>
                ))}
              </nav>
            </div>

            <div className="space-y-3 lg:col-span-8">
              <div className="rounded-lg border p-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-semibold text-primary">
                      {formatSchoolWorkstationText(copy.sectionPosition, {
                        language: selectedManual.language,
                        section: selectedManualLesson.section,
                      })}
                    </div>
                    <h4 className="mt-1 text-base font-bold">{selectedManualLessonContent.title}</h4>
                  </div>
                  <Badge variant={completedManualLessons.includes(selectedManualLesson.id) ? "default" : "outline"}>
                    {completedManualLessons.includes(selectedManualLesson.id) ? copy.completed : copy.toStudy}
                  </Badge>
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  {[
                    ...copy.studySteps,
                  ].map((step, index) => (
                    <div key={step} className="rounded-md bg-muted/40 p-2 text-xs leading-5">
                      <strong className="text-primary">{index + 1}. </strong>{step}
                    </div>
                  ))}
                </div>
              </div>

              <details open className="rounded-lg border">
                <summary className="cursor-pointer px-3 py-2 text-sm font-semibold">
                  {copy.exampleTitle}
                </summary>
                <pre className="max-h-[30rem] overflow-auto whitespace-pre-wrap border-t bg-muted/20 p-3 text-xs leading-5">
                  {selectedManualLessonContent.material}
                </pre>
              </details>

              <div className="rounded-lg border p-3">
                <div className="text-sm font-semibold">
                  {formatSchoolWorkstationText(copy.exerciseTitle, { section: selectedManualLesson.section })}
                </div>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{selectedManualLessonContent.exercise}</p>
                <label className="mt-3 block text-xs font-semibold" htmlFor="school-manual-answer">
                  {copy.solution}
                </label>
                <Textarea
                  id="school-manual-answer"
                  aria-label={copy.solutionAria}
                  value={exerciseAnswer}
                  onChange={(event) => setExerciseDrafts((drafts) => ({
                    ...drafts,
                    [selectedManualLesson.id]: event.target.value,
                  }))}
                  spellCheck={false}
                  placeholder={formatSchoolWorkstationText(copy.answerPlaceholder, { language: selectedManual.language })}
                  className="mt-2 h-52 resize-y font-mono text-xs"
                />
                <p className="mt-2 text-xs leading-5 text-muted-foreground">
                  {copy.practiceReminder}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    disabled={!exerciseAnswer.trim() || completedManualLessons.includes(selectedManualLesson.id)}
                    onClick={markManualLessonCompleted}
                  >
                    {completedManualLessons.includes(selectedManualLesson.id) ? copy.exerciseCompleted : copy.markVerified}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={copyManualAnswer}
                    disabled={!exerciseAnswer}
                  >
                    {copy.copySolution}
                  </Button>
                </div>
              </div>
              <div className="flex justify-between gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  disabled={selectedManualLessonIndex === 0}
                  onClick={() => setSelectedManualLessonId(selectedManual.lessons[selectedManualLessonIndex - 1].id)}
                >
                  {copy.previousTopic}
                </Button>
                <Button
                  size="sm"
                  disabled={selectedManualLessonIndex === selectedManual.lessons.length - 1}
                  onClick={() => setSelectedManualLessonId(selectedManual.lessons[selectedManualLessonIndex + 1].id)}
                >
                  {copy.nextTopic}
                </Button>
              </div>
            </div>
          </div>
        </section>

        <div className="grid gap-5 lg:grid-cols-12">
          <aside className="space-y-2 lg:col-span-3">
            <div className="flex flex-wrap gap-1.5 pb-1">
              {[
                { id: "all", label: copy.all },
                { id: "Frontend", label: copy.frontend },
                { id: "Backend", label: copy.backend },
                { id: "Database", label: copy.database },
                { id: "Data Analysis", label: copy.dataAnalysis },
                { id: "UI & UX", label: copy.uiUx },
              ].map((item) => (
                <Button key={item.id} size="sm" variant={category === item.id ? "default" : "outline"}
                  onClick={() => setCategory(item.id)} className="h-8 px-2.5 text-xs">
                  {item.label}
                </Button>
              ))}
            </div>
            {WORKSTATION_RECIPES.filter((recipe) => category === "all" || recipe.category === category).map((recipe) => {
              return (
                <button key={recipe.id} onClick={() => selectRecipe(recipe)}
                  className={`w-full rounded-xl border p-3 text-left transition ${
                    selectedRecipe.id === recipe.id ? "border-primary bg-primary/10" : "hover:border-primary/50"
                  }`}>
                  <div className="mb-1 flex justify-between gap-2 text-[11px] font-bold uppercase">
                    <span className="text-primary">{categoryLabels[recipe.category]}</span>
                  </div>
                  <div className="font-semibold">{recipe.title}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{recipe.langLabel}</div>
                </button>
              );
            })}
          </aside>

          <main className="min-w-0 space-y-4 lg:col-span-6">
            <div className="overflow-hidden rounded-xl border">
              <div className="flex items-center justify-between border-b bg-muted/30 px-3 py-2">
                <span className="font-mono text-xs">editor.{selectedRecipe.lang}</span>
                <div className="flex gap-2">
                  <Button size="sm" variant="ghost" onClick={() => setEditorCode(selectedRecipe.code)}>{copy.restore}</Button>
                  <Button size="sm" variant="outline" asChild>
                    <a href={selectedRecipe.officialSource.url} target="_blank" rel="noopener noreferrer">{copy.officialDocs}</a>
                  </Button>
                </div>
              </div>
              <Textarea value={editorCode} onChange={(event) => setEditorCode(event.target.value)}
                spellCheck={false} className="h-64 resize-none rounded-none border-0 font-mono text-xs" />
            </div>

            <div className="rounded-xl border p-3">
              <div className="mb-3 flex flex-wrap gap-2">
                {(["preview", "xray", "lesson"] as const).map((tab) => (
                  <Button key={tab} size="sm" variant={rightTab === tab ? "default" : "outline"}
                    onClick={() => setRightTab(tab)}>
                    {tab === "preview" ? copy.preview : tab === "xray" ? copy.xray : copy.lesson}
                  </Button>
                ))}
              </div>

              {rightTab === "preview" && (
                selectedRecipe.lang === "html" ? (
                  <iframe title={`${copy.preview}: ${selectedRecipe.title}`} srcDoc={editorCode}
                    sandbox="allow-scripts" className="h-72 w-full rounded-lg border bg-white" />
                ) : (
                  <pre className="max-h-72 overflow-auto rounded-lg bg-slate-950 p-4 text-xs text-emerald-300">
                    {selectedRecipe.simulatedOutput}
                  </pre>
                )
              )}

              {rightTab === "xray" && (
                <div className="space-y-2">
                  {selectedRecipe.xray.map((item, index) => (
                    <div key={index} className="rounded-lg border p-3">
                      <code className="block break-all text-xs font-bold text-primary">{item.line}</code>
                      <p className="mt-1 text-sm text-muted-foreground">{item.explanation}</p>
                    </div>
                  ))}
                </div>
              )}

              {rightTab === "lesson" && (
                <div className="space-y-3">
                  <div className="text-xs font-semibold text-primary">
                    {formatSchoolWorkstationText(copy.stepPosition, {
                      index: lessonStep + 1,
                      total: selectedRecipe.lessonSteps.length,
                    })}
                  </div>
                  <div className="rounded-lg border p-4">
                    <div className="font-semibold">{selectedRecipe.lessonSteps[lessonStep].title}</div>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {selectedRecipe.lessonSteps[lessonStep].explanation}
                    </p>
                    {selectedRecipe.lessonSteps[lessonStep].code && (
                      <pre className="mt-3 overflow-x-auto rounded-md bg-slate-950 p-3 text-xs text-emerald-300">
                        {selectedRecipe.lessonSteps[lessonStep].code}
                      </pre>
                    )}
                    {selectedRecipe.lessonSteps[lessonStep].check && (
                      <div className="mt-3 rounded-md border border-primary/20 bg-primary/5 p-3 text-xs leading-5">
                        <strong>{copy.whatToCheck}</strong> {selectedRecipe.lessonSteps[lessonStep].check}
                      </div>
                    )}
                  </div>
                  <div className="flex justify-between gap-2">
                    <Button size="sm" variant="outline" disabled={lessonStep === 0}
                      onClick={() => setLessonStep((step) => Math.max(0, step - 1))}>
                      {copy.previousStep}
                    </Button>
                    <Button size="sm" disabled={lessonStep === selectedRecipe.lessonSteps.length - 1}
                      onClick={() => setLessonStep((step) => Math.min(selectedRecipe.lessonSteps.length - 1, step + 1))}>
                      {copy.nextStep}
                    </Button>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <Button variant="outline" onClick={copyCode}>{copy.copyCode}</Button>
              <Button onClick={openInEditor}>{copy.openIde}</Button>
            </div>
          </main>

          <aside className="lg:col-span-3">
            <div className="rounded-xl border">
              <div className="border-b p-3">
                <div className="font-semibold">{copy.mentorTitle}</div>
                <div className="text-xs text-muted-foreground">{copy.offline}</div>
              </div>
              <form onSubmit={submitMentor} className="space-y-3 p-3">
                <div className="grid grid-cols-2 gap-2">
                  <Button type="button" size="sm" variant={mentorMode === "guide" ? "default" : "outline"}
                    onClick={() => { setMentorMode("guide"); setMentorReply(null); }}>{copy.findGuide}</Button>
                  <Button type="button" size="sm" variant={mentorMode === "debug" ? "default" : "outline"}
                    onClick={() => { setMentorMode("debug"); setMentorReply(null); }}>{copy.resolveError}</Button>
                </div>
                <Textarea rows={4} value={query} onChange={(event) => setQuery(event.target.value)}
                  placeholder={mentorMode === "guide"
                    ? copy.guidePlaceholder
                    : copy.errorPlaceholder} />
                <Button type="submit" className="w-full">
                  {mentorMode === "guide" ? copy.searchSolution : copy.analyzeError}
                </Button>
                {mentorReply && (
                  <div className="rounded-lg border bg-muted/30 p-3">
                    <div className="text-sm font-semibold">{mentorReply.title}</div>
                    <p className="mt-1 text-xs text-muted-foreground">{mentorReply.text}</p>
                    {mentorReply.url && (
                      <a href={mentorReply.url} target="_blank" rel="noopener noreferrer"
                        className="mt-2 block text-xs font-semibold text-primary underline">
                        {copy.officialSource}
                      </a>
                    )}
                  </div>
                )}
              </form>
            </div>
          </aside>
        </div>
        <section className="rounded-xl border p-4">
          <div className="mb-3">
            <div className="font-semibold">{copy.uiRulesTitle}</div>
            <p className="text-xs text-muted-foreground">
              {copy.uiRulesDescription}
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {UI_UX_RULES.map((rule) => (
              <div key={rule.title} className="rounded-lg border bg-background p-3">
                <div className="text-sm font-semibold text-primary">{rule.title}</div>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">{rule.text}</p>
              </div>
            ))}
          </div>
        </section>
      </CardContent>
    </Card>
  );
}
