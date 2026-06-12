# Jarurat Care — Healthcare Support Web App

> A modern, fully responsive Healthcare Support Web App for the Jarurat Care NGO.

---

## Project Overview

Jarurat Care is a Healthcare Support Web Application built for an NGO that provides free medical assistance to underserved communities across India. The app allows patients to request medical support, individuals to register as volunteers, and anyone to get instant answers through an AI-powered FAQ assistant — all from a single, clean web interface.

The application is built entirely on the frontend using React, Tailwind CSS, and localStorage for data persistence. No backend or database setup is required.

---

## Features

- **Home Page** — Hero section, NGO mission statement, live statistics cards (reads from localStorage), emergency contacts card, health awareness articles, and call-to-action buttons
- **Patient Support Form** — Validated form with 8 fields; automatically detects priority level (High / Medium / Low) based on keywords in the medical concern and generates a smart summary before saving to localStorage
- **Volunteer Registration Form** — Validated form with 6 fields; saves volunteer details to localStorage
- **AI FAQ Assistant** — Chat-style interface with keyword-based responses, typing indicator, suggested question chips, and persistent chat history via localStorage
- **Request History Page** — View all submitted patient requests in a searchable, filterable table with colored priority badges and a Download CSV button
- **Volunteer Dashboard** — View all registered volunteers with stats by area of interest and availability
- **Contact Page** — Contact form with validation, organization details, and a Google Maps placeholder
- **Dark Mode** — Toggle between light and dark themes; preference saved to localStorage
- **Fully Responsive** — Works on mobile, tablet, and desktop

---

## AI Assistant Concept

The FAQ Assistant is a rule-based chatbot that uses keyword matching to respond to user queries — no external API or subscription needed.

**How it works:**

The user types a question (or clicks a suggested chip). The bot scans the message for known keywords and returns a pre-written healthcare answer. If no match is found, a helpful fallback message is shown.

**Keyword Groups:**

| Keywords | Response |
|---|---|
| request, apply, medical support | How to submit a patient support request |
| volunteer, join, help us | How to register as a volunteer |
| document, required, needed | What documents are needed |
| contact, phone, email, reach | NGO contact information |
| cost, free, charge, fee | Services are completely free |
| location, city, where, area | Cities where the NGO operates |

Chat history is saved to localStorage so conversations are preserved across page refreshes. Users can clear the history at any time using the Clear Chat button.

---

## NGO Use Case

This app is purpose-built for NGOs working in healthcare access and community outreach:

- Patients from underserved areas can submit medical support requests from any device without visiting an office
- Volunteers can register their skills and availability online
- NGO staff can view all incoming patient requests, filter by priority level, and export data as CSV for record-keeping
- The AI FAQ bot handles the most common queries around the clock without needing staff availability
- Priority detection flags urgent cases (emergencies, accidents, strokes) automatically so staff can act faster

---

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| TypeScript | Type safety across all components |
| Vite | Build tool and development server |
| Tailwind CSS | Styling and responsive layout |
| Wouter | Client-side routing |
| React Hook Form | Form state management |
| Zod | Schema-based form validation |
| Framer Motion | Page animations and micro-interactions |
| Lucide React | Icon library |
| next-themes | Dark mode support |
| localStorage | Client-side data storage (no backend needed) |

---

## Installation Steps

**Prerequisites:** Node.js 18+ and npm installed on your machine.

```bash
# Step 1 — Extract the downloaded archive
tar -xzf jarurat-care-source.tar.gz

# Step 2 — Move into the project folder
cd jarurat-care

# Step 3 — Install all dependencies
npm install

# Step 4 — Start the development server
npm run dev
```

Open your browser and go to: `http://localhost:5173`

---

## Deployment Instructions

### Deploy to Vercel (Recommended — Free)

1. Push the project folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click **Add New Project** and import your GitHub repository
4. Vercel will auto-detect Vite — no extra configuration needed
5. Click **Deploy**

Your app will be live at a `.vercel.app` URL within minutes.

### Deploy to Netlify (Free)

```bash
# Build the production files
npm run build
```

1. Go to [netlify.com](https://netlify.com) and sign in
2. Drag and drop the `dist/` folder onto the Netlify dashboard
3. Your app is live instantly

Add a `_redirects` file inside the `public/` folder to support page routing:
```
/* /index.html 200
```

### Deploy to GitHub Pages

```bash
npm run build
```

Upload the contents of `dist/` to the `gh-pages` branch of your GitHub repository and enable GitHub Pages in the repository settings.

---

*Made with care for communities that deserve better healthcare access.*
