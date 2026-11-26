export const links = {
  cv: 'https://resume.hauuuse.uk/jamie/jamie-m-sims',
  github: 'https://github.com/SimsJM',
  linkedin: 'https://www.linkedin.com/in/jamie-sims/',
};

// Role descriptions describe the role only: no metrics, team sizes or customer names (ADR-004).
export const career = [
  { company: 'Checkout.com', caption: 'Staff Product Manager, then Group Product Manager · 2023 to now',
    text: 'Issuing, then Bank Payouts and Platforms. I went from owning a product to leading a product group, with its roadmap, pricing and commercial direction. I also covered as interim Product Director for Issuing.' },
  { company: 'Thought Machine', caption: 'Senior Product Manager · 2022 to 2023',
    text: 'Card processing for Vault Payments. As acting Head of Product I took it from scheme certification to go-to-market, and helped grow the PM team.' },
  { company: 'Thredd', caption: 'Product Manager, Developer Experience · 2020 to 2022',
    text: 'The developer portal, the sandbox and the first REST APIs for card issuing.' },
  { company: 'Yapily', caption: 'Product Manager · 2019 to 2020',
    text: "Open Banking. I led the roadmap for User Applications and the company's first machine learning products." },
  { company: 'Bud Financial', caption: 'Technical Delivery Manager · 2019',
    text: "Proofs of concept for a Tier 1 bank and an investment client, built on Bud's enrichment API." },
  { company: 'ANDigital', caption: 'Senior Product Consultant · 2017 to 2019',
    text: 'Identity and access strategy for a large insurer.' },
  { company: 'KPMG UK', caption: 'Product Analyst, Graduate Programme · 2014 to 2017',
    text: 'Where it started. Before that, Psychology and Philosophy at the University of Nottingham.' },
];

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
