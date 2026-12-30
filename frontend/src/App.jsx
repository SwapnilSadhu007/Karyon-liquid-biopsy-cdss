import React, { useState, useEffect } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, ReferenceLine, RadialBarChart, RadialBar, PolarAngleAxis
} from 'recharts';
import { Activity, Upload, Sliders, FileText, Printer, AlertTriangle, CheckCircle2 } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export default function App() {
  const [samples, setSamples] = useState([]);
  const [selectedSample, setSelectedSample] = useState("");
  const [uploadedFile, setUploadedFile] = useState(null);
  const [age, setAge] = useState(64);
  const [sex, setSex] = useState("Male");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [sliderValues, setSliderValues] = useState({});

  useEffect(() => {
    fetch(`${API_BASE}/api/sample-patients`)
      .then(res => res.json())
      .then(data => {
        setSamples(data.samples || []);
        if (data.samples && data.samples.length > 0) {
          setSelectedSample(data.samples[0]);
        }
      })
      .catch(err => console.error("API connection error:", err));
  }, []);

  const analyzeSample = async () => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("age", age);
      formData.append("sex", sex);
      if (uploadedFile) {
        formData.append("file", uploadedFile);
      } else {
        formData.append("sample_filename", selectedSample);
      }

      const res = await fetch(`${API_BASE}/api/analyze-sample`, {
        method: "POST",
        body: formData
      });
      const data = await res.json();
      setResult(data);

      const initSliders = {};
      (data.simulation_controls || []).forEach(b => {
        initSliders[b.probe_id] = b.current_value;
      });
      setSliderValues(initSliders);
    } catch (err) {
      alert("Error connecting to FastAPI backend on port 8000.");
    } finally {
      setLoading(false);
    }
  };

  const runSimulation = async () => {
    if (!result) return;
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/simulate-biomarkers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sample_id: result.patient_metadata.sample_id,
          age,
          sex,
          base_expression: result.raw_expression,
          modified_biomarkers: sliderValues
        })
      });
      const data = await res.json();
      setResult(data);
    } finally {
      setLoading(false);
    }
  };

  const activeShap = result
    ? (result.stage1.cancer_signal === 1 ? result.stage2.top8_shap : result.stage1.top8_shap)
    : [];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hospital Top Header */}
      <header className="bg-slate-900 text-white px-6 py-4 shadow-md flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Activity className="text-rose-400 w-7 h-7" />
          <div>
            <h1 className="text-lg font-bold tracking-tight">Karyon — Multi-Cancer Liquid Biopsy Decision-Support</h1>
            <p className="text-xs text-slate-400">Two-Stage Serum miRNA Engine (LightGBM + SHAP + NCCN/ESMO RAG)</p>
          </div>
        </div>
        {result && (
          <button
            onClick={() => window.print()}
            className="no-print flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-sm px-4 py-2 rounded-lg border border-slate-700"
          >
            <Printer className="w-4 h-4" /> Print Hospital Brief
          </button>
        )}
      </header>

      <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: Patient Intake & Interactive Biomarker Simulator */}
        <div className="no-print lg:col-span-4 space-y-6">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 space-y-4">
            <h2 className="font-semibold text-slate-800 flex items-center gap-2">
              <Upload className="w-4 h-4 text-blue-600" /> 1. Patient Intake Panel
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-slate-600">Age</label>
                <input
                  type="number"
                  value={age}
                  onChange={e => setAge(Number(e.target.value))}
                  className="w-full mt-1 px-3 py-2 border rounded-lg text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600">Biological Sex</label>
                <select
                  value={sex}
                  onChange={e => setSex(e.target.value)}
                  className="w-full mt-1 px-3 py-2 border rounded-lg text-sm"
                >
                  <option>Male</option>
                  <option>Female</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-slate-600">Held-Out Digital Blood Sample</label>
              <select
                value={selectedSample}
                onChange={e => { setSelectedSample(e.target.value); setUploadedFile(null); }}
                className="w-full mt-1 px-3 py-2 border rounded-lg text-sm bg-slate-50"
              >
                {samples.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div className="border-2 border-dashed border-slate-300 rounded-lg p-3 text-center">
              <input
                type="file"
                accept=".csv,.json"
                onChange={e => setUploadedFile(e.target.files[0])}
                className="text-xs text-slate-600 w-full"
              />
              <p className="text-[11px] text-slate-400 mt-1">Or drag-and-drop custom .csv / .json miRNA profile</p>
            </div>

            <button
              onClick={analyzeSample}
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg text-sm transition"
            >
              {loading ? "Running Two-Stage ML + RAG..." : "Run Diagnostic Pipeline"}
            </button>
          </div>

          {/* Interactive Biomarker Simulator */}
          {result && (
            <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="font-semibold text-slate-800 flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-indigo-600" /> 2. Live Biomarker Simulator
                </h2>
              </div>
              <p className="text-xs text-slate-500">Adjust top serum miRNA log2 expression levels to simulate live risk and SHAP recalculations.</p>

              <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                {(result.simulation_controls || []).map(b => (
                  <div key={b.probe_id} className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-700 truncate max-w-[200px]">{b.mirna_name}</span>
                      <span className="font-mono text-indigo-700">{Number(sliderValues[b.probe_id] ?? b.current_value).toFixed(2)}</span>
                    </div>
                    <input
                      type="range"
                      min="-5"
                      max="16"
                      step="0.2"
                      value={sliderValues[b.probe_id] ?? b.current_value}
                      onChange={e => setSliderValues({ ...sliderValues, [b.probe_id]: parseFloat(e.target.value) })}
                      className="w-full mt-1 accent-indigo-600"
                    />
                  </div>
                ))}
              </div>

              <button
                onClick={runSimulation}
                disabled={loading}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 rounded-lg text-sm"
              >
                Recalculate Risk & SHAP
              </button>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Risk Gauge, Top-2 Localization, SHAP Chart, Clinician Brief */}
        <div className="lg:col-span-8 space-y-6">
          {!result ? (
            <div className="bg-white p-12 rounded-xl border border-slate-200 text-center text-slate-500">
              Select a patient blood sample on the left and click <strong>Run Diagnostic Pipeline</strong> to generate the clinical workup report.
            </div>
          ) : (
            <>
              {/* Top Row: Risk Gauge + Top-2 Organ Localization */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* High-Contrast Risk Gauge Card */}
                <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex flex-col items-center">
                  <h3 className="text-sm font-semibold text-slate-700 self-start">Stage 1: Cancer Signal Risk Score</h3>
                  <div className="w-48 h-36">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadialBarChart
                        cx="50%" cy="80%" innerRadius="70%" outerRadius="110%"
                        startAngle={180} endAngle={0}
                        data={[{ value: result.stage1.probability_pct }]}
                      >
                        <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
                        <RadialBar
                          background clockWise dataKey="value" cornerRadius={8}
                          fill={result.stage1.cancer_signal === 1 ? "#e11d48" : "#10b981"}
                        />
                      </RadialBarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="text-center -mt-6">
                    <div className="text-3xl font-extrabold text-slate-900">{result.stage1.probability_pct}%</div>
                    <span className={`inline-flex items-center gap-1 mt-1 px-3 py-1 rounded-full text-xs font-bold ${
                      result.stage1.cancer_signal === 1 ? "bg-rose-100 text-rose-800" : "bg-emerald-100 text-emerald-800"
                    }`}>
                      {result.stage1.cancer_signal === 1 ? <AlertTriangle className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                      {result.stage1.risk_tier} (Cutoff: {result.stage1.threshold_pct}%)
                    </span>
                  </div>
                </div>

                {/* Top-2 Tissue-of-Origin Horizontal Bar Chart */}
                <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
                  <h3 className="text-sm font-semibold text-slate-700 mb-2">Stage 2: Top-2 Tissue-of-Origin Localization</h3>
                  {result.stage1.cancer_signal === 1 ? (
                    <>
                      <div className="w-full h-36">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={result.stage2.top2_comparison} layout="vertical" margin={{ left: 15, right: 25 }}>
                            <XAxis type="number" domain={[0, 100]} hide />
                            <YAxis type="category" dataKey="organ" width={95} tick={{ fontSize: 12, fontWeight: 600 }} />
                            <Tooltip formatter={(v) => `${v}%`} />
                            <Bar dataKey="probability_pct" radius={[0, 6, 6, 0]} barSize={24}>
                              <Cell fill="#2563eb" />
                              <Cell fill="#60a5fa" />
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                      <p className="text-xs text-slate-500 mt-2">
                        Primary: <strong>{result.stage2.top1_organ} ({result.stage2.top1_probability_pct}%)</strong> • Secondary: <strong>{result.stage2.top2_organ} ({result.stage2.top2_probability_pct}%)</strong>
                      </p>
                    </>
                  ) : (
                    <div className="h-36 flex items-center justify-center text-sm text-emerald-700 bg-emerald-50 rounded-lg p-4 text-center">
                      Below high-specificity cancer cutoff ({result.stage1.threshold_pct}%). Organ localization not triggered.
                    </div>
                  )}
                </div>
              </div>

              {/* Interactive SHAP Biomarker Bar / Waterfall Chart */}
              <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
                <h3 className="text-sm font-semibold text-slate-700 mb-1">
                  Patient-Specific SHAP Biomarker Attribution (Top-8 Circulating miRNAs)
                </h3>
                <p className="text-xs text-slate-500 mb-3">
                  Positive values (red) push risk higher; negative values (blue) push risk lower.
                </p>
                <div className="w-full h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={activeShap} layout="vertical" margin={{ left: 30, right: 30 }}>
                      <XAxis type="number" tick={{ fontSize: 11 }} />
                      <YAxis type="category" dataKey="mirna_name" width={135} tick={{ fontSize: 11, fontWeight: 500 }} />
                      <Tooltip />
                      <ReferenceLine x={0} stroke="#94a3b8" />
                      <Bar dataKey="shap_impact" radius={[4, 4, 4, 4]} barSize={18}>
                        {activeShap.map((entry, idx) => (
                          <Cell key={idx} fill={entry.shap_impact >= 0 ? "#e11d48" : "#2563eb"} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Printable Hospital AI Clinician Brief Panel */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-4">
                <div className="flex justify-between items-center border-b pb-3">
                  <h3 className="font-bold text-slate-900 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-blue-600" /> AI Clinician Decision-Support Brief — {result.patient_metadata.sample_id}
                  </h3>
                  <span className="text-xs text-slate-500">Age: {result.patient_metadata.age} | Sex: {result.patient_metadata.sex}</span>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-lg border border-slate-200">
                  {result.clinician_brief.summary}
                </p>

                {result.clinician_brief.guidelines.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      RAG-Retrieved NCCN / ESMO Confirmatory Workup Protocols
                    </h4>
                    {result.clinician_brief.guidelines.map((g, idx) => (
                      <div key={idx} className="p-4 rounded-lg border border-blue-100 bg-blue-50/40">
                        <div className="flex justify-between items-center mb-1.5">
                          <span className="font-bold text-sm text-blue-900">{g.organ_site} Workup Protocol</span>
                          <span className="text-[11px] font-mono bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                            Citation: guidelines_kb/{g.citation_source} (Sim: {g.similarity})
                          </span>
                        </div>
                        <pre className="whitespace-pre-wrap font-sans text-xs text-slate-700 leading-relaxed">
                          {g.protocol.replace(/^#.*\n?/gm, '').replace(/\*\*/g, '')}
                        </pre>
                      </div>
                    ))}
                  </div>
                )}

                <div className="text-[11px] text-amber-900 bg-amber-50 border border-amber-200 p-3 rounded-lg">
                  {result.clinician_brief.disclaimer}
                </div>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
