"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  ExternalLink,
  Loader2,
  MapPin,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";

interface AdminHeritageRecord {
  _id: string;
  slug: string;
  title: { vi: string; en: string };
  category: "landmark" | "celebrity" | "relic" | "tourism" | "festival";
  summary: { vi: string; en: string };
  description: { vi: string; en: string };
  history: { vi: string; en: string };
  highlights: { vi: string[]; en: string[] };
  address: { vi: string; en: string };
  district: string;
  era: string;
  wikiSourceUrl: string;
  coordinates: [number, number];
  verifiedImagesCount: number;
  isSeeded: boolean;
}

const EMPTY_FORM = {
  id: "",
  titleVi: "",
  titleEn: "",
  category: "relic" as AdminHeritageRecord["category"],
  district: "TP. Hà Tĩnh",
  era: "Lịch sử - Văn hóa Hà Tĩnh",
  addressVi: "",
  summaryVi: "",
  descriptionVi: "",
  historyVi: "",
  highlightsVi: "",
  wikiSourceUrl: "",
  lng: "105.901",
  lat: "18.342",
};

export function AdminHeritageTab() {
  const [items, setItems] = useState<AdminHeritageRecord[]>([]);
  const [q, setQ] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadItems = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const qs = new URLSearchParams({
        q: q.trim(),
        category: categoryFilter,
      });
      const res = await fetch(`/api/admin/heritage?${qs.toString()}`, {
        cache: "no-store",
      });
      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        items?: AdminHeritageRecord[];
      };
      if (!json.ok) {
        setErrorMsg(json.error || "Không tải được danh sách di sản.");
        return;
      }
      setItems(json.items ?? []);
    } finally {
      setLoading(false);
    }
  }, [q, categoryFilter]);

  useEffect(() => {
    let active = true;
    const qs = new URLSearchParams({
      q: q.trim(),
      category: categoryFilter,
    });
    fetch(`/api/admin/heritage?${qs.toString()}`, { cache: "no-store" })
      .then((res) => res.json())
      .then(
        (json: {
          ok?: boolean;
          error?: string;
          items?: AdminHeritageRecord[];
        }) => {
          if (!active) return;
          if (!json.ok) {
            setErrorMsg(json.error || "Không tải được danh sách di sản.");
          } else {
            setErrorMsg(null);
            setItems(json.items ?? []);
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
  }, [q, categoryFilter]);

  function openCreateForm() {
    setForm(EMPTY_FORM);
    setShowForm(true);
    setStatusMsg(null);
    setErrorMsg(null);
  }

  function openEditForm(item: AdminHeritageRecord) {
    setForm({
      id: item._id,
      titleVi: item.title.vi,
      titleEn: item.title.en,
      category: item.category,
      district: item.district,
      era: item.era,
      addressVi: item.address.vi,
      summaryVi: item.summary.vi,
      descriptionVi: item.description.vi,
      historyVi: item.history.vi,
      highlightsVi: (item.highlights?.vi ?? []).join("\n"),
      wikiSourceUrl: item.wikiSourceUrl || "",
      lng: String(item.coordinates?.[0] ?? 105.901),
      lat: String(item.coordinates?.[1] ?? 18.342),
    });
    setShowForm(true);
    setStatusMsg(null);
    setErrorMsg(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const isEdit = Boolean(form.id);
      const res = await fetch("/api/admin/heritage", {
        method: isEdit ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          lng: Number(form.lng),
          lat: Number(form.lat),
        }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        message?: string;
      };
      if (!json.ok) {
        setErrorMsg(json.error || "Lỗi lưu bài viết.");
        return;
      }
      setStatusMsg(json.message || "Đã lưu thành công.");
      setShowForm(false);
      await loadItems();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(item: AdminHeritageRecord) {
    if (!window.confirm(`Xác nhận xóa bài "${item.title.vi}" và các câu hỏi Quiz liên quan?`)) {
      return;
    }
    setErrorMsg(null);
    setStatusMsg(null);
    const res = await fetch(
      `/api/admin/heritage?id=${encodeURIComponent(item._id)}`,
      { method: "DELETE" }
    );
    const json = (await res.json()) as {
      ok?: boolean;
      error?: string;
      message?: string;
    };
    if (!json.ok) {
      setErrorMsg(json.error || "Không thể xóa bài viết.");
      return;
    }
    setStatusMsg(json.message || "Đã xóa.");
    await loadItems();
  }

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="giay-do-surface flex flex-wrap items-center gap-3 rounded-2xl p-4">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[#F5C767]/70" />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Tìm theo tên di sản, huyện/TX hoặc slug..."
            className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 py-2 pr-3 pl-9 text-xs text-[#F8F1E7] outline-none focus:border-[#F5C767]"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 px-3 py-2 text-xs text-[#F8F1E7]"
        >
          <option value="all">Tất cả phân loại</option>
          <option value="relic">Di tích / Lịch sử</option>
          <option value="landmark">Danh thắng</option>
          <option value="celebrity">Danh nhân</option>
          <option value="tourism">Địa điểm du lịch</option>
          <option value="festival">Lễ hội</option>
        </select>
        <button
          type="button"
          onClick={openCreateForm}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#F5C767]/50 bg-[#9E2A1C] px-4 py-2 text-xs font-semibold text-[#F8F1E7] hover:brightness-110"
        >
          <Plus className="h-4 w-4" />
          Thêm Di sản mới
        </button>
      </div>

      {statusMsg && (
        <div className="rounded-xl border border-emerald-400/40 bg-emerald-950/60 px-4 py-2.5 text-xs text-emerald-100">
          {statusMsg}
        </div>
      )}
      {errorMsg && (
        <div className="rounded-xl border border-red-400/40 bg-red-950/70 px-4 py-2.5 text-xs text-red-100">
          {errorMsg}
        </div>
      )}

      {/* Create/Edit Form */}
      {showForm && (
        <form
          onSubmit={(e) => void handleSubmit(e)}
          className="giay-do-surface space-y-4 rounded-2xl p-5"
        >
          <div className="flex items-center justify-between border-b border-[#F5C767]/20 pb-3">
            <h3 className="font-serif text-base font-bold text-[#F5C767]">
              {form.id ? `Chỉnh sửa: ${form.titleVi}` : "Thêm mới Di sản / Danh nhân Hà Tĩnh"}
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-lg p-1 text-[#E5D7C6] hover:text-[#F5C767]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#F5C767]">
                Tên di sản (Tiếng Việt) *
              </label>
              <input
                required
                value={form.titleVi}
                onChange={(e) => setForm({ ...form, titleVi: e.target.value })}
                className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 px-3 py-2 text-xs text-[#F8F1E7]"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#F5C767]">
                Tên tiếng Anh
              </label>
              <input
                value={form.titleEn}
                onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
                className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 px-3 py-2 text-xs text-[#F8F1E7]"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#F5C767]">
                Phân loại
              </label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({
                    ...form,
                    category: e.target.value as AdminHeritageRecord["category"],
                  })
                }
                className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 px-3 py-2 text-xs text-[#F8F1E7]"
              >
                <option value="relic">Di tích / Lịch sử</option>
                <option value="landmark">Danh thắng</option>
                <option value="celebrity">Danh nhân</option>
                <option value="tourism">Địa điểm du lịch</option>
                <option value="festival">Lễ hội</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#F5C767]">
                Huyện / Thị xã / TP
              </label>
              <input
                value={form.district}
                onChange={(e) => setForm({ ...form, district: e.target.value })}
                className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 px-3 py-2 text-xs text-[#F8F1E7]"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#F5C767]">
                Địa chỉ chi tiết (VI)
              </label>
              <input
                value={form.addressVi}
                onChange={(e) => setForm({ ...form, addressVi: e.target.value })}
                className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 px-3 py-2 text-xs text-[#F8F1E7]"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#F5C767]">
                Thời kỳ / Niên đại
              </label>
              <input
                value={form.era}
                onChange={(e) => setForm({ ...form, era: e.target.value })}
                className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 px-3 py-2 text-xs text-[#F8F1E7]"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#F5C767]">
                Kinh độ (Lng) &amp; Vĩ độ (Lat)
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  value={form.lng}
                  onChange={(e) => setForm({ ...form, lng: e.target.value })}
                  placeholder="105.901"
                  className="rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 px-3 py-2 text-xs text-[#F8F1E7]"
                />
                <input
                  value={form.lat}
                  onChange={(e) => setForm({ ...form, lat: e.target.value })}
                  placeholder="18.342"
                  className="rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 px-3 py-2 text-xs text-[#F8F1E7]"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#F5C767]">
                Link Bài viết tham khảo chính thống
              </label>
              <input
                type="url"
                value={form.wikiSourceUrl}
                onChange={(e) =>
                  setForm({ ...form, wikiSourceUrl: e.target.value })
                }
                placeholder="https://baohatinh.vn/..."
                className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 px-3 py-2 text-xs text-[#F8F1E7]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold text-[#F5C767]">
              Tóm tắt ngắn (VI) *
            </label>
            <textarea
              required
              rows={2}
              value={form.summaryVi}
              onChange={(e) => setForm({ ...form, summaryVi: e.target.value })}
              className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 px-3 py-2 text-xs text-[#F8F1E7]"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#F5C767]">
                Mô tả chi tiết (VI)
              </label>
              <textarea
                rows={3}
                value={form.descriptionVi}
                onChange={(e) =>
                  setForm({ ...form, descriptionVi: e.target.value })
                }
                className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 px-3 py-2 text-xs text-[#F8F1E7]"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#F5C767]">
                Giá trị lịch sử / Điểm nhấn (mỗi dòng 1 ý)
              </label>
              <textarea
                rows={3}
                value={form.highlightsVi}
                onChange={(e) =>
                  setForm({ ...form, highlightsVi: e.target.value })
                }
                className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 px-3 py-2 text-xs text-[#F8F1E7]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold text-[#F5C767]">
              Bối cảnh lịch sử (VI)
            </label>
            <textarea
              rows={3}
              value={form.historyVi}
              onChange={(e) => setForm({ ...form, historyVi: e.target.value })}
              className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 px-3 py-2 text-xs text-[#F8F1E7]"
            />
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#F5C767]/50 bg-[#9E2A1C] px-4 py-2 text-xs font-semibold text-[#F8F1E7] hover:brightness-110 disabled:opacity-50"
            >
              {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {form.id ? "Lưu cập nhật" : "Tạo mới bài viết"}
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

      {/* List */}
      {loading ? (
        <div className="giay-do-surface flex items-center justify-center rounded-2xl p-10 text-xs text-[#E5D7C6]">
          <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#F5C767]" />
          Đang tải danh sách bài viết...
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item._id}
              className="giay-do-surface flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-serif text-base font-bold text-[#F5C767]">
                    {item.title.vi}
                  </h4>
                  <span className="rounded-full border border-[#F5C767]/35 bg-[#1B0905] px-2 py-0.5 text-[10px] text-[#E5D7C6]">
                    {item.district}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      item.verifiedImagesCount > 0
                        ? "bg-emerald-950/80 text-emerald-300"
                        : "bg-amber-950/80 text-amber-200"
                    }`}
                  >
                    {item.verifiedImagesCount} ảnh xác minh
                  </span>
                </div>
                <p className="mt-1 line-clamp-1 text-xs text-[#E5D7C6]/85">
                  {item.summary.vi}
                </p>
                <div className="mt-1.5 flex flex-wrap items-center gap-3 text-[11px] text-[#E5D7C6]/75">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-[#F5C767]" />
                    [{item.coordinates?.[0]}, {item.coordinates?.[1]}]
                  </span>
                  {item.wikiSourceUrl && (
                    <a
                      href={item.wikiSourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#F5C767] hover:underline"
                    >
                      Nguồn bài viết <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEditForm(item)}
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
