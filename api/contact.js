/**
 * /api/contact.js – Send contact form email via SMTP
 * Uses nodemailer with SMTP credentials stored in Vercel env vars.
 *
 * Required Vercel env vars:
 *   SMTP_HOST  = mail.datadriven-services.co.in  (Hostinger cPanel mail server)
 *   SMTP_PORT  = 465  (or 587)
 *   SMTP_USER  = karthiks@datadriven-services.co.in
 *   SMTP_PASS  = (your email password or app password)
 *
 * Optional fallback (if above not set, tries Gmail):
 *   GMAIL_USER = your-gmail@gmail.com
 *   GMAIL_PASS = your-gmail-app-password
 */

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, phone, message, services } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email and message are required.' });
  }

  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = parseInt(process.env.SMTP_PORT || '465', 10);
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const gmailUser = process.env.GMAIL_USER;
  const gmailPass = process.env.GMAIL_PASS;

  // If no SMTP credentials at all, log and return success (graceful degradation)
  if (!smtpUser && !gmailUser) {
    console.log('No SMTP config. Contact form submission:', { name, email, phone, message, services });
    return res.status(200).json({ ok: true });
  }

  const servicesList = Array.isArray(services) ? services.join(', ') : (services || 'Not specified');

  const htmlBody = `
    <div style="font-family:Inter,sans-serif;max-width:600px;margin:0 auto;padding:32px;background:#f4f9ff;border-radius:16px;">
      <h2 style="color:#091b65;margin-bottom:24px;">New Contact Form Submission</h2>
      <table style="width:100%;border-collapse:collapse;">
        <tr><td style="padding:8px 0;font-weight:600;color:#091b65;width:120px;">Name</td><td style="padding:8px 0;color:#333;">${name}</td></tr>
        <tr><td style="padding:8px 0;font-weight:600;color:#091b65;">Email</td><td style="padding:8px 0;"><a href="mailto:${email}" style="color:#0141e1;">${email}</a></td></tr>
        <tr><td style="padding:8px 0;font-weight:600;color:#091b65;">Phone</td><td style="padding:8px 0;color:#333;">${phone || 'Not provided'}</td></tr>
        <tr><td style="padding:8px 0;font-weight:600;color:#091b65;">Services</td><td style="padding:8px 0;color:#333;">${servicesList}</td></tr>
        <tr><td style="padding:8px 0;font-weight:600;color:#091b65;vertical-align:top;">Message</td><td style="padding:8px 0;color:#333;white-space:pre-wrap;">${message}</td></tr>
      </table>
    </div>
  `;

  const textBody = `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\nServices: ${servicesList}\n\nMessage:\n${message}`;

  try {
    const { createTransport } = await import('nodemailer');

    let transporter;

    if (smtpUser && smtpPass) {
      // Use configured SMTP (Hostinger / cPanel)
      transporter = createTransport({
        host: smtpHost || 'mail.datadriven-services.co.in',
        port: smtpPort,
        secure: smtpPort === 465,
        auth: { user: smtpUser, pass: smtpPass },
        tls: { rejectUnauthorized: false },
      });
    } else {
      // Fallback: Gmail SMTP
      transporter = createTransport({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: { user: gmailUser, pass: gmailPass },
      });
    }

    const fromUser = smtpUser || gmailUser;

    await transporter.sendMail({
      from: `"DataDriven Contact Form" <${fromUser}>`,
      to: 'karthiks@datadriven-services.co.in',
      cc: 'karthiks@datadriven-services.com',
      replyTo: email,
      subject: `New Contact: ${name} – ${servicesList}`,
      text: textBody,
      html: htmlBody,
    });

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Email send error:', err?.message || err);
    return res.status(500).json({ error: 'Failed to send email. Please try again.' });
  }
}
