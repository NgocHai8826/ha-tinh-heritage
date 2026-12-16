"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  ExternalLink,
  Loader2,
  Music,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react";

interface AdminSongRecord {
  _id: string;
  slug: string;
  title: { vi: string; en: string };
  genre: string;
  region: string;
  origin: { vi: string; en: string };
  artisticMeaning: { vi: string; en: string };
  lyrics: { vi: string; en: string };
  performanceContext: { vi: string; en: string };
  isCopyrighted: boolean;
  listenUrl?: string;
  originalSourceUrl: string;
  listenSourceName: string;
  referenceDocName?: string;
  copyrightSource: string;
}

const EMPTY_SONG_FORM = {
  id: "",
  titleVi: "",
  titleEn: "",
  genre: "Ví phường vải",
  region: "Hà Tĩnh - Nghệ Tĩnh",
  originVi: "",
  artisticMeaningVi: "",
  performanceContextVi: "Diễn xướng cộng đồng truyền thống vùng Nghệ Tĩnh",
  lyricsVi: "",
  lyricsEn: "",
  listenUrl: "",
  originalSourceUrl: "",
  listenSourceName: "",
  referenceDocName: "",
  copyrightSource: "Tư liệu bảo tồn Di sản UNESCO",
  isCopyrighted: false,
};

