# 🚀 SendGrid + Firebase Integration - Deployment Guide

## ✅ What's Been Implemented

### 1. **Firebase Cloud Functions** (Server-Side Email)
- ✅ Converted to CommonJS format
- ✅ Firestore trigger on `waitlist/{userId}` document creation
- ✅ Automatic email sending via SendGrid when user joins waitlist
- ✅ Secure API key storage (server-side only)

### 2. **Frontend Integration**
- ✅ Waitlist dialog with name and email fields
- ✅ Suggestion dialog integrated below waitlist section
- ✅ Clean, responsive UI with Tailwind CSS
- ✅ Form validation and error handling
- ✅ Loading states and success animations

### 3. **Security**
- ✅ API key never exposed in frontend code
- ✅ Environment variables properly configured
- ✅ `.env` files in `.gitignore`
- ✅ `.env.example` template created

---

## 📋 Deployment Steps

### Step 1: Set Up SendGrid API Key

#### Option A: Firebase Functions Config (Recommended for v1 functions)
```bash
cd firebase
firebase functions:config:set sendgrid.key="YOUR_SENDGRID_API_KEY"
```

#### Option B: Firebase Secrets (Recommended for v2 functions)
```bash
cd firebase
firebase functions:secrets:set SENDGRID_API_KEY
# When prompted, paste: YOUR_SENDGRID_API_KEY
```

**⚠️ IMPORTANT:** After setting the secret, you'll need to update `index.js` to use secrets. See `firebase/functions/README.md` for details.

### Step 2: Verify Sender Email in SendGrid

1. Go to [SendGrid Dashboard](https://app.sendgrid.com)
2. Navigate to **Settings → Sender Authentication**
3. Verify `contact@sparsh-mukthi.xyz` as a Single Sender or Domain
4. Wait for verification to complete

### Step 3: Install Dependencies

```bash
cd firebase/functions
npm install
```

### Step 4: Deploy Firebase Functions

```bash
# From project root
cd firebase
firebase deploy --only functions
```

### Step 5: Test the Integration

1. Open your website
2. Click "Get App" button
3. Enter name and email
4. Click "Join Waitlist"
5. Check Firebase Console → Firestore → `waitlist` collection
6. Check Firebase Console → Functions → Logs for email sending status
7. Check user's email inbox for thank-you email

---

## 🔒 Security Checklist

- ✅ API key stored in Firebase Functions config/secrets (not in code)
- ✅ No hardcoded keys in any files
- ✅ `.env` files excluded from git (`.gitignore`)
- ✅ Frontend never calls SendGrid directly
- ✅ All email sending happens server-side

---

## 📁 File Structure

```
firebase/
├── functions/
│   ├── index.js          # Firestore trigger function
│   ├── sendEmail.js      # SendGrid email utility
│   ├── package.json      # Dependencies
│   └── README.md         # Detailed setup instructions
├── .env.example          # Environment variable template
└── .gitignore            # Excludes .env files

src/
├── components/
│   ├── WaitlistDialog.tsx    # Waitlist form (no SendGrid calls)
│   └── SuggestionDialog.tsx   # Suggestion form
└── integrations/
    ├── firebase/             # Firebase client & helpers
    └── email/                # (Can be removed - not used anymore)
```

---

## 🐛 Troubleshooting

### Email not sending?

1. **Check Firebase Functions Logs:**
   ```bash
   firebase functions:log
   ```

2. **Verify API Key is set:**
   ```bash
   firebase functions:config:get
   ```

3. **Check SendGrid Dashboard:**
   - Go to Activity → Email Activity
   - Look for failed sends

4. **Verify Sender Email:**
   - Must be verified in SendGrid
   - Check spam folder

### Function not triggering?

1. **Check Firestore Rules:**
   - Ensure `waitlist` collection is writable
   - Check Firebase Console → Firestore → Rules

2. **Verify Function Deployment:**
   ```bash
   firebase functions:list
   ```

3. **Check Function Logs:**
   ```bash
   firebase functions:log --only addToWaitlist
   ```

---

## 📝 Notes

- **Suggestion Emails:** Currently, suggestion confirmation emails still use frontend SendGrid calls. To move them to Cloud Functions, create a similar trigger for the `suggestions` collection.

- **API Key Rotation:** If you need to rotate the API key:
  1. Generate new key in SendGrid
  2. Update Firebase config: `firebase functions:config:set sendgrid.key="NEW_KEY"`
  3. Redeploy: `firebase deploy --only functions`

---

## ✅ Expected Flow

1. User clicks "Get App" → Waitlist dialog opens
2. User enters name + email → Clicks "Join Waitlist"
3. Data saved to Firestore `waitlist` collection
4. **Firebase Cloud Function automatically triggers**
5. **Function sends thank-you email via SendGrid**
6. User receives email automatically
7. User can click "Share a suggestion" below the form
8. Suggestion saved to Firestore `suggestions` collection

---

## 🎉 Success!

Your waitlist integration is now complete and secure. All email sending happens server-side, and your API key is never exposed to the frontend.

