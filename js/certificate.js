/* ==========================================================
   CyberSafe India – Cyber Awareness Certificate Generator
   - Tracks learning modules & quiz pass score via localStorage
   - Strict participant name & eligibility validation
   - Offline Canvas-to-PDF generator (no external CDN required!)
   - Clean Print Certificate support
   ========================================================== */

window.CyberCertificate = (function () {
  "use strict";

  let activeModuleId = null;

  function getModules() {
    return (window.CYBERSAFE_DATA && window.CYBERSAFE_DATA.learningModules) || [];
  }

  function getPassThreshold() {
    return window.CyberQuiz ? window.CyberQuiz.PASS_THRESHOLD : 60;
  }

  function isEligible(progress) {
    const modules = getModules();
    const allModulesDone = modules.every((m) => progress.completedModules.includes(m.id));
    const quizPassed = progress.quiz.attempted && progress.quiz.percentage >= getPassThreshold();
    return {
      allModulesDone,
      quizPassed,
      completedCount: modules.filter((m) => progress.completedModules.includes(m.id)).length,
      totalModules: modules.length,
      eligible: allModulesDone && quizPassed
    };
  }

  function validateName(rawName) {
    const name = rawName.trim().replace(/\s+/g, " ");
    if (!name) return { error: "Please enter your full name to generate the certificate." };
    if (name.length < 3) return { error: "Name must be at least 3 characters long." };
    if (name.length > 60) return { error: "Name must be 60 characters or fewer." };
    if (!/^[a-zA-Z\s.'-]+$/.test(name)) {
      return { error: "Please use letters, spaces, apostrophes, periods, or hyphens only." };
    }
    return { name };
  }

  function renderDashboard() {
    const progress = window.CyberUtils.loadProgress();
    const modules = getModules();
    const status = isEligible(progress);
    const esc = window.CyberUtils.escapeHtml;

    // Progress bar (modules + quiz = total items)
    const totalSteps = status.totalModules + 1;
    const completedSteps = status.completedCount + (status.quizPassed ? 1 : 0);
    const overallPct = Math.round((completedSteps / totalSteps) * 100);

    const modBadge = document.getElementById("modules-progress-badge");
    const quizBadge = document.getElementById("quiz-status-badge");
    const progBar = document.getElementById("overall-progress-bar");
    const progFill = document.getElementById("overall-progress-fill");
    const progText = document.getElementById("overall-progress-text");
    const modulesList = document.getElementById("learning-modules-list");
    const eligList = document.getElementById("eligibility-checklist");
    const nameInput = document.getElementById("participant-name");

    if (!modulesList || !eligList) return;

    modBadge.textContent = `${status.completedCount} / ${status.totalModules} Completed`;
    modBadge.classList.toggle("done", status.allModulesDone);

    if (progress.quiz.attempted) {
      quizBadge.textContent = `Best: ${progress.quiz.percentage}% (${status.quizPassed ? "Passed" : "Needs " + getPassThreshold() + "%"})`;
      quizBadge.classList.toggle("done", status.quizPassed);
    } else {
      quizBadge.textContent = "Not Attempted";
      quizBadge.classList.remove("done");
    }

    progBar.setAttribute("aria-valuenow", String(overallPct));
    progFill.style.width = `${overallPct}%`;
    progText.textContent = status.eligible
      ? "All requirements met! Enter your name and click Generate Certificate."
      : `Progress: ${overallPct}% — Complete all ${status.totalModules} modules and score at least ${getPassThreshold()}% in the Cyber Safety Quiz.`;

    modulesList.innerHTML = modules
      .map((mod) => {
        const done = progress.completedModules.includes(mod.id);
        return `
        <div class="module-item ${done ? "completed" : ""}">
          <div class="module-info">
            <strong>${done ? "✓ " : ""}${esc(mod.title)}</strong>
            <span>${esc(mod.tag)} · ${esc(mod.duration)}</span>
          </div>
          <div class="module-status">
            <button type="button" class="btn btn-sm ${done ? "btn-ghost" : "btn-secondary"}" data-open-module="${esc(mod.id)}">
              ${done ? "Review" : "Open"}
            </button>
          </div>
        </div>
      `;
      })
      .join("");

    modulesList.querySelectorAll("[data-open-module]").forEach((btn) => {
      btn.addEventListener("click", () => openModuleModal(btn.dataset.openModule));
    });

    eligList.innerHTML = `
      <div class="elig-item ${status.allModulesDone ? "met" : ""}">
        <span>${status.allModulesDone ? "✓" : "○"} Complete all ${status.totalModules} learning modules</span>
        <strong>${status.completedCount}/${status.totalModules}</strong>
      </div>
      <div class="elig-item ${status.quizPassed ? "met" : ""}">
        <span>${status.quizPassed ? "✓" : "○"} Pass Cyber Safety Quiz (${getPassThreshold()}%+)</span>
        <strong>${progress.quiz.attempted ? `${progress.quiz.percentage}%` : "Pending"}</strong>
      </div>
    `;

    if (nameInput && !nameInput.value && progress.certificate.name) {
      nameInput.value = progress.certificate.name;
    }

    // Re-show previously generated certificate if still eligible
    if (status.eligible && progress.certificate.id && progress.certificate.name) {
      populateCertificatePreview(progress);
      document.getElementById("certificate-output").hidden = false;
    }
  }

  function openModuleModal(moduleId) {
    const mod = getModules().find((m) => m.id === moduleId);
    if (!mod) return;
    activeModuleId = moduleId;

    const modal = document.getElementById("module-modal");
    const tagEl = document.getElementById("module-modal-tag");
    const titleEl = document.getElementById("module-modal-title");
    const bodyEl = document.getElementById("module-modal-body");
    const completeBtn = document.getElementById("module-modal-complete");
    const esc = window.CyberUtils.escapeHtml;

    const progress = window.CyberUtils.loadProgress();
    const alreadyDone = progress.completedModules.includes(moduleId);

    tagEl.textContent = `${mod.tag} · ${mod.duration}`;
    titleEl.textContent = mod.title;
    bodyEl.innerHTML = `
      <p style="margin: 0; color: var(--text-primary);">${esc(mod.summary)}</p>
      <ul>${mod.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      <div class="modal-tip-box"><strong>Key Takeaway:</strong> ${esc(mod.takeaway)}</div>
    `;
    completeBtn.textContent = alreadyDone ? "Already Completed ✓" : "Mark Module as Completed ✓";
    completeBtn.disabled = alreadyDone;
    modal.hidden = false;
    completeBtn.focus();
  }

  function closeModuleModal() {
    const modal = document.getElementById("module-modal");
    if (modal) modal.hidden = true;
    activeModuleId = null;
  }

  function completeActiveModule() {
    if (!activeModuleId) return;
    const progress = window.CyberUtils.loadProgress();
    if (!progress.completedModules.includes(activeModuleId)) {
      progress.completedModules.push(activeModuleId);
      window.CyberUtils.saveProgress(progress);
      window.CyberUtils.showToast("Learning module marked completed!", "success");
    }
    closeModuleModal();
    renderDashboard();
  }

  function populateCertificatePreview(progress) {
    document.getElementById("cert-preview-name").textContent = progress.certificate.name;
    document.getElementById("cert-preview-score").textContent =
      `${progress.quiz.bestScore}/${progress.quiz.totalQuestions} (${progress.quiz.percentage}%)`;
    document.getElementById("cert-preview-date").textContent = window.CyberUtils.formatDate(
      progress.certificate.issuedDate || new Date()
    );
    document.getElementById("cert-preview-id").textContent = progress.certificate.id;
    document.getElementById("cert-id-summary").textContent = `ID: ${progress.certificate.id}`;
  }

  // Draw crisp high-resolution landscape A4 certificate on Canvas (1684x1191 px)
  function renderCertificateToCanvas(progress) {
    const W = 1684;
    const H = 1191;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    // Outer navy background gradient
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, "#0a1c44");
    bgGrad.addColorStop(0.5, "#102a61");
    bgGrad.addColorStop(1, "#081636");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle decorative corner glow
    const glow = ctx.createRadialGradient(260, 220, 10, 260, 220, 420);
    glow.addColorStop(0, "rgba(212, 175, 55, 0.22)");
    glow.addColorStop(1, "rgba(212, 175, 55, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    // Gold outer frame
    ctx.strokeStyle = "#d4af37";
    ctx.lineWidth = 14;
    ctx.strokeRect(42, 42, W - 84, H - 84);

    // Crisp white inner panel
    ctx.fillStyle = "#fcfdff";
    ctx.fillRect(76, 76, W - 152, H - 152);

    // Double inner border (gold + navy)
    ctx.strokeStyle = "#d4af37";
    ctx.lineWidth = 3;
    ctx.strokeRect(92, 92, W - 184, H - 184);

    ctx.strokeStyle = "rgba(15, 37, 87, 0.22)";
    ctx.lineWidth = 2;
    ctx.strokeRect(104, 104, W - 208, H - 208);

    // Ornamental gold corner brackets
    ctx.strokeStyle = "#d4af37";
    ctx.lineWidth = 8;
    const cLen = 58;
    // TL
    ctx.beginPath(); ctx.moveTo(42, 42 + cLen); ctx.lineTo(42, 42); ctx.lineTo(42 + cLen, 42); ctx.stroke();
    // TR
    ctx.beginPath(); ctx.moveTo(W - 42 - cLen, 42); ctx.lineTo(W - 42, 42); ctx.lineTo(W - 42, 42 + cLen); ctx.stroke();
    // BL
    ctx.beginPath(); ctx.moveTo(42, H - 42 - cLen); ctx.lineTo(42, H - 42); ctx.lineTo(42 + cLen, H - 42); ctx.stroke();
    // BR
    ctx.beginPath(); ctx.moveTo(W - 42 - cLen, H - 42); ctx.lineTo(W - 42, H - 42); ctx.lineTo(W - 42, H - 42 - cLen); ctx.stroke();

    // Shield emblem at top-center
    const sx = W / 2 - 256;
    const sy = 152;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(sx + 48, sy);
    ctx.lineTo(sx + 92, sy + 18);
    ctx.lineTo(sx + 92, sy + 52);
    ctx.quadraticCurveTo(sx + 92, sy + 88, sx + 48, sy + 104);
    ctx.quadraticCurveTo(sx + 4, sy + 88, sx + 4, sy + 52);
    ctx.lineTo(sx + 4, sy + 18);
    ctx.closePath();
    ctx.fillStyle = "#0f2557";
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = "#d4af37";
    ctx.stroke();

    // Checkmark inside shield
    ctx.beginPath();
    ctx.moveTo(sx + 29, sy + 52);
    ctx.lineTo(sx + 43, sy + 66);
    ctx.lineTo(sx + 68, sy + 38);
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#f0d068";
    ctx.stroke();
    ctx.restore();

    // Brand text beside shield
    ctx.textAlign = "left";
    ctx.fillStyle = "#0f2557";
    ctx.font = "900 44px 'Segoe UI', Arial, sans-serif";
    ctx.fillText("CYBERSAFE INDIA", sx + 114, sy + 49);
    ctx.fillStyle = "#8b6914";
    ctx.font = "700 18px 'Segoe UI', Arial, sans-serif";
    ctx.fillText("CYBER SECURITY & FRAUD AWARENESS PORTAL", sx + 114, sy + 78);

    // Eyebrow
    ctx.textAlign = "center";
    ctx.fillStyle = "#475569";
    ctx.font = "700 20px 'Segoe UI', Arial, sans-serif";
    ctx.fillText("EDUCATIONAL RECOGNITION  ·  COLLEGE COMMUNITY PROJECT", W / 2, 326);

    // Main title
    ctx.fillStyle = "#0f2557";
    ctx.font = "bold 74px Georgia, 'Times New Roman', serif";
    ctx.fillText("Certificate of Cyber Awareness", W / 2, 418);

    // Subtitle
    ctx.fillStyle = "#475569";
    ctx.font = "italic 30px Georgia, 'Times New Roman', serif";
    ctx.fillText("This is proudly presented to", W / 2, 488);

    // Participant Name (auto-scale slightly if long)
    const name = progress.certificate.name || "Participant";
    let nameFontSize = 68;
    ctx.font = `bold ${nameFontSize}px Georgia, 'Times New Roman', serif`;
    while (ctx.measureText(name).width > W - 360 && nameFontSize > 38) {
      nameFontSize -= 4;
      ctx.font = `bold ${nameFontSize}px Georgia, 'Times New Roman', serif`;
    }
    ctx.fillStyle = "#132f6e";
    ctx.fillText(name, W / 2, 578);

    // Gold divider line
    const lineGrad = ctx.createLinearGradient(W / 2 - 300, 0, W / 2 + 300, 0);
    lineGrad.addColorStop(0, "rgba(212,175,55,0)");
    lineGrad.addColorStop(0.5, "#d4af37");
    lineGrad.addColorStop(1, "rgba(212,175,55,0)");
    ctx.fillStyle = lineGrad;
    ctx.fillRect(W / 2 - 300, 608, 600, 4);

    // Body text (wrapped cleanly)
    ctx.fillStyle = "#334155";
    ctx.font = "27px 'Segoe UI', Arial, sans-serif";
    const lines = [
      "for successfully completing all 5 CyberSafe India Learning Modules",
      "(Phishing Awareness, UPI & Banking Safety, Fake Websites & Link Safety,",
      "OTP & Social Engineering, and Password & Reporting Hygiene) and",
      "demonstrating foundational digital safety knowledge on the Cyber Safety Quiz."
    ];
    lines.forEach((line, idx) => {
      ctx.fillText(line, W / 2, 668 + idx * 40);
    });

    // Metadata boxes (Score, Date, Certificate ID)
    const metaY = 852;
    const boxW = 350;
    const boxH = 98;
    const gap = 36;
    const startX = W / 2 - (boxW * 3 + gap * 2) / 2;
    const metaItems = [
      { label: "QUIZ SCORE", value: `${progress.quiz.bestScore}/${progress.quiz.totalQuestions} (${progress.quiz.percentage}%)` },
      { label: "COMPLETION DATE", value: window.CyberUtils.formatDate(progress.certificate.issuedDate || new Date()) },
      { label: "CERTIFICATE ID", value: progress.certificate.id || "CSI-0000" }
    ];

    metaItems.forEach((item, i) => {
      const bx = startX + i * (boxW + gap);
      ctx.fillStyle = "#f1f5f9";
      ctx.fillRect(bx, metaY, boxW, boxH);
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 2;
      ctx.strokeRect(bx, metaY, boxW, boxH);

      ctx.fillStyle = "#64748b";
      ctx.font = "700 16px 'Segoe UI', Arial, sans-serif";
      ctx.fillText(item.label, bx + boxW / 2, metaY + 34);

      ctx.fillStyle = "#0f2557";
      ctx.font = i === 2 ? "bold 22px Consolas, 'Courier New', monospace" : "bold 24px 'Segoe UI', Arial, sans-serif";
      ctx.fillText(item.value, bx + boxW / 2, metaY + 70);
    });

    // Bottom signatures & gold seal
    const sigY = 1030;
    ctx.strokeStyle = "#0f2557";
    ctx.lineWidth = 2.5;
    // Left line
    ctx.beginPath(); ctx.moveTo(280, sigY); ctx.lineTo(640, sigY); ctx.stroke();
    ctx.fillStyle = "#0f2557";
    ctx.font = "bold 22px 'Segoe UI', Arial, sans-serif";
    ctx.fillText("CyberSafe India Portal", 460, sigY - 12);
    ctx.fillStyle = "#64748b";
    ctx.font = "17px 'Segoe UI', Arial, sans-serif";
    ctx.fillText("Community Awareness Initiative", 460, sigY + 26);

    // Center gold seal
    const sealX = W / 2;
    const sealY = sigY - 8;
    const sealGrad = ctx.createRadialGradient(sealX, sealY, 10, sealX, sealY, 56);
    sealGrad.addColorStop(0, "#f6df88");
    sealGrad.addColorStop(0.75, "#d4af37");
    sealGrad.addColorStop(1, "#a88218");
    ctx.beginPath();
    ctx.arc(sealX, sealY, 56, 0, Math.PI * 2);
    ctx.fillStyle = sealGrad;
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = "#0f2557";
    ctx.stroke();

    ctx.fillStyle = "#0f2557";
    ctx.font = "900 16px 'Segoe UI', Arial, sans-serif";
    ctx.fillText("STAY", sealX, sealY - 16);
    ctx.fillText("CYBER", sealX, sealY + 4);
    ctx.fillText("SECURE", sealX, sealY + 24);

    // Right line
    ctx.beginPath(); ctx.moveTo(W - 640, sigY); ctx.lineTo(W - 280, sigY); ctx.stroke();
    ctx.fillStyle = "#0f2557";
    ctx.font = "bold 22px 'Segoe UI', Arial, sans-serif";
    ctx.fillText("Self-Paced Completion", W - 460, sigY - 12);
    ctx.fillStyle = "#64748b";
    ctx.font = "17px 'Segoe UI', Arial, sans-serif";
    ctx.fillText("Not Officially Accredited", W - 460, sigY + 26);

    return canvas;
  }

  function base64ToUint8Array(base64) {
    const binary = window.atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }

  // Pure-JS valid PDF-1.4 builder embedding a high-DPI JPEG on Landscape A4
  function buildPdfBlobFromJpeg(jpegBytes, imgW, imgH) {
    const encoder = new TextEncoder();
    const parts = [];
    const offsets = [0];
    let byteOffset = 0;

    function pushBytes(arr) {
      parts.push(arr);
      byteOffset += arr.byteLength;
    }

    function pushText(str) {
      pushBytes(encoder.encode(str));
    }

    function startObj(num) {
      offsets[num] = byteOffset;
      pushText(`${num} 0 obj\n`);
    }

    function endObj() {
      pushText("\nendobj\n");
    }

    // Header (binary marker recommended by PDF spec)
    pushBytes(new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2D, 0x31, 0x2E, 0x34, 0x0A, 0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]));

    // Object 1: Catalog
    startObj(1);
    pushText("<< /Type /Catalog /Pages 2 0 R >>");
    endObj();

    // Object 2: Pages
    startObj(2);
    pushText("<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
    endObj();

    // Object 3: Page (A4 Landscape: 841.89 x 595.28 pt)
    const pageW = 841.89;
    const pageH = 595.28;
    startObj(3);
    pushText(
      `<< /Type /Page /Parent 2 0 R /Resources << /XObject << /Im0 4 0 R >> >> /MediaBox [0 0 ${pageW} ${pageH}] /Contents 5 0 R >>`
    );
    endObj();

    // Object 4: Image XObject (JPEG)
    startObj(4);
    pushText(
      `<< /Type /XObject /Subtype /Image /Width ${imgW} /Height ${imgH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.byteLength} >>\nstream\n`
    );
    pushBytes(jpegBytes);
    pushText("\nendstream");
    endObj();

    // Object 5: Content Stream placing image full-bleed on A4 landscape
    const contentStream = `q\n${pageW} 0 0 ${pageH} 0 0 cm\n/Im0 Do\nQ\n`;
    const contentBytes = encoder.encode(contentStream);
    startObj(5);
    pushText(`<< /Length ${contentBytes.byteLength} >>\nstream\n`);
    pushBytes(contentBytes);
    pushText("endstream");
    endObj();

    // XRef table
    const xrefOffset = byteOffset;
    pushText(`xref\n0 6\n`);
    pushText("0000000000 65535 f \n");
    for (let i = 1; i <= 5; i++) {
      pushText(`${String(offsets[i]).padStart(10, "0")} 00000 n \n`);
    }

    pushText(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`);

    return new Blob(parts, { type: "application/pdf" });
  }

  function downloadPdf() {
    const progress = window.CyberUtils.loadProgress();
    const status = isEligible(progress);
    if (!status.eligible || !progress.certificate.id || !progress.certificate.name) {
      window.CyberUtils.showToast("Generate an eligible certificate before downloading.", "warning");
      return;
    }

    try {
      const canvas = renderCertificateToCanvas(progress);
      const dataUrl = canvas.toDataURL("image/jpeg", 0.94);
      const base64 = dataUrl.split(",")[1];
      const jpegBytes = base64ToUint8Array(base64);
      const pdfBlob = buildPdfBlobFromJpeg(jpegBytes, canvas.width, canvas.height);

      const safeSlug = progress.certificate.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "participant";

      const url = URL.createObjectURL(pdfBlob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `CyberSafe-India-Certificate-${safeSlug}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);

      window.CyberUtils.showToast("Certificate PDF downloaded successfully!", "success");
    } catch (err) {
      console.error("PDF generation failed:", err);
      window.CyberUtils.showToast("Could not generate PDF in this browser. Try Print Certificate → Save as PDF.", "error");
    }
  }

  function init() {
    const form = document.getElementById("certificate-form");
    const nameInput = document.getElementById("participant-name");
    const nameError = document.getElementById("cert-name-error");
    const resetBtn = document.getElementById("reset-progress-btn");
    const downloadBtn = document.getElementById("download-pdf-btn");
    const printBtn = document.getElementById("print-cert-btn");
    const outputEl = document.getElementById("certificate-output");

    // Modal controls
    const modal = document.getElementById("module-modal");
    const closeBtn = document.getElementById("module-modal-close");
    const cancelBtn = document.getElementById("module-modal-cancel");
    const completeBtn = document.getElementById("module-modal-complete");

    if (closeBtn) closeBtn.addEventListener("click", closeModuleModal);
    if (cancelBtn) cancelBtn.addEventListener("click", closeModuleModal);
    if (completeBtn) completeBtn.addEventListener("click", completeActiveModule);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModuleModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal && !modal.hidden) closeModuleModal();
    });

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const progress = window.CyberUtils.loadProgress();
        const status = isEligible(progress);

        const nameCheck = validateName(nameInput.value);
        if (nameCheck.error) {
          nameError.hidden = false;
          nameError.textContent = nameCheck.error;
          nameInput.focus();
          return;
        }

        if (!status.eligible) {
          const missing = [];
          if (!status.allModulesDone) {
            missing.push(`complete all ${status.totalModules} learning modules (${status.completedCount}/${status.totalModules} done)`);
          }
          if (!status.quizPassed) {
            missing.push(`score at least ${getPassThreshold()}% in the Cyber Safety Quiz`);
          }
          nameError.hidden = false;
          nameError.textContent = `Certificate locked: Please ${missing.join(" and ")} first.`;
          return;
        }

        nameError.hidden = true;
        nameError.textContent = "";

        const sameName = progress.certificate.name === nameCheck.name && progress.certificate.id;
        progress.certificate = {
          id: sameName ? progress.certificate.id : window.CyberUtils.generateCertificateId(),
          name: nameCheck.name,
          issuedDate: new Date().toISOString()
        };
        window.CyberUtils.saveProgress(progress);

        populateCertificatePreview(progress);
        outputEl.hidden = false;
        outputEl.scrollIntoView({ behavior: "smooth", block: "start" });
        window.CyberUtils.showToast("Certificate of Cyber Awareness generated!", "success");
      });
    }

    if (downloadBtn) {
      downloadBtn.addEventListener("click", downloadPdf);
    }

    if (printBtn) {
      printBtn.addEventListener("click", () => {
        window.print();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        window.CyberUtils.resetProgress();
        if (nameInput) nameInput.value = "";
        if (nameError) nameError.hidden = true;
        if (outputEl) outputEl.hidden = true;
        renderDashboard();
        if (window.CyberQuiz && typeof window.CyberQuiz.renderStartScreen === "function") {
          window.CyberQuiz.renderStartScreen();
        }
        window.CyberUtils.showToast("Saved local progress has been reset.", "info");
      });
    }

    renderDashboard();
  }

  return {
    init,
    refresh: renderDashboard,
    validateName,
    renderCertificateToCanvas,
    buildPdfBlobFromJpeg
  };
})();
