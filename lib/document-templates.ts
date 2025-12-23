export const documentTemplates = [
  // Legal Documents
  {
    id: "rental-agreement",
    category: "legal",
    name: { en: "Rental Agreement", ta: "வாடகை ஒப்பந்தம்" },
    description: { en: "Standard rental agreement for property lease", ta: "சொத்து குத்தகைக்கான நிலையான வாடகை ஒப்பந்தம்" },
    content: {
      en: `RENTAL AGREEMENT

This Rental Agreement (the "Agreement") is made this [Day] day of [Month], 20[Year], at [City], between:

Party 1: [Landlord Name], residing at [Landlord Address] (hereinafter referred to as the "Landlord").

AND

Party 2: [Tenant Name], residing at [Tenant Address] (hereinafter referred to as the "Tenant").

WHEREAS the Landlord is the lawful owner of the property located at [Property Address] (hereinafter referred to as the "Premises").
WHEREAS the Landlord has agreed to let out and the Tenant has agreed to take on rent the said Premises for residential purposes.

NOW THIS AGREEMENT WITNESSETH AS FOLLOWS:

1. Term: The tenancy shall be for a period of [Number] months specifically commencing from [Start Date] and ending on [End Date].
2. Rent: The monthly rent shall be Rs. [Amount]/- (Rupees [Amount in Words] only), payable on or before the [Date] day of every succeeding month.
3. Security Deposit: The Tenant has paid a sum of Rs. [Amount]/- (Rupees [Amount in Words] only) as interest-free security deposit, refundable at the time of vacating the Premises.
4. Maintenance: The Tenant shall pay the electricity charges and water charges as per meter reading/usage.
5. Purpose: The Premises shall be used for residential purposes only.
6. Termination: Either party may terminate this agreement by giving [Number] months' notice in writing.

IN WITNESS WHEREOF, the parties hereto have set their hands on the day, month, and year first above written.

Landlord: ____________________
Tenant: ____________________
Witness 1: ____________________
Witness 2: ____________________`,
      ta: `வாடகை ஒப்பந்தம்

இந்த வாடகை ஒப்பந்தம் [நாள்] [மாதம்], 20[ஆண்டு], [நகரம்] நகரில் கையெழுத்திடப்பட்டது.

தரப்பு 1: [வீட்டு உரிமையாளர் பெயர்], வசிக்குமிடம் [வீட்டு உரிமையாளர் முகவரி] (இனி "வீட்டு உரிமையாளர்" என்று அழைக்கப்படுவார்).

மற்றும்

தரப்பு 2: [வாடகைதாரர் பெயர்], வசிக்குமிடம் [வாடகைதாரர் முகவரி] (இனி "வாடகைதாரர்" என்று அழைக்கப்படுவார்).

விவரங்கள்:
வீட்டு உரிமையாளர் [சொத்து முகவரி] இல் உள்ள சொத்தின் சட்டப்பூர்வ உரிமையாளர் ஆவார்.
வீட்டு உரிமையாளர் மேற்கண்ட சொத்தை வாடகைக்கு விடவும், வாடகைதாரர் அதை குடியிருப்பு நோக்கத்திற்காக வாடகைக்கு எடுக்கவும் சம்மதித்துள்ளனர்.

ஒப்பந்த விதிமுறைகள்:

1. காலம்: இந்த ஒப்பந்தம் [ஆரம்ப தேதி] முதல் [முடிவு தேதி] வரையிலான [எண்ணிக்கை] மாதங்களுக்கு செல்லும்.
2. வாடகை: மாத வாடகை ரூ. [தொகை]/- (ரூபாய் [தொகை எழுத்துக்களில்] மட்டும்), ஒவ்வொரு மாதமும் [தேதி] ஆம் தேதிக்குள் செலுத்தப்பட வேண்டும்.
3. முன்பணம்: வாடகைதாரர் ரூ. [தொகை]/- (ரூபாய் [தொகை எழுத்துக்களில்] மட்டும்) வட்டியில்லா முன்பணமாக செலுத்தியுள்ளார். இது வீட்டை காலி செய்யும்போது திருப்பித் தரப்படும்.
4. பராமரிப்பு: மின்சார கட்டணம் மற்றும் தண்ணீர் கட்டணத்தை வாடகைதாரரே செலுத்த வேண்டும்.
5. நோக்கம்: இந்த வீடு குடியிருப்பு நோக்கத்திற்காக மட்டுமே பயன்படுத்தப்பட வேண்டும்.
6. ரத்து செய்தல்: இரு தரப்பினரும் [எண்ணிக்கை] மாத முன்னறிவிப்பு கொடுத்து இந்த ஒப்பந்தத்தை ரத்து செய்யலாம்.

கையொப்பம்:

வீட்டு உரிமையாளர்: ____________________
வாடகைதாரர்: ____________________
சாட்சி 1: ____________________
சாட்சி 2: ____________________`
    }
  },
  {
    id: "sale-agreement",
    category: "legal",
    name: { en: "Sale Agreement", ta: "விற்பனை ஒப்பந்தம்" },
    description: { en: "Agreement for sale of property or goods", ta: "சொத்து அல்லது பொருட்கள் விற்பனைக்கான ஒப்பந்தம்" },
    content: {
      en: `SALE AGREEMENT

This Agreement for Sale is made on this [Day] day of [Month], 20[Year], between:

SELLER: [Seller Name], residing at [Seller Address] (hereinafter called the "Vendor").

AND

BUYER: [Buyer Name], residing at [Buyer Address] (hereinafter called the "Purchaser").

Property Description: [Description of Property/Goods being sold]

Consideration: The total sale consideration is fixed at Rs. [Total Amount]/-.

Advance Payment: The Purchaser has paid an advance of Rs. [Advance Amount]/- to the Vendor.

Balance Payment: The balance amount of Rs. [Balance Amount]/- shall be paid by the Purchaser on or before [Date].

TERMS AND CONDITIONS:
1. The Vendor declares that they have clear and marketable title to the property.
2. The Vendor shall hand over original documents upon receipt of full payment.
3. All expenses related to registration and stamp duty shall be borne by the Purchaser.
4. The transaction shall be completed within [Number] months from today.

IN WITNESS WHEREOF the parties have signed this Agreement on the date mentioned above.

Vendor: ____________________
Purchaser: ____________________`,
      ta: `விற்பனை ஒப்பந்தம்

இந்த விற்பனை ஒப்பந்தம் [நாள்] [மாதம்], 20[ஆண்டு], அன்று செய்யப்பட்டது.

விற்பவர்: [விற்பவர் பெயர்], வசிக்குமிடம் [விற்பவர் முகவரி].

மற்றும்

வாங்குபவர்: [வாங்குபவர் பெயர்], வசிக்குமிடம் [வாங்குபவர் முகவரி].

சொத்து விவரம்: [விற்கப்படும் சொத்து/பொருட்கள் விவரம்]

விலை விவரம்: மொத்த விற்பனை விலை ரூ. [மொத்த தொகை]/- என்று நிர்ணயிக்கப்பட்டுள்ளது.

முன்பணம்: வாங்குபவர் விற்பவருக்கு முன்பணமாக ரூ. [முன்பணத் தொகை]/- செலுத்தியுள்ளார்.

மீதமுள்ள தொகை: மீதமுள்ள ரூ. [மீதமுள்ள தொகை]/- தொகையை [தேதி] தேதிக்குள் செலுத்த வேண்டும்.

விதிமுறைகள்:
1. விற்பவர் தனக்கு சொத்தின் மீது முழு உரிமை இருப்பதாக உறுதிளிக்கிறார்.
2. முழுத் தொகையும் பெற்றவுடன் அசல் ஆவணங்களை விற்பவர் ஒப்படைப்பார்.
3. பதிவு மற்றும் முத்திரைத் தாள் செலவுகள் வாங்குபவரே ஏற்க வேண்டும்.
4. இந்த பரிவர்த்தனை [எண்ணிக்கை] மாதங்களுக்குள் முடிக்கப்பட வேண்டும்.

கையொப்பம்:

விற்பவர்: ____________________
வாங்குபவர்: ____________________`
    }
  },
  {
    id: "nda",
    category: "legal",
    name: { en: "Non-Disclosure Agreement", ta: "இரகசியம் ஒப்பந்தம்" },
    description: { en: "Confidentiality agreement between parties", ta: "தரப்பினருக்கு இடையேயான இரகசியம் பாதுகாப்பு ஒப்பந்தம்" },
    content: {
      en: `NON-DISCLOSURE AGREEMENT (NDA)

This Non-Disclosure Agreement is entered into on [Date] between:

Disclosing Party: [Name]
Receiving Party: [Name]

1. Purpose: The parties wish to discuss [Description of Purpose] (the "Purpose") and in connection with this, certain Confidential Information may be disclosed.

2. Confidential Information: "Confidential Information" means any data or information, oral or written, treated as confidential, that relates to the Disclosing Party's business, including but not limited to business plans, customer lists, and financial data.

3. Obligations: The Receiving Party agrees to:
   a) Maintain the confidentiality of the Information.
   b) Not disclose the Information to any third party without prior written consent.
   c) Use the Information only for the Purpose.

4. Term: This Agreement shall remain in effect for a period of [Number] years from the date of disclosure.

5. Governing Law: This Agreement shall be governed by the laws of India.

Date: [Date]

Disclosing Party Signature: ____________________
Receiving Party Signature: ____________________`,
      ta: `இரகசியம் காக்கும் ஒப்பந்தம் (NDA)

இந்த ஒப்பந்தம் [தேதி] அன்று கீழ்க்கண்டவர்களுக்கிடையே செய்யப்படுகிறது:

தகவல் வழங்குபவர்: [பெயர்]
தகவல் பெறுபவர்: [பெயர்]

1. நோக்கம்: தரப்பினர் [நோக்கம் விவரம்] பற்றி விவாதிக்க விரும்புகிறார்கள். இது தொடர்பாக சில முக்கிய இரகசிய தகவல்கள் பகிரப்படலாம்.

2. இரகசியத் தகவல்: வணிகத் திட்டங்கள், வாடிக்கையாளர் பட்டியல்கள் மற்றும் நிதித் தரவு போன்ற இரகசியமாகக் கருதப்படும் எந்தவொரு தகவலும் இதில் அடங்கும்.

3. கடமைகள்: தகவல் பெறுபவர் ஒப்புக்கொள்வது:
   அ) தகவலின் இரகசியத்தன்மையைப் பேண வேண்டும்.
   ஆ) முன் அனுமதி இல்லாமல் மூன்றாம் நபரிடம் தெரிவிக்கக் கூடாது.
   இ) குறிப்பிட்ட நோக்கத்திற்காக மட்டுமே தகவலைப் பயன்படுத்த வேண்டும்.

4. காலம்: இந்த ஒப்பந்தம் தகவல் வெளியிடப்பட்ட நாளிலிருந்து [எண்ணிக்கை] ஆண்டுகளுக்கு அமலில் இருக்கும்.

5. சட்டம்: இந்த ஒப்பந்தம் இந்திய சட்டங்களுக்கு உட்பட்டது.

தேதி: [தேதி]

கையொப்பம் (தகவல் வழங்குபவர்): ____________________
கையொப்பம் (தகவல் பெறுபவர்): ____________________`
    }
  },
  {
    id: "employment-offer",
    category: "legal",
    name: { en: "Employment Offer Letter", ta: "வேலை வாய்ப்பு கடிதம்" },
    description: { en: "Official job offer letter", ta: "அதிகாரப்பூர்வ வேலை வாய்ப்பு கடிதம்" },
    content: {
      en: `EMPLOYMENT OFFER LETTER

Date: [Date]

To,
[Candidate Name]
[Address]

Dear [Candidate Name],

Subject: Offer of Employment

We are pleased to offer you the position of [Job Title] at [Company Name]. We believe your skills and experience will be an asset to our team.

Key Terms of Employment:
1. Start Date: Your scheduled start date is [Start Date].
2. Compensation: Your annual CTC will be Rs. [Amount].
3. Probation: You will be on a probation period of [Number] months.
4. Location: You will be based at our [City] office.
5. Work Hours: Standard work hours are from [Start Time] to [End Time], Monday to Friday.

Please sign a copy of this letter to indicate your acceptance of this offer.

We look forward to welcoming you to [Company Name].

Sincerely,

[Manager Name]
[Designation]
[Company Name]`,
      ta: `வேலை வாய்ப்பு கடிதம்

தேதி: [தேதி]

பெறுநர்,
[விண்ணப்பதாரர் பெயர்]
[முகவரி]

அன்புள்ள [விண்ணப்பதாரர் பெயர்],

பொருள்: வேலை வாய்ப்பு ஆணை

[நிறுவனத்தின் பெயர்] நிறுவனத்தில் [பதவி பெயர்] பணியிடத்திற்கு உங்களைத் தேர்ந்தெடுப்பதில் மகிழ்ச்சிகொள்கிறோம். உங்கள் திறமைகள் எங்களது நிறுவனத்திற்கு வளம் சேர்க்கும் என நம்புகிறோம்.

முக்கிய விதிமுறைகள்:
1. சேரும் தேதி: நீங்கள் [தேதி] அன்று பணியில் சேர வேண்டும்.
2. ஊதியம்: உங்கள் ஆண்டு ஊதியம் ரூ. [தொகை] ஆகும்.
3. தகுதிகாண் பருவம்: நீங்கள் [எண்ணிக்கை] மாதங்கள் தகுதிகாண் பருவத்தில் இருப்பீர்கள்.
4. இடம்: நீங்கள் எங்கள் [நகரம்] அலுவலகத்தில் பணிபுரிவீர்கள்.
5. பணி நேரம்: திங்கள் முதல் வெள்ளி வரை, காலை [நேரம்] முதல் மாலை [நேரம்] வரை.

இந்த வாய்ப்பை ஏற்றுக்கொள்வதன் அடையாளமாக இக்கடிதத்தின் நகலில் கையொப்பமிட்டு அளிக்கவும்.

உங்களை வரவேற்பதில் மகிழ்ச்சி அடைகிறோம்.

இப்படிக்கு,

[மேலாளர் பெயர்]
[பதவி]
[நிறுவனத்தின் பெயர்]`
    }
  },
  {
    id: "affidavit",
    category: "legal",
    name: { en: "Affidavit", ta: "பிரமாண அறிக்கை" },
    description: { en: "Sworn statement of facts", ta: "உண்மைகளின் உறுதிமொழி அறிக்கை" },
    content: {
      en: `AFFIDAVIT

I, [Name], son/daughter of [Father's Name], aged [Age] years, residing at [Address], do hereby solemnly affirm and declare as follows:

1. That I am a citizen of India.
2. That I am residing at the above-mentioned address for the past [Number] years.
3. [State the specific fact being affirmed, e.g., Date of Birth, Name Change, Lost Document, etc.]
4. That the contents of this affidavit are true and correct to the best of my knowledge and belief. No part of it is false and nothing material has been concealed therein.

DEPONENT

Verification:
Verified at [Place] on this [Day] day of [Month], 20[Year], that the contents of the above affidavit are true and correct.

DEPONENT`,
      ta: `பிரமாண அறிக்கை

நான், [பெயர்], த/பெ [தந்தை பெயர்], வயது [வயது], [முகவரி] இல் வசிக்கும் நான், கீழ்க்கண்டவாறு மனப்பூர்வமாக உறுதிமொழி அளிக்கிறேன்:

1. நான் ஒரு இந்திய குடிமகன்.
2. கடந்த [எண்ணிக்கை] ஆண்டுகளாக மேற்கண்ட முகவரியில்தான் வசிக்கிறேன்.
3. [உறுதிமொழி அளிக்கும் விவரம், எ.கா., பிறந்த தேதி, பெயர் மாற்றம், ஆவண இழப்பு]
4. இந்த அறிக்கையில் கூறப்பட்டுள்ள அனைத்தும் எனது அறிவுக்கு எட்டியவரை உண்மையானவை மற்றும் சரியானவை. இதில் எதுவும் பொய்யல்ல மற்றும் எந்த முக்கிய தகவலும் மறைக்கப்படவில்லை.

உறுதிமொழி அளிப்பவர்

சரிபார்ப்பு:
மேற்கண்ட அறிக்கையின் உள்ளடக்கங்கள் உண்மையானவை என்று [இடம்] நகரில் [தேதி] அன்று சரிபார்க்கப்பட்டது.

உறுதிமொழி அளிப்பவர்`
    }
  },
  {
    id: "power-of-attorney",
    category: "legal",
    name: { en: "Power of Attorney", ta: "அதிகார பத்திரம்" },
    description: { en: "Legal authorization to act on behalf of another", ta: "மற்றவர் சார்பாக செயல்பட சட்ட அங்கீகாரம்" },
    content: {
      en: `POWER OF ATTORNEY

KNOW ALL MEN BY THESE PRESENTS that I, [Principal Name], residing at [Address] (hereinafter called the "Principal"), do hereby nominate, constitute, and appoint [Attorney Name], residing at [Address] (hereinafter called the "Attorney"), to be my true and lawful attorney.

To do the following acts, deeds, and things on my behalf:
1. To manage and administer my property located at [Property Address].
2. To sign and execute documents, agreements, and deeds related to the said property.
3. To represent me before government authorities, courts, and banks.
4. To collect rents, dues, and other payments on my behalf.

And I hereby ratify and confirm all that my said Attorney shall lawfully do or cause to be done by virtue of these presents.

IN WITNESS WHEREOF, I have hereunto set my hand this [Date].

Principal: ____________________
Attorney: ____________________
Witness 1: ____________________
Witness 2: ____________________`,
      ta: `பொது அதிகார பத்திரம் (Power of Attorney)

இதன் மூலம் அறியப்படுத்துவது என்னவென்றால், [முகவரி] இல் வசிக்கும் [முதன்மை நபர் பெயர்] (இனி "Principal") ஆகிய நான், [முகவரி] இல் வசிக்கும் [முகவர் பெயர்] (இனி "Attorney") என்பவரை எனது சட்டப்பூர்வ முகவராக நியமிக்கிறேன்.

எனது சார்பாக பின்வரும் செயல்களைச் செய்ய அதிகாரம் அளிக்கிறேன்:
1. [சொத்து முகவரி] இல் உள்ள எனது சொத்தை நிர்வகிக்க.
2. மேற்கூறிய சொத்து தொடர்பான ஆவணங்கள் மற்றும் ஒப்பந்தங்களில் கையொப்பமிட.
3. அரசு அலுவலகங்கள், நீதிமன்றங்கள் மற்றும் வங்கிகளில் என்னை பிரதிநிதித்துவப்படுத்த.
4. வாடகை மற்றும் பிற நிலுவைத் தொகைகளை எனது சார்பாக வசூலிக்க.

எனது முகவர் செய்யும் அனைத்து சட்டப்பூர்வ நடவடிக்கைகளையும் நான் அங்கீகரிக்கிறேன்.

தேதி: [தேதி]

கையொப்பம் (Principal): ____________________
கையொப்பம் (Attorney): ____________________
சாட்சி 1: ____________________
சாட்சி 2: ____________________`
    }
  },
  {
    id: "legal-notice",
    category: "legal",
    name: { en: "Legal Notice", ta: "சட்ட அறிவிப்பு" },
    description: { en: "Formal legal notice to another party", ta: "மற்றொரு தரப்பினருக்கு முறையான சட்ட அறிவிப்பு" },
    content: {
      en: `LEGAL NOTICE

Date: [Date]

To,
[Recipient Name]
[Address]

Ref: [Subject of the Notice]

Sir/Madam,

Under the instruction of my client [Client Name], residing at [From Address], I hereby serve you with the following legal notice:

1. That [State the background facts of the dispute].
2. That you have [State the breach or illegal act committed by the recipient].
3. That despites repeated requests, you have failed to [Action required].

I hereby call upon you to [Demand - e.g., pay the amount, vacate the property] within [Number] days from the receipt of this notice, failing which my client shall be constrained to initiate appropriate legal proceedings against you at your own risk and cost.

Copy retained in my office for record.

Sincerely,

[Advocate Name]
Advocate
[Address]`,
      ta: `சட்ட அறிவிப்பு (Legal Notice)

தேதி: [தேதி]

பெறுநர்,
[எதிர் தரப்பினர் பெயர்],
[முகவரி]

பொருள்: [அறிவிப்பின் பொருள்]

ஐயா/அம்மையீர்,

எனது கட்சிக்காரர் [கட்சிக்காரர் பெயர்], [முகவரி] வசிப்பவர் அவர்களின் அறிவுறுத்தலின் பேரில், உங்களுக்கு இந்த சட்ட அறிவிப்பை அனுப்புகிறேன்:

1. [பிரச்சனையின் பின்னணி விவரங்கள்].
2. நீங்கள் [செய்த தவறு அல்லது ஒப்பந்த மீறல்] செய்துள்ளீர்கள்.
3. பலமுறை கேட்டும், நீங்கள் [செய்ய வேண்டிய செயல்] செய்ய தவறிவிட்டீர்கள்.

எனவே, இந்த அறிவிப்பு கிடைத்த [எண்ணிக்கை] நாட்களுக்குள் [கோரிக்கை - எ.கா., பணத்தை செலுத்தவும், இடத்தை காலி செய்யவும்] என்று கேட்டுக்கொள்கிறேன். தவறினால், உங்கள் மீது சட்ட நடவடிக்கை எடுக்க நேரிடும் என்பதைத் தெரிவித்துக் கொள்கிறேன்.

இப்படிக்கு,

[வழக்கறிஞர் பெயர்]
வழக்கறிஞர்
[முகவரி]`
    }
  },
  {
    id: "indemnity-bond",
    category: "legal",
    name: { en: "Indemnity Bond", ta: "இழப்பீட்டு பத்திரம்" },
    description: { en: "Agreement to compensate for loss or damage", ta: "இழப்பு அல்லது சேதத்திற்கு ஈடு செய்யும் ஒப்பந்தம்" },
    content: {
      en: `INDEMNITY BOND

This Indemnity Bond is executed on this [Date] by [Name], residing at [Address] (hereinafter called the "Indemnifier") in favor of [Company/Bank/Person Name] (hereinafter called the "Indemnified").

WHEREAS the Indemnified has agreed to [Action being taken, e.g., issue duplicate certificate] based on the request of the Indemnifier.

NOW THIS BOND WITNESSES that the Indemnifier hereby agrees to indemnify and keep harmless the Indemnified from all losses, damages, costs, and expenses that may be incurred by reason of [Action being taken].

The Indemnifier undertakes to pay such amount upon demand by the Indemnified.

IN WITNESS WHEREOF the Indemnifier has signed this bond on the date first mentioned above.

Indemnifier Signature: ____________________

Witness 1: ____________________
Witness 2: ____________________`,
      ta: `இழப்பீட்டு பத்திரம் (Indemnity Bond)

இந்த இழப்பீட்டு பத்திரம் [தேதி] அன்று [பெயர்], [முகவரி] (இனி "Indemnifier") என்பவரால், [நிறுவனம்/வங்கி/நபர் பெயர்] (இனி "Indemnified") என்பவருக்கு ஆதரவாக எழுதப்படுகிறது.

விவரம்: Indemnifier கோரிக்கையின் அடிப்படையில் [செய்யப்படும் செயல், எ.கா., நகல் சான்றிதழ் வழங்குதல்] செய்ய Indemnified சம்மதித்துள்ளார்.

இந்த பத்திரம் உறுதிமொழி அளிப்பது என்னவென்றால்:
[செய்யப்படும் செயல்] காரணமாக Indemnified-க்கு ஏற்படக்கூடிய அனைத்து இழப்புகள், சேதங்கள் மற்றும் செலவுகளை ஈடுசெய்ய Indemnifier ஒப்புக்கொள்கிறார்.

Indemnifier தேவைப்பட்டால் இழப்பீட்டுத் தொகையை செலுத்தவும் உறுதி அளிக்கிறார்.

தேதி: [தேதி]

கையொப்பம் (Indemnifier): ____________________

சாட்சி 1: ____________________
சாட்சி 2: ____________________`
    }
  },

  // Police Documents
  {
    id: "complaint-letter",
    category: "police",
    name: { en: "Complaint Letter", ta: "புகார் கடிதம்" },
    description: { en: "Formal complaint to police station", ta: "போலீஸ் நிலையத்திற்கு முறையான புகார்" },
    content: {
      en: `POLICE COMPLAINT LETTER

Date: [Date]

To,
The Station House Officer (SHO),
[Police Station Name/Area],
[City, District].

From,
[Your Name],
[Your Address],
[Phone Number].

Subject: Complaint regarding [Subject of Complaint - e.g., Theft, Harassment, Lost Item]

Respected Sir/Madam,

I am writing to report an incident that occurred on [Date of Incident] at approximately [Time].

Incident Details:
[Describe the incident clearly. Mention what happened, where it happened, and who was involved if known. Be specific with facts.]

I request you to kindly register my complaint and take necessary legal action against the culprits / help me find my lost item.

Thank you.

Yours faithfully,

[Signature]
[Your Name]`,
      ta: `காவல்துறை புகார் கடிதம்

தேதி: [தேதி]

பெறுநர்,
காவல் ஆய்வாளர் அவர்கள்,
[காவல் நிலையம்],
[ஊர்/மாவட்டம்].

அனுப்புநர்,
[உங்கள் பெயர்],
[உங்கள் முகவரி],
[தொலைபேசி எண்].

பொருள்: [புகார் விவரம் - எ.கா., திருட்டு, மிரட்டல், காணாமல் போன பொருள்] குறித்து புகார்.

மதிப்பிற்குரிய ஐயா/அம்மா,

நான் [தேதி] அன்று சுமார் [நேரம்] மணியளவில் நடந்த ஒரு சம்பவத்தைப் பற்றி புகார் அளிக்க விரும்புகிறேன்.

சம்பவ விவரம்:
[நடந்த சம்பவத்தை தெளிவாக விவரிக்கவும். என்ன நடந்தது, எங்கு நடந்தது, யார் சம்பந்தப்பட்டார்கள் என்று குறிப்பிடவும்.]

எனது புகாரைப் பதிவு செய்து உரிய நடவடிக்கை எடுக்குமாறு தாழ்மையுடன் கேட்டுக்கொள்கிறேன்.

நன்றி.

இப்படிக்கு,

[கையொப்பம்]
[உங்கள் பெயர்]`
    }
  },
  {
    id: "fir-draft",
    category: "police",
    name: { en: "FIR Draft", ta: "முதல் தகவல் அறிக்கை வரைவு" },
    description: { en: "First Information Report draft", ta: "முதல் தகவல் அறிக்கை வரைவு" },
    content: {
      en: `DRAFT FOR FIR (FIRST INFORMATION REPORT)

To,
The Officer-in-Charge,
[Police Station Name],
[City].

Subject: Request to register FIR regarding [Incident Type]

1. Complainant Details:
   Name: [Your Name]
   Age: [Age]
   Father's/Husband's Name: [Name]
   Address: [Address]
   Contact No: [Phone Number]

2. Incident Details:
   Date: [Date]
   Time: [Time]
   Location: [Place of Incident]

3. Accused Details (if known):
   Name: [Name/Unknown]
   Description: [Description if available]

4. Nature of Offence:
   [Describe the offence clearly - e.g., assault, robbery, cheating]

5. Brief Facts of the Case:
   [Provide a chronological account of what happened. Keep it factual.]

I request you to kindly register an FIR under the relevant sections of the law and investigate the matter.

Signature of Complainant: ____________________
Date: [Date]`,
      ta: `முதல் தகவல் அறிக்கை (FIR) வரைவு

பெறுநர்,
காவல் ஆய்வாளர் அவர்கள்,
[காவல் நிலையம்],
[ஊர்].

பொருள்: [சம்பவம்] தொடர்பாக FIR பதிவு செய்ய கோரிக்கை.

1. புகார்தாரர் விவரம்:
   பெயர்: [உங்கள் பெயர்]
   வயது: [வயது]
   தந்தை/கணவர் பெயர்: [பெயர்]
   முகவரி: [முகவரி]
   தொடர்பு எண்: [எண்]

2. சம்பவம் நடந்த விவரம்:
   தேதி: [தேதி]
   நேரம்: [நேரம்]
   இடம்: [இடம்]

3. குற்றம் சாட்டப்பட்டவர் விவரம் (தெரிந்தால்):
   பெயர்: [பெயர்/தெரியவில்லை]
   அடையாளம்: [விவரம்]

4. குற்றத்தின் தன்மை:
   [குற்றத்தை விவரிக்கவும் - எ.கா., தாக்குதல், கொள்ளை, ஏமாற்றுதல்]

5. நடந்த சம்பவம்:
   [நடந்தவற்றை வரிசையாக விவரிக்கவும்.]

எனவே, இது தொடர்பாக வழக்கு பதிவு செய்து விசாரிக்குமாறு கேட்டுக்கொள்கிறேன்.

புகார்தாரர் கையொப்பம்: ____________________
தேதி: [தேதி]`
    }
  },
  {
    id: "petition-inspector",
    category: "police",
    name: { en: "Petition to Police Inspector", ta: "காவல்துறை ஆய்வாளருக்கு மனு" },
    description: { en: "Formal petition to police inspector", ta: "காவல்துறை ஆய்வாளருக்கு முறையான மனு" },
    content: {
      en: `PETITION TO POLICE INSPECTOR

Date: [Date]

To,
The Inspector of Police,
[Station Name],
[City].

From,
[Your Name],
[Address],
[Phone Number].

Respected Sir,

Subject: Petition regarding [Subject matter]

I beg to submit the following few lines for your kind consideration and necessary action:

1. [Explain the situation or grievance].
2. [Provide any history of the issue].
3. [Mention specific threats or problems faced].

I humbly request you to call the counterparty for an enquiry and resolve this issue amicably / take legal action as per law.

Thanking you,

Yours sincerely,

[Signature]
[Your Name]`,
      ta: `காவல்துறை ஆய்வாளருக்கு மனு

தேதி: [தேதி]

பெறுநர்,
காவல் ஆய்வாளர் அவர்கள்,
[காவல் நிலையம்],
[ஊர்].

அனுப்புநர்,
[உங்கள் பெயர்],
[முகவரி],
[தொலைபேசி எண்].

மதிப்பிற்குரிய ஐயா,

பொருள்: [மனுவின் பொருள்]

நான் தங்களின் கனிவான கவனத்திற்கு பின்வருவனவற்றைச் சமர்ப்பிக்கிறேன்:

1. [பிரச்சனையை விளக்கவும்].
2. [முன் விரோதம் அல்லது பின்னணி இருந்தால் குறிப்பிடவும்].
3. [எதிர்நோக்கும் அச்சுறுத்தல் அல்லது சிக்கலை விவரிக்கவும்].

எனவே, எதிர் தரப்பினரை அழைத்து விசாரித்து, இப்பிரச்சனைக்கு தீர்வு காணுமாறு / சட்டப்படி நடவடிக்கை எடுக்குமாறு தாழ்மையுடன் கேட்டுக்கொள்கிறேன்.

நன்றி.

இப்படிக்கு,

[கையொப்பம்]
[உங்கள் பெயர்]`
    }
  },
  {
    id: "csr-request",
    category: "police",
    name: { en: "CSR Request", ta: "CSR கோரிக்கை" },
    description: { en: "Crime Status Report request", ta: "குற்ற நிலை அறிக்கை கோரிக்கை" },
    content: {
      en: `REQUEST FOR CSR (COMMUNITY SERVICE REGISTER) RECEIPT

Date: [Date]

To,
The Station House Officer,
[Police Station Name],
[City].

Sub: Request for CSR Receipt for my complaint dated [Date]

Respected Sir,

I had submitted a complaint on [Date] regarding [Subject of complaint].
I understand that an enquiry is pending/ongoing. I request you to kindly issue a CSR (Community Service Register) receipt for my complaint as an acknowledgment.

This will be helpful for my record and further follow-up.

Thanking you,

Yours faithfully,

[Your Name]
[Address]
[Phone Number]`,
      ta: `CSR ரசீது கோரும் கடிதம்

தேதி: [தேதி]

பெறுநர்,
காவல் ஆய்வாளர் அவர்கள்,
[காவல் நிலையம்],
[ஊர்].

பொருள்: எனது புகார் (தேதி: [தேதி]) தொடர்பாக CSR ரசீது வழங்க கோரிக்கை.

ஐயா,

நான் [தேதி] அன்று [புகார் பொருள்] தொடர்பாக ஒரு புகார் அளித்திருந்தேன்.
விசாரணை நிலுவையில் உள்ளது என்பதை அறிவேன். எனது புகாருக்கு ஒப்புகையாக CSR (Community Service Register) ரசீது வழங்குமாறு கேட்டுக்கொள்கிறேன்.

இது எனது ஆவணத்திற்கும் தொடர் நடவடிக்கைக்கும் உதவியாக இருக்கும்.

நன்றி.

இப்படிக்கு,

[உங்கள் பெயர்]
[முகவரி]
[தொலைபேசி எண்]`
    }
  },
  {
    id: "missing-person",
    category: "police",
    name: { en: "Missing Person Complaint", ta: "காணாமல் போன நபர் புகார்" },
    description: { en: "Report for missing person", ta: "காணாமல் போன நபருக்கான புகார்" },
    content: {
      en: `MISSING PERSON COMPLAINT

To,
The Inspector of Police,
[Station Name],
[City].

Sub: Report about missing person - Reg.

Sir,

I am writing to report that my [Relation], named [Name of Missing Person], aged [Age], has been missing since [Date and Time].

Details of the missing person:
- Name: [Name]
- Age: [Age]
- Height: [Height]
- Complexion: [Complexion]
- Clothes worn last: [Description of clothes]
- Any identification marks: [Marks]
- Last seen at: [Location]

We have searched everywhere including friends and relatives' houses but could not find him/her. A photo is attached herewith.

Kindly register a case and help us trace [Name].

Contact Number: [Your Number]

Yours faithfully,

[Your Name]`,
      ta: `காணாமல் போன நபர் குறித்து புகார்

பெறுநர்,
காவல் ஆய்வாளர் அவர்கள்,
[காவல் நிலையம்],
[ஊர்].

பொருள்: காணாமல் போன நபர் குறித்து புகார்.

ஐயா,

எனது [உறவுமுறை], பெயர் [காணாமல் போனவர் பெயர்], வயது [வயது], என்பவர் [தேதி மற்றும் நேரம்] முதல் காணவில்லை என்பதைத் தெரிவித்துக் கொள்கிறேன்.

காணாமல் போனவர் விவரம்:
- பெயர்: [பெயர்]
- வயது: [வயது]
- உயரம்: [உயரம்]
- நிறம்: [நிறம்]
- கடைசியாக அணிந்திருந்த உடை: [உடை விவரம்]
- அடையாளங்கள்: [தழும்பு/மச்சம்]
- கடைசியாக பார்த்த இடம்: [இடம்]

நாங்கள் உறவினர்கள் மற்றும் நண்பர்கள் வீடுகள் உட்பட பல இடங்களில் தேடியும் கிடைக்கவில்லை. இவருடைய புகைப்படத்தை இத்துடன் இணைத்துள்ளேன்.

வழக்கு பதிவு செய்து [பெயர்] அவர்களைக் கண்டுபிடித்துத் தருமாறு கேட்டுக்கொள்கிறேன்.

தொடர்பு எண்: [உங்கள் எண்]

இப்படிக்கு,

[உங்கள் பெயர்]`
    }
  },
  {
    id: "theft-complaint",
    category: "police",
    name: { en: "Theft / Fraud Complaint", ta: "திருட்டு / மோசடி புகார்" },
    description: { en: "Complaint for theft or fraud", ta: "திருட்டு அல்லது மோசடிக்கான புகார்" },
    content: {
      en: `THEFT / FRAUD COMPLAINT

To,
The Station House Officer,
[Station Name],
[City].

Sub: Reporting Theft of [Item Name] / Financial Fraud

Sir,

1. Theft (if applicable):
   I regret to inform you that my [Item Name - e.g., Bike, Laptop] was stolen from [Location] on [Date] between [Time Range].
   Vehicle/Item Details:
   - Make/Model: [Details]
   - Registration/Serial No: [Number]
   - Value: Rs. [Value]

OR

2. Fraud (if applicable):
   I wish to report a financial fraud committed by [Person/Company Name].
   I was tricked into paying Rs. [Amount] under the pretext of [Reason].
   Transaction Details: [Date, Mode of Payment, Transaction ID].

I request you to investigate this matter and help me recover my loss.

Yours faithfully,

[Your Name]`,
      ta: `திருட்டு / மோசடி புகார்

பெறுநர்,
காவல் ஆய்வாளர் அவர்கள்,
[காவல் நிலையம்],
[ஊர்].

பொருள்: [பொருள் பெயர்] திருட்டு / பண மோசடி குறித்து புகார்.

ஐயா,

1. திருட்டு (பொருந்தினால்):
   எனது [பொருள் பெயர் - எ.கா., பைக், லேப்டாப்] [தேதி] அன்று [நேரம்] அளவில் [இடம்] இடத்திலிருந்து திருடப்பட்டுள்ளது.
   பொருள் விவரம்:
   - மாடல்: [விவரம்]
   - பதிவு/சீரியல் எண்: [எண்]
   - மதிப்பு: ரூ. [மதிப்பு]

அல்லது

2. மோசடி (பொருந்தினால்):
   [நபர்/நிறுவனம் பெயர்] என்பவர் என்னை ஏமாற்றி பண மோசடி செய்துள்ளார்.
   [காரணம்] எனக் கூறி என்னிடம் ரூ. [தொகை] பெற்றார்.
   பரிவர்த்தனை விவரம்: [தேதி, அனுப்பிய முறை, எண்].

இதை விசாரித்து எனது இழப்பை மீட்டுத் தருமாறு கேட்டுக்கொள்கிறேன்.

இப்படிக்கு,

[உங்கள் பெயர்]`
    }
  },
  {
    id: "accident-report",
    category: "police",
    name: { en: "Accident Report Draft", ta: "விபத்து அறிக்கை வரைவு" },
    description: { en: "Report for road accident", ta: "சாலை விபத்துக்கான அறிக்கை" },
    content: {
      en: `ACCIDENT REPORT / COMPLAINT

To,
The Police Inspector,
[Station Name],
[City].

Sub: Reporting Road Accident on [Date]

Sir,

I am writing to report a road accident that took place on [Date] at about [Time] at [Location].

My vehicle [Your Vehicle No] was hit by [Offending Vehicle No] driven by [Driver Name (if known)] in a rash and negligent manner.
As a result of this accident, [Details of Damage/Injury - e.g., my car bumper was damaged / I sustained injuries on my leg].

I request you to register a case against the driver of the offending vehicle and investigate.

Vehicle Details:
My Vehicle: [Model, Number]
Offending Vehicle: [Model, Number]

Yours faithfully,

[Your Name]
[Phone Number]`,
      ta: `விபத்து அறிக்கை / புகார்

பெறுநர்,
காவல் ஆய்வாளர் அவர்கள்,
[காவல் நிலையம்],
[ஊர்].

பொருள்: [தேதி] நடந்த சாலை விபத்து குறித்து.

ஐயா,

[தேதி] அன்று சுமார் [நேரம்] மணியளவில் [இடம்] பகுதியில் நடந்த விபத்து குறித்து புகார் அளிக்கிறேன்.

எனது வாகனம் [உங்கள் வண்டி எண்] மீது, [எதிர் வண்டி எண்] கொண்ட வாகனம் மோதியது. ஓட்டுநர் மிக வேகமாக மற்றும் அஜாக்கிரதையாக ஓட்டி வந்து மோதினார்.
இதனால், [சேதம்/காயம் விவரம் - எ.கா., கார் சேதமடைந்தது / எனக்கு காலில் காயம் ஏற்பட்டது].

விபத்துக்கு காரணமான வாகன ஓட்டுநர் மீது வழக்கு பதிவு செய்யுமாறு கேட்டுக்கொள்கிறேன்.

வாகன விவரம்:
எனது வாகனம்: [மாடல், எண்]
எதிர் வாகனம்: [மாடல், எண்]

இப்படிக்கு,

[உங்கள் பெயர்]
[தொலைபேசி எண்]`
    }
  },
  {
    id: "character-certificate",
    category: "police",
    name: { en: "Character Certificate Request", ta: "நல்ல நடத்தை சான்றிதழ் கோரிக்கை" },
    description: { en: "Request for character certificate", ta: "நல்ல நடத்தை சான்றிதழ் கோரிக்கை" },
    content: {
      en: `REQUEST FOR POLICE CLEARANCE / CHARACTER CERTIFICATE

To,
The Commissioner/Superintendent of Police,
[City/District].

Sub: Application for Police Clearance Certificate (PCC)

Respected Sir,

I, [Name], son/daughter of [Father's Name], residing at [Address] for the past [Number] years.

I require a Police Clearance / Character Certificate for the purpose of [Purpose - e.g., Job Application, Visa, Passport].

I declare that I have not been involved in any criminal activities and there are no cases pending against me.
I have attached my ID proof and address proof herewith.

Kindly issue the certificate at the earliest.

Thanking you,

Yours faithfully,

[Your Name]`,
      ta: `நல்ல நடத்தை சான்றிதழ் (PCC) கோரிக்கை

பெறுநர்,
காவல் ஆணையர்/கண்காணிப்பாளர் அவர்கள்,
[ஊர்/மாவட்டம்].

பொருள்: காவல் துறை சரிபார்ப்பு சான்றிதழ் (Character Certificate) கோரி விண்ணப்பம்.

ஐயா,

நான், [பெயர்], த/பெ [தந்தை பெயர்], கடந்த [எண்ணிக்கை] ஆண்டுகளாக [முகவரி] இல் வசித்து வருகிறேன்.

எனக்கு [காரணம் - எ.கா., வேலைவாய்ப்பு, விசா] காரணத்திற்காக நல்ல நடத்தை சான்றிதழ் தேவைப்படுகிறது.

நான் எந்த குற்றச் செயல்களிலும் ஈடுபடவில்லை என்றும், என் மீது எந்த வழக்கும் நிலுவையில் இல்லை என்றும் உறுதி கூறுகிறேன்.
எனது அடையாள அட்டை மற்றும் முகவரி சான்றை இணைத்துள்ளேன்.

எனக்கு சான்றிதழ் வழங்குமாறு கேட்டுக்கொள்கிறேன்.

நன்றி.

இப்படிக்கு,

[உங்கள் பெயர்]`
    }
  },

  // Court Documents
  {
    id: "petition",
    category: "court",
    name: { en: "Petition", ta: "மனு" },
    description: { en: "Formal petition to court", ta: "நீதிமன்றத்திற்கு முறையான மனு" },
    content: {
      en: `IN THE COURT OF [Court Name] AT [Place]

Petition No. ______ of 20[Year]

IN THE MATTER OF:

[Petitioner Name]
S/o [Father's Name], residing at [Address]
... Petitioner

VERSUS

[Respondent Name]
S/o [Father's Name], residing at [Address]
... Respondent

PETITION UNDER SECTION [Section Number] OF [Act Name]

The Petitioner most respectfully showeth:

1. That the Petitioner is [Brief introduction of petitioner].
2. That [Statement of facts giving rise to the petition].
3. That [Grounds for the petition].
4. That the cause of action arose on [Date] when [Event].
5. That this Hon'ble Court has jurisdiction to try this matter.

PRAYER:
It is therefore prayed that this Hon'ble Court may be pleased to:
a) [Relief claimed 1]
b) [Relief claimed 2]
c) Pass such other orders as deemed fit.

Date: [Date]
Place: [Place]

Petitioner
(Through Counsel)`,
      ta: `[இடம்] உள்ள [நீதிமன்றம் பெயர்] நீதிமன்றத்தில்

மனு எண்: ______ / 20[ஆண்டு]

விஷயமாக:

[மனுதாரர் பெயர்]
த/பெ [தந்தை பெயர்], இருப்பிடம் [முகவரி]
... மனுதாரர்

எதிர்

[எதிர் மனுதாரர் பெயர்]
த/பெ [தந்தை பெயர்], இருப்பிடம் [முகவரி]
... எதிர் மனுதாரர்

[சட்டம்] பிரிவு [பிரிவு எண்]-ன் கீழ் தாக்கல் செய்யப்படும் மனு

மனுதாரர் பணிவுடன் சமர்ப்பிப்பது:

1. மனுதாரர் [அறிமுகம்].
2. [வழக்கிற்கான உண்மைகள்].
3. [மனுவிற்கான காரணங்கள்].
4. [தேதி] அன்று [நிகழ்வு] நடந்ததால் இந்த வழக்குக்கான காரணம் எழுந்தது.
5. இந்த நீதிமன்றத்திற்கு இதை விசாரிக்க அதிகாரம் உள்ளது.

கோரிக்கை:
எனவே, இந்த நீதிமன்றம் பின்வருவனவற்றை வழங்கும்படி கேட்டுக்கொள்ளப்படுகிறது:
அ) [நிவாரணம் 1]
ஆ) [நிவாரணம் 2]
இ) நீதிமன்றம் தகுந்ததெனக் கருதும் பிற உத்தரவுகளைப் பிறப்பிக்கவும்.

தேதி: [தேதி]
இடம்: [இடம்]

மனுதாரர்
(வழக்கறிஞர் மூலம்)`
    }
  },
  {
    id: "bail-application",
    category: "court",
    name: { en: "Bail Application", ta: "ஜாமீன் விண்ணப்பம்" },
    description: { en: "Application for bail", ta: "ஜாமீனுக்கான விண்ணப்பம்" },
    content: {
      en: `IN THE COURT OF [Court Name] AT [Place]

Crime No: [Crime Number] / [Year]
Police Station: [Station Name]
Under Section: [Sections of Law]

IN THE MATTER OF:
[Accused Name]
... Petitioner / Accused

APPPLICATION FOR BAIL UNDER SECTION 437/439 Cr.P.C.

Most Respectfully Showeth:

1. That the Petitioner has been arrested by the police on [Date] on false allegations.
2. That the Petitioner is innocent and has been falsely implicated.
3. That the Petitioner is a permanent resident of [Address] and there is no chance of absconding.
4. That the investigation is almost complete and custody is no longer required.
5. That the Petitioner undertakes to abide by any condition imposed by this Court.

PRAYER:
It is prayed that the Petitioner be released on bail pending disposal of the case.

Date: [Date]

Counsel for Petitioner`,
      ta: `[இடம்] உள்ள [நீதிமன்றம் பெயர்] நீதிமன்றத்தில்

குற்ற எண்: [எண்] / [ஆண்டு]
காவல் நிலையம்: [நிலையம்]
சட்டப் பிரிவு: [பிரிவுகள்]

விஷயமாக:
[குற்றம் சாட்டப்பட்டவர் பெயர்]
... மனுதாரர் / எதிரி

சட்டப் பிரிவு 437/439 Cr.P.C இன் கீழ் ஜாமீன் மனு

பணிவுடன் சமர்ப்பிப்பது:

1. மனுதாரர் [தேதி] அன்று பொய்யான குற்றச்சாட்டின் பேரில் கைது செய்யப்பட்டார்.
2. மனுதாரர் நிரபராதி மற்றும் இந்த வழக்கில் பொய்யாக சேர்க்கப்பட்டுள்ளார்.
3. மனுதாரர் [முகவரி]-ல் நிரந்தரமாக வசிப்பவர், தலைமறைவாக வாய்ப்பில்லை.
4. விசாரணை கிட்டத்தட்ட முடிந்துவிட்டது, மேலும் காவல் தேவை இல்லை.
5. நீதிமன்றம் விதிக்கும் எந்த நிபந்தனையையும் ஏற்கத் தயார்.

கோரிக்கை:
எனவே, மனுதாரரை ஜாமீனில் விடுவிக்குமாறு கேட்டுக்கொள்ளப்படுகிறது.

தேதி: [தேதி]

மனுதாரர் தரப்பு வழக்கறிஞர்`
    }
  },
  {
    id: "written-statement",
    category: "court",
    name: { en: "Written Statement", ta: "எழுத்துப்பூர்வ அறிக்கை" },
    description: { en: "Defendant written statement", ta: "பிரதிவாதி எழுத்துப்பூர்வ அறிக்கை" },
    content: {
      en: `IN THE COURT OF [Court Name] AT [Place]

Suit No. ______ of 20[Year]

[Plaintiff Name] ... Plaintiff
Vs
[Defendant Name] ... Defendant

WRITTEN STATEMENT FILED ON BEHALF OF THE DEFENDANT

The Defendant above named submits as follows:

1. That the contents of the Plaint are denied except those that are specifically admitted herein.
2. Para 1 of the Plaint: The allegations are denied. The true facts are [Explain].
3. Para 2 of the Plaint: It is admitted that [Admitted fact]. However, [Clarification].
4. That the suit is barred by limitation.
5. That the Plaintiff has no cause of action.

It is therefore prayed that the suit be dismissed with costs.

Date: [Date]

Defendant
(Through Counsel)`,
      ta: `[இடம்] உள்ள [நீதிமன்றம் பெயர்] நீதிமன்றத்தில்

வழக்கு எண்: ______ / 20[ஆண்டு]

[வாதி பெயர்] ... வாதி
எதிர்
[பிரதிவாதி பெயர்] ... பிரதிவாதி

பிரதிவாதி தாக்கல் செய்யும் எழுத்துப்பூர்வ அறிக்கை (Written Statement)

பிரதிவாதி சமர்ப்பிப்பது:

1. வாதி தாக்கல் செய்த மனுவில் உள்ள குற்றச்சாட்டுகள் மறுக்கப்படுகின்றன (ஏற்றுக்கொள்ளப்பட்டவை தவிர).
2. பாரா 1: குற்றச்சாட்டுகள் தவறானவை. உண்மையான விவரம் என்னவென்றால் [விளக்கம்].
3. பாரா 2: [விவரம்] என்பது ஒப்புக்கொள்ளப்படுகிறது. ஆனால், [விளக்கம்].
4. இந்த வழக்கு காலாவதியானது (Barred by limitation).
5. வாதிக்கு வழக்கு தொடர அடிப்படை காரணம் இல்லை.

எனவே, இந்த வழக்கை தள்ளுபடி செய்யுமாறு கேட்டுக்கொள்ளப்படுகிறது.

தேதி: [தேதி]

பிரதிவாதி
(வழக்கறிஞர் மூலம்)`
    }
  },
  {
    id: "plaint",
    category: "court",
    name: { en: "Plaint / Complaint", ta: "வழக்கு மனு / புகார்" },
    description: { en: "Plaint for civil suit", ta: "சிவில் வழக்குக்கான மனு" },
    content: {
      en: `IN THE COURT OF [Court Name] AT [Place]

Suit No. ______ of 20[Year]

[Plaintiff Name]
[Address]
... Plaintiff

Vs

[Defendant Name]
[Address]
... Defendant

PLAINT FILED UNDER ORDER VII RULE 1 C.P.C.

The Plaintiff begs to state as follows:

1. The Plaintiff is a resident of [Place]. The Defendant is [Relation/Context].
2. That on [Date], agreement was entered into between Plaintiff and Defendant.
3. That the Defendant failed to honor the agreement by [Breach details].
4. That the Plaintiff issued a legal notice on [Date], but no reply was received.
5. That the cause of action arose on [Date].
6. Value of the suit for purpose of jurisdiction and court fee is Rs. [Amount].

Relief Claimed:
a) Directing the Defendant to pay Rs. [Amount].
b) Costs of the suit.

Date: [Date]

Plaintiff
Verification:
Verified that the contents are true to my knowledge.
Plaintiff`,
      ta: `[இடம்] உள்ள [நீதிமன்றம் பெயர்] நீதிமன்றத்தில்

வழக்கு எண்: ______ / 20[ஆண்டு]

[வாதி பெயர்]
[முகவரி]
... வாதி

எதிர்

[பிரதிவாதி பெயர்]
[முகவரி]
... பிரதிவாதி

சிவில் நடைமுறைச் சட்டம் (CPC) கீழ் தாக்கல் செய்யப்படும் வழக்கு மனு (Plaint)

வாதி சமர்ப்பிப்பது:

1. வாதி [இடம்] வசிப்பவர். பிரதிவாதி [சூழல்].
2. [தேதி] அன்று வாதிக்கும் பிரதிவாதிக்கும் ஒரு ஒப்பந்தம் ஏற்பட்டது.
3. பிரதிவாதி ஒப்பந்தத்தை மீறி [விவரம்] செய்தார்.
4. வாதி [தேதி] அன்று நோட்டீஸ் அனுப்பியும் பதில் இல்லை.
5. வழக்குக்கான காரணம் [தேதி] அன்று உருவானது.
6. வழக்கின் மதிப்பு ரூ. [தொகை].

கோரிக்கை:
அ) பிரதிவாதி ரூ. [தொகை] செலுத்த உத்தரவிட வேண்டும்.
ஆ) வழக்குச் செலவை வழங்க வேண்டும்.

தேதி: [தேதி]

வாதி
சரிபார்ப்பு:
மேற்கண்டவை அனைத்தும் உண்மை என உறுதி அளிக்கிறேன்.
வாதி`
    }
  },
  {
    id: "vakalatnama",
    category: "court",
    name: { en: "Vakalatnama", ta: "வக்காலத்நாமா" },
    description: { en: "Authorization letter for lawyer", ta: "வழக்கறிஞருக்கான அங்கீகார கடிதம்" },
    content: {
      en: `IN THE COURT OF [Court Name] AT [Place]

Case No. ______ of 20[Year]

[Client Name] ... Petitioner / Plaintiff
Vs
[Opposite Party Name] ... Respondent / Defendant

VAKALATNAMA

I, [Client Name], the undersigned, do hereby appoint and retain [Advocate Name], Advocate, to appear, plead and act for me in the above-mentioned case.

I authorize him/her to:
1. File petitions, applications, and documents.
2. Withdraw or compromise the case.
3. Receive certified copies and refunds.

I agree to ratify all acts done by my Advocate in this matter.

Executed on this [Day] day of [Month], 20[Year].

Accepted:
[Advocate Signature]                      [Client Signature]
Advocate                                   Client`,
      ta: `[இடம்] உள்ள [நீதிமன்றம் பெயர்] நீதிமன்றத்தில்

வழக்கு எண்: ______ / 20[ஆண்டு]

[கட்சிக்காரர் பெயர்] ... வாதி / மனுதாரர்
எதிர்
[எதிர் தரப்பினர் பெயர்] ... பிரதிவாதி

வக்காலத்நாமா (Vakalatnama)

நான், [கட்சிக்காரர் பெயர்], இத்தால் [வழக்கறிஞர் பெயர்], வழக்கறிஞர் அவர்களை இந்த வழக்கில் எனக்காக ஆஜராகி வாதாட நியமிக்கிறேன்.

அவருக்கு அதிகாரம் அளிக்கிறேன்:
1. மனுக்கள் மற்றும் ஆவணங்களை தாக்கல் செய்ய.
2. வழக்கை திரும்பப் பெற அல்லது சமரசம் செய்ய.
3. நகல்கள் மற்றும் பணத்தைத் திரும்பப் பெற.

எனது வழக்கறிஞர் செய்யும் அனைத்து சட்டப்பூர்வ நடவடிக்கைகளையும் நான் ஏற்றுக்கொள்கிறேன்.

தேதி: [தேதி]

ஏற்றுக்கொள்ளப்பட்டது:
[வழக்கறிஞர் கையொப்பம்]                   [கட்சிக்காரர் கையொப்பம்]
வழக்கறிஞர்                                 கட்சிக்காரர்`
    }
  },
  {
    id: "appeal-draft",
    category: "court",
    name: { en: "Appeal Draft", ta: "மேல்முறையீடு வரைவு" },
    description: { en: "Appeal against court order", ta: "நீதிமன்ற உத்தரவுக்கு எதிரான மேல்முறையீடு" },
    content: {
      en: `IN THE APPELLATE COURT OF [Court Name] AT [Place]

Civil/Criminal Appeal No. ______ of 20[Year]

[Appellant Name] ... Appellant
Vs
[Respondent Name] ... Respondent

APPEAL AGAINST THE ORDER DATED [Date] PASSED IN [Original Case No]

The Appellant respectfully submits:

1. That the Appellant is aggrieved by the order/judgment passed by the Lower Court in [Case details].
2. That the Lower Court failed to appreciate the evidence placed on record.
3. That the judgment is contrary to law and facts.
4. [Ground 1 for appeal - specific error in judgment].
5. [Ground 2 for appeal].

PRAYER:
The Appellant prays that this Hon'ble Court be pleased to set aside the order dated [Date] and allow this appeal.

Date: [Date]

Appellant
(Through Counsel)`,
      ta: `[இடம்] உள்ள மேல்முறையீட்டு நீதிமன்றத்தில்

மேல்முறையீடு எண்: ______ / 20[ஆண்டு]

[மேல்முறையீட்டாளர் பெயர்] ... மேல்முறையீட்டாளர்
எதிர்
[எதிர் தரப்பினர் பெயர்] ... எதிர் தரப்பினர்

கீழ் நீதிமன்ற தீர்ப்பிற்கு எதிரான மேல்முறையீடு

மேல்முறையீட்டாளர் சமர்ப்பிப்பது:

1. கீழ் நீதிமன்றம் [வழக்கு எண்] வழக்கில் [தேதி] வழங்கிய தீர்ப்பால் நான் பாதிக்கப்பட்டுள்ளேன்.
2. கீழ் நீதிமன்றம் சாட்சியங்களை சரியாக கவனிக்கத் தவறிவிட்டது.
3. அந்த தீர்ப்பு சட்டத்திற்கும் உண்மைகளுக்கும் முரணானது.
4. [மேல்முறையீட்டுக்கான காரணம் 1].
5. [மேல்முறையீட்டுக்கான காரணம் 2].

கோரிக்கை:
எனவே, கீழ் நீதிமன்றத்தின் உத்தரவை ரத்து செய்து, இந்த மேல்முறையீட்டை அனுமதிக்குமாறு கேட்டுக்கொள்கிறேன்.

தேதி: [தேதி]

மேல்முறையீட்டாளர்
(வழக்கறிஞர் மூலம்)`
    }
  },
  {
    id: "affidavit-court",
    category: "court",
    name: { en: "Affidavit for Court", ta: "நீதிமன்றத்திற்கான பிரமாண அறிக்கை" },
    description: { en: "Sworn affidavit for court proceedings", ta: "நீதிமன்ற நடவடிக்கைகளுக்கான உறுதிமொழி அறிக்கை" },
    content: {
      en: `IN THE COURT OF [Court Name] AT [Place]

Case No. ______ of 20[Year]

[Name] ... Petitioner
Vs
[Name] ... Respondent

AFFIDAVIT

I, [Name], S/o [Father's Name], aged [Age], residing at [Address], do hereby solemnly affirm and state on oath as follows:

1. That I am the Petitioner in the above case and am well acquainted with the facts.
2. That the contents of the accompanying petition are true to my personal knowledge.
3. That I have not suppressed any material facts.

DEPONENT

VERIFICATION
Verified at [Place] on [Date] that the contents of this affidavit are true and correct.

DEPONENT`,
      ta: `[இடம்] உள்ள [நீதிமன்றம் பெயர்] நீதிமன்றத்தில்

வழக்கு எண்: ______ / 20[ஆண்டு]

[பெயர்] ... மனுதாரர்
எதிர்
[பெயர்] ... எதிர் தரப்பினர்

பிரமாண அறிக்கை (Court Affidavit)

நான், [பெயர்], த/பெ [தந்தை பெயர்], வயது [வயது], [முகவரி] வசிக்கும் நான், கீழ்க்கண்டவாறு உறுதிமொழி அளிக்கிறேன்:

1. நான் இவ்வழக்கின் மனுதாரர் மற்றும் விவரங்களை நன்கு அறிந்தவன்.
2. தாக்கல் செய்யப்பட்டுள்ள மனுவில் உள்ள விவரங்கள் எனக்குத் தெரிந்தவரை உண்மையானவை.
3. நான் எந்த உண்மைகளையும் மறைக்கவில்லை.

உறுதிமொழி அளிப்பவர்

சரிபார்ப்பு:
மேற்கண்டவை உண்மையானவை என்று [இடம்] நகரில் [தேதி] அன்று சரிபார்க்கப்பட்டது.

உறுதிமொழி அளிப்பவர்`
    }
  },
  {
    id: "memo-appearance",
    category: "court",
    name: { en: "Memo of Appearance", ta: "ஆஜர் குறிப்பு" },
    description: { en: "Notice of appearance in court", ta: "நீதிமன்றத்தில் ஆஜர் அறிவிப்பு" },
    content: {
      en: `IN THE COURT OF [Court Name] AT [Place]

Case No. ______ of 20[Year]

[Plaintiff Name] ... Plaintiff
Vs
[Defendant Name] ... Defendant

MEMO OF APPEARANCE

The undersigned Counsel hereby enters appearance on behalf of the [Plaintiff/Defendant] in the above-mentioned case.

Kindly record the same.

Date: [Date]
Place: [Place]

[Advocate Name]
Counsel for [Plaintiff/Defendant]`,
      ta: `[இடம்] உள்ள [நீதிமன்றம் பெயர்] நீதிமன்றத்தில்

வழக்கு எண்: ______ / 20[ஆண்டு]

[வாதி பெயர்] ... வாதி
எதிர்
[பிரதிவாதி பெயர்] ... பிரதிவாதி

ஆஜர் குறிப்பு (Memo of Appearance)

மேற்கண்ட வழக்கில் [வாதி/பிரதிவாதி] சார்பில் நான் ஆஜராகிறேன் என்பதைத் தெரிவித்துக் கொள்கிறேன்.

இதை பதிவு செய்யுமாறு கேட்டுக்கொள்கிறேன்.

தேதி: [தேதி]
இடம்: [இடம்]

[வழக்கறிஞர் பெயர்]
வழக்கறிஞர்`
    }
  },
  {
    id: "counter-affidavit",
    category: "court",
    name: { en: "Counter Affidavit", ta: "எதிர் பிரமாண அறிக்கை" },
    description: { en: "Response affidavit to opposing party", ta: "எதிர் தரப்பினருக்கான பதில் பிரமாண அறிக்கை" },
    content: {
      en: `IN THE COURT OF [Court Name] AT [Place]

Case No. ______ of 20[Year]

[Name] ... Petitioner
Vs
[Name] ... Respondent

COUNTER AFFIDAVIT FILED BY THE RESPONDENT

I, [Respondent Name], S/o [Father's Name], aged [Age], residing at [Address], do hereby solemnly affirm and state as follows:

1. That I am the Respondent herein and I am filing this counter to deny the allegations made by the Petitioner.
2. That the Petition is not maintainable either in law or on facts.
3. Para-wise Reply:
   - Regarding Para 1: The allegations are denied.
   - Regarding Para 2: It is submitted that [Fact].
4. It is therefore prayed that this Hon'ble Court may be pleased to dismiss the petition.

Date: [Date]

RESPONDENT`,
      ta: `[இடம்] உள்ள [நீதிமன்றம் பெயர்] நீதிமன்றத்தில்

வழக்கு எண்: ______ / 20[ஆண்டு]

[பெயர்] ... மனுதாரர்
எதிர்
[பெயர்] ... எதிர் தரப்பினர்

எதிர் தரப்பினர் தாக்கல் செய்யும் பதில் அறிக்கை (Counter Affidavit)

நான், [எதிர் தரப்பினர் பெயர்], த/பெ [தந்தை பெயர்], [முகவரி] வசிக்கும் நான், கீழ்க்கண்டவாறு சமர்ப்பிக்கிறேன்:

1. மனுதாரரின் குற்றச்சாட்டுகளை நான் மறுக்கிறேன்.
2. இந்த மனு சட்டப்படியும், உண்மைப்படியும் ஏற்றுக்கொள்ளத்தக்கதல்ல.
3. பதில் விவரம்:
   - பாரா 1 குறித்து: குற்றச்சாட்டுகள் மறுக்கப்படுகின்றன.
   - பாரா 2 குறித்து: [உண்மை விவரம்] என்று சமர்ப்பிக்கிறேன்.
4. எனவே, இந்த மனுவை தள்ளுபடி செய்யுமாறு கேட்டுக்கொள்கிறேன்.

தேதி: [தேதி]

எதிர் தரப்பினர்`
    }
  },
]
