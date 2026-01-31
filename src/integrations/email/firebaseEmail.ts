// Firebase Cloud Function Email Helper
// This calls the server-side Firebase function to send emails via SendGrid
// This avoids CORS issues by keeping all SendGrid requests server-side

const FIREBASE_FUNCTION_URL = "https://us-central1-generated-wharf-475505-e6.cloudfunctions.net/sendEmail";

/**
 * Send waitlist thank-you email via Firebase Cloud Function
 * @param email - User's email address
 * @param name - User's name (optional)
 */
export async function sendWaitlistEmail(email: string, name?: string): Promise<void> {
  try {
    const response = await fetch(FIREBASE_FUNCTION_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        name: name || "",
        type: "waitlist",
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: "Unknown error" }));
      throw new Error(errorData.error || `Failed to send email: ${response.status}`);
    }

    const data = await response.json();
    console.log("✅ Waitlist email sent successfully:", data.message);
  } catch (error) {
    console.error("❌ Error sending waitlist email:", error);
    throw error;
  }
}

/**
 * Send suggestion thank-you email via Firebase Cloud Function
 * @param email - User's email address
 */
export async function sendSuggestionEmail(email: string): Promise<void> {
  try {
    const response = await fetch(FIREBASE_FUNCTION_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        type: "suggestion",
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: "Unknown error" }));
      throw new Error(errorData.error || `Failed to send email: ${response.status}`);
    }

    const data = await response.json();
    console.log("✅ Suggestion email sent successfully:", data.message);
  } catch (error) {
    console.error("❌ Error sending suggestion email:", error);
    throw error;
  }
}

