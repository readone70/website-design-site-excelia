"use client";

import { SITE } from "@/lib/site";

/** Opens an email draft with the answers filled in. Swap for Formspree / a server action to receive messages directly. */
export default function ContactForm() {
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = [
      "Hi Ridwan,",
      "",
      String(d.get("message") ?? ""),
      "",
      `Name: ${d.get("name")}`,
      `Company: ${d.get("company") || "—"}`,
      `I'm: ${d.get("who")}`,
      `Interested in: ${d.getAll("need").join(", ") || "—"}`,
      `Budget: ${d.get("budget") || "—"}`,
    ].join("\n");
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`New enquiry from ${d.get("name")}`)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form className="form rv" onSubmit={submit}>
      <div className="field full">
        <label>I&apos;m</label>
        <div className="choice">
          <label><input type="radio" name="who" value="a business looking for a website" defaultChecked /><span>A business needing a website</span></label>
          <label><input type="radio" name="who" value="hiring a designer" /><span>Hiring a designer</span></label>
        </div>
      </div>
      <div className="field"><label htmlFor="f-name">Your name</label><input id="f-name" name="name" required autoComplete="name" /></div>
      <div className="field"><label htmlFor="f-co">Company</label><input id="f-co" name="company" autoComplete="organization" /></div>
      <div className="field full">
        <label>Interested in</label>
        <div className="choice">
          {["Website", "UI/UX", "Brand", "Full-time role", "Contract"].map((v) => (
            <label key={v}><input type="checkbox" name="need" value={v} /><span>{v}</span></label>
          ))}
        </div>
      </div>
      <div className="field full">
        <label htmlFor="f-budget">Budget (optional)</label>
        <select id="f-budget" name="budget" defaultValue="">
          <option value="">Select a range</option>
          <option>Under $1,000</option>
          <option>$1,000 – $3,000</option>
          <option>$3,000 – $7,000</option>
          <option>$7,000+</option>
          <option>Not sure yet</option>
        </select>
      </div>
      <div className="field full"><label htmlFor="f-msg">Tell me about it</label><textarea id="f-msg" name="message" required placeholder="Your goals, timeline, links…" /></div>
      <button className="btn btn-accent magnetic" type="submit">Send message <span className="arr">→</span></button>
      <p className="form-note">This opens an email draft to me with your answers filled in.</p>
    </form>
  );
}
