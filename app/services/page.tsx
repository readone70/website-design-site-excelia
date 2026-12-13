import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/ui";
import { ADDONS, PACKAGES, PRICING_TODO } from "@/lib/pricing";
import { PRODUCT_WORK, SHOW_TODOS, SITE, bookingHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services: website design, UI/UX and brand identity",
  description: "Website design, UI/UX and brand identity from Excelia Studio, plus how a project works and answers to common questions.",
};

const SERVICES = [
  { id: "web", n: "01", title: "Website design", text: "Conversion-focused websites that match your brand, work on every device and are easy to update without tech stress.", items: ["Strategy & sitemap", "UX wireframes", "Visual design", "Responsive build (Webflow, Framer or code)", "SEO foundations", "CMS setup & handover"] },
  { id: "product", n: "02", title: "UI/UX & product", text: "Interfaces for apps and platforms that people understand at first glance, from user flows to developer-ready design systems.", items: ["User flows", "Interactive prototypes", "Design systems", "Dashboards", "Mobile apps", "Developer handoff"] },
  { id: "brand", n: "03", title: "Brand identity", text: "Visuals and messaging that match who you are, so your business looks consistent and credible everywhere it shows up.", items: ["Logo design", "Color & typography", "Brand guidelines", "Social templates", "Pitch decks", "Brand voice"] },
];

const STEPS = [
  { n: 1, when: "Week 1", title: "Discovery call", text: "We dig into your business, audience and goals, then agree on the best solution for your needs and budget." },
  { n: 2, when: "Weeks 2 – 4", title: "Design & build", text: "Wireframes, then visual design, then the build. You review at each checkpoint, so nothing comes as a surprise." },
  { n: 3, when: "Launch +", title: "Deliver", text: "A smooth rollout of your live site, design system or brand, plus a handover so you can run it with confidence." },
];

const FAQ = [
  { q: "How long does a project usually take?", a: "Most websites take 2 to 6 weeks, depending on the number of pages and features. You'll get a clear timeline after our discovery call." },
  { q: "Will I be involved in the process?", a: "Yes. You review at every checkpoint: strategy, wireframes, design and build. You'll talk to me directly, never through a middleman." },
  { q: "Do you provide revisions if I'm not happy with the first draft?", a: "Yes. Each stage includes revision rounds, and we refine until the design feels right and does its job." },
  { q: "What happens after the project is completed?", a: "You get a handover walkthrough so you can update content yourself. Ongoing support and maintenance are available if you'd like me to stay on." },
  { q: "How much does a project cost?", a: "See the starting prices above. Every project gets a fixed quote after a short discovery call, so there are no surprises later." },
];

