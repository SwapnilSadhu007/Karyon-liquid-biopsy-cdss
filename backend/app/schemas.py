from typing import Dict, List, Optional, Any
from pydantic import BaseModel

class BiomarkerContribution(BaseModel):
    probe_id: str
    mirna_name: str
    label: str
    shap_impact: float
    direction: str

class SimulationControl(BaseModel):
    probe_id: str
    mirna_name: str
    label: str
    current_value: float
    shap_impact: float

class SimulationRequest(BaseModel):
    sample_id: str = "Simulated_Patient"
    age: int = 62
    sex: str = "Male"
    base_expression: Dict[str, float]
    modified_biomarkers: Dict[str, float]

class AnalysisResponse(BaseModel):
    patient_metadata: Dict[str, Any]
    stage1: Dict[str, Any]
    stage2: Dict[str, Any]
    simulation_controls: List[SimulationControl]
    raw_expression: Dict[str, float]
    clinician_brief: Dict[str, Any]
