interface RecaptchaVerifyResponse {
  success: boolean;
  challenge_ts?: string;
  hostname?: string;
  "error-codes"?: string[];
}

export async function verifyRecaptchaToken(
  token: string | undefined | null
): Promise<{ ok: boolean; error?: string }> {
  const secretKey = process.env.RECAPTCHA_SECRET_KEY;

  if (!secretKey) {
    return {
      ok: false,
      error:
        "Hệ thống chưa cấu hình RECAPTCHA_SECRET_KEY trong biến môi trường (.env.local).",
    };
  }

  if (!token || typeof token !== "string" || token.trim().length === 0) {
    return {
      ok: false,
      error: "Vui lòng xác nhận mã kiểm tra Google reCAPTCHA v2 trước khi tiếp tục.",
    };
  }

  try {
    const body = new URLSearchParams({
      secret: secretKey,
      response: token.trim(),
    });

    const response = await fetch(
      "https://www.google.com/recaptcha/api/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: body.toString(),
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return {
        ok: false,
        error: "Không thể kết nối đến máy chủ xác thực Google reCAPTCHA.",
      };
    }

    const data = (await response.json()) as RecaptchaVerifyResponse;
    if (!data.success) {
      return {
        ok: false,
        error: "Xác thực reCAPTCHA không hợp lệ hoặc đã hết hạn. Vui lòng thử lại.",
      };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Lỗi khi xác thực reCAPTCHA. Vui lòng thử lại sau.",
    };
  }
}
