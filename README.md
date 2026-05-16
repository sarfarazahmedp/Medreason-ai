# MedReason AI — Clinical Reasoning Assistant

A premium AI-powered medical reasoning assistant built with **Next.js 14**, **React**, **TypeScript**, and **Tailwind CSS**. Powered by Claude Sonnet via the Anthropic API.

---

## Features

- 5-stage clinical interview flow (Chief Complaint → Symptom Analysis → Red Flag Screen → Medical History → Assessment)
- Probability-based differential diagnosis (not a real diagnosis)
- Emergency red flag detection with instant alert
- Quick symptom chips for fast start
- Smooth animations and premium warm-cream UI
- Fully typed with TypeScript
- API key secured via Next.js server-side API route (never exposed to browser)

---

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Add your API key

Copy the example env file:

```bash
cp .env.local.example .env.local
```

Open `.env.local` and replace the placeholder:

```
ANTHROPIC_API_KEY=sk-ant-your-real-key-here
```

Get your key from: https://console.anthropic.com

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Build for production

```bash
npm run build
npm start
```

---

## Deploy to Vercel (Recommended)

1. Push this folder to a GitHub repo
2. Go to https://vercel.com → New Project → Import repo
3. Add environment variable: `ANTHROPIC_API_KEY` = your key
4. Deploy

---

## Project Structure

```
medreason-ai/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts       ← Secure API route (server-side)
│   ├── globals.css            ← Global styles + animations
│   ├── layout.tsx             ← Root layout + metadata
│   └── page.tsx               ← Home page
├── components/
│   ├── ChatApp.tsx            ← Main app logic & state
│   ├── Message.tsx            ← Chat bubble component
│   ├── StageBar.tsx           ← 5-stage progress indicator
│   └── TypingIndicator.tsx    ← Animated typing dots
├── lib/
│   └── constants.ts           ← System prompt, stage data, keywords
├── tailwind.config.ts
├── next.config.js
└── tsconfig.json
```

---

## Disclaimer

This app is for **informational and educational purposes only**. It does not provide medical diagnoses and is not a substitute for professional medical advice. Always consult a licensed healthcare provider.
