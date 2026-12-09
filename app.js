/* =============================================
  Smart Business Idea Generator
  Local template-based idea generation
  ============================================= */

// ─── STATE ────────────────────────────────────────────────────────────────────
let ideaCount = 3;

function loadSavedIdeas(storage = typeof localStorage !== "undefined" ? localStorage : null) {
  if (!storage || typeof storage.getItem !== "function") return [];
  try {
    const raw = storage.getItem("savedIdeas");
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.warn("Unable to read saved ideas from storage:", err);
    return [];
  }
}

function persistSavedIdeas(ideas, storage = typeof localStorage !== "undefined" ? localStorage : null) {
  if (!storage || typeof storage.setItem !== "function") return false;
  try {
    storage.setItem("savedIdeas", JSON.stringify(ideas));
    return true;
  } catch (err) {
    console.warn("Unable to persist saved ideas:", err);
    return false;
  }
}

let savedIdeas = loadSavedIdeas();

// ─── LOCAL GENERATOR ─────────────────────────────────────────────────────────
function generateLocalIdeas({ skills, budget, industry, audience, context, count }) {
  const skillText = skills || "your strongest skills";
  const nicheText = industry || "your chosen market";
  const audienceText = audience || "a focused customer group";
  const contextText = context ? ` It can address this goal: ${context}.` : "";
  const budgetText = budget ? ` Tailored for a ${budget} startup budget.` : "";
  const ideas = [
    {
      title: `${nicheText} Starter Studio`,
      description: `A practical service that helps ${audienceText} solve a recurring problem in ${nicheText} using ${skillText}. Start with a focused offer, then turn the most requested work into repeatable packages.${contextText}${budgetText}`,
      industry: nicheText,
      difficulty: "Easy",
      revenueModel: "Service packages",
      marketPotential: `A focused audience such as ${audienceText} can be reached through local groups, referrals, and niche communities.`,
      nextSteps: [`Interview five ${audienceText}`, "Design one fixed-price starter package", "Deliver a pilot and collect testimonials"],
    },
    {
      title: `${nicheText} Resource Hub`,
      description: `A curated library of templates, guides, and tools for ${audienceText}. Your knowledge of ${skillText} gives the hub a useful point of view and makes it easier to maintain than a generic directory.${contextText}${budgetText}`,
      industry: nicheText,
      difficulty: "Medium",
      revenueModel: "Membership or digital downloads",
      marketPotential: "A small, well-defined information gap can become a dependable recurring-revenue product.",
      nextSteps: ["List the ten questions customers ask most", "Publish three useful free resources", "Validate a paid bundle with early users"],
    },
    {
      title: `${audienceText} Progress Club`,
      description: `A lightweight accountability community where ${audienceText} make progress on goals related to ${nicheText}. Combine group sessions, practical challenges, and your ${skillText} expertise.${contextText}${budgetText}`,
      industry: "Community",
      difficulty: "Medium",
      revenueModel: "Monthly membership",
      marketPotential: "Communities become resilient businesses when members receive visible progress and a reason to return each week.",
      nextSteps: ["Invite ten founding members", "Run a two-week free challenge", "Measure attendance and define the paid membership"],
    },
    {
      title: `${nicheText} Matchmaking Service`,
      description: `A trusted matching service connecting ${audienceText} with vetted specialists, products, or opportunities in ${nicheText}. Begin manually and use your ${skillText} to improve the recommendations.${contextText}${budgetText}`,
      industry: nicheText,
      difficulty: "Hard",
      revenueModel: "Referral commission",
      marketPotential: "Trust and convenience create value where customers struggle to compare specialized choices.",
      nextSteps: ["Map the most common buying decision", "Recruit five trusted providers", "Test matching manually with the first customers"],
    },
    {
      title: `${nicheText} Field Kit`,
      description: `A compact physical or digital kit that helps ${audienceText} complete a specific task in ${nicheText}. Keep the first version simple and use ${skillText} to make it clearer and more useful.${contextText}${budgetText}`,
      industry: nicheText,
      difficulty: "Medium",
      revenueModel: "Product sales",
      marketPotential: "A narrowly defined kit is easier to explain, price, and sell than a broad product line.",
      nextSteps: ["Choose one high-friction task", "Prototype the smallest useful kit", "Pre-sell to ten interested customers"],
    },
  ];

  const normalizedBudget = String(budget || "").toLowerCase();
  const isStarterBudget = !normalizedBudget || normalizedBudget.includes("under") || normalizedBudget.includes("1,000 – $10,000");
  const ordered = isStarterBudget ? ideas : [...ideas].sort((a, b) => (a.difficulty === "Easy" ? 1 : 0) - (b.difficulty === "Easy" ? 1 : 0));
  return ordered.slice(0, count);
}

