export type CategoryId = 'all' | 'exam-news' | 'results' | 'rajasthan' | 'test-series';

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  description: string;
}

export const CATEGORIES: CategoryMeta[] = [
  { id: 'all', label: 'सभी खबरें', description: 'ताज़ा शिक्षा अपडेट, परीक्षा तिथियाँ और सरकारी सूचनाएँ' },
  { id: 'exam-news', label: 'परीक्षा न्यूज़', description: 'प्रवेश परीक्षा, आवेदन तिथि, सिलेबस और एडमिट कार्ड' },
  { id: 'results', label: 'बोर्ड रिजल्ट्स', description: 'राजस्थान बोर्ड (RBSE) 10वीं व 12वीं परिणाम अपडेट' },
  { id: 'rajasthan', label: 'राजस्थान अपडेट', description: 'राज्य स्तरीय भर्ती, पंचायत चुनाव व नागरिक सूचनाएँ' },
  { id: 'test-series', label: 'फ्री टेस्ट सीरीज़', description: 'प्रतियोगी परीक्षाओं के लिए निशुल्क मॉक टेस्ट और PYQ' },
];

export type ContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; id: string; level: 2 | 3; text: string }
  | { type: 'callout'; label: string; text: string; tone?: 'info' | 'important' | 'success' }
  | { type: 'table'; caption?: string; headers: string[]; rows: string[][] }
  | { type: 'list'; ordered?: boolean; items: { label?: string; text: string }[] }
  | { type: 'links'; heading?: string; items: { label: string; href: string; primary?: boolean }[] }
  | { type: 'faq'; items: { question: string; answer: string }[] }
  | { type: 'quote'; text: string }
  | { type: 'disclaimer'; text: string };

export interface Article {
  slug: string;
  title: string;
  shortTitle: string;
  excerpt: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  dateISO: string;
  dateDisplay: string;
  updatedDisplay?: string;
  author: string;
  authorHandle: string;
  readMinutes: number;
  featuredTier: 'lead' | 'secondary' | 'archive';
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  keywords: string[];
  legacyPaths?: string[];
  quickFacts: { label: string; value: string }[];
  blocks: ContentBlock[];
}

