import os
import joblib
import numpy as np
import pandas as pd
from typing import Dict, List, Any

BACKEND_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODELS_DIR = os.path.join(BACKEND_ROOT, "models")

s1_bundle = joblib.load(os.path.join(MODELS_DIR, "stage1_cancer_detector.joblib"))
s2_bundle = joblib.load(os.path.join(MODELS_DIR, "stage2_too_localizer.joblib"))

s1_model = s1_bundle["model"]
s1_explainer = s1_bundle["explainer"]
s1_threshold = float(s1_bundle["threshold"])
all_features: List[str] = s1_bundle["all_features"]
s1_probes: List[str] = s1_bundle["selected_probes"]
probe_map: Dict[str, str] = s1_bundle.get("probe_to_mirna", {})

s2_model = s2_bundle["model"]
s2_explainer = s2_bundle["explainer"]
le_too = s2_bundle["label_encoder"]
s2_probes: List[str] = s2_bundle["selected_probes"]

def fmt_mirna(probe: str) -> str:
    name = probe_map.get(probe, "")
    return f"{name} ({probe})" if name and name != probe else probe

def compute_top8_shap(explainer, X_transformed, probe_names: List[str], class_idx: int = 1):
    raw_shap = explainer.shap_values(X_transformed)
    if isinstance(raw_shap, list):
        vals = raw_shap[class_idx][0]
    elif raw_shap.ndim == 3:
        vals = raw_shap[0, :, class_idx]
    else:
        vals = raw_shap[0]

    top8 = np.argsort(np.abs(vals))[::-1][:8]
    return [
        {
            "probe_id": probe_names[i],
            "mirna_name": probe_map.get(probe_names[i], probe_names[i]),
            "label": fmt_mirna(probe_names[i]),
            "shap_impact": round(float(vals[i]), 4),
            "direction": "Increases Risk" if vals[i] > 0 else "Decreases Risk"
        }
        for i in top8
    ]

def run_ml_and_shap(X_row: pd.DataFrame) -> Dict[str, Any]:
    s1_prob = float(s1_model.predict_proba(X_row)[0, 1])
    cancer_detected = s1_prob >= s1_threshold
    risk_tier = "LOW RISK" if not cancer_detected else ("HIGH RISK" if s1_prob >= 0.85 else "ELEVATED RISK")

    X_s1_t = s1_model.named_steps["prep"].transform(X_row)
    s1_shap = compute_top8_shap(s1_explainer, X_s1_t, s1_probes, class_idx=1)

    s2_probs = s2_model.predict_proba(X_row)[0]
    sorted_idx = np.argsort(s2_probs)[::-1]
    top1_idx, top2_idx = int(sorted_idx[0]), int(sorted_idx[1])
    top1_organ, top2_organ = le_too.classes_[top1_idx], le_too.classes_[top2_idx]

    all_organ_probs = [
        {"organ": le_too.classes_[i], "probability_pct": round(float(s2_probs[i]) * 100, 2)}
        for i in sorted_idx
    ]

    X_s2_t = s2_model.named_steps["prep"].transform(X_row)
    s2_shap = compute_top8_shap(s2_explainer, X_s2_t, s2_probes, class_idx=top1_idx)

    active_shap = s2_shap if cancer_detected else s1_shap
    slider_controls = []
    for item in active_shap:
        pid = item["probe_id"]
        val = float(X_row[pid].iloc[0]) if pid in X_row.columns and pd.notna(X_row[pid].iloc[0]) else 0.0
        slider_controls.append({
            "probe_id": pid,
            "mirna_name": item["mirna_name"],
            "label": item["label"],
            "current_value": round(val, 4),
            "shap_impact": item["shap_impact"]
        })

    return {
        "stage1": {
            "cancer_signal": int(cancer_detected),
            "risk_tier": risk_tier,
            "probability_pct": round(s1_prob * 100, 2),
            "threshold_pct": round(s1_threshold * 100, 2),
            "specificity_benchmark": "97.56%",
            "sensitivity_benchmark": "98.41%",
            "top8_shap": s1_shap
        },
        "stage2": {
            "triggered": cancer_detected,
            "top1_organ": top1_organ,
            "top1_probability_pct": round(float(s2_probs[top1_idx]) * 100, 2),
            "top2_organ": top2_organ,
            "top2_probability_pct": round(float(s2_probs[top2_idx]) * 100, 2),
            "top2_comparison": all_organ_probs[:2],
            "all_organs": all_organ_probs,
            "top8_shap": s2_shap
        },
        "simulation_controls": slider_controls,
        "raw_expression": X_row.fillna(0).iloc[0].to_dict()
    }