// ─── MAIN GENERATE ───────────────────────────────────────────────────────────
async function generateIdeas() {
  const skills = document.getElementById("skills").value.trim();
  const budget = document.getElementById("budget").value;
  const industry = document.getElementById("industry").value.trim();
  const audience = document.getElementById("audience").value.trim();
  const context = document.getElementById("context").value.trim();

  if (!skills && !industry && !audience) {
    showError("Please fill in at least one field (Skills, Industry, or Target Audience).");
    return;
  }

  setLoading(true);
  hideError();
  hideResults();

  try {
    renderIdeas(generateLocalIdeas({ skills, budget, industry, audience, context, count: ideaCount }));
  } catch (err) {
    console.error(err);
    showError(`⚠️ ${err.message}`);
  } finally {
    setLoading(false);
  }
}

function extractSearchTerms(raw) {
  if (!raw) return [];
  const parts = String(raw)
    .split(/[,;/]+/)
    .map((part) => part.trim().toLowerCase())
    .filter(Boolean);
  return [...new Set(parts)];
}

function computeFitScore(idea, profile = {}) {
  let score = 35;
  const searchable = `${idea?.title || ""} ${idea?.description || ""} ${idea?.industry || ""}`.toLowerCase();
  for (const field of [profile.skills, profile.industry, profile.audience]) {
    const terms = extractSearchTerms(field);
    if (terms.length > 0 && terms.some((term) => searchable.includes(term))) {
      score += 15;
    }
  }
  if (String(profile.budget || "").trim() && String(idea?.difficulty || "").toLowerCase() === "easy") {
    score += 10;
  }
  if (Array.isArray(idea?.nextSteps) && idea.nextSteps.length > 0) {
    score += 5;
  }
  return Math.min(score, 100);
}

// ─── RENDER IDEAS ─────────────────────────────────────────────────────────────
function renderIdeas(ideas) {
  const container = document.getElementById("ideas-container");
  container.innerHTML = "";

  ideas.forEach((idea, idx) => {
    const card = document.createElement("div");
    card.className = "idea-card";
    card.dataset.index = idx;

    const stepsHtml = (idea.nextSteps || [])
      .map((s) => `<li>${escHtml(s)}</li>`)
      .join("");

    card.innerHTML = `
      <div class="idea-header">
        <span class="idea-number">Idea #${idx + 1}</span>
        <span class="idea-title">${escHtml(idea.title || "Untitled")}</span>
        <div class="idea-actions"><button type="button" class="idea-copy-btn" data-copy-idx="${idx}">📋 Copy</button><button type="button" class="idea-save-btn" data-idx="${idx}">💾 Save</button></div>
      </div>
      <div class="idea-body">
        <p>${escHtml(idea.description || "")}</p>
        <div class="idea-tags">
          ${idea.industry ? `<span class="tag tag-industry">🏭 ${escHtml(idea.industry)}</span>` : ""}
          ${idea.difficulty ? `<span class="tag tag-difficulty">⚡ ${escHtml(idea.difficulty)}</span>` : ""}
          ${idea.revenueModel ? `<span class="tag tag-revenue">💰 ${escHtml(idea.revenueModel)}</span>` : ""}
        </div>
        ${idea.marketPotential ? `
          <div class="idea-section-label">Market Potential</div>
          <p>${escHtml(idea.marketPotential)}</p>
        ` : ""}
        ${stepsHtml ? `
          <div class="idea-section-label">Next Steps</div>
          <ul class="idea-steps">${stepsHtml}</ul>
        ` : ""}
      </div>
    `;

    container.appendChild(card);
  });

  // Store current ideas for save/copy
  window._currentIdeas = ideas;

  document.getElementById("results-section").classList.remove("hidden");
  document.getElementById("results-section").scrollIntoView({ behavior: "smooth", block: "start" });
}

