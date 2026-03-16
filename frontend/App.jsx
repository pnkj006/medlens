import { useState, useEffect, useRef } from "react";

// ─── ICONS (inline SVG helpers) ───────────────────────────────────────────────
const Icon = ({ d, size = 20, stroke = "currentColor", fill = "none", sw = 1.5 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

const Icons = {
  home: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10",
  upload: "M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4 M17 8l-5-5-5 5 M12 3v12",
  chart: "M18 20V10 M12 20V4 M6 20v-6",
  user: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2 M12 11a4 4 0 100-8 4 4 0 000 8z",
  stethoscope: "M4.8 2.3A.3.3 0 105 2H4a2 2 0 00-2 2v5a6 6 0 006 6v0a6 6 0 006-6V4a2 2 0 00-2-2h-1a.2.2 0 10.3.3 M8 15v1a6 6 0 006 6v0a6 6 0 006-6v-4",
  flask: "M9 3h6l-3 10-3-10z M6 21h12M12 13v8",
  cart: "M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z M3 6h18 M16 10a4 4 0 01-8 0",
  check: "M20 6L9 17l-5-5",
  star: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  heart: "M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z",
  bell: "M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9 M13.73 21a2 2 0 01-3.46 0",
  menu: "M3 12h18 M3 6h18 M3 18h18",
  x: "M18 6L6 18 M6 6l12 12",
  arrow: "M5 12h14 M12 5l7 7-7 7",
  chevron: "M9 18l6-6-6-6",
  calendar: "M3 4h18v18H3V4z M16 2v4 M8 2v4 M3 10h18",
  map: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z M12 7a3 3 0 100 6 3 3 0 000-6z",
  pill: "M10.5 20H4a2 2 0 01-2-2V6a2 2 0 012-2h16a2 2 0 012 2v6.5 M2 12h20 M16 19h6 M19 16v6",
  dna: "M2 15c3.33-2 5-3.67 5-5s-1.67-3-5-5 M22 15c-3.33-2-5-3.67-5-5s1.67-3 5-5 M2 5h20 M2 15h20",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  eye: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 9a3 3 0 100 6 3 3 0 000-6z",
  logout: "M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4 M16 17l5-5-5-5 M21 12H9",
  plus: "M12 5v14 M5 12h14",
  minus: "M5 12h14",
  search: "M11 19a8 8 0 100-16 8 8 0 000 16z M21 21l-4.35-4.35",
  filter: "M22 3H2l8 9.46V19l4 2v-8.54L22 3z",
  droplets: "M12 2.69l5.66 5.66a8 8 0 11-11.31 0z",
  activity: "M22 12h-4l-3 9L9 3l-3 9H2",
  zap: "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
  trending: "M23 6l-9.5 9.5-5-5L1 18 M17 6h6v6",
  leaf: "M2 22L11 11 M6 18C4 12 7 6 12 4s8 2 9 6-3 7-9 6",
  package: "M16.5 9.4l-9-5.19 M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 002 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z M3.27 6.96L12 12.01l8.73-5.05 M12 22.08V12",
  lock: "M19 11H5a2 2 0 00-2 2v7a2 2 0 002 2h14a2 2 0 002-2v-7a2 2 0 00-2-2z M7 11V7a5 5 0 0110 0v4",
  mail: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6",
};

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --blue: #1A6BFF;
    --blue-dark: #0E50D6;
    --blue-pale: #EBF2FF;
    --blue-mid: #DDEAFF;
    --green: #12B06E;
    --green-pale: #E6F9F2;
    --green-dark: #0D8A56;
    --red: #F03A47;
    --red-pale: #FEF0F1;
    --amber: #F59E0B;
    --amber-pale: #FEF9EC;
    --ink: #0B1220;
    --ink-70: #3A4560;
    --ink-40: #8D9AB3;
    --ink-15: #E4E9F2;
    --ink-7: #F4F6FA;
    --white: #FFFFFF;
    --surface: #F7F9FC;
    --radius: 14px;
    --radius-sm: 8px;
    --radius-lg: 20px;
    --shadow-sm: 0 1px 3px rgba(11,18,32,.06), 0 1px 2px rgba(11,18,32,.04);
    --shadow: 0 4px 16px rgba(11,18,32,.08), 0 1px 4px rgba(11,18,32,.06);
    --shadow-lg: 0 12px 40px rgba(11,18,32,.12), 0 4px 12px rgba(11,18,32,.08);
    --font-display: 'Syne', sans-serif;
    --font-body: 'DM Sans', sans-serif;
  }

  body { font-family: var(--font-body); background: var(--white); color: var(--ink); overflow-x: hidden; }
  
  * { scrollbar-width: thin; scrollbar-color: var(--ink-15) transparent; }

  /* Animations */
  @keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
  @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
  @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:.5; } }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes slideIn { from { transform: translateX(-100%); } to { transform: translateX(0); } }
  @keyframes scaleIn { from { opacity:0; transform:scale(.95); } to { opacity:1; transform:scale(1); } }
  @keyframes float { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-8px); } }
  @keyframes gradient { 0%,100% { background-position:0% 50%; } 50% { background-position:100% 50%; } }

  .fade-up { animation: fadeUp .5s ease both; }
  .fade-in { animation: fadeIn .3s ease both; }
  .scale-in { animation: scaleIn .25s ease both; }
  .spin { animation: spin 1s linear infinite; }
  .float { animation: float 3s ease-in-out infinite; }
  
  .delay-1 { animation-delay: .1s; }
  .delay-2 { animation-delay: .2s; }
  .delay-3 { animation-delay: .3s; }
  .delay-4 { animation-delay: .4s; }
  .delay-5 { animation-delay: .5s; }

  /* Glass effect */
  .glass {
    background: rgba(255,255,255,0.8);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid rgba(255,255,255,0.6);
  }

  /* Gradient text */
  .gradient-text {
    background: linear-gradient(135deg, var(--blue) 0%, #4F9BFF 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  /* Card hover */
  .card-hover { transition: transform .2s ease, box-shadow .2s ease; }
  .card-hover:hover { transform: translateY(-3px); box-shadow: var(--shadow-lg); }

  /* Button base */
  .btn { display:inline-flex; align-items:center; gap:8px; padding:10px 20px; border-radius:10px; font-family:var(--font-body); font-size:14px; font-weight:600; cursor:pointer; transition:all .2s ease; border:none; text-decoration:none; white-space:nowrap; }
  .btn-primary { background:var(--blue); color:white; box-shadow:0 2px 8px rgba(26,107,255,.3); }
  .btn-primary:hover { background:var(--blue-dark); box-shadow:0 4px 16px rgba(26,107,255,.4); transform:translateY(-1px); }
  .btn-outline { background:transparent; color:var(--blue); border:1.5px solid var(--blue); }
  .btn-outline:hover { background:var(--blue-pale); }
  .btn-ghost { background:transparent; color:var(--ink-70); }
  .btn-ghost:hover { background:var(--ink-7); }
  .btn-green { background:var(--green); color:white; box-shadow:0 2px 8px rgba(18,176,110,.3); }
  .btn-green:hover { background:var(--green-dark); transform:translateY(-1px); }
  .btn-lg { padding:14px 28px; font-size:16px; border-radius:12px; }
  .btn-sm { padding:7px 14px; font-size:13px; border-radius:8px; }

  /* Input */
  .input { width:100%; padding:11px 14px; border:1.5px solid var(--ink-15); border-radius:10px; font-family:var(--font-body); font-size:14px; color:var(--ink); background:white; outline:none; transition:border-color .2s, box-shadow .2s; }
  .input:focus { border-color:var(--blue); box-shadow:0 0 0 3px rgba(26,107,255,.1); }
  .input::placeholder { color:var(--ink-40); }
  .select { appearance:none; background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%238D9AB3' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E"); background-repeat:no-repeat; background-position:right 12px center; padding-right:36px; }

  /* Badge */
  .badge { display:inline-flex; align-items:center; gap:4px; padding:3px 10px; border-radius:20px; font-size:12px; font-weight:600; }
  .badge-blue { background:var(--blue-pale); color:var(--blue); }
  .badge-green { background:var(--green-pale); color:var(--green-dark); }
  .badge-red { background:var(--red-pale); color:var(--red); }
  .badge-amber { background:var(--amber-pale); color:var(--amber); }
  .badge-gray { background:var(--ink-7); color:var(--ink-70); }

  /* Stat card */
  .stat-card { background:white; border:1px solid var(--ink-15); border-radius:var(--radius); padding:20px; }

  /* Section label */
  .section-label { font-size:12px; font-weight:700; letter-spacing:.08em; text-transform:uppercase; color:var(--blue); }

  /* Scrollable */
  .scroll-x { overflow-x:auto; scrollbar-width:none; }
  .scroll-x::-webkit-scrollbar { display:none; }

  /* Tag */
  .tag { display:inline-flex; align-items:center; padding:4px 12px; border-radius:20px; font-size:12px; font-weight:500; background:var(--ink-7); color:var(--ink-70); }

  /* Progress bar */
  .progress { height:6px; background:var(--ink-15); border-radius:3px; overflow:hidden; }
  .progress-fill { height:100%; border-radius:3px; transition:width .5s ease; }

  /* Table */
  .table { width:100%; border-collapse:collapse; }
  .table th { text-align:left; font-size:12px; font-weight:700; letter-spacing:.05em; text-transform:uppercase; color:var(--ink-40); padding:10px 16px; border-bottom:1px solid var(--ink-15); }
  .table td { padding:14px 16px; border-bottom:1px solid var(--ink-7); font-size:14px; color:var(--ink-70); }
  .table tr:last-child td { border-bottom:none; }
  .table tr:hover td { background:var(--ink-7); }

  /* Overlay */
  .overlay { position:fixed; inset:0; background:rgba(11,18,32,.5); backdrop-filter:blur(4px); z-index:100; display:flex; align-items:center; justify-content:center; animation:fadeIn .2s ease; }

  /* Divider */
  .divider { height:1px; background:var(--ink-15); }

  /* Tooltip */
  .tooltip-wrap { position:relative; }
  .tooltip-wrap:hover .tooltip { opacity:1; transform:translateY(0); pointer-events:auto; }
  .tooltip { position:absolute; bottom:calc(100% + 6px); left:50%; transform:translateX(-50%) translateY(4px); background:var(--ink); color:white; font-size:12px; padding:5px 10px; border-radius:6px; white-space:nowrap; opacity:0; pointer-events:none; transition:opacity .15s, transform .15s; z-index:10; }

  /* Nav */
  .nav-item { display:flex; align-items:center; gap:8px; padding:9px 12px; border-radius:10px; cursor:pointer; transition:all .15s; color:var(--ink-70); font-size:14px; font-weight:500; }
  .nav-item:hover { background:var(--ink-7); color:var(--ink); }
  .nav-item.active { background:var(--blue-pale); color:var(--blue); }
  .nav-item.active svg { stroke:var(--blue); }
`;

// ─── SAMPLE DATA ──────────────────────────────────────────────────────────────
const DOCTORS = [
  { id:1, name:"Dr. Priya Sharma", spec:"Cardiologist", hospital:"Apollo Hospitals", exp:15, location:"Mumbai", fee:800, rating:4.9, reviews:342, img:"P", color:"#1A6BFF" },
  { id:2, name:"Dr. Arun Mehta", spec:"Diabetologist", hospital:"Fortis Healthcare", exp:12, location:"Delhi", fee:600, rating:4.8, reviews:289, img:"A", color:"#12B06E" },
  { id:3, name:"Dr. Sunita Rao", spec:"Nutritionist", hospital:"Max Hospital", exp:10, location:"Bangalore", fee:500, rating:4.7, reviews:198, img:"S", color:"#F59E0B" },
  { id:4, name:"Dr. Vikram Nair", spec:"Hematologist", hospital:"AIIMS", exp:20, location:"Chennai", fee:1000, rating:4.9, reviews:456, img:"V", color:"#F03A47" },
  { id:5, name:"Dr. Deepa Patel", spec:"Endocrinologist", hospital:"Lilavati Hospital", exp:14, location:"Mumbai", fee:750, rating:4.8, reviews:312, img:"D", color:"#8B5CF6" },
  { id:6, name:"Dr. Ravi Kumar", spec:"General Physician", hospital:"Manipal Hospital", exp:8, location:"Hyderabad", fee:400, rating:4.6, reviews:178, img:"R", color:"#0EA5E9" },
];

const LABS = [
  { id:1, name:"LifeCare Diagnostics", location:"Mumbai, Maharashtra", tests:["CBC", "Lipid Profile", "HbA1c", "Thyroid Panel", "Vitamin D", "Iron Studies"], price:299, rating:4.8, badge:"Most Popular" },
  { id:2, name:"Metropolis Health", location:"Delhi, NCR", tests:["Blood Glucose", "Kidney Function", "Liver Panel", "Urine Analysis", "COVID Antibody"], price:249, rating:4.7, badge:"Quick Results" },
  { id:3, name:"SRL Diagnostics", location:"Bangalore, Karnataka", tests:["HbA1c", "CBC", "Cardiac Markers", "Hormone Panel", "Allergy Panel"], price:350, rating:4.9, badge:"Premium" },
  { id:4, name:"Dr. Lal PathLabs", location:"Hyderabad, Telangana", tests:["Lipid Profile", "Thyroid TSH", "Blood Glucose", "Vitamin B12", "Iron Studies"], price:199, rating:4.6, badge:"Budget Friendly" },
];

const PRODUCTS = [
  { id:1, name:"OmegaBoost Fish Oil", category:"Omega-3", price:599, rating:4.7, reviews:234, badge:"Bestseller", icon:"🐟" },
  { id:2, name:"VitaD3 + K2 Complex", category:"Vitamins", price:449, rating:4.8, reviews:189, badge:"New", icon:"☀️" },
  { id:3, name:"IronPlus with Folate", category:"Minerals", price:349, rating:4.6, reviews:156, badge:"", icon:"💊" },
  { id:4, name:"Ashwagandha KSM-66", category:"Herbs", price:699, rating:4.9, reviews:312, badge:"Top Rated", icon:"🌿" },
  { id:5, name:"Whey Protein Isolate", category:"Protein", price:1299, rating:4.7, reviews:445, badge:"", icon:"💪" },
  { id:6, name:"Gut Health Probiotic", category:"Digestive", price:799, rating:4.8, reviews:267, badge:"New", icon:"🦠" },
  { id:7, name:"Collagen Peptides", category:"Beauty", price:899, rating:4.6, reviews:198, badge:"", icon:"✨" },
  { id:8, name:"Magnesium Glycinate", category:"Minerals", price:499, rating:4.7, reviews:143, badge:"Trending", icon:"⚡" },
];

const REPORTS = [
  { id:1, name:"Complete Blood Count", date:"Mar 1, 2025", status:"Analyzed", risk:"Low" },
  { id:2, name:"Lipid Profile", date:"Jan 15, 2025", status:"Analyzed", risk:"Medium" },
  { id:3, name:"HbA1c + Glucose", date:"Nov 28, 2024", status:"Analyzed", risk:"Low" },
];

const BLOOD_MARKERS = [
  { name:"Hemoglobin", value:"14.2", unit:"g/dL", range:"13.5-17.5", status:"normal" },
  { name:"WBC Count", value:"11.2", unit:"K/µL", range:"4.5-11.0", status:"high" },
  { name:"Platelets", value:"180", unit:"K/µL", range:"150-400", status:"normal" },
  { name:"Blood Glucose", value:"105", unit:"mg/dL", range:"70-100", status:"high" },
  { name:"Cholesterol", value:"195", unit:"mg/dL", range:"<200", status:"normal" },
  { name:"Triglycerides", value:"165", unit:"mg/dL", range:"<150", status:"high" },
  { name:"HDL", value:"52", unit:"mg/dL", range:">40", status:"normal" },
  { name:"LDL", value:"115", unit:"mg/dL", range:"<130", status:"normal" },
  { name:"HbA1c", value:"5.8", unit:"%", range:"<5.7", status:"high" },
  { name:"Vitamin D", value:"18", unit:"ng/mL", range:"30-100", status:"low" },
  { name:"Vitamin B12", value:"320", unit:"pg/mL", range:"200-900", status:"normal" },
  { name:"TSH", value:"2.8", unit:"mIU/L", range:"0.5-4.5", status:"normal" },
];

const MEAL_PLAN = {
  Monday: {
    breakfast: "Steel-cut oats with berries + 2 boiled eggs",
    lunch: "Grilled chicken salad with quinoa + olive oil dressing",
    dinner: "Baked salmon with steamed broccoli + brown rice",
    snacks: "Greek yogurt + mixed nuts",
  },
  Tuesday: {
    breakfast: "Whole grain toast + avocado + poached eggs",
    lunch: "Lentil soup with whole grain bread + mixed salad",
    dinner: "Tofu stir-fry with vegetables + brown rice noodles",
    snacks: "Apple + almond butter",
  },
  Wednesday: {
    breakfast: "Smoothie bowl: spinach, banana, protein powder",
    lunch: "Chickpea curry with brown rice",
    dinner: "Grilled fish tacos in lettuce wraps + salsa",
    snacks: "Hummus with carrot sticks",
  },
};

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function MedlensApp() {
  const [page, setPage] = useState("home");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedLab, setSelectedLab] = useState(null);
  const [selectedReport, setSelectedReport] = useState(null);
  const [lang, setLang] = useState("EN");
  const [uploadStep, setUploadStep] = useState(0);
  const [bookingStep, setBookingStep] = useState(0);
  const [paymentStep, setPaymentStep] = useState(0);
  const [notification, setNotification] = useState(null);
  const [activeDashTab, setActiveDashTab] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCat, setFilterCat] = useState("All");

  const nav = (p, extra) => {
    setPage(p);
    if (extra) {
      if (extra.doctor) setSelectedDoctor(extra.doctor);
      if (extra.lab) setSelectedLab(extra.lab);
      if (extra.report) setSelectedReport(extra.report);
    }
    window.scrollTo(0,0);
  };

  const notify = (msg, type="success") => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const addToCart = (p) => {
    setCartItems(c => {
      const ex = c.find(i => i.id === p.id);
      return ex ? c.map(i => i.id===p.id?{...i,qty:i.qty+1}:i) : [...c, {...p,qty:1}];
    });
    notify(`${p.name} added to cart 🛒`);
  };

  const cartCount = cartItems.reduce((s,i) => s+i.qty, 0);

  const LANGS = ["EN","HI","OD","BN"];

  return (
    <>
      <style>{css}</style>

      {/* Notification Toast */}
      {notification && (
        <div style={{
          position:"fixed", bottom:24, right:24, zIndex:1000,
          background: notification.type==="success" ? "var(--ink)" : "var(--red)",
          color:"white", padding:"12px 20px", borderRadius:12,
          fontSize:14, fontWeight:500, boxShadow:"var(--shadow-lg)",
          animation:"scaleIn .25s ease"
        }}>
          {notification.msg}
        </div>
      )}

      {/* Navbar */}
      <Navbar
        page={page} nav={nav} isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn} cartCount={cartCount}
        lang={lang} setLang={setLang} LANGS={LANGS}
        mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen}
      />

      {/* Pages */}
      {page === "home" && <HomePage nav={nav} />}
      {page === "auth" && <AuthPage authMode={authMode} setAuthMode={setAuthMode} setIsLoggedIn={setIsLoggedIn} nav={nav} notify={notify} />}
      {page === "dashboard" && <DashboardPage nav={nav} activeTab={activeDashTab} setActiveTab={setActiveDashTab} reports={REPORTS} />}
      {page === "upload" && <UploadPage nav={nav} step={uploadStep} setStep={setUploadStep} notify={notify} />}
      {page === "analysis" && <AnalysisPage nav={nav} markers={BLOOD_MARKERS} mealPlan={MEAL_PLAN} />}
      {page === "diet" && <DietPage nav={nav} mealPlan={MEAL_PLAN} />}
      {page === "doctors" && <DoctorsPage nav={nav} doctors={DOCTORS} />}
      {page === "doctor-profile" && <DoctorProfilePage nav={nav} doctor={selectedDoctor} step={bookingStep} setStep={setBookingStep} notify={notify} />}
      {page === "labs" && <LabsPage nav={nav} labs={LABS} />}
      {page === "lab-booking" && <LabBookingPage nav={nav} lab={selectedLab} step={bookingStep} setStep={setBookingStep} notify={notify} />}
      {page === "marketplace" && <MarketplacePage nav={nav} products={PRODUCTS} addToCart={addToCart} searchQuery={searchQuery} setSearchQuery={setSearchQuery} filterCat={filterCat} setFilterCat={setFilterCat} />}
      {page === "cart" && <CartPage nav={nav} cartItems={cartItems} setCartItems={setCartItems} />}
      {page === "payment" && <PaymentPage nav={nav} step={paymentStep} setStep={setPaymentStep} notify={notify} />}
      {page === "success" && <SuccessPage nav={nav} />}
      {page === "profile" && <ProfilePage nav={nav} />}
    </>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar({ page, nav, isLoggedIn, setIsLoggedIn, cartCount, lang, setLang, LANGS, mobileMenuOpen, setMobileMenuOpen }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <nav style={{
      position:"sticky", top:0, zIndex:90,
      background: scrolled ? "rgba(255,255,255,0.95)" : "white",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom:`1px solid ${scrolled?"var(--ink-15)":"var(--ink-7)"}`,
      transition:"all .3s ease",
    }}>
      <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 24px", height:64, display:"flex", alignItems:"center", gap:8 }}>
        {/* Logo */}
        <div style={{ display:"flex", alignItems:"center", gap:8, cursor:"pointer", marginRight:"auto" }} onClick={() => nav("home")}>
          <div style={{ width:34, height:34, background:"linear-gradient(135deg,var(--blue),#4F9BFF)", borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center" }}>
            <Icon d={Icons.activity} size={18} stroke="white" sw={2} />
          </div>
          <span style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:20, color:"var(--ink)", letterSpacing:"-.5px" }}>
            Med<span style={{ color:"var(--blue)" }}>lens</span>
          </span>
        </div>

        {/* Desktop Links */}
        <div style={{ display:"flex", alignItems:"center", gap:2 }} className="desktop-nav">
          {[
            { label:"Features", p:"home" },
            { label:"Doctors", p:"doctors" },
            { label:"Labs", p:"labs" },
            { label:"Supplements", p:"marketplace" },
          ].map(l => (
            <button key={l.p} className="btn btn-ghost btn-sm" style={{ color: page===l.p ? "var(--blue)" : "var(--ink-70)" }} onClick={() => nav(l.p)}>
              {l.label}
            </button>
          ))}
        </div>

        <div style={{ display:"flex", alignItems:"center", gap:8, marginLeft:16 }}>
          {/* Lang Switcher */}
          <div style={{ position:"relative" }}>
            <select className="input select" style={{ width:"auto", padding:"6px 28px 6px 10px", fontSize:12, fontWeight:600 }}
              value={lang} onChange={e=>setLang(e.target.value)}>
              {LANGS.map(l => <option key={l}>{l}</option>)}
            </select>
          </div>

          {isLoggedIn ? (
            <>
              <button className="btn btn-ghost btn-sm" style={{ position:"relative" }} onClick={() => nav("cart")}>
                <Icon d={Icons.cart} size={18} />
                {cartCount > 0 && (
                  <span style={{ position:"absolute", top:2, right:2, width:16, height:16, background:"var(--red)", borderRadius:"50%", fontSize:10, fontWeight:700, color:"white", display:"flex", alignItems:"center", justifyContent:"center" }}>
                    {cartCount}
                  </span>
                )}
              </button>
              <button className="btn btn-ghost btn-sm" onClick={() => nav("dashboard")}>
                <Icon d={Icons.user} size={18} />
                Dashboard
              </button>
              <button className="btn btn-outline btn-sm" onClick={() => { setIsLoggedIn(false); nav("home"); }}>
                <Icon d={Icons.logout} size={16} /> Sign Out
              </button>
            </>
          ) : (
            <>
              <button className="btn btn-ghost btn-sm" onClick={() => nav("auth")}>Sign In</button>
              <button className="btn btn-primary btn-sm" onClick={() => nav("auth")}>Get Started</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
function HomePage({ nav }) {
  const features = [
    { icon: Icons.droplets, color:"var(--blue)", bg:"var(--blue-pale)", title:"AI Report Analysis", desc:"Upload your blood reports and get instant AI-powered analysis with personalized insights." },
    { icon: Icons.leaf, color:"var(--green)", bg:"var(--green-pale)", title:"Personalized Diet", desc:"Get custom meal plans based on your blood markers, age, weight, and food preferences." },
    { icon: Icons.stethoscope, color:"#8B5CF6", bg:"#F3F0FF", title:"Book Doctors", desc:"Find specialists and book appointments at top hospitals across India." },
    { icon: Icons.flask, color:"var(--amber)", bg:"var(--amber-pale)", title:"Lab at Home", desc:"Schedule home blood sample collection from certified labs near you." },
    { icon: Icons.package, color:"var(--red)", bg:"var(--red-pale)", title:"Supplements Shop", desc:"Purchase doctor-recommended supplements and nutrition products." },
    { icon: Icons.shield, color:"var(--blue-dark)", bg:"var(--blue-mid)", title:"Health Tracking", desc:"Monitor your health trends over time with smart insights and history." },
  ];

  const stats = [
    { val:"50,000+", label:"Reports Analyzed" },
    { val:"1,200+", label:"Doctors Listed" },
    { val:"98%", label:"User Satisfaction" },
    { val:"200+", label:"Partner Labs" },
  ];

  return (
    <div>
      {/* Hero */}
      <section style={{ background:"linear-gradient(160deg, #F0F6FF 0%, #FAFBFE 50%, #F0FFF8 100%)", padding:"80px 24px 100px", overflow:"hidden", position:"relative" }}>
        <div style={{ position:"absolute", inset:0, backgroundImage:"radial-gradient(circle at 30% 50%, rgba(26,107,255,.06) 0%, transparent 60%), radial-gradient(circle at 70% 30%, rgba(18,176,110,.05) 0%, transparent 50%)" }} />
        <div style={{ maxWidth:1100, margin:"0 auto", display:"grid", gridTemplateColumns:"1fr 1fr", gap:60, alignItems:"center" }}>
          <div className="fade-up">
            <span className="badge badge-blue" style={{ marginBottom:16 }}>
              <Icon d={Icons.zap} size={12} sw={2} /> AI-Powered Healthcare
            </span>
            <h1 style={{ fontFamily:"var(--font-display)", fontSize:"clamp(36px, 5vw, 54px)", fontWeight:800, lineHeight:1.1, color:"var(--ink)", marginBottom:20 }}>
              Your Health,<br />
              <span className="gradient-text">Understood Deeply</span>
            </h1>
            <p style={{ fontSize:18, color:"var(--ink-70)", lineHeight:1.7, marginBottom:32, maxWidth:480 }}>
              Upload your blood reports and let Medlens AI analyze, interpret, and create a personalized health roadmap — all in seconds.
            </p>
            <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
              <button className="btn btn-primary btn-lg" onClick={() => nav("auth")}>
                <Icon d={Icons.upload} size={18} /> Analyze My Report
              </button>
              <button className="btn btn-outline btn-lg" onClick={() => nav("doctors")}>
                <Icon d={Icons.stethoscope} size={18} /> Find Doctors
              </button>
            </div>
            <div style={{ display:"flex", gap:24, marginTop:32 }}>
              {["NABH Certified","256-bit Encrypted","HIPAA Compliant"].map(t => (
                <div key={t} style={{ display:"flex", alignItems:"center", gap:6, fontSize:13, color:"var(--ink-40)" }}>
                  <Icon d={Icons.check} size={14} stroke="var(--green)" sw={2.5} />
                  {t}
                </div>
              ))}
            </div>
          </div>

          {/* Hero Visual */}
          <div className="fade-up delay-2" style={{ position:"relative" }}>
            <div style={{ background:"white", borderRadius:24, padding:24, boxShadow:"var(--shadow-lg)", position:"relative", zIndex:2 }}>
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:20 }}>
                <div style={{ width:42, height:42, background:"var(--blue-pale)", borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <Icon d={Icons.activity} size={22} stroke="var(--blue)" sw={2} />
                </div>
                <div>
                  <div style={{ fontWeight:700, fontSize:15, color:"var(--ink)" }}>AI Analysis Complete</div>
                  <div style={{ fontSize:12, color:"var(--ink-40)" }}>Just now • CBC Report</div>
                </div>
                <span className="badge badge-green" style={{ marginLeft:"auto" }}>✓ Done</span>
              </div>
              {[
                { name:"Hemoglobin", val:"14.2", status:"normal", pct:72 },
                { name:"Blood Sugar", val:"105", status:"watch", pct:85 },
                { name:"Vitamin D", val:"18", status:"low", pct:30 },
                { name:"Cholesterol", val:"195", status:"normal", pct:65 },
              ].map(m => (
                <div key={m.name} style={{ marginBottom:14 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5, fontSize:13 }}>
                    <span style={{ color:"var(--ink-70)", fontWeight:500 }}>{m.name}</span>
                    <span style={{ fontWeight:700, color: m.status==="low"?"var(--red)": m.status==="watch"?"var(--amber)":"var(--green)" }}>
                      {m.val}
                    </span>
                  </div>
                  <div className="progress">
                    <div className="progress-fill" style={{
                      width:`${m.pct}%`,
                      background: m.status==="low"?"var(--red)": m.status==="watch"?"var(--amber)":"var(--green)"
                    }} />
                  </div>
                </div>
              ))}
              <div style={{ background:"var(--green-pale)", borderRadius:12, padding:"12px 16px", marginTop:16, display:"flex", gap:10 }}>
                <Icon d={Icons.leaf} size={18} stroke="var(--green)" sw={2} />
                <div style={{ fontSize:13, color:"var(--green-dark)", fontWeight:500 }}>
                  <strong>Diet Recommendation:</strong> Increase Vitamin D intake, reduce refined sugars
                </div>
              </div>
            </div>
            {/* Floating badges */}
            <div className="float" style={{ position:"absolute", top:-16, right:-16, background:"var(--amber-pale)", borderRadius:12, padding:"10px 16px", boxShadow:"var(--shadow)" }}>
              <div style={{ fontSize:20 }}>🎯</div>
              <div style={{ fontSize:12, fontWeight:700, color:"var(--amber)" }}>Personalized</div>
            </div>
            <div className="float" style={{ animationDelay:".8s", position:"absolute", bottom:-12, left:-16, background:"var(--blue-pale)", borderRadius:12, padding:"10px 16px", boxShadow:"var(--shadow)" }}>
              <div style={{ fontSize:20 }}>🔬</div>
              <div style={{ fontSize:12, fontWeight:700, color:"var(--blue)" }}>AI-Powered</div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background:"var(--blue)", padding:"40px 24px" }}>
        <div style={{ maxWidth:900, margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:0 }}>
          {stats.map((s,i) => (
            <div key={i} style={{ textAlign:"center", padding:"8px 24px", borderRight: i<3?"1px solid rgba(255,255,255,.2)":"none" }}>
              <div style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:32, color:"white" }}>{s.val}</div>
              <div style={{ fontSize:13, color:"rgba(255,255,255,.7)", marginTop:4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ padding:"80px 24px", background:"var(--surface)" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:56 }}>
            <span className="section-label">Everything You Need</span>
            <h2 style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:"clamp(28px,4vw,40px)", color:"var(--ink)", marginTop:8 }}>
              Complete Healthcare Platform
            </h2>
            <p style={{ color:"var(--ink-70)", marginTop:12, maxWidth:520, margin:"12px auto 0" }}>
              From AI-powered diagnostics to specialist bookings — your entire health journey in one place.
            </p>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20 }}>
            {features.map((f,i) => (
              <div key={i} className="card-hover fade-up" style={{ animationDelay:`${i*.1}s`, background:"white", borderRadius:var_radius, padding:28, border:"1px solid var(--ink-15)" }}>
                <div style={{ width:48, height:48, background:f.bg, borderRadius:14, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:16 }}>
                  <Icon d={f.icon} size={24} stroke={f.color} sw={1.8} />
                </div>
                <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:18, color:"var(--ink)", marginBottom:8 }}>{f.title}</h3>
                <p style={{ fontSize:14, color:"var(--ink-70)", lineHeight:1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section style={{ padding:"80px 24px" }}>
        <div style={{ maxWidth:900, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:56 }}>
            <span className="section-label">Simple Process</span>
            <h2 style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:"clamp(28px,4vw,40px)", color:"var(--ink)", marginTop:8 }}>
              How Medlens Works
            </h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, position:"relative" }}>
            {[
              { n:1, icon:Icons.upload, title:"Upload Report", desc:"Upload PDF or image of your blood report" },
              { n:2, icon:Icons.eye, title:"AI Analysis", desc:"Our AI scans and analyzes every marker" },
              { n:3, icon:Icons.activity, title:"Get Insights", desc:"Receive detailed health insights and risks" },
              { n:4, icon:Icons.leaf, title:"Follow Plan", desc:"Act on personalized diet and lifestyle plan" },
            ].map((s,i) => (
              <div key={i} style={{ textAlign:"center", position:"relative" }}>
                {i < 3 && <div style={{ position:"absolute", top:28, left:"60%", right:0, height:2, background:"linear-gradient(90deg,var(--blue),transparent)", zIndex:0 }} />}
                <div style={{ width:56, height:56, background:"linear-gradient(135deg,var(--blue),#4F9BFF)", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px", position:"relative", zIndex:1, boxShadow:"0 4px 16px rgba(26,107,255,.3)" }}>
                  <Icon d={s.icon} size={24} stroke="white" sw={1.8} />
                </div>
                <div style={{ fontWeight:700, color:"var(--blue)", fontSize:12, marginBottom:6 }}>Step {s.n}</div>
                <div style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:16, color:"var(--ink)", marginBottom:8 }}>{s.title}</div>
                <div style={{ fontSize:13, color:"var(--ink-70)", lineHeight:1.5 }}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding:"80px 24px", background:"linear-gradient(135deg,var(--blue) 0%,var(--blue-dark) 100%)", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, backgroundImage:"radial-gradient(circle at 80% 50%, rgba(255,255,255,.08) 0%, transparent 50%)" }} />
        <div style={{ maxWidth:600, margin:"0 auto", textAlign:"center", position:"relative" }}>
          <h2 style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:"clamp(28px,4vw,40px)", color:"white", marginBottom:16 }}>
            Start Your Health Journey Today
          </h2>
          <p style={{ color:"rgba(255,255,255,.8)", fontSize:17, marginBottom:32 }}>
            Upload your blood report and receive a complete AI analysis in under 60 seconds.
          </p>
          <button className="btn btn-lg" style={{ background:"white", color:"var(--blue)", fontWeight:700 }} onClick={() => nav("auth")}>
            Get Free Analysis <Icon d={Icons.arrow} size={18} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background:"var(--ink)", padding:"48px 24px 24px", color:"rgba(255,255,255,.6)" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:32 }}>
            <div style={{ width:32, height:32, background:"linear-gradient(135deg,var(--blue),#4F9BFF)", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center" }}>
              <Icon d={Icons.activity} size={16} stroke="white" sw={2} />
            </div>
            <span style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:18, color:"white" }}>Med<span style={{ color:"#4F9BFF" }}>lens</span></span>
          </div>
          <div style={{ borderTop:"1px solid rgba(255,255,255,.1)", paddingTop:24, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div style={{ fontSize:13 }}>© 2025 Medlens Health Technologies. All rights reserved.</div>
            <div style={{ display:"flex", gap:16, fontSize:13 }}>
              <span style={{ cursor:"pointer" }}>Privacy</span>
              <span style={{ cursor:"pointer" }}>Terms</span>
              <span style={{ cursor:"pointer" }}>Contact</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// CSS var helper for JSX
const var_radius = "var(--radius)";

// ─── AUTH PAGE ────────────────────────────────────────────────────────────────
function AuthPage({ authMode, setAuthMode, setIsLoggedIn, nav, notify }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name:"", email:"", password:"", age:"", gender:"", height:"", weight:"", food:"veg" });

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
    notify("Welcome back to Medlens! 👋");
    nav("dashboard");
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (step === 1) { setStep(2); return; }
    setIsLoggedIn(true);
    notify("Account created successfully! 🎉");
    nav("dashboard");
  };

  const f = (k) => e => setForm(p => ({...p, [k]: e.target.value}));

  return (
    <div style={{ minHeight:"calc(100vh - 64px)", background:"var(--surface)", display:"flex", alignItems:"center", justifyContent:"center", padding:24 }}>
      <div className="scale-in" style={{ background:"white", borderRadius:24, padding:"40px", width:"100%", maxWidth:460, boxShadow:"var(--shadow-lg)" }}>
        <div style={{ textAlign:"center", marginBottom:32 }}>
          <div style={{ width:56, height:56, background:"var(--blue-pale)", borderRadius:16, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px" }}>
            <Icon d={Icons.shield} size={28} stroke="var(--blue)" sw={1.8} />
          </div>
          <h2 style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:26, color:"var(--ink)" }}>
            {authMode === "login" ? "Welcome Back" : step===1 ? "Create Account" : "Health Profile"}
          </h2>
          <p style={{ color:"var(--ink-40)", fontSize:14, marginTop:6 }}>
            {authMode === "login" ? "Sign in to your Medlens account" : step===1 ? "Join 50,000+ health-conscious users" : "Tell us about yourself for personalized insights"}
          </p>
        </div>

        {authMode === "signup" && (
          <div style={{ display:"flex", gap:8, marginBottom:24 }}>
            {["Account Info","Health Profile"].map((s,i) => (
              <div key={i} style={{ flex:1, textAlign:"center" }}>
                <div style={{ height:3, borderRadius:3, background: step>i ? "var(--blue)" : "var(--ink-15)", marginBottom:6, transition:"background .3s" }} />
                <div style={{ fontSize:11, fontWeight:600, color: step>i ? "var(--blue)" : "var(--ink-40)" }}>{s}</div>
              </div>
            ))}
          </div>
        )}

        <form onSubmit={authMode==="login" ? handleLogin : handleSignup}>
          {authMode === "login" ? (
            <>
              <div style={{ marginBottom:16 }}>
                <label style={{ fontSize:13, fontWeight:600, color:"var(--ink-70)", display:"block", marginBottom:6 }}>Email Address</label>
                <div style={{ position:"relative" }}>
                  <Icon d={Icons.mail} size={16} stroke="var(--ink-40)" style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)" }} />
                  <input className="input" type="email" placeholder="you@example.com" style={{ paddingLeft:40 }} required />
                </div>
              </div>
              <div style={{ marginBottom:24 }}>
                <label style={{ fontSize:13, fontWeight:600, color:"var(--ink-70)", display:"block", marginBottom:6 }}>Password</label>
                <div style={{ position:"relative" }}>
                  <Icon d={Icons.lock} size={16} stroke="var(--ink-40)" />
                  <input className="input" type="password" placeholder="Enter password" required />
                </div>
              </div>
            </>
          ) : step === 1 ? (
            <>
              <div style={{ marginBottom:16 }}>
                <label style={{ fontSize:13, fontWeight:600, color:"var(--ink-70)", display:"block", marginBottom:6 }}>Full Name</label>
                <input className="input" placeholder="Dr. / Mr. / Mrs." value={form.name} onChange={f("name")} required />
              </div>
              <div style={{ marginBottom:16 }}>
                <label style={{ fontSize:13, fontWeight:600, color:"var(--ink-70)", display:"block", marginBottom:6 }}>Email Address</label>
                <input className="input" type="email" placeholder="you@example.com" value={form.email} onChange={f("email")} required />
              </div>
              <div style={{ marginBottom:24 }}>
                <label style={{ fontSize:13, fontWeight:600, color:"var(--ink-70)", display:"block", marginBottom:6 }}>Password</label>
                <input className="input" type="password" placeholder="Min. 8 characters" value={form.password} onChange={f("password")} required />
              </div>
            </>
          ) : (
            <>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:14 }}>
                <div>
                  <label style={{ fontSize:13, fontWeight:600, color:"var(--ink-70)", display:"block", marginBottom:6 }}>Age</label>
                  <input className="input" type="number" placeholder="25" value={form.age} onChange={f("age")} required />
                </div>
                <div>
                  <label style={{ fontSize:13, fontWeight:600, color:"var(--ink-70)", display:"block", marginBottom:6 }}>Gender</label>
                  <select className="input select" value={form.gender} onChange={f("gender")} required>
                    <option value="">Select</option>
                    <option>Male</option><option>Female</option><option>Other</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize:13, fontWeight:600, color:"var(--ink-70)", display:"block", marginBottom:6 }}>Height (cm)</label>
                  <input className="input" type="number" placeholder="170" value={form.height} onChange={f("height")} required />
                </div>
                <div>
                  <label style={{ fontSize:13, fontWeight:600, color:"var(--ink-70)", display:"block", marginBottom:6 }}>Weight (kg)</label>
                  <input className="input" type="number" placeholder="70" value={form.weight} onChange={f("weight")} required />
                </div>
              </div>
              <div style={{ marginBottom:24 }}>
                <label style={{ fontSize:13, fontWeight:600, color:"var(--ink-70)", display:"block", marginBottom:10 }}>Food Preference</label>
                <div style={{ display:"flex", gap:10 }}>
                  {["veg","nonveg"].map(o => (
                    <label key={o} style={{ flex:1, display:"flex", alignItems:"center", gap:8, padding:"11px 16px", border:`1.5px solid ${form.food===o?"var(--blue)":"var(--ink-15)"}`, borderRadius:10, cursor:"pointer", background: form.food===o ? "var(--blue-pale)" : "white", transition:"all .2s" }}>
                      <input type="radio" name="food" value={o} checked={form.food===o} onChange={f("food")} style={{ display:"none" }} />
                      <span style={{ fontSize:18 }}>{o==="veg"?"🥗":"🍖"}</span>
                      <span style={{ fontSize:14, fontWeight:600, color: form.food===o ? "var(--blue)" : "var(--ink-70)" }}>{o==="veg"?"Vegetarian":"Non-Veg"}</span>
                    </label>
                  ))}
                </div>
              </div>
            </>
          )}

          <button type="submit" className="btn btn-primary" style={{ width:"100%", justifyContent:"center", padding:"13px", fontSize:15 }}>
            {authMode==="login" ? "Sign In" : step===1 ? "Continue →" : "Create Account"}
          </button>
        </form>

        <div style={{ textAlign:"center", marginTop:20, fontSize:14, color:"var(--ink-40)" }}>
          {authMode === "login" ? (
            <>Don't have an account? <span style={{ color:"var(--blue)", cursor:"pointer", fontWeight:600 }} onClick={()=>{setAuthMode("signup");setStep(1);}}>Sign Up</span></>
          ) : (
            <>Already have an account? <span style={{ color:"var(--blue)", cursor:"pointer", fontWeight:600 }} onClick={()=>setAuthMode("login")}>Sign In</span></>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
function DashboardPage({ nav, activeTab, setActiveTab, reports }) {
  const tabs = [
    { id:"overview", label:"Overview", icon:Icons.home },
    { id:"reports", label:"Reports", icon:Icons.chart },
    { id:"diet", label:"Diet Plan", icon:Icons.leaf },
    { id:"appointments", label:"Appointments", icon:Icons.stethoscope },
    { id:"history", label:"Payments", icon:Icons.zap },
  ];

  const metrics = [
    { label:"Reports Uploaded", val:"3", icon:Icons.chart, color:"var(--blue)", bg:"var(--blue-pale)", trend:"+1 this month" },
    { label:"Diet Adherence", val:"78%", icon:Icons.leaf, color:"var(--green)", bg:"var(--green-pale)", trend:"Good progress" },
    { label:"Appointments", val:"2", icon:Icons.stethoscope, color:"#8B5CF6", bg:"#F3F0FF", trend:"1 upcoming" },
    { label:"Health Score", val:"82", icon:Icons.heart, color:"var(--red)", bg:"var(--red-pale)", trend:"+5 from last check" },
  ];

  return (
    <div style={{ minHeight:"calc(100vh - 64px)", background:"var(--surface)" }}>
      {/* Top Banner */}
      <div style={{ background:"linear-gradient(135deg,var(--blue),var(--blue-dark))", padding:"28px 24px" }}>
        <div style={{ maxWidth:1100, margin:"0 auto", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div>
            <h1 style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:24, color:"white" }}>Good morning, Arjun 👋</h1>
            <p style={{ color:"rgba(255,255,255,.7)", fontSize:14, marginTop:4 }}>Your health is looking good. Last check: March 1, 2025</p>
          </div>
          <button className="btn" style={{ background:"rgba(255,255,255,.15)", color:"white", backdropFilter:"blur(8px)" }} onClick={() => nav("upload")}>
            <Icon d={Icons.upload} size={16} /> Upload New Report
          </button>
        </div>
      </div>

      <div style={{ maxWidth:1100, margin:"0 auto", padding:"24px" }}>
        {/* Tabs */}
        <div style={{ display:"flex", gap:4, marginBottom:24, background:"white", padding:4, borderRadius:12, border:"1px solid var(--ink-15)", width:"fit-content" }}>
          {tabs.map(t => (
            <button key={t.id} className="btn btn-sm" style={{
              background: activeTab===t.id ? "var(--blue)" : "transparent",
              color: activeTab===t.id ? "white" : "var(--ink-70)",
              border:"none",
            }} onClick={() => setActiveTab(t.id)}>
              <Icon d={t.icon} size={15} stroke={activeTab===t.id?"white":"currentColor"} /> {t.label}
            </button>
          ))}
        </div>

        {activeTab === "overview" && (
          <>
            {/* Metrics */}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:24 }}>
              {metrics.map((m,i) => (
                <div key={i} className="stat-card card-hover fade-up" style={{ animationDelay:`${i*.08}s` }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                    <div>
                      <div style={{ fontSize:12, color:"var(--ink-40)", marginBottom:8 }}>{m.label}</div>
                      <div style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:28, color:"var(--ink)" }}>{m.val}</div>
                      <div style={{ fontSize:12, color:m.color, marginTop:4 }}>{m.trend}</div>
                    </div>
                    <div style={{ width:40, height:40, background:m.bg, borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center" }}>
                      <Icon d={m.icon} size={20} stroke={m.color} sw={1.8} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Reports + Quick Actions */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr .5fr", gap:16 }}>
              <div style={{ background:"white", borderRadius:var_radius, border:"1px solid var(--ink-15)", overflow:"hidden" }}>
                <div style={{ padding:"16px 20px", borderBottom:"1px solid var(--ink-15)", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:16 }}>Recent Reports</h3>
                  <button className="btn btn-ghost btn-sm" onClick={() => setActiveTab("reports")}>View All</button>
                </div>
                <table className="table">
                  <thead><tr><th>Report</th><th>Date</th><th>Risk</th><th></th></tr></thead>
                  <tbody>
                    {reports.map(r => (
                      <tr key={r.id}>
                        <td style={{ fontWeight:600, color:"var(--ink)" }}>{r.name}</td>
                        <td>{r.date}</td>
                        <td><span className={`badge badge-${r.risk==="Low"?"green":"amber"}`}>{r.risk} Risk</span></td>
                        <td><button className="btn btn-ghost btn-sm" onClick={() => nav("analysis")}>View</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                <div style={{ background:"var(--blue)", borderRadius:var_radius, padding:20, cursor:"pointer" }} onClick={() => nav("upload")}>
                  <Icon d={Icons.upload} size={24} stroke="white" sw={1.8} />
                  <div style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:16, color:"white", marginTop:12 }}>Upload Report</div>
                  <div style={{ fontSize:13, color:"rgba(255,255,255,.7)", marginTop:4 }}>Get AI analysis instantly</div>
                </div>
                <div style={{ background:"var(--green-pale)", borderRadius:var_radius, padding:20, border:"1px solid rgba(18,176,110,.15)", cursor:"pointer" }} onClick={() => nav("doctors")}>
                  <Icon d={Icons.stethoscope} size={24} stroke="var(--green)" sw={1.8} />
                  <div style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:16, color:"var(--ink)", marginTop:12 }}>Book Doctor</div>
                  <div style={{ fontSize:13, color:"var(--ink-40)", marginTop:4 }}>1,200+ specialists</div>
                </div>
                <div style={{ background:"var(--amber-pale)", borderRadius:var_radius, padding:20, border:"1px solid rgba(245,158,11,.15)", cursor:"pointer" }} onClick={() => nav("marketplace")}>
                  <Icon d={Icons.package} size={24} stroke="var(--amber)" sw={1.8} />
                  <div style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:16, color:"var(--ink)", marginTop:12 }}>Buy Supplements</div>
                  <div style={{ fontSize:13, color:"var(--ink-40)", marginTop:4 }}>Based on your report</div>
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === "reports" && (
          <div style={{ background:"white", borderRadius:var_radius, border:"1px solid var(--ink-15)" }}>
            <div style={{ padding:"16px 20px", borderBottom:"1px solid var(--ink-15)", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:16 }}>All Reports</h3>
              <button className="btn btn-primary btn-sm" onClick={() => nav("upload")}>
                <Icon d={Icons.plus} size={14} /> New Report
              </button>
            </div>
            <table className="table">
              <thead><tr><th>Report Name</th><th>Upload Date</th><th>Status</th><th>Risk Level</th><th>Actions</th></tr></thead>
              <tbody>
                {reports.map(r => (
                  <tr key={r.id}>
                    <td style={{ fontWeight:600, color:"var(--ink)" }}>{r.name}</td>
                    <td>{r.date}</td>
                    <td><span className="badge badge-green">{r.status}</span></td>
                    <td><span className={`badge badge-${r.risk==="Low"?"green":"amber"}`}>{r.risk}</span></td>
                    <td style={{ display:"flex", gap:8 }}>
                      <button className="btn btn-outline btn-sm" onClick={() => nav("analysis")}>Analysis</button>
                      <button className="btn btn-ghost btn-sm" onClick={() => nav("diet")}>Diet Plan</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "diet" && <DietTabContent nav={nav} />}

        {activeTab === "appointments" && (
          <div style={{ background:"white", borderRadius:var_radius, border:"1px solid var(--ink-15)", padding:24 }}>
            <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:16, marginBottom:20 }}>Appointments & Lab Bookings</h3>
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              {[
                { type:"Doctor", name:"Dr. Priya Sharma", detail:"Cardiology Consultation", date:"Mar 18, 2025", time:"10:30 AM", status:"Upcoming" },
                { type:"Lab", name:"LifeCare Diagnostics", detail:"CBC + Lipid Profile", date:"Mar 20, 2025", time:"8:00 AM", status:"Confirmed" },
                { type:"Doctor", name:"Dr. Sunita Rao", detail:"Nutrition Consultation", date:"Feb 25, 2025", time:"2:00 PM", status:"Completed" },
              ].map((a,i) => (
                <div key={i} style={{ display:"flex", alignItems:"center", gap:16, padding:"16px", border:"1px solid var(--ink-15)", borderRadius:12 }}>
                  <div style={{ width:44, height:44, background: a.type==="Doctor" ? "var(--blue-pale)" : "var(--amber-pale)", borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <Icon d={a.type==="Doctor" ? Icons.stethoscope : Icons.flask} size={20} stroke={a.type==="Doctor"?"var(--blue)":"var(--amber)"} sw={1.8} />
                  </div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:700, color:"var(--ink)", fontSize:15 }}>{a.name}</div>
                    <div style={{ fontSize:13, color:"var(--ink-40)" }}>{a.detail} • {a.date} at {a.time}</div>
                  </div>
                  <span className={`badge badge-${a.status==="Upcoming"?"blue":a.status==="Confirmed"?"green":"gray"}`}>{a.status}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "history" && (
          <div style={{ background:"white", borderRadius:var_radius, border:"1px solid var(--ink-15)" }}>
            <div style={{ padding:"16px 20px", borderBottom:"1px solid var(--ink-15)" }}>
              <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:16 }}>Payment History</h3>
            </div>
            <table className="table">
              <thead><tr><th>Description</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead>
              <tbody>
                {[
                  { desc:"Dr. Priya Sharma - Cardiology", date:"Mar 1, 2025", amount:"₹800", status:"Paid" },
                  { desc:"LifeCare CBC + Lipid Panel", date:"Feb 20, 2025", amount:"₹299", status:"Paid" },
                  { desc:"OmegaBoost Fish Oil (x2)", date:"Feb 10, 2025", amount:"₹1,198", status:"Paid" },
                  { desc:"HbA1c Test - Metropolis", date:"Jan 15, 2025", amount:"₹249", status:"Paid" },
                ].map((p,i) => (
                  <tr key={i}>
                    <td style={{ fontWeight:500, color:"var(--ink)" }}>{p.desc}</td>
                    <td>{p.date}</td>
                    <td style={{ fontWeight:700, color:"var(--ink)" }}>{p.amount}</td>
                    <td><span className="badge badge-green">{p.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function DietTabContent({ nav }) {
  return (
    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
      <div style={{ background:"white", borderRadius:var_radius, border:"1px solid var(--ink-15)", padding:24 }}>
        <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, marginBottom:16 }}>Daily Targets</h3>
        {[
          { label:"Calories", val:"2,100", unit:"kcal", pct:72, color:"var(--blue)" },
          { label:"Protein", val:"85g", unit:"/ 120g", pct:71, color:"var(--green)" },
          { label:"Carbs", val:"200g", unit:"/ 250g", pct:80, color:"var(--amber)" },
          { label:"Fat", val:"55g", unit:"/ 70g", pct:79, color:"var(--red)" },
        ].map(t => (
          <div key={t.label} style={{ marginBottom:16 }}>
            <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:6 }}>
              <span style={{ color:"var(--ink-70)", fontWeight:500 }}>{t.label}</span>
              <span style={{ fontWeight:700, color:"var(--ink)" }}>{t.val} <span style={{ fontWeight:400, color:"var(--ink-40)" }}>{t.unit}</span></span>
            </div>
            <div className="progress">
              <div className="progress-fill" style={{ width:`${t.pct}%`, background:t.color }} />
            </div>
          </div>
        ))}
      </div>
      <div style={{ background:"white", borderRadius:var_radius, border:"1px solid var(--ink-15)", padding:24 }}>
        <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, marginBottom:16 }}>Today's Meals</h3>
        {[
          { meal:"Breakfast", foods:"Oats + berries + boiled eggs", cal:"420 kcal", done:true },
          { meal:"Lunch", foods:"Grilled chicken salad + quinoa", cal:"580 kcal", done:true },
          { meal:"Snack", foods:"Greek yogurt + nuts", cal:"230 kcal", done:false },
          { meal:"Dinner", foods:"Baked salmon + broccoli + rice", cal:"650 kcal", done:false },
        ].map(m => (
          <div key={m.meal} style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 0", borderBottom:"1px solid var(--ink-7)" }}>
            <div style={{ width:32, height:32, background: m.done ? "var(--green-pale)" : "var(--ink-7)", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center" }}>
              <Icon d={m.done ? Icons.check : Icons.plus} size={16} stroke={m.done?"var(--green)":"var(--ink-40)"} sw={2} />
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:600, fontSize:14, color:"var(--ink)" }}>{m.meal}</div>
              <div style={{ fontSize:12, color:"var(--ink-40)" }}>{m.foods}</div>
            </div>
            <span style={{ fontSize:12, fontWeight:600, color:"var(--ink-40)" }}>{m.cal}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── UPLOAD PAGE ──────────────────────────────────────────────────────────────
function UploadPage({ nav, step, setStep, notify }) {
  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);

  const handleFile = (f) => {
    setFile(f);
    setStep(1);
  };

  const handleAnalyze = () => {
    setAnalyzing(true);
    setStep(2);
    setTimeout(() => {
      setAnalyzing(false);
      notify("Analysis complete! Viewing your results...");
      nav("analysis");
    }, 3000);
  };

  return (
    <div style={{ minHeight:"calc(100vh - 64px)", background:"var(--surface)", padding:"48px 24px" }}>
      <div style={{ maxWidth:680, margin:"0 auto" }}>
        <div className="fade-up" style={{ marginBottom:32 }}>
          <span className="section-label">AI Analysis</span>
          <h1 style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:32, color:"var(--ink)", marginTop:8 }}>
            Upload Blood Report
          </h1>
          <p style={{ color:"var(--ink-70)", marginTop:8 }}>
            We'll extract and analyze every marker using AI
          </p>
        </div>

        {/* Progress */}
        <div style={{ display:"flex", gap:0, marginBottom:32, background:"white", borderRadius:12, border:"1px solid var(--ink-15)", overflow:"hidden" }}>
          {["Upload File","Confirm Details","AI Analyzing","Results"].map((s,i) => (
            <div key={i} style={{ flex:1, padding:"14px 0", textAlign:"center", background: step>i?"var(--blue)": step===i?"var(--blue-pale)":"white", transition:"background .3s" }}>
              <div style={{ fontSize:12, fontWeight:700, color: step>i?"white": step===i?"var(--blue)":"var(--ink-40)" }}>{s}</div>
            </div>
          ))}
        </div>

        {step === 0 && (
          <div className="fade-up"
            onDragOver={e=>{e.preventDefault();setDragging(true)}}
            onDragLeave={()=>setDragging(false)}
            onDrop={e=>{e.preventDefault();setDragging(false);if(e.dataTransfer.files[0])handleFile(e.dataTransfer.files[0])}}
            style={{
              border:`2px dashed ${dragging?"var(--blue)":"var(--ink-15)"}`,
              borderRadius:20, background: dragging?"var(--blue-pale)":"white",
              padding:"60px 32px", textAlign:"center", transition:"all .2s", cursor:"pointer"
            }}
            onClick={() => document.getElementById("fileInput").click()}
          >
            <div style={{ width:72, height:72, background:"var(--blue-pale)", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 20px" }}>
              <Icon d={Icons.upload} size={32} stroke="var(--blue)" sw={1.5} />
            </div>
            <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:20, color:"var(--ink)", marginBottom:8 }}>
              Drop your report here
            </h3>
            <p style={{ color:"var(--ink-40)", fontSize:14, marginBottom:20 }}>
              Supports PDF, JPG, PNG up to 10MB
            </p>
            <button className="btn btn-primary">
              <Icon d={Icons.upload} size={16} /> Choose File
            </button>
            <input id="fileInput" type="file" style={{ display:"none" }} onChange={e=>e.target.files[0]&&handleFile(e.target.files[0])} accept=".pdf,.jpg,.jpeg,.png" />
          </div>
        )}

        {step === 1 && file && (
          <div className="fade-up">
            <div style={{ background:"white", borderRadius:var_radius, border:"1px solid var(--ink-15)", padding:24, marginBottom:20 }}>
              <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:20 }}>
                <div style={{ width:48, height:48, background:"var(--blue-pale)", borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <Icon d={Icons.chart} size={24} stroke="var(--blue)" sw={1.8} />
                </div>
                <div>
                  <div style={{ fontWeight:700, color:"var(--ink)" }}>{file.name}</div>
                  <div style={{ fontSize:13, color:"var(--ink-40)" }}>{(file.size/1024/1024).toFixed(2)} MB • Ready to analyze</div>
                </div>
                <span className="badge badge-green" style={{ marginLeft:"auto" }}>✓ Uploaded</span>
              </div>
              <div style={{ background:"var(--surface)", borderRadius:10, padding:16 }}>
                <div style={{ fontSize:13, fontWeight:600, color:"var(--ink-70)", marginBottom:12 }}>Your health profile will be used:</div>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8 }}>
                  {[
                    { label:"Age", val:"28 years" },
                    { label:"Gender", val:"Male" },
                    { label:"Height", val:"175 cm" },
                    { label:"Weight", val:"72 kg" },
                    { label:"BMI", val:"23.5" },
                    { label:"Diet", val:"Non-Veg" },
                  ].map(d => (
                    <div key={d.label} style={{ background:"white", borderRadius:8, padding:"8px 12px" }}>
                      <div style={{ fontSize:11, color:"var(--ink-40)" }}>{d.label}</div>
                      <div style={{ fontWeight:700, fontSize:14, color:"var(--ink)" }}>{d.val}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <button className="btn btn-primary btn-lg" style={{ width:"100%", justifyContent:"center" }} onClick={handleAnalyze}>
              <Icon d={Icons.zap} size={18} /> Analyze with AI
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="fade-up" style={{ textAlign:"center", padding:"48px 0" }}>
            <div style={{ width:80, height:80, background:"var(--blue-pale)", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 24px", position:"relative" }}>
              <div style={{ width:64, height:64, border:"3px solid var(--blue)", borderTopColor:"transparent", borderRadius:"50%", animation:"spin 1s linear infinite" }} />
              <Icon d={Icons.activity} size={28} stroke="var(--blue)" style={{ position:"absolute" }} sw={2} />
            </div>
            <h3 style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:22, color:"var(--ink)", marginBottom:8 }}>Analyzing Your Report</h3>
            <p style={{ color:"var(--ink-70)", marginBottom:24 }}>AI is processing every biomarker...</p>
            <div style={{ display:"flex", flexDirection:"column", gap:8, maxWidth:360, margin:"0 auto" }}>
              {["OCR text extraction complete ✓", "Identifying biomarkers...", "Comparing with normal ranges...", "Generating diet recommendations..."].map((t,i) => (
                <div key={i} style={{ background:"white", borderRadius:10, padding:"10px 16px", fontSize:13, color: i<2?"var(--green)":"var(--ink-40)", display:"flex", alignItems:"center", gap:8, border:"1px solid var(--ink-15)" }}>
                  {i < 2 ? <Icon d={Icons.check} size={14} stroke="var(--green)" sw={2.5} /> : <div style={{ width:12, height:12, borderRadius:"50%", border:"2px solid var(--ink-40)", borderTopColor:"transparent", animation:"spin .8s linear infinite" }} />}
                  {t}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── ANALYSIS PAGE ────────────────────────────────────────────────────────────
function AnalysisPage({ nav, markers, mealPlan }) {
  const [activeSection, setActiveSection] = useState("summary");
  const abnormal = markers.filter(m => m.status !== "normal");
  const normal = markers.filter(m => m.status === "normal");

  const sections = ["summary","markers","diet","weekly-plan"];

  return (
    <div style={{ minHeight:"calc(100vh - 64px)", background:"var(--surface)" }}>
      {/* Hero */}
      <div style={{ background:"linear-gradient(135deg,#0B1220,#1A3A7A)", padding:"40px 24px" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"start" }}>
            <div>
              <span className="badge" style={{ background:"rgba(255,255,255,.15)", color:"white", marginBottom:12 }}>AI Analysis Report</span>
              <h1 style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:28, color:"white" }}>Complete Blood Count Analysis</h1>
              <p style={{ color:"rgba(255,255,255,.6)", fontSize:14, marginTop:4 }}>Analyzed on March 1, 2025 • Based on your health profile</p>
            </div>
            <div style={{ textAlign:"right" }}>
              <div style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:48, color:"white" }}>72</div>
              <div style={{ fontSize:12, color:"rgba(255,255,255,.6)" }}>Health Score</div>
              <span className="badge badge-amber" style={{ marginTop:8 }}>Moderate Risk</span>
            </div>
          </div>
          {/* Nav pills */}
          <div style={{ display:"flex", gap:8, marginTop:24 }}>
            {["summary","markers","diet","weekly-plan"].map(s => (
              <button key={s} className="btn btn-sm" style={{
                background: activeSection===s ? "white" : "rgba(255,255,255,.1)",
                color: activeSection===s ? "var(--blue)" : "rgba(255,255,255,.8)",
                border:"none", textTransform:"capitalize"
              }} onClick={()=>setActiveSection(s)}>
                {s.replace("-"," ")}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth:1100, margin:"0 auto", padding:"24px" }}>
        {activeSection === "summary" && (
          <div className="fade-in" style={{ display:"grid", gridTemplateColumns:"2fr 1fr", gap:20 }}>
            <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
              {/* Risk Summary */}
              <div style={{ background:"white", borderRadius:var_radius, border:"1px solid var(--ink-15)", padding:24 }}>
                <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, marginBottom:16 }}>AI Summary</h3>
                <p style={{ fontSize:15, color:"var(--ink-70)", lineHeight:1.7, marginBottom:16 }}>
                  Your blood report shows <strong>3 markers outside normal range</strong> that require attention. Your WBC count is slightly elevated, suggesting mild inflammation. Blood glucose levels indicate pre-diabetic tendencies, and Vitamin D deficiency is noted — very common in India.
                </p>
                <div style={{ background:"var(--amber-pale)", borderRadius:12, padding:"14px 16px", borderLeft:"3px solid var(--amber)" }}>
                  <div style={{ fontWeight:700, color:"var(--amber)", fontSize:14 }}>⚠ Key Concern</div>
                  <div style={{ fontSize:14, color:"var(--ink-70)", marginTop:4 }}>
                    Your HbA1c at 5.8% is in the pre-diabetes range. Dietary changes can reverse this. Follow the diet plan carefully.
                  </div>
                </div>
              </div>

              {/* Abnormal Markers */}
              <div style={{ background:"white", borderRadius:var_radius, border:"1px solid var(--ink-15)", padding:24 }}>
                <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, marginBottom:16 }}>Abnormal Markers ({abnormal.length})</h3>
                <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                  {abnormal.map(m => (
                    <div key={m.name} style={{ display:"flex", alignItems:"center", gap:14, padding:"12px 16px", background: m.status==="low"?"var(--red-pale)":"var(--amber-pale)", borderRadius:10 }}>
                      <Icon d={Icons.activity} size={18} stroke={m.status==="low"?"var(--red)":"var(--amber)"} sw={2} />
                      <div style={{ flex:1 }}>
                        <div style={{ fontWeight:700, fontSize:14, color:"var(--ink)" }}>{m.name}</div>
                        <div style={{ fontSize:12, color:"var(--ink-40)" }}>Normal: {m.range}</div>
                      </div>
                      <div style={{ textAlign:"right" }}>
                        <div style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:18, color: m.status==="low"?"var(--red)":"var(--amber)" }}>{m.value}</div>
                        <div style={{ fontSize:11, color:"var(--ink-40)" }}>{m.unit}</div>
                      </div>
                      <span className={`badge badge-${m.status==="low"?"red":"amber"}`}>{m.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
              {/* Quick Stats */}
              {[
                { label:"Markers Analyzed", val:markers.length, color:"var(--blue)" },
                { label:"Normal Range", val:normal.length, color:"var(--green)" },
                { label:"Needs Attention", val:abnormal.length, color:"var(--amber)" },
              ].map(s => (
                <div key={s.label} style={{ background:"white", borderRadius:var_radius, border:"1px solid var(--ink-15)", padding:20, textAlign:"center" }}>
                  <div style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:36, color:s.color }}>{s.val}</div>
                  <div style={{ fontSize:13, color:"var(--ink-70)", marginTop:4 }}>{s.label}</div>
                </div>
              ))}

              {/* Recommendations */}
              <div style={{ background:"white", borderRadius:var_radius, border:"1px solid var(--ink-15)", padding:20 }}>
                <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:15, marginBottom:12 }}>Top Actions</h3>
                {[
                  "Take Vitamin D3 2000IU daily",
                  "Limit refined carbohydrates",
                  "Exercise 30 min/day",
                  "Recheck in 3 months",
                ].map((a,i) => (
                  <div key={i} style={{ display:"flex", gap:8, marginBottom:10, fontSize:14, color:"var(--ink-70)" }}>
                    <Icon d={Icons.check} size={16} stroke="var(--green)" sw={2.5} />
                    {a}
                  </div>
                ))}
              </div>

              <button className="btn btn-primary" style={{ width:"100%", justifyContent:"center" }} onClick={() => nav("diet")}>
                <Icon d={Icons.leaf} size={16} /> View Full Diet Plan
              </button>
              <button className="btn btn-outline" style={{ width:"100%", justifyContent:"center" }} onClick={() => nav("doctors")}>
                <Icon d={Icons.stethoscope} size={16} /> Consult a Specialist
              </button>
            </div>
          </div>
        )}

        {activeSection === "markers" && (
          <div className="fade-in" style={{ background:"white", borderRadius:var_radius, border:"1px solid var(--ink-15)" }}>
            <div style={{ padding:"16px 20px", borderBottom:"1px solid var(--ink-15)" }}>
              <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700 }}>All Blood Markers</h3>
            </div>
            <table className="table">
              <thead><tr><th>Marker</th><th>Your Value</th><th>Unit</th><th>Normal Range</th><th>Status</th></tr></thead>
              <tbody>
                {markers.map(m => (
                  <tr key={m.name}>
                    <td style={{ fontWeight:600, color:"var(--ink)" }}>{m.name}</td>
                    <td style={{ fontWeight:700, color: m.status==="normal"?"var(--ink)": m.status==="low"?"var(--red)":"var(--amber)" }}>{m.value}</td>
                    <td>{m.unit}</td>
                    <td>{m.range}</td>
                    <td><span className={`badge badge-${m.status==="normal"?"green": m.status==="low"?"red":"amber"}`}>{m.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeSection === "diet" && <DietContent />}
        {activeSection === "weekly-plan" && <WeeklyPlan mealPlan={mealPlan} />}
      </div>
    </div>
  );
}

function DietContent() {
  return (
    <div className="fade-in" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
      <div style={{ background:"white", borderRadius:var_radius, border:"1px solid var(--ink-15)", padding:24 }}>
        <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, marginBottom:16 }}>Daily Nutritional Targets</h3>
        {[
          { label:"Total Calories", val:"2,100 kcal", note:"Based on BMR × activity" },
          { label:"Protein", val:"120g (23%)", note:"Essential for muscle & immunity" },
          { label:"Carbohydrates", val:"250g (47%)", note:"Complex carbs preferred" },
          { label:"Healthy Fats", val:"70g (30%)", note:"Omega-3 focus" },
          { label:"Fiber", val:"30g+", note:"Gut health & blood sugar" },
          { label:"Water", val:"3.0 L/day", note:"Crucial for kidney function" },
        ].map(n => (
          <div key={n.label} style={{ display:"flex", justifyContent:"space-between", padding:"10px 0", borderBottom:"1px solid var(--ink-7)" }}>
            <div>
              <div style={{ fontWeight:600, fontSize:14, color:"var(--ink)" }}>{n.label}</div>
              <div style={{ fontSize:12, color:"var(--ink-40)" }}>{n.note}</div>
            </div>
            <div style={{ fontWeight:700, color:"var(--blue)", fontSize:14 }}>{n.val}</div>
          </div>
        ))}
      </div>

      <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
        <div style={{ background:"var(--green-pale)", borderRadius:var_radius, padding:20, border:"1px solid rgba(18,176,110,.2)" }}>
          <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, color:"var(--green-dark)", marginBottom:12 }}>✅ Recommended Foods</h3>
          {["Oats, quinoa, brown rice","Leafy greens, broccoli, spinach","Fatty fish (salmon, mackerel)","Eggs, lean chicken, legumes","Almonds, walnuts, flaxseeds","Berries, citrus fruits","Greek yogurt, kefir"].map(f => (
            <div key={f} style={{ fontSize:13, color:"var(--green-dark)", padding:"5px 0", display:"flex", gap:8 }}>
              <span>•</span>{f}
            </div>
          ))}
        </div>
        <div style={{ background:"var(--red-pale)", borderRadius:var_radius, padding:20, border:"1px solid rgba(240,58,71,.15)" }}>
          <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, color:"var(--red)", marginBottom:12 }}>❌ Foods to Avoid</h3>
          {["White bread, maida products","Sugary drinks, packaged juice","Deep fried snacks","Processed meats","Excess alcohol","High-sodium fast foods"].map(f => (
            <div key={f} style={{ fontSize:13, color:"var(--red)", padding:"5px 0", display:"flex", gap:8 }}>
              <span>•</span>{f}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function WeeklyPlan({ mealPlan }) {
  const [day, setDay] = useState("Monday");
  const days = Object.keys(mealPlan);
  const plan = mealPlan[day];

  return (
    <div className="fade-in">
      <div style={{ display:"flex", gap:8, marginBottom:20, overflowX:"auto" }}>
        {days.map(d => (
          <button key={d} className="btn btn-sm" style={{
            background: day===d?"var(--blue)":"white",
            color: day===d?"white":"var(--ink-70)",
            border:`1.5px solid ${day===d?"var(--blue)":"var(--ink-15)"}`,
            whiteSpace:"nowrap"
          }} onClick={()=>setDay(d)}>{d}</button>
        ))}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
        {Object.entries(plan).map(([meal, food]) => (
          <div key={meal} style={{ background:"white", borderRadius:var_radius, border:"1px solid var(--ink-15)", padding:20 }}>
            <div style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:15, color:"var(--ink)", textTransform:"capitalize", marginBottom:8 }}>{meal}</div>
            <div style={{ fontSize:14, color:"var(--ink-70)", lineHeight:1.6 }}>{food}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── DIET PAGE ────────────────────────────────────────────────────────────────
function DietPage({ nav, mealPlan }) {
  return (
    <div style={{ minHeight:"calc(100vh - 64px)", background:"var(--surface)", padding:"48px 24px" }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <div className="fade-up" style={{ marginBottom:32 }}>
          <span className="section-label">Personalized Plan</span>
          <h1 style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:32, color:"var(--ink)", marginTop:8 }}>Your Diet Plan</h1>
          <p style={{ color:"var(--ink-70)", marginTop:8 }}>Based on your CBC report and health profile</p>
        </div>
        <DietContent />
        <div style={{ marginTop:24 }}>
          <h2 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:22, marginBottom:16 }}>Weekly Meal Plan</h2>
          <WeeklyPlan mealPlan={mealPlan} />
        </div>
      </div>
    </div>
  );
}

// ─── DOCTORS PAGE ─────────────────────────────────────────────────────────────
function DoctorsPage({ nav, doctors }) {
  const [search, setSearch] = useState("");
  const [spec, setSpec] = useState("All");
  const specs = ["All", ...new Set(doctors.map(d=>d.spec))];
  const filtered = doctors.filter(d =>
    (spec==="All" || d.spec===spec) &&
    (d.name.toLowerCase().includes(search.toLowerCase()) || d.spec.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={{ minHeight:"calc(100vh - 64px)", background:"var(--surface)", padding:"48px 24px" }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <div className="fade-up" style={{ marginBottom:32 }}>
          <span className="section-label">Specialist Doctors</span>
          <h1 style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:32, color:"var(--ink)", marginTop:8 }}>Find & Book Doctors</h1>
        </div>

        {/* Filters */}
        <div style={{ display:"flex", gap:12, marginBottom:24 }}>
          <div style={{ flex:1, position:"relative" }}>
            <Icon d={Icons.search} size={16} stroke="var(--ink-40)" style={{ position:"absolute", left:14, top:"50%", transform:"translateY(-50%)" }} />
            <input className="input" placeholder="Search doctors..." style={{ paddingLeft:44 }} value={search} onChange={e=>setSearch(e.target.value)} />
          </div>
          <div style={{ display:"flex", gap:8 }}>
            {specs.map(s => (
              <button key={s} className="btn btn-sm" style={{
                background:spec===s?"var(--blue)":"white",
                color:spec===s?"white":"var(--ink-70)",
                border:`1.5px solid ${spec===s?"var(--blue)":"var(--ink-15)"}`,
                whiteSpace:"nowrap"
              }} onClick={()=>setSpec(s)}>{s}</button>
            ))}
          </div>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20 }}>
          {filtered.map((d,i) => (
            <DoctorCard key={d.id} doctor={d} nav={nav} delay={i*.1} />
          ))}
        </div>
      </div>
    </div>
  );
}

function DoctorCard({ doctor:d, nav, delay=0 }) {
  return (
    <div className="card-hover fade-up" style={{ animationDelay:`${delay}s`, background:"white", borderRadius:var_radius, border:"1px solid var(--ink-15)", padding:24, cursor:"pointer" }}
      onClick={() => nav("doctor-profile", { doctor:d })}>
      <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:16 }}>
        <div style={{ width:56, height:56, borderRadius:"50%", background:`linear-gradient(135deg,${d.color},${d.color}88)`, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"var(--font-display)", fontWeight:800, fontSize:22, color:"white", flexShrink:0 }}>
          {d.img}
        </div>
        <div>
          <div style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:16, color:"var(--ink)" }}>{d.name}</div>
          <div style={{ fontSize:13, color:"var(--blue)", fontWeight:600 }}>{d.spec}</div>
        </div>
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:6, marginBottom:16 }}>
        {[
          { icon:Icons.map, val:d.location },
          { icon:Icons.shield, val:d.hospital },
          { icon:Icons.trending, val:`${d.exp} years experience` },
        ].map((r,i) => (
          <div key={i} style={{ display:"flex", gap:8, fontSize:13, color:"var(--ink-70)" }}>
            <Icon d={r.icon} size={14} stroke="var(--ink-40)" sw={1.8} />
            {r.val}
          </div>
        ))}
      </div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div>
          <div style={{ display:"flex", alignItems:"center", gap:4 }}>
            <Icon d={Icons.star} size={14} stroke="none" fill="var(--amber)" />
            <span style={{ fontWeight:700, color:"var(--ink)", fontSize:14 }}>{d.rating}</span>
            <span style={{ fontSize:12, color:"var(--ink-40)" }}>({d.reviews})</span>
          </div>
          <div style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:18, color:"var(--blue)", marginTop:4 }}>₹{d.fee}</div>
        </div>
        <button className="btn btn-primary btn-sm">Book Now</button>
      </div>
    </div>
  );
}

// ─── DOCTOR PROFILE ───────────────────────────────────────────────────────────
function DoctorProfilePage({ nav, doctor, step, setStep, notify }) {
  const d = doctor || { id:1, name:"Dr. Priya Sharma", spec:"Cardiologist", hospital:"Apollo Hospitals", exp:15, location:"Mumbai", fee:800, rating:4.9, reviews:342, img:"P", color:"#1A6BFF" };
  const [slot, setSlot] = useState(null);
  const slots = ["9:00 AM","9:30 AM","10:00 AM","10:30 AM","11:00 AM","2:00 PM","2:30 PM","3:00 PM","4:00 PM"];

  const handleBook = () => {
    if (!slot) { notify("Please select a time slot", "error"); return; }
    nav("payment");
  };

  return (
    <div style={{ minHeight:"calc(100vh - 64px)", background:"var(--surface)", padding:"48px 24px" }}>
      <div style={{ maxWidth:900, margin:"0 auto" }}>
        <button className="btn btn-ghost btn-sm" style={{ marginBottom:20 }} onClick={() => nav("doctors")}>
          ← Back to Doctors
        </button>
        <div style={{ background:"white", borderRadius:24, border:"1px solid var(--ink-15)", overflow:"hidden", marginBottom:20 }}>
          {/* Header */}
          <div style={{ background:`linear-gradient(135deg,${d.color}22,${d.color}08)`, padding:32, borderBottom:"1px solid var(--ink-15)" }}>
            <div style={{ display:"flex", gap:20, alignItems:"center" }}>
              <div style={{ width:80, height:80, borderRadius:"50%", background:`linear-gradient(135deg,${d.color},${d.color}88)`, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"var(--font-display)", fontWeight:800, fontSize:32, color:"white" }}>
                {d.img}
              </div>
              <div>
                <h1 style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:26, color:"var(--ink)" }}>{d.name}</h1>
                <div style={{ color:"var(--blue)", fontWeight:600, marginTop:4 }}>{d.spec} • {d.hospital}</div>
                <div style={{ display:"flex", gap:16, marginTop:8 }}>
                  <span style={{ fontSize:13, color:"var(--ink-70)" }}><Icon d={Icons.map} size={13} /> {d.location}</span>
                  <span style={{ fontSize:13, color:"var(--ink-70)" }}><Icon d={Icons.trending} size={13} /> {d.exp} yrs exp</span>
                  <span style={{ display:"flex", gap:4, alignItems:"center" }}>
                    <Icon d={Icons.star} size={13} fill="var(--amber)" stroke="none" />
                    <strong>{d.rating}</strong> ({d.reviews} reviews)
                  </span>
                </div>
              </div>
              <div style={{ marginLeft:"auto", textAlign:"center" }}>
                <div style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:32, color:"var(--blue)" }}>₹{d.fee}</div>
                <div style={{ fontSize:12, color:"var(--ink-40)" }}>Consultation fee</div>
              </div>
            </div>
          </div>

          {/* Slots */}
          <div style={{ padding:32 }}>
            <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:18, marginBottom:6 }}>Book Appointment</h3>
            <p style={{ fontSize:14, color:"var(--ink-40)", marginBottom:20 }}>Select a date and time slot</p>

            {/* Date picker simplified */}
            <div style={{ display:"flex", gap:10, marginBottom:20, overflowX:"auto" }}>
              {["Mar 15","Mar 16","Mar 17","Mar 18","Mar 19","Mar 20"].map((d,i) => (
                <div key={d} style={{ minWidth:60, textAlign:"center", padding:"10px 14px", border:`1.5px solid ${i===2?"var(--blue)":"var(--ink-15)"}`, borderRadius:12, cursor:"pointer", background:i===2?"var(--blue-pale)":"white" }}>
                  <div style={{ fontSize:11, color:i===2?"var(--blue)":"var(--ink-40)", fontWeight:600 }}>{["Sat","Sun","Mon","Tue","Wed","Thu"][i]}</div>
                  <div style={{ fontWeight:700, color:i===2?"var(--blue)":"var(--ink)", fontSize:16, marginTop:2 }}>{d.split(" ")[1]}</div>
                </div>
              ))}
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginBottom:24 }}>
              {slots.map(s => (
                <button key={s} className="btn btn-sm" style={{
                  background:slot===s?"var(--blue)":"white",
                  color:slot===s?"white":"var(--ink-70)",
                  border:`1.5px solid ${slot===s?"var(--blue)":"var(--ink-15)"}`,
                  justifyContent:"center"
                }} onClick={()=>setSlot(s)}>{s}</button>
              ))}
            </div>

            <button className="btn btn-primary btn-lg" style={{ width:"100%", justifyContent:"center" }} onClick={handleBook}>
              Book Appointment for ₹{d.fee} <Icon d={Icons.arrow} size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── LABS PAGE ────────────────────────────────────────────────────────────────
function LabsPage({ nav, labs }) {
  return (
    <div style={{ minHeight:"calc(100vh - 64px)", background:"var(--surface)", padding:"48px 24px" }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <div className="fade-up" style={{ marginBottom:32 }}>
          <span className="section-label">Home Collection</span>
          <h1 style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:32, color:"var(--ink)", marginTop:8 }}>Lab Tests at Home</h1>
          <p style={{ color:"var(--ink-70)", marginTop:8 }}>Book home blood sample collection from certified labs</p>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:20 }}>
          {labs.map((lab,i) => (
            <div key={lab.id} className="card-hover fade-up" style={{ animationDelay:`${i*.1}s`, background:"white", borderRadius:var_radius, border:"1px solid var(--ink-15)", padding:24 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"start", marginBottom:16 }}>
                <div>
                  <div style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:18, color:"var(--ink)" }}>{lab.name}</div>
                  <div style={{ fontSize:13, color:"var(--ink-40)", marginTop:4, display:"flex", alignItems:"center", gap:4 }}>
                    <Icon d={Icons.map} size={13} stroke="var(--ink-40)" sw={1.8} />
                    {lab.location}
                  </div>
                </div>
                <span className="badge badge-blue">{lab.badge}</span>
              </div>

              <div style={{ marginBottom:16 }}>
                <div style={{ fontSize:12, fontWeight:700, color:"var(--ink-40)", textTransform:"uppercase", letterSpacing:".05em", marginBottom:8 }}>Available Tests</div>
                <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                  {lab.tests.slice(0,4).map(t => <span key={t} className="tag">{t}</span>)}
                  {lab.tests.length > 4 && <span className="tag">+{lab.tests.length-4} more</span>}
                </div>
              </div>

              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <div>
                  <div style={{ fontSize:12, color:"var(--ink-40)" }}>Starting from</div>
                  <div style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:22, color:"var(--blue)" }}>₹{lab.price}</div>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                    <Icon d={Icons.star} size={13} fill="var(--amber)" stroke="none" />
                    <span style={{ fontWeight:700, fontSize:13 }}>{lab.rating}</span>
                  </div>
                  <button className="btn btn-primary btn-sm" onClick={() => nav("lab-booking", { lab })}>
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── LAB BOOKING ──────────────────────────────────────────────────────────────
function LabBookingPage({ nav, lab, step, setStep, notify }) {
  const l = lab || { name:"LifeCare Diagnostics", tests:["CBC","Lipid Profile","HbA1c","Thyroid Panel"], price:299 };
  const [selectedTest, setSelectedTest] = useState(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const handleBook = () => {
    if (!selectedTest) { notify("Please select a test", "error"); return; }
    nav("payment");
  };

  return (
    <div style={{ minHeight:"calc(100vh - 64px)", background:"var(--surface)", padding:"48px 24px" }}>
      <div style={{ maxWidth:680, margin:"0 auto" }}>
        <button className="btn btn-ghost btn-sm" style={{ marginBottom:20 }} onClick={() => nav("labs")}>← Back to Labs</button>

        <div style={{ background:"white", borderRadius:24, border:"1px solid var(--ink-15)", padding:32 }}>
          <h2 style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:24, color:"var(--ink)", marginBottom:4 }}>
            Book Home Collection
          </h2>
          <p style={{ color:"var(--ink-40)", fontSize:14, marginBottom:28 }}>{l.name}</p>

          {/* Test Selection */}
          <div style={{ marginBottom:24 }}>
            <label style={{ fontSize:13, fontWeight:700, color:"var(--ink-70)", display:"block", marginBottom:12 }}>Select Test</label>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
              {l.tests.map(t => (
                <button key={t} style={{
                  padding:"12px 16px", borderRadius:10, textAlign:"left",
                  border:`1.5px solid ${selectedTest===t?"var(--blue)":"var(--ink-15)"}`,
                  background:selectedTest===t?"var(--blue-pale)":"white",
                  cursor:"pointer", color:selectedTest===t?"var(--blue)":"var(--ink-70)", fontWeight:600, fontSize:14
                }} onClick={()=>setSelectedTest(t)}>{t}</button>
              ))}
            </div>
          </div>

          {/* Date & Time */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:24 }}>
            <div>
              <label style={{ fontSize:13, fontWeight:700, color:"var(--ink-70)", display:"block", marginBottom:6 }}>Collection Date</label>
              <input className="input" type="date" value={date} onChange={e=>setDate(e.target.value)} />
            </div>
            <div>
              <label style={{ fontSize:13, fontWeight:700, color:"var(--ink-70)", display:"block", marginBottom:6 }}>Time Slot</label>
              <select className="input select" value={time} onChange={e=>setTime(e.target.value)}>
                <option value="">Choose time</option>
                {["6:00 AM - 8:00 AM","8:00 AM - 10:00 AM","10:00 AM - 12:00 PM"].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
          </div>

          {/* Address */}
          <div style={{ marginBottom:24 }}>
            <label style={{ fontSize:13, fontWeight:700, color:"var(--ink-70)", display:"block", marginBottom:6 }}>Collection Address</label>
            <textarea className="input" rows={3} placeholder="Enter your full address..." />
          </div>

          {selectedTest && (
            <div style={{ background:"var(--blue-pale)", borderRadius:12, padding:"14px 16px", marginBottom:20, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div>
                <div style={{ fontWeight:700, color:"var(--blue)", fontSize:14 }}>{selectedTest}</div>
                <div style={{ fontSize:12, color:"var(--ink-40)", marginTop:2 }}>Home Collection Fee: ₹50 extra</div>
              </div>
              <div style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:22, color:"var(--blue)" }}>₹{l.price+50}</div>
            </div>
          )}

          <button className="btn btn-primary btn-lg" style={{ width:"100%", justifyContent:"center" }} onClick={handleBook}>
            Proceed to Payment <Icon d={Icons.arrow} size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── MARKETPLACE ──────────────────────────────────────────────────────────────
function MarketplacePage({ nav, products, addToCart, searchQuery, setSearchQuery, filterCat, setFilterCat }) {
  const cats = ["All", "Omega-3", "Vitamins", "Minerals", "Herbs", "Protein", "Digestive", "Beauty"];
  const filtered = products.filter(p =>
    (filterCat==="All" || p.category===filterCat) &&
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ minHeight:"calc(100vh - 64px)", background:"var(--surface)", padding:"48px 24px" }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <div className="fade-up" style={{ marginBottom:32 }}>
          <span className="section-label">Supplements & Nutrition</span>
          <h1 style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:32, color:"var(--ink)", marginTop:8 }}>
            Health Marketplace
          </h1>
          <p style={{ color:"var(--ink-70)", marginTop:8 }}>Doctor-recommended supplements based on your blood report</p>
        </div>

        {/* Filters */}
        <div style={{ display:"flex", gap:12, marginBottom:24, alignItems:"center" }}>
          <div style={{ flex:1, position:"relative" }}>
            <Icon d={Icons.search} size={16} stroke="var(--ink-40)" style={{ position:"absolute", left:14, top:"50%", transform:"translateY(-50%)" }} />
            <input className="input" placeholder="Search supplements..." style={{ paddingLeft:44 }} value={searchQuery} onChange={e=>setSearchQuery(e.target.value)} />
          </div>
          <div className="scroll-x" style={{ display:"flex", gap:6 }}>
            {cats.map(c => (
              <button key={c} className="btn btn-sm" style={{
                background:filterCat===c?"var(--blue)":"white",
                color:filterCat===c?"white":"var(--ink-70)",
                border:`1.5px solid ${filterCat===c?"var(--blue)":"var(--ink-15)"}`,
                whiteSpace:"nowrap"
              }} onClick={()=>setFilterCat(c)}>{c}</button>
            ))}
          </div>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16 }}>
          {filtered.map((p,i) => (
            <div key={p.id} className="card-hover fade-up" style={{ animationDelay:`${i*.06}s`, background:"white", borderRadius:var_radius, border:"1px solid var(--ink-15)", overflow:"hidden" }}>
              <div style={{ height:130, background:"linear-gradient(135deg,var(--blue-pale),var(--surface))", display:"flex", alignItems:"center", justifyContent:"center", fontSize:52, position:"relative" }}>
                {p.icon}
                {p.badge && <span className="badge badge-blue" style={{ position:"absolute", top:10, right:10 }}>{p.badge}</span>}
              </div>
              <div style={{ padding:16 }}>
                <div style={{ fontSize:11, color:"var(--blue)", fontWeight:700, textTransform:"uppercase", letterSpacing:".05em", marginBottom:4 }}>{p.category}</div>
                <div style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:14, color:"var(--ink)", marginBottom:8, lineHeight:1.3 }}>{p.name}</div>
                <div style={{ display:"flex", alignItems:"center", gap:4, marginBottom:12 }}>
                  <Icon d={Icons.star} size={12} fill="var(--amber)" stroke="none" />
                  <span style={{ fontWeight:700, fontSize:12, color:"var(--ink)" }}>{p.rating}</span>
                  <span style={{ fontSize:11, color:"var(--ink-40)" }}>({p.reviews})</span>
                </div>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <div style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:18, color:"var(--blue)" }}>₹{p.price}</div>
                  <button className="btn btn-primary btn-sm" onClick={() => addToCart(p)}>Add to Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── CART PAGE ────────────────────────────────────────────────────────────────
function CartPage({ nav, cartItems, setCartItems }) {
  const total = cartItems.reduce((s,i) => s+i.price*i.qty, 0);
  const updateQty = (id, delta) => setCartItems(c => c.map(i => i.id===id ? {...i,qty:Math.max(0,i.qty+delta)} : i).filter(i=>i.qty>0));

  return (
    <div style={{ minHeight:"calc(100vh - 64px)", background:"var(--surface)", padding:"48px 24px" }}>
      <div style={{ maxWidth:900, margin:"0 auto" }}>
        <h1 style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:28, color:"var(--ink)", marginBottom:24 }}>
          Shopping Cart {cartItems.length>0 && <span style={{ fontSize:16, color:"var(--ink-40)", fontWeight:400 }}>({cartItems.length} items)</span>}
        </h1>

        {cartItems.length === 0 ? (
          <div style={{ textAlign:"center", padding:"80px 0" }}>
            <div style={{ fontSize:64, marginBottom:16 }}>🛒</div>
            <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:22, color:"var(--ink)", marginBottom:8 }}>Your cart is empty</h3>
            <p style={{ color:"var(--ink-40)", marginBottom:24 }}>Browse our health supplements and nutrition products</p>
            <button className="btn btn-primary" onClick={() => nav("marketplace")}>Shop Now</button>
          </div>
        ) : (
          <div style={{ display:"grid", gridTemplateColumns:"1fr .4fr", gap:20 }}>
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              {cartItems.map(item => (
                <div key={item.id} style={{ background:"white", borderRadius:var_radius, border:"1px solid var(--ink-15)", padding:20, display:"flex", gap:16, alignItems:"center" }}>
                  <div style={{ width:60, height:60, background:"var(--blue-pale)", borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, flexShrink:0 }}>
                    {item.icon}
                  </div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:700, color:"var(--ink)", fontSize:15 }}>{item.name}</div>
                    <div style={{ fontSize:12, color:"var(--ink-40)", marginTop:2 }}>{item.category}</div>
                    <div style={{ fontFamily:"var(--font-display)", fontWeight:800, color:"var(--blue)", fontSize:18, marginTop:6 }}>₹{item.price}</div>
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <button className="btn btn-ghost btn-sm" style={{ width:32, height:32, padding:0, justifyContent:"center", borderRadius:"50%" }} onClick={()=>updateQty(item.id,-1)}>
                      <Icon d={Icons.minus} size={14} />
                    </button>
                    <span style={{ fontWeight:700, fontSize:16, minWidth:24, textAlign:"center" }}>{item.qty}</span>
                    <button className="btn btn-ghost btn-sm" style={{ width:32, height:32, padding:0, justifyContent:"center", borderRadius:"50%" }} onClick={()=>updateQty(item.id,1)}>
                      <Icon d={Icons.plus} size={14} />
                    </button>
                  </div>
                  <div style={{ fontFamily:"var(--font-display)", fontWeight:800, color:"var(--ink)", fontSize:18, minWidth:80, textAlign:"right" }}>
                    ₹{item.price*item.qty}
                  </div>
                </div>
              ))}
            </div>
            <div>
              <div style={{ background:"white", borderRadius:var_radius, border:"1px solid var(--ink-15)", padding:24, position:"sticky", top:80 }}>
                <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:16, marginBottom:20 }}>Order Summary</h3>
                {[
                  { label:"Subtotal", val:`₹${total}` },
                  { label:"Delivery", val:"Free" },
                  { label:"GST (18%)", val:`₹${Math.round(total*0.18)}` },
                ].map(r => (
                  <div key={r.label} style={{ display:"flex", justifyContent:"space-between", padding:"8px 0", fontSize:14, borderBottom:"1px solid var(--ink-7)" }}>
                    <span style={{ color:"var(--ink-70)" }}>{r.label}</span>
                    <span style={{ fontWeight:600, color:"var(--ink)" }}>{r.val}</span>
                  </div>
                ))}
                <div style={{ display:"flex", justifyContent:"space-between", padding:"16px 0", marginTop:4 }}>
                  <span style={{ fontWeight:700, color:"var(--ink)" }}>Total</span>
                  <span style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:20, color:"var(--blue)" }}>₹{total + Math.round(total*0.18)}</span>
                </div>
                <button className="btn btn-primary" style={{ width:"100%", justifyContent:"center", marginTop:8 }} onClick={() => nav("payment")}>
                  Proceed to Checkout <Icon d={Icons.arrow} size={16} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── PAYMENT PAGE ─────────────────────────────────────────────────────────────
function PaymentPage({ nav, step, setStep, notify }) {
  const [payMethod, setPayMethod] = useState("card");
  const [processing, setProcessing] = useState(false);

  const handlePay = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      notify("Payment successful! 🎉");
      nav("success");
    }, 2500);
  };

  return (
    <div style={{ minHeight:"calc(100vh - 64px)", background:"var(--surface)", padding:"48px 24px" }}>
      <div style={{ maxWidth:700, margin:"0 auto" }}>
        <h1 style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:28, color:"var(--ink)", marginBottom:24 }}>Secure Checkout</h1>

        <div style={{ display:"grid", gridTemplateColumns:"1.2fr 1fr", gap:20 }}>
          {/* Payment Form */}
          <div style={{ background:"white", borderRadius:var_radius, border:"1px solid var(--ink-15)", padding:28 }}>
            <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, marginBottom:20 }}>Payment Method</h3>

            {/* Methods */}
            <div style={{ display:"flex", gap:8, marginBottom:24 }}>
              {[
                { id:"card", label:"Card", icon:"💳" },
                { id:"upi", label:"UPI", icon:"📲" },
                { id:"netbank", label:"Net Banking", icon:"🏦" },
              ].map(m => (
                <button key={m.id} style={{
                  flex:1, padding:"12px 8px", borderRadius:10, border:`1.5px solid ${payMethod===m.id?"var(--blue)":"var(--ink-15)"}`,
                  background:payMethod===m.id?"var(--blue-pale)":"white", cursor:"pointer", textAlign:"center"
                }} onClick={()=>setPayMethod(m.id)}>
                  <div style={{ fontSize:20 }}>{m.icon}</div>
                  <div style={{ fontSize:12, fontWeight:700, color:payMethod===m.id?"var(--blue)":"var(--ink-70)", marginTop:4 }}>{m.label}</div>
                </button>
              ))}
            </div>

            {payMethod === "card" && (
              <>
                <div style={{ marginBottom:16 }}>
                  <label style={{ fontSize:12, fontWeight:700, color:"var(--ink-70)", display:"block", marginBottom:6 }}>Card Number</label>
                  <input className="input" placeholder="1234 5678 9012 3456" />
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:16 }}>
                  <div>
                    <label style={{ fontSize:12, fontWeight:700, color:"var(--ink-70)", display:"block", marginBottom:6 }}>Expiry Date</label>
                    <input className="input" placeholder="MM/YY" />
                  </div>
                  <div>
                    <label style={{ fontSize:12, fontWeight:700, color:"var(--ink-70)", display:"block", marginBottom:6 }}>CVV</label>
                    <input className="input" placeholder="•••" type="password" />
                  </div>
                </div>
                <div style={{ marginBottom:20 }}>
                  <label style={{ fontSize:12, fontWeight:700, color:"var(--ink-70)", display:"block", marginBottom:6 }}>Cardholder Name</label>
                  <input className="input" placeholder="As on card" />
                </div>
              </>
            )}

            {payMethod === "upi" && (
              <div style={{ marginBottom:20 }}>
                <label style={{ fontSize:12, fontWeight:700, color:"var(--ink-70)", display:"block", marginBottom:6 }}>UPI ID</label>
                <input className="input" placeholder="yourname@upi" />
                <p style={{ fontSize:12, color:"var(--ink-40)", marginTop:6 }}>Works with Google Pay, PhonePe, Paytm, etc.</p>
              </div>
            )}

            <div style={{ display:"flex", alignItems:"center", gap:8, padding:"10px 14px", background:"var(--green-pale)", borderRadius:10, marginBottom:20 }}>
              <Icon d={Icons.shield} size={16} stroke="var(--green)" sw={2} />
              <span style={{ fontSize:13, color:"var(--green-dark)" }}>256-bit SSL encrypted & PCI compliant</span>
            </div>

            <button className="btn btn-primary btn-lg" style={{ width:"100%", justifyContent:"center" }} onClick={handlePay} disabled={processing}>
              {processing ? (
                <><div style={{ width:18, height:18, border:"2px solid rgba(255,255,255,.3)", borderTopColor:"white", borderRadius:"50%", animation:"spin .8s linear infinite" }} /> Processing...</>
              ) : (
                <><Icon d={Icons.lock} size={18} /> Pay ₹849 Securely</>
              )}
            </button>
          </div>

          {/* Order Summary */}
          <div>
            <div style={{ background:"white", borderRadius:var_radius, border:"1px solid var(--ink-15)", padding:24 }}>
              <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:15, marginBottom:16 }}>Order Details</h3>
              <div style={{ background:"var(--surface)", borderRadius:10, padding:14, marginBottom:16 }}>
                <div style={{ fontWeight:600, color:"var(--ink)", fontSize:14 }}>Dr. Priya Sharma</div>
                <div style={{ fontSize:12, color:"var(--ink-40)" }}>Cardiology Consultation</div>
                <div style={{ fontSize:12, color:"var(--ink-40)" }}>Mar 17, 2025 • 10:00 AM</div>
              </div>
              {[
                { label:"Consultation", val:"₹800" },
                { label:"Platform fee", val:"₹49" },
                { label:"GST", val:"₹0" },
              ].map(r => (
                <div key={r.label} style={{ display:"flex", justifyContent:"space-between", padding:"7px 0", fontSize:14, borderBottom:"1px solid var(--ink-7)" }}>
                  <span style={{ color:"var(--ink-70)" }}>{r.label}</span>
                  <span style={{ color:"var(--ink)" }}>{r.val}</span>
                </div>
              ))}
              <div style={{ display:"flex", justifyContent:"space-between", paddingTop:14, marginTop:4 }}>
                <span style={{ fontWeight:700 }}>Total</span>
                <span style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:20, color:"var(--blue)" }}>₹849</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SUCCESS PAGE ─────────────────────────────────────────────────────────────
function SuccessPage({ nav }) {
  return (
    <div style={{ minHeight:"calc(100vh - 64px)", background:"var(--surface)", display:"flex", alignItems:"center", justifyContent:"center", padding:24 }}>
      <div className="scale-in" style={{ background:"white", borderRadius:24, padding:48, maxWidth:480, width:"100%", textAlign:"center", boxShadow:"var(--shadow-lg)" }}>
        <div style={{ width:80, height:80, background:"var(--green-pale)", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 24px", border:"3px solid var(--green)" }}>
          <Icon d={Icons.check} size={36} stroke="var(--green)" sw={2.5} />
        </div>
        <h2 style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:28, color:"var(--ink)", marginBottom:8 }}>
          Booking Confirmed!
        </h2>
        <p style={{ color:"var(--ink-70)", marginBottom:24, lineHeight:1.6 }}>
          Your appointment with <strong>Dr. Priya Sharma</strong> has been confirmed for <strong>Mar 17, 2025 at 10:00 AM</strong>.
        </p>
        <div style={{ background:"var(--surface)", borderRadius:14, padding:20, marginBottom:24, textAlign:"left" }}>
          {[
            { label:"Booking ID", val:"#MED-2025-4821" },
            { label:"Payment", val:"₹849 • Paid" },
            { label:"Confirmation", val:"Sent to email" },
          ].map(r => (
            <div key={r.label} style={{ display:"flex", justifyContent:"space-between", padding:"8px 0", fontSize:14, borderBottom:"1px solid var(--ink-15)" }}>
              <span style={{ color:"var(--ink-70)" }}>{r.label}</span>
              <span style={{ fontWeight:700, color:"var(--ink)" }}>{r.val}</span>
            </div>
          ))}
        </div>
        <div style={{ display:"flex", gap:12 }}>
          <button className="btn btn-outline" style={{ flex:1, justifyContent:"center" }} onClick={() => nav("dashboard")}>
            Go to Dashboard
          </button>
          <button className="btn btn-primary" style={{ flex:1, justifyContent:"center" }} onClick={() => nav("home")}>
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── PROFILE PAGE ─────────────────────────────────────────────────────────────
function ProfilePage({ nav }) {
  return (
    <div style={{ minHeight:"calc(100vh - 64px)", background:"var(--surface)", padding:"48px 24px" }}>
      <div style={{ maxWidth:700, margin:"0 auto" }}>
        <h1 style={{ fontFamily:"var(--font-display)", fontWeight:800, fontSize:28, color:"var(--ink)", marginBottom:24 }}>My Profile</h1>
        <div style={{ background:"white", borderRadius:var_radius, border:"1px solid var(--ink-15)", padding:32, marginBottom:20 }}>
          <div style={{ display:"flex", gap:20, alignItems:"center", marginBottom:28 }}>
            <div style={{ width:72, height:72, background:"linear-gradient(135deg,var(--blue),#4F9BFF)", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"var(--font-display)", fontWeight:800, fontSize:28, color:"white" }}>
              A
            </div>
            <div>
              <h2 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:22, color:"var(--ink)" }}>Arjun Kapoor</h2>
              <p style={{ color:"var(--ink-40)", fontSize:14 }}>arjun.kapoor@email.com</p>
              <span className="badge badge-green" style={{ marginTop:4 }}>Verified User</span>
            </div>
            <button className="btn btn-outline btn-sm" style={{ marginLeft:"auto" }}>Edit Profile</button>
          </div>
          <div className="divider" style={{ marginBottom:24 }} />
          <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:16, marginBottom:16 }}>Health Profile</h3>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12 }}>
            {[
              { label:"Age", val:"28 years" },
              { label:"Gender", val:"Male" },
              { label:"Height", val:"175 cm" },
              { label:"Weight", val:"72 kg" },
              { label:"BMI", val:"23.5 (Normal)" },
              { label:"Food Pref.", val:"Non-Vegetarian" },
            ].map(d => (
              <div key={d.label} style={{ background:"var(--surface)", borderRadius:10, padding:"12px 16px" }}>
                <div style={{ fontSize:11, color:"var(--ink-40)", fontWeight:600, textTransform:"uppercase", letterSpacing:".05em" }}>{d.label}</div>
                <div style={{ fontWeight:700, color:"var(--ink)", fontSize:15, marginTop:4 }}>{d.val}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
