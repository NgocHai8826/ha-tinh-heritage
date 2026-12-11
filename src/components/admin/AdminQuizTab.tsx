"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Loader2, Pencil, Plus, Search, Trash2, X } from "lucide-react";

interface AdminQuizRecord {
  _id: string;
  question: { vi: string; en: string };
  options: { vi: string[]; en: string[] };
  correctIndex: number;
  explanation: { vi: string; en: string };
  difficulty: "easy" | "medium" | "hard";
  relatedType: "heritage" | "vigiam";
  relatedTitle: string;
}

const EMPTY_QUIZ_FORM = {
  id: "",
  questionVi: "",
  questionEn: "",
  opt0: "",
  opt1: "",
  opt2: "",
  opt3: "",
  correctIndex: 0,
  explanationVi: "",
  difficulty: "medium" as "easy" | "medium" | "hard",
  relatedType: "heritage" as "heritage" | "vigiam",
  relatedTitle: "Di sản Hà Tĩnh",
};

export function AdminQuizTab() {
  const [questions, setQuestions] = useState<AdminQuizRecord[]>([]);
  const [q, setQ] = useState("");
  const [relatedType, setRelatedType] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_QUIZ_FORM);
  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadQuestions = useCallback(async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams({
        q: q.trim(),
        relatedType,
        difficulty,
      });
      const res = await fetch(`/api/admin/quiz?${qs.toString()}`, {
        cache: "no-store",
      });
      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        questions?: AdminQuizRecord[];
      };
      if (!json.ok) {
        setErrorMsg(json.error || "Không tải được danh sách câu hỏi.");
        return;
      }
      setQuestions(json.questions ?? []);
    } finally {
      setLoading(false);
    }
  }, [q, relatedType, difficulty]);

  useEffect(() => {
    let active = true;
    const qs = new URLSearchParams({
      q: q.trim(),
      relatedType,
      difficulty,
    });
    fetch(`/api/admin/quiz?${qs.toString()}`, { cache: "no-store" })
      .then((res) => res.json())
      .then(
        (json: {
          ok?: boolean;
          error?: string;
          questions?: AdminQuizRecord[];
        }) => {
          if (!active) return;
          if (!json.ok) {
            setErrorMsg(json.error || "Không tải được danh sách câu hỏi.");
          } else {
            setErrorMsg(null);
            setQuestions(json.questions ?? []);
          }
          setLoading(false);
        }
      )
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [q, relatedType, difficulty]);

  function openEdit(item: AdminQuizRecord) {
    setForm({
      id: item._id,
      questionVi: item.question.vi,
      questionEn: item.question.en,
      opt0: item.options.vi[0] ?? "",
      opt1: item.options.vi[1] ?? "",
      opt2: item.options.vi[2] ?? "",
      opt3: item.options.vi[3] ?? "",
      correctIndex: item.correctIndex,
      explanationVi: item.explanation?.vi ?? "",
      difficulty: item.difficulty,
      relatedType: item.relatedType,
      relatedTitle: item.relatedTitle || "Di sản Hà Tĩnh",
    });
    setShowForm(true);
    setNotice(null);
    setErrorMsg(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/admin/quiz", {
        method: form.id ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: form.id || undefined,
          questionVi: form.questionVi,
          questionEn: form.questionEn,
          optionsVi: [form.opt0, form.opt1, form.opt2, form.opt3],
          correctIndex: form.correctIndex,
          explanationVi: form.explanationVi,
          difficulty: form.difficulty,
          relatedType: form.relatedType,
          relatedTitle: form.relatedTitle,
        }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        message?: string;
      };
      if (!json.ok) {
        setErrorMsg(json.error || "Lỗi lưu câu hỏi.");
        return;
      }
      setNotice(json.message || "Đã lưu.");
      setShowForm(false);
      await loadQuestions();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(item: AdminQuizRecord) {
    if (!window.confirm("Xóa câu hỏi trắc nghiệm này khỏi ngân hàng đề?")) {
      return;
    }
    const res = await fetch(
      `/api/admin/quiz?id=${encodeURIComponent(item._id)}`,
      { method: "DELETE" }
    );
    const json = (await res.json()) as {
      ok?: boolean;
      error?: string;
      message?: string;
    };
    if (!json.ok) {
      setErrorMsg(json.error || "Lỗi xóa câu hỏi.");
      return;
    }
    setNotice(json.message || "Đã xóa.");
    await loadQuestions();
  }

  return (
    <div className="space-y-5">
      <div className="giay-do-surface flex flex-wrap items-center gap-3 rounded-2xl p-4">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[#F5C767]/70" />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Tìm câu hỏi, chủ đề di tích/Ví Giặm..."
            className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 py-2 pr-3 pl-9 text-xs text-[#F8F1E7] outline-none focus:border-[#F5C767]"
          />
        </div>
        <select
          value={relatedType}
          onChange={(e) => setRelatedType(e.target.value)}
          className="rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 px-3 py-2 text-xs text-[#F8F1E7]"
        >
          <option value="all">Tất cả chủ đề</option>
          <option value="heritage">Di tích &amp; Danh nhân</option>
          <option value="vigiam">Dân ca Ví, Giặm</option>
        </select>
        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          className="rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 px-3 py-2 text-xs text-[#F8F1E7]"
        >
          <option value="all">Mọi độ khó</option>
          <option value="easy">Dễ</option>
          <option value="medium">Trung bình</option>
          <option value="hard">Khó</option>
        </select>
        <button
          type="button"
          onClick={() => {
            setForm(EMPTY_QUIZ_FORM);
            setShowForm(true);
            setNotice(null);
            setErrorMsg(null);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#F5C767]/50 bg-[#9E2A1C] px-4 py-2 text-xs font-semibold text-[#F8F1E7] hover:brightness-110"
        >
          <Plus className="h-4 w-4" />
          Thêm câu hỏi
        </button>
      </div>

      {notice && (
        <div className="rounded-xl border border-emerald-400/40 bg-emerald-950/60 px-4 py-2.5 text-xs text-emerald-100">
          {notice}
        </div>
      )}
      {errorMsg && (
        <div className="rounded-xl border border-red-400/40 bg-red-950/70 px-4 py-2.5 text-xs text-red-100">
          {errorMsg}
        </div>
      )}

      {showForm && (
        <form
          onSubmit={(e) => void handleSubmit(e)}
          className="giay-do-surface space-y-4 rounded-2xl p-5"
        >
          <div className="flex items-center justify-between border-b border-[#F5C767]/20 pb-3">
            <h3 className="font-serif text-base font-bold text-[#F5C767]">
              {form.id ? "Chỉnh sửa câu hỏi" : "Thêm câu hỏi trắc nghiệm mới"}
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-lg p-1 text-[#E5D7C6] hover:text-[#F5C767]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold text-[#F5C767]">
              Nội dung câu hỏi (Tiếng Việt) *
            </label>
            <textarea
              required
              rows={2}
              value={form.questionVi}
              onChange={(e) => setForm({ ...form, questionVi: e.target.value })}
              className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 px-3 py-2 text-xs text-[#F8F1E7]"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {(["opt0", "opt1", "opt2", "opt3"] as const).map((key, idx) => (
              <div key={key}>
                <label className="mb-1 flex items-center justify-between text-[11px] font-semibold text-[#F5C767]">
                  <span>Đáp án {String.fromCharCode(65 + idx)} *</span>
                  <label className="flex items-center gap-1 font-normal text-[#E5D7C6]">
                    <input
                      type="radio"
                      name="correctIndex"
                      checked={form.correctIndex === idx}
                      onChange={() => setForm({ ...form, correctIndex: idx })}
                      className="accent-[#F5C767]"
                    />
                    Đúng
                  </label>
                </label>
                <input
                  required
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 px-3 py-2 text-xs text-[#F8F1E7]"
                />
              </div>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#F5C767]">
                Nhóm nội dung
              </label>
              <select
                value={form.relatedType}
                onChange={(e) =>
                  setForm({
                    ...form,
                    relatedType: e.target.value as "heritage" | "vigiam",
                  })
                }
                className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 px-3 py-2 text-xs text-[#F8F1E7]"
              >
                <option value="heritage">Di tích &amp; Danh nhân</option>
                <option value="vigiam">Dân ca Ví, Giặm</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#F5C767]">
                Độ khó
              </label>
              <select
                value={form.difficulty}
                onChange={(e) =>
                  setForm({
                    ...form,
                    difficulty: e.target.value as "easy" | "medium" | "hard",
                  })
                }
                className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 px-3 py-2 text-xs text-[#F8F1E7]"
              >
                <option value="easy">Dễ</option>
                <option value="medium">Trung bình</option>
                <option value="hard">Khó</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#F5C767]">
                Chủ đề liên quan
              </label>
              <input
                value={form.relatedTitle}
                onChange={(e) =>
                  setForm({ ...form, relatedTitle: e.target.value })
                }
                className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 px-3 py-2 text-xs text-[#F8F1E7]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold text-[#F5C767]">
              Giải thích đáp án (VI)
            </label>
            <textarea
              rows={2}
              value={form.explanationVi}
              onChange={(e) =>
                setForm({ ...form, explanationVi: e.target.value })
              }
              className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 px-3 py-2 text-xs text-[#F8F1E7]"
            />
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#F5C767]/50 bg-[#9E2A1C] px-4 py-2 text-xs font-semibold text-[#F8F1E7] hover:brightness-110 disabled:opacity-50"
            >
              {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {form.id ? "Lưu cập nhật" : "Thêm mới"}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-xl border border-[#F5C767]/30 bg-[#1B0905] px-4 py-2 text-xs text-[#E5D7C6]"
            >
              Hủy
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="giay-do-surface flex items-center justify-center rounded-2xl p-10 text-xs text-[#E5D7C6]">
          <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#F5C767]" />
          Đang tải ngân hàng câu hỏi...
        </div>
      ) : (
        <div className="space-y-3">
          <div className="text-xs text-[#E5D7C6]/80">
            Hiển thị {questions.length} câu hỏi khớp bộ lọc
          </div>
          {questions.map((item) => (
            <div
              key={item._id}
              className="giay-do-surface flex flex-wrap items-start justify-between gap-3 rounded-2xl p-4"
            >
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#F5C767]/35 bg-[#1B0905] px-2 py-0.5 text-[10px] font-semibold text-[#F5C767]">
                    {item.relatedType === "vigiam" ? "Ví, Giặm" : "Di sản"} ·{" "}
                    {item.relatedTitle}
                  </span>
                  <span className="rounded-full bg-[#9E2A1C]/60 px-2 py-0.5 text-[10px] text-[#F8F1E7]">
                    {item.difficulty}
                  </span>
                </div>
                <p className="text-sm font-medium text-[#F8F1E7]">
                  {item.question.vi}
                </p>
                <div className="grid gap-1 text-xs text-[#E5D7C6]/85 sm:grid-cols-2">
                  {item.options.vi.map((opt, idx) => (
                    <div
                      key={idx}
                      className={
                        idx === item.correctIndex
                          ? "font-semibold text-emerald-300"
                          : ""
                      }
                    >
                      {String.fromCharCode(65 + idx)}. {opt}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(item)}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#F5C767]/40 bg-[#1B0905]/80 px-3 py-1.5 text-xs font-semibold text-[#F5C767] hover:bg-[#3B170E]"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Sửa
                </button>
                <button
                  type="button"
                  onClick={() => void handleDelete(item)}
                  className="inline-flex items-center gap-1 rounded-xl border border-red-400/40 bg-red-950/60 px-3 py-1.5 text-xs font-semibold text-red-200 hover:bg-red-900"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Xóa
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
