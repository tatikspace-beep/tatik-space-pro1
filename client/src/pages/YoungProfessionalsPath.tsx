import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  BookOpenCheck,
  Check,
  Clock3,
  Database,
  Play,
  RotateCcw,
  Save,
  Sparkles,
} from "lucide-react";
import { Link } from "wouter";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { YoungProfessionalsExerciseLab } from "@/components/YoungProfessionalsExerciseLab";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  AGE_GROUPS,
  calculateCurriculumDuration,
  FULL_CURRICULUM,
  type AgeGroupId,
  type Exercise,
  type TrackId,
} from "@/data/youngProfessionalsCurriculum";
import {
  formatDataPathCopy,
  getDataMissionContent,
  getDataPathCopy,
} from "@/data/youngProfessionalsDataLocalization";
import { getDataMission } from "@/data/youngProfessionalsInteractive";
import {
  getCodingMissionContent,
  hasCodingActivityLocalization,
} from "@/data/youngProfessionalsActivityLocalization";
import {
  formatAgeCaption,
  getPathPageCopy,
} from "@/data/youngProfessionalsPathLocalization";

const STORAGE_KEY = "tatik-young-professionals-progress-v1";

type PathState = {
  ageGroup: AgeGroupId;
  minutesPerSession: number;
  sessionsPerWeek: number;
  completedMinutes: Record<string, number>;
};

const DEFAULT_STATE: PathState = {
  ageGroup: "8-10",
  minutesPerSession: 10,
  sessionsPerWeek: 5,
  completedMinutes: {},
};

const TOOLS_BY_AGE: Record<AgeGroupId, string[]> = {
  "5-7": ["ScratchJr"],
  "8-10": ["Scratch"],
  "11-13": ["Python", "CSV"],
  "14-17": ["Python", "Jupyter", "Pandas", "SQL", "Matplotlib"],
};

function hasLocalSavedState() {
  try {
    return (
      typeof window !== "undefined" &&
      Boolean(window.localStorage.getItem(STORAGE_KEY))
    );
  } catch (error) {
    console.error(
      "[Pausa mentale] Impossibile leggere lo stato di salvataggio locale.",
      error
    );
    return false;
  }
}

