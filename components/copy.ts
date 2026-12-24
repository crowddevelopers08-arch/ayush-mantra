/**
 * All page copy. English follows the approved brief; Tamil is the original
 * translation from the Ayush Mantra design file. Text wrapped in *asterisks*
 * is rendered as the italic gold accent.
 *
 * Bracketed values ([PHONE], [FULL ADDRESS] …) are placeholders from the
 * original design. Replace them in CONTACT / below once confirmed.
 */

export type Lang = "en" | "ta";

export const CONTACT = {
  phoneDisplay: "+91 73050 19119",
  phoneHref: "tel:+917305019119" as string | null,
  /** Assumes the same number is on WhatsApp — change here if not. */
  whatsappHref: "https://wa.me/917305019119" as string | null,
  email: "ayushmantrachennai@gmail.com",
};

export const TAGLINE = "Authentic Panchakarma therapies in Mahabalipuram and Chennai. Rejuvenate body, calm mind, restore natural balance.";

export const BRANCHES = [
  { name: "Nungambakkam", address: "No. 3/2, Lakshmanan Street, Mahalingapuram, Nungambakkam, Chennai 600034" },
  { name: "Mahabalipuram", address: "No. 1/1, Kattunaicken Street, Opposite Mahabalipuram Light House, Mahabalipuram 603104" },
];

export const phoneLink = CONTACT.phoneHref ?? "#consult";
export const whatsappLink = CONTACT.whatsappHref ?? "#consult";

