// lib/data.ts — shared constants, types, and mock data

/* ─── Types ───────────────────────────────────────────────────────────────── */
export interface Doctor {
  id: number;
  name: string;
  spec: string;
  hosp: string;
  exp: number;
  loc: string;
  fee: number;
  rating: number;
  reviews: number;
  initials: string;
  color: string;
  bio: string;
}

export interface Lab {
  id: number;
  name: string;
  location: string;
  tests: string[];
  price: number;
  rating: number;
  badge: string;
  color: string;
}

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  reviews: number;
  badge: string;
  icon: string;
  description: string;
}

export interface BloodMarker {
  name: string;
  value: string;
  unit: string;
  range: string;
  status: 'normal' | 'high' | 'low';
}

/* ─── Doctors ─────────────────────────────────────────────────────────────── */
export const DOCTORS: Doctor[] = [
  { id: 1, name: 'Dr. Priya Sharma',    spec: 'Cardiologist',      hosp: 'Apollo Hospitals',    exp: 15, loc: 'Mumbai',    fee: 800,  rating: 4.9, reviews: 342, initials: 'PS', color: '#1A6BFF', bio: 'Dr. Priya Sharma is a leading cardiologist with 15+ years of experience in interventional cardiology and heart failure management.' },
  { id: 2, name: 'Dr. Arun Mehta',      spec: 'Diabetologist',     hosp: 'Fortis Healthcare',   exp: 12, loc: 'Delhi',     fee: 600,  rating: 4.8, reviews: 289, initials: 'AM', color: '#12B06E', bio: 'Specialist in diabetes management, metabolic disorders, and obesity medicine with a patient-centered approach.' },
  { id: 3, name: 'Dr. Sunita Rao',      spec: 'Nutritionist',      hosp: 'Max Hospital',        exp: 10, loc: 'Bangalore', fee: 500,  rating: 4.7, reviews: 198, initials: 'SR', color: '#F59E0B', bio: 'Clinical nutritionist specializing in therapeutic diets, weight management, and sports nutrition.' },
  { id: 4, name: 'Dr. Vikram Nair',     spec: 'Hematologist',      hosp: 'AIIMS Delhi',         exp: 20, loc: 'Delhi',     fee: 1000, rating: 4.9, reviews: 456, initials: 'VN', color: '#F03A47', bio: 'Expert in blood disorders, anemia, clotting diseases, and bone marrow conditions at India\'s premier institute.' },
  { id: 5, name: 'Dr. Deepa Patel',     spec: 'Endocrinologist',   hosp: 'Lilavati Hospital',   exp: 14, loc: 'Mumbai',    fee: 750,  rating: 4.8, reviews: 312, initials: 'DP', color: '#8B5CF6', bio: 'Experienced endocrinologist managing thyroid disorders, hormonal imbalances, and metabolic conditions.' },
  { id: 6, name: 'Dr. Ravi Kumar',      spec: 'General Physician', hosp: 'Manipal Hospital',    exp:  8, loc: 'Hyderabad', fee: 400,  rating: 4.6, reviews: 178, initials: 'RK', color: '#0EA5E9', bio: 'Comprehensive primary care physician with expertise in preventive medicine and chronic disease management.' },
];

/* ─── Labs ────────────────────────────────────────────────────────────────── */
export const LABS: Lab[] = [
  { id: 1, name: 'LifeCare Diagnostics', location: 'Mumbai, Maharashtra',   tests: ['CBC', 'Lipid Profile', 'HbA1c', 'Thyroid Panel', 'Vitamin D', 'Iron Studies'],      price: 299, rating: 4.8, badge: 'Most Popular',    color: '#1A6BFF' },
  { id: 2, name: 'Metropolis Health',    location: 'Delhi NCR',             tests: ['Blood Glucose', 'Kidney Function', 'Liver Panel', 'Urine Analysis', 'COVID Abs'],   price: 249, rating: 4.7, badge: 'Quick Results',   color: '#12B06E' },
  { id: 3, name: 'SRL Diagnostics',      location: 'Bangalore, Karnataka',  tests: ['HbA1c', 'CBC', 'Cardiac Markers', 'Hormone Panel', 'Allergy Panel'],                price: 350, rating: 4.9, badge: 'Premium Lab',     color: '#8B5CF6' },
  { id: 4, name: 'Dr. Lal PathLabs',     location: 'Hyderabad, Telangana',  tests: ['Lipid Profile', 'Thyroid TSH', 'Blood Glucose', 'Vitamin B12', 'Iron Studies'],     price: 199, rating: 4.6, badge: 'Budget Friendly', color: '#F59E0B' },
];

