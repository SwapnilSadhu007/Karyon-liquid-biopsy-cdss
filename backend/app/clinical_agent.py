import os
import pickle
import numpy as np
import faiss
from typing import List, Dict, Any
from sentence_transformers import SentenceTransformer

BACKEND_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VECTOR_DIR = os.path.join(BACKEND_ROOT, "vector_store")

embedder = SentenceTransformer("all-MiniLM-L6-v2")
faiss_index = faiss.read_index(os.path.join(VECTOR_DIR, "guidelines.faiss"))
with open(os.path.join(VECTOR_DIR, "guidelines_meta.pkl"), "rb") as pf:
    kb_metadata = pickle.load(pf)

def retrieve_rag_guidelines(organs: List[str], top_k: int = 1) -> List[Dict[str, Any]]:
    retrieved, seen = [], set()
    for organ in organs:
        q = f"Confirmatory diagnostic imaging biopsy and biomarker workup protocol for {organ} cancer"
        q_vec = np.array(embedder.encode([q], normalize_embeddings=True), dtype="float32")
        scores, indices = faiss_index.search(q_vec, top_k)
        for idx, score in zip(indices[0], scores[0]):
            item = kb_metadata[int(idx)]
            if item["source_file"] not in seen and score > 0.25:
                seen.add(item["source_file"])
                retrieved.append({
                    "organ_site": item["organ_site"],
                    "citation_source": item["source_file"],
                    "similarity": round(float(score), 4),
                    "protocol": item["text"]
                })
    return retrieved

def generate_clinician_brief(stage1: Dict[str, Any], stage2: Dict[str, Any], age: int, sex: str) -> Dict[str, Any]:
    disclaimer = (
        "MANDATORY RESEARCH & CLINICAL DISCLAIMER: Investigational liquid biopsy AI decision-support "
        "prototype trained on retrospective serum miRNA cohorts (NCBI GEO). Not an FDA-cleared diagnostic "
        "device. All findings require physician correlation and standard clinical confirmation."
    )
    if stage1["cancer_signal"] == 1:
        top1, top2 = stage2["top1_organ"], stage2["top2_organ"]
        guidelines = retrieve_rag_guidelines([top1, top2], top_k=1)
        summary = (
            f"Stage 1 liquid biopsy detected a {stage1['risk_tier']} circulating miRNA signature "
            f"({stage1['probability_pct']}% vs. {stage1['threshold_pct']}% high-specificity cutoff) in a "
            f"{age}-year-old {sex} patient. Prioritize targeted diagnostic workup for {top1} "
            f"({stage2['top1_probability_pct']}%), with {top2} ({stage2['top2_probability_pct']}%) as secondary differential."
        )
    else:
        guidelines = []
        summary = (
            f"Negative circulating tumor miRNA signal ({stage1['probability_pct']}% vs. "
            f"{stage1['threshold_pct']}% cutoff) in a {age}-year-old {sex} patient "
            f"(97.56% cohort specificity). Continue routine annual preventive screening."
        )

    return {"summary": summary, "guidelines": guidelines, "disclaimer": disclaimer}
