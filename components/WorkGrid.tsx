"use client";

import { useState } from "react";
import { PROJECTS, type Filter } from "@/lib/projects";
import { ProjectCard } from "@/components/ui";

const FILTERS: { id: Filter | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "business", label: "Business" },
  { id: "ecommerce", label: "E-commerce" },
  { id: "education", label: "Education & community" },
  { id: "startup", label: "Startup & app" },
  { id: "portfolio", label: "Portfolio" },
];

export function WorkFilters({ value, onChange }: { value: Filter | "all"; onChange: (f: Filter | "all") => void }) {
  return (
    <div className="filters rv" role="group" aria-label="Filter projects">
      {FILTERS.map((f) => (
        <button key={f.id} className={value === f.id ? "on" : undefined} aria-pressed={value === f.id} onClick={() => onChange(f.id)}>
          {f.label}
          <sup>{f.id === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.filters.includes(f.id as Filter)).length}</sup>
        </button>
      ))}
    </div>
  );
}

export default function WorkPage() {
  const [filter, setFilter] = useState<Filter | "all">("all");
  const list = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.filters.includes(filter));
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="mono eyebrow rv">Work · 2023 — 2026</div>
          <div className="page-head-row">
            <h1 className="rv">
              Selected <span className="accent">work.</span>
            </h1>
            <WorkFilters value={filter} onChange={setFilter} />
          </div>
        </div>
      </section>
      <section style={{ paddingBottom: 40 }}>
        <div className="wrap">
          <div className="work-grid">
            {list.map((p, i) => (
              <ProjectCard key={p.slug} p={p} long wide={filter === "all" && p.wide} priority={i === 0} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
