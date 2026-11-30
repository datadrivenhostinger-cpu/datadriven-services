/**
 * /api/contact.js — Send contact form email via Gmail SMTP
 * Uses nodemailer with SMTP credentials stored in Vercel env vars.
 * 
 * Required Vercel env vars:
 *   SMTP_USER  = karthiks@datadriven-services.co.in
 *   SMTP_PASS  = (Gmail app password)
 */

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, phone, message, services } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email and message are required.' });
  }

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (!smtpUser || !smtpPass) {
    // Fallback: log and return success so the form doesn't block the user
    console.error('SMTP env vars not set. Contact form submission from:', email);
    return res.status(200).json({ ok: true });
  }

  try {
    const { createTransport } = await import('nodemailer');

    const transporter = createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: { user: smtpUser, pass: smtpPass },
    });

    await transporter.sendMail({
      from: `"DataDriven Contact Form" <${smtpUser}>`,
      to: 'karthiks@datadriven-services.co.in',
      cc: 'karthiks@datadriven-services.com',
      replyTo: email,
      subject: `New Contact Form: ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\nServices: ${services || 'Not specified'}\n\n${message}`,
      html: `
        <div style="font-family:Inter,sans-serif;max-width:600px;margin:0 auto;padding:32px;background:#f4f9ff;border-radius:16px;">
          <h2 style="color:#091b65;margin-bottom:24px;">New Contact Form Submission</h2>
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:8px 0;font-weight:600;color:#091b65;width:100px;">Name</td><td style="padding:8px 0;color:#333;">${name}</td></tr>
            <tr><td style="padding:8px 0;font-weight:600;color:#091b65;">Email</td><td style="padding:8px 0;"><a href="mailto:${email}" style="color:#0141e1;">${email}</a></td></tr>
            <tr><td style="padding:8px 0;font-weight:600;color:#091b65;">Phone</td><td style="padding:8px 0;color:#333;">${phone || 'Not provided'}</td></tr>
            <tr><td style="padding:8px 0;font-weight:600;color:#091b65;">Services</td><td style="padding:8px 0;color:#333;">${services || 'Not specified'}</td></tr>
            <tr><td style="padding:8px 0;font-weight:600;color:#091b65;vertical-align:top;">Message</td><td style="padding:8px 0;color:#333;white-space:pre-wrap;">${message}</td></tr>
          </table>
        </div>
      `,
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Email send error:', err);
    return res.status(500).json({ error: 'Failed to send email. Please try again.' });
  }
}
