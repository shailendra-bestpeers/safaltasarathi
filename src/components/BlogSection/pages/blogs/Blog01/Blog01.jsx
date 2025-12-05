import React, { useEffect, useState } from "react";
import ProgressHeader from "./components/ProgressHeader";
import Sidebar from "./components/Sidebar";
import Section from "./components/Section";
import sections, { blog01Header } from "./sectionsData";


export default function Blog01() {
  const [checked, setChecked] = useState(() => {
    try {
      const raw = localStorage.getItem("masterclass_checked");
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem("masterclass_checked", JSON.stringify(checked));
  }, [checked]);

  const toggle = (id) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const total = sections.length;
  const completed = sections.reduce(
    (acc, s) => (checked[s.id] ? acc + 1 : acc),
    0
  );

  return (
    <div className="blog-wrapper min-h-screen bg-gray-50 text-gray-900">
      <ProgressHeader total={total} completed={completed} />

      <div className="container mx-auto px-4 lg:flex lg:gap-8 py-8">
        <Sidebar sections={sections} checked={checked} onToggle={toggle} />

        <main className="flex-1">
          <article className="blog-article">

            {/* ---------------- HEADER (NOW DATA DRIVEN) ---------------- */}
            <header className="blog-header pb-6 mb-8 border-b-4 border-[var(--primary-blue)] opacity-70">

              <p className="blog-kicker text-[13px] font-semibold text-[#0d3d67]">
                {blog01Header.kicker}
              </p>

              <h1 className="blog-title text-[28px] font-extrabold leading-snug mt-1">
                {blog01Header.title}
              </h1>

              <p className="blog-quote italic text-[15px] text-gray-600 mt-1">
                {blog01Header.quote}
              </p>

            </header>

            {/* ---------------- ALL SECTIONS ---------------- */}
            <div className="space-y-10">
              {sections.map((s) => (
                <Section
                  key={s.id}
                  {...s}
                  checked={!!checked[s.id]}
                  onToggle={() => toggle(s.id)}
                />
              ))}
            </div>

          </article>
        </main>
      </div>
    </div>
  );
}
