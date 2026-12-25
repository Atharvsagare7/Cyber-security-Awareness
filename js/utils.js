/* ==========================================================
   CyberSafe India – Shared Utility Helpers
   ========================================================== */

window.CyberUtils = (function () {
  "use strict";

  const STORAGE_KEY = "cybersafe_india_progress_v1";

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDate(dateObj) {
    const d = dateObj instanceof Date ? dateObj : new Date(dateObj);
    if (Number.isNaN(d.getTime())) return "—";
    return d.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    });
  }

  function formatTimeNow() {
    return new Date().toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  function getDefaultProgress() {
    return {
      completedModules: [],
      quiz: {
        attempted: false,
        bestScore: 0,
        totalQuestions: 10,
        percentage: 0,
        lastAttemptDate: null
      },
      certificate: {
        id: null,
        name: "",
        issuedDate: null
      }
    };
  }

  function loadProgress() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultProgress();
      const parsed = JSON.parse(raw);
      const defaults = getDefaultProgress();
      return {
        completedModules: Array.isArray(parsed.completedModules)
          ? parsed.completedModules.filter((id) => typeof id === "string")
          : [],
        quiz: {
          ...defaults.quiz,
          ...(parsed.quiz && typeof parsed.quiz === "object" ? parsed.quiz : {})
        },
        certificate: {
          ...defaults.certificate,
          ...(parsed.certificate && typeof parsed.certificate === "object" ? parsed.certificate : {})
        }
      };
    } catch (err) {
      console.warn("Could not read saved progress from localStorage:", err);
      return getDefaultProgress();
    }
  }

  function saveProgress(progress) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      return true;
    } catch (err) {
      console.warn("Could not save progress to localStorage:", err);
      return false;
    }
  }

  function resetProgress() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      console.warn("Could not clear localStorage:", err);
    }
    return getDefaultProgress();
  }

  function generateCertificateId() {
    const year = new Date().getFullYear();
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let token = "";
    if (window.crypto && window.crypto.getRandomValues) {
      const bytes = new Uint8Array(8);
      window.crypto.getRandomValues(bytes);
      for (let i = 0; i < bytes.length; i++) {
        token += chars[bytes[i] % chars.length];
      }
    } else {
      for (let i = 0; i < 8; i++) {
        token += chars[Math.floor(Math.random() * chars.length)];
      }
    }
    return `CSI-${year}-${token.slice(0, 4)}-${token.slice(4)}`;
  }

  function showToast(message, type = "info") {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    window.setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "opacity 220ms ease, transform 220ms ease";
      window.setTimeout(() => toast.remove(), 240);
    }, 3400);
  }

  return {
    escapeHtml,
    formatDate,
    formatTimeNow,
    loadProgress,
    saveProgress,
    resetProgress,
    generateCertificateId,
    showToast
  };
})();
