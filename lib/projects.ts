/*
  ALL PROJECTS LIVE HERE.
  - Add a project: add an object to PROJECTS.
  - Give it a case study: add a `caseStudy` block (copy one below). Its page appears at /work/<slug> automatically.
  - Text wrapped in **double stars** renders bold.
  - A feature or shot without `image` shows a striped placeholder box with its `label`.
*/

export type Filter = "business" | "startup" | "ecommerce" | "education" | "portfolio";

export type Shot = { label: string; image?: string; alt?: string };

export type CaseStudy = {
  eyebrow: string;
  headline: string;
  headlineAccent: string;
  meta: { label: string; value: string; href?: string; todo?: boolean }[];
  about: string[];
  challengeIntro: string;
  challenges: { title: string; text: string }[];
  challengeNote?: string;
  approach: { tag: string; title: string; text: string }[];
  phoneShots?: { position: "top" | "bottom"; items: Shot[] };
  features: { label: string; title: string; text: string; chips: string[]; shot: Shot }[];
  results: { eyebrow: string; title: string; titleAccent: string; note?: string; items: { value: string; label: string }[] };
  testimonialId?: string;
  next: string;
};

export type Project = {
  slug: string;
  name: string;
  short: string; // one line for cards on Home
  description: string; // longer line for the Work page
  image: string;
  url?: string;
  tags: string[];
  filters: Filter[];
  featured?: boolean; // shows on the homepage
  wide?: boolean; // full-width card on the Work page
  caseStudy?: CaseStudy;
};

const TODO_YEAR = { label: "Year", value: "2026" };

