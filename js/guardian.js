/* ==========================================================
   CyberSafe India – Cyber Guardian (Smart Security Assistant)
   100% local rule-based educational assistant.
   Does NOT connect to AI APIs, banks, or government systems.
   Never collects passwords, OTPs, PINs, or personal data.
   ========================================================== */

window.CyberGuardian = (function () {
  "use strict";

  const SUGGESTED_QUESTIONS = [
    "How can I recognize a phishing message or email?",
    "Is it safe to enter my UPI PIN to receive money?",
    "What should I do if someone asks for my OTP?",
    "How do I spot a fake or lookalike website?",
    "What is social engineering and digital arrest?",
    "How do I create a strong password?",
    "What are QR code scams?",
    "How do I report online fraud in India (1930)?"
  ];

  const KNOWLEDGE_BASE = [
    {
      id: "phishing",
      keywords: ["phish", "phishing", "smishing", "fake sms", "fake email", "suspicious link", "kyc link", "scam message", "whatsapp link"],
      title: "Recognizing Phishing Messages & Links",
      intro: "Phishing attacks imitate banks, couriers, electricity boards, or government agencies to trick you into clicking a harmful link or handing over credentials.",
      points: [
        "Watch for urgent threats such as \"Account blocked today\" or \"KYC expires in 2 hours\".",
        "Check the sender address carefully—misspellings or free email domains are common warning signs.",
        "Hover or inspect links closely without clicking them, or paste the URL into LinkShield on this site for a local educational check.",
        "Be suspicious of unexpected attachments or APK download links sent over WhatsApp or SMS."
      ],
      recommendation: "Never tap links in unexpected messages. Open the official app directly or type the verified website address yourself."
    },
    {
      id: "upi",
      keywords: ["upi", "gpay", "phonepe", "paytm", "bhim", "collect request", "receive money", "cashback", "refund", "upi pin", "olx"],
      title: "UPI & Digital Payment Fraud Prevention",
      intro: "UPI scams often trick users into authorizing outgoing payments disguised as refunds, cashbacks, or buyer advances.",
      points: [
        "Golden rule: Entering your UPI PIN is ONLY for sending money—never for receiving money.",
        "Be wary of strangers sending collect requests or payment links for second-hand marketplace sales.",
        "Always check the recipient's verified name and exact amount before pressing Pay.",
        "Set sensible daily UPI transaction limits inside your payment app."
      ],
      recommendation: "To receive money, only share your UPI ID or display your own QR code. Never approve unexpected collect requests."
    },
    {
      id: "otp",
      keywords: ["otp", "one time password", "vishing", "cvv", "atm pin", "bank call", "kyc call", "sim swap", "wrong transfer"],
      title: "Protecting Yourself from OTP Scams",
      intro: "Scammers impersonate bank employees, telecom support, or courier staff to pressure you into reading out a One-Time Password (OTP) during a phone call.",
      points: [
        "No genuine bank, UPI provider, or government official will ever ask for your OTP, CVV, ATM PIN, or password.",
        "Be cautious of calls saying they \"accidentally sent a code\" and asking you to read it back.",
        "An unexpected OTP can authorize a bank transfer, password reset, or messaging app takeover.",
        "Never stay on the line with someone who threatens to block your account right away."
      ],
      recommendation: "Hang up immediately and contact your bank only through the official app or the customer-care number printed on the back of your card."
    },
    {
      id: "fake-website",
      keywords: ["fake website", "lookalike", "cloned", "https", "padlock", "domain", "url", "shopping scam", "fake store", "linkshield"],
      title: "How to Spot Fake or Lookalike Websites",
      intro: "Fraudsters clone banking, shopping, job, and customer-care portals using domains that resemble trusted names.",
      points: [
        "Read the domain from right to left—in sbi-kyc.fake-site.xyz, the real host is fake-site.xyz.",
        "Remember that HTTPS (the padlock icon) only encrypts traffic; phishing sites can also use HTTPS.",
        "Watch for excessive hyphens, unusual endings (.xyz, .top, .click), or unbelievable 80–90% discounts.",
        "Avoid customer-care phone numbers copied from random search ads or comment sections."
      ],
      recommendation: "Use LinkShield above to inspect common URL warning signs locally, and bookmark your official banking and government portals."
    },
    {
      id: "social-engineering",
      keywords: ["social engineering", "digital arrest", "police", "customs", "parcel", "lottery", "investment", "telegram", "part time job", "task scam", "remote", "anydesk", "screen share", "apk"],
      title: "Social Engineering & Pressure Tactics",
      intro: "Social engineering manipulates emotions—fear, urgency, greed, or respect for authority—so you bypass your normal caution.",
      points: [
        "Indian law enforcement agencies do NOT conduct \"digital arrests\" or demand money transfers over video calls.",
        "Guaranteed-return investment groups and paid \"like/review task\" scams routinely escalate into large financial losses.",
        "Never install screen-sharing apps or APK files sent by an unknown support caller.",
        "Any demand to \"keep this secret from your family\" is a major warning sign."
      ],
      recommendation: "Pause, end the call or chat, talk to a trusted family member, and verify independently through official channels."
    },
    {
      id: "password",
      keywords: ["password", "passphrase", "2fa", "two factor", "mfa", "account takeover", "hacked", "login", "strong password", "credential"],
      title: "Strong Password & Account Security",
      intro: "Weak or reused passwords make it easy for attackers to access multiple accounts after a single data leak.",
      points: [
        "Use long passphrases (12+ characters) mixing unrelated words, numbers, and symbols.",
        "Use a different password for every important account—especially email and banking.",
        "Enable two-factor authentication (2FA) using an authenticator app whenever supported.",
        "Never save sensitive passwords in unencrypted notes or share them in chat messages."
      ],
      recommendation: "Consider a reputable password manager and turn on login alerts for your email and financial accounts."
    },
    {
      id: "qr",
      keywords: ["qr", "qr code", "scan", "standee", "sticker"],
      title: "QR Code Scam Awareness",
      intro: "QR codes simply encode text—often a payment link or website URL—that your phone cannot vouch for visually.",
      points: [
        "Scanning a QR code to \"receive money\" is always a scam tactic.",
        "Check physical shop QR standees for uneven stickers pasted over the original code.",
        "Confirm the recipient's name inside your UPI app before entering your PIN."
      ],
      recommendation: "If a URL opens from a QR code, inspect the exact domain name carefully before interacting or signing in."
    },
    {
      id: "report",
      keywords: ["report", "1930", "cybercrime", "complaint", "lost money", "fraud happened", "scammed", "stolen", "police", "helpline", "portal"],
      title: "Official Cybercrime Reporting in India",
      intro: "If you or someone you know has experienced online financial fraud or cybercrime, act quickly using official channels.",
      points: [
        "Call India's National Cyber Crime Helpline 1930 immediately for financial fraud.",
        "File an official complaint online at https://cybercrime.gov.in/.",
        "Contact your bank immediately to block affected cards, UPI IDs, or net banking.",
        "Preserve evidence: UTR/transaction IDs, SMS alerts, screenshots, phone numbers, and URLs."
      ],
      recommendation: "Remember: Cyber Guardian is educational only and cannot submit complaints or freeze bank accounts on your behalf."
    },
    {
      id: "greeting",
      keywords: ["hello", "hi", "hey", "namaste", "good morning", "good evening", "help", "what can you do"],
      title: "Welcome to Cyber Guardian!",
      intro: "I am a local, rule-based educational assistant built for CyberSafe India. I can guide you on everyday online safety topics.",
      points: [
        "Ask about phishing, UPI fraud, OTP scams, fake websites, social engineering, QR codes, passwords, or reporting via 1930.",
        "You can also click any Suggested Question on the left to get started quickly."
      ],
      recommendation: "For your privacy, please never enter real passwords, OTPs, bank account numbers, or personal details."
    }
  ];

  // Lightweight client-side check to warn users NOT to paste sensitive-looking values
  function detectsSensitiveInput(text) {
    const lower = text.toLowerCase();
    const mentionsSecret = /(my\s+(otp|pin|password|cvv|passcode|mpin|card|aadhaar|pan))|((otp|pin|password|cvv)\s*[:=is-])/i.test(text);
    const hasCardLike = /\b(?:\d[ -]*?){13,19}\b/.test(text);
    const hasOtpWithWord = /\b(otp|pin|cvv)\b/i.test(lower) && /\b\d{4,6}\b/.test(text);
    const hasAadhaarLike = /\baadhaar\b/i.test(lower) && /\b\d{4}\s?\d{4}\s?\d{4}\b/.test(text);
    return mentionsSecret || hasCardLike || hasOtpWithWord || hasAadhaarLike;
  }

  function findBestResponse(rawText) {
    const query = rawText.toLowerCase().trim();
    let bestEntry = null;
    let bestScore = 0;

    for (const entry of KNOWLEDGE_BASE) {
      let score = 0;
      for (const kw of entry.keywords) {
        if (query.includes(kw)) {
          score += kw.includes(" ") ? 3 : 2;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestEntry = entry;
      }
    }

    if (bestEntry && bestScore > 0) {
      return bestEntry;
    }

    return {
      title: "Here Is How I Can Help",
      intro: "I didn't find an exact topic match for that question because I operate using a local, predefined educational rule set (no live AI or external lookup).",
      points: [
        "Try asking about: phishing, UPI scams, OTP fraud, fake websites, social engineering, QR codes, or password security.",
        "To inspect a suspicious website link locally, try the LinkShield URL Analyzer section.",
        "For real cybercrime emergencies in India, call 1930 or visit https://cybercrime.gov.in/."
      ],
      recommendation: "Click any suggested question beside this chat to explore key cybersecurity topics."
    };
  }

  let messagesEl = null;
  let formEl = null;
  let inputEl = null;
  let privacyAlertEl = null;

  function scrollToBottom() {
    if (messagesEl) {
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }
  }

  function appendUserMessage(text) {
    const esc = window.CyberUtils.escapeHtml;
    const msg = document.createElement("div");
    msg.className = "chat-msg user";
    msg.innerHTML = `
      <div class="msg-bubble">${esc(text)}</div>
      <div class="msg-meta">You · ${window.CyberUtils.formatTimeNow()}</div>
    `;
    messagesEl.appendChild(msg);
    scrollToBottom();
  }

  function appendBotMessage(entry, warningNote) {
    const esc = window.CyberUtils.escapeHtml;
    const msg = document.createElement("div");
    msg.className = "chat-msg bot";

    const listHtml = Array.isArray(entry.points) && entry.points.length
      ? `<ul>${entry.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>`
      : "";

    const warnHtml = warningNote
      ? `<div class="msg-warn"><strong>Privacy Warning:</strong> ${esc(warningNote)}</div>`
      : "";

    const recHtml = entry.recommendation
      ? `<div class="msg-rec"><strong>Safety Recommendation:</strong> ${esc(entry.recommendation)}</div>`
      : "";

    msg.innerHTML = `
      <div class="msg-bubble">
        <h4>${esc(entry.title)}</h4>
        <p>${esc(entry.intro)}</p>
        ${listHtml}
        ${recHtml}
        ${warnHtml}
      </div>
      <div class="msg-meta">Cyber Guardian (Educational) · ${window.CyberUtils.formatTimeNow()}</div>
    `;
    messagesEl.appendChild(msg);
    scrollToBottom();
  }

  function showTypingIndicator() {
    const node = document.createElement("div");
    node.className = "chat-msg bot typing-msg";
    node.innerHTML = `
      <div class="msg-bubble" aria-label="Cyber Guardian is preparing a response">
        <span class="typing-dots"><span></span><span></span><span></span></span>
      </div>
    `;
    messagesEl.appendChild(node);
    scrollToBottom();
    return node;
  }

  function handleQuestion(rawQuestion) {
    const question = rawQuestion.trim();
    if (!question) {
      privacyAlertEl.hidden = false;
      privacyAlertEl.textContent = "Please type a cybersecurity question or click a suggested question.";
      inputEl.focus();
      return;
    }

    if (detectsSensitiveInput(question)) {
      privacyAlertEl.hidden = false;
      privacyAlertEl.textContent =
        "Safety stop: Your message appears to contain sensitive details (such as an OTP, PIN, password, card, or ID number). Do not share real credentials here. Ask a general question instead.";
      appendBotMessage(
        {
          title: "Sensitive Information Blocked for Your Safety",
          intro: "Cyber Guardian never asks for or processes real OTPs, PINs, passwords, bank account numbers, card details, or ID numbers.",
          points: [
            "Your input was NOT saved or sent anywhere—it remained strictly inside this browser tab.",
            "If you accidentally shared a real OTP or password with a stranger, contact your bank immediately and change the password."
          ],
          recommendation: "For real financial fraud in India, call 1930 or report at https://cybercrime.gov.in/."
        },
        "Please clear the input box before typing your next educational question."
      );
      inputEl.value = "";
      return;
    }

    privacyAlertEl.hidden = true;
    appendUserMessage(question);
    inputEl.value = "";

    const typingNode = showTypingIndicator();
    window.setTimeout(() => {
      typingNode.remove();
      const response = findBestResponse(question);
      appendBotMessage(response);
    }, 280);
  }

  function renderWelcome() {
    messagesEl.innerHTML = "";
    appendBotMessage(
      {
        title: "Hello! I'm Cyber Guardian 🛡️",
        intro: "Ask me anything about phishing, UPI fraud, OTP scams, fake websites, social engineering, QR scams, or password safety.",
        points: [
          "Click any suggested question on the left or type your own below.",
          "Remember: I provide local educational guidance only—I am not connected to any bank or government database."
        ],
        recommendation: "Never enter real passwords, OTPs, PINs, or personal details."
      },
      "For official cybercrime reporting in India, call 1930 or visit https://cybercrime.gov.in/."
    );
  }

  function renderSuggestions() {
    const listEl = document.getElementById("guardian-suggestions");
    if (!listEl) return;
    listEl.innerHTML = "";
    SUGGESTED_QUESTIONS.forEach((q) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "suggested-btn";
      btn.textContent = q;
      btn.addEventListener("click", () => handleQuestion(q));
      listEl.appendChild(btn);
    });
  }

  function init() {
    messagesEl = document.getElementById("guardian-messages");
    formEl = document.getElementById("guardian-form");
    inputEl = document.getElementById("guardian-input");
    privacyAlertEl = document.getElementById("guardian-privacy-alert");
    const clearBtn = document.getElementById("guardian-clear-btn");

    if (!messagesEl || !formEl || !inputEl) return;

    renderSuggestions();
    renderWelcome();

    formEl.addEventListener("submit", (e) => {
      e.preventDefault();
      handleQuestion(inputEl.value);
    });

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        privacyAlertEl.hidden = true;
        inputEl.value = "";
        renderWelcome();
        window.CyberUtils.showToast("Cyber Guardian chat cleared.", "info");
      });
    }
  }

  return { init, findBestResponse, SUGGESTED_QUESTIONS };
})();