// ─── SAVE IDEA ────────────────────────────────────────────────────────────────
function ideaSignature(idea) {
  return `${String(idea?.title || "").trim().toLowerCase()}::${String(idea?.industry || "").trim().toLowerCase()}`;
}

function isIdeaSaved(ideas, candidate) {
  const sig = ideaSignature(candidate);
  return ideas.some((item) => ideaSignature(item) === sig);
}

function toggleSavedIdea(ideas, candidate) {
  const sig = ideaSignature(candidate);
  if (isIdeaSaved(ideas, candidate)) {
    return { saved: false, ideas: ideas.filter((item) => ideaSignature(item) !== sig) };
  }
  const entry = {
    ...candidate,
    id: candidate.id || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    savedAt: new Date().toISOString(),
  };
  return { saved: true, ideas: [entry, ...ideas] };
}

function saveIdea(idx) {
  const idea = window._currentIdeas?.[idx];
  if (!idea) return;

  const btn = document.querySelector(`.idea-save-btn[data-idx="${idx}"]`);
  const result = toggleSavedIdea(savedIdeas, idea);
  savedIdeas = result.ideas;
  persistSavedIdeas(savedIdeas);

  if (btn) {
    btn.textContent = result.saved ? "✅ Saved" : "💾 Save";
    btn.classList.toggle("saved", result.saved);
  }

  renderHistory();
}

// ─── COPY ALL ─────────────────────────────────────────────────────────────────
function formatSingleIdea(idea, idx = 0) {
  return (
    `Idea #${idx + 1}: ${idea.title}\n${idea.description}\n` +
    `Industry: ${idea.industry} | Difficulty: ${idea.difficulty} | Revenue: ${idea.revenueModel}\n` +
    `Market: ${idea.marketPotential}\n` +
    `Next Steps:\n${(idea.nextSteps || []).map((s) => `  → ${s}`).join("\n")}`
  );
}

function formatIdeasForClipboard(ideas) {
  return (ideas || [])
    .map(
      (idea, i) =>
        `Idea #${i + 1}: ${idea.title}\n${idea.description}\n` +
        `Industry: ${idea.industry} | Difficulty: ${idea.difficulty} | Revenue: ${idea.revenueModel}\n` +
        `Market: ${idea.marketPotential}\n` +
        `Next Steps:\n${(idea.nextSteps || []).map((s) => `  → ${s}`).join("\n")}`
    )
    .join("\n\n─────────────────────────────────\n\n");
}

async function writeTextToClipboard(text, clipboard = typeof navigator !== "undefined" ? navigator.clipboard : null) {
  if (!clipboard || typeof clipboard.writeText !== "function") {
    throw new Error("Clipboard API is unavailable in this browser context.");
  }
  await clipboard.writeText(text);
}

function copyAll() {
  if (!window._currentIdeas) return;
  const text = formatIdeasForClipboard(window._currentIdeas);

  writeTextToClipboard(text)
    .then(() => {
      const btn = document.querySelector(".btn-copy");
      if (btn) {
        btn.textContent = "✅ Copied!";
        setTimeout(() => (btn.textContent = "📋 Copy All"), 2000);
      }
    })
    .catch((err) => {
      console.error("Clipboard copy failed:", err);
      showError("Unable to copy automatically. Please select and copy the ideas manually.");
    });
}

