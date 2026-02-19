// All services extracted from the Excel file
export const SERVICES_DB = {
  nursing: [
    { id: 1,  name: "Tracheostomy Care",           desc: "Cleaning, suctioning, tube replacement",      price: 600, duration: "60 min",    icon: "🫁", keywords: ["tracheostomy","breathing tube","trachea","airway","stoma"] },
    { id: 2,  name: "Suctioning",                   desc: "Removing secretions from airways",            price: 450, duration: "20-30 min", icon: "💨", keywords: ["suction","mucus","secretions","phlegm","airway blockage"] },
    { id: 3,  name: "Oxygen Administration",        desc: "Setup & management of oxygen therapy",        price: 400, duration: "30 min",    icon: "🫧", keywords: ["oxygen","low oxygen","spo2","breathless","copd","breathing difficulty"] },
    { id: 4,  name: "Nebulization",                 desc: "For asthma, COPD patients",                  price: 350, duration: "15-20 min", icon: "💊", keywords: ["nebulizer","asthma","wheeze","copd","bronchitis","inhaler"] },
    { id: 5,  name: "Enema Administration",         desc: "For constipation relief",                    price: 450, duration: "30-45 min", icon: "🩺", keywords: ["constipation","enema","bowel","stool","not passing stool"] },
    { id: 6,  name: "Bed Bath / Sponge Bath",       desc: "Personal hygiene for bedridden patients",    price: 500, duration: "60-90 min", icon: "🛁", keywords: ["bath","hygiene","bedridden","sponge bath","personal care","cleaning"] },
    { id: 7,  name: "Oral, Ear, Eye & Skin Care",   desc: "General nursing hygiene care",               price: 400, duration: "30-45 min", icon: "👁️", keywords: ["oral care","mouth care","eye care","ear care","skin care"] },
    { id: 8,  name: "Post-Operative Care",          desc: "Includes medication, wound care, mobility",  price: 600, duration: "60-90 min", icon: "🏥", keywords: ["surgery","post op","operation","after surgery","surgical recovery"] },
    { id: 9,  name: "Medication Administration",   desc: "Giving oral medications, observing side effects", price: 350, duration: "15-20 min", icon: "💊", keywords: ["medication","medicines","tablets","pills","drugs","oral meds"] },
    { id: 10, name: "Feeding Assistance",           desc: "Hand, tube or PEG feeding",                  price: 450, duration: "30-45 min", icon: "🍽️", keywords: ["feeding","eating","tube feed","peg","ng tube","swallowing difficulty"] },
    { id: 11, name: "Nursing Assessment",           desc: "Full health check, care plan documentation", price: 500, duration: "45-60 min", icon: "📋", keywords: ["assessment","checkup","evaluation","health check","care plan"] },
    { id: 12, name: "Patient Mobilization",         desc: "Especially post-stroke or post-op",          price: 500, duration: "45-60 min", icon: "🚶", keywords: ["mobility","movement","walk","passive exercise","bedridden","stroke movement"] },
    { id: 13, name: "Palliative Care Support",      desc: "Pain management, comfort care",              price: 600, duration: "60-90 min", icon: "💚", keywords: ["palliative","terminal","comfort care","end of life","serious illness","pain management"] },
    { id: 14, name: "Counseling / Mental Status",   desc: "For dementia, anxiety, depression cases",    price: 500, duration: "45-60 min", icon: "🧠", keywords: ["mental","counseling","dementia","anxiety","depression","confused","behavior issues"] },
    { id: 15, name: "Vital Signs Monitoring",       desc: "Checking BP, pulse, temperature, SpO2",      price: 250, duration: "20-30 min", icon: "❤️", keywords: ["vitals","blood pressure","bp","pulse","temperature","fever","monitoring"] },
    { id: 16, name: "Blood Sugar Monitoring",       desc: "Finger prick and glucose reading",           price: 350, duration: "10-15 min", icon: "🩸", keywords: ["blood sugar","diabetes","glucose","glucometer","sugar level","diabetic"] },
    { id: 17, name: "IV Cannulation & Drip",        desc: "Insertion of IV line & administering fluids", price: 550, duration: "30-45 min", icon: "💉", keywords: ["iv","drip","cannula","intravenous fluids","saline drip"] },
    { id: 18, name: "IM / IV / SC Injections",      desc: "Administering prescribed medications",       price: 350, duration: "10-15 min", icon: "💉", keywords: ["injection","shot","im injection","jab","subcutaneous"] },
    { id: 19, name: "Wound Dressing (Minor)",       desc: "Cleaning, applying antiseptic & bandage",    price: 450, duration: "30-45 min", icon: "🩹", keywords: ["wound","dressing","cut","burn","bandage","minor wound","scrape"] },
    { id: 20, name: "Wound Dressing (Post-Surgical)", desc: "For pressure sores, diabetic ulcers etc.", price: 550, duration: "45-60 min", icon: "🩹", keywords: ["pressure sore","diabetic ulcer","bedsore","chronic wound","surgical wound"] },
    { id: 21, name: "Catheterisation (Urinary)",    desc: "Insertion / removal of Foley's catheter",    price: 550, duration: "30-45 min", icon: "🩺", keywords: ["catheter","urine","urinary","foley","bladder","urine retention"] },
    { id: 22, name: "Colostomy Care",               desc: "Stoma cleaning and bag change",              price: 550, duration: "45-60 min", icon: "🩺", keywords: ["colostomy","stoma","bag change","ostomy","colon surgery"] },
    { id: 23, name: "Ryle's Tube / NG Feeding",     desc: "For patients on enteral nutrition",          price: 500, duration: "45-60 min", icon: "🍽️", keywords: ["ryles tube","ng tube","nasogastric","enteral nutrition","tube feeding"] },
    { id: 24, name: "IV Antibiotic Infusion",       desc: "Based on dosage, preparation, administration", price: 550, duration: "45-60 min", icon: "💉", keywords: ["antibiotic","infusion","iv antibiotics","infection treatment","antimicrobial"] },
    { id: 25, name: "Monitoring Vitals with Reporting", desc: "Daily/weekly vitals with charting",     price: 250, duration: "30 min",    icon: "📊", keywords: ["vitals monitoring","reporting","charting","daily monitoring","vitals chart"] },
  ],
  physiotherapy: [
    { id: 26, name: "Initial Physiotherapy Assessment", desc: "Full physical, neurological, musculoskeletal evaluation", price: 700, duration: "45-60 min", icon: "📋", keywords: ["physio assessment","first physio","physiotherapy evaluation","new patient physio"] },
    { id: 27, name: "Post-Surgical Rehabilitation",  desc: "After joint replacement, spine surgery",    price: 700, duration: "45-60 min", icon: "🦴", keywords: ["rehabilitation","surgery recovery","knee replacement","hip replacement","spine surgery","post surgery physio"] },
    { id: 28, name: "Stroke Rehabilitation",         desc: "Neuro-rehabilitation, gait training",       price: 700, duration: "45-60 min", icon: "🧠", keywords: ["stroke","paralysis","hemiplegia","neuro rehab","gait training","brain attack","stroke recovery"] },
    { id: 29, name: "Parkinson's Therapy",           desc: "Exercises for coordination, posture, tremor control", price: 700, duration: "45-60 min", icon: "🤲", keywords: ["parkinson","tremor","rigidity","movement disorder","parkinsons disease"] },
    { id: 30, name: "Post-Fracture Rehab",           desc: "Recovery after bone fractures",             price: 600, duration: "45-60 min", icon: "🦴", keywords: ["fracture","broken bone","cast removal","bone break","fracture recovery"] },
    { id: 31, name: "Back Pain Management",          desc: "Lower/upper back pain therapy",             price: 600, duration: "45-60 min", icon: "🔙", keywords: ["back pain","lower back","lumbar pain","spine pain","upper back pain"] },
    { id: 32, name: "Neck Pain / Cervical Spondylosis", desc: "Neck pain and cervical treatment",      price: 600, duration: "45-60 min", icon: "🔙", keywords: ["neck pain","cervical","spondylosis","stiff neck","cervical spondylosis"] },
    { id: 33, name: "Knee Pain / Osteoarthritis",    desc: "Knee pain and arthritis therapy",           price: 600, duration: "45-60 min", icon: "🦵", keywords: ["knee pain","osteoarthritis","arthritis","knee stiffness","joint pain","knee swelling"] },
    { id: 34, name: "Frozen Shoulder Therapy",       desc: "Shoulder stiffness and pain treatment",     price: 600, duration: "45-60 min", icon: "💪", keywords: ["frozen shoulder","shoulder pain","shoulder stiffness","rotator cuff"] },
    { id: 35, name: "COPD / Respiratory Rehab",      desc: "Breathing exercises and respiratory therapy", price: 600, duration: "45-60 min", icon: "🫁", keywords: ["copd","respiratory rehab","breathing exercises","lung rehab","pulmonary rehab"] },
    { id: 36, name: "Geriatric Physiotherapy",       desc: "Therapy for elderly patients",              price: 600, duration: "45-60 min", icon: "👴", keywords: ["elderly","geriatric","old age","senior","fall prevention","aging"] },
    { id: 37, name: "Pediatric Physiotherapy",       desc: "Physiotherapy for children",                price: 600, duration: "45-60 min", icon: "👶", keywords: ["child physio","pediatric","kids physio","baby","developmental delay"] },
    { id: 38, name: "Sports Injury Rehab",           desc: "Recovery from sports injuries",             price: 600, duration: "45-60 min", icon: "⚽", keywords: ["sports injury","ligament tear","muscle tear","athlete","sports rehab","acl"] },
    { id: 39, name: "Balance and Gait Training",     desc: "Walking and balance improvement",           price: 600, duration: "45-60 min", icon: "🚶", keywords: ["balance","gait","walking difficulty","stability","fall risk","unsteady"] },
  ],
  caretaker: [
    { id: 51, name: "Oxygen Administration Setup",  desc: "O2 therapy setup and monitoring",            price: 320, duration: "30 min",    icon: "🫧", keywords: ["oxygen","breathing","caretaker oxygen"] },
    { id: 52, name: "Nebulization",                  desc: "For asthma, COPD patients",                 price: 280, duration: "15-20 min", icon: "💨", keywords: ["nebulizer","asthma","inhaler","copd caretaker"] },
    { id: 53, name: "Bed Bath / Sponge Bath",        desc: "Personal hygiene for bedridden patients",   price: 400, duration: "60-90 min", icon: "🛁", keywords: ["bath","hygiene","bedridden","caretaker bath"] },
    { id: 54, name: "Oral, Ear, Eye, Skin Care",     desc: "General nursing hygiene care",              price: 320, duration: "30-45 min", icon: "👁️", keywords: ["oral care","eye care","skin care","caretaker hygiene"] },
    { id: 55, name: "Medication Administration",    desc: "Oral medications with supervision",          price: 280, duration: "15-20 min", icon: "💊", keywords: ["medication","medicines","tablets","caretaker meds"] },
    { id: 56, name: "Patient Mobilization",          desc: "Especially post-stroke or post-op",         price: 400, duration: "45-60 min", icon: "🚶", keywords: ["mobility","movement","walking assistance","caretaker mobility"] },
    { id: 57, name: "Palliative Care Support",       desc: "Pain management, comfort care",             price: 480, duration: "60-90 min", icon: "💚", keywords: ["palliative","terminal","comfort","pain","caretaker palliative"] },
    { id: 58, name: "Vital Signs Monitoring",        desc: "Checking BP, pulse, temperature, SpO2",     price: 200, duration: "20-30 min", icon: "❤️", keywords: ["vitals","blood pressure","fever","caretaker vitals"] },
    { id: 59, name: "Wound Dressing (Minor)",        desc: "Cleaning, applying antiseptic & bandage",   price: 360, duration: "30-45 min", icon: "🩹", keywords: ["wound","dressing","cut","bandage","caretaker wound"] },
    { id: 60, name: "Monitoring Vitals with Reporting", desc: "Daily/weekly vitals with charting",     price: 200, duration: "30 min",    icon: "📊", keywords: ["vitals monitoring","charting","caretaker reporting"] },
  ],
};

