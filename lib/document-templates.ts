export const documentTemplates = [
  // Legal Documents
  {
    id: "rental-agreement",
    category: "legal",
    name: { en: "Rental Agreement", ta: "வாடகை ஒப்பந்தம்" },
    description: { en: "Standard rental agreement for property lease", ta: "சொத்து குத்தகைக்கான நிலையான வாடகை ஒப்பந்தம்" },
  },
  {
    id: "sale-agreement",
    category: "legal",
    name: { en: "Sale Agreement", ta: "விற்பனை ஒப்பந்தம்" },
    description: { en: "Agreement for sale of property or goods", ta: "சொத்து அல்லது பொருட்கள் விற்பனைக்கான ஒப்பந்தம்" },
  },
  {
    id: "nda",
    category: "legal",
    name: { en: "Non-Disclosure Agreement", ta: "இரகசியம் ஒப்பந்தம்" },
    description: { en: "Confidentiality agreement between parties", ta: "தரப்பினருக்கு இடையேயான இரகசியம் பாதுகாப்பு ஒப்பந்தம்" },
  },
  {
    id: "employment-offer",
    category: "legal",
    name: { en: "Employment Offer Letter", ta: "வேலை வாய்ப்பு கடிதம்" },
    description: { en: "Official job offer letter", ta: "அதிகாரப்பூர்வ வேலை வாய்ப்பு கடிதம்" },
  },
  {
    id: "affidavit",
    category: "legal",
    name: { en: "Affidavit", ta: "பிரமாண அறிக்கை" },
    description: { en: "Sworn statement of facts", ta: "உண்மைகளின் உறுதிமொழி அறிக்கை" },
  },
  {
    id: "power-of-attorney",
    category: "legal",
    name: { en: "Power of Attorney", ta: "அதிகார பத்திரம்" },
    description: { en: "Legal authorization to act on behalf of another", ta: "மற்றவர் சார்பாக செயல்பட சட்ட அங்கீகாரம்" },
  },
  {
    id: "legal-notice",
    category: "legal",
    name: { en: "Legal Notice", ta: "சட்ட அறிவிப்பு" },
    description: { en: "Formal legal notice to another party", ta: "மற்றொரு தரப்பினருக்கு முறையான சட்ட அறிவிப்பு" },
  },
  {
    id: "indemnity-bond",
    category: "legal",
    name: { en: "Indemnity Bond", ta: "இழப்பீட்டு பத்திரம்" },
    description: { en: "Agreement to compensate for loss or damage", ta: "இழப்பு அல்லது சேதத்திற்கு ஈடு செய்யும் ஒப்பந்தம்" },
  },

  // Police Documents
  {
    id: "complaint-letter",
    category: "police",
    name: { en: "Complaint Letter", ta: "புகார் கடிதம்" },
    description: { en: "Formal complaint to police station", ta: "போலீஸ் நிலையத்திற்கு முறையான புகார்" },
  },
  {
    id: "fir-draft",
    category: "police",
    name: { en: "FIR Draft", ta: "முதல் தகவல் அறிக்கை வரைவு" },
    description: { en: "First Information Report draft", ta: "முதல் தகவல் அறிக்கை வரைவு" },
  },
  {
    id: "petition-inspector",
    category: "police",
    name: { en: "Petition to Police Inspector", ta: "காவல்துறை ஆய்வாளருக்கு மனு" },
    description: { en: "Formal petition to police inspector", ta: "காவல்துறை ஆய்வாளருக்கு முறையான மனு" },
  },
  {
    id: "csr-request",
    category: "police",
    name: { en: "CSR Request", ta: "CSR கோரிக்கை" },
    description: { en: "Crime Status Report request", ta: "குற்ற நிலை அறிக்கை கோரிக்கை" },
  },
  {
    id: "missing-person",
    category: "police",
    name: { en: "Missing Person Complaint", ta: "காணாமல் போன நபர் புகார்" },
    description: { en: "Report for missing person", ta: "காணாமல் போன நபருக்கான புகார்" },
  },
  {
    id: "theft-complaint",
    category: "police",
    name: { en: "Theft / Fraud Complaint", ta: "திருட்டு / மோசடி புகார்" },
    description: { en: "Complaint for theft or fraud", ta: "திருட்டு அல்லது மோசடிக்கான புகார்" },
  },
  {
    id: "accident-report",
    category: "police",
    name: { en: "Accident Report Draft", ta: "விபத்து அறிக்கை வரைவு" },
    description: { en: "Report for road accident", ta: "சாலை விபத்துக்கான அறிக்கை" },
  },
  {
    id: "character-certificate",
    category: "police",
    name: { en: "Character Certificate Request", ta: "நல்ல நடத்தை சான்றிதழ் கோரிக்கை" },
    description: { en: "Request for character certificate", ta: "நல்ல நடத்தை சான்றிதழ் கோரிக்கை" },
  },

  // Court Documents
  {
    id: "petition",
    category: "court",
    name: { en: "Petition", ta: "மனு" },
    description: { en: "Formal petition to court", ta: "நீதிமன்றத்திற்கு முறையான மனு" },
  },
  {
    id: "bail-application",
    category: "court",
    name: { en: "Bail Application", ta: "ஜாமீன் விண்ணப்பம்" },
    description: { en: "Application for bail", ta: "ஜாமீனுக்கான விண்ணப்பம்" },
  },
  {
    id: "written-statement",
    category: "court",
    name: { en: "Written Statement", ta: "எழுத்துப்பூர்வ அறிக்கை" },
    description: { en: "Defendant written statement", ta: "பிரதிவாதி எழுத்துப்பூர்வ அறிக்கை" },
  },
  {
    id: "plaint",
    category: "court",
    name: { en: "Plaint / Complaint", ta: "வழக்கு மனு / புகார்" },
    description: { en: "Plaint for civil suit", ta: "சிவில் வழக்குக்கான மனு" },
  },
  {
    id: "vakalatnama",
    category: "court",
    name: { en: "Vakalatnama", ta: "வக்காலத்நாமா" },
    description: { en: "Authorization letter for lawyer", ta: "வழக்கறிஞருக்கான அங்கீகார கடிதம்" },
  },
  {
    id: "appeal-draft",
    category: "court",
    name: { en: "Appeal Draft", ta: "மேல்முறையீடு வரைவு" },
    description: { en: "Appeal against court order", ta: "நீதிமன்ற உத்தரவுக்கு எதிரான மேல்முறையீடு" },
  },
  {
    id: "affidavit-court",
    category: "court",
    name: { en: "Affidavit for Court", ta: "நீதிமன்றத்திற்கான பிரமாண அறிக்கை" },
    description: { en: "Sworn affidavit for court proceedings", ta: "நீதிமன்ற நடவடிக்கைகளுக்கான உறுதிமொழி அறிக்கை" },
  },
  {
    id: "memo-appearance",
    category: "court",
    name: { en: "Memo of Appearance", ta: "ஆஜர் குறிப்பு" },
    description: { en: "Notice of appearance in court", ta: "நீதிமன்றத்தில் ஆஜர் அறிவிப்பு" },
  },
  {
    id: "counter-affidavit",
    category: "court",
    name: { en: "Counter Affidavit", ta: "எதிர் பிரமாண அறிக்கை" },
    description: { en: "Response affidavit to opposing party", ta: "எதிர் தரப்பினருக்கான பதில் பிரமாண அறிக்கை" },
  },
]
