"use client";

import Link from "next/link";

export default function Error({ retry }: { error: unknown; retry: () => void }) {
  return (
    <section className="page-head">
      <div className="wrap">
        <div className="mono eyebrow">Error</div>
        <h1>Something went <span className="accent">wrong.</span></h1>
        <p className="lead">This page hit a snag. Try again, or head back home.</p>
        <div className="hero-ctas">
          <button className="btn btn-dark" onClick={retry}>Try again <span className="arr">↻</span></button>
          <Link className="btn btn-line" href="/">Back home</Link>
        </div>
      </div>
    </section>
  );
}
