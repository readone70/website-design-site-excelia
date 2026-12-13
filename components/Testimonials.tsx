"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { TESTIMONIALS } from "@/lib/testimonials";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const n = TESTIMONIALS.length;
  const go = useCallback((k: number) => setI(((k % n) + n) % n), [n]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => go(i + 1), 7000);
    return () => clearTimeout(id);
  }, [i, go]);

  return (
    <div className="q-wrap rv">
      <div className="mono eyebrow" style={{ marginBottom: 36 }}>Kind words</div>
      <div className="q-stage" aria-live="polite">
        {TESTIMONIALS.map((t, k) => (
          <figure key={t.id} className={`q${k === i ? " on" : ""}`} aria-hidden={k !== i}>
            <blockquote>{t.quote}</blockquote>
            <figcaption className="q-who">
              <Image src={t.photo} alt="" width={52} height={52} />
              <div>
                <b>{t.name}</b>
                <span>{t.role}</span>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="q-nav">
        <button className="ar" aria-label="Previous testimonial" onClick={() => go(i - 1)}>←</button>
        <button className="ar" aria-label="Next testimonial" onClick={() => go(i + 1)}>→</button>
        <div className="q-dots">
          {TESTIMONIALS.map((t, k) => (
            <button key={t.id} className={k === i ? "on" : undefined} aria-label={`Testimonial ${k + 1}`} onClick={() => go(k)} />
          ))}
        </div>
      </div>
    </div>
  );
}
