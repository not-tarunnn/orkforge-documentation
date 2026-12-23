"use client";
import { useEffect, useState } from "react";
import { sections } from "./content";

export default function Page() {
  const [id, setId] = useState(sections[0].id);
  useEffect(() => {
    const read = () => {
      const hash = location.hash.slice(1);
      setId(sections.some((s) => s.id === hash) ? hash : sections[0].id);
      scrollTo(0, 0);
    };
    read();
    addEventListener("hashchange", read);
    return () => removeEventListener("hashchange", read);
  }, []);

  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  }

  const i = sections.findIndex((s) => s.id === id);
  const next = sections[i + 1];
  return (
    <div className="shell">
      <aside>
        <strong>ORK to Fusion</strong>
        <button onClick={toggle}>Switch theme</button>
        <nav>
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} aria-current={s.id === id ? "page" : undefined}>{s.title}</a>
          ))}
        </nav>
      </aside>
      <main>
        <h1>{sections[i].title}</h1>
        {sections[i].body}
        {next && <p className="next"><a href={`#${next.id}`}>Next: {next.title}</a></p>}
      </main>
    </div>
  );
}
