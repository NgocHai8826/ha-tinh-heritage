"use client";

import React, {
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import {
  Download,
  ExternalLink,
  Share,
  Smartphone,
  X,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

// Cache deferredPrompt globally so header desktop & mobile triggers share it
let sharedDeferredPrompt: BeforeInstallPromptEvent | null = null;

function getIsStandalone(): boolean {
  if (typeof window === "undefined") return false;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    window.matchMedia("(display-mode: fullscreen)").matches ||
    Boolean(nav.standalone)
  );
}

function subscribeStandalone(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => undefined;
  const mqStandalone = window.matchMedia("(display-mode: standalone)");
  const mqFullscreen = window.matchMedia("(display-mode: fullscreen)");
  const handler = () => onStoreChange();
  mqStandalone.addEventListener?.("change", handler);
  mqFullscreen.addEventListener?.("change", handler);
  window.addEventListener("appinstalled", handler);
  return () => {
    mqStandalone.removeEventListener?.("change", handler);
    mqFullscreen.removeEventListener?.("change", handler);
    window.removeEventListener("appinstalled", handler);
  };
}

function detectPlatform(): {
  isIos: boolean;
  isSafariOnIos: boolean;
  isAndroid: boolean;
} {
  if (typeof window === "undefined") {
    return { isIos: false, isSafariOnIos: false, isAndroid: false };
  }
  const ua = window.navigator.userAgent || "";
  const isIpadOs =
    window.navigator.platform === "MacIntel" &&
    window.navigator.maxTouchPoints > 1;
  const isIos = /iPhone|iPad|iPod/i.test(ua) || isIpadOs;
  const isAndroid = /Android/i.test(ua);
  const isSafariOnIos =
    isIos &&
    /Safari/i.test(ua) &&
    !/CriOS|FxiOS|EdgiOS|OPiOS|FBAN|FBAV|Zalo/i.test(ua);

  return { isIos, isSafariOnIos, isAndroid };
}

function getValidHttpsApkUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_ANDROID_APK_URL?.trim();
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === "https:") {
      return parsed.toString();
    }
  } catch {
    return null;
  }
  return null;
}