export function AdminViGiamTab() {
  const [songs, setSongs] = useState<AdminSongRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_SONG_FORM);
  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadSongs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/vigiam", { cache: "no-store" });
      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        songs?: AdminSongRecord[];
      };
      if (!json.ok) {
        setErrorMsg(json.error || "Lỗi tải danh sách Ví, Giặm.");
        return;
      }
      setSongs(json.songs ?? []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/vigiam", { cache: "no-store" })
      .then((res) => res.json())
      .then(
        (json: {
          ok?: boolean;
          error?: string;
          songs?: AdminSongRecord[];
        }) => {
          if (!active) return;
          if (!json.ok) {
            setErrorMsg(json.error || "Lỗi tải danh sách Ví, Giặm.");
          } else {
            setErrorMsg(null);
            setSongs(json.songs ?? []);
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
  }, []);

  function openEdit(s: AdminSongRecord) {
    setForm({
      id: s._id,
      titleVi: s.title.vi,
      titleEn: s.title.en,
      genre: s.genre,
      region: s.region,
      originVi: s.origin.vi,
      artisticMeaningVi: s.artisticMeaning.vi,
      performanceContextVi: s.performanceContext?.vi ?? "",
      lyricsVi: s.lyrics.vi,
      lyricsEn: s.lyrics.en,
      listenUrl: s.listenUrl || "",
      originalSourceUrl: s.originalSourceUrl || "",
      listenSourceName: s.listenSourceName || "",
      referenceDocName: s.referenceDocName || "",
      copyrightSource: s.copyrightSource || "",
      isCopyrighted: Boolean(s.isCopyrighted),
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
      const res = await fetch("/api/admin/vigiam", {
        method: form.id ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        message?: string;
      };
      if (!json.ok) {
        setErrorMsg(json.error || "Không thể lưu bài hát.");
        return;
      }
      setNotice(json.message || "Đã lưu.");
      setShowForm(false);
      await loadSongs();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(s: AdminSongRecord) {
    if (!window.confirm(`Xóa bài "${s.title.vi}" khỏi Không gian Ví, Giặm?`)) {
      return;
    }
    const res = await fetch(`/api/admin/vigiam?id=${encodeURIComponent(s._id)}`, {
      method: "DELETE",
    });
    const json = (await res.json()) as {
      ok?: boolean;
      error?: string;
      message?: string;
    };
    if (!json.ok) {
      setErrorMsg(json.error || "Không thể xóa bài hát.");
      return;
    }
    setNotice(json.message || "Đã xóa.");
    await loadSongs();
  }

  return (
    <div className="space-y-5">
      <div className="giay-do-surface flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
        <div className="text-xs text-[#E5D7C6]">
          Quản lý làn điệu Dân ca Ví, Giặm Nghệ Tĩnh và đường dẫn nghe trực tiếp
          từ nguồn ngoài tôn trọng bản quyền.
        </div>
        <button
          type="button"
          onClick={() => {
            setForm(EMPTY_SONG_FORM);
            setShowForm(true);
            setNotice(null);
            setErrorMsg(null);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#F5C767]/50 bg-[#9E2A1C] px-4 py-2 text-xs font-semibold text-[#F8F1E7] hover:brightness-110"
        >
          <Plus className="h-4 w-4" />
          Thêm làn điệu mới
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
              {form.id ? `Chỉnh sửa: ${form.titleVi}` : "Thêm làn điệu Ví, Giặm"}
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
                Tên bài hát / làn điệu (VI) *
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
                Thể loại làn điệu
              </label>
              <select
                value={form.genre}
                onChange={(e) => setForm({ ...form, genre: e.target.value })}
                className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 px-3 py-2 text-xs text-[#F8F1E7]"
              >
                <option value="Ví phường vải">Ví phường vải</option>
                <option value="Ví đò đưa">Ví đò đưa</option>
                <option value="Ví phường cấy">Ví phường cấy</option>
                <option value="Ví phường nón">Ví phường nón</option>
                <option value="Giặm ru">Giặm ru</option>
                <option value="Giặm vè">Giặm vè</option>
                <option value="Giặm kể">Giặm kể</option>
                <option value="Ví giặm đối đáp">Ví giặm đối đáp</option>
                <option value="Khác">Khác</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#F5C767]">
                Vùng lưu truyền
              </label>
              <input
                value={form.region}
                onChange={(e) => setForm({ ...form, region: e.target.value })}
                className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 px-3 py-2 text-xs text-[#F8F1E7]"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#F5C767]">
                URL trang phát nhạc / video tham khảo
              </label>
              <input
                type="url"
                value={form.listenUrl}
                onChange={(e) =>
                  setForm({ ...form, listenUrl: e.target.value })
                }
                placeholder="https://www.youtube.com/watch?v=... hoặc https://bcdcnt.net/..."
                className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 px-3 py-2 text-xs text-[#F8F1E7]"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#F5C767]">
                URL tư liệu tham khảo chính thống
              </label>
              <input
                type="url"
                value={form.originalSourceUrl}
                onChange={(e) =>
                  setForm({ ...form, originalSourceUrl: e.target.value })
                }
                placeholder="https://baohatinh.vn/... hoặc https://ich.unesco.org/..."
                className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 px-3 py-2 text-xs text-[#F8F1E7]"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#F5C767]">
                Tên nguồn phát nhạc &amp; Tên nguồn tư liệu
              </label>
              <input
                value={form.listenSourceName}
                onChange={(e) =>
                  setForm({ ...form, listenSourceName: e.target.value })
                }
                placeholder="Truyền Hình Hà Tĩnh / BCĐCNT..."
                className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 px-3 py-2 text-xs text-[#F8F1E7]"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#F5C767]">
                Xuất xứ (VI) *
              </label>
              <textarea
                required
                rows={2}
                value={form.originVi}
                onChange={(e) => setForm({ ...form, originVi: e.target.value })}
                className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 px-3 py-2 text-xs text-[#F8F1E7]"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#F5C767]">
                Ý nghĩa nghệ thuật (VI)
              </label>
              <textarea
                rows={2}
                value={form.artisticMeaningVi}
                onChange={(e) =>
                  setForm({ ...form, artisticMeaningVi: e.target.value })
                }
                className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 px-3 py-2 text-xs text-[#F8F1E7]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold text-[#F5C767]">
              Lời ca / Trích đoạn (VI) *
            </label>
            <textarea
              required
              rows={4}
              value={form.lyricsVi}
              onChange={(e) => setForm({ ...form, lyricsVi: e.target.value })}
              className="w-full rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 px-3 py-2 text-xs text-[#F8F1E7]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <label className="flex items-center gap-2 text-xs text-[#E5D7C6]">
              <input
                type="checkbox"
                checked={form.isCopyrighted}
                onChange={(e) =>
                  setForm({ ...form, isCopyrighted: e.target.checked })
                }
                className="accent-[#F5C767]"
              />
              Gắn nhãn tác phẩm có bản quyền (mở nghe tại nguồn ngoài)
            </label>
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#F5C767]/50 bg-[#9E2A1C] px-4 py-2 text-xs font-semibold text-[#F8F1E7] hover:brightness-110 disabled:opacity-50"
            >
              {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {form.id ? "Lưu chỉnh sửa" : "Thêm mới"}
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
          Đang tải danh sách Ví, Giặm...
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {songs.map((s) => (
            <div
              key={s._id}
              className="giay-do-surface flex flex-col justify-between gap-3 rounded-2xl p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="flex items-center gap-1.5 font-serif text-base font-bold text-[#F5C767]">
                    <Music className="h-4 w-4" />
                    {s.title.vi}
                  </h4>
                  <span className="rounded-full border border-[#F5C767]/30 bg-[#1B0905] px-2 py-0.5 text-[10px] text-[#E5D7C6]">
                    {s.genre}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-xs text-[#E5D7C6]/85">
                  {s.origin.vi}
                </p>
                {s.originalSourceUrl && (
                  <a
                    href={s.originalSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#F5C767] hover:underline"
                  >
                    {s.listenSourceName || "Nguồn phát chính thống"}{" "}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>

              <div className="flex items-center gap-2 border-t border-[#F5C767]/15 pt-3">
                <button
                  type="button"
                  onClick={() => openEdit(s)}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#F5C767]/40 bg-[#1B0905]/80 px-3 py-1.5 text-xs font-semibold text-[#F5C767] hover:bg-[#3B170E]"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Sửa
                </button>
                <button
                  type="button"
                  onClick={() => void handleDelete(s)}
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
