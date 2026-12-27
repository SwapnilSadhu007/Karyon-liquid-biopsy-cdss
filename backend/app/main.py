import os
import io
import json
import pandas as pd
from typing import Optional
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from .schemas import SimulationRequest, AnalysisResponse
from .ml_engine import all_features, run_ml_and_shap
from .clinical_agent import generate_clinician_brief

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DEMO_DIR = os.path.join(REPO_ROOT, "data", "sample_patients")

app = FastAPI(title="Karyon — Multi-Cancer Liquid Biopsy & Clinical Decision-Support API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "karyon-liquid-biopsy-cdss"}

@app.get("/api/sample-patients")
def list_sample_patients():
    if not os.path.exists(DEMO_DIR):
        return {"samples": []}
    files = sorted([
        f for f in os.listdir(DEMO_DIR)
        if f.endswith((".csv", ".json")) and f != "ground_truth_manifest.csv"
    ])
    return {"samples": files}

@app.post("/api/analyze-sample", response_model=AnalysisResponse)
async def analyze_sample(
    sample_filename: Optional[str] = Form(None),
    age: int = Form(62),
    sex: str = Form("Male"),
    file: Optional[UploadFile] = File(None)
):
    X_row, sample_id = None, "Custom_Sample"
    if file is not None:
        raw = await file.read()
        if file.filename.endswith(".csv"):
            df_in = pd.read_csv(io.BytesIO(raw), index_col=0)
            sample_id = str(df_in.index[0])
            X_row = df_in.reindex(columns=all_features)
        elif file.filename.endswith(".json"):
            payload = json.loads(raw.decode("utf-8"))
            sample_id = payload.get("sample_id", file.filename)
            X_row = pd.DataFrame([payload.get("mirna_expression", payload)]).reindex(columns=all_features)
        else:
            raise HTTPException(status_code=400, detail="Upload a .csv or .json file.")
    elif sample_filename:
        fpath = os.path.join(DEMO_DIR, sample_filename)
        if not os.path.exists(fpath):
            raise HTTPException(status_code=404, detail="Sample file not found.")
        if sample_filename.endswith(".csv"):
            df_in = pd.read_csv(fpath, index_col=0)
            sample_id = str(df_in.index[0])
            X_row = df_in.reindex(columns=all_features)
        else:
            with open(fpath, "r", encoding="utf-8") as jf:
                payload = json.load(jf)
            sample_id = payload.get("sample_id", sample_filename)
            X_row = pd.DataFrame([payload.get("mirna_expression", payload)]).reindex(columns=all_features)
    else:
        raise HTTPException(status_code=400, detail="Provide sample_filename or file.")

    ml_out = run_ml_and_shap(X_row)
    brief = generate_clinician_brief(ml_out["stage1"], ml_out["stage2"], age=age, sex=sex)
    return {
        "patient_metadata": {"sample_id": sample_id, "age": age, "sex": sex},
        **ml_out,
        "clinician_brief": brief
    }

@app.post("/api/simulate-biomarkers", response_model=AnalysisResponse)
def simulate_biomarkers(req: SimulationRequest):
    updated = dict(req.base_expression)
    updated.update(req.modified_biomarkers)
    X_sim = pd.DataFrame([updated]).reindex(columns=all_features)
    ml_out = run_ml_and_shap(X_sim)
    brief = generate_clinician_brief(ml_out["stage1"], ml_out["stage2"], age=req.age, sex=req.sex)
    return {
        "patient_metadata": {"sample_id": f"{req.sample_id} (Simulated)", "age": req.age, "sex": req.sex},
        **ml_out,
        "clinician_brief": brief
    }
