import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-head">
      <div className="wrap">
        <div className="mono eyebrow">404</div>
        <h1>Page not <span className="accent">found.</span></h1>
        <p className="lead">That page doesn&apos;t exist, or it moved.</p>
        <div className="hero-ctas"><Link className="btn btn-dark" href="/">Back home <span className="arr">→</span></Link><Link className="btn btn-line" href="/work">See the work</Link></div>
      </div>
    </section>
  );
}