/* ─── Products ────────────────────────────────────────────────────────────── */
export const PRODUCTS: Product[] = [
  { id: 1, name: 'OmegaBoost Fish Oil 1000mg',   category: 'Omega-3',   price: 599,  rating: 4.7, reviews: 234, badge: 'Bestseller', icon: '🐟', description: 'High-purity omega-3 fatty acids for heart, brain, and joint health.' },
  { id: 2, name: 'VitaD3 + K2 Complex',           category: 'Vitamins',  price: 449,  rating: 4.8, reviews: 189, badge: 'New',        icon: '☀️', description: 'Vitamin D3 + K2 for bone density, immunity, and calcium absorption.' },
  { id: 3, name: 'IronPlus with Folate',           category: 'Minerals',  price: 349,  rating: 4.6, reviews: 156, badge: '',           icon: '💊', description: 'Bioavailable iron chelate with folate to treat and prevent anemia.' },
  { id: 4, name: 'Ashwagandha KSM-66 Extract',    category: 'Herbs',     price: 699,  rating: 4.9, reviews: 312, badge: 'Top Rated',  icon: '🌿', description: 'Clinically tested ashwagandha root extract for stress and vitality.' },
  { id: 5, name: 'Whey Protein Isolate 1kg',       category: 'Protein',   price: 1299, rating: 4.7, reviews: 445, badge: '',           icon: '💪', description: 'Cold-processed whey isolate with 27g protein per serve, no fillers.' },
  { id: 6, name: 'Gut Health Probiotic 30B CFU',   category: 'Digestive', price: 799,  rating: 4.8, reviews: 267, badge: 'New',        icon: '🦠', description: '10 clinically proven strains to restore gut microbiome balance.' },
  { id: 7, name: 'Collagen Peptides Powder',        category: 'Beauty',    price: 899,  rating: 4.6, reviews: 198, badge: '',           icon: '✨', description: 'Hydrolysed marine collagen for skin elasticity, hair, and nails.' },
  { id: 8, name: 'Magnesium Glycinate 400mg',       category: 'Minerals',  price: 499,  rating: 4.7, reviews: 143, badge: 'Trending',  icon: '⚡', description: 'Highly absorbable magnesium glycinate for sleep, muscle, and nerves.' },
];

/* ─── Blood Markers ───────────────────────────────────────────────────────── */
export const MARKERS: BloodMarker[] = [
  { name: 'Hemoglobin',      value: '14.2', unit: 'g/dL',   range: '13.5–17.5', status: 'normal' },
  { name: 'WBC Count',       value: '11.2', unit: 'K/µL',   range: '4.5–11.0',  status: 'high'   },
  { name: 'Platelets',       value: '180',  unit: 'K/µL',   range: '150–400',   status: 'normal' },
  { name: 'Blood Glucose',   value: '105',  unit: 'mg/dL',  range: '70–100',    status: 'high'   },
  { name: 'Cholesterol',     value: '195',  unit: 'mg/dL',  range: '< 200',     status: 'normal' },
  { name: 'Triglycerides',   value: '165',  unit: 'mg/dL',  range: '< 150',     status: 'high'   },
  { name: 'HDL Cholesterol', value: '52',   unit: 'mg/dL',  range: '> 40',      status: 'normal' },
  { name: 'LDL Cholesterol', value: '115',  unit: 'mg/dL',  range: '< 130',     status: 'normal' },
  { name: 'HbA1c',           value: '5.8',  unit: '%',      range: '< 5.7',     status: 'high'   },
  { name: 'Vitamin D',       value: '18',   unit: 'ng/mL',  range: '30–100',    status: 'low'    },
  { name: 'Vitamin B12',     value: '320',  unit: 'pg/mL',  range: '200–900',   status: 'normal' },
  { name: 'TSH',             value: '2.8',  unit: 'mIU/L',  range: '0.5–4.5',   status: 'normal' },
];

/* ─── Meal Plan ───────────────────────────────────────────────────────────── */
export const MEALS: Record<string, Record<string, string>> = {
  Monday:    { breakfast: 'Steel-cut oats + mixed berries + 2 boiled eggs',           lunch: 'Grilled chicken salad with quinoa + olive oil dressing',  dinner: 'Baked salmon + steamed broccoli + brown rice',          snacks: 'Greek yogurt + mixed nuts'       },
  Tuesday:   { breakfast: 'Whole grain toast + avocado + poached eggs',               lunch: 'Lentil dal with brown rice + cucumber salad',              dinner: 'Tofu stir-fry with seasonal vegetables + noodles',      snacks: 'Apple + almond butter'           },
  Wednesday: { breakfast: 'Smoothie: spinach, banana, protein powder, milk',          lunch: 'Chickpea curry + steamed brown rice + raita',              dinner: 'Grilled fish tacos in lettuce wraps + salsa',           snacks: 'Hummus + carrot sticks'          },
  Thursday:  { breakfast: 'Vegetable omelette + whole wheat toast',                   lunch: 'Rajma chawal + mixed vegetable sabzi',                     dinner: 'Grilled chicken + roasted sweet potato + greens',       snacks: 'Roasted makhana + green tea'     },
  Friday:    { breakfast: 'Poha with vegetables + sprouts + green chutney',           lunch: 'Paneer bhurji + whole wheat roti + salad',                 dinner: 'Baked cod + asparagus + quinoa pilaf',                  snacks: 'Mixed berries + yogurt'          },
  Saturday:  { breakfast: 'Idli + sambar + coconut chutney',                          lunch: 'Grilled salmon + brown rice + stir-fried veggies',         dinner: 'Dal makhani + jeera rice + raita',                      snacks: 'Handful of walnuts + dates'      },
  Sunday:    { breakfast: 'Whole wheat upma + vegetables + lemon',                    lunch: 'Grilled chicken + sweet potato + green salad',             dinner: 'Palak paneer + roti + sliced cucumbers',               snacks: 'Fruit salad with honey + mint'   },
};

export const MEAL_ICONS: Record<string, string> = {
  breakfast: '🌅', lunch: '☀️', dinner: '🌙', snacks: '🍎',
};

/* ─── Helpers ─────────────────────────────────────────────────────────────── */
export const statusColor = (s: string) =>
  s === 'low' ? 'var(--red)' : s === 'high' ? 'var(--amber)' : 'var(--green)';

export const statusBadgeClass = (s: string) =>
  s === 'normal' ? 'badge badge-green' : s === 'low' ? 'badge badge-red' : 'badge badge-amber';
