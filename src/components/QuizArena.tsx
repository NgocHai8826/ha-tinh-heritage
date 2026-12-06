"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Trophy,
  Sparkles,
  Play,
  CheckCircle2,
  XCircle,
  Clock,
  Languages,
  ArrowRight,
  RotateCcw,
  Loader2,
  Lock,
  Medal,
} from "lucide-react";
import { useAuth } from "@/components/AuthProvider";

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

  const [questionCount, setQuestionCount] = useState(10);
  const [topic, setTopic] = useState<"all" | "heritage" | "vigiam">("all");
  const [lang, setLang] = useState<"vi" | "en">("vi");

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
  const [generatingAi, setGeneratingAi] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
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
    if (phase !== "playing") return;
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [phase]);

  async function handleStartQuiz() {
    setStarting(true);
    setErrorMessage(null);
    setStatusMessage(null);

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

  async function handleGenerateAiQuestions() {
    setGeneratingAi(true);
    setErrorMessage(null);
    setStatusMessage(null);

    try {
      const res = await fetch("/api/quiz/generate", { method: "POST" });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };
      if (res.ok && data.ok) {
        setStatusMessage(
          data.message ?? "Đã sinh thêm câu hỏi mới bằng Gemini AI!"
        );
        await loadLeaderboard();
      } else {
        setErrorMessage(data.error ?? "Không thể sinh câu hỏi AI lúc này.");
      }
    } catch {
      setErrorMessage("Lỗi kết nối khi gọi Gemini AI.");
    } finally {
      setGeneratingAi(false);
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
                <h2 className="font-serif text-2xl font-bold text-[#6E2215]">
                  Sẵn sàng chinh phục thử thách Di sản?
                </h2>
                <p className="mt-1 text-sm text-[#5A4A42]">
                  {bankLoaded ? (
                    <>
                      Ngân hàng đề hiện có{" "}
                      <strong className="text-[#8B2E1E]">{bankCount}</strong> câu
                      hỏi song ngữ. Mỗi lượt chơi xáo trộn ngẫu nhiên thứ tự câu
                      và các phương án A, B, C, D.
                    </>
                  ) : (
                    "Đang tải ngân hàng câu hỏi Di sản..."
                  )}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setLang((prev) => (prev === "vi" ? "en" : "vi"))}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4AF37] bg-[#FAF6EE] px-3.5 py-2 text-xs font-bold text-[#6E2215]"
              >
                <Languages className="h-4 w-4" />
                {lang === "vi" ? "Tiếng Việt" : "English"}
              </button>
            </div>

            {authLoading ? (
              <div className="mt-6 h-24 animate-pulse rounded-xl bg-[#F4ECE0]" />
            ) : !user ? (
              <div className="mt-6 rounded-2xl border border-[#D4AF37] bg-[#F4ECE0]/80 p-6">
                <div className="flex items-start gap-3">
                  <Lock className="mt-0.5 h-6 w-6 shrink-0 text-[#8B2E1E]" />
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#6E2215]">
                      Đăng nhập để thi đấu &amp; ghi danh Sứ giả Di sản
                    </h3>
                    <p className="mt-1 text-sm text-[#4A3B32]">
                      Hệ thống tạo bộ câu hỏi ngẫu nhiên riêng cho tài khoản của
                      bạn, chống trùng lặp và lưu thành tích vào Bảng vinh danh
                      tuần / tháng.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <Link
                        href="/dang-nhap"
                        className="rounded-xl bg-[#8B2E1E] px-5 py-2.5 text-sm font-semibold text-[#FAF6EE]"
                      >
                        Đăng nhập ngay
                      </Link>
                      <Link
                        href="/dang-ky"
                        className="rounded-xl border border-[#8B2E1E]/40 bg-white px-5 py-2.5 text-sm font-semibold text-[#6E2215]"
                      >
                        Tạo tài khoản mới
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-6 space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold tracking-wider text-[#6E2215] uppercase">
                      Số lượng câu hỏi mỗi lượt
                    </label>
                    <div className="mt-2 flex gap-2">
                      {[10, 12, 15].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setQuestionCount(n)}
                          className={`flex-1 rounded-xl py-2.5 text-sm font-semibold transition ${
                            questionCount === n
                              ? "bg-[#8B2E1E] text-[#FAF6EE]"
                              : "border border-[#E2D3B8] bg-[#FAF6EE] text-[#4A3B32]"
                          }`}
                        >
                          {n} câu
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold tracking-wider text-[#6E2215] uppercase">
                      Chủ đề câu hỏi
                    </label>
                    <div className="mt-2 flex gap-2">
                      {[
                        { id: "all", label: "Tổng hợp" },
                        { id: "heritage", label: "Di tích & Danh nhân" },
                        { id: "vigiam", label: "Ví Giặm" },
                      ].map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() =>
                            setTopic(t.id as "all" | "heritage" | "vigiam")
                          }
                          className={`flex-1 rounded-xl px-2 py-2.5 text-xs font-semibold transition ${
                            topic === t.id
                              ? "bg-[#8B2E1E] text-[#FAF6EE]"
                              : "border border-[#E2D3B8] bg-[#FAF6EE] text-[#4A3B32]"
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {errorMessage && (
                  <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
                    {errorMessage}
                  </div>
                )}
                {statusMessage && (
                  <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                    {statusMessage}
                  </div>
                )}

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    disabled={starting}
                    onClick={() => void handleStartQuiz()}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B2E1E] to-[#A83B24] px-6 py-3 text-sm font-bold text-[#FAF6EE] shadow-md transition hover:brightness-110 disabled:opacity-60"
                  >
                    {starting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Play className="h-4 w-4 text-[#F3DC99]" />
                    )}
                    Bắt đầu lượt chơi mới
                  </button>

                  <button
                    type="button"
                    disabled={generatingAi}
                    onClick={() => void handleGenerateAiQuestions()}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#C59B27] bg-[#F4ECE0] px-4 py-3 text-sm font-semibold text-[#6E2215] transition hover:bg-[#E2D3B8]/60 disabled:opacity-60"
                  >
                    {generatingAi ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Sparkles className="h-4 w-4 text-[#C59B27]" />
                    )}
                    AI sinh thêm câu hỏi từ MongoDB
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {phase === "playing" && currentQuestion && (
          <div className="giay-do-surface rounded-2xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2D3B8] pb-4">
              <div className="flex items-center gap-3">
                <span className="rounded-xl bg-[#8B2E1E] px-3 py-1 text-xs font-bold text-[#F3DC99]">
                  Câu {currentIdx + 1} / {questions.length}
                </span>
                <span className="text-xs font-semibold text-[#8C6A12]">
                  {currentQuestion.relatedTitle}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1 rounded-lg bg-[#F4ECE0] px-2.5 py-1 text-xs font-bold text-[#6E2215]">
                  <Clock className="h-3.5 w-3.5 text-[#8B2E1E]" />
                  {elapsedSeconds}s
                </span>
                <button
                  type="button"
                  onClick={() => setLang((prev) => (prev === "vi" ? "en" : "vi"))}
                  className="rounded-lg border border-[#D4AF37] px-2.5 py-1 text-xs font-bold text-[#6E2215]"
                >
                  {lang === "vi" ? "VI" : "EN"}
                </button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#E2D3B8]">
              <div
                className="h-full bg-gradient-to-r from-[#8B2E1E] to-[#C59B27] transition-all"
                style={{
                  width: `${Math.round(
                    ((currentIdx + 1) / questions.length) * 100
                  )}%`,
                }}
              />
            </div>

            <h3 className="mt-6 font-serif text-xl font-bold leading-relaxed text-[#231A16] sm:text-2xl">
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
                  "border-[#E2D3B8] bg-[#FAF6EE] hover:border-[#8B2E1E] text-[#231A16]";
                if (currentFeedback) {
                  if (isRightOption) {
                    btnClass =
                      "border-emerald-600 bg-emerald-50 text-emerald-900 font-semibold";
                  } else if (isSelected && !currentFeedback.isCorrect) {
                    btnClass =
                      "border-red-500 bg-red-50 text-red-900";
                  } else {
                    btnClass = "border-[#E2D3B8] bg-[#FAF6EE]/50 text-[#6B584C]";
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
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#8B2E1E]/10 text-xs font-bold text-[#6E2215]">
                        {labels[idx]}
                      </span>
                      <span>{optText}</span>
                    </div>
                    {currentFeedback && isRightOption && (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                    )}
                    {currentFeedback &&
                      isSelected &&
                      !currentFeedback.isCorrect && (
                        <XCircle className="h-5 w-5 shrink-0 text-red-600" />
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
                    ? "border-emerald-300 bg-emerald-50/80 text-emerald-950"
                    : "border-amber-300 bg-amber-50/90 text-amber-950"
                }`}
              >
                <p className="font-bold">
                  {currentFeedback.isCorrect
                    ? "Chính xác! Kiến thức bổ sung:"
                    : "Chưa chính xác. Giải thích kiến thức:"}
                </p>
                <p className="mt-1">{currentFeedback.explanation[lang]}</p>
              </div>
            )}

            <div className="mt-6 flex items-center justify-between border-t border-[#E2D3B8] pt-4">
              <span className="text-xs text-[#5A4A42]">
                Đã trả lời: {answeredCount} / {questions.length}
              </span>

              {currentIdx < questions.length - 1 ? (
                <button
                  type="button"
                  disabled={!currentFeedback}
                  onClick={() => setCurrentIdx((prev) => prev + 1)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#8B2E1E] px-5 py-2.5 text-sm font-semibold text-[#FAF6EE] transition hover:bg-[#6E2215] disabled:opacity-40"
                >
                  Câu tiếp theo
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!currentFeedback || submitting}
                  onClick={() => void handleFinishQuiz()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8B2E1E] to-[#C59B27] px-6 py-2.5 text-sm font-bold text-[#FAF6EE] shadow-md disabled:opacity-40"
                >
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Trophy className="h-4 w-4" />
                  )}
                  Nộp bài &amp; Xem điểm
                </button>
              )}
            </div>
          </div>
        )}

        {phase === "finished" && finalResult && (
          <div className="giay-do-surface rounded-2xl p-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#8B2E1E] to-[#C59B27] text-[#FAF6EE] shadow-lg">
              <Trophy className="h-9 w-9" />
            </div>
            <h2 className="mt-4 font-serif text-3xl font-bold text-[#6E2215]">
              Hoàn thành hành trình thử thách!
            </h2>
            <p className="mt-2 text-sm text-[#5A4A42]">
              Kết quả đã được ghi nhận vào hồ sơ Sứ giả Di sản Hà Tĩnh.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-4 rounded-2xl border border-[#E2D3B8] bg-[#F4ECE0] p-5">
              <div>
                <div className="text-xs font-semibold text-[#6B584C] uppercase">
                  Tổng điểm
                </div>
                <div className="mt-1 font-serif text-3xl font-extrabold text-[#8B2E1E]">
                  {finalResult.score}
                </div>
                <div className="text-[11px] text-[#8C6A12]">
                  (+{finalResult.speedBonus} thưởng tốc độ)
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-[#6B584C] uppercase">
                  Số câu đúng
                </div>
                <div className="mt-1 font-serif text-3xl font-extrabold text-[#2B5B5E]">
                  {finalResult.correctCount}/{finalResult.totalQuestions}
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-[#6B584C] uppercase">
                  Thời gian
                </div>
                <div className="mt-1 font-serif text-3xl font-extrabold text-[#6E2215]">
                  {finalResult.durationSeconds}s
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setPhase("lobby")}
                className="inline-flex items-center gap-2 rounded-xl bg-[#8B2E1E] px-6 py-3 text-sm font-semibold text-[#FAF6EE]"
              >
                <RotateCcw className="h-4 w-4" />
                Chơi lượt mới (Đề ngẫu nhiên)
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Right: Leaderboard & My History */}
      <aside className="space-y-6 lg:col-span-4">
        <div className="giay-do-surface rounded-2xl p-5">
          <div className="flex items-center gap-2 border-b border-[#E2D3B8] pb-3">
            <Medal className="h-5 w-5 text-[#C59B27]" />
            <h3 className="font-serif text-lg font-bold text-[#6E2215]">
              Bảng vinh danh Sứ giả Di sản
            </h3>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-1.5 rounded-xl bg-[#F4ECE0] p-1">
            {(
              [
                { id: "week", label: "Tuần này" },
                { id: "month", label: "Tháng này" },
                { id: "all", label: "Tất cả" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setLeaderboardPeriod(tab.id)}
                className={`rounded-lg px-2 py-1.5 text-xs font-semibold transition ${
                  leaderboardPeriod === tab.id
                    ? "bg-[#8B2E1E] text-[#FAF6EE] shadow-xs"
                    : "text-[#5A4A42] hover:text-[#6E2215]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {leaderboard.length === 0 ? (
            <p className="mt-4 text-xs text-[#5A4A42]">
              {leaderboardPeriod === "week"
                ? "Tuần này chưa có lượt thi nào được ghi nhận. Hãy là người đầu tiên ghi danh!"
                : leaderboardPeriod === "month"
                ? "Tháng này chưa có lượt thi nào được ghi nhận. Hãy là người đầu tiên ghi danh!"
                : "Chưa có lượt thi nào được ghi nhận. Hãy là người đầu tiên ghi danh!"}
            </p>
          ) : (
            <div className="mt-3 space-y-2.5">
              {leaderboard.map((row) => (
                <div
                  key={row.userId}
                  className="flex items-center justify-between rounded-xl border border-[#E2D3B8] bg-[#FAF6EE] px-3.5 py-2.5"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                        row.rank === 1
                          ? "bg-[#C59B27] text-white"
                          : row.rank === 2
                          ? "bg-[#8B2E1E] text-[#F3DC99]"
                          : row.rank === 3
                          ? "bg-[#2B5B5E] text-white"
                          : "bg-[#E2D3B8] text-[#4A3B32]"
                      }`}
                    >
                      {row.rank}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#231A16]">
                        {row.userName}
                      </p>
                      <p className="text-[11px] text-[#6B584C]">
                        {row.attempts} lượt • Nhanh nhất {row.bestTime}s
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-serif text-base font-extrabold text-[#8B2E1E]">
                      {row.bestScore} đ
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {user && myHistory.length > 0 && (
          <div className="giay-do-surface rounded-2xl p-5">
            <h3 className="border-b border-[#E2D3B8] pb-3 font-serif text-base font-bold text-[#6E2215]">
              Lịch sử thi của {user.name}
            </h3>
            <div className="mt-3 space-y-2">
              {myHistory.map((item) => (
                <div
                  key={item._id}
                  className="flex items-center justify-between rounded-lg bg-[#FAF6EE] px-3 py-2 text-xs"
                >
                  <span className="text-[#4A3B32]">
                    Đúng {item.correctCount}/{item.totalQuestions} •{" "}
                    {item.durationSeconds}s
                  </span>
                  <span className="font-bold text-[#8B2E1E]">
                    {item.score} điểm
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