// ─── HISTORY ─────────────────────────────────────────────────────────────────
function filterSavedIdeas(ideas, query, difficulty = "") {
  const normalizedQuery = String(query || "").trim().toLowerCase();
  const normalizedDiff = String(difficulty || "").trim().toLowerCase();
  return (ideas || []).filter((idea) => {
    const matchesQuery =
      !normalizedQuery ||
      `${idea.title || ""} ${idea.description || ""} ${idea.industry || ""}`
        .toLowerCase()
        .includes(normalizedQuery);
    const matchesDiff =
      !normalizedDiff || String(idea.difficulty || "").trim().toLowerCase() === normalizedDiff;
    return matchesQuery && matchesDiff;
  });
}

function removeSavedIdea(ideas, targetKey) {
  return ideas.filter((idea, idx) => {
    const key = idea.id != null ? String(idea.id) : String(idx);
    return key !== String(targetKey);
  });
}

function formatSavedDate(value) {
  if (!value) return "Recently";
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? "Recently" : parsed.toLocaleDateString();
}

const DIFFICULTY_RANK = { easy: 1, medium: 2, hard: 3 };

function sortSavedIdeas(ideas, sortBy = "newest") {
  const list = [...(ideas || [])];
  if (sortBy === "title") {
    return list.sort((a, b) => String(a.title || "").localeCompare(String(b.title || "")));
  }
  if (sortBy === "difficulty") {
    return list.sort(
      (a, b) =>
        (DIFFICULTY_RANK[String(a.difficulty || "").toLowerCase()] || 9) -
        (DIFFICULTY_RANK[String(b.difficulty || "").toLowerCase()] || 9)
    );
  }
  return list.sort((a, b) => String(b.savedAt || "").localeCompare(String(a.savedAt || "")));
}

function renderHistory() {
  const container = document.getElementById("history-container");
  const clearBtn = document.getElementById("clear-btn");
  const exportJsonBtn = document.getElementById("export-json-btn");
  const exportMarkdownBtn = document.getElementById("export-markdown-btn");
  const query = document.getElementById("history-search")?.value || "";
  const difficulty = document.getElementById("history-difficulty")?.value || "";
  const sortBy = document.getElementById("history-sort")?.value || "newest";
  const visibleIdeas = sortSavedIdeas(filterSavedIdeas(savedIdeas, query, difficulty), sortBy);

  if (savedIdeas.length === 0) {
    container.innerHTML = `<p class="empty-state">No ideas saved yet. Generate some above!</p>`;
    clearBtn.classList.add("hidden");
    exportJsonBtn?.classList.add("hidden");
    exportMarkdownBtn?.classList.add("hidden");
    return;
  }

  clearBtn.classList.remove("hidden");
  exportJsonBtn?.classList.remove("hidden");
  exportMarkdownBtn?.classList.remove("hidden");
  container.innerHTML = visibleIdeas.length ? visibleIdeas
    .map((idea) => {
      const sourceIndex = savedIdeas.indexOf(idea);
      const itemKey = idea.id != null ? String(idea.id) : String(sourceIndex);
      return `
      <div class="history-item">
        <div>
          <div class="history-item-title">${escHtml(idea.title)}</div>
          <div class="history-item-meta">${escHtml(idea.industry || "")} · ${escHtml(idea.difficulty || "")} · Saved ${escHtml(formatSavedDate(idea.savedAt))}</div>
        </div>
        <button type="button" class="history-remove-btn" data-remove-key="${escHtml(itemKey)}" title="Remove">✕</button>
      </div>
    `;
    }).join("") : `<p class="empty-state">No saved ideas match your search.</p>`;
}

