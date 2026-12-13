export const links = {
  cv: 'https://resume.hauuuse.uk/jamie/jamie-m-sims',
  github: 'https://github.com/SimsJM',
  linkedin: 'https://www.linkedin.com/in/jamie-sims/',
};

// Role descriptions describe the role only: no metrics, team sizes or customer names (ADR-004).
export const career = [
  { company: 'Checkout.com', caption: 'Staff Product Manager, then Group Product Manager · 2023 to now',
    text: 'I joined to lead Issuing Finance, took it to general availability and built out our Processor Only capability. After a short stint on Pay to Bank, I moved across to lead the Platforms launch.' },
  { company: 'Thought Machine', caption: 'Senior Product Manager · 2022 to 2023',
    text: 'I built out card processing for Vault Payments, taking it from scheme certification to go-to-market and landing its first pilot customer.' },
  { company: 'Thredd', caption: 'Product Manager, Developer Experience · 2020 to 2022',
    text: 'I rebuilt the developer portal and sandbox, and shaped the first REST APIs for card issuing.' },
  { company: 'Yapily', caption: 'Product Manager · 2019 to 2020',
    text: "I led the rebuild of the Yapily dashboard, alongside the company's first machine learning products." },
  { company: 'Bud Financial', caption: 'Technical Delivery Manager · 2019',
    text: "Proofs of concept for a Tier 1 bank and an investment client, built on Bud's enrichment API." },
  { company: 'ANDigital', caption: 'Senior Product Consultant · 2017 to 2019',
    text: 'I designed the identity and access strategy for a large insurer, including a new way for its customers to sign in.' },
  { company: 'KPMG UK', caption: 'Product Analyst, Graduate Programme · 2014 to 2017',
    text: 'Where it started. Before that, Psychology and Philosophy at the University of Nottingham.' },
];

// Shown after the career rows.
export const outside = {
  heading: 'Outside work',
  caption: 'Homelab',
  text: 'I run a Proxmox cluster at home with about sixty services on it. It handles the house (Home Assistant, Frigate on the cameras, local voice models), runs my AI experiments on Ollama, and hosts the CV linked above.',
};

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
