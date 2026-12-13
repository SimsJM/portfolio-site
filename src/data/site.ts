export const links = {
  cv: 'https://resume.hauuuse.uk/jamie/jamie-m-sims',
  github: 'https://github.com/SimsJM',
  linkedin: 'https://www.linkedin.com/in/jamie-sims/',
};

// Role descriptions describe the role only: no metrics, team sizes or customer names (ADR-004).
export const career = [
  { company: 'Checkout.com', caption: 'Staff Product Manager, then Group Product Manager · 2023 to now',
    // Career text is rendered as HTML so a role can carry an inline link; keep it to <a class="ext"> only.
    text: 'I lead the Account &amp; Identity group. Before that I led Checkout’s <a class="ext" href="https://www.checkout.com/newsroom/checkout-com-records-triple-digit-us-growth-and-launches-new-products-to-support-merchants-across-north-america" rel="noopener" target="_blank">Platforms launch</a>, and before that the Pay to Bank group, building US payment rails. I joined to lead Issuing Finance, where I took the Issuing product to general availability and designed our Processor Only product.' },
  { company: 'Thought Machine', caption: 'Senior Product Manager · 2022 to 2023',
    text: "I led card processing for Vault Payments, Thought Machine's payments engine, from scheme certification to go-to-market and its first pilot customer." },
  { company: 'Thredd', caption: 'Product Manager, Developer Experience · 2020 to 2022',
    text: 'I rebuilt the developer portal and sandbox, and shaped the first REST APIs for card issuing.' },
  { company: 'Yapily', caption: 'Product Manager · 2019 to 2020',
    text: "I led the rebuild of the Yapily dashboard and the company's first machine learning products." },
  { company: 'Bud Financial', caption: 'Technical Delivery Manager · 2019',
    text: "I ran proofs of concept for a Tier 1 bank and an investment client, built on Bud's enrichment API." },
  { company: 'ANDigital and KPMG UK', caption: 'Product consulting · 2014 to 2019',
    text: "Consulting roles, first on KPMG's graduate programme and then at ANDigital, where I designed the identity and access strategy for a large insurer. Before that, Psychology and Philosophy at the University of Nottingham." },
];

// Shown after the career rows.
export const outside = {
  heading: 'Outside work',
  caption: 'Homelab',
  text: 'I run a Proxmox cluster at home with about sixty services on it. It handles the house (Home Assistant, Frigate on the cameras, local voice models), runs my AI experiments on Ollama, and hosts the CV linked above.',
};

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