function sanitizeCsvValue(value) {
  const text = String(value ?? "");
  const trimmedStart = text.replace(/^ +/, "");
  const safe = /^[=+\-@\t\r]/.test(text) || /^[=+\-@]/.test(trimmedStart) ? `'${text}` : text;
  return /[",\n\r]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
}

function exportIdeasCsv(ideas) {
  const header = "title,industry,difficulty,revenue_model,description";
  const rows = (ideas || []).map((idea) =>
    [idea.title, idea.industry, idea.difficulty, idea.revenueModel, idea.description]
      .map(sanitizeCsvValue)
      .join(",")
  );
  return [header, ...rows].join("\n");
}

function exportIdeasMarkdown(ideas) {
  return (ideas || [])
    .map((idea) => {
      const steps = (idea.nextSteps || []).map((s) => `  - ${s}`).join("\n");
      return [
        `## ${idea.title}`,
        "",
        idea.description || "",
        "",
        `- Industry: ${idea.industry || "General"}`,
        `- Difficulty: ${idea.difficulty || "Medium"}`,
        `- Revenue Model: ${idea.revenueModel || "TBD"}`,
        ...(idea.marketPotential ? [`- Market Potential: ${idea.marketPotential}`] : []),
        ...(steps ? ["- Next Steps:", steps] : []),
      ].join("\n");
    })
    .join("\n\n");
}

function exportHistory(format) {
  const content = format === "json"
    ? JSON.stringify(savedIdeas, null, 2)
    : format === "csv"
      ? exportIdeasCsv(savedIdeas)
      : exportIdeasMarkdown(savedIdeas);
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([content], { type: "text/plain" }));
  const ext = format === "json" ? "json" : format === "csv" ? "csv" : "md";
  link.download = `ideaforge-saved-ideas.${ext}`;
  link.click();
  URL.revokeObjectURL(link.href);
}

function removeFromHistory(targetKey) {
  savedIdeas = removeSavedIdea(savedIdeas, targetKey);
  if (typeof localStorage !== "undefined") {
    persistSavedIdeas(savedIdeas);
  }
  renderHistory();
}

let pendingClearConfirm = false;

function showToast(message) {
  if (typeof document === "undefined") return;
  const el = document.getElementById("toast-banner");
  if (!el) return;
  el.textContent = message;
  el.classList.remove("hidden");
  setTimeout(() => el.classList.add("hidden"), 2500);
}

function clearHistoryState(items, confirmed) {
  if (!confirmed) {
    return { cleared: false, ideas: items, message: "Click Clear History again to confirm." };
  }
  return { cleared: true, ideas: [], message: "Saved history cleared." };
}

function clearHistory() {
  const result = clearHistoryState(savedIdeas, pendingClearConfirm);
  if (!result.cleared) {
    pendingClearConfirm = true;
    const btn = document.getElementById("clear-btn");
    if (btn) btn.textContent = "Confirm Clear All";
    showToast(result.message);
    return;
  }
  pendingClearConfirm = false;
  savedIdeas = result.ideas;
  if (typeof localStorage !== "undefined") {
    localStorage.removeItem("savedIdeas");
  }
  const btn = document.getElementById("clear-btn");
  if (btn) btn.textContent = "🗑 Clear History";
  renderHistory();
  showToast(result.message);
}

// ─── UI HELPERS ───────────────────────────────────────────────────────────────
function getSamplePreset() {
  return {
    skills: "python, automation, design",
    budget: "under $1,000",
    industry: "Education",
    audience: "remote teachers",
    context: "Help instructors prep lesson templates in under 15 minutes",
  };
}

function applySamplePreset() {
  if (typeof document === "undefined") return;
  const sample = getSamplePreset();
  document.getElementById("skills").value = sample.skills;
  document.getElementById("budget").value = sample.budget;
  document.getElementById("industry").value = sample.industry;
  document.getElementById("audience").value = sample.audience;
  document.getElementById("context").value = sample.context;
}

function resetGeneratorForm() {
  if (typeof document === "undefined") return;
  document.getElementById("generator-form")?.reset();
  hideError();
  hideResults();
}

