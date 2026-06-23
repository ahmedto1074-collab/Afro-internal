# ✈️ Afro Trip Express — Agency Management System

> Professional travel agency management system — v8.0  
> Built for Afro Trip Express, Addis Ababa, Ethiopia

---

## 📁 Project Structure

```
afrotrip/
├── index.html          ← Main HTML (all pages & modals)
├── css/
│   └── main.css        ← All styles (Navy + Gold design system)
├── js/
│   ├── config.js       ← Environment config loader
│   └── app.js          ← Full application logic (434 functions)
├── assets/             ← Static assets (logo, icons)
├── env.js              ← Local dev environment loader
├── .env                ← 🔒 Secret keys (git-ignored)
├── .env.example        ← Safe template to commit
├── .gitignore          ← Protects .env from git
├── vercel.json         ← Vercel deployment config
└── README.md           ← This file
```

---

## 🚀 Quick Deploy to Vercel

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit — Afro Trip Express v8"
git remote add origin https://github.com/YOUR_USERNAME/afrotrip.git
git push -u origin main
```

### 2. Deploy on Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click **Add New Project**
3. Import your `afrotrip` GitHub repository
4. Click **Deploy**

Your live URL: `https://afrotrip.vercel.app`

---

## 🔥 Firebase Setup (Shared Data Between Staff)

### Why Firebase?
- All 5 staff members see the same data from any device
- Data is safe in the cloud (not lost if browser clears)
- Auto-syncs every time a record is saved

### Steps
1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Create a project: `afrotrip-express`
3. Enable **Realtime Database** → Start in test mode
4. Go to **Project Settings → Your Apps → Web App**
5. Copy the config values

### Add to Vercel Environment Variables
In Vercel → Project → Settings → Environment Variables, add:

| Key | Value |
|-----|-------|
| `FIREBASE_API_KEY` | Your API key |
| `FIREBASE_AUTH_DOMAIN` | `your-project.firebaseapp.com` |
| `FIREBASE_DATABASE_URL` | `https://your-project-default-rtdb.firebaseio.com` |
| `FIREBASE_PROJECT_ID` | `your-project-id` |

### Alternative: Use the built-in Settings page
Open your system → **Settings → Firebase Cloud Backup** → paste keys → Save

---

## 🔐 Login Credentials

| Name | Username | Password | Role |
|------|----------|----------|------|
| Ahmed Kader Muhumed | `ahmedkader` | `ahmed12` | **Admin** |
| Mohamed Nuur | `MOHAMEDNUUR` | `SAMIR1` | Agent |
| Ubah Mustafe | `UBAH` | `UBAH123` | Agent |
| Sacdia Ali | `SACDIAALI` | `SACDIA123` | Agent |
| Ansaari Hasen | `ANSAARIHASEN` | `KAYSE123` | Agent |

> **First time use:** Go to Settings → Clear All Data → Refresh page to load fresh accounts.

---

## 📦 Features

| Module | Description |
|--------|-------------|
| ✈️ Flights | Ticket orders, fare register (net/issue/commission) |
| 🏨 Hotels & Apartments | Booking workflow, availability request, confirmation ticket |
| 🚖 Taxi | Secure dispatch, driver assignment, official PDF |
| 🌍 Tours | Package management, receipt, official ticket, guideline PDF |
| 🛂 Visa | Full application with photo, status letters, stamped receipts |
| 🏥 Hospital | Partner referrals, receipts |
| 🗣️ Translators | Authorized ID cards, task invoicing |
| 📜 Documents | Attestation, tracking, company assignment |
| 💰 Commissions | Broker tracking, daily PDF report |
| 📊 Analytics | Revenue, top clients, agent performance |
| 📅 Daily Tracking | Airport/embassy/visa appointments, staff activity PDF |
| 📲 Team Notify | WhatsApp quick-send to any staff member |
| 🌟 ATE Showcase | Company brochure PDF |
| 🪪 ID Cards | Staff + Translator authorized IDs (A4, QR code) |
| ☁️ Firebase | Auto cloud backup, sync status indicator |
| 📄 Daily Report | Professional PDF covering all services |

---

## 🛠️ Tech Stack

- **HTML5** — Single-page application structure
- **CSS3** — Custom design system (no framework)
- **Vanilla JavaScript** — No frameworks, no build tools
- **localStorage** — Primary data store (instant, offline)
- **Firebase Realtime DB** — Cloud backup & cross-device sync
- **html2canvas** — PNG/JPEG exports
- **Google Fonts** — Playfair Display, Syne, DM Mono

---

## 📞 Contact

**Afro Trip Express**  
📞 +251 935 553 000  
✉️ traveldeskafrotripexpress@gmail.com  
📍 Addis Ababa, Ethiopia