export const ARTICLES: Article[] = [
  {
    slug: 'mmu-et-2026-breaking-news-application-form',
    title: 'MMU ET 2026: राजस्थान में पहली बार आयोजित होगा B.Sc Nursing का नया एंट्रेंस एग्जाम, 20 अप्रैल से फॉर्म शुरू',
    shortTitle: 'MMU ET 2026: B.Sc Nursing नया एंट्रेंस एग्जाम',
    excerpt:
      'मारवाड़ मेडिकल यूनिवर्सिटी (MMU) जोधपुर पहली बार B.Sc Nursing एडमिशन के लिए MMU ET 2026 आयोजित कर रही है। जानें फॉर्म डेट, योग्यता और RUHS से अंतर।',
    category: 'exam-news',
    categoryLabel: 'परीक्षा न्यूज़',
    dateISO: '2026-04-11',
    dateDisplay: '11 अप्रैल 2026',
    author: 'MD AYUB JANZ',
    authorHandle: 'https://instagram.com/md_ayub_janj',
    readMinutes: 4,
    featuredTier: 'lead',
    image: '/src/assets/images/mmu_nursing_campus_1796381941585.jpg',
    imageAlt: 'जोधपुर स्थित मारवाड़ मेडिकल यूनिवर्सिटी परिसर में छात्र',
    imageCaption: 'प्रतीकात्मक चित्र — मारवाड़ मेडिकल यूनिवर्सिटी (MMU) जोधपुर संभाग के नर्सिंग व मेडिकल कॉलेजों के लिए प्रवेश परीक्षा आयोजित करेगी।',
    keywords: ['MMU ET 2026', 'Marwar Medical University', 'Rajasthan BSc Nursing', 'RUHS vs MMU', 'Jodhpur Nursing Admission'],
    legacyPaths: [
      '/news/education updates/2026/04/11/mmu-et-2026-breaking-news-application-form.html',
    ],
    quickFacts: [
      { label: 'संस्थान', value: 'मारवाड़ मेडिकल यूनिवर्सिटी (MMU), जोधपुर' },
      { label: 'आवेदन शुरू', value: '20 अप्रैल 2026' },
      { label: 'अंतिम तिथि', value: '10 मई 2026' },
      { label: 'संभावित परीक्षा', value: 'जून 2026' },
      { label: 'आधिकारिक पोर्टल', value: 'medicaleducation.rajasthan.gov.in' },
    ],
    blocks: [
      {
        type: 'callout',
        label: 'मुख्य अपडेट',
        tone: 'important',
        text: 'मारवाड़ मेडिकल यूनिवर्सिटी (MMU) द्वारा B.Sc नर्सिंग में प्रवेश के लिए पहली बार MMU ET (Entrance Test) का आयोजन किया जा रहा है। ऑनलाइन आवेदन 20 अप्रैल 2026 से 10 मई 2026 तक स्वीकार किए जाएंगे और प्रवेश परीक्षा जून 2026 में आयोजित होगी।',
      },
      {
        type: 'paragraph',
        text: 'Janz Tales की इस रिपोर्ट में हम आपको इस नए एग्जाम (MMU ET 2026) के मायने, छात्रों पर इसके प्रभाव और आवेदन से जुड़ी प्रमाणित जानकारी दे रहे हैं।',
      },
      {
        type: 'heading',
        id: 'mmu-historical',
        level: 2,
        text: 'MMU ET 2026 का आयोजन क्यों है ऐतिहासिक?',
      },
      {
        type: 'paragraph',
        text: 'अभी तक पूरे राजस्थान के सरकारी और निजी नर्सिंग कॉलेजों (B.Sc Nursing) में प्रवेश की जिम्मेदारी सिर्फ RUHS (राजस्थान स्वास्थ्य विज्ञान विश्वविद्यालय) के पास थी। लेकिन मारवाड़ मेडिकल यूनिवर्सिटी की स्थापना के बाद अब जोधपुर संभाग (जोधपुर, बाड़मेर, बालोतरा, जालोर, जैसलमेर और पाली) के सभी मेडिकल और नर्सिंग कॉलेजों को MMU के अधीन कर दिया गया है।',
      },
      {
        type: 'paragraph',
        text: 'इन संभागों के कॉलेजों में अब प्रवेश MMU ET 2026 की मेरिट के आधार पर मिलेगा। यह पश्चिमी राजस्थान के छात्रों के लिए बड़ी राहत है, क्योंकि अब एडमिशन और विश्वविद्यालय से जुड़े कार्यों के लिए जयपुर के चक्कर नहीं काटने पड़ेंगे।',
      },
      {
        type: 'heading',
        id: 'mmu-dates',
        level: 2,
        text: 'एक नज़र में महत्वपूर्ण तारीखें',
      },
      {
        type: 'table',
        headers: ['इवेंट', 'तय की गई तिथि / विवरण'],
        rows: [
          ['ऑनलाइन आवेदन शुरू', '20 अप्रैल 2026'],
          ['आवेदन की आख़िरी तारीख', '10 मई 2026'],
          ['प्रवेश परीक्षा का आयोजन', 'जून 2026'],
          ['आधिकारिक वेबसाइट', 'medicaleducation.rajasthan.gov.in'],
        ],
      },
      {
        type: 'heading',
        id: 'mmu-eligibility',
        level: 2,
        text: 'यह फॉर्म किसे भरना चाहिए?',
      },
      {
        type: 'list',
        items: [
          { text: 'यह फॉर्म मुख्य रूप से जोधपुर संभाग के सरकारी और निजी कॉलेजों में प्रवेश के लिए है।' },
          { label: 'सभी जिलों व राज्यों के लिए खुला:', text: 'राजस्थान के किसी भी ज़िले और अन्य राज्यों के छात्र भी इस फॉर्म को भर सकते हैं।' },
          { label: 'शैक्षणिक योग्यता:', text: '12वीं साइंस (Physics, Chemistry, Biology) से सामान्य वर्ग के लिए न्यूनतम 45% अंकों के साथ उत्तीर्ण छात्र आवेदन के पात्र हैं।' },
        ],
      },
      {
        type: 'heading',
        id: 'ruhs-vs-mmu',
        level: 2,
        text: 'RUHS और MMU ET: छात्रों के लिए महत्वपूर्ण सलाह',
      },
      {
        type: 'paragraph',
        text: 'विज्ञान वर्ग (PCB) के छात्रों को RUHS और MMU दोनों के फॉर्म भरने की सलाह दी जाती है। दोनों परीक्षाओं का सिलेबस और पैटर्न लगभग एक समान (कक्षा 12वीं NCERT आधारित, 100 प्रश्न, कोई नेगेटिव मार्किंग नहीं) रहने की संभावना है। दोनों फॉर्म भरने से शीर्ष सरकारी कॉलेजों में प्रवेश के अवसर दोगुने हो जाते हैं।',
      },
      {
        type: 'heading',
        id: 'mmu-apply',
        level: 2,
        text: 'आवेदन कहाँ से करें?',
      },
      {
        type: 'paragraph',
        text: 'छात्र 20 अप्रैल 2026 से राजस्थान सरकार के मेडिकल एजुकेशन पोर्टल medicaleducation.rajasthan.gov.in पर जाकर सीधे ऑनलाइन आवेदन सबमिट कर सकेंगे। किसी थर्ड-पार्टी वेबसाइट पर जाने की आवश्यकता नहीं है।',
      },
      {
        type: 'links',
        heading: 'आधिकारिक लिंक',
        items: [
          {
            label: 'आधिकारिक मेडिकल एजुकेशन पोर्टल खोलें (medicaleducation.rajasthan.gov.in)',
            href: 'https://medicaleducation.rajasthan.gov.in',
            primary: true,
          },
        ],
      },
      {
        type: 'heading',
        id: 'mmu-faq',
        level: 2,
        text: 'अक्सर पूछे जाने वाले सवाल (FAQs)',
      },
      {
        type: 'faq',
        items: [
          {
            question: 'MMU ET परीक्षा का आयोजन कब होगा?',
            answer: 'आधिकारिक सूचना के अनुसार प्रवेश परीक्षा जून 2026 में आयोजित की जाएगी।',
          },
          {
            question: 'क्या अन्य संभाग (जयपुर, कोटा, उदयपुर) के छात्र यह फॉर्म भर सकते हैं?',
            answer: 'जी हाँ, यह परीक्षा पूरे राजस्थान और अन्य राज्यों के योग्य छात्रों के लिए खुली है।',
          },
          {
            question: 'MMU ET का सिलेबस क्या होगा?',
            answer: 'इसका पैटर्न और सिलेबस RUHS प्रवेश परीक्षा के समान रहने की संभावना है, जिसमें भौतिकी, रसायन और जीव विज्ञान के 100 प्रश्न पूछे जाएंगे।',
          },
        ],
      },
      {
        type: 'disclaimer',
        text: 'नोट: शिक्षा, रोजगार और बोर्ड रिजल्ट्स की सबसे भरोसेमंद खबरों के लिए कृपया आधिकारिक पोर्टल पर जारी नवीनतम नोटिफिकेशन अवश्य जाँचें।',
      },
    ],
  },
  {
    slug: 'neet-ug-2026-application-form-extended',
    title: 'NEET UG 2026 आवेदन तिथि बढ़ी: NTA का बड़ा फैसला, 11 मार्च तक भरें फॉर्म, 3 मई को होगा एग्जाम',
    shortTitle: 'NEET UG 2026: आवेदन तिथि बढ़ी और नया एग्जाम पैटर्न',
    excerpt:
      'NTA ने NEET UG 2026 के लिए ऑनलाइन आवेदन की अंतिम तिथि 8 मार्च से बढ़ाकर 11 मार्च 2026 कर दी है। जानें 180 प्रश्नों का नया पैटर्न, सिलेबस और परीक्षा तिथि।',
    category: 'exam-news',
    categoryLabel: 'परीक्षा न्यूज़',
    dateISO: '2026-03-09',
    dateDisplay: '09 मार्च 2026',
    author: 'MD AYUB JANZ',
    authorHandle: 'https://instagram.com/md_ayub_janj',
    readMinutes: 5,
    featuredTier: 'secondary',
    image: '/src/assets/images/neet_medical_study_1796381943430.jpg',
    imageAlt: 'नीट यूजी मेडिकल प्रवेश परीक्षा की तैयारी करती छात्रा और एनसीईआरटी पुस्तकें',
    imageCaption: 'प्रतीकात्मक चित्र — NEET UG 2026 में 720 अंकों में से 360 अंक केवल जीव विज्ञान (Biology) से पूछे जाएंगे।',
    keywords: ['NEET UG 2026', 'NTA NEET', 'MBBS Admission', 'NEET Exam Pattern 180 Questions', 'NEET 3 May 2026'],
    legacyPaths: [
      '/education/medical/2026/03/09/neet-ug-2026-application-form-extended.html',
    ],
    quickFacts: [
      { label: 'परीक्षा एजेंसी', value: 'National Testing Agency (NTA)' },
      { label: 'अंतिम तिथि (बढ़ी हुई)', value: '11 मार्च 2026 (रात 9:00 बजे)' },
      { label: 'परीक्षा तिथि', value: '03 मई 2026 (रविवार)' },
      { label: 'कुल प्रश्न व अंक', value: '180 अनिवार्य प्रश्न · 720 अंक' },
      { label: 'आधिकारिक साइट', value: 'neet.nta.nic.in' },
    ],
    blocks: [
      {
        type: 'paragraph',
        text: 'मेडिकल फील्ड (MBBS/BDS) में अपना करियर बनाने का सपना देख रहे लाखों छात्रों के लिए नेशनल टेस्टिंग एजेंसी (NTA) ने बड़ी राहत दी है। सर्वर डाउन होने और वेबसाइट क्रैश होने की शिकायतों के बाद NTA ने NEET UG 2026 के ऑनलाइन आवेदन की आख़िरी तारीख आधिकारिक रूप से बढ़ा दी है।',
      },
      {
        type: 'callout',
        label: 'NTA आधिकारिक नोटिस (8 मार्च 2026)',
        tone: 'important',
        text: 'जिन छात्रों ने अभी तक फॉर्म नहीं भरा है, वे 11 मार्च 2026 (रात 9:00 बजे तक) अपना ऑनलाइन फॉर्म सबमिट कर सकते हैं। आवेदन शुल्क जमा करने की आख़िरी मोहलत 11 मार्च रात 11:50 बजे तक रहेगी।',
      },
      {
        type: 'heading',
        id: 'neet-dates',
        level: 2,
        text: 'NEET UG 2026: महत्वपूर्ण तिथियां',
      },
      {
        type: 'table',
        headers: ['इवेंट', 'नई आधिकारिक तिथि'],
        rows: [
          ['आवेदन शुरू होने की तिथि', '08 फरवरी 2026'],
          ['आवेदन की अंतिम तिथि (Extended)', '11 मार्च 2026 (रात 9:00 बजे तक)'],
          ['शुल्क भुगतान की अंतिम तिथि', '11 मार्च 2026 (रात 11:50 बजे तक)'],
          ['एग्जाम सिटी स्लिप', '22 अप्रैल 2026 (संभावित)'],
          ['एडमिट कार्ड', '29 अप्रैल 2026 (संभावित)'],
          ['NEET 2026 परीक्षा की तिथि', '03 मई 2026 (रविवार)'],
          ['आधिकारिक वेबसाइट', 'neet.nta.nic.in'],
        ],
      },
      {
        type: 'heading',
        id: 'neet-pattern',
        level: 2,
        text: 'नया एग्जाम पैटर्न और विषयवार अंक विभाजन',
      },
      {
        type: 'list',
        items: [
          { label: 'कुल प्रश्न:', text: 'कुल 180 प्रश्न पूछे जाएंगे और सभी 180 सवाल करने अनिवार्य होंगे (Section B के वैकल्पिक प्रश्न हटा दिए गए हैं)।' },
          { label: 'कुल अंक व समय:', text: '720 अंक की परीक्षा एक ही शिफ्ट (दोपहर 2:00 से 5:00 बजे) में आयोजित होगी।' },
          { label: 'मार्किंग स्कीम:', text: 'प्रत्येक सही उत्तर के लिए +4 अंक और प्रत्येक गलत उत्तर पर -1 अंक की नेगेटिव मार्किंग होगी।' },
          { label: 'आयु सीमा:', text: 'उम्मीदवार की न्यूनतम आयु 31 दिसंबर 2026 तक 17 वर्ष पूर्ण होनी चाहिए।' },
        ],
      },
      {
        type: 'table',
        headers: ['विषय (Subject)', 'प्रश्नों की संख्या', 'कुल अंक'],
        rows: [
          ['Physics (भौतिकी)', '45 प्रश्न', '180'],
          ['Chemistry (रसायन)', '45 प्रश्न', '180'],
          ['Botany (वनस्पति विज्ञान)', '45 प्रश्न', '180'],
          ['Zoology (प्राणी विज्ञान)', '45 प्रश्न', '180'],
          ['कुल योग (Total)', '180 प्रश्न', '720'],
        ],
      },
      {
        type: 'heading',
        id: 'neet-apply',
        level: 2,
        text: 'ऑनलाइन फॉर्म कैसे भरें?',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          { text: 'NTA NEET की आधिकारिक वेबसाइट neet.nta.nic.in पर जाएं और "Registration for NEET(UG) – 2026" पर क्लिक करें।' },
          { text: 'New Registration में नाम, ईमेल और मोबाइल नंबर दर्ज कर एप्लीकेशन नंबर व पासवर्ड जनरेट करें।' },
          { text: 'लॉगिन कर शैक्षणिक विवरण और एग्जाम सेंटर की प्राथमिकताएं भरें।' },
          { text: 'पासपोर्ट साइज़ फोटो (80% चेहरा स्पष्ट), सिग्नेचर, 10वीं मार्कशीट और श्रेणी प्रमाण-पत्र अपलोड करें।' },
          { text: 'ऑनलाइन शुल्क भुगतान पूरा कर Confirmation Page का प्रिंट आउट काउंसलिंग तक सुरक्षित रखें।' },
        ],
      },
      {
        type: 'heading',
        id: 'neet-tips',
        level: 2,
        text: 'अंतिम 2 महीनों की तैयारी के लिए मुख्य टिप्स',
      },
      {
        type: 'list',
        items: [
          { label: 'NCERT पर पूरा फोकस:', text: 'जीव विज्ञान (Biology) के लिए कक्षा 11वीं व 12वीं की NCERT को लाइन-बाय-लाइन तैयार करें।' },
          { label: 'OMR मॉक टेस्ट:', text: 'सप्ताह में कम से कम 2 फुल-लेंथ OMR आधारित मॉक टेस्ट दें ताकि समय प्रबंधन मजबूत हो।' },
          { label: 'पिछले वर्षों के प्रश्न पत्र:', text: 'कम से कम पिछले 10 सालों के PYQ हल करें।' },
        ],
      },
      {
        type: 'links',
        heading: 'महत्वपूर्ण आधिकारिक लिंक',
        items: [
          { label: 'NEET 2026 आधिकारिक वेबसाइट (neet.nta.nic.in)', href: 'https://neet.nta.nic.in/', primary: true },
          { label: 'ऑनलाइन रजिस्ट्रेशन पोर्टल', href: 'https://neet.nta.nic.in/registration-for-neetug-2026-is-live/' },
        ],
      },
      {
        type: 'heading',
        id: 'neet-faq',
        level: 2,
        text: 'अक्सर पूछे जाने वाले प्रश्न (FAQs)',
      },
      {
        type: 'faq',
        items: [
          {
            question: 'NEET UG 2026 फॉर्म भरने की नई अंतिम तिथि क्या है?',
            answer: 'NTA के ताज़ा नोटिस के अनुसार छात्र 11 मार्च 2026 (रात 9:00 बजे तक) ऑनलाइन आवेदन कर सकते हैं।',
          },
          {
            question: 'क्या NEET 2026 के एग्जाम पैटर्न में बदलाव हुआ है?',
            answer: 'हाँ, कोविड के दौरान जोड़े गए वैकल्पिक प्रश्नों (Section B) को हटा दिया गया है। अब कुल 180 प्रश्न होंगे और सभी अनिवार्य हैं।',
          },
          {
            question: 'फॉर्म में गलती हो गई है, उसे कैसे सुधारें?',
            answer: 'आवेदन प्रक्रिया समाप्त होने के बाद NTA द्वारा करेक्शन विंडो खोली जाएगी, जहाँ छात्र अपने विवरण में सुधार कर सकेंगे।',
          },
        ],
      },
      {
        type: 'disclaimer',
        text: 'अस्वीकरण: यह जानकारी NTA द्वारा 8 मार्च 2026 को जारी आधिकारिक पब्लिक नोटिस पर आधारित है। नवीनतम अपडेट के लिए nta.ac.in नियमित रूप से देखें।',
      },
    ],
  },
  {
    slug: 'rajasthan-lab-assistant-exam-date-2026',
    title: 'Rajasthan Lab Assistant Exam Date 2026: 804 पदों पर परीक्षा 9 और 10 मई को, सिलेबस व एडमिट कार्ड अपडेट',
    shortTitle: 'Rajasthan Lab Assistant 2026: 804 पदों की परीक्षा तिथि घोषित',
    excerpt:
      'राजस्थान कर्मचारी चयन बोर्ड (RSSB) द्वारा प्रयोगशाला सहायक के 804 पदों पर भूगोल की परीक्षा 9 मई और विज्ञान की परीक्षा 10 मई 2026 को आयोजित होगी।',
    category: 'rajasthan',
    categoryLabel: 'राजस्थान अपडेट',
    dateISO: '2026-03-09',
    dateDisplay: '09 मार्च 2026',
    author: 'MD AYUB JANZ',
    authorHandle: 'https://instagram.com/md_ayub_janj',
    readMinutes: 5,
    featuredTier: 'secondary',
    image: '/src/assets/images/lab_assistant_science_1796381943314.jpg',
    imageAlt: 'विज्ञान प्रयोगशाला में माइक्रोस्कोप और फ्लास्क के साथ प्रयोगशाला सहायक अभ्यास',
    imageCaption: 'प्रतीकात्मक चित्र — RSSB प्रयोगशाला सहायक (विज्ञान) परीक्षा 10 मई 2026 को ऑफलाइन OMR मोड में होगी।',
    keywords: ['Rajasthan Lab Assistant Exam Date 2026', 'RSMSSB', 'RSSB Advt 05/2026', 'Prayogshala Sahayak 804 Posts'],
    legacyPaths: [
      '/education/jobs/2026/03/09/rajasthan-lab-assistant-exam-date-2026.html',
    ],
    quickFacts: [
      { label: 'भर्ती बोर्ड', value: 'RSSB / RSMSSB (Advt No. 05/2026)' },
      { label: 'कुल पद', value: '804 पद (लेवल-8 वेतनमान)' },
      { label: 'भूगोल परीक्षा', value: '09 मई 2026 (ऑफलाइन OMR)' },
      { label: 'विज्ञान परीक्षा', value: '10 मई 2026 (ऑफलाइन OMR)' },
      { label: 'एडमिट कार्ड', value: 'मई 2026 का प्रथम सप्ताह (SSO)' },
    ],
    blocks: [
      {
        type: 'paragraph',
        text: 'राजस्थान कर्मचारी चयन बोर्ड (RSMSSB/RSSB) द्वारा निकाली गई Rajasthan Lab Assistant Vacancy 2026 के लिए आवेदन प्रक्रिया 25 फरवरी 2026 को पूरी हो चुकी है। बोर्ड ने 804 पदों (Lab Assistant & Junior Lab Assistant) के लिए विषयवार परीक्षा तिथियों का आधिकारिक ऐलान कर दिया है।',
      },
      {
        type: 'callout',
        label: 'आधिकारिक परीक्षा कार्यक्रम (Advt No. 05/2026)',
        tone: 'info',
        text: 'प्रयोगशाला सहायक (भूगोल) की परीक्षा 9 मई 2026 को और विज्ञान विषय की परीक्षा 10 मई 2026 को ऑफलाइन OMR मोड में आयोजित की जाएगी।',
      },
      {
        type: 'heading',
        id: 'lab-overview',
        level: 2,
        text: 'भर्ती परीक्षा का संक्षिप्त विवरण',
      },
      {
        type: 'table',
        headers: ['विवरण', 'आधिकारिक जानकारी'],
        rows: [
          ['बोर्ड का नाम', 'राजस्थान कर्मचारी चयन बोर्ड (RSSB/RSMSSB)'],
          ['विज्ञापन संख्या', 'Advt No. 05/2026'],
          ['कुल पद', '804 पद'],
          ['परीक्षा तिथि (भूगोल)', '09 मई 2026'],
          ['परीक्षा तिथि (विज्ञान)', '10 मई 2026'],
          ['एडमिट कार्ड', 'मई 2026 के पहले सप्ताह में (संभावित)'],
          ['वेतनमान', '₹41,000 – ₹45,500 (Level-8)'],
          ['आधिकारिक वेबसाइट', 'rssb.rajasthan.gov.in'],
        ],
      },
      {
        type: 'heading',
        id: 'lab-pattern',
        level: 2,
        text: 'एग्जाम पैटर्न और सिलेबस (विज्ञान व भूगोल)',
      },
      {
        type: 'list',
        items: [
          { label: 'विज्ञान — Paper 1 (राजस्थान GK):', text: '100 प्रश्न, 200 अंक, 2 घंटे — राजस्थान का इतिहास, कला-संस्कृति, भूगोल, करेंट अफेयर्स और शैक्षणिक मनोविज्ञान।' },
          { label: 'विज्ञान — Paper 2 (संबंधित विषय):', text: '100 प्रश्न, 200 अंक, 2 घंटे — 11वीं और 12वीं स्तर के जीव विज्ञान, भौतिक विज्ञान व रसायन विज्ञान।' },
          { label: 'भूगोल (एकल पेपर — 3 घंटे):', text: 'भाग-अ में राजस्थान GK (50 प्रश्न, 100 अंक) तथा भाग-ब में भूगोल (100 प्रश्न, 200 अंक)।' },
          { label: 'न्यूनतम उत्तीर्णांक व नेगेटिव मार्किंग:', text: 'दोनों पेपर में न्यूनतम 40% अंक अनिवार्य और प्रत्येक गलत उत्तर पर 1/3 अंक की नेगेटिव मार्किंग।' },
        ],
      },
      {
        type: 'heading',
        id: 'lab-syllabus',
        level: 2,
        text: 'प्रमुख सिलेबस टॉपिक्स',
      },
      {
        type: 'list',
        items: [
          { label: 'राजस्थान GK:', text: 'प्रमुख राजवंश, किले, मंदिर, लोक देवता, भौतिक स्वरूप, नदियां, झीलें, जलवायु, वनस्पति और सरकारी योजनाएं।' },
          { label: 'जीव विज्ञान:', text: 'पादप शारीरिकी (Plant Anatomy), पारिस्थितिकी (Ecology), जेनेटिक्स, मानव शरीर तंत्र और मानव रोग।' },
          { label: 'भौतिकी व रसायन:', text: 'प्रकाशिकी, ऊष्मागतिकी, विद्युत धारा, परमाणु भौतिकी, आवर्त सारणी, रासायनिक साम्य, s-block और p-block तत्व।' },
        ],
      },
      {
        type: 'heading',
        id: 'lab-strategy',
        level: 2,
        text: 'अंतिम 60 दिनों की रणनीति',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          { label: 'रिवीजन को प्राथमिकता दें:', text: 'नई किताबें पढ़ने के बजाय अपने बनाए हुए नोट्स को बार-बार दोहराएं।' },
          { label: 'पिछले वर्षों के पेपर (PYQ):', text: 'RSSB के पुराने लैब असिस्टेंट प्रश्न पत्र हल करें ताकि प्रश्नों का स्तर स्पष्ट हो।' },
          { label: 'OMR मॉक टेस्ट:', text: 'सप्ताह में कम से कम 2 OMR टेस्ट दें और नेगेटिव मार्किंग कम करने का अभ्यास करें।' },
          { label: 'राजस्थान करेंट अफेयर्स:', text: 'नवंबर 2025 से अप्रैल 2026 तक के 6 महीनों के राज्य स्तरीय करेंट अफेयर्स तैयार करें।' },
        ],
      },
      {
        type: 'links',
        heading: 'एडमिट कार्ड व आधिकारिक पोर्टल',
        items: [
          { label: 'RSSB आधिकारिक वेबसाइट (rssb.rajasthan.gov.in)', href: 'https://rssb.rajasthan.gov.in/', primary: true },
          { label: 'एडमिट कार्ड डाउनलोड — राजस्थान SSO पोर्टल', href: 'https://sso.rajasthan.gov.in/' },
        ],
      },
      {
        type: 'heading',
        id: 'lab-faq',
        level: 2,
        text: 'अक्सर पूछे जाने वाले प्रश्न (FAQs)',
      },
      {
        type: 'faq',
        items: [
          {
            question: 'राजस्थान लैब असिस्टेंट 2026 का एग्जाम कब है?',
            answer: 'भूगोल विषय की परीक्षा 9 मई 2026 को और विज्ञान विषय की परीक्षा 10 मई 2026 को आयोजित की जाएगी।',
          },
          {
            question: 'एडमिट कार्ड कब और कहाँ जारी होंगे?',
            answer: 'परीक्षा से लगभग एक सप्ताह पहले (2 से 4 मई 2026 के बीच) SSO पोर्टल और RSSB वेबसाइट पर एडमिट कार्ड जारी होंगे।',
          },
          {
            question: 'क्या इस परीक्षा में नेगेटिव मार्किंग है?',
            answer: 'हाँ, 1/3 नेगेटिव मार्किंग का प्रावधान है और प्रत्येक पेपर में न्यूनतम 40% अंक लाना अनिवार्य है।',
          },
        ],
      },
      {
        type: 'disclaimer',
        text: 'अस्वीकरण: यह जानकारी RSSB विज्ञापन संख्या 05/2026 पर आधारित है। किसी भी संभावित परिवर्तन हेतु बोर्ड की आधिकारिक वेबसाइट अवश्य देखें।',
      },
    ],
  },
  {
    slug: 'rbse-10th-result-2026',
    title: 'RBSE 10th Result 2026: राजस्थान बोर्ड 10वीं परिणाम घोषित, रोल नंबर व SMS से ऐसे चेक करें मार्कशीट',
    shortTitle: 'RBSE 10th Result 2026: 10वीं परिणाम चेक करने के 3 तरीके',
    excerpt:
      'बोर्ड ऑफ सेकेंडरी एजुकेशन राजस्थान (BSER) ने 10वीं का परिणाम जारी कर दिया है। आधिकारिक वेबसाइट, SMS और DigiLocker से मार्कशीट डाउनलोड करने की पूरी प्रक्रिया।',
    category: 'results',
    categoryLabel: 'बोर्ड रिजल्ट्स',
    dateISO: '2026-03-05',
    dateDisplay: '05 मार्च 2026',
    updatedDisplay: '24 मार्च 2026',
    author: 'Janz Education Desk',
    authorHandle: 'https://instagram.com/md_ayub_janj',
    readMinutes: 3,
    featuredTier: 'secondary',
    image: '/src/assets/images/rbse_board_exam_1796381945371.jpg',
    imageAlt: 'राजस्थान बोर्ड परीक्षा उत्तर पुस्तिकाएं और विद्यालय पुस्तकालय मेज',
    imageCaption: 'प्रतीकात्मक चित्र — राजस्थान बोर्ड (BSER अजमेर) 10वीं परिणाम आधिकारिक पोर्टल और DigiLocker पर उपलब्ध।',
    keywords: ['RBSE 10th Result 2026', 'BSER Ajmer', 'rajresults.nic.in', 'rajeduboard.rajasthan.gov.in'],
    legacyPaths: [
      '/education/results/2026/03/05/rbse-10th-result-2026.html',
    ],
    quickFacts: [
      { label: 'बोर्ड', value: 'BSER अजमेर (राजस्थान बोर्ड)' },
      { label: 'कक्षा', value: '10वीं (Secondary)' },
      { label: 'अपडेट तिथि', value: '24 मार्च 2026 (दोपहर 1:00 बजे)' },
      { label: 'पासिंग अंक', value: 'कुल 33% (थ्योरी + सत्रांक)' },
      { label: 'SMS कोड', value: 'RJ10 <Roll No> → 5676750' },
    ],
    blocks: [
      {
        type: 'callout',
        label: 'परिणाम अपडेट',
        tone: 'success',
        text: 'राजस्थान बोर्ड कक्षा 10वीं का परिणाम 24 मार्च 2026 को दोपहर 1:00 बजे जारी किया गया। छात्र आधिकारिक वेबसाइट, SMS या DigiLocker के माध्यम से अपनी ई-मार्कशीट प्राप्त कर सकते हैं।',
      },
      {
        type: 'paragraph',
        text: 'बोर्ड ऑफ सेकेंडरी एजुकेशन राजस्थान (BSER) ने इस वर्ष पुराने ट्रेंड को तोड़ते हुए कक्षा 10वीं का परिणाम 12वीं से पहले जारी किया है। लाखों छात्र नीचे दिए गए आधिकारिक सर्वर लिंक से अपना परिणाम देख सकते हैं।',
      },
      {
        type: 'links',
        heading: 'आधिकारिक रिजल्ट सर्वर लिंक',
        items: [
          { label: 'Server 1: राज रिजल्ट्स पोर्टल (rajresults.nic.in)', href: 'https://rajresults.nic.in/', primary: true },
          { label: 'Server 2: राजस्थान बोर्ड वेबसाइट (rajeduboard.rajasthan.gov.in)', href: 'https://rajeduboard.rajasthan.gov.in/' },
        ],
      },
      {
        type: 'heading',
        id: 'rbse10-how',
        level: 2,
        text: 'RBSE 10th Result 2026 चेक करने के 3 आसान तरीके',
      },
      {
        type: 'heading',
        id: 'rbse10-web',
        level: 3,
        text: '1. आधिकारिक वेबसाइट से',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          { text: 'rajresults.nic.in या rajeduboard.rajasthan.gov.in पर जाएं।' },
          { text: 'होमपेज पर "Main Examination Results 2026" लिंक चुनें।' },
          { text: 'कक्षा 10वीं (Secondary) चुनें और अपना Roll Number दर्ज कर Submit पर क्लिक करें।' },
          { text: 'स्क्रीन पर प्रदर्शित मार्कशीट को भविष्य के लिए पीडीएफ रूप में सेव कर लें।' },
        ],
      },
      {
        type: 'heading',
        id: 'rbse10-sms',
        level: 3,
        text: '2. SMS के जरिए (वेबसाइट व्यस्त होने पर)',
      },
      {
        type: 'list',
        items: [
          { text: 'अपने मोबाइल में नया मैसेज टाइप करें: RJ10 <space> अपना Roll Number' },
          { text: 'इसे 5676750 या 56263 पर भेजें — कुछ ही क्षणों में परिणाम SMS पर प्राप्त होगा।' },
        ],
      },
      {
        type: 'heading',
        id: 'rbse10-digilocker',
        level: 3,
        text: '3. DigiLocker ऐप से',
      },
      {
        type: 'paragraph',
        text: 'भारत सरकार के DigiLocker ऐप में लॉगिन कर Board of Secondary Education, Rajasthan चुनें और रोल नंबर के जरिए अपनी डिजिटल सत्यापित मार्कशीट डाउनलोड करें।',
      },
      {
        type: 'heading',
        id: 'rbse10-passing',
        level: 2,
        text: 'पासिंग मार्क्स के नियम',
      },
      {
        type: 'list',
        items: [
          { text: 'प्रत्येक विषय में थ्योरी और सत्रांक (Internal) मिलाकर कुल 33% अंक आवश्यक हैं।' },
          { text: 'यदि विद्यालय से 20 सत्रांक भेजे गए हैं, तो 80 अंक की थ्योरी परीक्षा में न्यूनतम 13 अंक लाना अनिवार्य है।' },
        ],
      },
      {
        type: 'heading',
        id: 'rbse10-faq',
        level: 2,
        text: 'अक्सर पूछे जाने वाले सवाल (FAQs)',
      },
      {
        type: 'faq',
        items: [
          {
            question: 'RBSE 10th Result 2026 कहाँ चेक करें?',
            answer: 'आप rajeduboard.rajasthan.gov.in या rajresults.nic.in पर अपना रोल नंबर डालकर परिणाम देख सकते हैं।',
          },
          {
            question: 'ओरिजिनल हार्डकॉपी मार्कशीट कब मिलेगी?',
            answer: 'ऑनलाइन परिणाम घोषित होने के 15 से 20 दिन बाद ओरिजिनल मार्कशीट संबंधित विद्यालय से वितरित की जाती है।',
          },
        ],
      },
    ],
  },
  {
    slug: 'rajasthan-gram-panchayat-voter-list-2026',
    title: 'Rajasthan Gram Panchayat Voter List 2026: पंचायत चुनाव की नई वोटर लिस्ट जारी, PDF डाउनलोड व नाम चेक करें',
    shortTitle: 'राजस्थान ग्राम पंचायत वोटर लिस्ट 2026: PDF डाउनलोड प्रक्रिया',
    excerpt:
      'राज्य निर्वाचन आयोग राजस्थान ने ग्राम पंचायत चुनाव 2026 के लिए अपडेटेड मतदाता सूची जारी कर दी है। sec.rajasthan.gov.in से नाम सर्च और PDF डाउनलोड करने के पूरे स्टेप्स।',
    category: 'rajasthan',
    categoryLabel: 'राजस्थान अपडेट',
    dateISO: '2026-03-06',
    dateDisplay: '06 मार्च 2026',
    author: 'MD AYUB JANZ',
    authorHandle: 'https://instagram.com/md_ayub_janj',
    readMinutes: 4,
    featuredTier: 'archive',
    image: '/src/assets/images/rajasthan_panchayat_civic_1796381944695.jpg',
    imageAlt: 'राजस्थान के ग्रामीण ग्राम पंचायत भवन का प्रातःकालीन दृश्य',
    imageCaption: 'प्रतीकात्मक चित्र — राज्य निर्वाचन आयोग की वेबसाइट पर वार्ड व पंचायत अनुसार मतदाता सूची उपलब्ध।',
    keywords: ['Rajasthan Gram Panchayat Voter List 2026', 'SEC Rajasthan', 'E-Roll Search', 'Panchayat Chunav'],
    legacyPaths: [
      '/update/news/2026/03/06/rajasthan-gram-panchayat-voter-list-2026.html',
    ],
    quickFacts: [
      { label: 'जारीकर्ता', value: 'राज्य निर्वाचन आयोग, राजस्थान' },
      { label: 'मतदाता पात्रता', value: '18 वर्ष या अधिक आयु' },
      { label: 'आधिकारिक पोर्टल', value: 'sec.rajasthan.gov.in' },
      { label: 'नाम जुड़वाने हेतु', value: 'क्षेत्रीय BLO से संपर्क करें' },
    ],
    blocks: [
      {
        type: 'callout',
        label: 'महत्वपूर्ण नागरिक सूचना',
        tone: 'info',
        text: 'यदि किसी योग्य नागरिक का नाम मतदाता सूची में दर्ज नहीं है, तो वे आवश्यक दस्तावेजों के साथ अपने क्षेत्र के BLO (Booth Level Officer) से संपर्क कर नाम जुड़वा या सुधार करवा सकते हैं।',
      },
      {
        type: 'heading',
        id: 'voter-overview',
        level: 2,
        text: 'पंचायत चुनाव वोटर लिस्ट 2026: मुख्य विवरण',
      },
      {
        type: 'table',
        headers: ['विवरण', 'जानकारी'],
        rows: [
          ['चुनाव का नाम', 'Rajasthan Gram Panchayat Election 2026'],
          ['जारी करने वाली संस्था', 'राज्य निर्वाचन आयोग, राजस्थान'],
          ['वोटर लिस्ट का प्रकार', 'ग्रामीण मतदाता सूची (Panchayat Voter List)'],
          ['मतदाता पात्रता', '18 वर्ष या उससे अधिक आयु (कट-ऑफ तिथि अनुसार)'],
          ['आधिकारिक वेबसाइट', 'sec.rajasthan.gov.in'],
        ],
      },
      {
        type: 'heading',
        id: 'voter-structure',
        level: 2,
        text: 'राजस्थान पंचायती राज चुनाव की त्रि-स्तरीय व्यवस्था',
      },
      {
        type: 'list',
        items: [
          { label: 'ग्राम पंचायत स्तर:', text: 'सरपंच एवं वार्ड पंचों का चुनाव जनता प्रत्यक्ष रूप से करती है, जबकि उपसरपंच का चयन चुने हुए वार्ड पंच अपने बीच से करते हैं।' },
          { label: 'पंचायत समिति स्तर:', text: 'पंचायत समिति सदस्य, प्रधान तथा उप-प्रधान का चयन होता है।' },
          { label: 'जिला परिषद स्तर:', text: 'जिला परिषद सदस्य, जिला प्रमुख व उप जिला प्रमुख का निर्वाचन किया जाता है।' },
        ],
      },
      {
        type: 'heading',
        id: 'voter-steps',
        level: 2,
        text: 'ऑनलाइन नाम चेक और PDF डाउनलोड कैसे करें?',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          { text: 'राज्य निर्वाचन आयोग राजस्थान की आधिकारिक वेबसाइट sec.rajasthan.gov.in पर जाएं।' },
          { text: 'होमपेज पर उपलब्ध E-Roll और Electoral Roll विकल्प देखें।' },
          { text: 'अपना नाम खोजने के लिए E-Roll Search पर क्लिक करें; पूरी वार्ड सूची के लिए Electoral Roll Download चुनें।' },
          { text: 'अपना ज़िला, पंचायत समिति, ग्राम पंचायत व वार्ड संख्या चुनकर Search बटन दबाएं।' },
          { text: 'स्क्रीन पर आपका विवरण दिख जाएगा और पूरी मतदाता सूची की PDF डाउनलोड हो सकेगी।' },
        ],
      },
      {
        type: 'links',
        heading: 'आधिकारिक पोर्टल लिंक्स',
        items: [
          { label: 'राज्य निर्वाचन आयोग — नाम चेक करें (sec.rajasthan.gov.in)', href: 'https://sec.rajasthan.gov.in/', primary: true },
          { label: 'सीधा Voter List PDF डाउनलोड पृष्ठ', href: 'https://sec.rajasthan.gov.in/se_pdfdownload.aspx' },
        ],
      },
    ],
  },
  {
    slug: 'rbse-12th-result-2026',
    title: 'RBSE 12th Result 2026: साइंस, कॉमर्स और आर्ट्स का रिजल्ट शेड्यूल, पासिंग नियम और SMS चेक विधि',
    shortTitle: 'RBSE 12th Result 2026: साइंस, कॉमर्स व आर्ट्स अपडेट',
    excerpt:
      'इस वर्ष राजस्थान बोर्ड ने परिणाम पैटर्न बदला है — 10वीं के बाद 12वीं साइंस, कॉमर्स और आर्ट्स का परिणाम जारी होगा। जानें संभावित तिथियां, पासिंग नियम और SMS कोड।',
    category: 'results',
    categoryLabel: 'बोर्ड रिजल्ट्स',
    dateISO: '2026-03-05',
    dateDisplay: '05 मार्च 2026',
    author: 'Janz Education Desk',
    authorHandle: 'https://instagram.com/md_ayub_janj',
    readMinutes: 4,
    featuredTier: 'archive',
    keywords: ['RBSE 12th Result 2026', '12th Science Commerce Arts', 'BSER Ajmer', 'rajeduboard'],
    legacyPaths: [
      '/education/results/2026/03/05/rbse-12th-result-2026.html',
    ],
    quickFacts: [
      { label: 'बोर्ड', value: 'BSER अजमेर (राजस्थान बोर्ड)' },
      { label: 'साइंस व कॉमर्स', value: 'मार्च 2026 अंतिम सप्ताह (संभावित)' },
      { label: 'आर्ट्स संकाय', value: 'अप्रैल 2026 प्रथम सप्ताह (संभावित)' },
      { label: 'पासिंग नियम', value: 'थ्योरी व प्रैक्टिकल दोनों में 33%' },
    ],
    blocks: [
      {
        type: 'paragraph',
        text: 'राजस्थान बोर्ड (BSER) के 12वीं कक्षा के लाखों छात्रों के लिए इस वर्ष परिणाम के क्रम में बड़ा बदलाव देखने को मिला है। सामान्यतः 12वीं साइंस और कॉमर्स का परिणाम पहले आता है, किंतु इस बार 10वीं के परिणाम के पश्चात 12वीं के संकायवार परिणाम घोषित होने का शेड्यूल तैयार किया गया है।',
      },
      {
        type: 'table',
        headers: ['कक्षा / संकाय', 'संभावित तिथि'],
        rows: [
          ['12वीं Science व Commerce', 'मार्च 2026 का अंतिम सप्ताह (25–31 मार्च)'],
          ['12वीं Arts (कला वर्ग)', 'अप्रैल 2026 का पहला सप्ताह'],
          ['आधिकारिक वेबसाइट', 'rajeduboard.rajasthan.gov.in'],
        ],
      },
      {
        type: 'heading',
        id: 'rbse12-check',
        level: 2,
        text: 'RBSE 12th Result 2026 चेक करने के तरीके',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          { text: 'rajeduboard.rajasthan.gov.in या rajresults.nic.in वेबसाइट खोलें।' },
          { text: '"Main Examination Results 2026" पर क्लिक कर अपनी स्ट्रीम (Science / Commerce / Arts) चुनें।' },
          { text: 'अपना Roll Number दर्ज कर Submit दबाएं और मार्कशीट सेव कर लें।' },
        ],
      },
      {
        type: 'heading',
        id: 'rbse12-sms',
        level: 2,
        text: 'SMS के जरिए परिणाम कैसे देखें?',
      },
      {
        type: 'table',
        headers: ['संकाय (Stream)', 'SMS प्रारूप (5676750 पर भेजें)'],
        rows: [
          ['Science (विज्ञान)', 'RJ12S <space> Roll Number'],
          ['Arts (कला)', 'RJ12A <space> Roll Number'],
          ['Commerce (वाणिज्य)', 'RJ12C <space> Roll Number'],
        ],
      },
      {
        type: 'heading',
        id: 'rbse12-passing',
        level: 2,
        text: 'पासिंग मार्क्स के नियम',
      },
      {
        type: 'list',
        items: [
          { text: 'प्रत्येक विषय में उत्तीर्ण होने के लिए न्यूनतम 33% अंक अनिवार्य हैं।' },
          { text: 'जिन विषयों में प्रैक्टिकल होता है (Physics, Chemistry, Geography आदि), उनमें थ्योरी और प्रैक्टिकल दोनों में अलग-अलग 33% अंक प्राप्त करना आवश्यक है।' },
        ],
      },
      {
        type: 'links',
        heading: 'आधिकारिक वेबसाइट',
        items: [
          { label: 'राजस्थान बोर्ड आधिकारिक पोर्टल (rajeduboard.rajasthan.gov.in)', href: 'https://rajeduboard.rajasthan.gov.in/', primary: true },
          { label: 'राज रिजल्ट्स पोर्टल (rajresults.nic.in)', href: 'https://rajresults.nic.in/' },
        ],
      },
      {
        type: 'heading',
        id: 'rbse12-faq',
        level: 2,
        text: 'अक्सर पूछे जाने वाले सवाल (FAQs)',
      },
      {
        type: 'faq',
        items: [
          {
            question: 'क्या 12वीं आर्ट्स का रिजल्ट साइंस के साथ आएगा या अलग?',
            answer: 'बोर्ड सामान्यतः आर्ट्स संकाय का परिणाम साइंस और कॉमर्स के घोषित होने के कुछ दिनों बाद जारी करता है।',
          },
          {
            question: 'पास होने के लिए न्यूनतम प्रतिशत कितना है?',
            answer: 'प्रत्येक विषय में थ्योरी और प्रैक्टिकल (जहाँ लागू हो) में अलग-अलग कम से कम 33% अंक लाना अनिवार्य है।',
          },
        ],
      },
    ],
  },
  {
    slug: 'janz-education-free-test-series',
    title: 'Janz Education: Rajasthan Exams (Lab Assistant, RUHS, BSTC) के लिए 100% Free Test Series',
    shortTitle: 'Janz Education: राजस्थान परीक्षाओं के लिए निशुल्क टेस्ट सीरीज़',
    excerpt:
      'Mohammad Ayub Janz द्वारा स्थापित Janz Education छात्रों को Lab Assistant, RUHS और BSTC जैसी प्रतियोगी परीक्षाओं के लिए निशुल्क मॉक टेस्ट और PYQ उपलब्ध कराता है।',
    category: 'test-series',
    categoryLabel: 'फ्री टेस्ट सीरीज़',
    dateISO: '2026-03-01',
    dateDisplay: '01 मार्च 2026',
    author: 'MD AYUB JANZ',
    authorHandle: 'https://instagram.com/md_ayub_janj',
    readMinutes: 2,
    featuredTier: 'archive',
    keywords: ['Janz Education', 'Free Test Series Rajasthan', 'Lab Assistant Mock Test', 'RUHS PYQ', 'BSTC Test Series'],
    legacyPaths: [
      '/2026/03/01/janz-education.html',
    ],
    quickFacts: [
      { label: 'संस्थापक', value: 'Mohammad Ayub Janz' },
      { label: 'लक्षित परीक्षाएं', value: 'Lab Assistant, RUHS, BSTC' },
      { label: 'शुल्क', value: '100% निशुल्क (Free)' },
      { label: 'पोर्टल', value: 'janzeducation.online' },
    ],
    blocks: [
      {
        type: 'paragraph',
        text: 'Janz Education राजस्थान के छात्रों के लिए बनाया गया एक प्रतियोगी परीक्षा अभ्यास मंच है, जिसकी स्थापना Mohammad Ayub Janz द्वारा की गई है। इस मंच का उद्देश्य Lab Assistant, RUHS और BSTC जैसी परीक्षाओं की तैयारी कर रहे विद्यार्थियों को बिना किसी आर्थिक बोझ के उच्च गुणवत्ता वाली अभ्यास सामग्री उपलब्ध कराना है।',
      },
      {
        type: 'heading',
        id: 'janz-features',
        level: 2,
        text: 'प्रमुख विशेषताएं',
      },
      {
        type: 'list',
        items: [
          { label: '100% निशुल्क टेस्ट सीरीज़:', text: 'सभी मॉक टेस्ट छात्रों के लिए पूरी तरह मुफ्त उपलब्ध हैं।' },
          { label: 'पिछले वर्षों के प्रश्न (PYQ):', text: 'असली परीक्षा पैटर्न को समझने के लिए प्रामाणिक PYQ संग्रह।' },
          { label: 'तुरंत परिणाम व विश्लेषण:', text: 'टेस्ट सबमिट करते ही स्कोर और प्रदर्शन विश्लेषण तुरंत स्क्रीन पर।' },
          { label: 'मोबाइल-फ़्रेंडली अनुभव:', text: 'कम इंटरनेट गति वाले ग्रामीण क्षेत्रों में भी फोन पर आसानी से अभ्यास।' },
        ],
      },
      {
        type: 'quote',
        text: 'Janz Education — “Practice Today, Rank Tomorrow”',
      },
      {
        type: 'links',
        heading: 'अभ्यास शुरू करें',
        items: [
          { label: 'Janz Education आधिकारिक पोर्टल (janzeducation.online)', href: 'https://janzeducation.online', primary: true },
          { label: 'APK / सहायता हेतु ईमेल करें (janztales@gmail.com)', href: 'mailto:janztales@gmail.com' },
        ],
      },
    ],
  },
];

export const SORTED_ARTICLES: Article[] = [...ARTICLES].sort((a, b) =>
  b.dateISO.localeCompare(a.dateISO)
);

export const LATEST_POST_DATE: string =
  SORTED_ARTICLES[0]?.updatedDisplay || SORTED_ARTICLES[0]?.dateDisplay || '';

export function getArticleBySlug(slug: string): Article | undefined {
  return SORTED_ARTICLES.find((a) => a.slug === slug);
}

export function getRelatedArticles(
  currentSlug: string,
  category: Article['category'],
  limit = 3
): Article[] {
  const others = SORTED_ARTICLES.filter((a) => a.slug !== currentSlug);
  const sameCategory = others.filter((a) => a.category === category);
  const differentCategory = others.filter((a) => a.category !== category);
  return [...sameCategory, ...differentCategory].slice(0, limit);
}
