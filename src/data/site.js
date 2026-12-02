// Edit your contact details here.
export const CONTACT = {
  phoneDisplay: '+91 74184 81305',
  phoneHref: 'tel:+917418481305',
  whatsapp: '917418481305',
  email: 'hello@thuvo.in',
  instagramHandle: 'thuvo.in',
  instagramUrl: 'https://www.instagram.com/thuvo.in/',
  // Paste your LinkedIn page address here. While empty, the site shows "coming soon".
  linkedinUrl: '',
};

export const whatsappLink = (text) =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;

export const HELLO_MESSAGE = 'Vanakkam Thuvo, I would like to know about WhatsApp automation for my business.';

// Tamil wording: please have a native Tamil-speaking business owner check it.
export const NAV = [
  { path: '/', label: 'Home', tamil: 'முகப்பு' },
  { path: '/about', label: 'About', tamil: 'எங்களைப் பற்றி' },
  { path: '/services', label: 'Services', tamil: 'சேவைகள்' },
  { path: '/pricing', label: 'Pricing', tamil: 'கட்டணம்' },
  { path: '/contact', label: 'Contact', tamil: 'தொடர்பு' },
];

export const PILLARS = [
  { title: 'Respond', tamil: 'பதில்', text: 'Automated replies and answers to common questions, so an enquiry is greeted when it arrives.' },
  { title: 'Capture', tamil: 'பதிவு', text: 'Names, contact details and requirements collected and organised as leads.' },
  { title: 'Follow up', tamil: 'தொடர்தல்', text: 'Reminders and campaigns that bring interested customers to the next step.' },
];

export const SERVICES = [
  {
    title: 'WhatsApp chatbot automation', tamil: 'உடனடி பதில்',
    summary: 'Welcome messages, instant replies and guided menus.',
    points: ['Automated welcome messages and instant replies', 'Frequently asked questions and guided menu flows', 'Product, service and pricing information', 'Routing enquiries to the right person or team'],
  },
  {
    title: 'Lead generation and management', tamil: 'வாடிக்கையாளர் பதிவு',
    summary: 'Collect, qualify and organise every potential customer.',
    points: ['Capture customer names and contact details', 'Collect requirements through structured chat questions', 'Qualify and organise potential leads', 'Send enquiries to the right team and support follow-up'],
  },
  {
    title: 'Appointment and booking workflows', tamil: 'முன்பதிவு',
    summary: 'Take booking requests and send confirmations and reminders.',
    points: ['Collect appointment and booking requests', 'Share service and timing information', 'Send booking confirmations and reminders', 'Support rescheduling and cancellation requests'],
  },
  {
    title: 'Customer follow-up automation', tamil: 'தொடர் நினைவூட்டல்',
    summary: 'Return to interested customers before they forget you.',
    points: ['Follow up with interested customers', 'Remind customers about pending enquiries', 'Send renewal reminders and feedback requests', 'Re-engage customers who have opted in'],
  },
  {
    title: 'WhatsApp campaigns', tamil: 'அறிவிப்புகள்',
    summary: 'Festival, seasonal and new-product announcements.',
    points: ['Promotional, festival and seasonal campaigns', 'New product and service announcements', 'Customer segmentation for relevant messages', 'Campaign activity and response reporting where available'],
  },
  {
    title: 'Integrations and business workflows', tamil: 'இணைப்புகள்',
    summary: 'Connect your sheets, CRM and website forms.',
    points: ['Connect supported CRM tools and Google Sheets', 'Connect website enquiry forms and lead capture', 'Synchronise lead data where supported', 'Internal notifications and API-based workflows where available'],
  },
];

export const STEPS = [
  { numeral: '௧', title: 'Understand', tamil: 'புரிதல்', text: 'We learn about your business, customer enquiries and current workflow.' },
  { numeral: '௨', title: 'Plan', tamil: 'திட்டம்', text: 'We recommend a practical flow and confirm the scope, platform plan and costs.' },
  { numeral: '௩', title: 'Build and test', tamil: 'உருவாக்கம்', text: 'We set up the agreed workflows and test them with your team.' },
  { numeral: '௪', title: 'Launch', tamil: 'துவக்கம்', text: 'After your approval, the automation goes live.' },
  { numeral: '௫', title: 'Manage and improve', tamil: 'பராமரிப்பு', text: 'We support you and make agreed improvements under your monthly package.' },
];

// Thirukkural couplets in Tamil, with plain English renderings written for this site.
export const KURALS = {
  delay: { number: 672, lines: ['தூங்குக தூங்கிச் செயற்பால தூங்கற்க', 'தூங்காது செய்யும் வினை.'], meaning: 'Wait on what can wait. Never delay the work that cannot.' },
  messenger: { number: 682, lines: ['அன்பறிவு ஆராய்ந்த சொல்வன்மை தூதுரைப்பார்க்கு', 'இன்றி யமையாத மூன்று.'], meaning: 'Care, knowledge and well-chosen words: a messenger cannot do without these three.' },
  trust: { number: 517, lines: ['இதனை இதனால் இவன்முடிக்கும் என்றாய்ந்து', 'அதனை அவன்கண் விடல்.'], meaning: 'Judge who can do this work, and by what means. Then leave it in their hands.' },
  words: { number: 100, lines: ['இனிய உளவாக இன்னாத கூறல்', 'கனிஇருப்பக் காய்கவர்ந் தற்று.'], meaning: 'Using harsh words when kind ones are at hand is like picking unripe fruit when ripe fruit is there.' },
};
