# Karyon â€” Multi-Cancer Liquid Biopsy & Clinical Decision-Support System

Full-stack bioinformatics, two-stage machine learning, SHAP explainability, and RAG clinical workflow system for non-invasive pan-cancer screening (`cancer_signal`) and 13-organ tissue-of-origin localization (`tissue_of_origin`) from circulating serum microRNAs (**NCBI GEO: GSE106817, GSE113486, GSE112264** | Platform `GPL21263`).

## Benchmark Results (Held-Out Test Cohort)
| Stage / Task | Model | Key Metrics |
| :--- | :--- | :--- |
| **Stage 1: Binary Cancer Screening** | LightGBM + L1 Biomarker Selection | **0.9986 AUROC** â€¢ **0.9989 AUPRC** â€¢ **98.27% Sens @ 98.08% Spec** |
| **Stage 2: 13-Organ Tissue Localization** | LightGBM (Confirmed Cancers) | **81.41% Top-1 Accuracy** â€¢ **91.93% Top-2 Localization Accuracy** |

## Complete Tech Stack

| Architectural Layer | Technologies & Libraries |
| :--- | :--- |
| **Bioinformatics & Data Engineering** | Python 3.11, Pandas, NumPy, GEOparse (GSE106817, GSE113486, GSE112264, GPL21263 probe mapping) |

## Model Evaluation Artifacts

### Stage 1: Pan-Cancer Screening ROC & Precision-Recall Curves
![Stage 1 ROC and Precision-Recall Curves](outputs/stage1_roc_and_pr_curves.png)

### Stage 2: 13-Organ Tissue-of-Origin Normalized Confusion Matrix
![Stage 2 Tissue-of-Origin Confusion Matrix](outputs/stage2_too_confusion_matrix.png)

### Global SHAP Biomarker Summary (Top Circulating miRNAs)
![Stage 1 Global SHAP Beeswarm Plot](outputs/stage1_global_shap_beeswarm.png)

## Repository Structure
```text
karyon-liquid-biopsy-cdss/
|-- data/
|   +-- sample_patients/      # 18 held-out standalone CSV/JSON digital blood samples
|-- notebooks/                # End-to-end Phase 1-6 Jupyter Notebooks (.ipynb)
|-- backend/
|   |-- app/
|   |   |-- main.py           # FastAPI routes (/api/analyze-sample, /api/simulate-biomarkers)
|   |   |-- ml_engine.py      # Stage 1, Stage 2 & SHAP TreeExplainer inference
|   |   |-- clinical_agent.py # FAISS RAG retrieval & structured clinician brief generator
|   |   +-- schemas.py        # Pydantic request/response models
|   |-- models/               # Serialized Stage 1 & Stage 2 .joblib bundles
|   |-- guidelines_kb/        # 13 NCCN/ESMO-aligned diagnostic workup markdown protocols
|   +-- vector_store/         # FAISS index (all-MiniLM-L6-v2 embeddings)
|-- frontend/                 # React + Vite + Tailwind CSS + Recharts hospital dashboard
|-- outputs/                  # Thesis ROC/PR curves, confusion matrix & global SHAP beeswarm plots
+-- Dockerfile                # Containerized deployment for Render / Hugging Face Spaces
```text
karyon-liquid-biopsy-cdss/
â”œâ”€â”€ data/
â”‚   â””â”€â”€ sample_patients/      # 18 held-out standalone CSV/JSON digital blood samples
â”œâ”€â”€ notebooks/                # End-to-end Phase 1-6 Jupyter Notebooks (.ipynb)
â”œâ”€â”€ backend/
â”‚   â”œâ”€â”€ app/
â”‚   â”‚   â”œâ”€â”€ main.py           # FastAPI routes (/api/analyze-sample, /api/simulate-biomarkers)
â”‚   â”‚   â”œâ”€â”€ ml_engine.py      # Stage 1, Stage 2 & SHAP TreeExplainer inference
â”‚   â”‚   â”œâ”€â”€ clinical_agent.py # FAISS RAG retrieval & structured clinician brief generator
â”‚   â”‚   â””â”€â”€ schemas.py        # Pydantic request/response models
â”‚   â”œâ”€â”€ models/               # Serialized Stage 1 & Stage 2 .joblib bundles
â”‚   â”œâ”€â”€ guidelines_kb/        # 13 NCCN/ESMO-aligned diagnostic workup markdown protocols
â”‚   â””â”€â”€ vector_store/         # FAISS index (all-MiniLM-L6-v2 embeddings)
â”œâ”€â”€ frontend/                 # React + Vite + Tailwind CSS + Recharts hospital dashboard
â”œâ”€â”€ outputs/                  # Thesis ROC/PR curves, confusion matrix & global SHAP beeswarm plots
â””â”€â”€ Dockerfile                # Containerized deployment for Render / Hugging Face Spaces
```

## Live Deployment Guide
1. **Backend (Hugging Face Spaces / Render):** Deploy directly from this GitHub repo using the root `Dockerfile`.
2. **Frontend (Vercel / Netlify):** Import `frontend/` as the root directory and set environment variable `VITE_API_URL=https://your-backend-url`.