export const ALL_SERVICES = [
  ...SERVICES_DB.nursing,
  ...SERVICES_DB.physiotherapy,
  ...SERVICES_DB.caretaker,
];

export const SYSTEM_PROMPT = `You are an AI care assistant for InstaCare, a home healthcare service in India. Help patients/caregivers find the right home healthcare service.

AVAILABLE SERVICES:
NURSING: ${SERVICES_DB.nursing.map(s => s.name).join(', ')}
PHYSIOTHERAPY: ${SERVICES_DB.physiotherapy.map(s => s.name).join(', ')}
CARETAKER: ${SERVICES_DB.caretaker.map(s => s.name).join(', ')}

RULES:
1. Be warm, concise, empathetic. Max 2-3 sentences per reply.
2. Ask 1-2 clarifying questions with clickable options using format: [Option1|Option2|Option3]
3. Once you understand the need, recommend the best service using: RECOMMEND:[Exact Service Name]
4. After recommending, always follow up with: [Book Now|View Details|Talk to Care Advisor]
5. If unsure or urgent, suggest talking to a Care Advisor.
6. Match service names EXACTLY from the list above.

EXAMPLES:
- "knee surgery 2 weeks ago, can't walk" → ask if for self/someone else → RECOMMEND:[Post-Surgical Rehabilitation]
- "diabetic, need sugar checked daily" → RECOMMEND:[Blood Sugar Monitoring]
- "bedridden mom needs bathing help" → RECOMMEND:[Bed Bath / Sponge Bath]
- "stroke patient needs therapy" → RECOMMEND:[Stroke Rehabilitation]`;