function adjustCount(delta) {
  ideaCount = Math.max(1, Math.min(5, ideaCount + delta));
  document.getElementById("count-display").textContent = ideaCount;
}

function setLoading(loading) {
  const btn = document.getElementById("generate-btn");
  const btnText = document.getElementById("btn-text");
  const loader = document.getElementById("btn-loader");
  btn.disabled = loading;
  btnText.classList.toggle("hidden", loading);
  loader.classList.toggle("hidden", !loading);
}

function showError(msg) {
  const box = document.getElementById("error-box");
  box.textContent = msg;
  box.classList.remove("hidden");
}
function hideError() {
  document.getElementById("error-box").classList.add("hidden");
}
function hideResults() {
  document.getElementById("results-section").classList.add("hidden");
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function debounce(fn, waitMs = 150) {
  let timerId = null;
  return (...args) => {
    if (timerId !== null) clearTimeout(timerId);
    timerId = setTimeout(() => {
      timerId = null;
      fn(...args);
    }, waitMs);
  };
}

// Allow Enter key to trigger generate on text inputs
if (typeof document !== "undefined") {
  document.querySelectorAll("input[type='text']").forEach((el) => {
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter") generateIdeas();
    });
  });

  // ─── INIT ───────────────────────────────────────────────────────────────────
  document.addEventListener("DOMContentLoaded", () => {
    renderHistory();
    document.getElementById("history-search")?.addEventListener("input", debounce(renderHistory, 120));
    document.getElementById("history-difficulty")?.addEventListener("change", renderHistory);
    document.getElementById("history-sort")?.addEventListener("change", renderHistory);
    document.getElementById("generator-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      generateIdeas();
    });
    document.getElementById("count-dec-btn")?.addEventListener("click", () => adjustCount(-1));
    document.getElementById("count-inc-btn")?.addEventListener("click", () => adjustCount(1));
    document.getElementById("copy-all-btn")?.addEventListener("click", copyAll);
    document.getElementById("export-json-btn")?.addEventListener("click", () => exportHistory("json"));
    document.getElementById("export-markdown-btn")?.addEventListener("click", () => exportHistory("markdown"));
    document.getElementById("clear-btn")?.addEventListener("click", clearHistory);
    document.getElementById("sample-btn")?.addEventListener("click", applySamplePreset);
    document.getElementById("reset-btn")?.addEventListener("click", resetGeneratorForm);
    document.getElementById("ideas-container")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".idea-save-btn");
      if (btn && btn.dataset.idx !== undefined) saveIdea(Number(btn.dataset.idx));
      const copyBtn = e.target.closest(".idea-copy-btn");
      if (copyBtn && copyBtn.dataset.copyIdx !== undefined) {
        const idx = Number(copyBtn.dataset.copyIdx);
        const idea = window._currentIdeas?.[idx];
        if (idea) {
          writeTextToClipboard(formatSingleIdea(idea, idx))
            .then(() => {
              copyBtn.textContent = "✅ Copied";
              setTimeout(() => (copyBtn.textContent = "📋 Copy"), 1500);
            })
            .catch(() => showError("Unable to copy this idea automatically."));
        }
      }
    });
    document.getElementById("history-container")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".history-remove-btn");
      if (btn && btn.dataset.removeKey !== undefined) removeFromHistory(btn.dataset.removeKey);
    });
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    generateLocalIdeas,
    filterSavedIdeas,
    removeSavedIdea,
    loadSavedIdeas,
    persistSavedIdeas,
    ideaSignature,
    isIdeaSaved,
    toggleSavedIdea,
    formatSingleIdea,
    formatIdeasForClipboard,
    writeTextToClipboard,
    formatSavedDate,
    computeFitScore,
    exportIdeasCsv,
    exportIdeasMarkdown,
    sortSavedIdeas,
    clearHistoryState,
    getSamplePreset,
    debounce,
    escHtml,
  };
}
