// One place for your contact details and links. Every page reads from here.
export const SITE = {
  name: "Excelia Studio",
  owner: "Ridwan",
  // Live address. Set NEXT_PUBLIC_SITE_URL on your host to override (e.g. while testing on a temporary domain).
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.exceliastudio.com").replace(/\/$/, ""),
  whatsapp: "https://wa.link/ja0uin",
  email: "ridwanslab@gmail.com", // TODO: switch to a studio address (e.g. hello@exceliastudio.com) once it exists
  linkedin: "https://www.linkedin.com/in/ridwan-maruf-52978a157/",
  instagram: "#", // TODO
  x: "#", // TODO
  timezone: "Africa/Lagos", // TODO: change if you're elsewhere
  productPortfolio: "https://ridwanlab.vercel.app", // separate product design portfolio
  location: "Based in Nigeria, working worldwide", // TODO: confirm

  // Who you design for. Shown in the hero and page titles. TODO: sharpen to your real niche.
  niche: "Website design for startups & growing businesses",

  // Your Cal.com / Calendly link. While empty, "Book a call" buttons open WhatsApp instead.
  booking: "https://calendly.com/exceiliastudio/product-design-intro-call-with-ridwan",

  // Thin banner at the very top of every page. Set to null to hide it.
  announcement: { text: "Now booking new projects for January 2027", href: "/contact" } as { text: string; href: string } | null,

  // Public review rating. Stays hidden until you fill it in, so nothing unverified is shown.
  rating: null as null | { score: string; source: string; href: string }, // TODO e.g. { score: "5.0", source: "Google", href: "https://g.page/..." }
};

/** In dev, ✎ placeholders show so you can find them. In production they are hidden. */
export const SHOW_TODOS = process.env.NODE_ENV !== "production";

/** Social links that are filled in (skips "#" placeholders). */
export const SOCIALS = [
  { label: "LinkedIn", href: SITE.linkedin },
  { label: "Instagram", href: SITE.instagram },
  { label: "X", href: SITE.x },
].filter((s) => s.href.startsWith("http"));

/** Where "Book a call" buttons go. */
export const bookingHref = () => SITE.booking || SITE.whatsapp;

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
];

/** Product design work shown under service 02. Each card links to its case study on the product portfolio. */
export const PRODUCT_WORK = [
  { title: "Yalla", meta: "Fintech · iOS & Android", text: "A halal savings and investment app for Nigeria. Users deposited ₦5M.", slug: "yalla", img: "/images/work/product/yalla.webp" },
  { title: "Propatize", meta: "Proptech · Web & mobile", text: "One platform for estate managers, residents and the gate between them.", slug: "propatize", img: "/images/work/product/propatize.webp" },
  { title: "Carbiz", meta: "Automotive marketplace", text: "An automotive marketplace across three connected platforms.", slug: "carbiz", img: "/images/work/product/carbiz.webp" },
];

export const ALL_PAGES = [...NAV, { href: "/contact", label: "Contact" }];
