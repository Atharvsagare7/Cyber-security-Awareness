# CyberSafe India – Cyber Security & Fraud Awareness Portal

An educational, responsive web application built with **HTML, CSS, and JavaScript** for an individual college community project focused on cybersecurity awareness and digital fraud prevention in India.

> **Disclaimer:** This portal is an educational awareness tool only. It does **not** connect to banks, telecom operators, or government databases; it does **not** collect OTPs, passwords, or banking details; it does **not** submit real cybercrime complaints; and its certificate is **not** officially accredited. For real cybercrime emergencies in India, call **1930** or visit [https://cybercrime.gov.in/](https://cybercrime.gov.in/).

## Project Structure

```text
cybersafe-india/
├── index.html          # Main semantic HTML5 structure (all sections)
├── css/
│   ├── styles.css      # Core navy/blue/purple theme, layout, cards & responsive grid
│   └── features.css    # Cyber Guardian, LinkShield, Certificate & print styles
├── js/
│   ├── data.js         # Threats, safety tips, fraud guides, learning modules & quiz bank
│   ├── utils.js        # HTML escaping, safe localStorage, toast & helper functions
│   ├── quiz.js         # Interactive multiple-choice quiz with explanations & progress sync
│   ├── guardian.js     # Cyber Guardian – rule-based security assistant
│   ├── linkshield.js   # LinkShield – local heuristic URL awareness analyzer
│   ├── certificate.js  # Certificate dashboard, canvas renderer, PDF export & print view
│   └── main.js         # Navigation, filters, tabs, scroll animations & initialization
└── README.md
```

## Features

1. **Home** – Hero section ("Stay Safe. Stay Smart. Stay Cyber Secure.") with quick navigation and overview cards.
2. **Cyber Threats** – Searchable and filterable catalog covering phishing, UPI scams, OTP fraud, fake websites, identity theft, social engineering, QR code scams, and SIM swap / vishing.
3. **Safety Tips** – Practical online safety guidance organized across passwords, UPI & banking, browsing, and social media.
4. **Fraud Awareness** – Scenario-based red flags and checklists for UPI & banking safety, spotting fake websites, and OTP/call fraud.
5. **Cyber Guardian** – Chat-style rule-based security assistant with suggested questions, educational guidance, privacy guardrails (warns if sensitive-looking input is entered), and official reporting reminders.
6. **LinkShield** – Local heuristic URL analyzer that inspects URLs strictly on-device without visiting or downloading them, checks 7+ educational risk indicators, validates input gracefully, and never claims a URL is guaranteed safe.
7. **Cyber Safety Quiz** – Interactive 10-question multiple-choice quiz with instant explanations, score tracking, and retry support.
8. **Cyber Awareness Certificate Generator** – Tracks 5 learning modules plus quiz score in `localStorage`, validates participant name, enforces completion requirements, renders a navy/gold/white shield certificate, and supports both **Download as PDF** (offline, pure JS canvas-to-PDF) and **Print Certificate**.
9. **Report Cyber Crime** – Official Indian cybercrime reporting information (`1930` helpline and `https://cybercrime.gov.in/`), immediate action checklist, and evidence preservation guide.
10. **About Us** – Purpose, scope, and ethical principles of this college community project.

## Running in VS Code

1. Open the `cybersafe-india` folder in **VS Code**.
2. Install the **Live Server** extension (optional, recommended) and click **Go Live**, or open `index.html` directly in any modern browser.
3. No build step, backend server, or internet connection is required for any feature (including PDF certificate download).

## Privacy & Safety Design

- Zero backend servers, analytics, or external API calls with user inputs.
- Quiz scores and completed modules are stored locally in your browser's `localStorage` only.
- LinkShield never fetches, opens, or downloads submitted URLs.
- Cyber Guardian warns users never to share real OTPs, passwords, PINs, or account numbers.
