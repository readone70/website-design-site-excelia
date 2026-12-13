import type { Metadata } from "next";
import Image from "next/image";
import { Eyebrow } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Ridwan",
  description: "Ridwan is the website and product designer behind Excelia Studio. Experience, skills and how he works.",
};

const PRINCIPLES = [
  { n: "01", title: "Strategy first", text: "Every layout decision traces back to a goal: trust, leads or sales. No templates, no guesswork." },
  { n: "02", title: "Straight talk", text: "Clear timelines, honest feedback and no disappearing acts. You always know where things stand." },
  { n: "03", title: "Built to last", text: "Fast, responsive sites you can update yourself, without calling a developer for every change." },
];

const EXPERIENCE = [
  { when: "2024 — Now", title: "Founder & Lead Designer", org: "Excelia Studio", text: "I run a one-designer studio delivering websites, product UI and brand identities for startups and SMEs in fintech, proptech, mobility, wellness and consulting.", chips: ["Client management", "Web design", "UI/UX", "Webflow", "Framer"] },
  { when: "Highlight", title: "Propatize", org: "Product UI/UX", text: "Designed a property-management platform for three user types (residents, property managers and facility managers), each with its own flows.", chips: ["Multi-role UX", "Dashboard", "Webflow"] },
];

const SKILLS = [
  { h: "Design", items: ["Web & landing pages", "UI/UX & prototyping", "Design systems", "Brand identity"] },
  { h: "Tools", items: ["Figma", "Webflow", "Framer", "HTML / CSS"] },
  { h: "Ways of working", items: ["Discovery & strategy", "Client communication", "Dev handoff", "Shipping on time"] },
];

export default function About() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <Eyebrow>About</Eyebrow>
          <h1 className="rv">Hi, I&apos;m <span className="accent">{SITE.owner}.</span></h1>
          <p className="lead rv">A website and product designer, and the founder of Excelia Studio. I help founders look credible online, and I help teams ship interfaces people love to use.</p>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 20 }}>
        <div className="wrap intro-split">
          <div className="portrait rv">
            <Image src="/images/ridwan.png" alt="Portrait of Ridwan" fill quality={90} sizes="(max-width: 900px) 440px, 40vw" />
            <div className="portrait-badge"><span className="dot" /> {SITE.location}</div>
          </div>
          <div>
            <Eyebrow>My story</Eyebrow>
            <h2 className="rv" style={{ marginTop: 20 }}>Excelia isn&apos;t a big agency. <span className="accent">It&apos;s me</span>, and that&apos;s the point.</h2>
            <p className="lead rv">I started Excelia Studio to give founders what I wished more agencies offered: a designer who really cares about their business, talks straight, and sweats the small details others skip.</p>
            <p className="lead rv">Every project begins with a question: <strong>what does this website need to do for the business?</strong> Trust, leads, sales. Everything I design traces back to that answer, and I bring the same standards when I work inside a product team.</p>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head"><div><Eyebrow>How I work</Eyebrow><h2 className="h2 rv">Three <span className="accent">principles.</span></h2></div></div>
          <div className="principles">
            {PRINCIPLES.map((p) => <div key={p.n} className="rv"><i>{p.n}</i><b>{p.title}</b><p>{p.text}</p></div>)}
          </div>
        </div>
      </section>

      <section className="sec" id="experience" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="hire-grid">
            <div className="hire-side">
              <Eyebrow>For hiring teams</Eyebrow>
              <h2 className="rv" style={{ marginTop: 16 }}>Experience &amp; <span className="accent">craft.</span></h2>
              <p className="rv">I&apos;ve run client projects end to end: scoping, stakeholder calls, design, build and launch. I&apos;d bring that ownership to your team.</p>
              <div className="hero-ctas rv" style={{ marginTop: 0 }}>
                <a className="btn btn-accent magnetic" href={SITE.linkedin} target="_blank" rel="noopener">View my LinkedIn <span className="arr">↗</span></a>
                <a className="btn btn-line" href="/contact">Get in touch</a>
              </div>
            </div>
            <div>
              <ul className="exp">
                {EXPERIENCE.map((e) => (
                  <li key={e.title} className="rv">
                    <span className="when">{e.when}</span>
                    <div>
                      <h4>{e.title} <span>· {e.org}</span></h4>
                      <p>{e.text}</p>
                      <div className="chips">{e.chips.map((c) => <span key={c}>{c}</span>)}</div>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="skills rv">
                {SKILLS.map((s) => <div key={s.h}><h5>{s.h}</h5><ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul></div>)}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
