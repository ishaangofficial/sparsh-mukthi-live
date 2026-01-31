# Firebase Cloud Functions - SendGrid Email Integration

## Setup Instructions

### 1. Install Dependencies

```bash
cd firebase/functions
npm install
```

### 2. Set SendGrid API Key

You have two options for setting the API key:

#### Option A: Using Firebase Functions Config (Legacy - for v1 functions)
```bash
firebase functions:config:set sendgrid.key="YOUR_SENDGRID_API_KEY"
```

#### Option B: Using Firebase Secrets (Recommended - for v2 functions)
```bash
firebase functions:secrets:set SENDGRID_API_KEY
# When prompted, paste your SendGrid API key
```

Then update `index.js` to use secrets:
```javascript
const functions = require("firebase-functions/v2");
const { defineSecret } = require("firebase-functions/params");

const sendgridKey = defineSecret("SENDGRID_API_KEY");

exports.addToWaitlist = functions
  .runWith({ secrets: [sendgridKey] })
  .firestore.document("waitlist/{userId}")
  .onCreate(async (snap, context) => {
    process.env.SENDGRID_API_KEY = sendgridKey.value();
    // ... rest of code
  });
```

#### Option C: Environment Variable (Local Testing)
Create a `.env` file in `firebase/functions/`:
```
SENDGRID_API_KEY=your_api_key_here
```

### 3. Deploy Functions

```bash
# From project root
cd firebase
firebase deploy --only functions
```

### 4. Verify Sender Email

Make sure `contact@sparsh-mukthi.xyz` is verified in SendGrid:
1. Go to SendGrid Dashboard → Settings → Sender Authentication
2. Verify Single Sender or Domain
3. Use the verified email in `sendEmail.js`

## How It Works

1. User joins waitlist via frontend
2. Email/name saved to Firestore `waitlist` collection
3. Firebase Cloud Function automatically triggers
4. Function sends thank-you email via SendGrid
5. User receives email automatically

## Security Notes

- ✅ API key is stored server-side only (never in frontend)
- ✅ Environment variables are not committed to git
- ✅ `.env` files are in `.gitignore`
- ✅ Use Firebase Secrets for production deployments

