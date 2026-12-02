// All prices are tentative. Change them here and the Pricing page updates itself.
export const PACKAGES = [
  {
    name: 'Starter', tamil: 'தொடக்கம்', setup: 4999, monthly: 1999,
    points: ['One core WhatsApp chatbot flow', 'Welcome message and FAQ automation', 'Basic lead capture form', 'Basic enquiry routing', 'Initial testing and launch', 'Monthly health check and minor updates'],
  },
  {
    name: 'Growth', tamil: 'வளர்ச்சி', setup: 7999, monthly: 3499,
    points: ['Everything in Starter', 'Multiple chatbot flows and lead questions', 'Lead qualification and categorisation', 'Automated follow-up workflow', 'One supported integration, if available', 'Monthly campaign assistance', 'Monthly performance summary'],
  },
  {
    name: 'Advanced', tamil: 'விரிவு', setup: 14999, monthly: 5999,
    points: ['Everything in Growth', 'Appointment and booking workflow setup', 'Advanced lead routing and pipeline workflow', 'Multiple supported integrations, subject to scope', 'Campaign planning and execution help', 'Priority support and workflow optimisation'],
  },
];

// Third-party prices. Confirm them on gallabox.com before quoting.
export const PLATFORM_PLANS = [
  { name: 'Basic', perMonth: 2399, perYear: 28788 },
  { name: 'Essential', perMonth: 5599, perYear: 67188 },
  { name: 'Advanced', perMonth: 13599, perYear: 163188 },
];

// Illustration: Growth package with the Gallabox Essential plan.
export const EXAMPLE = { packageName: 'Growth', platformName: 'Essential' };

export const CHARGES = [
  { title: 'Thuvo setup fee', text: 'Paid once, when the project is approved and before work begins.' },
  { title: 'Thuvo monthly fee', text: 'Paid monthly for agreed maintenance, support, campaign help and workflow improvements.' },
  { title: 'Gallabox subscription', text: 'Paid yearly, preferably by you directly to Gallabox in your own account.' },
  { title: 'Usage and third-party charges', text: 'WhatsApp or Meta conversation and template charges, AI credits, extra channels or users, integrations and taxes are separate unless your written quotation includes them.' },
];

export const TERMS = [
  'Your Gallabox account and WhatsApp Business assets should ideally be owned by you. Thuvo receives the access needed to set up and manage the agreed service.',
  'You provide accurate business information, approved message content, access and timely approvals.',
  'Marketing messages are sent only to customers who have opted in. All messaging must follow WhatsApp and Meta policies and applicable laws.',
  'Platform subscriptions, usage charges, AI credits, third-party tools, add-ons and taxes are not part of Thuvo fees unless the quotation says so.',
  'Features depend on your Gallabox plan, account setup and supported integrations. Some workflows need third-party services or custom development.',
  'The monthly fee covers the services in your package. New workflows, major redesigns, custom API work and out-of-scope requests may cost extra.',
  'Annual platform subscriptions follow Gallabox’s own billing, cancellation and refund terms. The Thuvo monthly service is billed separately.',
];

export const rupees = (n) => '₹' + n.toLocaleString('en-IN');
