import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { caseStudySlugs, getProject } from "@/lib/projects";
import { getTestimonial } from "@/lib/testimonials";
import { SHOW_TODOS } from "@/lib/site";
import { Eyebrow, Rich, Shot } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => caseStudySlugs().map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p?.caseStudy) return {};
  return {
    title: `${p.name} case study`,
    description: `${p.caseStudy.headline} ${p.caseStudy.headlineAccent} ${p.description}`,
    openGraph: { images: [{ url: p.image }] },
  };
}

const Todo = ({ children }: { children: React.ReactNode }) => <span className="edit-note">{children}</span>;

export default async function CaseStudyPage({ params }: Props) {
  const p = getProject((await params).slug);
  const cs = p?.caseStudy;
  if (!p || !cs) notFound();
  const quote = getTestimonial(cs.testimonialId);
  const next = getProject(cs.next);

  const phones = cs.phoneShots && (
    <div className="shots-3" style={{ marginTop: cs.phoneShots.position === "top" ? 28 : "clamp(20px,3vw,40px)" }}>
      {cs.phoneShots.items.map((s) => <Shot key={s.label} shot={s} tall className="rv" />)}
    </div>
  );

  return (
    <>
      <section className="cs-head">
        <div className="wrap">
          <Link className="back rv" href="/work">← All work</Link>
          <Eyebrow>{cs.eyebrow}</Eyebrow>
          <h1 className="rv">{cs.headline} <span className="accent">{cs.headlineAccent}</span></h1>
          <div className="cs-meta rv">
            {cs.meta.filter((m) => SHOW_TODOS || !m.todo).map((m) => (
              <div key={m.label}>
                <span className="mono">{m.label}</span>
                {m.href ? <a href={m.href} target="_blank" rel="noopener">{m.value}</a> : m.todo ? <span><Todo>{m.value}</Todo></span> : <span>{m.value}</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="cs-hero rv">
          <Image src={p.image} alt={`${p.name} project`} fill priority quality={90} sizes="100vw" />
        </div>

        <section className="cs-block">
          <div><span className="num">01</span><h2 className="rv">About the project</h2></div>
          <div className="cs-body rv">{cs.about.map((t, i) => <p key={i}><Rich text={t} /></p>)}</div>
        </section>

        <section className="cs-block">
          <div><span className="num">02</span><h2 className="rv">The challenge</h2></div>
          <div className="cs-body rv">
            <p>{cs.challengeIntro}</p>
            <ul className="cs-list">
              {cs.challenges.map((c) => <li key={c.title}><b>{c.title}</b>{c.text}</li>)}
            </ul>
            {cs.challengeNote && <p style={{ marginTop: 22 }}><Todo>{cs.challengeNote}</Todo></p>}
          </div>
        </section>

        <section className="cs-block">
          <div><span className="num">03</span><h2 className="rv">My approach</h2></div>
          <div className="cs-body">
            <div className="approach">
              {cs.approach.map((a) => (
                <div key={a.title} className="rv"><i>{a.tag}</i><b>{a.title}</b><p>{a.text}</p></div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <section className="sec-tight" style={{ paddingTop: "clamp(40px,5vw,70px)" }}>
        <div className="wrap">
          <Eyebrow>The solution</Eyebrow>
          {cs.phoneShots?.position === "top" && phones}
          {cs.features.map((f, i) => (
            <div key={f.title} className={`feature${i % 2 ? " flip" : ""}`}>
              <div className="rv">
                <span className="mono">{f.label}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
                <div className="chips">{f.chips.map((c) => <span key={c}>{c}</span>)}</div>
              </div>
              <Shot shot={f.shot} className="rv" />
            </div>
          ))}
          {cs.phoneShots?.position === "bottom" && phones}
        </div>
      </section>

      <section className="sec-tight">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <Eyebrow>{cs.results.eyebrow}</Eyebrow>
              <h2 className="h2 rv">{cs.results.title} <span className="accent">{cs.results.titleAccent}</span></h2>
            </div>
            {SHOW_TODOS && cs.results.note && <p className="rv"><Todo>{cs.results.note}</Todo></p>}
          </div>
          <div className="results">
            {cs.results.items.filter((r) => SHOW_TODOS || !r.value.includes("__")).map((r) => <div key={r.label} className="result rv"><b>{r.value}</b><p>{r.label}</p></div>)}
          </div>
        </div>
      </section>

      {quote && (
        <section className="sec-tight">
          <div className="wrap">
            <div className="cs-quote rv">
              <blockquote>{quote.quote}</blockquote>
              <div className="q-who">
                <Image src={quote.photo} alt="" width={52} height={52} />
                <div><b>{quote.name}</b><span>{quote.role}</span></div>
              </div>
            </div>
          </div>
        </section>
      )}

      {next && (
        <section className="sec-tight">
          <div className="wrap">
            <Link className="next rv" href={`/work/${next.slug}`}>
              <div><span className="mono">Next case study</span><h2>{next.name}</h2><p>{next.short}</p></div>
              <div className="card-media"><Image src={next.image} alt={next.name} fill quality={90} sizes="(max-width: 800px) 100vw, 50vw" /></div>
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