const en = {
  loc: "NUNGAMBAKKAM · CHENNAI",
  nav: [
    { label: "Treatments", href: "#treatments" },
    { label: "Home care", href: "#home-care" },
    { label: "Doctors", href: "#doctors" },
    { label: "FAQ", href: "#faq" },
  ],
  wa: "WhatsApp us",
  badge: "AYURVEDA & SIDDHA HOSPITAL",
  h1: ["Move freely again.", "*Natural care* for joint,", "neck & back pain."],
  accent: "மூட்டு வலி, கழுத்து வலி, முதுகு வலி — ஆயுர்வேத & சித்த மருத்துவ சிகிச்சை",
  lede: "Doctor-led Panchakarma and Siddha therapies for arthritis, spondylosis, chronic pain and stroke rehabilitation, at our Nungambakkam hospital or in your home.",
  cta1: "Book a consultation",
  cta2: `Call ${CONTACT.phoneDisplay}`,
  checks: ["Fresh oils for every patient", "Home visits available", "Up to 20% off treatment"],
  form: {
    title: "Book your consultation",
    offer: "UP TO 20% OFF",
    sub: "Our team calls you back within 10 minutes.",
    name: "Your name",
    namePh: "e.g. Lakshmi R",
    phone: "Mobile number",
    phonePh: "10-digit mobile",
    treat: "What do you need help with?",
    treatPh: "Select a treatment",
    treatOpts: ["Joint pain / arthritis", "Neck / back (spondylosis)", "Stroke rehab", "Other"],
    visit: "Where would you like treatment?",
    visitOpts: ["At the hospital", "At your home"],
    submit: "Get a call back",
    sending: "Sending…",
    error: `Sorry, that didn’t go through. Please try again or call us on ${CONTACT.phoneDisplay}.`,
    privacy: "We use your number only to arrange your consultation.",
    privacyLink: "Privacy policy",
    tyTitle: "Thank you. We’ll call you shortly.",
    tyBody: "Our care team will confirm your consultation. Want to talk now?",
    tyCta: "Chat on WhatsApp",
    tyCall: `Call ${CONTACT.phoneDisplay}`,
    tyBack: "Back to home",
  },
  stats: [
    { value: "10,000+", count: 10000, suffix: "+", label: "Patients cared for" },
    { value: "4 doctors", count: 4, suffix: " doctors", label: "2 Ayurveda (BAMS) · 2 Siddha (BSMS)" },
    { value: "1:1", label: "Fresh set of oils for every patient" },
    { value: "Home + online", label: "Therapist visits, doctor reviews online" },
  ] as Stat[],
  tr: {
    eye: "OUR SPECIALITIES",
    h2: "Treatment plans built around your pain, *not a package.*",
    p: "Every plan starts with a doctor's consultation. Therapy, diet and medicines are then set for you.",
    cards: [
      { title: "Joint pain & arthritis", body: "Knee, hip and shoulder care with Jan Basti, Pizhichil and herbal medicines to ease stiffness and support movement.", cta: "Book a consultation →", href: "#consult" },
      { title: "Spondylosis: neck & back", body: "Griva Basti, Kati Basti and Siddha Varmam therapy for neck pain, disc issues and lower-back strain.", cta: "Book a consultation →", href: "#consult" },
      { title: "Stroke rehabilitation", body: "Long-term therapy support after a stroke, at the hospital or at home, reviewed by our doctors as recovery goes on.", cta: "See home care →", href: "#home-care" },
      { title: "Chronic pain management", body: "For pain that keeps coming back: Panchakarma, Abhyanga and Siddha medicines to help manage it over time.", cta: "Book a consultation →", href: "#consult" },
    ],
  },
  why: {
    eye: "WHY AYUSH MANTRA",
    h2: "Care that's personal, *down to the oil.*",
    p: "Your treatment oils are never shared or reused. Each patient's oils and medicines are prepared fresh, for them alone.",
    items: [
      { title: "Fresh, never reused", body: "A new set of oils and treatment products for every patient, every session." },
      { title: "Ayurveda + Siddha", body: "Two traditions under one roof, so your plan draws on the right one for you." },
      { title: "A calm place to wait", body: "A relaxing lounge and a glass of herbal water while your therapy room is prepared." },
      { title: "Fairly priced", body: "Authentic Panchakarma at honest prices, with up to 20% off on treatment." },
    ],
  },
  hc: {
    eye: "STROKE REHAB AT HOME",
    h2: "Recovery care that comes to *your parents.*",
    p: "Travelling for daily therapy is hard after a stroke. Our trained therapist visits your home, and our doctor reviews progress with you online.",
    steps: [
      { title: "Online consultation", body: "Our doctor speaks with the family over video and sets a therapy plan." },
      { title: "Therapist at home", body: "A therapist brings fresh oils and does each session in your home." },
      { title: "Regular doctor reviews", body: "Progress is checked online and the plan is adjusted as needed." },
    ],
    cta: "Ask about home visits on WhatsApp",
    area: "Home visits within [AREA, e.g. 10 km of Nungambakkam].",
  },
  dr: {
    eye: "OUR DOCTORS",
    h2: "Experienced Ayurveda and *Siddha physicians.*",
    list: [
      { name: "Dr. Shakthi Balan", role: "Senior Ayurveda physician · BAMS", initials: "SB" },
      { name: "Dr. Sneha", role: "Ayurveda physician · BAMS", initials: "S" },
      { name: "Dr. Ashwath Sagar", role: "Siddha physician · BSMS", initials: "AS" },
      { name: "Dr. Preetha", role: "Siddha physician · BSMS", initials: "P" },
    ],
  },
  fv: {
    h2: "Your first visit, *step by step*",
    steps: [
      { n: "Step 1", title: "A short health form." },
      { n: "Step 2", title: "Herbal water in our lounge." },
      { n: "Step 3", title: "Consultation with a doctor." },
      { n: "Step 4", title: "Your personal treatment plan." },
    ],
  },
  faq: {
    h2: "Questions patients ask",
    items: [
      { q: "Are treatment oils reused between patients?", a: "No. Every patient gets a fresh set of oils and treatment products, every session." },
      { q: "Do you offer treatment at home?", a: "Yes. Our therapists visit homes near Nungambakkam, and our doctors consult and review progress online." },
      { q: "How long is a treatment course?", a: "It depends on your condition. Your doctor will suggest a plan, often 7 to 21 days, after your consultation." },
      { q: "How does the 20% offer work?", a: "Patients who start treatment get up to 20% off. [OFFER TERMS: which treatments, valid until]" },
    ],
  },
  end: {
    h2: "Start with a conversation, *not a commitment.*",
    p: "Talk to our doctors about your pain before you decide on anything.",
    cta1: "Book a consultation",
    cta2: "WhatsApp",
  },
  ft: {
    type: "Ayurveda & Siddha Hospital",
    location: "Nungambakkam, Chennai",
    visit: "Visit",
    // hours: "Hours",
    // hoursV: "[DAYS, HOURS]",
    call: "Call",
    email: "Email",
    privacy: "Privacy policy",
    note: "Treatment follows a consultation with our doctors. Results vary from person to person. © 2026 Ayush Mantra.",
  },
};

export type Stat = { value: string; label: string; count?: number; suffix?: string };
export type Copy = typeof en;

