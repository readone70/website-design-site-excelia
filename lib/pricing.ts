/*
  Starting prices shown on /services#pricing.
  Prices are live. Set PRICING_TODO to true to show "Custom quote" instead.
*/
export const PRICING_TODO = false; // set to true to hide prices behind "Custom quote"

export const PACKAGES = [
  {
    name: "Launch page",
    price: "From $850",
    for: "A single, high-converting page to launch a product, offer or campaign.",
    time: "1 – 2 weeks",
    items: ["Strategy & copy direction", "One-page design", "Responsive build", "Contact or lead form", "Basic SEO setup"],
  },
  {
    name: "Business website",
    price: "From $1,500",
    for: "A complete website that makes your business look credible and brings in enquiries.",
    time: "3 – 6 weeks",
    items: ["Up to 6 pages", "Sitemap & UX wireframes", "Custom visual design", "CMS you can edit yourself", "SEO foundations", "Handover walkthrough"],
    popular: true,
  },
  {
    name: "Product / UI design",
    price: "From $1,500",
    for: "App or platform design, from user flows to a developer-ready design system.",
    time: "Scoped per project",
    items: ["User flows", "Wireframes & prototypes", "UI design", "Design system", "Developer handoff"],
  },
];

export const ADDONS = [
  { name: "Brand identity", price: "From $500" },
  { name: "Extra page", price: "From $100" },
  { name: "Monthly care & updates", price: "From $100 / mo" },
];
