// ============================================================================
// INFERENCE ENGINE — Medical Diagnosis Expert System
// ============================================================================
// Implements forward-chaining rule-based reasoning.
// Evaluates every rule in the knowledge base against the user's symptoms
// and returns ranked diagnoses with confidence scores.
// ============================================================================

class InferenceEngine {
    /**
     * @param {Array} rules — the RULES array from knowledge_base.js
     */
    constructor(rules) {
        this.rules = rules;
    }

    // ─── Core Diagnosis Method ───────────────────────────────────────────

    /**
     * Evaluate all rules against the selected symptoms.
     *
     * @param {string[]} selectedSymptomIds — IDs of symptoms the user selected
     * @returns {{ confirmed: Array, possible: Array }}
     *   - confirmed: rules where ALL conditions are met  (confidence = 100 %)
     *   - possible:  rules where ≥ 50 % of conditions are met but not all
     *   Both arrays are sorted by confidence descending.
     */
    diagnose(selectedSymptomIds) {
        if (!selectedSymptomIds || selectedSymptomIds.length === 0) {
            return { confirmed: [], possible: [] };
        }

        const selectedSet = new Set(selectedSymptomIds);
        const confirmed = [];
        const possible = [];

        for (const rule of this.rules) {
            const matched = this.getMatchedSymptoms(rule, selectedSet);
            const unmatched = this.getUnmatchedSymptoms(rule, selectedSet);
            const confidence = matched.length / rule.conditions.length;

            if (confidence === 1) {
                // ── Rule FIRES — all conditions satisfied ──────────────────
                confirmed.push(this._buildResult(rule, matched, unmatched, confidence));
            } else if (confidence >= 0.5) {
                // ── Partial match — worth mentioning ───────────────────────
                possible.push(this._buildResult(rule, matched, unmatched, confidence));
            }
        }

        // Sort each group by confidence (desc), then alphabetically by disease
        const sortFn = (a, b) =>
            b.confidence - a.confidence || a.disease.localeCompare(b.disease);

        confirmed.sort(sortFn);
        possible.sort(sortFn);

        return { confirmed, possible };
    }

    // ─── Helper Methods ──────────────────────────────────────────────────

    /**
     * Return the subset of rule conditions that ARE in the selected set.
     */
    getMatchedSymptoms(rule, selectedSet) {
        return rule.conditions.filter((id) => selectedSet.has(id));
    }

    /**
     * Return the subset of rule conditions that are NOT in the selected set.
     */
    getUnmatchedSymptoms(rule, selectedSet) {
        return rule.conditions.filter((id) => !selectedSet.has(id));
    }

    /**
     * Build a structured result object for a single evaluated rule.
     */
    _buildResult(rule, matched, unmatched, confidence) {
        return {
            ruleId: rule.id,
            disease: rule.disease,
            severity: rule.severity,
            description: rule.description,
            precautions: rule.precautions,
            confidence: Math.round(confidence * 100),
            matchedSymptoms: matched,
            unmatchedSymptoms: unmatched,
            totalConditions: rule.conditions.length,
        };
    }
}
