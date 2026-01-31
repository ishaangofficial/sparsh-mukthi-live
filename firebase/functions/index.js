// Force redeploy to reload API key config
const functions = require("firebase-functions");
const admin = require("firebase-admin");
const { sendThankYouEmail, sendSuggestionThankYouEmail, sendContactFormEmail } = require("./sendEmail");

// Initialize Firebase Admin SDK
admin.initializeApp();

/**
 * Firestore trigger: Automatically sends thank-you email when a new waitlist entry is created
 * Triggered on: waitlist/{userId} document creation
 */
exports.addToWaitlist = functions.firestore
  .document("waitlist/{userId}")
  .onCreate(async (snap, context) => {
    try {
      const data = snap.data();

      if (!data || !data.email) {
        console.warn("Waitlist document missing email, skipping email send.");
        return;
      }

      const userEmail = data.email;
      const userName = data.name || "";

      await sendThankYouEmail(userEmail, userName);
    } catch (error) {
      console.error("❌ Error sending waitlist thank-you email:", error);
    }
  });

/**
 * Firestore trigger: Sends email when a new contact/suggestion is submitted
 */
exports.sendContactEmail = functions.firestore
  .document("contacts/{docId}")
  .onCreate(async (snap, context) => {
    const val = snap.data();
    if (!val) return;
    const { name, email, message } = val;
    await sendContactFormEmail(name, email, message);
  });

/**
 * HTTPS callable function: Send email (Legacy/Frontend support)
 */
exports.sendEmail = functions.https.onRequest(async (req, res) => {
  res.set("Access-Control-Allow-Origin", "*");
  res.set("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.set("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.status(204).send("");
    return;
  }

  if (req.method !== "POST") {
    res.status(405).send({ error: "Method not allowed" });
    return;
  }

  try {
    const { email, name, type } = req.body;

    if (!email) {
      res.status(400).send({ error: "Email is required" });
      return;
    }

    if (type === "waitlist") {
      const userName = name || "";
      await sendThankYouEmail(email, userName);
      res.status(200).send({ success: true, message: `Email sent to ${email}` });
    } else if (type === "suggestion") {
      await sendSuggestionThankYouEmail(email);
      res.status(200).send({ success: true, message: `Email sent to ${email}` });
    } else {
      res.status(400).send({ error: "Invalid type." });
    }
  } catch (error) {
    console.error("❌ Error sending email:", error);
    res.status(500).send({ error: error.toString() });
  }
});


