"use client";

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Sparkles,
  X,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { CheckpointPractical } from "@/components/checkpoint/checkpoint-practical";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  getCheckpointById,
  scoreCheckpointQuiz,
} from "@/lib/learning/checkpoint-utils";
import { cn } from "@/lib/utils";
import { useLessonStore } from "@/store/lesson-store";

type Phase = "intro" | "quiz" | "practice" | "done";

export function CheckpointFlow({ checkpointId }: { checkpointId: string }) {
  const checkpoint = getCheckpointById(checkpointId);
  const closeCheckpoint = useLessonStore((state) => state.closeCheckpoint);
  const markCheckpointComplete = useLessonStore((state) => state.markCheckpointComplete);
  const goToNextLesson = useLessonStore((state) => state.goToNextLesson);

  const [phase, setPhase] = useState<Phase>("intro");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  if (!checkpoint) {
    return null;
  }

  const quizScore = scoreCheckpointQuiz(checkpoint, answers);

  const currentQuestion = checkpoint.questions[questionIndex];

  const totalSteps = checkpoint.questions.length + 1;
  const currentStepNumber =
    phase === "intro"
      ? 0
      : phase === "quiz"
        ? questionIndex + 1
        : phase === "practice"
          ? checkpoint.questions.length + 1
          : totalSteps;

  const progressPercent = Math.round((currentStepNumber / totalSteps) * 100);

  const handleSelectOption = (optionIndex: number) => {
    if (showExplanation) {
      return;
    }
    setSelectedOption(optionIndex);
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    if (questionIndex < checkpoint.questions.length - 1) {
      setQuestionIndex((value) => value + 1);
      setSelectedOption(null);
      setShowExplanation(false);
      return;
    }

    const score = scoreCheckpointQuiz(checkpoint, {
      ...answers,
      [currentQuestion.id]: selectedOption ?? -1,
    });

    if (!score.passed) {
      toast.error(
        `Test natijasi: ${score.correct}/${score.total}. Kamida ${checkpoint.passScorePercent}% kerak.`,
        { description: "Noto'g'ri savollarni qayta o'qing va urinib ko'ring." },
      );
      setQuestionIndex(0);
      setAnswers({});
      setSelectedOption(null);
      setShowExplanation(false);
      return;
    }

    toast.success(`Test o'tildi: ${score.percent}%`);
    setPhase("practice");
  };

  return (
    <div className="flex h-full min-h-0 flex-col bg-muted/30">
      <div className="flex items-center justify-between border-b border-border bg-card px-4 py-3">
        <div className="flex items-center gap-2">
          <ClipboardCheck className="h-5 w-5 text-emerald-600" />
          <div>
            <p className="text-sm font-semibold">{checkpoint.title}</p>
            <p className="text-xs text-muted-foreground">{checkpoint.subtitle}</p>
          </div>
        </div>
        <Button variant="ghost" size="icon-sm" onClick={closeCheckpoint} aria-label="Yopish">
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="border-b border-border bg-card/80 px-4 py-2">
        <div className="mb-1 flex justify-between text-xs text-muted-foreground">
          <span>Jarayon</span>
          <span>{progressPercent}%</span>
        </div>
        <Progress value={progressPercent} className="h-1.5" />
      </div>

      <div className="min-h-0 flex-1 overflow-auto p-4">
        {phase === "intro" ? (
          <Card className="mx-auto max-w-xl border-emerald-500/30 bg-emerald-500/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Sparkles className="h-5 w-5 text-emerald-600" />
                3–4 ta dars tugadi!
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                Bilimingizni mustahkamlash vaqti keldi. Avval <strong>qisqa test</strong>
                , keyin <strong>amaliy topshiriq</strong> bajarasiz.
              </p>
              <ul className="space-y-1">
                <li>• {checkpoint.questions.length} ta savol</li>
                <li>• 1 ta amaliy spreadsheet vazifasi</li>
                <li>
                  • O&apos;tish uchun kamida {checkpoint.passScorePercent}% to&apos;g&apos;ri
                  javob
                </li>
              </ul>
              <Button className="w-full" onClick={() => setPhase("quiz")}>
                Boshlash
                <ArrowRight className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        ) : null}

        {phase === "quiz" && currentQuestion ? (
          <Card className="mx-auto max-w-xl">
            <CardHeader className="pb-2">
              <p className="text-xs text-muted-foreground">
                Savol {questionIndex + 1} / {checkpoint.questions.length} — bitta javob tanlang
              </p>
              <CardTitle className="text-base leading-snug">{currentQuestion.question}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {currentQuestion.options.map((option, index) => {
                const isSelected = selectedOption === index;
                const isCorrectOption = index === currentQuestion.correctIndex;
                const answered = showExplanation && selectedOption !== null;
                return (
                  <button
                    key={option}
                    type="button"
                    disabled={showExplanation}
                    onClick={() => handleSelectOption(index)}
                    className={cn(
                      "w-full rounded-lg border px-3 py-2.5 text-left text-sm transition-colors",
                      !showExplanation && "hover:border-primary hover:bg-primary/5",
                      answered &&
                        isCorrectOption &&
                        "border-emerald-500 bg-emerald-500/15 font-medium",
                      answered &&
                        isSelected &&
                        !isCorrectOption &&
                        "border-rose-500 bg-rose-500/15",
                      answered && !isSelected && !isCorrectOption && "opacity-70",
                    )}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span>{option}</span>
                      {answered && isCorrectOption ? (
                        <span className="shrink-0 text-xs text-emerald-600">To&apos;g&apos;ri</span>
                      ) : null}
                      {answered && isSelected && !isCorrectOption ? (
                        <span className="shrink-0 text-xs text-rose-600">Siz tanladingiz</span>
                      ) : null}
                    </span>
                  </button>
                );
              })}

              {showExplanation && selectedOption !== null ? (
                <div
                  className={cn(
                    "space-y-2 rounded-lg border p-3 text-sm",
                    selectedOption === currentQuestion.correctIndex
                      ? "border-emerald-500/40 bg-emerald-500/10"
                      : "border-rose-500/40 bg-rose-500/10",
                  )}
                >
                  <p className="flex items-center gap-2 font-semibold">
                    {selectedOption === currentQuestion.correctIndex ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        To&apos;g&aposri javob!
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4 text-rose-600" />
                        Noto&apos;g&aposri javob
                      </>
                    )}
                  </p>
                  {selectedOption !== currentQuestion.correctIndex ? (
                    <p>
                      <span className="text-muted-foreground">To&apos;g&apos;ri javob: </span>
                      <strong>
                        {currentQuestion.options[currentQuestion.correctIndex]}
                      </strong>
                    </p>
                  ) : null}
                  <p className="leading-relaxed text-muted-foreground">
                    <span className="font-medium text-foreground">Izoh: </span>
                    {currentQuestion.explanation}
                  </p>
                </div>
              ) : null}

              {showExplanation ? (
                <Button className="w-full" onClick={handleNextQuestion}>
                  {questionIndex < checkpoint.questions.length - 1 ? (
                    <>
                      Keyingi savol
                      <ArrowRight className="h-4 w-4" />
                    </>
                  ) : scoreCheckpointQuiz(checkpoint, answers).passed ? (
                    <>
                      Amaliy topshiriqqa o&apos;tish
                      <ArrowRight className="h-4 w-4" />
                    </>
                  ) : (
                    <>Testni qayta boshlash</>
                  )}
                </Button>
              ) : null}
            </CardContent>
          </Card>
        ) : null}

        {phase === "practice" ? (
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-center text-sm">
              Test o&apos;tildi ({quizScore.correct}/{quizScore.total}). Endi amaliy qism: pastdagi
              Excel oynasida <strong>o&apos;zingiz hisoblang</strong> (javob oldindan berilmaydi).
            </div>
            <Card className="border-0 shadow-none">
              <CardContent className="px-0 pt-0">
                <CheckpointPractical
                  checkpoint={checkpoint}
                  onPassed={() => {
                    markCheckpointComplete(checkpoint.id);
                    toast.success("Modul tekshiruvi tugadi! Keyingi modul ochildi.");
                  }}
                />
              </CardContent>
            </Card>
            <Button variant="outline" onClick={() => setPhase("quiz")}>
              <ArrowLeft className="h-4 w-4" />
              Testga qaytish
            </Button>
          </div>
        ) : null}

        {phase === "done" ? (
          <Card className="mx-auto max-w-xl border-emerald-500/40 bg-emerald-500/10">
            <CardContent className="flex flex-col items-center gap-4 py-8 text-center">
              <CheckCircle2 className="h-12 w-12 text-emerald-500" />
              <div>
                <p className="text-lg font-semibold">Tekshiruv tugadi!</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Endi <strong>2-modul</strong> ochiladi — birinchi dars: SUM va AVERAGE.
                </p>
              </div>
              <div className="flex w-full flex-col gap-2 sm:flex-row">
                <Button variant="outline" className="flex-1" onClick={closeCheckpoint}>
                  1-modulda qolish
                </Button>
                <Button
                  className="flex-1"
                  onClick={() => {
                    markCheckpointComplete(checkpoint.id);
                    closeCheckpoint();
                    goToNextLesson();
                  }}
                >
                  2-modulni boshlash
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : null}
      </div>
    </div>
  );
}