export function PwaInstallButton({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { lang } = useLanguage();
  const isStandalone = useSyncExternalStore(
    subscribeStandalone,
    getIsStandalone,
    () => false
  );

  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(() => sharedDeferredPrompt);
  const [modalOpen, setModalOpen] = useState(false);
  const [justInstalled, setJustInstalled] = useState(false);

  const platform = useMemo(() => {
    if (typeof window === "undefined") {
      return { isIos: false, isSafariOnIos: false, isAndroid: false };
    }
    return detectPlatform();
  }, []);

  const apkUrl = useMemo(() => getValidHttpsApkUrl(), []);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      sharedDeferredPrompt = e as BeforeInstallPromptEvent;
      setDeferredPrompt(sharedDeferredPrompt);
    };

    const handleAppInstalled = () => {
      sharedDeferredPrompt = null;
      setDeferredPrompt(null);
      setJustInstalled(true);
      setModalOpen(false);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalOpen]);

  // Tự động ẩn nút nếu đã chạy ở chế độ standalone / fullscreen hoặc vừa cài xong
  if (isStandalone || justInstalled) {
    return null;
  }

  async function handleInstallClick() {
    const activePrompt = deferredPrompt ?? sharedDeferredPrompt;
    if (activePrompt) {
      try {
        await activePrompt.prompt();
        const choice = await activePrompt.userChoice;
        if (choice.outcome === "accepted") {
          sharedDeferredPrompt = null;
          setDeferredPrompt(null);
          setJustInstalled(true);
          return;
        }
      } catch {
        // Fallback to manual guide modal
      }
    }
    setModalOpen(true);
  }

  const modalNode =
    modalOpen && typeof document !== "undefined"
      ? createPortal(
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 px-4 pt-20 pb-6 backdrop-blur-sm sm:py-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pwa-install-title"
            onClick={() => setModalOpen(false)}
          >
            <div
              className="max-h-[calc(100dvh-6.5rem)] w-full max-w-md overflow-y-auto rounded-2xl border border-[#F5C767]/45 bg-[#240E09]/95 p-6 text-[#F8F1E7] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3 border-b border-[#F5C767]/20 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#F5C767]/45 bg-[#9E2A1C] text-[#F5C767]">
                    <Smartphone className="h-5 w-5" />
                  </div>
                  <div>
                    <h2
                      id="pwa-install-title"
                      className="font-serif text-lg font-bold text-[#F5C767]"
                    >
                      {lang === "vi"
                        ? "Cài đặt Hà Tĩnh Heritage"
                        : "Install Ha Tinh Heritage"}
                    </h2>
                    <p className="text-[11px] text-[#E5D7C6]/80">
                      {lang === "vi"
                        ? "Mở như ứng dụng độc lập trên Android, iOS & Desktop"
                        : "Launch like a native app on Android, iOS & Desktop"}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label={lang === "vi" ? "Đóng hướng dẫn" : "Close guide"}
                  className="rounded-lg p-1.5 text-[#E5D7C6] transition hover:bg-white/10 hover:text-[#F5C767]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#E5D7C6]">
                {platform.isIos ? (
                  <div className="space-y-3">
                    {!platform.isSafariOnIos && (
                      <div className="flex items-start gap-2 rounded-xl border border-amber-400/45 bg-amber-950/50 p-3 text-xs text-amber-100">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C767]" />
                        <span>
                          {lang === "vi"
                            ? "Bạn đang không dùng trình duyệt Safari. Vui lòng mở đường dẫn trang web này bằng Safari trên iPhone/iPad để có nút Thêm vào Màn hình chính."
                            : "Please open this website in Safari on your iPhone/iPad to add it to your Home Screen."}
                        </span>
                      </div>
                    )}

                    <div className="rounded-xl border border-[#F5C767]/25 bg-[#1B0905]/75 p-4">
                      <p className="text-xs font-bold tracking-wide text-[#F5C767] uppercase">
                        {lang === "vi"
                          ? "Hướng dẫn trên iOS (iPhone / iPad)"
                          : "iOS (iPhone / iPad) Steps"}
                      </p>
                      <ol className="mt-2.5 space-y-2 text-xs text-[#F8F1E7]">
                        <li className="flex items-start gap-2">
                          <span className="font-bold text-[#F5C767]">1.</span>
                          <span>
                            {lang === "vi" ? (
                              <>
                                Bấm nút <strong>Chia sẻ</strong>{" "}
                                <Share className="inline h-3.5 w-3.5 text-[#F5C767]" />{" "}
                                (ô vuông có mũi tên lên ở thanh trình duyệt
                                Safari).
                              </>
                            ) : (
                              <>
                                Tap the <strong>Share</strong> button{" "}
                                <Share className="inline h-3.5 w-3.5 text-[#F5C767]" />{" "}
                                (square with upward arrow in Safari).
                              </>
                            )}
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-bold text-[#F5C767]">2.</span>
                          <span>
                            {lang === "vi" ? (
                              <>
                                Cuộn xuống và chọn{" "}
                                <strong>
                                  &ldquo;Thêm vào Màn hình chính&rdquo;
                                </strong>{" "}
                                (Add to Home Screen) → bấm <strong>Thêm</strong>.
                              </>
                            ) : (
                              <>
                                Scroll down and choose{" "}
                                <strong>&ldquo;Add to Home Screen&rdquo;</strong>{" "}
                                → tap <strong>Add</strong>.
                              </>
                            )}
                          </span>
                        </li>
                      </ol>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="rounded-xl border border-[#F5C767]/25 bg-[#1B0905]/75 p-4">
                      <p className="text-xs font-bold tracking-wide text-[#F5C767] uppercase">
                        {platform.isAndroid
                          ? lang === "vi"
                            ? "Hướng dẫn trên Android (Chrome / Edge)"
                            : "Android (Chrome / Edge) Steps"
                          : lang === "vi"
                          ? "Hướng dẫn trên Máy tính (Chrome / Edge)"
                          : "Desktop (Chrome / Edge) Steps"}
                      </p>
                      <ol className="mt-2.5 space-y-2 text-xs text-[#F8F1E7]">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F5C767]" />
                          <span>
                            {lang === "vi"
                              ? "Mở menu trình duyệt (biểu tượng ⋮ hoặc ⋯ ở góc trên bên phải) hoặc biểu tượng cài đặt trên thanh địa chỉ."
                              : "Open the browser menu (⋮ or ⋯ in the top-right corner) or click the install icon in the address bar."}
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F5C767]" />
                          <span>
                            {lang === "vi"
                              ? 'Chọn "Cài đặt ứng dụng" (Install app) hoặc "Thêm vào màn hình chính" (Add to Home screen).'
                              : 'Select "Install app" or "Add to Home screen".'}
                          </span>
                        </li>
                      </ol>
                    </div>

                    {apkUrl && (
                      <div className="rounded-xl border border-[#F5C767]/30 bg-[#1B0905]/80 p-3.5 text-xs">
                        <p className="font-semibold text-[#F5C767]">
                          {lang === "vi"
                            ? "Tùy chọn tải gói Android (.apk):"
                            : "Optional Android package (.apk):"}
                        </p>
                        <p className="mt-1 text-[11px] text-[#E5D7C6]/85">
                          {lang === "vi"
                            ? "Chỉ cài đặt tệp .apk khi bạn tin cậy nguồn phát hành chính thức của đồ án."
                            : "Only install .apk files from a trusted official project release."}
                        </p>
                        <a
                          href={apkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-[#F5C767]/55 bg-[#9E2A1C] px-3 py-1.5 font-semibold text-[#F8F1E7] transition hover:brightness-110"
                        >
                          <Download className="h-3.5 w-3.5" />
                          {lang === "vi" ? "Tải tệp APK" : "Download APK"}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="mt-5 flex justify-end border-t border-[#F5C767]/20 pt-3.5">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-[#F5C767]/45 bg-[#1B0905] px-4 py-2 text-xs font-semibold text-[#F5C767] transition hover:bg-[#3B170E]"
                >
                  {lang === "vi" ? "Đã hiểu" : "Got it"}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <button
        type="button"
        onClick={() => void handleInstallClick()}
        aria-label={lang === "vi" ? "Tải app / Cài đặt" : "Install App"}
        className={
          compact
            ? "inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#F5C767]/45 bg-[#240E09]/75 px-2.5 py-2 text-xs font-semibold text-[#F5C767] transition hover:bg-[#3B170F]"
            : "inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#F5C767]/45 bg-[#240E09]/70 px-3 py-2 text-xs font-semibold text-[#F5C767] transition hover:bg-[#3B170F] hover:text-[#F8F1E7] xl:text-sm"
        }
      >
        <Download className="h-4 w-4 shrink-0 text-[#F5C767]" />
        <span className={compact ? "hidden min-[360px]:inline" : ""}>
          {compact
            ? lang === "vi"
              ? "Tải app"
              : "Install"
            : lang === "vi"
            ? "Tải app / Cài đặt"
            : "Install App"}
        </span>
      </button>

      {modalNode}
    </>
  );
}
