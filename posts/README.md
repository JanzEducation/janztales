# JANZ TALES में नई पोस्ट कैसे लिखें?

GitHub पर `posts/` फ़ोल्डर में **Add file → Create new file** करें और फ़ाइल का नाम इस फॉर्मेट में रखें:

`YYYY-MM-DD-your-post-slug.md`

उदाहरण: `2026-04-25-ruhs-bsc-nursing-form-2026.md`
इसका लिंक अपने-आप बन जाएगा: `https://janztales.online/post/ruhs-bsc-nursing-form-2026/`

## कॉपी-पेस्ट टेम्पलेट

```markdown
---
title: "यहाँ पोस्ट का पूरा हिंदी टाइटल लिखें"
shortTitle: "छोटा टाइटल (वैकल्पिक)"
date: 2026-04-25
category: exam-news
author: "MD AYUB JANZ"
excerpt: "पोस्ट का 1-2 लाइन का छोटा विवरण लिखें।"
image: "/src/assets/images/mmu_nursing_campus_1796381941585.jpg"
keywords: "keyword 1, keyword 2, keyword 3"
quickFacts:
  - "संस्थान | विभाग का नाम"
  - "आवेदन तिथि | 25 अप्रैल 2026"
  - "आधिकारिक पोर्टल | example.rajasthan.gov.in"
---

यहाँ पहला पैराग्राफ लिखें।

## महत्वपूर्ण तिथियां

| विवरण | जानकारी |
| :--- | :--- |
| आवेदन शुरू | 25 अप्रैल 2026 |
| आधिकारिक वेबसाइट | example.rajasthan.gov.in |

[BTN-PRIMARY: आधिकारिक वेबसाइट खोलें](https://example.rajasthan.gov.in)

## अक्सर पूछे जाने वाले सवाल (FAQs)

Q: आवेदन कब से शुरू होंगे?
A: आधिकारिक सूचना के अनुसार आवेदन 25 अप्रैल 2026 से शुरू होंगे।
```

### उपलब्ध `category` मान:
- `exam-news` (परीक्षा न्यूज़)
- `exam-paper` (एग्जाम पेपर)
- `results` (बोर्ड रिजल्ट्स)
- `rajasthan` (राजस्थान अपडेट)
- `test-series` (फ्री टेस्ट सीरीज़)
