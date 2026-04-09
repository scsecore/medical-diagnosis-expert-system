// ============================================================================
// KNOWLEDGE BASE — Medical Diagnosis Expert System
// ============================================================================
// Contains all domain knowledge: symptoms, diagnostic rules, and precautions.
// This is the "brain" of the expert system.
// ============================================================================

/**
 * SYMPTOM CATALOG
 * Each symptom has an id, human-readable name, and a category for UI grouping.
 */
const SYMPTOMS = [
  // ── General ────────────────────────────────────────────────────────────
  { id: "fever",           name: "Fever",                 category: "General" },
  { id: "fatigue",         name: "Fatigue",               category: "General" },
  { id: "chills",          name: "Chills",                category: "General" },
  { id: "sweating",        name: "Excessive Sweating",    category: "General" },
  { id: "weight_loss",     name: "Weight Loss",           category: "General" },

  // ── Respiratory ────────────────────────────────────────────────────────
  { id: "cough",           name: "Cough",                 category: "Respiratory" },
  { id: "sore_throat",     name: "Sore Throat",           category: "Respiratory" },
  { id: "runny_nose",      name: "Runny Nose",            category: "Respiratory" },
  { id: "shortness_breath",name: "Shortness of Breath",   category: "Respiratory" },
  { id: "chest_pain",      name: "Chest Pain",            category: "Respiratory" },
  { id: "sneezing",        name: "Sneezing",              category: "Respiratory" },

  // ── Neurological ──────────────────────────────────────────────────────
  { id: "headache",        name: "Headache",              category: "Neurological" },
  { id: "dizziness",       name: "Dizziness",             category: "Neurological" },
  { id: "loss_of_taste",   name: "Loss of Taste/Smell",   category: "Neurological" },

  // ── Digestive ─────────────────────────────────────────────────────────
  { id: "nausea",          name: "Nausea",                category: "Digestive" },
  { id: "vomiting",        name: "Vomiting",              category: "Digestive" },
  { id: "diarrhea",        name: "Diarrhea",              category: "Digestive" },
  { id: "abdominal_pain",  name: "Abdominal Pain",        category: "Digestive" },

  // ── Musculoskeletal ───────────────────────────────────────────────────
  { id: "body_pain",       name: "Body / Muscle Pain",    category: "Musculoskeletal" },
  { id: "joint_pain",      name: "Joint Pain",            category: "Musculoskeletal" },

  // ── Skin ──────────────────────────────────────────────────────────────
  { id: "rash",            name: "Skin Rash",             category: "Skin" },
  { id: "itching",         name: "Itching",               category: "Skin" },
];

/**
 * DIAGNOSTIC RULES  (IF–THEN knowledge)
 *
 * Each rule encodes:
 *   conditions  — symptom IDs that must ALL be present for the rule to fire
 *   disease     — the diagnosis
 *   severity    — low | moderate | high | critical
 *   description — brief medical description
 *   precautions — recommended actions
 */
