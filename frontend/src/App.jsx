import React, { useState, useEffect } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  ReferenceLine, RadialBarChart, RadialBar, PolarAngleAxis
} from 'recharts';
import {
  Dna, Upload, Sliders, FileText, Printer, AlertTriangle,
  CheckCircle2, LogOut, Lock, Mail, User, ArrowRight,
  Microscope, Sparkles, Check, ChevronRight, ClipboardList,
  Stethoscope, BookOpen, Activity, Plus
} from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

/* ============================================================================
   WARM CLINICAL AUTH GATEWAY (SIGN UP & LOGIN)
   ============================================================================ */
function HeartWatermark({ className = "" }) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id="heartWatermarkGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F27059" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#F5D6CE" stopOpacity="0.08" />
        </linearGradient>
      </defs>
      <path
        d="M120 208C120 208 26 148 26 84C26 51 52 26 84 26C102 26 114 35 120 46C126 35 138 26 156 26C188 26 214 51 214 84C214 148 120 208 120 208Z"
        fill="url(#heartWatermarkGrad)"
        stroke="#F27059"
        strokeOpacity="0.22"
        strokeWidth="3"
      />
    </svg>
  );
}

function AuthGateway({ onAuthenticated }) {
  const [mode, setMode] = useState("login");
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState("Medical Oncologist");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!email.trim() || !password.trim()) {
      setError("Please enter both email and password.");
      return;
    }
    const storedUsers = JSON.parse(localStorage.getItem("karyon_users") || "[]");
    if (mode === "signup") {
      if (!fullName.trim()) {
        setError("Please enter your full name.");
        return;
      }
      if (storedUsers.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
        setError("Account already exists. Please sign in.");
        return;
      }
      const newUser = { fullName: fullName.trim(), role, email: email.trim(), password };
      localStorage.setItem("karyon_users", JSON.stringify([...storedUsers, newUser]));
      localStorage.setItem("karyon_session", JSON.stringify(newUser));
      onAuthenticated(newUser);
    } else {
      const matched = storedUsers.find(
        (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );
      if (!matched) {
        setError("Invalid credentials. Create an account or click Quick Evaluator Access.");
        return;
      }
      localStorage.setItem("karyon_session", JSON.stringify(matched));
      onAuthenticated(matched);
    }
  };

  const handleDemoLogin = () => {
    const demoUser = {
      fullName: "Dr. Jane Sharma",
      role: "Medical Oncologist",
      email: "jane.sharma@karyon-dx.org"
    };
    localStorage.setItem("karyon_session", JSON.stringify(demoUser));
    onAuthenticated(demoUser);
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", width: "100%", position: "relative", overflow: "hidden" }} className="bg-[#FAF8F7] text-slate-800">
      {/* LEFT HALF (50%): Warm Clinical Showcase */}
      <div
        style={{ flex: 1 }}
        className="relative flex flex-col justify-between p-8 lg:pl-14 lg:pr-24 bg-gradient-to-br from-[#FFF5F2] via-[#FDECE8] to-[#FAF8F7] border-r border-[#F5D6CE] overflow-hidden"
      >
        <HeartWatermark className="absolute -bottom-16 -right-16 w-[440px] h-[440px] opacity-35 rotate-[-8deg]" />

        <div className="relative z-10 flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-full bg-[#F27059] flex items-center justify-center shadow-md shadow-[#F27059]/25">
            <Dna className="w-5 h-5 text-white" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-slate-900">Karyon</span>
          <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white text-[#F27059] border border-[#F5D6CE]">
            Liquid Biopsy Care
          </span>
        </div>

        <div className="relative z-10 my-10 space-y-6 max-w-md">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
            Clear, compassionate precision oncology from a{" "}
            <span className="text-[#F27059]">single blood draw.</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Karyon translates 2,565 circulating serum microRNAs into clear risk insights,
            tissue-of-origin guidance, and personalized NCCN/ESMO care checklists.
          </p>

          <div className="space-y-3 pt-2">
            <div className="animate-float-slow bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FDECE8] text-[#F27059] flex items-center justify-center font-bold">
                  0.99
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">0.9986 Screening AUROC</div>
                  <div className="text-xs text-slate-500">97.56% Specificity &bull; 98.41% Sensitivity</div>
                </div>
              </div>
              <span className="text-xs font-bold text-[#F27059] bg-[#FDECE8] px-3 py-1 rounded-full">
                Stage 1
              </span>
            </div>

            <div className="animate-float-reverse bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">91.93% Top-2 Organ Localization</div>
                  <div className="text-xs text-slate-500">SHAP Biomarker Drivers &bull; RAG Workup Plan</div>
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                Stage 2
              </span>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-xs text-slate-500 flex justify-between border-t border-[#F5D6CE] pt-4">
          <span>GPL21263 Serum miRNA Panel</span>
          <span>6,354 Validated Patient Profiles</span>
        </div>
      </div>

      {/* RIGHT HALF (50%): Clean White Sign In & Create Account */}
      <div
        style={{ flex: 1 }}
        className="flex items-center justify-center p-6 sm:p-12 lg:pl-24 bg-white"
      >
        <div className="w-full max-w-md space-y-6">
          <div className="flex gap-6 border-b border-slate-200">
            <button
              type="button"
              onClick={() => { setMode("login"); setError(""); }}
              className={`pb-3 text-sm font-bold border-b-2 transition ${mode === "login"
                ? "border-[#F27059] text-[#F27059]"
                : "border-transparent text-slate-400 hover:text-slate-700"
                }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => { setMode("signup"); setError(""); }}
              className={`pb-3 text-sm font-bold border-b-2 transition ${mode === "signup"
                ? "border-[#F27059] text-[#F27059]"
                : "border-transparent text-slate-400 hover:text-slate-700"
                }`}
            >
              Create Account
            </button>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">
              {mode === "login" ? "Welcome back" : "Create your Karyon account"}
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Access patient liquid biopsy tracking, SHAP biomarkers, and clinical tasks.
            </p>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      placeholder="Dr. Jane Sharma"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full pl-10 pr-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#F27059]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Role</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-white focus:outline-none focus:border-[#F27059]"
                  >
                    <option>Medical Oncologist</option>
                    <option>Molecular Pathologist</option>
                    <option>Clinical Researcher</option>
                  </select>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="email"
                  placeholder="jane@hospital.org"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#F27059]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#F27059]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-[#F27059] hover:bg-[#e05d46] text-white font-bold py-3 rounded-full text-sm transition shadow-md shadow-[#F27059]/25"
            >
              {mode === "login" ? "Continue to Karyon" : "Register & Open Tracker"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <button
            type="button"
            onClick={handleDemoLogin}
            className="w-full flex items-center justify-center gap-2 bg-[#FDECE8] hover:bg-[#fbdcd5] text-[#D9533C] font-bold py-2.5 rounded-full text-xs transition"
          >
            <Sparkles className="w-4 h-4" />
            Quick Evaluator Demo Access
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   MAIN OUTCOMES-INSPIRED KARYON CLINICAL TRACKER & WORKUP APP
   ============================================================================ */
export default function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("karyon_session");
    return saved ? JSON.parse(saved) : null;
  });

  const [activeTab, setActiveTab] = useState("overview"); // "overview" | "biomarkers" | "guidelines"
  const [samples, setSamples] = useState([]);
  const [intakeMode, setIntakeMode] = useState("demo");
  const [selectedSample, setSelectedSample] = useState("");
  const [uploadedFile, setUploadedFile] = useState(null);
  const [age, setAge] = useState(64);
  const [sex, setSex] = useState("Female");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [sliderValues, setSliderValues] = useState({});

  // Outcomes-style Patient Check-in & Task Completion State
  const [feeling, setFeeling] = useState("Good");
  const [completedTasks, setCompletedTasks] = useState({});
  const [treatmentStarted, setTreatmentStarted] = useState(null);
  const [analysisLog, setAnalysisLog] = useState([]);

  useEffect(() => {
    if (!user) return;
    fetch(`${API_BASE}/api/sample-patients`)
      .then((res) => res.json())
      .then((data) => {
        const list = (data.samples || []).filter((f) => f !== "ground_truth_manifest.csv");
        setSamples(list);
        if (list.length > 0) setSelectedSample(list[0]);
      })
      .catch(() => { });
  }, [user]);

  const handleLogout = () => {
    localStorage.removeItem("karyon_session");
    setUser(null);
    setResult(null);
  };

  if (!user) {
    return <AuthGateway onAuthenticated={setUser} />;
  }

  const analyzeSample = async () => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("age", age);
      formData.append("sex", sex);
      if (intakeMode === "upload" && uploadedFile) {
        formData.append("file", uploadedFile);
      } else {
        formData.append("sample_filename", selectedSample);
      }

      const res = await fetch(`${API_BASE}/api/analyze-sample`, {
        method: "POST",
        body: formData
      });
      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      setResult(data);
      setCompletedTasks({});

      const initSliders = {};
      (data.simulation_controls || []).forEach((b) => {
        initSliders[b.probe_id] = b.current_value;
      });
      setSliderValues(initSliders);

      // Add entry to daily clinical log (matching Outcomes4Me Medication/Event Log)
      const nowTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      setAnalysisLog((prev) => [
        {
          id: Date.now(),
          time: nowTime,
          sampleId: data.patient_metadata.sample_id,
          status: data.stage1.risk_tier,
          organ: data.stage1.cancer_signal === 1 ? `${data.stage2.top1_organ} (${data.stage2.top1_probability_pct}%)` : "Routine Screening",
          prob: data.stage1.probability_pct
        },
        ...prev
      ]);
    } catch {
      alert("FastAPI backend is offline. Start it with `uvicorn backend.app.main:app --reload --port 8000`.");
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

  const toggleTask = (taskId) => {
    setCompletedTasks((prev) => ({ ...prev, [taskId]: !prev[taskId] }));
  };

  // Build interactive clinical tasks from ML + RAG output
  const tasks = result
    ? [
      {
        id: "t1",
        title: `Review Stage 1 liquid biopsy screening (${result.stage1.probability_pct}% risk score)`,
        subtitle: `Operating threshold: ${result.stage1.threshold_pct}% â€¢ 97.56% cohort specificity`
      },
      ...(result.stage1.cancer_signal === 1
        ? [
          {
            id: "t2",
            title: `Order primary confirmatory workup for ${result.stage2.top1_organ} (${result.stage2.top1_probability_pct}%)`,
            subtitle: `Secondary differential: ${result.stage2.top2_organ} (${result.stage2.top2_probability_pct}%)`
          },
          {
            id: "t3",
            title: `Review top SHAP serum biomarker: ${result.stage2.top8_shap[0]?.mirna_name || "miRNA panel"}`,
            subtitle: "Molecular driver attribution for tumor board review"
          }
        ]
        : [
          {
            id: "t2",
            title: "Schedule routine annual age-appropriate preventive screening",
            subtitle: "No invasive diagnostic imaging triggered"
          }
        ])
    ]
    : [];

  const completedCount = tasks.filter((t) => completedTasks[t.id]).length;
  const activeShap = result
    ? (result.stage1.cancer_signal === 1 ? result.stage2.top8_shap : result.stage1.top8_shap)
    : [];

  const feelings = [
    { label: "Severe", icon: "ðŸ˜£" },
    { label: "Mild", icon: "ðŸ™" },
    { label: "Neutral", icon: "ðŸ˜" },
    { label: "Good", icon: "ðŸ™‚" },
    { label: "Great", icon: "ðŸ˜„" }
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F7] text-slate-800 pb-20">
      {/* Clean White Top Header Bar (Outcomes4Me Style) */}
      <header className="bg-white border-b border-slate-200/80 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-5 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#F27059] flex items-center justify-center">
              <Dna className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">Karyon</span>
          </div>

          {/* Center Underline Tabs (Matching Outcomes4Me Tracker Tabs) */}
          <nav className="no-print hidden md:flex items-center gap-8">
            {[
              { id: "overview", label: "For You" },
              { id: "biomarkers", label: "Biomarkers & SHAP" },
              { id: "guidelines", label: "Workup & Protocols" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 text-sm font-bold border-b-2 transition ${activeTab === tab.id
                  ? "border-[#F27059] text-[#F27059]"
                  : "border-transparent text-slate-500 hover:text-slate-900"
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <div className="no-print flex items-center gap-3">
            {result && (
              <button
                onClick={() => window.print()}
                className="flex items-center gap-1.5 bg-[#FDECE8] hover:bg-[#fbdcd5] text-[#D9533C] font-bold text-xs px-3.5 py-2 rounded-full transition"
              >
                <Printer className="w-3.5 h-3.5" /> Export Brief
              </button>
            )}
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 px-2.5 py-1.5 rounded-full border border-slate-200"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-6xl mx-auto px-5 pt-7 grid grid-cols-1 lg:grid-cols-12 gap-7">
        {/* LEFT COLUMN: Personalized Greeting, Check-In & Sample Intake */}
        <div className="no-print lg:col-span-5 space-y-6">
          {/* Personalized Greeting Banner */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-4">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900">
                Hi {user.fullName.split(" ")[0] === "Dr." ? user.fullName : user.fullName.split(" ")[0]},
              </h1>
              <p className="text-xs italic text-slate-500 mt-1">
                "Early detection turns uncertainty into actionable care."
              </p>
            </div>

            {/* Patient Symptom / Check-in Selector (Matching Outcomes4Me Mood Bar) */}
            <div className="pt-2 border-t border-slate-100">
              <div className="text-xs font-bold text-slate-800 mb-3">
                Patient Clinical Status Check-In
              </div>
              <div className="flex justify-between items-center">
                {feelings.map((f) => {
                  const selected = feeling === f.label;
                  return (
                    <button
                      key={f.label}
                      type="button"
                      onClick={() => setFeeling(f.label)}
                      className="flex flex-col items-center gap-1 group"
                    >
                      <span
                        className={`w-10 h-10 rounded-full flex items-center justify-center text-lg border transition ${selected
                          ? "bg-[#FDECE8] border-[#F27059] scale-110 shadow-sm"
                          : "bg-slate-50 border-slate-200 text-slate-500 group-hover:border-slate-300"
                          }`}
                      >
                        {f.icon}
                      </span>
                      <span className={`text-[11px] font-semibold ${selected ? "text-[#F27059]" : "text-slate-400"}`}>
                        {f.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Blood Sample Intake Card with Pill Toggles */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-slate-900">Liquid Biopsy Sample</h2>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setIntakeMode("demo")}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition ${intakeMode === "demo"
                    ? "bg-[#FDECE8] text-[#D9533C]"
                    : "bg-white text-slate-500 border border-slate-200"
                    }`}
                >
                  Cohort (18)
                </button>
                <button
                  type="button"
                  onClick={() => setIntakeMode("upload")}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition ${intakeMode === "upload"
                    ? "bg-[#FDECE8] text-[#D9533C]"
                    : "bg-white text-slate-500 border border-slate-200"
                    }`}
                >
                  Upload File
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-600">Age</label>
                <input
                  type="number"
                  min="18"
                  max="100"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#F27059]"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-600">Sex</label>
                <select
                  value={sex}
                  onChange={(e) => setSex(e.target.value)}
                  className="w-full mt-1 px-3 py-2 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none focus:border-[#F27059]"
                >
                  <option>Female</option>
                  <option>Male</option>
                </select>
              </div>
            </div>

            {intakeMode === "demo" ? (
              <div>
                <label className="text-xs font-bold text-slate-600">Select Held-Out Blood Sample</label>
                <select
                  value={selectedSample}
                  onChange={(e) => setSelectedSample(e.target.value)}
                  className="w-full mt-1 px-3 py-2.5 border border-slate-200 rounded-xl text-xs font-mono bg-[#FAF8F7] focus:outline-none focus:border-[#F27059]"
                >
                  {samples.length === 0 && <option>Start FastAPI backend on port 8000...</option>}
                  {samples.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            ) : (
              <div className="border-2 border-dashed border-[#F5D6CE] bg-[#FFF8F6] rounded-xl p-4 text-center">
                <input
                  type="file"
                  accept=".csv,.json"
                  onChange={(e) => setUploadedFile(e.target.files[0])}
                  className="text-xs text-slate-600 w-full"
                />
                <p className="text-[11px] text-slate-400 mt-1">Upload 1-row .csv or .json serum miRNA file</p>
              </div>
            )}

            <button
              onClick={analyzeSample}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-[#F27059] hover:bg-[#e05d46] text-white font-bold py-3 rounded-full text-sm transition shadow-md shadow-[#F27059]/25"
            >
              <Plus className="w-4 h-4" />
              {loading ? "Analyzing Serum miRNAs..." : "Analyze Blood Sample"}
            </button>
          </div>

          {/* Daily Assay & Diagnostic Log (Mirrors Outcomes4Me Medication Log) */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-3">
            <h3 className="text-base font-extrabold text-slate-900">Diagnostic Assay Log</h3>
            <p className="text-xs text-slate-500">A session record of analyzed serum samples</p>

            {analysisLog.length === 0 ? (
              <div className="text-xs text-slate-400 py-4 text-center bg-[#FAF8F7] rounded-xl">
                No assays run in this session yet.
              </div>
            ) : (
              <div className="space-y-2.5 pt-1">
                {analysisLog.map((entry) => (
                  <div key={entry.id} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold text-slate-400 w-16">{entry.time}</span>
                      <Check className="w-4 h-4 text-[#F27059]" />
                      <div>
                        <div className="text-xs font-bold text-slate-900">{entry.sampleId}</div>
                        <div className="text-[11px] text-slate-500">{entry.organ} â€¢ {entry.prob}%</div>
                      </div>
                    </div>
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${entry.status === "LOW RISK"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-[#FDECE8] text-[#D9533C]"
                      }`}>
                      {entry.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Outstanding Tasks, Risk/Localization & SHAP / Guidelines */}
        <div className="lg:col-span-7 space-y-6">
          {!result ? (
            <div className="bg-white p-12 rounded-2xl shadow-sm border border-slate-100 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#FDECE8] text-[#F27059] flex items-center justify-center mx-auto">
                <Microscope className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">No Sample Analyzed Yet</h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto">
                Choose a patient sample on the left and click{" "}
                <strong className="text-[#F27059]">Analyze Blood Sample</strong> to generate your
                personalized care checklist, organ localization, and SHAP drivers.
              </p>
            </div>
          ) : (
            <>
              {/* Mobile Tab Switcher */}
              <div className="no-print flex md:hidden gap-2 overflow-x-auto pb-1">
                {[
                  { id: "overview", label: "For You" },
                  { id: "biomarkers", label: "Biomarkers & SHAP" },
                  { id: "guidelines", label: "Workup & Protocols" }
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setActiveTab(t.id)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold ${activeTab === t.id ? "bg-[#F27059] text-white" : "bg-white text-slate-600 border"
                      }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* TAB 1: FOR YOU (OUTSTANDING TASKS + RISK & TOP-2 LOCALIZATION) */}
              {activeTab === "overview" && (
                <>
                  {/* Outcomes4Me-Style "Your Outstanding Tasks" Card List */}
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-3">
                    <div className="flex items-center justify-between">
                      <h2 className="text-base font-extrabold text-slate-900">
                        Your Outstanding Clinical Tasks{" "}
                        <span className="text-[#F27059] font-bold">
                          ({completedCount}/{tasks.length})
                        </span>
                      </h2>
                    </div>

                    <div className="space-y-2.5">
                      {tasks.map((task) => {
                        const done = !!completedTasks[task.id];
                        return (
                          <div
                            key={task.id}
                            onClick={() => toggleTask(task.id)}
                            className={`cursor-pointer p-4 rounded-xl border transition flex items-center justify-between ${done
                              ? "bg-[#FAF8F7] border-slate-200 opacity-65"
                              : "bg-white border-slate-200/90 hover:border-[#F27059]"
                              }`}
                          >
                            <div className="flex items-center gap-3.5">
                              <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${done ? "bg-emerald-100 text-emerald-700" : "bg-[#FDECE8] text-[#F27059]"
                                }`}>
                                {done ? <Check className="w-5 h-5" /> : <ClipboardList className="w-5 h-5" />}
                              </div>
                              <div>
                                <div className={`text-sm font-bold ${done ? "line-through text-slate-500" : "text-slate-900"}`}>
                                  {task.title}
                                </div>
                                <div className="text-xs text-slate-500">{task.subtitle}</div>
                              </div>
                            </div>
                            <ChevronRight className="w-4 h-4 text-slate-400" />
                          </div>
                        );
                      })}

                      {/* Yes / No Interactive Question Card (Matching Outcomes4Me) */}
                      <div className="p-4 rounded-xl border border-slate-200/90 bg-white flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3.5">
                          <div className="w-9 h-9 rounded-lg bg-[#FDECE8] text-[#F27059] flex items-center justify-center">
                            <Stethoscope className="w-5 h-5" />
                          </div>
                          <span className="text-sm font-bold text-slate-900">
                            Has confirmatory imaging or biopsy been scheduled?
                          </span>
                        </div>
                        <div className="flex gap-2">
                          {["No", "Yes"].map((ans) => (
                            <button
                              key={ans}
                              type="button"
                              onClick={() => setTreatmentStarted(ans)}
                              className={`px-4 py-1 rounded-full text-xs font-bold border transition ${treatmentStarted === ans
                                ? "bg-[#F27059] text-white border-[#F27059]"
                                : "bg-white text-slate-600 border-slate-300 hover:border-[#F27059]"
                                }`}
                            >
                              {ans}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Soft Peach Completed Tasks Summary Banner */}
                    <div className="mt-2 px-4 py-3 rounded-xl bg-[#FDECE8] text-[#D9533C] font-bold text-sm flex items-center gap-2">
                      <Check className="w-4 h-4" />
                      Completed Tasks ({completedCount}/{tasks.length})
                    </div>
                  </div>

                  {/* Risk Gauge & Top-2 Organ Localization Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center">
                      <h3 className="text-sm font-extrabold text-slate-900 self-start">
                        Stage 1: Cancer Signal Score
                      </h3>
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
                              fill={result.stage1.cancer_signal === 1 ? "#F27059" : "#10b981"}
                            />
                          </RadialBarChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="text-center -mt-6">
                        <div className="text-3xl font-black text-slate-900">{result.stage1.probability_pct}%</div>
                        <span className={`inline-flex items-center gap-1 mt-1 px-3 py-1 rounded-full text-xs font-bold ${result.stage1.cancer_signal === 1
                          ? "bg-[#FDECE8] text-[#D9533C]"
                          : "bg-emerald-50 text-emerald-700"
                          }`}>
                          {result.stage1.risk_tier} (Cutoff: {result.stage1.threshold_pct}%)
                        </span>
                      </div>
                    </div>

                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                      <h3 className="text-sm font-extrabold text-slate-900 mb-2">
                        Stage 2: Top-2 Organ Localization
                      </h3>
                      {result.stage1.cancer_signal === 1 ? (
                        <>
                          <div className="w-full h-36">
                            <ResponsiveContainer width="100%" height="100%">
                              <BarChart data={result.stage2.top2_comparison} layout="vertical" margin={{ left: 10, right: 20 }}>
                                <XAxis type="number" domain={[0, 100]} hide />
                                <YAxis type="category" dataKey="organ" width={95} tick={{ fontSize: 12, fontWeight: 700, fill: "#1e293b" }} />
                                <Tooltip formatter={(v) => `${v}%`} />
                                <Bar dataKey="probability_pct" radius={[0, 8, 8, 0]} barSize={22}>
                                  <Cell fill="#F27059" />
                                  <Cell fill="#F8A596" />
                                </Bar>
                              </BarChart>
                            </ResponsiveContainer>
                          </div>
                          <p className="text-xs text-slate-500 mt-2">
                            Primary: <strong className="text-slate-900">{result.stage2.top1_organ}</strong> â€¢
                            Secondary: <strong className="text-slate-900">{result.stage2.top2_organ}</strong>
                          </p>
                        </>
                      ) : (
                        <div className="h-36 flex items-center justify-center text-xs font-semibold text-emerald-800 bg-emerald-50 rounded-xl p-4 text-center">
                          Negative signal ({result.stage1.probability_pct}%). Routine annual screening advised.
                        </div>
                      )}
                    </div>
                  </div>
                </>
              )}

              {/* TAB 2: BIOMARKERS, SHAP & INTERACTIVE SIMULATOR */}
              {activeTab === "biomarkers" && (
                <div className="space-y-6">
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <h3 className="text-base font-extrabold text-slate-900 mb-1">
                      Patient-Specific SHAP Biomarker Drivers
                    </h3>
                    <p className="text-xs text-slate-500 mb-4">
                      Coral bars (+SHAP) increase risk signal; slate bars (-SHAP) decrease risk signal.
                    </p>
                    <div className="w-full h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={activeShap} layout="vertical" margin={{ left: 30, right: 30 }}>
                          <XAxis type="number" tick={{ fontSize: 11 }} />
                          <YAxis type="category" dataKey="mirna_name" width={140} tick={{ fontSize: 11, fontWeight: 600 }} />
                          <Tooltip />
                          <ReferenceLine x={0} stroke="#94a3b8" />
                          <Bar dataKey="shap_impact" radius={[6, 6, 6, 6]} barSize={18}>
                            {activeShap.map((entry, idx) => (
                              <Cell key={idx} fill={entry.shap_impact >= 0 ? "#F27059" : "#64748B"} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Interactive Biomarker Sliders */}
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="text-base font-extrabold text-slate-900">Live Serum miRNA Simulator</h3>
                        <p className="text-xs text-slate-500">Adjust expression sliders to recalculate risk live</p>
                      </div>
                      <button
                        onClick={runSimulation}
                        disabled={loading}
                        className="bg-[#F27059] hover:bg-[#e05d46] text-white font-bold text-xs px-4 py-2 rounded-full transition"
                      >
                        Recalculate
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {(result.simulation_controls || []).map((b) => (
                        <div key={b.probe_id} className="bg-[#FAF8F7] p-3 rounded-xl border border-slate-200/70">
                          <div className="flex justify-between text-xs font-bold">
                            <span className="text-slate-800 truncate max-w-[160px]">{b.mirna_name}</span>
                            <span className="font-mono text-[#F27059]">
                              {Number(sliderValues[b.probe_id] ?? b.current_value).toFixed(2)}
                            </span>
                          </div>
                          <input
                            type="range"
                            min="-5"
                            max="16"
                            step="0.2"
                            value={sliderValues[b.probe_id] ?? b.current_value}
                            onChange={(e) =>
                              setSliderValues({ ...sliderValues, [b.probe_id]: parseFloat(e.target.value) })
                            }
                            className="w-full mt-1.5 accent-[#F27059]"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: RAG-RETRIEVED WORKUP PROTOCOLS */}
              {activeTab === "guidelines" && (
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                    <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-[#F27059]" />
                      Clinician Decision-Support Brief â€” {result.patient_metadata.sample_id}
                    </h3>
                    <span className="text-xs font-semibold text-slate-500">
                      Age {result.patient_metadata.age} â€¢ {result.patient_metadata.sex}
                    </span>
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed bg-[#FAF8F7] p-4 rounded-xl border border-slate-200/70">
                    {result.clinician_brief.summary}
                  </p>

                  {result.clinician_brief.guidelines.length > 0 ? (
                    <div className="space-y-3">
                      {result.clinician_brief.guidelines.map((g, idx) => (
                        <div key={idx} className="p-4 rounded-xl border border-[#F5D6CE] bg-[#FFF8F6]">
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-extrabold text-sm text-slate-900">{g.organ_site} Protocol</span>
                            <span className="text-[11px] font-mono font-bold bg-[#FDECE8] text-[#D9533C] px-2.5 py-0.5 rounded-full">
                              {g.citation_source} (Sim: {g.similarity})
                            </span>
                          </div>
                          <pre className="whitespace-pre-wrap font-sans text-xs text-slate-700 leading-relaxed">
                            {g.protocol.split("\n").filter((line) => !line.startsWith("#")).join("\n").replace(/\*\*/g, "")}
                          </pre>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-semibold">
                      Routine annual screening recommended; no invasive confirmatory protocol triggered.
                    </div>
                  )}

                  <div className="text-[11px] text-slate-500 bg-slate-50 border border-slate-200 p-3.5 rounded-xl">
                    {result.clinician_brief.disclaimer}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}

