# SurveyCall Pro — Setup Guide

## ✅ 3-Step Setup (5 minutes)

### Step 1 — Install Node.js
Download from https://nodejs.org (LTS version)

### Step 2 — Set up credentials
1. Rename `.env.example` → `.env`
2. Open `.env` and fill in:
   - `TWILIO_ACCOUNT_SID` — from console.twilio.com (starts with AC...)
   - `TWILIO_AUTH_TOKEN` — from console.twilio.com
   OR leave blank and enter them in the browser UI each session

### Step 3 — Run the server
Open a terminal in this folder and run:
```
npm install
node server.js
```

Then open your browser at: **http://localhost:3000**

---

## 📞 Making Real Calls

1. In the app, enter your Twilio credentials (Account SID + Auth Token)
2. Enter your Twilio number in the "From" field (e.g. +15550001234)
3. Select country, enter recipient number, hit **Call Now**

The recipient's phone will ring. When they answer, they hear your greeting message.

---

## ⚠️ Twilio Requirements

- Your Twilio account must be active and funded (or on trial with verified numbers)
- On a **trial account**: you can only call verified phone numbers
- On a **paid account**: you can call any number worldwide
- Your caller ID will always show your Twilio number (legally required)

---

## 📁 File Structure

```
surveycall/
├── server.js          ← Backend (Node.js + Twilio)
├── .env               ← Your credentials (NEVER share this)
├── .env.example       ← Template
├── package.json
└── public/
    └── index.html     ← Frontend dashboard
```

---

## 🔒 Security Notes

- Never share your `.env` file or commit it to git
- Add `.env` to your `.gitignore`
- Credentials entered in the browser UI are never saved to disk
