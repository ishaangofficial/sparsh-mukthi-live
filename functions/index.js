const { onDocumentCreated } = require("firebase-functions/v2/firestore");
const { setGlobalOptions } = require("firebase-functions/v2");
const logger = require("firebase-functions/logger");
const { Resend } = require("resend");

setGlobalOptions({ maxInstances: 10 });

// Initialize Resend with API key from environment variables
// Make sure to set RESEND_API_KEY using: firebase functions:config:set resend.key="YOUR_API_KEY"
// or in .env file for local emulation
const RESEND_API_KEY = process.env.RESEND_API_KEY;
const resend = new Resend(RESEND_API_KEY);

exports.sendContactEmail = onDocumentCreated("contacts/{docId}", async (event) => {
    const snapshot = event.data;
    if (!snapshot) {
        return;
    }

    const val = snapshot.data();
    const { name, email, message } = val;

    logger.info("New contact form submission:", { name, email });

    if (!RESEND_API_KEY) {
        logger.error("RESEND_API_KEY is not set. Cannot send email.");
        return;
    }

    try {
        // Send email to the Admin
        await resend.emails.send({
            from: 'SparshMukhti Contact <onboarding@resend.dev>',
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

        // Send confirmation to the User
        await resend.emails.send({
            from: 'SparshMukhti <onboarding@resend.dev>',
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

        logger.info("Emails sent successfully via Resend");
    } catch (error) {
        logger.error("Error sending email:", error);
    }
});
