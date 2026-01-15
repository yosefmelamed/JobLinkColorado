import nodemailer from 'nodemailer';

export async function sendEmail(to: string, subject: string, text?: string, html?: string, from?: string) {
  const host = process.env.EMAIL_HOST || 'smtp.gmail.com';
  const port = process.env.EMAIL_PORT ? Number(process.env.EMAIL_PORT) : 587;
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;

  if (!host || !port || !user || !pass) {
    throw new Error('No mail transport configured. Check env vars (EMAIL_HOST, EMAIL_PORT, EMAIL_USER, EMAIL_PASS).');
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465, // true for 465, false for 587
    auth: { user, pass },
  });

  const info = await transporter.sendMail({
    from: from || user,
    to,
    subject,
    text,
    html,
  });

  return info;
}