export const PROJECTS: Project[] = [
  {
    slug: "native-academy",
    name: "Native Academy",
    short: "Online African language classes for diaspora kids.",
    description: "A live online school teaching native African languages, starting with Yorùbá, to children growing up abroad. Built to help parents enroll with confidence.",
    image: "/images/work/nativeacada-chair.webp",
    url: "https://www.nativeacada.com/",
    tags: ["Website", "Education"],
    filters: ["education"],
    featured: true,
    caseStudy: {
      eyebrow: "Case study · Education",
      headline: "Helping diaspora parents keep their children's mother tongue",
      headlineAccent: "alive, from anywhere.",
      meta: [
        { label: "Client", value: "Native Academy" },
        { label: "Industry", value: "Online education · languages" },
        { label: "Services", value: "Website design & development" },
        TODO_YEAR,
        { label: "Live site", value: "nativeacada.com ↗", href: "https://www.nativeacada.com/" },
      ],
      about: [
        "Native Academy is a digital school that teaches **native African languages to children in the diaspora** through live, small-group online classes. Its flagship programme is Yorùbá, for learners **aged 3 to 25**, taught by native speakers on UK-friendly schedules.",
        "The website had one job: reach a parent who quietly worries their child is losing the family language, and show them **a real, trustworthy way to fix it.**",
      ],
      challengeIntro:
        "Parents abroad care deeply about heritage, but they're busy, sceptical of online classes and unsure where to start. The site had to turn that worry into an enrolment.",
      challenges: [
        { title: "An emotional decision", text: "This is about identity and family, not just lessons. The tone had to feel personal." },
        { title: "Online doubts", text: "Parents needed proof that live classes are engaging, not another screen-time loop." },
        { title: "Wide age range", text: "Toddlers to young adults all had to see a place for themselves." },
        { title: "Limited spots", text: "Small classes meant every visit should lead clearly to enrolling." },
      ],
      approach: [
        { tag: "Message", title: "Name the worry", text: 'Led with the parent\'s fear and the promise in one line: "Native Languages Flourishing in Foreign Lands."' },
        { tag: "Proof", title: "Facts up front", text: "Put the 6:1 class size, live UK-timezone classes and parent rating right in the hero, before any scrolling." },
        { tag: "Design", title: "Rooted and warm", text: "A deep green palette, a typewriter-style display face and real family photos that feel cultural, not corporate." },
      ],
      features: [
        {
          label: "Homepage",
          title: "A first screen that answers the big questions",
          text: "The hero names the outcome, shows proof in three numbers and offers two paths: save a spot, or watch a free lesson first. A short spoken welcome in Yorùbá, Igbo, Hausa and English greets first-time visitors.",
          chips: ["Messaging", "Hero design", "Trust signals"],
          shot: { label: "Homepage", image: "/images/work/nativeacada-chair.webp", alt: "Native Academy homepage hero on a laptop" },
        },
        {
          label: "Who we are",
          title: "A story parents can believe in",
          text: "\"The place of the first language\" explains why the school exists, backed by three simple values: rooted in culture, community first and purpose driven. Native-speaker tutors are called out clearly.",
          chips: ["Storytelling", "Brand values"],
          shot: { label: "Who we are section", image: "/images/work/cs/native-who.webp", alt: "Native Academy who we are section" },
        },
        {
          label: "Flagship programme",
          title: "Yorùbá classes, explained in a glance",
          text: "The flagship section turns the curriculum into five short promises (live classrooms, cultural context, small classes, age-aligned cohorts and scaffolded pathways), so parents understand exactly what their child will get.",
          chips: ["Programme page", "Content structure"],
          shot: { label: "Live online Yorùbá classes", image: "/images/work/cs/native-classes.webp", alt: "Native Academy Yorùbá classes section" },
        },
        {
          label: "Social proof",
          title: "Parents speaking to parents",
          text: "Testimonials from diaspora families, a why-us section and a short FAQ handle the last doubts, then a closing call to action invites parents to save their child's spot.",
          chips: ["Testimonials", "FAQ", "Conversion"],
          shot: { label: "Testimonials", image: "/images/work/cs/native-trust.webp", alt: "Native Academy testimonials section" },
        },
      ],
      phoneShots: {
        position: "bottom",
        items: [
          { label: "Mobile: home", image: "/images/work/cs/native-m1.webp", alt: "Native Academy mobile homepage" },
          { label: "Mobile: classes", image: "/images/work/cs/native-m2.webp", alt: "Native Academy mobile classes section" },
          { label: "Mobile: testimonials", image: "/images/work/cs/native-m3.webp", alt: "Native Academy mobile testimonials" },
        ],
      },
      results: {
        eyebrow: "Outcome",
        title: "What I",
        titleAccent: "delivered.",
        items: [
          { value: "5", label: "Core pages: home, about, services, media and contact" },
          { value: "4", label: "Languages in the spoken welcome greeting" },
          { value: "4 wks", label: "From kickoff to launch" },
        ],
      },
      testimonialId: "native-academy",
      next: "inktribe",
    },
  },
  {
    slug: "inktribe",
    name: "InkTribe Community",
    short: "A creative ecosystem for writers and brands.",
    description: "A creative ecosystem helping writers and brands grow.",
    image: "/images/work/inktribe-float-light.webp",
    url: "https://theinktribecommunity.com/",
    tags: ["Website", "Community"],
    filters: ["education"],
    featured: true,
    caseStudy: {
      eyebrow: "Case study · Community",
      headline: "Bringing six programmes for writers under one roof that feels",
      headlineAccent: "warm and deeply human.",
      meta: [
        { label: "Client", value: "The Ink Tribe Community" },
        { label: "Industry", value: "Writing community & education" },
        { label: "Services", value: "Website design, information architecture" },
        TODO_YEAR,
        { label: "Live site", value: "theinktribecommunity.com ↗", href: "https://theinktribecommunity.com/" },
      ],
      about: [
        "The Ink Tribe is a creative ecosystem for writers and brands. It runs a **writing community, a learning hub, programmes for schools, writing services for entrepreneurs, a book club and an alumni network**, connecting writers across countries.",
        "It had grown into many things at once. The website needed to show the whole ecosystem **without losing the softness and warmth** that makes people join in the first place.",
      ],
      challengeIntro: "Six offerings, four very different audiences and a brand built on feeling safe. A typical services site would have flattened all of that.",
      challenges: [
        { title: "Many front doors", text: "Writers, learners, schools and businesses each arrive looking for something different." },
        { title: "One clear story", text: "Visitors had to grasp \"creative ecosystem\" in seconds, not after reading six pages." },
        { title: "Keep the warmth", text: "The community is gentle and personal. The site couldn't feel corporate." },
        { title: "Room to grow", text: "New programmes should slot in without a redesign." },
      ],
      approach: [
        { tag: "Structure", title: "One door per audience", text: "The main navigation splits by who you are (writers, learning, school, entrepreneurs), so every visitor finds their path in one click." },
        { tag: "System", title: "Repeatable programme pages", text: "Each programme gets its own page built from the same blocks, so the ecosystem feels connected and is easy to extend." },
        { tag: "Design", title: "Soft, bright and playful", text: "Lilac gradients, rounded shapes and playful 3D objects give the brand a gentle, creative personality." },
      ],
      features: [
        {
          label: "Homepage",
          title: "The whole ecosystem on one screen",
          text: "\"What we do\" lays out all six programmes as friendly cards with a one-line promise and a clear next step, from Writers Haven to Ink Tribe Alumni.",
          chips: ["Information architecture", "Service cards"],
          shot: { label: "What we do section", image: "/images/work/cs/ink-services.webp", alt: "Ink Tribe what we do section with six programme cards" },
        },
        {
          label: "Writers Haven",
          title: "A community page that feels like an invitation",
          text: "The Writers Haven page speaks directly to writers looking for belonging, with real community photos and a single, warm call to join.",
          chips: ["Community", "Landing page"],
          shot: { label: "Writers Haven page", image: "/images/work/cs/ink-haven.webp", alt: "Ink Tribe Writers Haven page" },
        },
        {
          label: "Learning Hub",
          title: "Serious about the craft",
          text: "The Learning Hub shifts tone slightly: clear, direct copy about discipline and direction, leading visitors to explore courses and toolkits.",
          chips: ["Courses", "Messaging"],
          shot: { label: "Learning Hub page", image: "/images/work/cs/ink-learning.webp", alt: "Ink Tribe Learning Hub page" },
        },
      ],
      phoneShots: {
        position: "bottom",
        items: [
          { label: "Mobile: home", image: "/images/work/cs/ink-m1.webp", alt: "Ink Tribe mobile homepage" },
          { label: "Mobile: programmes", image: "/images/work/cs/ink-m2.webp", alt: "Ink Tribe mobile programmes section" },
          { label: "Mobile: schools", image: "/images/work/cs/ink-m3.webp", alt: "Ink Tribe for Schools mobile page" },
        ],
      },
      results: {
        eyebrow: "Outcome",
        title: "What I",
        titleAccent: "delivered.",
        items: [
          { value: "6", label: "Programmes brought together in one ecosystem" },
          { value: "4", label: "Audience paths: writers, learners, schools and brands" },
          { value: "20", label: "New members since launch" },
        ],
      },
      testimonialId: "khadeejah",
      next: "reydoni-tech",
    },
  },
  {
    slug: "reydoni-tech",
    name: "Reydoni Tech",
    short: "An online store for phones, laptops and gadgets.",
    description: "An e-commerce store for phones, laptops, audio and wearables, with honest prices, fast shipping and pay on delivery.",
    image: "/images/work/reydoni-sofa.webp",
    url: "https://reydoni-tech.vercel.app/",
    tags: ["Website", "E-commerce"],
    filters: ["ecommerce"],
    featured: true,
    caseStudy: {
      eyebrow: "Case study · E-commerce",
      headline: "A gadget store that's quick to browse, easy to trust and",
      headlineAccent: "simple to pay for.",
      meta: [
        { label: "Client", value: "Reydoni Tech" },
        { label: "Industry", value: "Consumer electronics retail" },
        { label: "Services", value: "E-commerce website design" },
        { label: "Year", value:"2026" },
        { label: "Live site", value: "reydoni-tech.vercel.app ↗", href: "https://reydoni-tech.vercel.app/" },
      ],
      about: [
        "Reydoni Tech sells **phones, laptops, tablets, audio, wearables and accessories**, picked by people who use them. Its promise is simple: honest prices, fast shipping and **pay on delivery**.",
        "The store needed to feel as sharp as the products it sells, and make buying a phone online feel safe for shoppers who don't want to enter a card.",
      ],
      challengeIntro: "Electronics shoppers compare hard and worry about getting scammed. The store had to win on clarity and trust, not just looks.",
      challenges: [
        { title: "Trust online", text: "Many shoppers hesitate to pay upfront for expensive devices." },
        { title: "Fast browsing", text: "Six categories had to be easy to scan on any screen." },
        { title: "Clear deals", text: "Discounts and prices should be obvious, with no fine print." },
        { title: "After the order", text: "Customers needed to check on their order without calling." },
      ],
      approach: [
        { tag: "Trust", title: "Promises everywhere", text: "Free shipping, pay on delivery and order tracking are repeated in the top bar, on product pages and in the footer." },
        { tag: "Browse", title: "Category first", text: "Category pills sit right under the logo, and a shop-by-category row follows the hero, so shoppers jump straight to what they want." },
        { tag: "Design", title: "Dark and electric", text: "A near-black canvas with an electric lime accent lets product photos glow and makes every button easy to find." },
      ],
      features: [
        {
          label: "Homepage",
          title: "Products front and centre",
          text: "A bold hero with rotating product stories, then category shortcuts, featured deals with clear savings and a \"just landed\" row for new stock.",
          chips: ["Hero", "Merchandising", "Deals"],
          shot: { label: "Featured products", image: "/images/work/cs/rey-featured.webp", alt: "Reydoni Tech featured products section" },
        },
        {
          label: "Product page",
          title: "Everything you need to decide",
          text: "Large product imagery beside price, savings, stock status and delivery promises. Add to cart and buy now sit together, with quantity right above them.",
          chips: ["Product detail", "Conversion"],
          shot: { label: "Product page", image: "/images/work/cs/rey-product.webp", alt: "Reydoni Tech product page for wireless earbuds" },
        },
        {
          label: "Order tracking",
          title: "Peace of mind after checkout",
          text: "Shoppers track any order with just the order number and email, with no account needed. It answers the most common support question before it gets asked.",
          chips: ["Order lookup", "Self-service"],
          shot: { label: "Track your order", image: "/images/work/cs/rey-track.webp", alt: "Reydoni Tech order tracking page" },
        },
      ],
      phoneShots: {
        position: "bottom",
        items: [
          { label: "Mobile: home", image: "/images/work/cs/rey-m1.webp", alt: "Reydoni Tech mobile homepage" },
          { label: "Mobile: shop", image: "/images/work/cs/rey-m2.webp", alt: "Reydoni Tech mobile shop page" },
          { label: "Mobile: product", image: "/images/work/cs/rey-m3.webp", alt: "Reydoni Tech mobile product page" },
        ],
      },
      results: {
        eyebrow: "Outcome",
        title: "What I",
        titleAccent: "delivered.",
        items: [
          { value: "6", label: "Product categories, each one tap away" },
          { value: "0", label: "Cards needed to place an order, thanks to pay on delivery" },
          { value: "4 wks", label: "From kickoff to launch" },
        ],
      },
      next: "dinoberg-tech",
    },
  },
  {
    slug: "dinoberg-tech",
    name: "Dinoberg Tech",
    short: "Tax, financial and oil-and-gas advisory.",
    description: "A premium consulting firm for tax, financial, oil & gas and real estate advisory across Nigeria and Africa.",
    image: "/images/work/dino.webp",
    url: "https://www.dinobergtech.com/",
    tags: ["Website", "Finance"],
    filters: ["business"],
    featured: true,
    caseStudy: {
      eyebrow: "Case study · Consulting",
      headline: "Giving a specialist advisory firm a website that looks as",
      headlineAccent: "experienced as it is.",
      meta: [
        { label: "Client", value: "Dinoberg Technology Ltd" },
        { label: "Industry", value: "Tax, finance & oil and gas advisory" },
        { label: "Services", value: "Website design, messaging" },
        { label: "Year", value: "2026" },
        { label: "Live site", value: "dinobergtech.com ↗", href: "https://www.dinobergtech.com/" },
      ],
      about: [
        "Dinoberg Technology is a Lagos-based consulting firm offering **tax advisory, financial consultancy, oil & gas advisory and real estate development advisory** to businesses, investors and government organisations across Nigeria and Africa.",
        "Its team brings **over 20 years of combined experience**. The website needed to make that depth obvious to senior decision-makers at first glance.",
      ],
      challengeIntro: "Corporate clients judge an advisory firm in seconds. A generic template would have undersold years of technical expertise.",
      challenges: [
        { title: "Instant credibility", text: "Directors and investors expect a premium, established feel." },
        { title: "Technical services", text: "Petroleum tax and financial modelling had to read clearly to non-specialists." },
        { title: "People matter", text: "In advisory work, clients buy the team. Leadership had to be visible." },
        { title: "One goal", text: "Every page should lead toward requesting a consultation." },
      ],
      approach: [
        { tag: "Position", title: "Lead with the outcome", text: '"Strategic Advisory for Sustainable Growth" frames the firm around results, not a list of services.' },
        { tag: "Design", title: "Navy and gold", text: "A deep navy and gold palette with an elegant serif headline gives the firm a confident, premium presence." },
        { tag: "Convert", title: "Consultation everywhere", text: "A gold consultation button lives in the header, the hero and the closing section of every page." },
      ],
      features: [
        {
          label: "Who we are",
          title: "Expertise and trust, stated plainly",
          text: "A short positioning statement sits beside a handshake image and a 20+ years badge, telling visitors who Dinoberg serves and why it can be trusted.",
          chips: ["Positioning", "Trust signals"],
          shot: { label: "Who we are section", image: "/images/work/cs/dino-who.webp", alt: "Dinoberg who we are section" },
        },
        {
          label: "Services",
          title: "Four specialisms, clearly separated",
          text: "Tax, financial, oil & gas and real estate advisory each get a clean card with a one-line summary, leading to a detailed services page.",
          chips: ["Service cards", "Information architecture"],
          shot: { label: "Core services", image: "/images/work/cs/dino-services.webp", alt: "Dinoberg core services section" },
        },
        {
          label: "Leadership",
          title: "Putting faces to the expertise",
          text: "A dedicated leadership page introduces the founder and team with their credentials, so clients know exactly who they'll be working with.",
          chips: ["Team page", "Credibility"],
          shot: { label: "Leadership page", image: "/images/work/cs/dino-team.webp", alt: "Dinoberg leadership page" },
        },
      ],
      phoneShots: {
        position: "bottom",
        items: [
          { label: "Mobile: home", image: "/images/work/cs/dino-m1.webp", alt: "Dinoberg mobile homepage" },
          { label: "Mobile: services", image: "/images/work/cs/dino-m2.webp", alt: "Dinoberg mobile services page" },
          { label: "Mobile: contact", image: "/images/work/cs/dino-m3.webp", alt: "Dinoberg mobile contact page" },
        ],
      },
      results: {
        eyebrow: "Outcome",
        title: "What I",
        titleAccent: "delivered.",
        items: [
          { value: "4", label: "Service lines, each with its own clear story" },
          { value: "5", label: "Pages: home, about, services, leadership and contact" },
          { value: "3 wks", label: "From kickoff to launch" },
        ],
      },
      testimonialId: "dinoberg",
      next: "hearthub",
    },
  },
  {
    slug: "hearthub",
    name: "Hearthub Solutions",
    short: "A calm, trustworthy home for a counselling brand.",
    description: "A counselling brand focused on healing, growth and emotional well-being. Warm, calm and built to earn trust.",
    image: "/images/work/hearthub-hq.webp",
    url: "https://www.hearthubsolutions.org",
    tags: ["Website", "Brand", "Wellness"],
    filters: ["business"],
    caseStudy: {
      eyebrow: "Case study · Wellness",
      headline: "Giving a counselling practice a home that feels",
      headlineAccent: "safe enough to reach out.",
      meta: [
        { label: "Client", value: "Hearthub Solutions" },
        { label: "Industry", value: "Counselling & wellness" },
        { label: "Services", value: "Website, digital identity" },
        { label: "Year", value: "2025"},
        { label: "Live site", value: "hearthubsolutions.org ↗", href: "https://www.hearthubsolutions.org" },
      ],
      about: [
        "Hearthub Solutions offers confidential counselling for **individuals, couples, families and teens**, online and in person. It also runs relationship assessments, events and publishes books on love and healing.",
        "They needed more than a website. They needed a digital identity that tells someone in a hard moment: **you're in the right place, and you're safe here.**",
      ],
      challengeIntro:
        "People looking for counselling are often anxious, private and unsure what kind of help they need. A cold or cluttered site makes them leave before they ever book.",
      challenges: [
        { title: "Build trust fast", text: "Visitors had to feel safe and understood within seconds." },
        { title: "Many offerings", text: "Counselling, assessments, events and books all needed a clear place." },
        { title: "Different visitors", text: "Individuals, couples, parents and teens each look for something different." },
        { title: "One clear next step", text: "Every page should lead gently toward booking a session." },
      ],
      approach: [
        { tag: "Discover", title: "Lead with empathy", text: 'Wrote the message around how visitors feel, not around credentials: "Your space to grow, heal, and thrive."' },
        { tag: "Structure", title: "Sort by situation", text: "Grouped services by who they're for (alone, as a couple, as a family), so people find themselves fast." },
        { tag: "Design", title: "Warm and calm", text: "Soft imagery, generous space and a gentle palette that feel human rather than clinical." },
      ],
      features: [
        {
          label: "Homepage",
          title: "A welcome that lowers the guard",
          text: "The first screen speaks to the visitor's feelings and offers two clear paths: get started, or explore services. Right below, four promises answer the questions people are afraid to ask: confidential, professional, accessible and empathetic.",
          chips: ["Messaging", "Hero design", "Trust signals"],
          shot: { label: "Homepage", image: "/images/work/hearthub-hq.webp", alt: "Hearthub homepage" },
        },
        {
          label: "Services",
          title: "Help that meets people where they are",
          text: "Individual counselling, pre-marital counselling, couples and marriage therapy, and youth support each get a clear card with a one-line promise, so visitors recognise their situation at a glance.",
          chips: ["Information architecture", "Service cards"],
          shot: { label: "Services section", image: "/images/work/cs/hh-services.webp", alt: "Hearthub services section with four counselling cards" },
        },
        {
          label: "Assessments & books",
          title: "New ways to start the journey",
          text: "Attachment, compatibility and personality checks give hesitant visitors a lighter first step than a full session. Books and events sit alongside them as more ways to connect with the brand.",
          chips: ["Conversion", "Product listings"],
          shot: { label: "Assessments section", image: "/images/work/cs/hh-assessments.webp", alt: "Hearthub latest services section with attachment and compatibility checks" },
        },
      ],
      phoneShots: {
        position: "bottom",
        items: [
          { label: "Mobile: home", image: "/images/work/cs/hh-m1.webp", alt: "Hearthub mobile homepage hero" },
          { label: "Mobile: services", image: "/images/work/cs/hh-m2.webp", alt: "Hearthub mobile services section" },
          { label: "Mobile: booking", image: "/images/work/cs/hh-m3.webp", alt: "Hearthub mobile call to book a session" },
        ],
      },
      results: {
        eyebrow: "Results",
        title: "What",
        titleAccent: "changed.",
        items: [
          { value: "+30%", label: "More session enquiries after launch" },
          { value: "10", label: "Bookings in the first 3 month" },
          { value: "4 wks", label: "From kickoff to launch" },
        ],
      },
      testimonialId: "bushroh",
      next: "aremu",
    },
  },
  {
    slug: "aremu",
    name: "Aremu",
    short: "Portfolio for a computational linguist.",
    description: "A portfolio for a computational linguist and cognitive scientist.",
    image: "/images/work/aremu-hq.webp",
    url: "https://aremuanuoluwapo.com/",
    tags: ["Portfolio"],
    filters: ["portfolio"],
    caseStudy: {
      eyebrow: "Case study · Personal portfolio",
      headline: "A research portfolio for a linguist building AI for African languages,",
      headlineAccent: "credible at first glance.",
      meta: [
        { label: "Client", value: "Aremu Anuoluwapo" },
        { label: "Field", value: "Computational linguistics & NLP" },
        { label: "Services", value: "Portfolio website" },
        { label: "Year", value: "2025" },
        { label: "Live site", value: "aremuanuoluwapo.com ↗", href: "https://aremuanuoluwapo.com/" },
      ],
      about: [
        "Aremu Anuoluwapo is a **computational linguist and cognitive scientist** working on language technology for low-resource languages, with a focus on African languages. He leads linguistic data work at Lelapa AI and has co-authored research published at ACL, EMNLP, NAACL and LREC-COLING.",
        "His work lived in conference papers, press features and a CV. He needed **one place** where recruiters, collaborators and conference organisers could see the whole picture and take him seriously in seconds.",
      ],
      challengeIntro:
        "Academic profiles are usually either a plain list of links or a generic template. Neither shows the person behind the research, and both make a long publication record hard to scan.",
      challenges: [
        { title: "A long record", text: "Nearly twenty papers, plus articles, talks and press, needed to be easy to scan." },
        { title: "Two audiences", text: "Researchers want publications; recruiters want skills, roles and a CV." },
        { title: "Personal, not plain", text: "It had to feel like Aremu and his Yorùbá roots, not a faceless template." },
        { title: "Proof of presence", text: "Talks and workshops across Africa and Europe had to be visible, not buried in a CV." },
      ],
      approach: [
        { tag: "Structure", title: "Navigate like a tool", text: "A fixed sidebar splits the site into his story (career, skills, gallery) and his resources (publications, Medium, contact), with Request CV always one click away." },
        { tag: "Identity", title: "Rooted in language", text: "A Yorùbá greeting, “Ẹ káàbọ̀”, opens the site, his name is set in a handwritten signature, and every page closes on a quote about language and culture." },
        { tag: "Design", title: "Dark and focused", text: "A dark, starry canvas with soft cards keeps attention on the work and gives the portfolio a calm, research-lab feel." },
      ],
      features: [
        {
          label: "Homepage",
          title: "Who he is, in one screen",
          text: "The hero states his role plainly (Computational Linguist & Cognitive Scientist) and his focus: language technology for low-resource, African languages. Below, a short bio and his latest press and talks give instant credibility.",
          chips: ["Hero design", "Personal brand", "Messaging"],
          shot: { label: "Homepage", image: "/images/work/aremu-hq.webp", alt: "Aremu portfolio shown on desktop, laptop and phone" },
        },
        {
          label: "Publications",
          title: "A research record that's easy to scan",
          text: "19 academic papers and his public writing sit in two clear groups, Academics and Others, newest first, each with its year and a link to the paper.",
          chips: ["Information architecture", "Content design"],
          shot: { label: "Publications page", image: "/images/work/cs/aremu-publications.webp", alt: "Aremu publications page listing academic papers by year" },
        },
        {
          label: "Skills & interests",
          title: "What recruiters look for, side by side",
          text: "Technical skills (Python, R, SQL, translation and annotation tools) sit next to his research interests, from NLP for low-resource languages to conversational AI design, so a hiring team can match him to a role at a glance.",
          chips: ["Card layout", "Hiring audience"],
          shot: { label: "Skills & Interests page", image: "/images/work/cs/aremu-skills.webp", alt: "Aremu skills and research interests cards" },
        },
        {
          label: "Gallery",
          title: "Proof he's in the room",
          text: "Photos from AfricaNLP, Deep Learning Indaba, LingO at Oxford and more, each captioned with the event and city, show his reach across Africa and Europe.",
          chips: ["Social proof", "Photo gallery"],
          shot: { label: "Gallery page", image: "/images/work/cs/aremu-gallery.webp", alt: "Aremu gallery page with conference photos" },
        },
      ],
      phoneShots: {
        position: "bottom",
        items: [
          { label: "Mobile: home", image: "/images/work/cs/aremu-m1.webp", alt: "Aremu portfolio mobile homepage" },
          { label: "Mobile: publications", image: "/images/work/cs/aremu-m2.webp", alt: "Aremu portfolio mobile publications page" },
          { label: "Mobile: career", image: "/images/work/cs/aremu-m3.webp", alt: "Aremu portfolio mobile linguistic career page" },
        ],
      },
      results: {
        eyebrow: "Outcome",
        title: "What I",
        titleAccent: "delivered.",
        items: [
          { value: "19", label: "Academic papers organised into one scannable list" },
          { value: "6", label: "Conferences across 5 countries in the gallery" },
          { value: "6", label: "Pages: home, career, skills, gallery, publications and contact" },
        ],
      },
      testimonialId: "aremu",
      next: "native-academy",
    },
  },
  {
    slug: "positivus",
    name: "Positivus",
    short: "A marketing agency site.",
    description: "A marketing agency: SEO, PPC and content.",
    image: "/images/work/positivus-hq.webp",
    url: "https://positivusagency.framer.website/",
    tags: ["Website", "Agency"],
    filters: ["business"],
  },
  {
    slug: "yalla-ride",
    name: "Yalla Ride",
    short: "Ride-hailing with rickshaws and EVs.",
    description: "Ride-hailing with rickshaws and EVs, for a greener city.",
    image: "/images/work/yalla-hq.webp",
    url: "https://yalla.ng",
    tags: ["Website", "Mobility"],
    filters: ["startup"],
  },
  {
    slug: "phoenix-analytica",
    name: "Phoenix Analytica",
    short: "Research and ICT consulting, made credible.",
    description: "Analysis, market research and ICT consulting.",
    image: "/images/work/phoenix-hq.webp",
    url: "https://phoenixanalytica.com/",
    tags: ["Website", "Consulting"],
    filters: ["business"],
  },
  {
    slug: "propatize",
    name: "Propatize",
    short: "One platform for residents, property and facility managers.",
    description: "One platform for residents, property managers and facility managers.",
    image: "/images/work/propatize-hq.webp",
    url: "https://propatize.webflow.io",
    tags: ["UI/UX", "Website", "PropTech"],
    filters: ["startup"],
  },
  {
    slug: "medieval",
    name: "Medieval",
    short: "Newspaper-style designer portfolio.",
    description: "A newspaper-inspired portfolio for an unconventional designer.",
    image: "/images/work/medieval-hq.webp",
    url: "https://themedievalportfolio.webflow.io/",
    tags: ["Portfolio", "Concept"],
    filters: ["portfolio"],
  },
  {
    slug: "prince-gadget",
    name: "Prince Gadget",
    short: "Tech gadget e-commerce.",
    description: "A tech gadget e-commerce store.",
    image: "/images/work/prince-gadget-hq.webp",
    url: "https://princegadget.vercel.app/",
    tags: ["E-commerce"],
    filters: ["ecommerce"],
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
export const caseStudySlugs = () => PROJECTS.filter((p) => p.caseStudy).map((p) => p.slug);
/** Where a project card should link: its case study if it has one, else the live site. */
export const projectHref = (p: Project) => (p.caseStudy ? `/work/${p.slug}` : p.url);