const ta: Copy = {
  loc: "நுங்கம்பாக்கம் · சென்னை",
  nav: [
    { label: "சிகிச்சைகள்", href: "#treatments" },
    { label: "வீட்டு சிகிச்சை", href: "#home-care" },
    { label: "மருத்துவர்கள்", href: "#doctors" },
    { label: "கேள்விகள்", href: "#faq" },
  ],
  wa: "WhatsApp-ல் பேச",
  badge: "ஆயுர்வேத & சித்த மருத்துவமனை",
  h1: ["மீண்டும் சுதந்திரமாக நடமாடுங்கள்.", "மூட்டு, கழுத்து, முதுகு வலிக்கு", "*இயற்கை சிகிச்சை.*"],
  accent: "Ayurveda & Siddha care for joint, neck & back pain",
  lede: "மூட்டுவலி, ஸ்பான்டிலோசிஸ், நாள்பட்ட வலி மற்றும் பக்கவாத மறுவாழ்வுக்கு மருத்துவர் வழிநடத்தும் பஞ்சகர்மா, சித்த சிகிச்சைகள் — எங்கள் நுங்கம்பாக்கம் மருத்துவமனையில் அல்லது உங்கள் வீட்டிலேயே.",
  cta1: "ஆலோசனைக்கு முன்பதிவு",
  cta2: `அழைக்க ${CONTACT.phoneDisplay}`,
  checks: ["ஒவ்வொருவருக்கும் புதிய எண்ணெய்", "வீட்டிற்கே வந்து சிகிச்சை", "சிகிச்சைக்கு 20% வரை தள்ளுபடி"],
  form: {
    title: "ஆலோசனைக்கு முன்பதிவு செய்யுங்கள்",
    offer: "20% வரை தள்ளுபடி",
    sub: "10 நிமிடங்களில் எங்கள் குழு உங்களை அழைக்கும்.",
    name: "உங்கள் பெயர்",
    namePh: "எ.கா. லட்சுமி ர",
    phone: "மொபைல் எண்",
    phonePh: "10 இலக்க மொபைல் எண்",
    treat: "எந்த பிரச்சனைக்கு உதவி வேண்டும்?",
    treatPh: "சிகிச்சையைத் தேர்ந்தெடுக்கவும்",
    treatOpts: ["மூட்டு வலி / மூட்டுவாதம்", "கழுத்து / முதுகு வலி (ஸ்பான்டிலோசிஸ்)", "பக்கவாத மறுவாழ்வு", "மற்றவை"],
    visit: "எங்கே சிகிச்சை பெற விரும்புகிறீர்கள்?",
    visitOpts: ["மருத்துவமனையில்", "வீட்டில்"],
    submit: "அழைப்பைப் பெறுங்கள்",
    sending: "அனுப்புகிறது…",
    error: `மன்னிக்கவும், அனுப்ப முடியவில்லை. மீண்டும் முயலவும் அல்லது ${CONTACT.phoneDisplay} எண்ணில் அழைக்கவும்.`,
    privacy: "உங்கள் எண் ஆலோசனை ஏற்பாட்டிற்கு மட்டுமே பயன்படுத்தப்படும்.",
    privacyLink: "தனியுரிமைக் கொள்கை",
    tyTitle: "நன்றி. விரைவில் உங்களை அழைப்போம்.",
    tyBody: "எங்கள் குழு உங்கள் ஆலோசனையை உறுதிசெய்யும். இப்போதே பேச வேண்டுமா?",
    tyCta: "WhatsApp-ல் பேசுங்கள்",
    tyCall: `அழைக்க ${CONTACT.phoneDisplay}`,
    tyBack: "முகப்புக்குத் திரும்ப",
  },
  stats: [
    { value: "10,000+", count: 10000, suffix: "+", label: "நோயாளிகளுக்கு சிகிச்சை" },
    { value: "4 மருத்துவர்கள்", count: 4, suffix: " மருத்துவர்கள்", label: "2 ஆயுர்வேதம் (BAMS) · 2 சித்தா (BSMS)" },
    { value: "1:1", label: "ஒவ்வொருவருக்கும் தனி புதிய எண்ணெய்" },
    { value: "வீடு + ஆன்லைன்", label: "சிகிச்சையாளர் வீட்டிற்கு, மருத்துவர் ஆன்லைனில்" },
  ],
  tr: {
    eye: "எங்கள் சிறப்பு சிகிச்சைகள்",
    h2: "உங்கள் வலிக்கு ஏற்ற சிகிச்சைத் திட்டம் — *பொதுவான தொகுப்பு அல்ல.*",
    p: "ஒவ்வொரு திட்டமும் மருத்துவர் ஆலோசனையுடன் தொடங்குகிறது. பின்னர் சிகிச்சை, உணவு, மருந்துகள் உங்களுக்கென அமைக்கப்படும்.",
    cards: [
      { title: "மூட்டு வலி & மூட்டுவாதம்", body: "ஜானு பஸ்தி, பிழிச்சல் மற்றும் மூலிகை மருந்துகளுடன் முழங்கால், இடுப்பு, தோள்பட்டை பராமரிப்பு — இறுக்கத்தைத் தளர்த்தி இயக்கத்திற்கு உதவுகிறது.", cta: "முன்பதிவு செய்யுங்கள் →", href: "#consult" },
      { title: "ஸ்பான்டிலோசிஸ்: கழுத்து & முதுகு", body: "நீண்ட நேரம் அமர்ந்து வேலை செய்வோரின் கழுத்து, கீழ் முதுகு வலிக்கு கிரீவா பஸ்தி, கடி பஸ்தி, சித்த வர்மம் சிகிச்சை.", cta: "முன்பதிவு செய்யுங்கள் →", href: "#consult" },
      { title: "பக்கவாத மறுவாழ்வு", body: "பக்கவாதத்திற்குப் பின் நீண்டகால சிகிச்சை ஆதரவு — மருத்துவமனையில் அல்லது வீட்டில், மருத்துவர்களின் தொடர் கண்காணிப்புடன்.", cta: "வீட்டு சிகிச்சை பற்றி →", href: "#home-care" },
      { title: "நாள்பட்ட வலி மேலாண்மை", body: "மீண்டும் மீண்டும் வரும் வலிக்கு: பஞ்சகர்மா, அப்யங்கம் மற்றும் சித்த மருந்துகள் மூலம் நீண்டகால மேலாண்மை.", cta: "முன்பதிவு செய்யுங்கள் →", href: "#consult" },
    ],
  },
  why: {
    eye: "ஏன் ஆயுஷ் மந்த்ரா",
    h2: "எண்ணெய் வரை *தனிப்பட்ட கவனிப்பு.*",
    p: "உங்கள் சிகிச்சை எண்ணெய் ஒருபோதும் பகிரப்படுவதோ மீண்டும் பயன்படுத்தப்படுவதோ இல்லை. ஒவ்வொருவருக்கும் எண்ணெய், மருந்துகள் புதிதாகத் தயாரிக்கப்படுகின்றன.",
    items: [
      { title: "புதியது, மறுபயன்பாடு இல்லை", body: "ஒவ்வொரு நோயாளிக்கும், ஒவ்வொரு அமர்விற்கும் புதிய எண்ணெய் மற்றும் சிகிச்சைப் பொருட்கள்." },
      { title: "ஆயுர்வேதம் + சித்தா", body: "ஒரே இடத்தில் இரு மருத்துவ முறைகள் — உங்களுக்கு ஏற்றதைக் கொண்டு திட்டம்." },
      { title: "அமைதியான காத்திருப்பு", body: "சிகிச்சை அறை தயாராகும் வரை ஓய்வான அறையும் ஒரு குவளை மூலிகை நீரும்." },
      { title: "நியாயமான கட்டணம்", body: "நேர்மையான கட்டணத்தில் உண்மையான பஞ்சகர்மா, சிகிச்சைக்கு 20% வரை தள்ளுபடி." },
    ],
  },
  hc: {
    eye: "வீட்டிலேயே பக்கவாத மறுவாழ்வு",
    h2: "உங்கள் பெற்றோரைத் தேடி வரும் *மறுவாழ்வு சிகிச்சை.*",
    p: "பக்கவாதத்திற்குப் பின் தினமும் பயணம் செய்வது கடினம். பயிற்சி பெற்ற எங்கள் சிகிச்சையாளர் உங்கள் வீட்டிற்கு வருவார்; மருத்துவர் ஆன்லைனில் முன்னேற்றத்தைப் பார்ப்பார்.",
    steps: [
      { title: "ஆன்லைன் ஆலோசனை", body: "மருத்துவர் குடும்பத்தினருடன் வீடியோவில் பேசி சிகிச்சைத் திட்டம் அமைப்பார்." },
      { title: "வீட்டிற்கே சிகிச்சையாளர்", body: "சிகிச்சையாளர் புதிய எண்ணெயுடன் வந்து ஒவ்வொரு அமர்வையும் வீட்டிலேயே செய்வார்." },
      { title: "தொடர் மருத்துவர் ஆய்வு", body: "முன்னேற்றம் ஆன்லைனில் கண்காணிக்கப்பட்டு தேவைக்கேற்ப திட்டம் மாற்றப்படும்." },
    ],
    cta: "வீட்டு சிகிச்சை பற்றி WhatsApp-ல் கேளுங்கள்",
    area: "[பகுதி, எ.கா. நுங்கம்பாக்கத்திலிருந்து 10 கி.மீ.] வரை வீட்டு சிகிச்சை.",
  },
  dr: {
    eye: "எங்கள் மருத்துவர்கள்",
    h2: "அனுபவமிக்க ஆயுர்வேத & *சித்த மருத்துவர்கள்.*",
    list: [
      { name: "Dr. Shakthi Balan", role: "மூத்த ஆயுர்வேத மருத்துவர் · BAMS", initials: "SB" },
      { name: "Dr. Sneha", role: "ஆயுர்வேத மருத்துவர் · BAMS", initials: "S" },
      { name: "Dr. Ashwath Sagar", role: "சித்த மருத்துவர் · BSMS", initials: "AS" },
      { name: "Dr. Preetha", role: "சித்த மருத்துவர் · BSMS", initials: "P" },
    ],
  },
  fv: {
    h2: "உங்கள் முதல் வருகை, *படிப்படியாக*",
    steps: [
      { n: "படி 1", title: "சிறிய உடல்நலப் படிவம்" },
      { n: "படி 2", title: "ஓய்வறையில் மூலிகை நீர்" },
      { n: "படி 3", title: "மருத்துவருடன் ஆலோசனை" },
      { n: "படி 4", title: "உங்களுக்கான சிகிச்சைத் திட்டம்" },
    ],
  },
  faq: {
    h2: "நோயாளிகள் கேட்கும் கேள்விகள்",
    items: [
      { q: "சிகிச்சை எண்ணெய் மற்றவர்களுக்கு மீண்டும் பயன்படுத்தப்படுமா?", a: "இல்லை. ஒவ்வொரு நோயாளிக்கும், ஒவ்வொரு அமர்விற்கும் புதிய எண்ணெய் மற்றும் சிகிச்சைப் பொருட்கள்." },
      { q: "வீட்டிலேயே சிகிச்சை கிடைக்குமா?", a: "ஆம். நுங்கம்பாக்கம் அருகிலுள்ள வீடுகளுக்கு எங்கள் சிகிச்சையாளர்கள் வருவார்கள்; மருத்துவர்கள் ஆன்லைனில் ஆலோசித்து முன்னேற்றத்தைக் கண்காணிப்பார்கள்." },
      { q: "சிகிச்சை எத்தனை நாட்கள்?", a: "உங்கள் நிலையைப் பொறுத்தது. ஆலோசனைக்குப் பின் மருத்துவர் பொதுவாக 7 முதல் 21 நாள் திட்டத்தைப் பரிந்துரைப்பார்." },
      { q: "20% தள்ளுபடி எப்படி?", a: "சிகிச்சை தொடங்குபவர்களுக்கு 20% வரை தள்ளுபடி. [சலுகை விதிமுறைகள்]" },
    ],
  },
  end: {
    h2: "முதலில் ஒரு உரையாடல் — *எந்தக் கட்டாயமும் இல்லை.*",
    p: "எதையும் முடிவு செய்வதற்கு முன், உங்கள் வலி பற்றி எங்கள் மருத்துவர்களிடம் பேசுங்கள்.",
    cta1: "ஆலோசனைக்கு முன்பதிவு",
    cta2: "WhatsApp",
  },
  ft: {
    type: "ஆயுர்வேத & சித்த மருத்துவமனை",
    location: "நுங்கம்பாக்கம், சென்னை",
    visit: "முகவரி",
    // hours: "நேரம்",
    // hoursV: "[நாட்கள், நேரம்]",
    call: "அழைக்க",
    email: "மின்னஞ்சல்",
    privacy: "தனியுரிமைக் கொள்கை",
    note: "எங்கள் மருத்துவர்களின் ஆலோசனைக்குப் பின்னரே சிகிச்சை. பலன்கள் நபருக்கு நபர் மாறுபடும். © 2026 Ayush Mantra.",
  },
};

export const COPY: Record<Lang, Copy> = { en, ta };
