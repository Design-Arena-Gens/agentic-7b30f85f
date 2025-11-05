import type { Slide } from "@/components/Slideshow";

export const slides: Slide[] = [
  {
    id: "cover",
    kicker: "Overview",
    title: "AI in Medicine",
    subtitle: "From diagnosis to discovery ? opportunities and guardrails",
    bullets: [
      "Clinical decision support and image interpretation",
      "Drug discovery, trial design, and genomics",
      "Operational efficiency across the care pathway",
      "Safety, bias, privacy, and regulation"
    ]
  },
  {
    id: "why-now",
    kicker: "Context",
    title: "Why now?",
    bullets: [
      "Mature deep learning for perception tasks (radiology, pathology)",
      "Foundation/LLM models enable text, code, and multimodal reasoning",
      "Compute + datasets + cloud-native pipelines accelerate iteration",
      "Regulatory pathways (FDA SaMD, EU AI Act) are clarifying"
    ]
  },
  {
    id: "imaging",
    kicker: "Applications",
    title: "Medical imaging and diagnostics",
    bullets: [
      "Detection, triage, and quantification (CT, MR, X-ray, ultrasound)",
      "Breast cancer screening: improved sensitivity with AI-assisted reads",
      "Retinal disease screening at point-of-care",
      "Workflow: prioritization, quality control, measurements"
    ],
    cite: [
      { label: "HLT: Mammography AI reader studies", url: "https://doi.org/10.1056/NEJMoa2305491" },
      { label: "IDx-DR autonomous diabetic retinopathy", url: "https://www.fda.gov/medical-devices/recently-approved-devices/idx-dr-de-novo-classification-request" }
    ]
  },
  {
    id: "pathology",
    kicker: "Applications",
    title: "Digital pathology",
    bullets: [
      "Whole-slide image analysis for grading and prognostics",
      "Tumor-infiltrating lymphocytes, mitosis, and subtyping",
      "Companion diagnostics and biomarker prediction from H&E"
    ],
    cite: [
      { label: "PathAI overview", url: "https://www.pathai.com/" }
    ]
  },
  {
    id: "nlp-ehr",
    kicker: "Applications",
    title: "NLP on EHR and clinical text",
    bullets: [
      "Summarization, charting assistance, and ambient scribe",
      "Cohort discovery and phenotyping for research",
      "Entity extraction for registries and quality measures",
      "Safety: retrieval-augmented generation with grounded references"
    ],
    cite: [
      { label: "Ambient clinical documentation", url: "https://www.nuance.com/healthcare/ambient-clinical-intelligence.html" }
    ]
  },
  {
    id: "genomics",
    kicker: "Applications",
    title: "Genomics and precision medicine",
    bullets: [
      "Variant calling, annotation, and pathogenicity prediction",
      "Polygenic risk scores and rare disease diagnosis",
      "Protein structure prediction and design assistance"
    ],
    cite: [
      { label: "AlphaFold", url: "https://www.nature.com/articles/s41586-021-03819-2" }
    ]
  },
  {
    id: "drug-discovery",
    kicker: "Applications",
    title: "Drug discovery and trials",
    bullets: [
      "Target identification and de novo molecule design",
      "Synthetic route planning and lab automation",
      "Trial site selection, enrollment prediction, adaptive design"
    ],
    cite: [
      { label: "AI in drug discovery review", url: "https://www.nature.com/articles/s41573-021-00232-7" }
    ]
  },
  {
    id: "ops",
    kicker: "Applications",
    title: "Operations and population health",
    bullets: [
      "Capacity forecasting and staffing optimization",
      "Patient flow, readmission risk, sepsis alerts",
      "Supply chain, revenue cycle, and denial management"
    ]
  },
  {
    id: "benefits",
    kicker: "Impact",
    title: "Benefits when done right",
    bullets: [
      "Earlier detection and more consistent reads",
      "Reduced documentation burden and burnout",
      "More equitable access via scalable triage",
      "Lower costs through automation and waste reduction"
    ]
  },
  {
    id: "risks",
    kicker: "Risks",
    title: "Key risks and failure modes",
    bullets: [
      "Bias and performance drift across subgroups and sites",
      "Hallucinations and overconfidence in generative models",
      "Data leakage, privacy violations, and security threats",
      "Automation bias; deskilling without proper oversight"
    ],
    cite: [
      { label: "Bias in medical AI", url: "https://www.nature.com/articles/s41746-020-0288-5" }
    ]
  },
  {
    id: "safety",
    kicker: "Safety",
    title: "Safety and governance",
    bullets: [
      "Model cards, data sheets, and intended use",
      "Prospective evaluation and silent mode trials",
      "Human-in-the-loop with override and explanation",
      "Monitoring for drift, incidents, and recalls"
    ]
  },
  {
    id: "regulatory",
    kicker: "Regulation",
    title: "Regulatory landscape",
    bullets: [
      "FDA: SaMD, 510(k)/De Novo/PMA; PCCP for learning updates",
      "EU AI Act: risk tiers, conformity assessment, transparency",
      "HIPAA/BAA, ISO 13485, IEC 62304 for quality systems"
    ],
    cite: [
      { label: "FDA SaMD guidance", url: "https://www.fda.gov/medical-devices/software-medical-device-samd" },
      { label: "EU AI Act", url: "https://artificialintelligenceact.eu/" }
    ]
  },
  {
    id: "evaluation",
    kicker: "Practice",
    title: "Evaluation and metrics",
    bullets: [
      "Discrimination (AUROC, AUPRC), calibration, clinical utility",
      "Subgroup analysis; site/time external validation",
      "Task-oriented eval for LLMs with retrieval and tool use"
    ]
  },
  {
    id: "deployment",
    kicker: "Practice",
    title: "Deployment considerations",
    bullets: [
      "Integration with PACS/EHR and clinical workflow",
      "Alert fatigue mitigation and UI usability",
      "Audit trails, privacy, and minimum necessary data",
      "Change management, training, and feedback loops"
    ]
  },
  {
    id: "future",
    kicker: "Outlook",
    title: "What?s next?",
    bullets: [
      "Multimodal agents combining images, text, waveforms",
      "On-device inference at the edge (ICUs, wearables)",
      "Self-supervised learning with vast unlabeled data",
      "Learning health systems with continuous improvement"
    ]
  },
  {
    id: "references",
    kicker: "Appendix",
    title: "Select references",
    bullets: [
      "Systematic reviews in radiology, oncology, cardiology",
      "Papers on fairness, robustness, and generalization",
      "Guidance from FDA, IMDRF, WHO, EU AI Act"
    ],
    cite: [
      { label: "WHO: Ethics and governance of AI for health", url: "https://www.who.int/publications/i/item/9789240029200" },
      { label: "IMDRF SaMD", url: "http://www.imdrf.org/workitems/wi-samd.asp" }
    ]
  }
];