const RULES = [
  // ── Rule 1  ─────────────────────────────────────────────────────────
  {
    id: "R1",
    conditions: ["fever", "cough"],
    disease: "Flu (Influenza)",
    severity: "moderate",
    description:
      "Influenza is a viral infection that attacks the respiratory system. It is commonly characterized by fever and persistent cough.",
    precautions: [
      "Rest and stay hydrated",
      "Take over-the-counter fever reducers",
      "Avoid contact with others to prevent spread",
      "Consult a doctor if symptoms worsen",
    ],
  },

  // ── Rule 2  ─────────────────────────────────────────────────────────
  {
    id: "R2",
    conditions: ["headache", "nausea"],
    disease: "Migraine",
    severity: "moderate",
    description:
      "A migraine is an intense headache often accompanied by nausea, vomiting, and sensitivity to light and sound.",
    precautions: [
      "Rest in a quiet, dark room",
      "Apply a cold compress to the forehead",
      "Stay hydrated and avoid trigger foods",
      "Consult a neurologist for recurring episodes",
    ],
  },

  // ── Rule 3  ─────────────────────────────────────────────────────────
  {
    id: "R3",
    conditions: ["fever", "body_pain"],
    disease: "Dengue Fever",
    severity: "high",
    description:
      "Dengue is a mosquito-borne viral disease causing high fever, severe body pain, and in serious cases, hemorrhagic complications.",
    precautions: [
      "Seek immediate medical attention",
      "Stay hydrated with oral rehydration salts",
      "Avoid aspirin and NSAIDs (use paracetamol)",
      "Use mosquito repellent and nets",
      "Monitor platelet count regularly",
    ],
  },

  // ── Rule 4  ─────────────────────────────────────────────────────────
  {
    id: "R4",
    conditions: ["sore_throat", "cough"],
    disease: "Common Cold",
    severity: "low",
    description:
      "The common cold is a mild viral infection of the upper respiratory tract, typically self-limiting.",
    precautions: [
      "Rest and drink warm fluids",
      "Gargle with warm salt water",
      "Use over-the-counter cold remedies",
      "Wash hands frequently to prevent spread",
    ],
  },

  // ── Rule 5  ─────────────────────────────────────────────────────────
  {
    id: "R5",
    conditions: ["fever", "cough", "shortness_breath", "loss_of_taste"],
    disease: "COVID-19",
    severity: "critical",
    description:
      "COVID-19 is a respiratory illness caused by the SARS-CoV-2 virus. It can range from mild to severe, with loss of taste/smell being a hallmark symptom.",
    precautions: [
      "Isolate immediately and get tested",
      "Monitor oxygen saturation levels",
      "Seek emergency care if breathing becomes difficult",
      "Follow local health authority guidelines",
      "Wear a mask around others",
    ],
  },

  // ── Rule 6  ─────────────────────────────────────────────────────────
  {
    id: "R6",
    conditions: ["fever", "chills", "sweating", "headache"],
    disease: "Malaria",
    severity: "high",
    description:
      "Malaria is a life-threatening disease caused by Plasmodium parasites transmitted through mosquito bites, characterized by cyclic fevers and chills.",
    precautions: [
      "Seek immediate medical treatment",
      "Take prescribed antimalarial medication",
      "Use insecticide-treated bed nets",
      "Eliminate standing water near living areas",
    ],
  },

  // ── Rule 7  ─────────────────────────────────────────────────────────
  {
    id: "R7",
    conditions: ["fever", "cough", "chest_pain", "shortness_breath"],
    disease: "Pneumonia",
    severity: "high",
    description:
      "Pneumonia is an infection that inflames the air sacs in the lungs, which may fill with fluid, causing cough with phlegm, fever, and difficulty breathing.",
    precautions: [
      "Consult a doctor immediately",
      "Complete the full course of prescribed antibiotics",
      "Rest and stay well-hydrated",
      "Avoid smoking and polluted environments",
      "Get a follow-up chest X-ray",
    ],
  },

  // ── Rule 8  ─────────────────────────────────────────────────────────
  {
    id: "R8",
    conditions: ["nausea", "vomiting", "diarrhea", "abdominal_pain"],
    disease: "Gastroenteritis",
    severity: "moderate",
    description:
      "Gastroenteritis is inflammation of the stomach and intestines, typically caused by viral or bacterial infection, leading to vomiting and diarrhea.",
    precautions: [
      "Stay hydrated with oral rehydration solutions",
      "Eat bland, easily digestible foods (BRAT diet)",
      "Avoid dairy, caffeine, and fatty foods",
      "Consult a doctor if symptoms persist beyond 48 hours",
    ],
  },

  // ── Rule 9  ─────────────────────────────────────────────────────────
  {
    id: "R9",
    conditions: ["fever", "abdominal_pain", "fatigue", "headache"],
    disease: "Typhoid Fever",
    severity: "high",
    description:
      "Typhoid fever is a bacterial infection caused by Salmonella typhi, spread through contaminated food and water.",
    precautions: [
      "Seek medical attention for antibiotic treatment",
      "Drink only boiled or purified water",
      "Maintain strict personal hygiene",
      "Get the typhoid vaccine if in endemic areas",
    ],
  },

  // ── Rule 10 ─────────────────────────────────────────────────────────
  {
    id: "R10",
    conditions: ["cough", "chest_pain", "shortness_breath"],
    disease: "Bronchitis",
    severity: "moderate",
    description:
      "Bronchitis is inflammation of the bronchial tubes, often following a cold, causing persistent cough and chest discomfort.",
    precautions: [
      "Avoid smoking and secondhand smoke",
      "Use a humidifier to ease breathing",
      "Take prescribed cough suppressants",
      "Rest and drink plenty of fluids",
    ],
  },

  // ── Rule 11 ─────────────────────────────────────────────────────────
  {
    id: "R11",
    conditions: ["headache", "runny_nose", "sore_throat", "sneezing"],
    disease: "Sinusitis",
    severity: "low",
    description:
      "Sinusitis is inflammation of the sinuses, causing facial pressure, nasal congestion, and headache.",
    precautions: [
      "Use saline nasal spray for congestion",
      "Apply warm compresses to the face",
      "Stay hydrated and rest",
      "Consult a doctor if symptoms last more than 10 days",
    ],
  },

  // ── Rule 12 ─────────────────────────────────────────────────────────
  {
    id: "R12",
    conditions: ["fever", "rash", "itching", "fatigue"],
    disease: "Chickenpox",
    severity: "moderate",
    description:
      "Chickenpox is a highly contagious viral disease causing an itchy, blister-like rash on the skin.",
    precautions: [
      "Avoid scratching to prevent scarring",
      "Use calamine lotion for itch relief",
      "Stay isolated until all blisters have crusted",
      "Take antihistamines for itching if needed",
    ],
  },

  // ── Rule 13 ─────────────────────────────────────────────────────────
  {
    id: "R13",
    conditions: ["fever", "joint_pain", "rash"],
    disease: "Chikungunya",
    severity: "high",
    description:
      "Chikungunya is a mosquito-borne viral disease causing fever and severe joint pain, sometimes with a rash.",
    precautions: [
      "Rest and drink plenty of fluids",
      "Use paracetamol for pain and fever",
      "Avoid mosquito bites to prevent spreading",
      "Consult a doctor for joint pain management",
    ],
  },

  // ── Rule 14 ─────────────────────────────────────────────────────────
  {
    id: "R14",
    conditions: ["sore_throat", "fever", "headache", "fatigue"],
    disease: "Strep Throat",
    severity: "moderate",
    description:
      "Strep throat is a bacterial infection causing a severe sore throat, fever, and swollen lymph nodes.",
    precautions: [
      "Complete the full course of antibiotics",
      "Gargle with warm salt water",
      "Rest your voice and stay hydrated",
      "Avoid sharing utensils or drinks",
    ],
  },

  // ── Rule 15 ─────────────────────────────────────────────────────────
  {
    id: "R15",
    conditions: ["fever", "cough", "fatigue", "weight_loss", "chest_pain"],
    disease: "Tuberculosis (TB)",
    severity: "critical",
    description:
      "Tuberculosis is a serious bacterial infection affecting the lungs, characterized by a persistent cough, weight loss, and night sweats.",
    precautions: [
      "Seek immediate medical diagnosis (sputum test, X-ray)",
      "Follow the complete DOTS treatment regimen",
      "Wear a mask and maintain respiratory hygiene",
      "Ensure proper ventilation in living spaces",
      "Notify close contacts for screening",
    ],
  },

  // ── Rule 16 ─────────────────────────────────────────────────────────
  {
    id: "R16",
    conditions: ["headache", "dizziness", "nausea", "fatigue"],
    disease: "Anemia",
    severity: "moderate",
    description:
      "Anemia is a condition where you lack enough healthy red blood cells to carry adequate oxygen to your body's tissues, causing fatigue and dizziness.",
    precautions: [
      "Eat iron-rich foods (spinach, red meat, lentils)",
      "Take iron supplements as prescribed",
      "Get a complete blood count (CBC) test",
      "Consult a doctor for underlying causes",
    ],
  },

  // ── Rule 17 ─────────────────────────────────────────────────────────
  {
    id: "R17",
    conditions: ["runny_nose", "sneezing", "itching", "cough"],
    disease: "Allergic Rhinitis",
    severity: "low",
    description:
      "Allergic rhinitis is an allergic response causing sneezing, runny nose, and itchy eyes, triggered by allergens such as pollen or dust.",
    precautions: [
      "Avoid known allergens",
      "Use antihistamine medications",
      "Keep windows closed during high pollen seasons",
      "Use air purifiers indoors",
    ],
  },
];

/**
 * Derive unique symptom categories for grouped UI display.
 */
const CATEGORIES = [...new Set(SYMPTOMS.map((s) => s.category))];
