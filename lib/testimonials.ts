import { SHOW_TODOS } from "@/lib/site";

/** draft: written for the client to approve. Shows in dev only; remove `draft` once they've said yes. */
export type Testimonial = { id: string; quote: string; name: string; role: string; photo: string; draft?: boolean };

const ALL: Testimonial[] = [
  {
    id: "obalola",
    quote:
      "Ridwan's works have such finesse that bring whatever ideas you conceive to a whole new reality. His works actually open your mind to possibilities.",
    name: "Dr Obalola",
    role: "CEO, Property Logistics Co",
    photo: "/images/people/dr-musab.webp",
  },
  {
    id: "bushroh",
    quote:
      "Ridwan didn't just design a website, he built a digital identity for our brand. He understood our goals perfectly and delivered a site that feels alive and modern.",
    name: "Bushroh Bombabta",
    role: "Founder, Hearthub",
    photo: "/images/people/mrs-bomb.webp",
  },
  {
    id: "sherif",
    quote:
      "Working with Ridwan has been exceptional. His attention to detail and understanding of user experience and business goals make them outstanding problem-solvers.",
    name: "Sherif Akinola",
    role: "Founder & CEO, Propatize",
    photo: "/images/people/sheriff.webp",
  },
  {
    id: "hanif",
    quote:
      "Ridwan completely transformed our online presence. His attention to detail, creativity, and commitment to our success were evident in every step of the process.",
    name: "Hanif Eko",
    role: "Founder, Phoenix Analytica",
    photo: "/images/people/hanif.webp",
  },
  {
    id: "aremu",
    quote:
      "I needed a professional website to showcase my value and experience, and he delivered beyond my expectations. Now my brand looks credible.",
    name: "Aremu Anuolawapo",
    role: "Computational Linguist",
    photo: "/images/people/aremu.webp",
  },
  {
    id: "khadeejah",
    quote:
      "Ridwan understood our vision and turned it into a beautiful, professional website that truly reflects The Ink Tribe. His creativity and attention to detail showed throughout. Highly recommended.",
    name: "Khadeejah Eniife",
    role: "Founder & CEO, The Ink Tribe",
    photo: "/images/people/khadeejah.webp",
  },
  {
    id: "dinoberg",
    quote:
      "Great experience working with Ridwan. He understood our vision and delivered a clean, professional website that perfectly represents our business. I will recommend him.",
    name: "Ogechukwu Martins",
    role: "Technical Director, Dinoberg Technology",
    photo: "/images/people/dinoberg-client.webp",
  },
  {
    id: "native-academy",
    quote:
      "Ridwan is a detailed, excellent and professional web developer. He built a clean, modern website for us at Native Academy and every team member loved it. He pays attention to requests and corrections and delivers on time. I will recommend him anytime.",
    name: "Taofeek Raji",
    role: "Growth & Operations Manager, Native Academy",
    photo: "/images/people/native-academy-client.webp",
  },
];

/** Live testimonials: drafts are left out of production builds. */
export const TESTIMONIALS = ALL.filter((t) => SHOW_TODOS || !t.draft);

export const getTestimonial = (id?: string) => TESTIMONIALS.find((t) => t.id === id);
