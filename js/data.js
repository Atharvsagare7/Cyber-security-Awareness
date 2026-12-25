/* ==========================================================
   CyberSafe India – Educational Content & Datasets
   Note: Zero fake statistics, zero fake testimonials.
   ========================================================== */

window.CYBERSAFE_DATA = {
  threats: [
    {
      id: "phishing",
      icon: "🎣",
      title: "Phishing Attacks",
      category: "web",
      categoryLabel: "Fake Sites & Links",
      severity: "high",
      summary: "Deceptive emails, SMS (smishing), or WhatsApp messages pretending to be banks, couriers, or government portals to steal logins or money.",
      signs: [
        "Urgent warnings like \"Account suspended today\" or \"KYC expiring\"",
        "Links with misspelled domains or unexpected endings (.xyz, .top)",
        "Generic greetings such as \"Dear Customer\" instead of your name"
      ],
      defense: "Do not click links in unexpected messages. Open the official app or type the verified website address yourself."
    },
    {
      id: "upi-scams",
      icon: "💸",
      title: "UPI Fraud & Collect Scams",
      category: "financial",
      categoryLabel: "UPI & Banking",
      severity: "high",
      summary: "Scammers send fake payment requests, QR codes, or spoofed payment screenshots claiming you need to enter your UPI PIN to receive money or a refund.",
      signs: [
        "Strangers asking you to scan a QR code to receive money",
        "Collect requests disguised as cashback, OLX buyer payments, or refunds",
        "Caller pressuring you to enter your UPI PIN quickly"
      ],
      defense: "Remember: Entering your UPI PIN is ONLY for sending money—never for receiving money."
    },
    {
      id: "otp-fraud",
      icon: "🔢",
      title: "OTP & Vishing Fraud",
      category: "financial",
      categoryLabel: "UPI & Banking",
      severity: "high",
      summary: "Fraudsters impersonate bank staff, telecom executives, or police on phone calls to trick you into reading out a One-Time Password (OTP).",
      signs: [
        "Caller claims your SIM, card, or bank account will be blocked immediately",
        "Requests an OTP to \"cancel a transaction\", \"verify KYC\", or \"upgrade card\"",
        "Refuses to let you hang up and call back on the official number"
      ],
      defense: "Never share an OTP, CVV, or PIN with anyone—even if they claim to be from your bank or the government."
    },
    {
      id: "fake-websites",
      icon: "🕸️",
      title: "Fake & Lookalike Websites",
      category: "web",
      categoryLabel: "Fake Sites & Links",
      severity: "high",
      summary: "Cloned shopping stores, customer-care pages, job portals, and banking login screens designed to capture payments or credentials.",
      signs: [
        "Unrealistic discounts (e.g., flagship phones at 80% off)",
        "Lookalike spelling (e.g., extra hyphens, numbers replacing letters)",
        "Missing verifiable company address, return policy, or official support"
      ],
      defense: "Check the exact domain name in the address bar and inspect suspicious links locally using LinkShield."
    },
    {
      id: "identity-theft",
      icon: "🪪",
      title: "Identity Theft",
      category: "identity",
      categoryLabel: "Identity & Accounts",
      severity: "high",
      summary: "Unauthorized use of personal documents or credentials (such as PAN, Aadhaar copies, email, or phone access) to open accounts or commit fraud.",
      signs: [
        "Unexpected loan, SIM, or credit card alerts you did not initiate",
        "Password reset emails you never requested",
        "Friends receiving strange money requests from your name or photo"
      ],
      defense: "Share ID documents only with verified entities, watermark photocopies with purpose/date, and monitor account alerts."
    },
    {
      id: "social-engineering",
      icon: "🎭",
      title: "Social Engineering",
      category: "manipulation",
      categoryLabel: "Social Engineering",
      severity: "medium",
      summary: "Psychological manipulation—using fear, urgency, greed, or authority—to make people bypass normal safety checks and reveal secrets or transfer funds.",
      signs: [
        "Claims of arrest, parcel seized, lottery win, or guaranteed investment returns",
        "Requests for secrecy (\"Do not tell your family or bank\")",
        "Impersonation of your boss, friend, or official department"
      ],
      defense: "Pause before acting. Verify independently using a separate, trusted phone number or official channel."
    },
    {
      id: "qr-scams",
      icon: "📱",
      title: "Malicious QR Code Scams",
      category: "financial",
      categoryLabel: "UPI & Banking",
      severity: "medium",
      summary: "Fraudsters share tampered or misleading QR codes over chat or paste fake stickers over merchant QR codes to redirect payments.",
      signs: [
        "A buyer sends a QR code saying \"Scan this to get paid\"",
        "A sticker looks pasted unevenly over a shop's printed QR standee",
        "Recipient name shown in the UPI app does not match the merchant"
      ],
      defense: "Before entering your UPI PIN, always read the recipient name and verify you are paying the intended amount."
    },
    {
      id: "remote-access",
      icon: "🖥️",
      title: "Screen-Sharing & Remote App Scams",
      category: "manipulation",
      categoryLabel: "Social Engineering",
      severity: "high",
      summary: "Fake customer-care numbers ask victims to install remote-control apps or APK files so scammers can view OTPs and control banking apps.",
      signs: [
        "Caller asks you to install an app or APK sent via WhatsApp/SMS",
        "Found customer care number on a random search snippet or social comment",
        "Asked to share your screen while opening your bank or UPI app"
      ],
      defense: "Install apps only from official app stores and never install remote-access tools for strangers claiming to offer support."
    },
    {
      id: "account-takeover",
      icon: "🔑",
      title: "Weak Passwords & Account Takeover",
      category: "identity",
      categoryLabel: "Identity & Accounts",
      severity: "medium",
      summary: "Reusing simple passwords across sites lets attackers break into email, banking, and social accounts using leaked password lists.",
      signs: [
        "Using your name, phone number, birthday, or \"123456\" as a password",
        "Same password shared across email, shopping, and banking accounts",
        "No two-factor authentication (2FA) turned on"
      ],
      defense: "Use long, unique passphrases for every important account and enable app-based or hardware 2FA wherever available."
    }
  ],

  safetyTips: [
    {
      icon: "🏦",
      title: "UPI & Banking Safety",
      tips: [
        "Never enter your UPI PIN to receive money, cashback, or a refund.",
        "Double-check the recipient's verified name inside your UPI app before paying.",
        "Set sensible daily transaction limits in your banking and UPI apps.",
        "Get bank customer-care numbers only from the official app or the back of your card."
      ]
    },
    {
      icon: "🔐",
      title: "Passwords & Account Security",
      tips: [
        "Use a unique passphrase of 12+ characters for each important account.",
        "Enable two-factor authentication (2FA), preferring an authenticator app over SMS when available.",
        "Lock your phone with a strong PIN/biometric and enable SIM lock.",
        "Never share login credentials or OTPs—even with friends or \"support\" callers."
      ]
    },
    {
      icon: "🌐",
      title: "Safe Browsing & Downloads",
      tips: [
        "Type official banking and government URLs directly or use trusted bookmarks.",
        "Avoid downloading APK files or browser extensions from chat links.",
        "Check suspicious URLs locally using LinkShield before deciding what to do.",
        "Keep your phone OS, browser, and apps updated with the latest security patches."
      ]
    },
    {
      icon: "💬",
      title: "Messaging & Social Privacy",
      tips: [
        "Pause when a message creates panic, urgency, or offers easy money.",
        "Review privacy settings so strangers cannot see your phone number, photo, or profile details.",
        "Independently call friends on a known number if they message asking for urgent cash.",
        "Avoid sharing boarding passes, ID cards, or bank SMS screenshots publicly."
      ]
    }
  ],

  fraudScenarios: [
    {
      category: "upi",
      tag: "UPI & Banking Safety",
      title: "Fake Second-Hand Marketplace Buyer",
      scenario: "You list a phone or bicycle online. A buyer quickly agrees without bargaining and sends a QR code saying, \"Scan and enter your UPI PIN to receive the advance.\"",
      redFlags: "Rushing payment without inspecting the item; asking you to scan a QR code or approve a collect request to RECEIVE funds.",
      action: "Decline immediately. To receive money via UPI, you only need to share your UPI ID or show your own QR code—never enter your PIN."
    },
    {
      category: "upi",
      tag: "UPI & Banking Safety",
      title: "Fake Refund or Cashback Link",
      scenario: "An SMS announces a cashback or failed-order refund and links to a form asking you to select your UPI app and approve a payment prompt.",
      redFlags: "Unexpected reward message, shortened or unofficial link, and a payment prompt asking to debit your account.",
      action: "Verify refunds strictly inside the official shopping or payment app where the order was placed."
    },
    {
      category: "websites",
      tag: "Identify Fake Websites",
      title: "Cloned Bank KYC Update Page",
      scenario: "A text warns your bank account will be frozen tonight unless you update KYC at a link such as bank-kyc-verify.xyz.",
      redFlags: "Fear of account blockage, non-official domain ending, asks for net banking password, card details, and OTP on one page.",
      action: "Ignore the link. Check your KYC status inside the official bank app or visit your branch directly."
    },
    {
      category: "websites",
      tag: "Identify Fake Websites",
      title: "Search-Result Customer Care Trap",
      scenario: "You search online for courier or bank support and find a phone number posted in a blog, ad, or fake website snippet.",
      redFlags: "Support agent immediately asks you to transfer ₹1–₹10 or install a screen-sharing app to \"verify\" your account.",
      action: "Close the page. Always find customer-care numbers inside the official app, bank statement, or printed card."
    },
    {
      category: "calls",
      tag: "OTP & Call Scams",
      title: "Fake Law Enforcement / \"Digital Arrest\" Call",
      scenario: "A caller impersonating police, customs, or a courier claims an illegal parcel is linked to your ID and demands you stay on video call and transfer money to a \"safe account\".",
      redFlags: "Extreme fear tactics, forbidding you from contacting family, demanding money transfers over a call.",
      action: "Indian law enforcement agencies do not conduct \"digital arrests\" or ask for money transfers via video call. Hang up and call 1930."
    },
    {
      category: "calls",
      tag: "OTP & Call Scams",
      title: "Wrong-Transfer OTP Trick",
      scenario: "Someone calls saying they accidentally sent money or a reward code to your number and begs you to read back the 6-digit OTP that just arrived.",
      redFlags: "Unsolicited OTP arriving during a live phone call; emotional pressure to read it quickly.",
      action: "Never read out an OTP. The code could be resetting your WhatsApp, email, or authorizing a bank transaction."
    }
  ],

  learningModules: [
    {
      id: "mod-phishing",
      tag: "Module 1",
      title: "Phishing & Social Engineering Basics",
      duration: "2 min read",
      summary: "Recognize how urgency, fear, and fake messages trick users into clicking malicious links.",
      points: [
        "Phishing arrives through email, SMS, WhatsApp, or fake ads impersonating trusted brands.",
        "Red flags include urgent deadlines (\"blocked in 2 hours\"), misspelled sender addresses, and requests for secrets.",
        "Never trust caller ID or sender names alone—both can be spoofed.",
        "Pause, verify independently through an official app or bookmark, and report suspicious messages."
      ],
      takeaway: "Slowing down for 30 seconds defeats most urgency-based phishing traps."
    },
    {
      id: "mod-upi",
      tag: "Module 2",
      title: "UPI, QR Code & Banking Safety",
      duration: "2 min read",
      summary: "Master the golden rules of digital payments and avoid collect-request and QR traps.",
      points: [
        "Entering your UPI PIN ONLY sends money out of your bank account—never receives it.",
        "Ignore unexpected UPI collect requests and QR codes sent by strangers claiming to pay you.",
        "Always confirm the recipient's name and exact amount before approving any transaction.",
        "Keep transaction limits appropriate and review bank SMS alerts promptly."
      ],
      takeaway: "You never need to scan a QR code or type a PIN to receive money."
    },
    {
      id: "mod-websites",
      tag: "Module 3",
      title: "Identifying Fake Websites & Links",
      duration: "2 min read",
      summary: "Spot lookalike domains, deceptive subdomains, URL shorteners, and unsafe HTTP pages.",
      points: [
        "Read domains from right to left—the real website name sits right before the top-level ending (.in, .com, .gov.in).",
        "In a URL like sbi-login.fake-site.xyz, the actual host is fake-site.xyz, not SBI.",
        "HTTPS encrypts traffic but does NOT prove a site is trustworthy; attackers use HTTPS too.",
        "Be cautious of shortened URLs, raw IP addresses, punycode (xn--), and @ symbols inside links."
      ],
      takeaway: "Always inspect the real domain name before signing in or paying online."
    },
    {
      id: "mod-otp",
      tag: "Module 4",
      title: "OTP, SIM & Remote-App Protection",
      duration: "2 min read",
      summary: "Protect one-time codes, phone numbers, and banking apps from live takeover scams.",
      points: [
        "Banks, UPI providers, and police never ask you to read out an OTP, CVV, ATM PIN, or password.",
        "Never install remote-access apps or APK files requested by an unknown support caller.",
        "Turn on a SIM PIN and two-step verification inside messaging apps like WhatsApp.",
        "If you notice unexpected loss of mobile signal or SIM-swap messages, contact your telecom provider immediately."
      ],
      takeaway: "Treat every OTP like the key to your house—never hand it to anyone."
    },
    {
      id: "mod-passwords",
      tag: "Module 5",
      title: "Password Hygiene & Official Reporting",
      duration: "2 min read",
      summary: "Build strong login defenses and learn how to act quickly using India's 1930 helpline.",
      points: [
        "Use long, unique passphrases (12+ characters) so one leaked password cannot unlock all accounts.",
        "Turn on two-factor authentication (2FA) on email, banking, and social accounts.",
        "If financial fraud occurs, call India's National Cyber Crime Helpline 1930 immediately.",
        "File official complaints at https://cybercrime.gov.in/ and preserve UTR numbers, SMS alerts, and screenshots."
      ],
      takeaway: "Fast reporting to 1930 and your bank improves the chance of limiting financial loss."
    }
  ],

  quizQuestions: [
    {
      category: "UPI Safety",
      question: "A buyer on a classifieds site sends you a QR code and asks you to enter your UPI PIN to RECEIVE payment. What should you do?",
      options: [
        "Enter the UPI PIN quickly so the buyer does not cancel",
        "Refuse—entering a UPI PIN is only for sending money, never receiving",
        "Scan the code twice to verify if it is genuine",
        "Send ₹1 first to test the QR code"
      ],
      correctIndex: 1,
      explanation: "Your UPI PIN strictly authorizes money leaving your account. To receive money, you only share your UPI ID or display your own QR code."
    },
    {
      category: "OTP Fraud",
      question: "Someone calls claiming to be from your bank's fraud team and asks for a 6-digit OTP to \"stop an unauthorized transaction\". What is the safest response?",
      options: [
        "Share the OTP since they sound polite and professional",
        "Share only the last 3 digits of the OTP",
        "Hang up immediately and contact your bank via its official app or card number",
        "Stay on the call and open your net banking page"
      ],
      correctIndex: 2,
      explanation: "Genuine banks never ask for OTPs over phone calls. Hang up and independently verify through official contact channels."
    },
    {
      category: "Fake Websites",
      question: "Which part of the URL https://sbi-kyc.verify-now.example.xyz/login represents the actual domain owner?",
      options: [
        "sbi-kyc",
        "verify-now",
        "example.xyz",
        "login"
      ],
      correctIndex: 2,
      explanation: "The real domain is always the part directly before the top-level ending (example.xyz). Subdomains like 'sbi-kyc' can be created freely by an attacker."
    },
    {
      category: "Web Security",
      question: "A website shows a padlock icon (https://) in your browser bar. What does that guarantee?",
      options: [
        "The website is government-verified and 100% safe from fraud",
        "Only that the connection is encrypted—phishing sites can also use HTTPS",
        "That the website will refund you if a product is fake",
        "That your password is automatically protected from phishing forms"
      ],
      correctIndex: 1,
      explanation: "HTTPS encrypts data in transit, which is good, but attackers regularly obtain free HTTPS certificates for fake websites. Always verify the exact domain."
    },
    {
      category: "Social Engineering",
      question: "A caller claiming to be a police officer says you are under \"digital arrest\" on a video call and must transfer money to a \"safe verification account\". What should you know?",
      options: [
        "Pay half immediately and call a lawyer later",
        "Keep your camera on and share Aadhaar details",
        "Law enforcement does not conduct digital arrests or demand money transfers over video calls—hang up and report to 1930",
        "Send a small test payment to verify the account name"
      ],
      correctIndex: 2,
      explanation: "So-called 'digital arrest' calls are scams using fear and authority. Hang up immediately, inform a trusted family member, and report via 1930 or cybercrime.gov.in."
    },
    {
      category: "Remote-Access Scams",
      question: "You searched online for customer-care help and the agent insists you install a screen-sharing app so they can \"help fix your refund\". What should you do?",
      options: [
        "Install the app and minimize your banking apps",
        "Never install remote-access apps at a stranger's request; disconnect and verify via the official app",
        "Let them connect for just 2 minutes",
        "Share your screen only on Wi-Fi"
      ],
      correctIndex: 1,
      explanation: "Screen-sharing apps expose your OTPs, PIN entries, and banking screens to scammers. Use only official customer-care channels."
    },
    {
      category: "Password Hygiene",
      question: "Which password habit offers the strongest everyday protection?",
      options: [
        "Using your birthday and name across all websites",
        "Changing one number at the end of the same password every year",
        "Using a long, unique passphrase for each important account plus two-factor authentication (2FA)",
        "Saving passwords in a public social media draft"
      ],
      correctIndex: 2,
      explanation: "Unique, long passphrases prevent credential-stuffing attacks across breached sites, and 2FA adds a critical second layer of protection."
    },
    {
      category: "Phishing",
      question: "You receive an SMS: \"URGENT: Electricity will be cut at 9 PM tonight. Update bill at http://bit.ly/demo-pay.\" What is the smartest action?",
      options: [
        "Click quickly before the power goes out",
        "Call the mobile number written inside the SMS",
        "Do not click; verify your bill directly on the official electricity board app or website",
        "Forward it to friends to ask them to pay"
      ],
      correctIndex: 2,
      explanation: "Shortened links combined with urgent disconnection threats are a classic phishing pattern. Always check bills directly in the official portal."
    },
    {
      category: "Cybercrime Reporting",
      question: "If you lose money to an online UPI or banking scam in India, which official helpline should you call immediately?",
      options: [
        "1930 (National Cyber Crime Helpline)",
        "A helpline number found in a random WhatsApp forward",
        "Wait 15 days before telling anyone",
        "Only post about it in public comments"
      ],
      correctIndex: 0,
      explanation: "Calling 1930 immediately and filing a report at https://cybercrime.gov.in/ helps authorities coordinate rapidly with banks and payment providers."
    },
    {
      category: "Evidence Preservation",
      question: "After discovering a suspected online financial fraud, what should you do with SMS alerts, transaction IDs (UTR), and scammer chat screenshots?",
      options: [
        "Delete everything immediately to clear your phone",
        "Preserve all evidence safely to attach to your official bank and cybercrime.gov.in complaint",
        "Send screenshots publicly with your full bank account number visible",
        "Install a cleaner app to wipe chat logs"
      ],
      correctIndex: 1,
      explanation: "Transaction IDs (UTR), SMS alerts, phone numbers, URLs, and chat screenshots are essential evidence for your bank and official cybercrime complaint."
    }
  ]
};
