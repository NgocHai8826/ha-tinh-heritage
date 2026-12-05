import nodemailer from "nodemailer";

export type OtpEmailPurpose = "verify" | "reset";

function createGmailTransporter() {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;

  if (!user || !pass) {
    throw new Error(
      "Thiếu cấu hình GMAIL_USER hoặc GMAIL_APP_PASSWORD trong .env.local để gửi email OTP."
    );
  }

  return nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user,
      pass,
    },
  });
}

function buildOtpHtml(params: {
  recipientName: string;
  otp: string;
  purpose: OtpEmailPurpose;
}): string {
  const isVerify = params.purpose === "verify";
  const heading = isVerify
    ? "Xác thực tài khoản Sứ giả Di sản"
    : "Đặt lại mật khẩu tài khoản";
  const subtitle = isVerify
    ? "Cảm ơn bạn đã đăng ký tham gia Hành Trình Di Sản Hà Tĩnh. Vui lòng nhập mã OTP bên dưới để hoàn tất kích hoạt tài khoản."
    : "Chúng tôi nhận được yêu cầu đặt lại mật khẩu cho tài khoản của bạn trên Hành Trình Di Sản Hà Tĩnh.";

  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <title>${heading}</title>
</head>
<body style="margin:0;padding:0;background-color:#FAF6EE;font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif;color:#231A16;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#FAF6EE;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background-color:#FFFDF8;border:1px solid #E2D3B8;border-radius:16px;overflow:hidden;box-shadow:0 10px 30px rgba(110,34,21,0.08);">
          <tr>
            <td style="background:linear-gradient(135deg,#6E2215 0%,#8B2E1E 60%,#A83B24 100%);padding:28px 32px;text-align:center;border-bottom:3px solid #D4AF37;">
              <div style="font-size:12px;letter-spacing:3px;text-transform:uppercase;color:#F3DC99;font-weight:600;">Non Hồng • Sông La</div>
              <h1 style="margin:8px 0 0;font-size:24px;color:#FAF6EE;font-weight:700;">Hành Trình Di Sản Hà Tĩnh</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <p style="margin:0 0 12px;font-size:16px;color:#4A3B32;">Xin chào <strong>${params.recipientName}</strong>,</p>
              <h2 style="margin:0 0 12px;font-size:20px;color:#8B2E1E;">${heading}</h2>
              <p style="margin:0 0 24px;font-size:15px;line-height:1.6;color:#4A3B32;">${subtitle}</p>
              <div style="background-color:#F4ECE0;border:2px dashed #C59B27;border-radius:12px;padding:22px;text-align:center;margin:0 0 24px;">
                <div style="font-size:12px;text-transform:uppercase;letter-spacing:2px;color:#7A5C20;margin-bottom:8px;">Mã xác thực OTP (hiệu lực 5 phút)</div>
                <div style="font-size:36px;font-weight:800;letter-spacing:10px;color:#8B2E1E;font-family:monospace;">${params.otp}</div>
              </div>
              <p style="margin:0 0 8px;font-size:13px;line-height:1.6;color:#6B584C;">
                Lưu ý bảo mật: Không chia sẻ mã OTP này với bất kỳ ai. Nếu bạn không thực hiện yêu cầu này, vui lòng bỏ qua email.
              </p>
            </td>
          </tr>
          <tr>
            <td style="background-color:#F4ECE0;padding:18px 32px;text-align:center;border-top:1px solid #E2D3B8;font-size:12px;color:#6B584C;">
              © ${new Date().getFullYear()} Hành Trình Di Sản Hà Tĩnh — Bảo tồn &amp; Lan tỏa giá trị văn hóa miền Trung
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function sendOtpEmail(params: {
  to: string;
  recipientName: string;
  otp: string;
  purpose: OtpEmailPurpose;
}): Promise<void> {
  const transporter = createGmailTransporter();
  const fromEmail = process.env.GMAIL_USER;

  const subject =
    params.purpose === "verify"
      ? "[Hành Trình Di Sản Hà Tĩnh] Mã OTP xác thực tài khoản"
      : "[Hành Trình Di Sản Hà Tĩnh] Mã OTP đặt lại mật khẩu";

  await transporter.sendMail({
    from: `"Hành Trình Di Sản Hà Tĩnh" <${fromEmail}>`,
    to: params.to,
    subject,
    html: buildOtpHtml(params),
  });
}
