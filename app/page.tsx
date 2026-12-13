import Link from "next/link";
import Image from "next/image";
import HomeHero from "@/components/HomeHero";
import Testimonials from "@/components/Testimonials";
import { Eyebrow, ProjectCard } from "@/components/ui";
import { PROJECTS } from "@/lib/projects";
import { SITE } from "@/lib/site";
import { TESTIMONIALS } from "@/lib/testimonials";

const CLIENTS = ["Native Academy", "InkTribe", "Reydoni Tech", "Dinoberg Tech", "Hearthub", "Aremu", "Positivus", "Yalla Ride", "Phoenix Analytica", "Propatize", "Medieval", "Prince Gadget"];
const SERVICES = [
  { n: "01", id: "web", title: "Website design", text: "Conversion-focused sites that load fast and are easy to update." },
  { n: "02", id: "product", title: "UI/UX & product", text: "Apps and platforms people understand at first glance." },
  { n: "03", id: "brand", title: "Brand identity", text: "A consistent, credible look everywhere you show up." },
];

export default function Home() {
  const featured = PROJECTS.filter((p) => p.featured);
  return (
    <>
      <HomeHero />

      {/* PROOF: real client faces; the rating only shows once SITE.rating is filled in */}
      <div className="wrap">
        <div className="proof rv">
          <div className="faces">
            {TESTIMONIALS.map((t) => <Image key={t.id} src={t.photo} alt={t.name} width={40} height={40} />)}
          </div>
          <p>Trusted by founders at <b>Hearthub</b>, <b>Propatize</b>, <b>Phoenix Analytica</b><br />and more. <a href="#kind-words" className="link" style={{ fontSize: 14 }}>Read what they say</a></p>
          {SITE.rating && (
            <>
              <span className="sep" />
              <a className="rating" href={SITE.rating.href} target="_blank" rel="noopener">
                <span className="stars">★★★★★</span> {SITE.rating.score} on {SITE.rating.source}
              </a>
            </>
          )}
        </div>
      </div>

      <div className="marquee" aria-label="Clients">
        <div className="marquee-track">
          {[...CLIENTS, ...CLIENTS].map((c, i) => (
            <span key={i} aria-hidden={i >= CLIENTS.length || undefined}>{c}</span>
          ))}
        </div>
      </div>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <Eyebrow>Selected work</Eyebrow>
              <h2 className="h2 rv">Work that <span className="accent">works.</span></h2>
            </div>
            <Link className="btn btn-line rv" href="/work">All {PROJECTS.length} projects <span className="arr">→</span></Link>
          </div>
          <div className="work-grid">
            {featured.map((p) => <ProjectCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>

      <div className="wrap">
        <hr className="rule" />
        <div className="stats">
          <div className="stat rv"><b data-count={PROJECTS.length}>{PROJECTS.length}</b><p>Live websites designed, built &amp; shipped</p></div>
          <div className="stat rv"><b data-count="8">8</b><p>Industries, from fintech to wellness</p></div>
          <div className="stat rv"><b data-count="3">3</b><p>Disciplines: web, UI/UX, brand</p></div>
          <div className="stat rv"><b>1<sup>:1</sup></b><p>You work with me, start to finish</p></div>
        </div>
        <hr className="rule" />
      </div>

      <section className="sec">
        <div className="wrap intro-split">
          <div className="portrait rv">
            <Image src="/images/ridwan.png" alt="Portrait of Ridwan" fill quality={90} sizes="(max-width: 900px) 440px, 40vw" />
            <div className="portrait-badge"><span className="dot" /> {SITE.location}</div>
          </div>
          <div>
            <Eyebrow>The person behind the studio</Eyebrow>
            <h2 className="rv" style={{ marginTop: 20 }}>Excelia isn&apos;t a big agency. <span className="accent">It&apos;s me</span>, and that&apos;s the point.</h2>
            <p className="lead rv">I care about two things in every project: does it <strong>look credible</strong>, and does it <strong>move the numbers</strong>. That&apos;s why my work starts with strategy, not templates.</p>
            <div className="hero-ctas rv"><Link className="btn btn-dark magnetic" href="/about">More about me <span className="arr">→</span></Link></div>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <Eyebrow>Services</Eyebrow>
              <h2 className="h2 rv">What I <span className="accent">do.</span></h2>
            </div>
            <p className="rv">Everything you need for a site that looks beautiful, performs well and converts.</p>
          </div>
          <div className="svc-rows">
            {SERVICES.map((s) => (
              <Link key={s.id} className="svc-row rv" href={`/services#${s.id}`}>
                <span className="n">{s.n}</span><h3>{s.title}</h3><p>{s.text}</p><span className="go">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap" id="kind-words"><Testimonials /></div>
      </section>
    </>
  );
}