function readSavedState(): PathState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const saved: unknown = JSON.parse(
      window.localStorage.getItem(STORAGE_KEY) || "null"
    );
    if (!saved || typeof saved !== "object") return DEFAULT_STATE;
    const value = saved as Partial<PathState>;
    const ageGroup =
      AGE_GROUPS.find(group => group.id === value.ageGroup)?.id ??
      DEFAULT_STATE.ageGroup;
    const minutes = Number(value.minutesPerSession);
    const frequency = Number(value.sessionsPerWeek);
    const completedMinutes =
      value.completedMinutes && typeof value.completedMinutes === "object"
        ? Object.fromEntries(
            Object.entries(value.completedMinutes).filter(
              (entry): entry is [string, number] =>
                /^(5-7|8-10|11-13|14-17):(coding|data)-\d{2}$/.test(entry[0]) &&
                Number.isInteger(entry[1]) &&
                entry[1] >= 0 &&
                entry[1] <= 50
            )
          )
        : {};
    return {
      ageGroup,
      minutesPerSession:
        Number.isInteger(minutes) &&
        minutes >= 10 &&
        minutes <= 60 &&
        minutes % 5 === 0
          ? minutes
          : 10,
      sessionsPerWeek:
        Number.isInteger(frequency) && frequency >= 1 && frequency <= 7
          ? frequency
          : 5,
      completedMinutes,
    };
  } catch (error) {
    console.warn(
      "[Pausa mentale] Impossibile leggere i progressi locali salvati.",
      error
    );
    return DEFAULT_STATE;
  }
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const remainder = (seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainder}`;
}

export default function YoungProfessionalsPath() {
  const { language } = useLanguage();
  const isItalian = language === "it";
  const pageCopy = getPathPageCopy(language);
  const dataPathCopy = getDataPathCopy(language);
  const { user, loading: authLoading } = useAuth();
  const progressQuery = trpc.pausaMentale.getProgress.useQuery(undefined, {
    enabled: Boolean(user),
    retry: false,
  });
  const saveProgress = trpc.pausaMentale.saveProgress.useMutation();
  const saveProgressMutation = saveProgress.mutate;
  const [pathState, setPathState] = useState<PathState>(readSavedState);
  const [activeTrack, setActiveTrack] = useState<TrackId>("coding");
  const [selectedExerciseId, setSelectedExerciseId] = useState<string | null>(
    null
  );
  const [solvedExerciseId, setSolvedExerciseId] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(
    DEFAULT_STATE.minutesPerSession * 60
  );
  const [timerRunning, setTimerRunning] = useState(false);
  const [sessionStarted, setSessionStarted] = useState(false);
  const [cloudReady, setCloudReady] = useState(false);
  const [hasSynced, setHasSynced] = useState(false);
  const [localSaveFailed, setLocalSaveFailed] = useState(false);

  const track = FULL_CURRICULUM[pathState.ageGroup];
  const trackLabel = isItalian
    ? track.label
    : formatAgeCaption(language, pathState.ageGroup);
  const tools = isItalian ? track.tools : TOOLS_BY_AGE[pathState.ageGroup];
  const exercises = track[activeTrack];
  const selectedExercise =
    exercises.find(exercise => exercise.id === selectedExerciseId) ?? null;
  const displayedExercises =
    language === "it"
      ? exercises
      : exercises.map(exercise => {
          if (activeTrack === "coding") {
            const content = getCodingMissionContent(
              language,
              pathState.ageGroup,
              exercise.id
            );
            return content ? { ...exercise, ...content } : exercise;
          }
          const mission = getDataMission(exercise.id);
          return mission
            ? {
                ...exercise,
                ...getDataMissionContent(
                  language,
                  pathState.ageGroup,
                  mission.id
                ),
              }
            : exercise;
        });
  const displayedSelectedExercise = selectedExercise
    ? (displayedExercises.find(
        exercise => exercise.id === selectedExercise.id
      ) ?? selectedExercise)
    : null;
  const selectedMinutes = selectedExercise
    ? (pathState.completedMinutes[selectedExercise.id] ?? 0)
    : 0;
  const isSelectedSolved = Boolean(
    selectedExercise && solvedExerciseId === selectedExercise.id
  );
  const sessionMinutes = selectedExercise
    ? Math.min(
        pathState.minutesPerSession,
        selectedExercise.durationMinutes - selectedMinutes
      )
    : pathState.minutesPerSession;
  const duration = useMemo(
    () =>
      calculateCurriculumDuration(
        pathState.minutesPerSession,
        pathState.sessionsPerWeek
      ),
    [pathState.minutesPerSession, pathState.sessionsPerWeek]
  );
  const completedCount = [...track.coding, ...track.data].filter(
    exercise =>
      (pathState.completedMinutes[exercise.id] ?? 0) >= exercise.durationMinutes
  ).length;
  const completedPercentage = Math.round((completedCount / 32) * 100);
  useEffect(() => {
    if (!user) {
      if (!authLoading) setCloudReady(true);
      return;
    }
    if (progressQuery.isLoading) return;
    if (progressQuery.error) {
      console.error(
        "[Pausa mentale] Sincronizzazione progressi non riuscita.",
        progressQuery.error
      );
      setCloudReady(true);
      return;
    }
    if (!hasSynced && progressQuery.data) {
      const local = readSavedState();
      const hasLocalState = hasLocalSavedState();
      const remote = progressQuery.data;
      const remoteAgeGroup =
        AGE_GROUPS.find(group => group.id === remote.ageGroup)?.id ??
        DEFAULT_STATE.ageGroup;
      const remoteMinutes = remote.completedMinutes as Record<string, number>;
      const merged: PathState = {
        ageGroup: hasLocalState ? local.ageGroup : remoteAgeGroup,
        minutesPerSession: hasLocalState
          ? local.minutesPerSession
          : remote.minutesPerSession,
        sessionsPerWeek: hasLocalState
          ? local.sessionsPerWeek
          : remote.sessionsPerWeek,
        completedMinutes: { ...remoteMinutes },
      };
      for (const [id, minutes] of Object.entries(local.completedMinutes)) {
        merged.completedMinutes[id] = Math.max(
          merged.completedMinutes[id] ?? 0,
          minutes
        );
      }
      setPathState(merged);
    }
    setHasSynced(true);
    setCloudReady(true);
  }, [
    authLoading,
    hasSynced,
    progressQuery.data,
    progressQuery.error,
    progressQuery.isLoading,
    user,
  ]);

  useEffect(() => {
    if (!cloudReady) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(pathState));
      setLocalSaveFailed(false);
    } catch (error) {
      console.error(
        "[Pausa mentale] Impossibile salvare i progressi sul dispositivo.",
        error
      );
      setLocalSaveFailed(true);
    }
    if (user && cloudReady && !progressQuery.error) {
      saveProgressMutation(pathState);
    }
  }, [cloudReady, pathState, progressQuery.error, saveProgressMutation, user]);

  useEffect(() => {
    setSecondsLeft(sessionMinutes * 60);
    setTimerRunning(false);
    setSessionStarted(false);
  }, [selectedExerciseId, pathState.minutesPerSession, sessionMinutes]);

  useEffect(() => {
    if (!selectedExerciseId) return;
    document
      .getElementById("exercise-detail")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [selectedExerciseId]);

  useEffect(() => {
    if (!isSelectedSolved) return;
    document
      .getElementById("exercise-session-action")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [isSelectedSolved]);

  useEffect(() => {
    if (!timerRunning) return;
    if (secondsLeft <= 0) {
      setTimerRunning(false);
      return;
    }
    const timerId = window.setTimeout(
      () => setSecondsLeft(value => Math.max(0, value - 1)),
      1000
    );
    return () => window.clearTimeout(timerId);
  }, [secondsLeft, timerRunning]);

  const updateSettings = (
    settings: Partial<
      Pick<PathState, "ageGroup" | "minutesPerSession" | "sessionsPerWeek">
    >
  ) => {
    setPathState(current => ({ ...current, ...settings }));
    setSelectedExerciseId(null);
    setSolvedExerciseId(null);
  };

  const markSessionComplete = (exercise: Exercise) => {
    if (
      !isSelectedSolved ||
      !sessionStarted ||
      secondsLeft > 0 ||
      selectedExerciseId !== exercise.id
    )
      return;
    setPathState(current => {
      const currentMinutes = current.completedMinutes[exercise.id] ?? 0;
      const minutesToAdd = Math.min(
        current.minutesPerSession,
        exercise.durationMinutes - currentMinutes
      );
      return {
        ...current,
        completedMinutes: {
          ...current.completedMinutes,
          [exercise.id]: Math.min(
            exercise.durationMinutes,
            currentMinutes + minutesToAdd
          ),
        },
      };
    });
    setTimerRunning(false);
    setSessionStarted(false);
  };

  const resetProgress = () => {
    setPathState(current => ({ ...current, completedMinutes: {} }));
    setSelectedExerciseId(null);
    setSolvedExerciseId(null);
    setTimerRunning(false);
    setSessionStarted(false);
  };

  const continueLabel = !selectedExercise
    ? ""
    : exercises.findIndex(exercise => exercise.id === selectedExercise.id) <
        exercises.length - 1
      ? dataPathCopy.nextExercise
      : activeTrack === "coding"
        ? dataPathCopy.openData
        : dataPathCopy.backToExercises;

  const continueToNextExercise = () => {
    if (!selectedExercise) return;
    const index = exercises.findIndex(
      exercise => exercise.id === selectedExercise.id
    );
    setSolvedExerciseId(null);
    setTimerRunning(false);
    setSessionStarted(false);
    if (index >= 0 && index < exercises.length - 1) {
      setSelectedExerciseId(exercises[index + 1].id);
    } else if (activeTrack === "coding") {
      setActiveTrack("data");
      setSelectedExerciseId(track.data[0].id);
    } else {
      setSelectedExerciseId(null);
    }
  };

  const isSelectedComplete = selectedExerciseMinutesComplete(
    selectedExercise,
    selectedMinutes
  );

  return (
    <main className="min-h-screen bg-background">
      <Seo
        title="Percorso Coding e Data Analysis per ragazzi | Tatik.space"
        description="Un percorso pratico di 128 esercizi per età 5–17 anni, con sessioni da 10 minuti, timer e progressi salvabili."
        path="/pausa-mentale/percorso"
        language={language}
      />
      <section className="border-b bg-gradient-to-br from-primary/10 via-background to-emerald-500/10">
        <div className="container max-w-6xl px-4 py-8 md:py-12">
          <Link
            href="/pausa-mentale"
            className="mb-7 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> {pageCopy.back}
          </Link>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1 text-sm text-muted-foreground">
                <Sparkles className="h-4 w-4 text-primary" />
                {pageCopy.eyebrow}
              </div>
              <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
                {pageCopy.title}
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
                {pageCopy.intro}
              </p>
            </div>
            <Card className="w-full shrink-0 md:max-w-xs">
              <CardContent className="flex items-center gap-4 p-5">
                <div className="rounded-xl bg-primary/10 p-3 text-primary">
                  <Clock3 className="h-6 w-6" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-muted-foreground">
                    {pageCopy.timer}
                  </p>
                  <p
                    className="font-mono text-3xl font-bold tabular-nums"
                    aria-live="polite"
                  >
                    {formatTime(secondsLeft)}
                  </p>
                  <p className="max-w-40 truncate text-xs text-muted-foreground">
                    {displayedSelectedExercise
                      ? displayedSelectedExercise.title
                      : dataPathCopy.chooseExercise}
                  </p>
                </div>
                <div className="ml-auto flex gap-2">
                  <Button
                    type="button"
                    size="icon"
                    variant={timerRunning ? "secondary" : "default"}
                    aria-label={
                      timerRunning
                        ? dataPathCopy.pauseTimer
                        : dataPathCopy.startTimer
                    }
                    disabled={
                      !selectedExercise ||
                      !isSelectedSolved ||
                      isSelectedComplete ||
                      secondsLeft === 0
                    }
                    onClick={() => {
                      setSessionStarted(true);
                      setTimerRunning(value => !value);
                    }}
                  >
                    {timerRunning ? (
                      <span aria-hidden="true">Ⅱ</span>
                    ) : (
                      <Play className="h-4 w-4" />
                    )}
                  </Button>
                  <Button
                    type="button"
                    size="icon"
                    variant="outline"
                    aria-label={dataPathCopy.resetTimer}
                    disabled={!selectedExercise || isSelectedComplete}
                    onClick={() => {
                      setTimerRunning(false);
                      setSessionStarted(false);
                      setSecondsLeft(sessionMinutes * 60);
                    }}
                  >
                    <RotateCcw className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <div className="container max-w-6xl space-y-8 px-4 py-8 md:py-12">
        <section aria-labelledby="age-heading">
          <div className="mb-3 flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
              1
            </span>
            <h2 id="age-heading" className="text-lg font-semibold">
              {pageCopy.chooseAge}
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {AGE_GROUPS.map(group => (
              <button
                key={group.id}
                type="button"
                aria-pressed={pathState.ageGroup === group.id}
                onClick={() => updateSettings({ ageGroup: group.id })}
                className={`rounded-xl border p-4 text-left transition hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  pathState.ageGroup === group.id
                    ? "border-primary bg-primary/5 shadow-sm"
                    : "bg-card"
                }`}
              >
                <span className="font-semibold">
                  {isItalian
                    ? group.label
                    : formatAgeCaption(language, group.id)}
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">
                  {isItalian ? group.description : pageCopy.ageDescription}
                </span>
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            <strong className="text-foreground">{pageCopy.tools}</strong>{" "}
            {tools.join(" · ")}
          </p>
        </section>

        <section aria-labelledby="pace-heading">
          <div className="mb-3 flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
              2
            </span>
            <h2 id="pace-heading" className="text-lg font-semibold">
              {pageCopy.setPace}
            </h2>
          </div>
          <Card>
            <CardContent className="space-y-6 p-5 md:p-6">
              <p className="text-sm text-muted-foreground">
                {pageCopy.paceIntro}
              </p>
              <div className="grid gap-6 md:grid-cols-2">
                <label className="space-y-2 text-sm">
                  <span className="flex justify-between gap-2">
                    <span>{pageCopy.minutesPerSession}</span>
                    <strong className="text-primary">
                      {pathState.minutesPerSession} {isItalian ? "min" : "min"}
                    </strong>
                  </span>
                  <input
                    aria-label={pageCopy.minutesPerSession}
                    type="range"
                    min={10}
                    max={60}
                    step={5}
                    value={pathState.minutesPerSession}
                    onChange={event =>
                      updateSettings({
                        minutesPerSession: Number(event.target.value),
                      })
                    }
                    className="w-full accent-primary"
                  />
                  <span className="flex justify-between text-xs text-muted-foreground">
                    <span>10 min</span>
                    <span>60 min</span>
                  </span>
                </label>
                <label className="space-y-2 text-sm">
                  <span className="flex justify-between gap-2">
                    <span>{pageCopy.sessionsPerWeek}</span>
                    <strong className="text-primary">
                      {pathState.sessionsPerWeek} {pageCopy.times}
                    </strong>
                  </span>
                  <input
                    aria-label={pageCopy.sessionsPerWeek}
                    type="range"
                    min={1}
                    max={7}
                    step={1}
                    value={pathState.sessionsPerWeek}
                    onChange={event =>
                      updateSettings({
                        sessionsPerWeek: Number(event.target.value),
                      })
                    }
                    className="w-full accent-primary"
                  />
                  <span className="flex justify-between text-xs text-muted-foreground">
                    <span>1</span>
                    <span>7</span>
                  </span>
                </label>
              </div>
              <div className="grid gap-3 border-t pt-5 sm:grid-cols-3">
                <DurationCard
                  title={pageCopy.coding}
                  weeks={duration.weeksPerTrack}
                  months={duration.monthsPerTrack}
                  monthsLabel={pageCopy.months}
                  weeksLabel={pageCopy.estimatedWeeks}
                  minutesLabel={pageCopy.estimatedMinutes}
                />
                <DurationCard
                  title={pageCopy.dataAnalysis}
                  weeks={duration.weeksPerTrack}
                  months={duration.monthsPerTrack}
                  monthsLabel={pageCopy.months}
                  weeksLabel={pageCopy.estimatedWeeks}
                  minutesLabel={pageCopy.estimatedMinutes}
                />
                <div className="rounded-xl border border-primary/30 bg-primary/5 p-4">
                  <p className="text-sm text-muted-foreground">
                    {pageCopy.fullPath}
                  </p>
                  <p className="mt-1 text-2xl font-bold text-primary">
                    {duration.monthsTotal} {pageCopy.months}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {duration.weeksTotal} {pageCopy.estimatedWeeks}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section aria-labelledby="exercises-heading">
          <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  3
                </span>
                <h2 id="exercises-heading" className="text-lg font-semibold">
                  {dataPathCopy.chooseExercise}
                </h2>
              </div>
              <p className="text-sm text-muted-foreground">
                {dataPathCopy.activityDuration}
              </p>
              {!isItalian &&
                activeTrack === "coding" &&
                !hasCodingActivityLocalization(
                  language,
                  pathState.ageGroup
                ) && (
                  <p className="mt-1 text-xs text-muted-foreground">
                    {pageCopy.instructionsInItalian}
                  </p>
                )}
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span>
                {completedCount}/32 {dataPathCopy.completed}
              </span>
              {completedCount > 0 && (
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={resetProgress}
                >
                  <RotateCcw className="mr-2 h-4 w-4" /> {dataPathCopy.reset}
                </Button>
              )}
            </div>
          </div>
          <Progress
            value={completedPercentage}
            aria-label={`${completedPercentage}%`}
            className="mb-5 h-2"
          />
          <div
            className="mb-5 flex flex-wrap gap-2"
            role="tablist"
            aria-label={pageCopy.tracks}
          >
            <Button
              type="button"
              role="tab"
              aria-selected={activeTrack === "coding"}
              onClick={() => {
                setActiveTrack("coding");
                setSelectedExerciseId(null);
                setSolvedExerciseId(null);
              }}
            >
              <BookOpenCheck className="mr-2 h-4 w-4" /> {pageCopy.coding} · 16
            </Button>
            <Button
              type="button"
              role="tab"
              aria-selected={activeTrack === "data"}
              variant={activeTrack === "data" ? "default" : "outline"}
              onClick={() => {
                setActiveTrack("data");
                setSelectedExerciseId(null);
                setSolvedExerciseId(null);
              }}
            >
              <Database className="mr-2 h-4 w-4" /> {pageCopy.dataAnalysis} · 16
            </Button>
          </div>
          {selectedExercise && (
            <section aria-labelledby="exercise-detail-title" className="mb-5">
              <Card
                className="scroll-mt-24 border-primary/30"
                id="exercise-detail"
              >
                <CardHeader>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <CardDescription>
                        {trackLabel} ·{" "}
                        {activeTrack === "coding"
                          ? pageCopy.coding
                          : pageCopy.dataAnalysis}
                      </CardDescription>
                      <CardTitle
                        id="exercise-detail-title"
                        className="mt-1 text-2xl"
                      >
                        {displayedSelectedExercise?.title}
                      </CardTitle>
                    </div>
                    <div className="rounded-lg bg-muted px-3 py-2 text-sm">
                      {selectedMinutes}/50 {dataPathCopy.minutesCompleted}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div>
                    <h3 className="font-semibold">{dataPathCopy.goal}</h3>
                    <p className="mt-1 text-muted-foreground">
                      {displayedSelectedExercise?.goal}
                    </p>
                  </div>
                  <YoungProfessionalsExerciseLab
                    key={`${pathState.ageGroup}:${activeTrack}:${selectedExercise.id}`}
                    ageGroup={pathState.ageGroup}
                    exerciseId={selectedExercise.id}
                    exerciseTitle={
                      displayedSelectedExercise?.title ?? selectedExercise.title
                    }
                    exerciseTask={
                      displayedSelectedExercise?.task ?? selectedExercise.task
                    }
                    exerciseHint={
                      displayedSelectedExercise?.hint ?? selectedExercise.hint
                    }
                    track={activeTrack}
                    isItalian={isItalian}
                    language={language}
                    onSolved={() => setSolvedExerciseId(selectedExercise.id)}
                  />
                  <details className="rounded-lg border p-4">
                    <summary className="cursor-pointer font-semibold">
                      {dataPathCopy.optionalProject}
                    </summary>
                    <p className="mt-3 leading-relaxed text-muted-foreground">
                      {displayedSelectedExercise?.task}
                    </p>
                    <p className="mt-3 text-sm text-muted-foreground">
                      <strong className="text-foreground">
                        {dataPathCopy.suggestedTools}
                      </strong>{" "}
                      {tools.join(" · ")}
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      <strong className="text-foreground">
                        {dataPathCopy.tip}
                      </strong>{" "}
                      {displayedSelectedExercise?.hint}
                    </p>
                  </details>
                  <p className="text-sm text-muted-foreground">
                    {dataPathCopy.solveChallenge}
                  </p>
                  {isSelectedSolved && (
                    <p
                      role="status"
                      className="rounded-md border border-primary/20 bg-primary/5 p-3 text-sm"
                    >
                      {formatDataPathCopy(
                        dataPathCopy.challengePassed,
                        sessionMinutes
                      )}
                    </p>
                  )}
                  <div
                    id="exercise-session-action"
                    className="scroll-mt-24 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                  >
                    <p className="text-sm text-muted-foreground">
                      {`${dataPathCopy.session}: ${sessionMinutes} ${sessionMinutes === 1 ? dataPathCopy.minute : dataPathCopy.minutes}.`}
                    </p>
                    <Button
                      type="button"
                      disabled={
                        !isSelectedSolved ||
                        isSelectedComplete ||
                        (sessionStarted && secondsLeft > 0)
                      }
                      onClick={() => {
                        if (!sessionStarted) {
                          setSessionStarted(true);
                          setTimerRunning(true);
                          return;
                        }
                        markSessionComplete(selectedExercise);
                      }}
                    >
                      {isSelectedComplete
                        ? dataPathCopy.exerciseComplete
                        : !sessionStarted
                          ? formatDataPathCopy(
                              dataPathCopy.startSession,
                              sessionMinutes
                            )
                          : secondsLeft > 0
                            ? dataPathCopy.sessionInProgress
                            : formatDataPathCopy(
                                dataPathCopy.confirmSession,
                                sessionMinutes
                              )}
                    </Button>
                    {isSelectedSolved && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={continueToNextExercise}
                      >
                        {continueLabel} →
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </section>
          )}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {displayedExercises.map((exercise, index) => {
              const minutesDone = pathState.completedMinutes[exercise.id] ?? 0;
              const complete = minutesDone >= exercise.durationMinutes;
              const solved = solvedExerciseId === exercise.id;
              return (
                <button
                  key={exercise.id}
                  type="button"
                  aria-pressed={selectedExerciseId === exercise.id}
                  onClick={() => {
                    setTimerRunning(false);
                    setSessionStarted(false);
                    setSolvedExerciseId(null);
                    setSelectedExerciseId(exercise.id);
                  }}
                  className={`rounded-xl border p-4 text-left transition hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    selectedExerciseId === exercise.id
                      ? "border-primary bg-primary/5"
                      : complete
                        ? "border-emerald-500/50 bg-emerald-500/5"
                        : "bg-card"
                  }`}
                >
                  <span className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span>
                      {dataPathCopy.exercise} {index + 1}
                    </span>
                    {complete ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300">
                        <Check className="h-3.5 w-3.5" />{" "}
                        {dataPathCopy.completed}
                      </span>
                    ) : solved ? (
                      <span className="text-primary">
                        {dataPathCopy.challengePassedShort}
                      </span>
                    ) : (
                      <span>{minutesDone}/50 min</span>
                    )}
                  </span>
                  <span className="mt-2 block font-semibold">
                    {exercise.title}
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {exercise.goal}
                  </span>
                  <Progress
                    value={(minutesDone / 50) * 100}
                    aria-label={`${minutesDone}/50 ${dataPathCopy.minutesCompleted}`}
                    className="mt-3 h-1.5"
                  />
                </button>
              );
            })}
          </div>
        </section>

        <Card>
          <CardContent className="flex flex-col gap-3 p-5 text-sm text-muted-foreground sm:flex-row sm:items-start">
            <Save className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <div>
              <p className="font-medium text-foreground">
                {user ? pageCopy.progressSynced : pageCopy.progressLocal}
              </p>
              <p className="mt-1">{pageCopy.privacy}</p>
              {user && (saveProgress.isError || progressQuery.error) && (
                <p role="alert" className="mt-2 font-medium text-destructive">
                  {pageCopy.syncFailed}
                </p>
              )}
              {localSaveFailed && (
                <p role="alert" className="mt-2 font-medium text-destructive">
                  {pageCopy.localSaveFailed}
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

function selectedExerciseMinutesComplete(
  exercise: Exercise | null,
  minutes: number
) {
  return Boolean(exercise && minutes >= exercise.durationMinutes);
}

function DurationCard({
  title,
  weeks,
  months,
  monthsLabel,
  weeksLabel,
  minutesLabel,
}: {
  title: string;
  weeks: number;
  months: number;
  monthsLabel: string;
  weeksLabel: string;
  minutesLabel: string;
}) {
  return (
    <div className="rounded-xl border p-4">
      <p className="text-sm text-muted-foreground">{title}</p>
      <p className="mt-1 text-2xl font-bold">
        {months} {monthsLabel}
      </p>
      <p className="text-xs text-muted-foreground">
        {weeks} {weeksLabel} · 800 {minutesLabel}
      </p>
    </div>
  );
}
