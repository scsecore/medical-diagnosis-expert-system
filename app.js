// ============================================================================
// APP — Medical Diagnosis Expert System
// ============================================================================
// Wires the UI (index.html) to the Knowledge Base and Inference Engine.
// Handles symptom rendering, user interaction, diagnosis flow, and result display.
// ============================================================================

(() => {
  "use strict";

  // ─── References ──────────────────────────────────────────────────────────────
  const symptomsContainer = document.getElementById("symptoms-container");
  const selectedCountEl   = document.getElementById("selected-count");
  const btnDiagnose       = document.getElementById("btn-diagnose");
  const btnReset          = document.getElementById("btn-reset");
  const resultsPanel      = document.getElementById("results-panel");

  // Instantiate the inference engine with the knowledge base rules
  const engine = new InferenceEngine(RULES);

  // Track currently selected symptom IDs
  const selectedSymptoms = new Set();

  // ─── Symptom Name Lookup ────────────────────────────────────────────────────
  const symptomNameMap = {};
  SYMPTOMS.forEach((s) => (symptomNameMap[s.id] = s.name));

  // ═══════════════════════════════════════════════════════════════════════════
  //  RENDER SYMPTOM CHECKBOXES (grouped by category)
  // ═══════════════════════════════════════════════════════════════════════════

  function renderSymptoms() {
    symptomsContainer.innerHTML = "";

    CATEGORIES.forEach((category) => {
      const symptoms = SYMPTOMS.filter((s) => s.category === category);

      // ── Category Group ───────────────────────────────────────────────────
      const group = document.createElement("div");
      group.className = "symptom-group";

      const heading = document.createElement("h3");
      heading.className = "symptom-group__title";
      heading.textContent = category;
      group.appendChild(heading);

      const grid = document.createElement("div");
      grid.className = "symptom-grid";

      symptoms.forEach((symptom) => {
        const label = document.createElement("label");
        label.className = "symptom-chip";
        label.id = `chip-${symptom.id}`;
        label.setAttribute("tabindex", "0");

        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.value = symptom.id;
        cb.className = "symptom-chip__input";
        cb.addEventListener("change", () => handleToggle(symptom.id, cb.checked));

        // Allow Enter/Space to toggle via keyboard
        label.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            cb.checked = !cb.checked;
            handleToggle(symptom.id, cb.checked);
          }
        });

        const span = document.createElement("span");
        span.className = "symptom-chip__label";
        span.textContent = symptom.name;

        label.appendChild(cb);
        label.appendChild(span);
        grid.appendChild(label);
      });

      group.appendChild(grid);
      symptomsContainer.appendChild(group);
    });
  }

  // ═══════════════════════════════════════════════════════════════════════════
  //  EVENT HANDLERS
  // ═══════════════════════════════════════════════════════════════════════════

  function handleToggle(symptomId, isChecked) {
    if (isChecked) {
      selectedSymptoms.add(symptomId);
    } else {
      selectedSymptoms.delete(symptomId);
    }
    updateSelectedCount();
    highlightChips();
  }

  function updateSelectedCount() {
    const count = selectedSymptoms.size;
    selectedCountEl.innerHTML = `<strong>${count}</strong> symptom${count !== 1 ? "s" : ""} selected`;
    btnDiagnose.disabled = count === 0;
  }

  function highlightChips() {
    document.querySelectorAll(".symptom-chip").forEach((chip) => {
      const cb = chip.querySelector("input");
      chip.classList.toggle("symptom-chip--active", cb.checked);
    });
  }

  // ─── Diagnose ────────────────────────────────────────────────────────────────

  btnDiagnose.addEventListener("click", () => {
    const ids = Array.from(selectedSymptoms);
    const results = engine.diagnose(ids);
    renderResults(results);
    resultsPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // ─── Reset ───────────────────────────────────────────────────────────────────

  btnReset.addEventListener("click", () => {
    selectedSymptoms.clear();

    // Uncheck all checkboxes
    document.querySelectorAll(".symptom-chip__input").forEach((cb) => (cb.checked = false));

    highlightChips();
    updateSelectedCount();
    resultsPanel.innerHTML = "";
    resultsPanel.classList.remove("results-panel--visible");
  });

  // ═══════════════════════════════════════════════════════════════════════════
  //  RENDER DIAGNOSIS RESULTS
  // ═══════════════════════════════════════════════════════════════════════════

  function renderResults({ confirmed, possible }) {
    resultsPanel.innerHTML = "";

    if (confirmed.length === 0 && possible.length === 0) {
      resultsPanel.innerHTML = `
        <div class="no-results glass-card">
          <span class="no-results__icon">🔍</span>
          <h3>No Matching Diagnoses</h3>
          <p>The selected symptoms did not match any known disease patterns in the knowledge base.
             Try selecting additional symptoms for a broader analysis.</p>
        </div>`;
      resultsPanel.classList.add("results-panel--visible");
      return;
    }

    // ── Confirmed Diagnoses ───────────────────────────────────────────────
    if (confirmed.length > 0) {
      resultsPanel.appendChild(createSectionHeader("✅ Confirmed Diagnoses", "confirmed"));
      confirmed.forEach((r, i) => resultsPanel.appendChild(createResultCard(r, i, "confirmed")));
    }

    // ── Possible Diagnoses ────────────────────────────────────────────────
    if (possible.length > 0) {
      resultsPanel.appendChild(createSectionHeader("⚠️ Possible Diagnoses", "possible"));
      possible.forEach((r, i) => resultsPanel.appendChild(createResultCard(r, i, "possible")));
    }

    resultsPanel.classList.add("results-panel--visible");
  }

  // ─── Section Header ──────────────────────────────────────────────────────────

  function createSectionHeader(text, type) {
    const h2 = document.createElement("h2");
    h2.className = `results-section__title results-section__title--${type}`;
    h2.textContent = text;
    return h2;
  }

  // ─── Result Card Builder ─────────────────────────────────────────────────────

  function createResultCard(result, index, type) {
    const card = document.createElement("div");
    card.className = `result-card glass-card result-card--${type}`;
    card.style.animationDelay = `${index * 0.1}s`;
    card.id = `result-${result.ruleId}`;

    // Severity badge colors
    const severityColors = {
      low:      { bg: "#22c55e20", text: "#4ade80", label: "Low" },
      moderate: { bg: "#eab30820", text: "#facc15", label: "Moderate" },
      high:     { bg: "#f9731620", text: "#fb923c", label: "High" },
      critical: { bg: "#ef444420", text: "#f87171", label: "Critical" },
    };
    const sev = severityColors[result.severity] || severityColors.moderate;

    // Confidence ring color
    const confColor =
      result.confidence === 100 ? "#4ade80" :
      result.confidence >= 75   ? "#facc15" : "#fb923c";

    card.innerHTML = `
      <!-- Card Header -->
      <div class="result-card__header">
        <div class="result-card__title-row">
          <h3 class="result-card__disease">${result.disease}</h3>
          <span class="severity-badge" style="background:${sev.bg};color:${sev.text}">
            ${sev.label}
          </span>
        </div>
        <div class="result-card__meta">
          <span class="rule-id">Rule ${result.ruleId}</span>
          <span class="confidence-pill" style="background:${confColor}20;color:${confColor}">
            ${result.confidence}% Match
          </span>
        </div>
      </div>

      <!-- Confidence Bar -->
      <div class="confidence-bar">
        <div class="confidence-bar__track">
          <div class="confidence-bar__fill" style="width:${result.confidence}%;background:${confColor}"></div>
        </div>
      </div>

      <!-- Description -->
      <p class="result-card__desc">${result.description}</p>

      <!-- Matched / Unmatched Symptoms -->
      <div class="result-card__symptoms">
        <div class="symptom-list symptom-list--matched">
          <h4>✔ Matched Symptoms</h4>
          <div class="symptom-tags">
            ${result.matchedSymptoms.map((id) => `<span class="tag tag--matched">${symptomNameMap[id] || id}</span>`).join("")}
          </div>
        </div>
        ${result.unmatchedSymptoms.length
          ? `<div class="symptom-list symptom-list--unmatched">
               <h4>✘ Missing Symptoms</h4>
               <div class="symptom-tags">
                 ${result.unmatchedSymptoms.map((id) => `<span class="tag tag--unmatched">${symptomNameMap[id] || id}</span>`).join("")}
               </div>
             </div>`
          : ""
        }
      </div>

      <!-- Precautions -->
      <div class="result-card__precautions">
        <h4>🛡️ Recommended Precautions</h4>
        <ul>
          ${result.precautions.map((p) => `<li>${p}</li>`).join("")}
        </ul>
      </div>
    `;

    return card;
  }

  // ═══════════════════════════════════════════════════════════════════════════
  //  INIT
  // ═══════════════════════════════════════════════════════════════════════════

  renderSymptoms();
  updateSelectedCount();
})();
