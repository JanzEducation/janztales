export type StaticPageId = 'about' | 'contact' | 'privacy-policy' | 'terms';

export interface StaticPageSection {
  heading?: string;
  paragraphs: string[];
  list?: string[];
}

export interface StaticPageData {
  id: StaticPageId;
  kicker: string;
  title: string;
  subtitle: string;
  updatedAt: string;
  sections: StaticPageSection[];
}

export const SITE_INFO = {
  name: 'JANZ TALES',
  domain: 'janztales.online',
  siteUrl: 'https://janztales.online',
  founder: 'Mohammad Ayub Janz',
  primaryEmail: 'janztales@gmail.com',
  instagramUrl: 'https://instagram.com/md_ayub_janj',
  instagramHandle: '@md_ayub_janj',
  companionSite: 'https://janzeducation.online',
};

export const STATIC_PAGES: Record<StaticPageId, StaticPageData> = {
  about: {
    id: 'about',
    kicker: 'Editorial Profile',
    title: 'About Us — JANZ TALES',
    subtitle:
      'Independent educational news, Rajasthan examination coverage, verified question papers, and board result guides for students across India.',
    updatedAt: 'December 2026',
    sections: [
      {
        heading: 'Who We Are',
        paragraphs: [
          'Founded in 2026 by Mohammad Ayub Janz, JANZ TALES (https://janztales.online) is an independent Hindi-first digital education and examination information portal. Our mission is to deliver clear, accurate, and timely coverage of state and national examinations, official question papers, board results, and student-focused public updates in one accessible place.',
          'Official recruitment notifications, examination calendars, and board circulars are often published across multiple portals in dense PDF formats. At JANZ TALES, we break down each announcement into clear Hindi summaries, structured schedules, verified marking rules, and direct links to official portals so students save time and avoid misinformation.',
        ],
      },
      {
        heading: 'What We Cover',
        paragraphs: [
          'Our editorial desk focuses on practical, student-verified educational reporting across the following core areas:',
        ],
        list: [
          'Rajasthan Staff Selection Board (RSSB) examinations, Rajasthan CET (12th & Graduation Level), Lab Assistant, and recruitment schedules.',
          'Official Question Paper archives, exam pattern breakdowns, negative marking rules, and answer key updates.',
          'Board of Secondary Education, Rajasthan (RBSE) Class 10th and Class 12th results, marksheet verification, and revaluation guides.',
          'National and state-level medical and university entrance examinations such as NEET UG, RUHS, and MMU ET.',
          'Free online mock tests and previous-year question (PYQ) practice resources shared in collaboration with our companion platform, Janz Education (https://janzeducation.online).',
        ],
      },
      {
        heading: 'Editorial Independence & Fact-Checking Policy',
        paragraphs: [
          'JANZ TALES is an independent educational publication and is NOT affiliated with, endorsed by, or operated by any government body, examination board, or university (including RSSB, RBSE, NTA, or the Government of Rajasthan).',
          'Before publishing any article, our editorial team cross-checks dates, eligibility criteria, shift timings, and marking instructions directly against official notifications, examination booklets, or government portals. Whenever an official update, date extension, or correction is announced, we update the relevant report promptly with clear timestamps.',
        ],
      },
      {
        heading: 'Connect With Our Editorial Team',
        paragraphs: [
          'We value reader trust above all else. If you spot a factual discrepancy, wish to suggest an examination topic, or have questions about our coverage, please reach out anytime:',
        ],
        list: [
          'Official Email: janztales@gmail.com',
          'Founder & Editor: Mohammad Ayub Janz',
          'Official Instagram: [Instagram (@md_ayub_janj)](https://instagram.com/md_ayub_janj)',
          'Practice & Test Portal: [Janz Education](https://janzeducation.online)',
        ],
      },
    ],
  },
  contact: {
    id: 'contact',
    kicker: 'Reader Support',
    title: 'Contact Us',
    subtitle:
      'Reach the JANZ TALES editorial team for factual corrections, reader feedback, copyright inquiries, or partnership questions.',
    updatedAt: 'December 2026',
    sections: [
      {
        heading: 'How to Reach Us',
        paragraphs: [
          'We welcome questions, suggestions, and correction requests from students, educators, parents, and readers. Our team reviews every message carefully and aims to respond within 24 to 48 business hours.',
        ],
        list: [
          'Official Email: janztales@gmail.com',
          'Website: https://janztales.online',
          'Instagram: [Instagram (@md_ayub_janj)](https://instagram.com/md_ayub_janj)',
          'Response Time: 24–48 business hours (Monday to Saturday, IST)',
        ],
      },
      {
        heading: 'What You Can Contact Us About',
        paragraphs: ['Please mention a clear subject line so we can address your message quickly:'],
        list: [
          'Content Corrections: Reporting an outdated date, broken official link, or factual update on any article.',
          'Exam Paper & Resource Requests: Suggesting upcoming Rajasthan or national exams you would like us to cover.',
          'Copyright or DMCA Notices: Requesting attribution updates or removal of any protected material.',
          'Advertising & Partnerships: Inquiries regarding ethical educational promotions or collaborations.',
        ],
      },
      {
        heading: 'Important Notice for Exam Candidates',
        paragraphs: [
          'Please note that JANZ TALES is an independent informational website. We do not process exam applications, issue admit cards, modify application forms, or release official government results. For official form corrections or technical grievances, please contact the respective examination board (such as RSSB, RBSE, or NTA) directly through their official helpline.',
        ],
      },
    ],
  },
  'privacy-policy': {
    id: 'privacy-policy',
    kicker: 'Legal & Privacy',
    title: 'Privacy Policy',
    subtitle:
      'How JANZ TALES (janztales.online) handles visitor privacy, server log files, cookies, and Google AdSense advertising.',
    updatedAt: 'December 2026',
    sections: [
      {
        heading: '1. Introduction and Consent',
        paragraphs: [
          'At JANZ TALES, accessible from https://janztales.online, protecting the privacy of our visitors is one of our highest priorities. This Privacy Policy document outlines the types of information that are collected and recorded by JANZ TALES and how we use that information.',
          'By using our website, you hereby consent to this Privacy Policy and agree to its terms. This policy applies strictly to our online activities and is valid for visitors to janztales.online with regard to the information they share or that is automatically collected on this site.',
        ],
      },
      {
        heading: '2. Information We Collect',
        paragraphs: [
          'JANZ TALES does not require visitors to register an account, log in, or submit sensitive personal data to read articles or access educational resources.',
          'If you contact us directly via email (janztales@gmail.com) or through our contact message composer, we may receive personal information that you voluntarily provide—such as your name, email address, and the contents of your message. We use this information solely to reply to your inquiry and never sell, rent, or trade your personal contact details to third parties.',
        ],
      },
      {
        heading: '3. Log Files and Technical Analytics',
        paragraphs: [
          'JANZ TALES follows standard web publishing procedures regarding log files. These files automatically log non-personally identifiable technical information when visitors access web pages, including Internet Protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamps, referring or exit pages, and general page views.',
          'This data is not linked to any information that is personally identifiable. The purpose of this information is to analyze reading trends, administer the website, diagnose technical errors, and improve content quality and mobile readability.',
        ],
      },
      {
        heading: '4. Cookies and Local Storage',
        paragraphs: [
          'Like most modern websites, JANZ TALES uses cookies and browser local storage to improve visitor experience—for example, remembering your preferred light or dark reading theme and helping deliver faster page loads.',
          'You can choose to disable or clear cookies at any time through your individual browser settings. More detailed information about cookie management is available on your browser provider’s official help pages.',
        ],
      },
      {
        heading: '5. Google AdSense & Third-Party Advertising Cookies',
        paragraphs: [
          'JANZ TALES uses Google AdSense to display advertisements that help keep our educational content free for students. Google is a third-party vendor on our site and uses cookies—including the DoubleClick DART cookie—to serve ads to visitors based on their previous visits to janztales.online and other websites across the Internet.',
          'Third-party ad servers or ad networks use technologies like cookies, JavaScript, or web beacons in their respective advertisements and links that appear on JANZ TALES. They automatically receive your IP address when this occurs to measure advertising effectiveness and personalize ad content. JANZ TALES has no access to or control over the cookies used by third-party advertisers.',
          'Users may opt out of personalized advertising at any time by visiting [Google Ads Settings](https://adssettings.google.com/) or by reviewing the [Google Advertising and Content Network Privacy Policy](https://policies.google.com/technologies/ads). You may also opt out of third-party vendor cookies for personalized advertising by visiting [AboutAds (Digital Advertising Alliance)](https://www.aboutads.info/choices/).',
        ],
      },
      {
        heading: '6. Third-Party Links and Official Portals',
        paragraphs: [
          'Our articles contain direct links to external official websites (such as rssb.rajasthan.gov.in, sso.rajasthan.gov.in, rajeduboard.rajasthan.gov.in, and nta.ac.in) as well as educational tools like janzeducation.online. Our Privacy Policy does not apply to other advertisers or external websites. We advise you to consult the respective privacy policies of those third-party portals for detailed information about their practices.',
        ],
      },
      {
        heading: '7. Data Protection Rights (GDPR & CCPA)',
        paragraphs: [
          'We respect your data protection rights under applicable privacy frameworks including the General Data Protection Regulation (GDPR) and the California Consumer Privacy Act (CCPA). Depending on your jurisdiction, you have the right to:',
        ],
        list: [
          'Request access to any personal information you have voluntarily shared with us via email.',
          'Request correction of inaccurate information or deletion of your correspondence from our inbox.',
          'Request restriction of or object to the processing of your personal data.',
          'Confirm that JANZ TALES does not sell personal consumer data to any third party.',
        ],
      },
      {
        heading: '8. Children’s Privacy',
        paragraphs: [
          'Protecting the privacy of younger students online is especially important to us. JANZ TALES does not knowingly collect any Personal Identifiable Information (PII) from children under the age of 13. If you are a parent or guardian and believe that your child has provided personal information to us via email, please contact us immediately at janztales@gmail.com and we will promptly remove such information from our records.',
        ],
      },
      {
        heading: '9. Policy Updates and Contact Information',
        paragraphs: [
          'We may update this Privacy Policy periodically to reflect changes in our practices, legal requirements, or Google AdSense policies. Any changes will be posted clearly on this page with an updated revision date.',
          'If you have any questions or require additional information about our Privacy Policy, please contact us at janztales@gmail.com.',
        ],
      },
    ],
  },
  terms: {
    id: 'terms',
    kicker: 'Legal & Compliance',
    title: 'Terms & Conditions',
    subtitle:
      'Rules, editorial disclaimers, intellectual property rights, and terms governing the use of JANZ TALES (janztales.online).',
    updatedAt: 'December 2026',
    sections: [
      {
        heading: '1. Acceptance of Terms',
        paragraphs: [
          'Welcome to JANZ TALES (https://janztales.online). By accessing or using this website, you accept and agree to be bound by these Terms & Conditions and our Privacy Policy. If you do not agree with any part of these terms, please discontinue using the website.',
        ],
      },
      {
        heading: '2. Independent Educational Portal Disclaimer',
        paragraphs: [
          'JANZ TALES is a privately operated, independent educational news and information portal. We are NOT a government website and are NOT officially affiliated with, sponsored by, or authorized by the Rajasthan Staff Selection Board (RSSB), Board of Secondary Education Rajasthan (RBSE), National Testing Agency (NTA), Government of Rajasthan, or any other government ministry, university, or recruitment commission.',
          'All official examination names, government portal links, notifications, and question papers referenced on this site remain the property of their respective authorities and are shared strictly for educational awareness, student guidance, and news reporting purposes.',
        ],
      },
      {
        heading: '3. Accuracy of Information & User Responsibility',
        paragraphs: [
          'We make every reasonable effort to ensure that exam dates, application deadlines, shift timings, syllabus details, marking schemes, and result updates published on JANZ TALES are accurate and verified from official releases. However, examination boards may revise schedules, rules, or notices at any time without prior notice.',
          'Accordingly, JANZ TALES does not guarantee absolute completeness or real-time accuracy of every third-party notice. Before submitting any online form, paying an examination fee, or taking any academic or career decision, you must verify all details directly on the concerned department or board’s official website.',
        ],
      },
      {
        heading: '4. Intellectual Property & Permitted Use',
        paragraphs: [
          'Unless otherwise stated, JANZ TALES owns the intellectual property rights for all original Hindi articles, editorial analyses, summary tables, FAQs, and site design published on janztales.online. You may view, read, and print pages for personal, non-commercial educational use subject to the following restrictions:',
        ],
        list: [
          'Do not copy, scrape, or republish full articles or tables from JANZ TALES on another website or app without prior written permission.',
          'Do not sell, rent, or sub-license editorial content from JANZ TALES.',
          'Do not redistribute our original reporting under another brand name or remove copyright attribution.',
        ],
      },
      {
        heading: '5. Acceptable User Conduct',
        paragraphs: [
          'When interacting with JANZ TALES or contacting our team, you agree not to misuse the website by attempting unauthorized access, deploying automated scraping bots that disrupt service, transmitting malicious code, or sending spam or abusive communications.',
        ],
      },
      {
        heading: '6. External Links and Third-Party Advertisements',
        paragraphs: [
          'JANZ TALES provides external links to official government portals and educational resources for reader convenience. We have no control over the uptime, content, or security policies of external websites and assume no responsibility for them.',
          'Advertisements served via Google AdSense or third-party partners may appear across the website. Sponsored or third-party advertisements do not constitute an endorsement by JANZ TALES of the advertised products or services.',
        ],
      },
      {
        heading: '7. Limitation of Liability',
        paragraphs: [
          'To the maximum extent permitted by applicable law, JANZ TALES, its founder, and its contributors shall not be liable for any direct, indirect, incidental, or consequential loss or damages—including missed examination deadlines, application errors, or technical downtime—arising out of your use of or reliance upon information published on this website.',
        ],
      },
      {
        heading: '8. Modifications & Governing Law',
        paragraphs: [
          'We reserve the right to revise or update these Terms & Conditions at any time without prior notice. Continued use of janztales.online after updates are posted constitutes acceptance of the revised terms.',
          'These Terms & Conditions shall be governed by and construed in accordance with the laws of India, with jurisdiction in the state of Rajasthan. For any questions or legal notices, please write to janztales@gmail.com.',
        ],
      },
    ],
  },
};
