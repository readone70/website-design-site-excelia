"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { SITE, bookingHref } from "@/lib/site";

type Aud = "client" | "hire";
const WORDS = ["perform.", "convert.", "scale.", "be felt."];
const REEL = [
  { src: "/images/work/nativeacada-chair.webp", name: "Native Academy", slug: "native-academy", tag: "Education" },
  { src: "/images/work/inktribe-float-light.webp", name: "InkTribe", slug: "inktribe", tag: "Community" },
  { src: "/images/work/reydoni-sofa.webp", name: "Reydoni Tech", slug: "reydoni-tech", tag: "E-commerce" },
  { src: "/images/work/dino.webp", name: "Dinoberg Tech", slug: "dinoberg-tech", tag: "Consulting" },
];

function useRotate(length: number, ms: number) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((x) => (x + 1) % length), ms);
    return () => clearInterval(id);
  }, [length, ms]);
  return i;
}

export default function HomeHero() {
  const [aud, setAud] = useState<Aud>("client");
  const btns = useRef<Record<Aud, HTMLButtonElement | null>>({ client: null, hire: null });
  const [pill, setPill] = useState({ w: 0, x: 0 });
  const word = useRotate(WORDS.length, 2400);
  const [prevWord, setPrevWord] = useState(-1);
  const reel = useRotate(REEL.length, 3400);

  // initial audience: ?for=hire|client, else last choice
  useEffect(() => {
    const q = new URLSearchParams(location.search).get("for");
    const saved = (() => { try { return localStorage.getItem("excelia-aud"); } catch { return null; } })();
    const v = q === "hire" || q === "client" ? q : saved === "hire" ? "hire" : null;
    if (v) setAud(v);
  }, []);

  useLayoutEffect(() => {
    const measure = () => {
      const b = btns.current[aud];
      if (b) setPill({ w: b.offsetWidth, x: b.offsetLeft - 4 });
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [aud]);

  useEffect(() => {
    setPrevWord((word + WORDS.length - 1) % WORDS.length);
    const id = setTimeout(() => setPrevWord(-1), 700);
    return () => clearTimeout(id);
  }, [word]);

  const choose = (v: Aud) => {
    setAud(v);
    try { localStorage.setItem("excelia-aud", v); } catch {}
  };

  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-top rv">
          <div className="status">
            <span className="avatar"><Image src="/images/ridwan.png" alt="" width={30} height={30} quality={90} /></span>
            <span className="dot" aria-hidden="true" />
            <span>{SITE.owner} · open to projects &amp; roles</span>
          </div>
          <div className="aud" role="group" aria-label="Who are you?">
            <span className="pill" aria-hidden="true" style={{ width: pill.w, transform: `translateX(${pill.x}px)` }} />
            <button ref={(el) => { btns.current.client = el; }} aria-pressed={aud === "client"} onClick={() => choose("client")}>
              I need a website
            </button>
            <button ref={(el) => { btns.current.hire = el; }} aria-pressed={aud === "hire"} onClick={() => choose("hire")}>
              I&apos;m hiring a designer
            </button>
          </div>
        </div>

        <div className="hero-grid">
          <div>
            <span className="mono eyebrow niche rv">{SITE.niche}</span>
            <h1 aria-label="Websites designed to perform.">
              <span className="line"><span>Websites</span></span>
              <span className="line"><span>designed to</span></span>
              <span className="line">
                <span>
                  <em className="swap">
                    {WORDS.map((w, k) => (
                      <span key={w} className={k === word ? "on" : k === prevWord ? "out" : undefined}>{w}</span>
                    ))}
                  </em>
                </span>
              </span>
            </h1>
            <div key={aud} style={{ animation: "fadeup .5s var(--ease)" }}>
              {aud === "client" ? (
                <>
                  <p className="hero-intro">
                    I&apos;m <strong>{SITE.owner}</strong>, and Excelia is my studio. I design websites, products and brands for founders who need to look credible and win customers. You work with me directly, from the first call to launch day.
                  </p>
                  <div className="hero-ctas">
                    <a className="btn btn-accent" href={bookingHref()} target="_blank" rel="noopener">Book a call <span className="arr">→</span></a>
                    <Link className="btn btn-line" href="/work">See the work</Link>
                  </div>
                </>
              ) : (
                <>
                  <p className="hero-intro">
                    I&apos;m <strong>{SITE.owner}</strong>, a website and product designer. Through Excelia Studio I&apos;ve shipped 12 live projects across 8 industries, owning each one from discovery to launch.
                  </p>
                  <div className="hero-ctas">
                    <Link className="btn btn-accent" href="/about#experience">View experience <span className="arr">→</span></Link>
                    <Link className="btn btn-line" href="/contact">Get in touch</Link>
                  </div>
                </>
              )}
            </div>
          </div>
          {/* Links to the case study of the slide on screen */}
          <Link className="reel rv" href={`/work/${REEL[reel].slug}`} aria-label={`View the ${REEL[reel].name} case study`}>
            <span className="reel-count">{String(reel + 1).padStart(2, "0")} / {String(REEL.length).padStart(2, "0")}</span>
            {REEL.map((r, k) => (
              <figure key={r.src} className={k === reel ? "on" : undefined}>
                <Image src={r.src} alt={`${r.name} website`} fill quality={90} sizes="(max-width: 900px) 100vw, 85vw" priority={k === 0} />
                <figcaption><b>{r.name}</b><span className="tag-txt"> · {r.tag}</span><span className="cs">View case study <span className="arr">→</span></span></figcaption>
              </figure>
            ))}
          </Link>
        </div>
      </div>
    </section>
  );
}
