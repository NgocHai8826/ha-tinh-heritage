"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Trophy,
  Play,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowRight,
  RotateCcw,
  Loader2,
  Lock,
  Medal,
} from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { useLanguage } from "@/components/LanguageProvider";

interface QuizClientQuestion {
  id: string;
  question: { vi: string; en: string };
  options: { vi: string[]; en: string[] };
  difficulty: "easy" | "medium" | "hard";
  relatedType: "heritage" | "vigiam";
  relatedTitle: string;
}

interface CheckedFeedback {
  selectedShuffledIndex: number;
  correctShuffledIndex: number;
  isCorrect: boolean;
  explanation: { vi: string; en: string };
}

interface LeaderboardRow {
  rank: number;
  userId: string;
  userName: string;
  bestScore: number;
  totalScore: number;
  attempts: number;
  bestTime: number;
}

interface MyHistoryRow {
  _id: string;
  score: number;
  correctCount: number;
  totalQuestions: number;
  durationSeconds: number;
  completedAt: string;
}

export function QuizArena() {
  const { user, loading: authLoading, refreshUser } = useAuth();
  const { lang } = useLanguage();

  const [questionCount, setQuestionCount] = useState(10);
  const [topic, setTopic] = useState<"all" | "heritage" | "vigiam">("all");

  const [quizToken, setQuizToken] = useState<string | null>(null);
  const [questions, setQuestions] = useState<QuizClientQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [feedbackMap, setFeedbackMap] = useState<
    Record<string, CheckedFeedback>
  >({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [phase, setPhase] = useState<"lobby" | "playing" | "finished">("lobby");

  const [submitting, setSubmitting] = useState(false);
  const [checking, setChecking] = useState(false);
  const [starting, setStarting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [finalResult, setFinalResult] = useState<{
    score: number;
    accuracyScore: number;
    speedBonus: number;
    correctCount: number;
    totalQuestions: number;
    durationSeconds: number;
  } | null>(null);

  const [leaderboard, setLeaderboard] = useState<LeaderboardRow[]>([]);
  const [leaderboardPeriod, setLeaderboardPeriod] = useState<"week" | "month" | "all">("all");
  const [myHistory, setMyHistory] = useState<MyHistoryRow[]>([]);
  const [bankCount, setBankCount] = useState(0);
  const [bankLoaded, setBankLoaded] = useState(false);

  const loadLeaderboard = useCallback(async (period: "week" | "month" | "all" = leaderboardPeriod) => {
    try {
      const res = await fetch(`/api/quiz/leaderboard?period=${period}`, { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as {
          totalQuestionsInBank?: number;
          leaderboard?: LeaderboardRow[];
          myHistory?: MyHistoryRow[];
        };
        setBankCount(data.totalQuestionsInBank ?? 0);
        setLeaderboard(data.leaderboard ?? []);
        setMyHistory(data.myHistory ?? []);
      }
    } catch {
      // ignore transient error
    } finally {
      setBankLoaded(true);
    }
  }, [leaderboardPeriod]);

  useEffect(() => {
    let active = true;
    fetch(`/api/quiz/leaderboard?period=${leaderboardPeriod}`, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            totalQuestionsInBank?: number;
            leaderboard?: LeaderboardRow[];
            myHistory?: MyHistoryRow[];
          } | null
        ) => {
          if (!active || !data) return;
          setBankCount(data.totalQuestionsInBank ?? 0);
          setLeaderboard(data.leaderboard ?? []);
          setMyHistory(data.myHistory ?? []);
        }
      )
      .catch(() => undefined)
      .finally(() => {
        if (active) setBankLoaded(true);
      });
    return () => {
      active = false;
    };
  }, [user, leaderboardPeriod]);

  useEffect(() => {
    const handleHeritageUpdated = () => {
      void loadLeaderboard();
    };
    window.addEventListener("heritage:updated", handleHeritageUpdated);
    const interval = setInterval(() => {
      void loadLeaderboard();
    }, 5 * 60 * 1000);
    return () => {
      window.removeEventListener("heritage:updated", handleHeritageUpdated);
      clearInterval(interval);
    };
  }, [loadLeaderboard]);

  useEffect(() => {
    if (phase !== "playing") return;
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [phase]);

  async function handleStartQuiz() {
    setStarting(true);
    setErrorMessage(null);

    try {
      const res = await fetch(
        `/api/quiz/start?count=${questionCount}&topic=${topic}`,
        { cache: "no-store" }
      );
      const data = (await res.json()) as {
        ok?: boolean;
        quizToken?: string;
        questions?: QuizClientQuestion[];
        error?: string;
      };

      if (!res.ok || !data.quizToken || !data.questions?.length) {
        setErrorMessage(data.error ?? "Không thể bắt đầu lượt chơi Quiz.");
        return;
      }

      setQuizToken(data.quizToken);
      setQuestions(data.questions);
      setCurrentIdx(0);
      setFeedbackMap({});
      setElapsedSeconds(0);
      setFinalResult(null);
      setPhase("playing");
    } catch {
      setErrorMessage("Lỗi kết nối máy chủ khi khởi tạo bài Quiz.");
    } finally {
      setStarting(false);
    }
  }

  async function handleSelectOption(
    question: QuizClientQuestion,
    shuffledIdx: number
  ) {
    if (!quizToken || checking || feedbackMap[question.id]) return;
    setChecking(true);

    try {
      const res = await fetch("/api/quiz/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          quizToken,
          questionId: question.id,
          selectedShuffledIndex: shuffledIdx,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        isCorrect?: boolean;
        correctShuffledIndex?: number;
        explanation?: { vi: string; en: string };
      };

      if (res.ok && data.explanation !== undefined) {
        setFeedbackMap((prev) => ({
          ...prev,
          [question.id]: {
            selectedShuffledIndex: shuffledIdx,
            correctShuffledIndex: data.correctShuffledIndex ?? 0,
            isCorrect: Boolean(data.isCorrect),
            explanation: data.explanation!,
          },
        }));
      }
    } finally {
      setChecking(false);
    }
  }

  async function handleFinishQuiz() {
    if (!quizToken || submitting) return;
    setSubmitting(true);

    try {
      const answers = questions.map((q) => ({
        questionId: q.id,
        selectedShuffledIndex: feedbackMap[q.id]?.selectedShuffledIndex ?? -1,
      }));

      const res = await fetch("/api/quiz/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          quizToken,
          durationSeconds: elapsedSeconds,
          answers,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        result?: {
          score: number;
          accuracyScore: number;
          speedBonus: number;
          correctCount: number;
          totalQuestions: number;
          durationSeconds: number;
        };
        error?: string;
      };

      if (res.ok && data.result) {
        setFinalResult(data.result);
        setPhase("finished");
        await Promise.all([refreshUser(), loadLeaderboard()]);
      } else {
        setErrorMessage(data.error ?? "Không thể lưu kết quả Quiz.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  const currentQuestion = questions[currentIdx];
  const currentFeedback = currentQuestion
    ? feedbackMap[currentQuestion.id]
    : undefined;
  const answeredCount = Object.keys(feedbackMap).length;

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left: Quiz Gameplay */}
      <div className="space-y-6 lg:col-span-8">
        {phase === "lobby" && (
          <div className="giay-do-surface rounded-2xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#F5C767] drop-shadow-sm">
                  {lang === "vi"
                    ? "Sẵn sàng chinh phục thử thách Di sản?"
                    : "Ready to Conquer the Heritage Challenge?"}
                </h2>
                <p className="mt-1 text-sm text-[#E5D7C6]">
                  {bankLoaded ? (
                    lang === "vi" ? (
                      <>
                        Ngân hàng đề hiện có{" "}
                        <strong className="text-[#F5C767]">{bankCount}</strong>{" "}
                        câu hỏi song ngữ. Mỗi lượt chơi xáo trộn ngẫu nhiên thứ
                        tự câu và các phương án A, B, C, D.
                      </>
                    ) : (
                      <>
                        Our question bank currently features{" "}
                        <strong className="text-[#F5C767]">{bankCount}</strong>{" "}
                        bilingual questions. Every attempt shuffles both
                        question order and options A, B, C, D.
                      </>
                    )
                  ) : lang === "vi" ? (
                    "Đang tải ngân hàng câu hỏi Di sản..."
                  ) : (
                    "Loading heritage question bank..."
                  )}
                </p>
              </div>
            </div>

            {authLoading ? (
              <div className="mt-6 h-24 animate-pulse rounded-xl bg-[#1B0905]/60" />
            ) : !user ? (
              <div className="mt-6 rounded-2xl border border-[#F5C767]/35 bg-[#1B0905]/70 p-6 backdrop-blur-sm">
                <div className="flex items-start gap-3">
                  <Lock className="mt-0.5 h-6 w-6 shrink-0 text-[#F5C767]" />
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#F5C767]">
                      {lang === "vi"
                        ? "Đăng nhập để thi đấu & ghi danh Sứ giả Di sản"
                        : "Sign in to Play & Join the Heritage Hall of Fame"}
                    </h3>
                    <p className="mt-1 text-sm text-[#E5D7C6]">
                      {lang === "vi"
                        ? "Hệ thống tạo bộ câu hỏi ngẫu nhiên riêng cho tài khoản của bạn, chống trùng lặp và lưu thành tích vào Bảng vinh danh tuần / tháng."
                        : "Each signed-in player receives randomized unique question sets with anti-repeat tracking and Weekly/Monthly Hall of Fame scores."}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <Link
                        href="/dang-nhap"
                        className="rounded-xl border border-[#F5C767]/60 bg-[#9E2A1C] px-5 py-2.5 text-sm font-semibold text-[#F8F1E7] shadow-sm transition hover:brightness-110"
                      >
                        {lang === "vi" ? "Đăng nhập ngay" : "Sign In Now"}
                      </Link>
                      <Link
                        href="/dang-ky"
                        className="rounded-xl border border-[#F5C767]/50 bg-[#1B0905]/75 px-5 py-2.5 text-sm font-semibold text-[#F5C767] transition hover:bg-[#3B170E]"
                      >
                        {lang === "vi" ? "Tạo tài khoản mới" : "Create Account"}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-6 space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold tracking-wider text-[#F5C767] uppercase">
                      {lang === "vi"
                        ? "Số lượng câu hỏi mỗi lượt"
                        : "Questions per Attempt"}
                    </label>
                    <div className="mt-2 flex gap-2">
                      {[10, 12, 15].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setQuestionCount(n)}
                          className={`flex-1 rounded-xl py-2.5 text-sm font-semibold transition ${
                            questionCount === n
                              ? "border border-[#F5C767]/60 bg-[#9E2A1C] text-[#F8F1E7] shadow-sm"
                              : "border border-[#F5C767]/25 bg-[#1B0905]/70 text-[#E5D7C6] hover:border-[#F5C767]/55"
                          }`}
                        >
                          {n} {lang === "vi" ? "câu" : "qs"}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold tracking-wider text-[#F5C767] uppercase">
                      {lang === "vi" ? "Chủ đề câu hỏi" : "Quiz Topic"}
                    </label>
                    <div className="mt-2 flex gap-2">
                      {[
                        {
                          id: "all",
                          label: { vi: "Tổng hợp", en: "All Topics" },
                        },
                        {
                          id: "heritage",
                          label: { vi: "Di tích & Danh nhân", en: "Sites & Figures" },
                        },
                        {
                          id: "vigiam",
                          label: { vi: "Ví Giặm", en: "Vi & Giam" },
                        },
                      ].map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() =>
                            setTopic(t.id as "all" | "heritage" | "vigiam")
                          }
                          className={`flex-1 rounded-xl px-2 py-2.5 text-xs font-semibold transition ${
                            topic === t.id
                              ? "border border-[#F5C767]/60 bg-[#9E2A1C] text-[#F8F1E7] shadow-sm"
                              : "border border-[#F5C767]/25 bg-[#1B0905]/70 text-[#E5D7C6] hover:border-[#F5C767]/55"
                          }`}
                        >
                          {t.label[lang]}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {errorMessage && (
                  <div className="rounded-xl border border-red-400/45 bg-red-950/65 px-4 py-3 text-sm text-red-200">
                    {errorMessage}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    disabled={starting}
                    onClick={() => void handleStartQuiz()}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#F5C767]/60 bg-[#9E2A1C] px-6 py-3 text-sm font-bold text-[#F8F1E7] shadow-md transition hover:brightness-110 disabled:opacity-60"
                  >
                    {starting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Play className="h-4 w-4 text-[#F5C767]" />
                    )}
                    {lang === "vi"
                      ? "Bắt đầu lượt chơi mới"
                      : "Start New Quiz Attempt"}
                  </button>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5C767]/25 bg-[#1B0905]/65 px-3 py-1.5 text-xs text-[#E5D7C6]/85">
                    <Clock className="h-3.5 w-3.5 text-[#F5C767]" />
                    {lang === "vi"
                      ? "Ngân hàng đề tự động cập nhật mỗi 5 phút"
                      : "Question bank auto-syncs every 5 minutes"}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {phase === "playing" && currentQuestion && (
          <div className="giay-do-surface rounded-2xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F5C767]/25 pb-4">
              <div className="flex items-center gap-3">
                <span className="rounded-xl border border-[#F5C767]/50 bg-[#9E2A1C] px-3 py-1 text-xs font-bold text-[#F8F1E7]">
                  {lang === "vi" ? "Câu" : "Question"} {currentIdx + 1} /{" "}
                  {questions.length}
                </span>
                <span className="text-xs font-semibold text-[#F5C767]">
                  {currentQuestion.relatedTitle}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1 rounded-lg border border-[#F5C767]/25 bg-[#1B0905]/70 px-2.5 py-1 text-xs font-bold text-[#F5C767]">
                  <Clock className="h-3.5 w-3.5 text-[#F5C767]" />
                  {elapsedSeconds}s
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#1B0905]/80">
              <div
                className="h-full bg-gradient-to-r from-[#9E2A1C] to-[#F5C767] transition-all"
                style={{
                  width: `${Math.round(
                    ((currentIdx + 1) / questions.length) * 100
                  )}%`,
                }}
              />
            </div>

            <h3 className="mt-6 font-serif text-xl font-bold leading-relaxed text-[#F8F1E7] sm:text-2xl">
              {currentQuestion.question[lang]}
            </h3>

            {/* 4 Shuffled Options A, B, C, D */}
            <div className="mt-6 space-y-3">
              {currentQuestion.options[lang].map((optText, idx) => {
                const labels = ["A", "B", "C", "D"];
                const isSelected =
                  currentFeedback?.selectedShuffledIndex === idx;
                const isRightOption =
                  currentFeedback?.correctShuffledIndex === idx;

                let btnClass =
                  "border-[#F5C767]/30 bg-[#1B0905]/70 hover:border-[#F5C767] hover:bg-[#3B170E]/80 text-[#F8F1E7]";
                if (currentFeedback) {
                  if (isRightOption) {
                    btnClass =
                      "border-emerald-400/80 bg-emerald-950/75 text-emerald-100 font-semibold";
                  } else if (isSelected && !currentFeedback.isCorrect) {
                    btnClass =
                      "border-red-400/80 bg-red-950/75 text-red-100";
                  } else {
                    btnClass = "border-[#F5C767]/15 bg-[#1B0905]/45 text-[#E5D7C6]/65";
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={Boolean(currentFeedback) || checking}
                    onClick={() =>
                      void handleSelectOption(currentQuestion, idx)
                    }
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border p-4 text-left text-sm transition sm:text-base ${btnClass}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#F5C767]/35 bg-[#9E2A1C]/50 text-xs font-bold text-[#F5C767]">
                        {labels[idx]}
                      </span>
                      <span>{optText}</span>
                    </div>
                    {currentFeedback && isRightOption && (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                    )}
                    {currentFeedback &&
                      isSelected &&
                      !currentFeedback.isCorrect && (
                        <XCircle className="h-5 w-5 shrink-0 text-red-400" />
                      )}
                  </button>
                );
              })}
            </div>

            {/* Instant Knowledge Explanation */}
            {currentFeedback && (
              <div
                className={`mt-5 rounded-xl border p-4 text-sm leading-relaxed ${
                  currentFeedback.isCorrect
                    ? "border-emerald-400/45 bg-emerald-950/70 text-emerald-100"
                    : "border-[#F5C767]/45 bg-[#3B170E]/85 text-[#F8F1E7]"
                }`}
              >
                <p className="font-bold text-[#F5C767]">
                  {currentFeedback.isCorrect
                    ? lang === "vi"
                      ? "Chính xác! Kiến thức bổ sung:"
                      : "Correct! Cultural Insight:"
                    : lang === "vi"
                    ? "Chưa chính xác. Giải thích kiến thức:"
                    : "Not quite right. Explanation:"}
                </p>
                <p className="mt-1">{currentFeedback.explanation[lang]}</p>
              </div>
            )}

            <div className="mt-6 flex items-center justify-between border-t border-[#F5C767]/25 pt-4">
              <span className="text-xs text-[#E5D7C6]">
                {lang === "vi" ? "Đã trả lời:" : "Answered:"} {answeredCount} /{" "}
                {questions.length}
              </span>

              {currentIdx < questions.length - 1 ? (
                <button
                  type="button"
                  disabled={!currentFeedback}
                  onClick={() => setCurrentIdx((prev) => prev + 1)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#F5C767]/60 bg-[#9E2A1C] px-5 py-2.5 text-sm font-semibold text-[#F8F1E7] transition hover:brightness-110 disabled:opacity-40"
                >
                  {lang === "vi" ? "Câu tiếp theo" : "Next Question"}
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!currentFeedback || submitting}
                  onClick={() => void handleFinishQuiz()}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#F5C767]/70 bg-gradient-to-r from-[#9E2A1C] to-[#C59B27] px-6 py-2.5 text-sm font-bold text-[#F8F1E7] shadow-md disabled:opacity-40"
                >
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Trophy className="h-4 w-4 text-[#F5C767]" />
                  )}
                  {lang === "vi"
                    ? "Nộp bài & Xem điểm"
                    : "Submit & View Score"}
                </button>
              )}
            </div>
          </div>
        )}

        {phase === "finished" && finalResult && (
          <div className="giay-do-surface rounded-2xl p-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#F5C767]/60 bg-gradient-to-br from-[#9E2A1C] to-[#C59B27] text-[#F8F1E7] shadow-lg">
              <Trophy className="h-9 w-9" />
            </div>
            <h2 className="mt-4 font-serif text-3xl font-bold text-[#F5C767]">
              {lang === "vi"
                ? "Hoàn thành hành trình thử thách!"
                : "Challenge Completed!"}
            </h2>
            <p className="mt-2 text-sm text-[#E5D7C6]">
              {lang === "vi"
                ? "Kết quả đã được ghi nhận vào hồ sơ Sứ giả Di sản Hà Tĩnh."
                : "Your score has been recorded in the Ha Tinh Heritage Ambassador leaderboard."}
            </p>

            <div className="mt-6 grid grid-cols-3 gap-4 rounded-2xl border border-[#F5C767]/30 bg-[#1B0905]/75 p-5">
              <div>
                <div className="text-xs font-semibold text-[#E5D7C6]/80 uppercase">
                  {lang === "vi" ? "Tổng điểm" : "Total Score"}
                </div>
                <div className="mt-1 font-serif text-3xl font-extrabold text-[#F5C767]">
                  {finalResult.score}
                </div>
                <div className="text-[11px] text-[#E5D7C6]">
                  (+{finalResult.speedBonus}{" "}
                  {lang === "vi" ? "thưởng tốc độ" : "speed bonus"})
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-[#E5D7C6]/80 uppercase">
                  {lang === "vi" ? "Số câu đúng" : "Correct"}
                </div>
                <div className="mt-1 font-serif text-3xl font-extrabold text-emerald-300">
                  {finalResult.correctCount}/{finalResult.totalQuestions}
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-[#E5D7C6]/80 uppercase">
                  {lang === "vi" ? "Thời gian" : "Time"}
                </div>
                <div className="mt-1 font-serif text-3xl font-extrabold text-[#F8F1E7]">
                  {finalResult.durationSeconds}s
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setPhase("lobby")}
                className="inline-flex items-center gap-2 rounded-xl border border-[#F5C767]/60 bg-[#9E2A1C] px-6 py-3 text-sm font-semibold text-[#F8F1E7] shadow-md transition hover:brightness-110"
              >
                <RotateCcw className="h-4 w-4" />
                {lang === "vi"
                  ? "Chơi lượt mới (Đề ngẫu nhiên)"
                  : "Play Again (New Randomized Set)"}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Right: Leaderboard & My History */}
      <aside className="space-y-6 lg:col-span-4">
        <div className="giay-do-surface rounded-2xl p-5">
          <div className="flex items-center gap-2 border-b border-[#F5C767]/25 pb-3">
            <Medal className="h-5 w-5 text-[#F5C767]" />
            <h3 className="font-serif text-lg font-bold text-[#F5C767]">
              {lang === "vi"
                ? "Bảng vinh danh Sứ giả Di sản"
                : "Heritage Ambassador Leaderboard"}
            </h3>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-1.5 rounded-xl border border-[#F5C767]/20 bg-[#1B0905]/70 p-1">
            {(
              [
                { id: "week", label: { vi: "Tuần này", en: "This Week" } },
                { id: "month", label: { vi: "Tháng này", en: "This Month" } },
                { id: "all", label: { vi: "Tất cả", en: "All Time" } },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setLeaderboardPeriod(tab.id)}
                className={`rounded-lg px-2 py-1.5 text-xs font-semibold transition ${
                  leaderboardPeriod === tab.id
                    ? "bg-[#9E2A1C] text-[#F8F1E7] shadow-xs"
                    : "text-[#E5D7C6] hover:text-[#F5C767]"
                }`}
              >
                {tab.label[lang]}
              </button>
            ))}
          </div>

          {leaderboard.length === 0 ? (
            <p className="mt-4 text-xs text-[#E5D7C6]">
              {lang === "vi"
                ? leaderboardPeriod === "week"
                  ? "Tuần này chưa có lượt thi nào được ghi nhận. Hãy là người đầu tiên ghi danh!"
                  : leaderboardPeriod === "month"
                  ? "Tháng này chưa có lượt thi nào được ghi nhận. Hãy là người đầu tiên ghi danh!"
                  : "Chưa có lượt thi nào được ghi nhận. Hãy là người đầu tiên ghi danh!"
                : leaderboardPeriod === "week"
                ? "No attempts recorded this week yet. Be the first on the board!"
                : leaderboardPeriod === "month"
                ? "No attempts recorded this month yet. Be the first on the board!"
                : "No attempts recorded yet. Be the first to compete!"}
            </p>
          ) : (
            <div className="mt-3 space-y-2.5">
              {leaderboard.map((row) => (
                <div
                  key={row.userId}
                  className="flex items-center justify-between rounded-xl border border-[#F5C767]/25 bg-[#1B0905]/65 px-3.5 py-2.5"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                        row.rank === 1
                          ? "bg-[#F5C767] text-[#2A0E08]"
                          : row.rank === 2
                          ? "bg-[#9E2A1C] text-[#F5C767]"
                          : row.rank === 3
                          ? "bg-amber-800 text-[#F8F1E7]"
                          : "bg-[#3B170E] text-[#E5D7C6]"
                      }`}
                    >
                      {row.rank}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#F8F1E7]">
                        {row.userName}
                      </p>
                      <p className="text-[11px] text-[#E5D7C6]/80">
                        {row.attempts} {lang === "vi" ? "lượt" : "runs"} •{" "}
                        {lang === "vi" ? "Nhanh nhất" : "Best"} {row.bestTime}s
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-serif text-base font-extrabold text-[#F5C767]">
                      {row.bestScore} {lang === "vi" ? "đ" : "pts"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {user && myHistory.length > 0 && (
          <div className="giay-do-surface rounded-2xl p-5">
            <h3 className="border-b border-[#F5C767]/25 pb-3 font-serif text-base font-bold text-[#F5C767]">
              {lang === "vi"
                ? `Lịch sử thi của ${user.name}`
                : `${user.name}'s Quiz History`}
            </h3>
            <div className="mt-3 space-y-2">
              {myHistory.map((item) => (
                <div
                  key={item._id}
                  className="flex items-center justify-between rounded-lg border border-[#F5C767]/20 bg-[#1B0905]/65 px-3 py-2 text-xs"
                >
                  <span className="text-[#E5D7C6]">
                    {lang === "vi" ? "Đúng" : "Correct"} {item.correctCount}/
                    {item.totalQuestions} • {item.durationSeconds}s
                  </span>
                  <span className="font-bold text-[#F5C767]">
                    {item.score} {lang === "vi" ? "điểm" : "pts"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
