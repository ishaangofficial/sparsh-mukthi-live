// SendGrid Email Integration (Frontend - Option B)
// Note: For production, prefer Firebase Cloud Functions to keep secrets server-side.

const SENDGRID_API_KEY = import.meta.env.VITE_SENDGRID_API_KEY || "";
const SENDGRID_FROM_EMAIL = "contact@sparsh-mukthi.xyz";

async function sendEmail(payload: unknown): Promise<Response> {
  if (!SENDGRID_API_KEY) {
    throw new Error("Missing VITE_SENDGRID_API_KEY");
  }
  return fetch("https://api.sendgrid.com/v3/mail/send", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${SENDGRID_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
}

export async function sendWaitlistWelcomeEmail(name: string, email: string) {
  const subject = "🎉 Welcome to Sparsh Mukthi Waitlist!";
  const html = `
    <div style="font-family: system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial; color: #0f172a; background: #ffffff; padding: 0; margin: 0;">
      <div style="background: linear-gradient(135deg,#2563eb,#06b6d4); padding: 32px; text-align: center; color: white;">
        <h1 style="margin:0;font-size:28px;">Sparsh Mukthi</h1>
        <p style="margin:8px 0 0;opacity:0.95;">Gesture-powered streaming, made simple</p>
      </div>
      <div style="padding: 28px;">
        <h2 style="margin:0 0 12px;">Hi ${name || "there"},</h2>
        <p style="margin:0 0 12px;">🎉 Thanks for joining the <strong>Sparsh Mukthi</strong> waitlist!</p>
        <p style="margin:0 0 12px;">We’ll notify you as soon as the app launches and share early access updates.</p>
        <p style="margin:0 0 16px;">In the meantime, get ready to control OBS hands-free with powerful, natural gestures.</p>
        <hr style="border:none;border-top:1px solid #e2e8f0;margin:24px 0;" />
        <p style="margin:0;color:#64748b;">Cheers,<br/>Team Sparsh Mukthi</p>
      </div>
    </div>
  `;
  const payload = {
    personalizations: [{ to: [{ email }] }],
    from: { email: SENDGRID_FROM_EMAIL, name: "Sparsh Mukthi" },
    subject,
    content: [{ type: "text/html", value: html }],
  };
  const res = await sendEmail(payload);
  if (!res.ok) throw new Error(`SendGrid error: ${res.status}`);
}

export async function sendSuggestionThankYouEmail(email: string) {
  const subject = "✅ Thanks for Your Suggestion!";
  const html = `
    <div style="font-family: system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial; color: #0f172a; background: #ffffff; padding: 0; margin: 0;">
      <div style="background: linear-gradient(135deg,#2563eb,#06b6d4); padding: 24px; text-align: center; color: white;">
        <h2 style="margin:0;font-size:22px;">Thanks for your feedback</h2>
      </div>
      <div style="padding: 24px;">
        <p style="margin:0 0 12px;">We’ve received your suggestion and our team will review it soon.</p>
        <p style="margin:0 0 12px;">Your input helps us make Sparsh Mukthi better for everyone 💙</p>
        <p style="margin:0;color:#64748b;">— Team Sparsh Mukthi</p>
      </div>
    </div>
  `;
  const payload = {
    personalizations: [{ to: [{ email }] }],
    from: { email: SENDGRID_FROM_EMAIL, name: "Sparsh Mukthi" },
    subject,
    content: [{ type: "text/html", value: html }],
  };
  const res = await sendEmail(payload);
  if (!res.ok) throw new Error(`SendGrid error: ${res.status}`);
}


