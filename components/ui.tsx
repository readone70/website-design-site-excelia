import Link from "next/link";
import Image from "next/image";
import type { Project, Shot as ShotT } from "@/lib/projects";
import { projectHref } from "@/lib/projects";

/** Renders **bold** inside plain strings. */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : <span key={i}>{part}</span>
      )}
    </>
  );
}

/** A screenshot, or a striped placeholder box when no image is set yet. */
export function Shot({ shot, tall, className = "" }: { shot: ShotT; tall?: boolean; className?: string }) {
  const cls = `shot${tall ? " tall" : ""}${shot.image ? "" : " ph"} ${className}`.trim();
  return (
    <div className={cls}>
      {shot.image ? (
        <Image src={shot.image} alt={shot.alt ?? shot.label} fill quality={90} sizes="(max-width: 900px) 100vw, 60vw" />
      ) : (
        <span>
          <b>Add screenshot</b>
          {shot.label}
        </span>
      )}
    </div>
  );
}

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mono eyebrow rv ${className}`.trim()}>{children}</div>;
}

/** Project card: links to its case study, its live site, or nothing. */
export function ProjectCard({ p, wide, long, priority }: { p: Project; wide?: boolean; long?: boolean; priority?: boolean }) {
  const href = projectHref(p);
  const external = !!href && !href.startsWith("/");
  const inner = (
    <>
      <div className="card-media">
        {p.caseStudy && <span className="cs-badge">Case study</span>}
        <Image src={p.image} alt={`${p.name} project mockup`} fill quality={90} sizes={wide ? "100vw" : "(max-width: 800px) 100vw, 50vw"} priority={priority} />
        {href && <span className="visit">{external ? "Visit site ↗" : "Read case study →"}</span>}
      </div>
      <div className="card-meta">
        <div>
          <h3>{p.name}</h3>
          <p>{long ? p.description : p.short}</p>
        </div>
        <div className="tags">
          {p.tags.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
      </div>
    </>
  );
  const cls = `card rv${wide ? " wide" : ""}`;
  if (!href) return <div className={cls}>{inner}</div>;
  if (external)
    return (
      <a className={cls} href={href} target="_blank" rel="noopener">
        {inner}
      </a>
    );
  return (
    <Link className={cls} href={href}>
      {inner}
    </Link>
  );
}
