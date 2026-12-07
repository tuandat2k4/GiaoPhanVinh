import { Resend } from "resend";

let resend = null;

const sendEmail = async (options) => {
  if (!process.env.RESEND_API_KEY) {
    throw new Error(
      "RESEND_API_KEY chưa được cấu hình. Thêm key vào file .env để gửi email.",
    );
  }

  if (!resend) {
    resend = new Resend(process.env.RESEND_API_KEY);
  }

  const mailOptions = {
    from: process.env.MAIL_FROM || '"Giáo phận Vinh" <onboarding@resend.dev>',
    to: options.email,
    subject: options.subject,
    text: options.message,
    html: options.html,
  };

  const { error, data } = await resend.emails.send(mailOptions);

  if (error) {
    console.error("--- RESEND EMAIL ERROR ---", error);
    throw new Error(error.message);
  }

  console.log("--- EMAIL SENT ---", data.id);
  return data;
};

export default sendEmail;