export default function Services() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <Eyebrow>Services</Eyebrow>
          <h1 className="rv">Designed to <span className="accent">perform.</span></h1>
          <p className="lead rv">Everything you need for a website that looks beautiful, performs well and converts. Pick one service, or bring me in for all three.</p>
        </div>
      </section>

      <section style={{ paddingBottom: "clamp(60px,8vw,120px)" }}>
        <div className="wrap">
          {SERVICES.map((s) => (
            <div key={s.id} className="svc-detail rv" id={s.id}>
              <div><span className="n">{s.n}</span><h2>{s.title}</h2></div>
              <div>
                <p>{s.text}</p>
                <ul className="deliv">{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
                {s.id === "product" && (
                  <div className="pw">
                    <div className="pw-head">
                      <span className="mono">Selected product work</span>
                      <a className="link" href={SITE.productPortfolio} target="_blank" rel="noopener">Full product portfolio ↗</a>
                    </div>
                    <div className="pw-grid">
                      {PRODUCT_WORK.map((w) => (
                        <a key={w.slug} className="pw-card" href={`${SITE.productPortfolio}/work/${w.slug}`} target="_blank" rel="noopener">
                          <div className="pw-media"><Image src={w.img} alt={`${w.title} product design`} fill quality={90} sizes="(max-width:800px) 100vw, 260px" /></div>
                          <span className="pw-meta">{w.meta}</span>
                          <h3>{w.title} <span className="arr">↗</span></h3>
                          <p>{w.text}</p>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="sec" id="pricing" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div><Eyebrow>Pricing</Eyebrow><h2 className="h2 rv">{PRICING_TODO && !SHOW_TODOS ? <>Simple, fixed <span className="accent">quotes.</span></> : <>Clear starting <span className="accent">prices.</span></>}</h2></div>
            <p className="rv">
              Every project gets a fixed quote after a free discovery call. {PRICING_TODO && !SHOW_TODOS ? "Here\u2019s what each package includes." : "These are the starting points."}
            </p>
          </div>
          <div className="pricing">
            {PACKAGES.map((p) => (
              <div key={p.name} className={`plan rv${p.popular ? " popular" : ""}`}>
                {p.popular && <span className="pop">Most popular</span>}
                <h3>{p.name}</h3>
                <div className="price">{PRICING_TODO && !SHOW_TODOS ? "Custom quote" : p.price}</div>
                <p className="for">{p.for}</p>
                <span className="time">{p.time}</span>
                <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
                <a className={`btn ${p.popular ? "btn-accent" : "btn-line"}`} href={bookingHref()} target="_blank" rel="noopener">Book a call <span className="arr">→</span></a>
              </div>
            ))}
          </div>
          <div className="addons rv">
            <span className="mono">Add-ons</span>
            {ADDONS.map((a) => <span key={a.name} className="a">{a.name}{!(PRICING_TODO && !SHOW_TODOS) && <b>{a.price}</b>}</span>)}
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div><Eyebrow>Process</Eyebrow><h2 className="h2 rv">How we&apos;ll <span className="accent">work.</span></h2></div>
            <p className="rv">Three clear stages. You always know what&apos;s happening, what&apos;s next and when it lands.</p>
          </div>
          <div className="steps">
            {STEPS.map((s) => (
              <div key={s.n} className="step rv"><span className="big">{s.n}</span><span className="wk">{s.when}</span><h3>{s.title}</h3><p>{s.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div><Eyebrow>Two ways to work together</Eyebrow><h2 className="h2 rv">Studio or <span className="accent">teammate.</span></h2></div>
            <p className="rv">Bring me in to own your website end to end, or add me to your team as a designer who ships.</p>
          </div>
          <div className="paths">
            <div className="path rv">
              <span className="mono eyebrow">For businesses &amp; founders</span>
              <h3>Hire the studio</h3>
              <p>A website that looks premium, loads fast and turns visitors into customers, designed and launched for you.</p>
              <ul>
                <li><span>Website design &amp; build</span><span>Code · Framer · Webflow</span></li>
                <li><span>UI/UX for apps</span><span>Figma → dev-ready</span></li>
                <li><span>Brand identity</span><span>Logo · system · voice</span></li>
                <li><span>Typical timeline</span><span>2 – 6 weeks</span></li>
              </ul>
              <a className="btn btn-accent magnetic" href={bookingHref()} target="_blank" rel="noopener">Book a call <span className="arr">→</span></a>
            </div>
            <div className="path dark rv">
              <span className="mono eyebrow">For hiring managers &amp; teams</span>
              <h3>Hire the designer</h3>
              <p>A product-minded website designer who has run whole projects with real clients, from discovery to launch.</p>
              <ul>
                <li><span>Role</span><span>Web / Product / UI Designer</span></li>
                <li><span>Product work</span><a className="link" href={SITE.productPortfolio} target="_blank" rel="noopener">ridwanlab.vercel.app ↗</a></li>
                <li><span>Strengths</span><span>Conversion UX · visual craft</span></li>
                <li><span>Works in</span><span>Figma · Webflow · Framer</span></li>
                <li><span>Availability</span><span>Full-time · contract · remote</span></li>
              </ul>
              <Link className="btn btn-line"  href={bookingHref()}>Book a call <span className="arr">→</span></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap faq-grid">
          <div><Eyebrow>FAQ</Eyebrow><h2 className="h2 rv" style={{ marginTop: 16 }}>Got <span className="accent">questions?</span></h2></div>
          <div className="faq rv">
            {FAQ.map((f, i) => (
              <details key={f.q} open={i === 0}><summary>{f.q}<i>+</i></summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
