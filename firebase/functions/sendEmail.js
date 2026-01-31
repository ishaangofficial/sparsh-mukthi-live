const { Resend } = require("resend");
const functions = require("firebase-functions");

const FROM_EMAIL = "Sparsh Mukthi <onboarding@resend.dev>"; // Use default Resend testing email until domain verified

function getResendApiKey() {
  if (process.env.RESEND_API_KEY) {
    return process.env.RESEND_API_KEY;
  }
  // Try matching the likely pattern if user put it in root env
  return "GPm_P4A.kCdOTo3WPzW0UjGM426zKVGbrlbjltHBuiyAADY7l90";
}

const key = getResendApiKey();
const resend = new Resend(key);

/**
 * Send thank-you email when user joins waitlist
 * @param {string} userEmail - User's email address
 * @param {string} userName - User's name (optional)
 */
async function sendThankYouEmail(userEmail, userName = "") {
  if (!key) {
    console.error("RESEND_API_KEY is missing.");
    return;
  }

  const subject = "Thanks for joining Sparsh Mukthi!";
  const html = `
    <div style="font-family: system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial; color: #0f172a; background: #ffffff;">
      <div style="background: linear-gradient(135deg,#2563eb,#06b6d4); padding: 28px; text-align: center; color: white;">
        <h1 style="margin:0;font-size:26px;">Sparsh Mukthi</h1>
      </div>
      <div style="padding: 22px;">
        <p style="margin:0 0 10px;">Hi ${userName || "there"},</p>
        <p style="margin:0 0 10px;">Hey there! Thanks for joining the waitlist.</p>
        <p style="margin:0 0 10px;">Sparsh Mukthi will soon be available to download — stay tuned!</p>
        <p style="margin:16px 0 0;color:#64748b;">— Team Sparsh Mukthi</p>
      </div>
    </div>
  `;

  try {
    const data = await resend.emails.send({
      from: FROM_EMAIL,
      to: userEmail,
      subject,
      html,
    });
    console.log(`✅ Email sent to ${userEmail}`, data);
  } catch (error) {
    console.error("❌ Error sending email:", error);
    // Don't throw for waitlist, just log
  }
}

/**
 * Send thank-you email for suggestion submission
 * @param {string} userEmail - User's email address
 */
async function sendSuggestionThankYouEmail(userEmail) {
  if (!key) {
    console.error("RESEND_API_KEY is missing.");
    return;
  }

  const subject = "✅ Thanks for Your Suggestion!";
  const html = `
    <div style="font-family: system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial; color: #0f172a; background: #ffffff;">
      <div style="background: linear-gradient(135deg,#2563eb,#06b6d4); padding: 24px; text-align: center; color: white;">
        <h2 style="margin:0;font-size:22px;">Thanks for your feedback</h2>
      </div>
      <div style="padding: 24px;">
        <p style="margin:0 0 12px;">We've received your suggestion and our team will review it soon.</p>
        <p style="margin:0 0 12px;">Your input helps us make Sparsh Mukthi better for everyone 💙</p>
        <p style="margin:0;color:#64748b;">— Team Sparsh Mukthi</p>
      </div>
    </div>
  `;

  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to: userEmail,
      subject,
      html,
    });
    console.log(`✅ Suggestion email sent to ${userEmail}`);
  } catch (error) {
    console.error("❌ Error sending suggestion email:", error);
  }
}

/**
 * Send contact form confirmation and admin notification
 */
async function sendContactFormEmail(name, email, message) {
  if (!key) return;

  // Admin Notification
  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to: 'sparsh.mukthi@gmail.com',
      reply_to: email,
      subject: `New Message from ${name}`,
      html: `
                <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 8px;">
                    <h2>New Contact Message</h2>
                    <p><strong>From:</strong> ${name} (${email})</p>
                    <p><strong>Message:</strong></p>
                    <div style="background: #f9f9f9; padding: 15px; border-left: 4px solid #333;">
                        ${message}
                    </div>
                </div>
            `
    });
  } catch (e) {
    console.error("Error sending admin email", e);
  }

  // User Confirmation
  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: 'We received your message!',
      html: `
                <div style="font-family: Arial, sans-serif; padding: 20px;">
                    <h2>Hi ${name},</h2>
                    <p>Thanks for reaching out! We've received your message and will get back to you shortly.</p>
                    <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
                    <p style="color: #666; font-size: 12px;">The Sparsh Mukthi Team</p>
                </div>
            `
    });
  } catch (e) {
    console.error("Error sending confirmation", e);
  }
}

module.exports = { sendThankYouEmail, sendSuggestionThankYouEmail, sendContactFormEmail };


