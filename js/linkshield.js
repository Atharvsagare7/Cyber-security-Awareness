/* ==========================================================
   CyberSafe India – LinkShield (Phishing URL Awareness Analyzer)
   Performs 100% LOCAL static heuristic inspection only.
   NEVER opens, visits, fetches, or downloads submitted URLs.
   NEVER claims a URL is safe when no warning signs are found.
   ========================================================== */

window.LinkShield = (function () {
  "use strict";

  const URL_SHORTENERS = new Set([
    "bit.ly", "tinyurl.com", "t.co", "goo.gl", "ow.ly", "is.gd", "buff.ly",
    "cutt.ly", "rb.gy", "shorturl.at", "tiny.cc", "rebrand.ly", "s.id",
    "lnkd.in", "bit.do", "cli.gs", "v.gd", "x.co", "shorte.st"
  ]);

  const SUSPICIOUS_TLDS = new Set([
    "xyz", "top", "click", "link", "zip", "mov", "gq", "tk", "ml", "cf",
    "ga", "work", "support", "rest", "loan", "win", "bid", "buzz", "shop",
    "icu", "cam", "cfd", "sbs", "vip", "monster"
  ]);

  const SUSPICIOUS_KEYWORDS = [
    "login", "signin", "verify", "verification", "kyc", "update", "account",
    "suspend", "suspended", "blocked", "urgent", "refund", "cashback", "bonus",
    "reward", "lottery", "prize", "claim", "free", "gift", "otp", "pin",
    "password", "secure", "confirm", "unlock", "billing", "wallet", "upi",
    "bank", "netbanking", "ekyc", "pan-update", "electricity", "bill-pay"
  ];

  // Educational brand list commonly impersonated in Indian phishing campaigns
  const BRAND_PATTERNS = [
    { brand: "SBI", token: "sbi", official: ["sbi.co.in", "onlinesbi.sbi", "onlinesbi.com"] },
    { brand: "HDFC Bank", token: "hdfc", official: ["hdfcbank.com"] },
    { brand: "ICICI Bank", token: "icici", official: ["icicibank.com"] },
    { brand: "Axis Bank", token: "axisbank", official: ["axisbank.com"] },
    { brand: "PNB", token: "pnb", official: ["pnbindia.in"] },
    { brand: "Kotak Bank", token: "kotak", official: ["kotak.com"] },
    { brand: "Paytm", token: "paytm", official: ["paytm.com"] },
    { brand: "PhonePe", token: "phonepe", official: ["phonepe.com"] },
    { brand: "Google / GPay", token: "google", official: ["google.com", "google.co.in"] },
    { brand: "Amazon", token: "amazon", official: ["amazon.in", "amazon.com"] },
    { brand: "Flipkart", token: "flipkart", official: ["flipkart.com"] },
    { brand: "IRCTC", token: "irctc", official: ["irctc.co.in"] },
    { brand: "India Post", token: "indiapost", official: ["indiapost.gov.in"] },
    { brand: "Income Tax", token: "incometax", official: ["incometax.gov.in"] },
    { brand: "UIDAI / Aadhaar", token: "uidai", official: ["uidai.gov.in"] },
    { brand: "Cybercrime Portal", token: "cybercrime", official: ["cybercrime.gov.in"] },
    { brand: "PayPal", token: "paypal", official: ["paypal.com"] },
    { brand: "Microsoft", token: "microsoft", official: ["microsoft.com", "live.com", "outlook.com"] }
  ];

  // Homograph / digit-substitution check helper
  const DIGIT_LOOKALIKES = [
    { pattern: /paypa[1l]/i, hint: "Looks like 'paypal' with digit/letter substitution" },
    { pattern: /g[0o]{2}gle/i, hint: "Looks like 'google' with character substitution" },
    { pattern: /amaz[0o]n/i, hint: "Looks like 'amazon' with '0' replacing 'o'" },
    { pattern: /micr[0o]s[0o]ft/i, hint: "Looks like 'microsoft' with '0' replacing 'o'" },
    { pattern: /sb[1i]-|sb1\./i, hint: "Looks like 'sbi' with '1' replacing 'i'" },
    { pattern: /hdf[c0]bank/i, hint: "Possible 'hdfcbank' lookalike spelling" },
    { pattern: /f[1l]ipkart/i, hint: "Possible 'flipkart' lookalike spelling" }
  ];

  function isIpAddressHost(hostname) {
    const clean = hostname.replace(/^\[|\]$/g, "");
    // IPv4 check
    const ipv4 = /^(25[0-5]|2[0-4]\d|1?\d?\d)(\.(25[0-5]|2[0-4]\d|1?\d?\d)){3}$/;
    if (ipv4.test(clean)) return true;
    // IPv6 check
    if (clean.includes(":") && /^[0-9a-fA-F:]+$/.test(clean)) return true;
    // Decimal or hex encoded IPv4 (e.g., http://0x7f000001 or http://3232235777)
    if (/^0x[0-9a-fA-F]+$/i.test(clean) || /^\d{8,10}$/.test(clean)) return true;
    return false;
  }

  function extractRegistrableDomain(hostname) {
    const parts = hostname.toLowerCase().split(".").filter(Boolean);
    if (parts.length <= 2) return hostname.toLowerCase();
    // Handle common Indian/two-part public suffixes
    const twoPart = ["co.in", "gov.in", "nic.in", "ac.in", "edu.in", "org.in", "net.in", "co.uk", "org.uk", "com.au"];
    const lastTwo = parts.slice(-2).join(".");
    if (twoPart.includes(lastTwo) && parts.length >= 3) {
      return parts.slice(-3).join(".");
    }
    return lastTwo;
  }

  function parseInputUrl(rawInput) {
    const trimmed = rawInput.trim();
    if (!trimmed) {
      return { error: "Please enter or paste a website URL to analyze." };
    }
    if (/\s/.test(trimmed)) {
      return { error: "URLs cannot contain spaces. Please paste a single valid web address." };
    }

    // Block dangerous non-web schemes explicitly
    const schemeMatch = trimmed.match(/^([a-zA-Z][a-zA-Z0-9+.-]*):/);
    if (schemeMatch) {
      const scheme = schemeMatch[1].toLowerCase();
      if (scheme !== "http" && scheme !== "https") {
        return {
          error: `Unsupported scheme "${scheme}:". For safety, LinkShield only inspects http:// and https:// website URLs (never javascript:, data:, or file: links).`
        };
      }
    }

    const candidate = schemeMatch ? trimmed : `http://${trimmed}`;
    try {
      const urlObj = new URL(candidate);
      if (!urlObj.hostname || (!urlObj.hostname.includes(".") && !isIpAddressHost(urlObj.hostname))) {
        return { error: "That doesn't look like a complete website URL. Include a domain name (e.g., https://example.org)." };
      }
      if (urlObj.hostname.startsWith(".") || urlObj.hostname.endsWith(".") || urlObj.hostname.includes("..")) {
        return { error: "Invalid domain format detected (leading, trailing, or repeated dots)." };
      }
      return {
        url: urlObj,
        raw: trimmed,
        assumedHttp: !schemeMatch
      };
    } catch (err) {
      return { error: "Could not parse that URL. Please check for typos and enter a valid web address (e.g., https://example.org/path)." };
    }
  }

  function analyzeUrl(rawInput) {
    const parsed = parseInputUrl(rawInput);
    if (parsed.error) return { error: parsed.error };

    const { url, raw, assumedHttp } = parsed;
    const hostname = url.hostname.toLowerCase();
    const registrable = extractRegistrableDomain(hostname);
    const fullLower = url.href.toLowerCase();
    const pathAndQuery = `${url.pathname}${url.search}${url.hash}`.toLowerCase();
    const labels = hostname.split(".").filter(Boolean);
    const tld = labels[labels.length - 1] || "";

    const findings = [];
    let score = 0;

    // 1. Protocol check (HTTP vs HTTPS)
    if (url.protocol === "http:") {
      score += 22;
      findings.push({
        severity: "medium",
        title: assumedHttp ? "No HTTPS Scheme Specified" : "Unencrypted HTTP Connection",
        explanation: assumedHttp
          ? "The URL did not specify https://. Unencrypted http:// connections do not protect data typed on the page from interception."
          : "This URL uses http:// instead of https://. Avoid entering passwords, personal information, or payments on unencrypted pages."
      });
    } else {
      findings.push({
        severity: "info",
        title: "Uses HTTPS Protocol",
        explanation: "The URL begins with https://, which encrypts traffic in transit. Note: phishing sites can also use HTTPS, so always verify the domain name itself."
      });
    }

    // 2. IP address used instead of domain name
    if (isIpAddressHost(hostname)) {
      score += 38;
      findings.push({
        severity: "high",
        title: "IP Address Used Instead of a Domain Name",
        explanation: `The host (${hostname}) is a raw IP address. Legitimate banks, shops, and government portals almost never direct users to bare IP addresses.`
      });
    }

    // 3. Suspicious URL shorteners
    if (URL_SHORTENERS.has(hostname) || URL_SHORTENERS.has(registrable)) {
      score += 24;
      findings.push({
        severity: "medium",
        title: "URL Shortener Detected",
        explanation: `"${hostname}" hides the true destination website. Scammers frequently use shorteners in SMS/WhatsApp phishing to disguise malicious domains.`
      });
    }

    // 4. Unusually long URL
    if (raw.length > 100) {
      score += 24;
      findings.push({
        severity: "medium",
        title: `Unusually Long URL (${raw.length} characters)`,
        explanation: "Very long URLs can hide the true domain or pack tracking tokens, redirects, and misleading keywords to confuse mobile users."
      });
    } else if (raw.length > 75) {
      score += 10;
      findings.push({
        severity: "low",
        title: `Moderately Long URL (${raw.length} characters)`,
        explanation: "Longer addresses are harder to inspect on small phone screens. Make sure you read the host name carefully."
      });
    }

    // 5. Excessive subdomains
    const regParts = registrable.split(".").length;
    const subdomainCount = Math.max(0, labels.length - regParts);
    if (!isIpAddressHost(hostname) && subdomainCount >= 3) {
      score += 24;
      findings.push({
        severity: "high",
        title: `Excessive Subdomains (${subdomainCount} levels)`,
        explanation: `Extra subdomains push the real domain ("${registrable}") toward the right where it is easy to overlook. Attackers use this to imitate trusted brands.`
      });
    } else if (!isIpAddressHost(hostname) && subdomainCount === 2) {
      score += 10;
      findings.push({
        severity: "low",
        title: `Multiple Subdomains (${subdomainCount} levels)`,
        explanation: `Verify that the real domain "${registrable}" belongs to the organization you expect.`
      });
    }

    // 6. Unusual characters / @ symbol / embedded credentials / punycode
    if (raw.includes("@") || url.username || url.password) {
      score += 34;
      findings.push({
        severity: "high",
        title: "Misleading '@' Symbol / Embedded User Info",
        explanation: "Browsers may ignore text before '@' in authority segments (or it can confuse readers about the real host). Attackers often place a trusted brand before '@'."
      });
    }

    if (hostname.includes("xn--") || /[^\x00-\x7F]/.test(hostname)) {
      score += 32;
      findings.push({
        severity: "high",
        title: "Punycode / Non-ASCII Characters in Domain",
        explanation: "Internationalized characters or 'xn--' labels can visually mimic ordinary Latin letters (homograph attack) to impersonate a known website."
      });
    }

    const hyphenCount = (hostname.match(/-/g) || []).length;
    if (hyphenCount >= 3) {
      score += 14;
      findings.push({
        severity: "medium",
        title: `Many Hyphens in Hostname (${hyphenCount})`,
        explanation: "Phishing domains frequently chain words with multiple hyphens (e.g., secure-login-bank-verify.xyz)."
      });
    }

    if ((raw.match(/%/g) || []).length >= 3) {
      score += 12;
      findings.push({
        severity: "low",
        title: "Heavy Percent-Encoding Detected",
        explanation: "Multiple encoded characters (%xx) can obscure the real words or destination inside a URL."
      });
    }

    // Non-standard port check
    if (url.port && url.port !== "80" && url.port !== "443") {
      score += 16;
      findings.push({
        severity: "medium",
        title: `Non-Standard Port (:${url.port})`,
        explanation: "Standard public websites almost always run on default ports (80/443). Unusual ports can indicate temporary or misconfigured servers."
      });
    }

    // 7. High-risk / frequently abused TLDs (informational heuristic)
    if (!isIpAddressHost(hostname) && SUSPICIOUS_TLDS.has(tld)) {
      score += 15;
      findings.push({
        severity: "medium",
        title: `Commonly Abused Domain Ending (.${tld})`,
        explanation: `While legitimate sites can use .${tld}, low-cost endings like this are frequently used for disposable phishing pages. Verify the site carefully.`
      });
    }

    // 8. Brand impersonation / lookalike domain check
    for (const item of BRAND_PATTERNS) {
      const isOfficial = item.official.some(
        (off) => hostname === off || hostname.endsWith(`.${off}`)
      );
      if (!isOfficial && hostname.includes(item.token)) {
        score += 30;
        findings.push({
          severity: "high",
          title: `Possible Brand Lookalike (${item.brand})`,
          explanation: `The hostname contains "${item.token}" but does not match known official domains (${item.official.join(", ")}). Fraudsters often embed brand names into fake domains or subdomains.`
        });
        break;
      }
    }

    for (const pattern of DIGIT_LOOKALIKES) {
      if (pattern.pattern.test(hostname)) {
        score += 28;
        findings.push({
          severity: "high",
          title: "Lookalike Spelling Pattern Detected",
          explanation: `${pattern.hint}. Visually similar digits or letters (like 0 vs o, 1 vs l/i) are a classic phishing trick.`
        });
        break;
      }
    }

    // 9. Suspicious keywords in URL
    const matchedKeywords = SUSPICIOUS_KEYWORDS.filter(
      (kw) => hostname.includes(kw) || pathAndQuery.includes(kw)
    );
    if (matchedKeywords.length >= 3) {
      score += 24;
      findings.push({
        severity: "high",
        title: `Multiple Urgent / Sensitive Keywords (${matchedKeywords.slice(0, 6).join(", ")})`,
        explanation: "Scam links often pack several urgency, login, or reward words into the URL to appear convincing or push quick action."
      });
    } else if (matchedKeywords.length >= 1) {
      score += 10;
      findings.push({
        severity: "low",
        title: `Sensitive Action Keyword(s) Found (${matchedKeywords.slice(0, 4).join(", ")})`,
        explanation: "Words related to login, verification, refunds, or payments require extra care—confirm you are on the genuine domain before continuing."
      });
    }

    // 10. Embedded redirect parameter check
    if (/(redirect|url|next|return|goto|continue)=https?%3a|=https?:\/\//i.test(fullLower)) {
      score += 14;
      findings.push({
        severity: "medium",
        title: "Possible Redirect Parameter Detected",
        explanation: "This URL appears to contain another web address inside its query string. Open redirects can bounce you to an unexpected destination."
      });
    }

    // Clamp educational warning index (0 - 100)
    const normalizedScore = Math.min(100, score);
    let level = "low";
    let levelTitle = "Low Warning Signs Detected";
    let levelSummary = "Few heuristic warning signs were found in this URL format. IMPORTANT: This does NOT mean the website is safe—always verify the domain and source independently.";

    if (normalizedScore >= 50) {
      level = "high";
      levelTitle = "High Warning Signs Detected";
      levelSummary = "Multiple strong phishing indicators were detected. Do not open this link, log in, or enter any personal or financial information.";
    } else if (normalizedScore >= 22) {
      level = "medium";
      levelTitle = "Medium Warning Signs Detected";
      levelSummary = "Several cautionary signals were spotted. Verify the organization through an official app or bookmark before visiting this address.";
    }

    // Sort findings: high -> medium -> low -> info
    const order = { high: 0, medium: 1, low: 2, info: 3 };
    findings.sort((a, b) => (order[a.severity] ?? 9) - (order[b.severity] ?? 9));

    return {
      urlHref: url.href,
      protocol: url.protocol,
      hostname,
      registrable,
      path: url.pathname || "/",
      length: raw.length,
      score: normalizedScore,
      level,
      levelTitle,
      levelSummary,
      findings
    };
  }

  function renderResult(result, container) {
    const esc = window.CyberUtils.escapeHtml;
    const sevLabels = {
      high: "High",
      medium: "Medium",
      low: "Low",
      info: "Note"
    };

    const findingsHtml = result.findings
      .map(
        (f) => `
      <div class="ls-finding sev-${esc(f.severity)}">
        <span class="ls-finding-sev">${esc(sevLabels[f.severity] || f.severity)}</span>
        <div>
          <strong>${esc(f.title)}</strong>
          <p>${esc(f.explanation)}</p>
        </div>
      </div>
    `
      )
      .join("");

    container.hidden = false;
    container.innerHTML = `
      <div class="ls-summary-banner ls-level-${esc(result.level)}">
        <div class="ls-score-ring" aria-label="Heuristic warning score ${result.score} out of 100">
          <span class="ls-score-num">${result.score}</span>
          <span class="ls-score-label">Risk Index</span>
        </div>
        <div class="ls-summary-text">
          <h3>${esc(result.levelTitle)}</h3>
          <p>${esc(result.levelSummary)}</p>
        </div>
        <div>
          <span class="severity-badge ${result.level === "high" ? "severity-high" : result.level === "medium" ? "severity-medium" : ""}" style="${result.level === "low" ? "background: var(--success-bg); color: #a7f3d0; border: 1px solid rgba(52,211,153,0.34);" : ""}">
            ${esc(result.level.toUpperCase())} SIGNALS
          </span>
        </div>
      </div>

      <div class="ls-parsed-grid" aria-label="Parsed URL components">
        <div class="ls-parsed-item">
          <span>Protocol</span>
          <code>${esc(result.protocol.replace(":", "").toUpperCase())}</code>
        </div>
        <div class="ls-parsed-item">
          <span>Real Registrable Domain</span>
          <code>${esc(result.registrable)}</code>
        </div>
        <div class="ls-parsed-item">
          <span>Full Hostname</span>
          <code>${esc(result.hostname)}</code>
        </div>
        <div class="ls-parsed-item">
          <span>URL Length</span>
          <code>${result.length} chars</code>
        </div>
      </div>

      <div>
        <h4 style="margin: 0 0 12px;">Detected Indicators &amp; Explanations</h4>
        <div class="ls-findings-grid">${findingsHtml}</div>
      </div>

      <div class="ls-recs">
        <h4>Safety Recommendations</h4>
        <ul class="checklist">
          <li>Never click or type credentials into a link received from an unexpected SMS, email, or WhatsApp forward.</li>
          <li>Always open banking, UPI, and government portals using official apps or manually typed bookmarks.</li>
          <li>If you already entered sensitive data on a suspicious site, change passwords immediately and contact your bank + call <strong>1930</strong>.</li>
        </ul>
      </div>

      <p class="ls-disclaimer-inline">
        <strong>Educational Heuristic Notice:</strong> LinkShield analyzed the text of this URL locally without visiting it. It is not a guaranteed phishing or malware detector and never certifies a link as safe.
      </p>
    `;
  }

  function init() {
    const form = document.getElementById("linkshield-form");
    const input = document.getElementById("linkshield-input");
    const errorEl = document.getElementById("linkshield-error");
    const clearBtn = document.getElementById("linkshield-clear-btn");
    const resultsEl = document.getElementById("linkshield-results");

    if (!form || !input || !resultsEl) return;

    function runAnalysis() {
      const result = analyzeUrl(input.value);
      if (result.error) {
        errorEl.hidden = false;
        errorEl.textContent = result.error;
        resultsEl.hidden = true;
        resultsEl.innerHTML = "";
        input.focus();
        return;
      }
      errorEl.hidden = true;
      errorEl.textContent = "";
      renderResult(result, resultsEl);
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      runAnalysis();
    });

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        input.value = "";
        errorEl.hidden = true;
        errorEl.textContent = "";
        resultsEl.hidden = true;
        resultsEl.innerHTML = "";
        input.focus();
      });
    }

    document.querySelectorAll("[data-sample-url]").forEach((btn) => {
      btn.addEventListener("click", () => {
        input.value = btn.dataset.sampleUrl || "";
        runAnalysis();
      });
    });
  }

  return { init, analyzeUrl };
})();
