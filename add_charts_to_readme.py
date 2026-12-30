import os

ROOT = r"C:\Users\USER\liquid-biopsy-mced-cdss"

readme_lines = [
    "# Liquid Biopsy Multi-Cancer Early Detection (MCED) & Clinical Decision-Support System",
    "",
    "Full-stack bioinformatics, two-stage machine learning, SHAP explainability, and RAG clinical workflow system for non-invasive pan-cancer screening (`cancer_signal`) and 13-organ tissue-of-origin localization (`tissue_of_origin`) from circulating serum microRNAs (**NCBI GEO: GSE106817, GSE113486, GSE112264** | Platform `GPL21263`).",
    "",
    "## Benchmark Results (Held-Out Test Cohort)",
    "| Stage / Task | Model | Key Metrics |",
    "| :--- | :--- | :--- |",
    "| **Stage 1: Binary Cancer Screening** | LightGBM + L1 Biomarker Selection | **0.9986 AUROC** • **0.9989 AUPRC** • **98.27% Sens @ 98.08% Spec** |",
    "| **Stage 2: 13-Organ Tissue Localization** | LightGBM (Confirmed Cancers) | **81.41% Top-1 Accuracy** • **91.93% Top-2 Localization Accuracy** |",
    "",
    "## Model Evaluation Artifacts",
    "",
    "### Stage 1: Pan-Cancer Screening ROC & Precision-Recall Curves",
    "![Stage 1 ROC and Precision-Recall Curves](outputs/stage1_roc_and_pr_curves.png)",
    "",
    "### Stage 2: 13-Organ Tissue-of-Origin Normalized Confusion Matrix",
    "![Stage 2 Tissue-of-Origin Confusion Matrix](outputs/stage2_too_confusion_matrix.png)",
    "",
    "### Global SHAP Biomarker Summary (Top Circulating miRNAs)",
    "![Stage 1 Global SHAP Beeswarm Plot](outputs/stage1_global_shap_beeswarm.png)",
    "",
    "## Repository Structure",
    "```text",
    "liquid-biopsy-mced-cdss/",
    "├── data/",
    "│   └── sample_patients/      # 18 held-out standalone CSV/JSON digital blood samples",
    "├── notebooks/                # End-to-end Phase 1-6 Jupyter Notebooks (.ipynb)",
    "├── backend/",
    "│   ├── app/",
    "│   │   ├── main.py           # FastAPI routes (/api/analyze-sample, /api/simulate-biomarkers)",
    "│   │   ├── ml_engine.py      # Stage 1, Stage 2 & SHAP TreeExplainer inference",
    "│   │   ├── clinical_agent.py # FAISS RAG retrieval & structured clinician brief generator",
    "│   │   └── schemas.py        # Pydantic request/response models",
    "│   ├── models/               # Serialized Stage 1 & Stage 2 .joblib bundles",
    "│   ├── guidelines_kb/        # 13 NCCN/ESMO-aligned diagnostic workup markdown protocols",
    "│   └── vector_store/         # FAISS index (all-MiniLM-L6-v2 embeddings)",
    "├── frontend/                 # React + Vite + Tailwind CSS + Recharts hospital dashboard",
    "├── outputs/                  # Thesis ROC/PR curves, confusion matrix & global SHAP beeswarm plots",
    "└── Dockerfile                # Containerized deployment for Render / Hugging Face Spaces",
    "```",
    "",
    "## Live Deployment Guide",
    "1. **Backend (Hugging Face Spaces / Render):** Deploy directly from this GitHub repo using the root `Dockerfile`.",
    "2. **Frontend (Vercel / Netlify):** Import `frontend/` as the root directory and set environment variable `VITE_API_URL=https://your-backend-url`.",
]

with open(os.path.join(ROOT, "README.md"), "w", encoding="utf-8") as f:
    f.write("\n".join(readme_lines) + "\n")

print("Updated README.md with embedded ROC, Confusion Matrix, and SHAP Beeswarm images!")
