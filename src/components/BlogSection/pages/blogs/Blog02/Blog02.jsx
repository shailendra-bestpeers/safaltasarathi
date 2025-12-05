import { blog02 } from "./blog02Data";

export default function Blog02() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-gray-50 to-sky-100 text-slate-800 font-inter leading-relaxed">
      <div className="max-w-4xl mx-auto p-4 sm:p-6">

        {/* ---------------- HEADER ---------------- */}
        <header
          className="
            relative overflow-hidden text-center 
            bg-white rounded-xl border-t-[8px] border-blue-500
            shadow-[0_24px_50px_-20px_rgba(15,23,42,0.35),0_10px_15px_-5px_rgba(15,23,42,0.12)]
            mb-8
            px-[clamp(1.5rem,5vw,3rem)]
            py-[clamp(2rem,6vw,3rem)]
          "
        >
          <div
            className="
              absolute inset-[-40%]
              bg-[radial-gradient(circle_at_left_top,rgba(191,219,254,0.7),transparent_55%)]
            "
          />

          <div className="relative z-10">
            <p className="text-[1.05rem] italic text-slate-500 max-w-2xl mx-auto mb-6">
              {blog02.header.quote}
            </p>

            <h1 className="font-extrabold text-slate-900 leading-tight mb-3 text-[clamp(2.4rem,7vw,3.6rem)]">
              {blog02.header.title.replace(blog02.header.highlight, "")}
              <span className="text-blue-600">{blog02.header.highlight}</span>
            </h1>

            <p className="mt-3 text-lg text-slate-600 font-medium">
              {blog02.header.subtitle}
            </p>

            <p className="mt-4 text-sm font-semibold text-blue-600/90">
              {blog02.header.subline}
            </p>
          </div>
        </header>

        {/* ---------------- MAIN CARD ---------------- */}
        <main className="bg-white p-6 sm:p-8 rounded-xl shadow-xl">

          {/* TABLE OF CONTENTS */}
          <div className="mb-10 p-5 bg-blue-100/60 rounded-lg border border-blue-400/40">
            <h2 className="text-[1.35rem] font-bold text-blue-700 mb-3">
              Table of Contents
            </h2>

            <nav
              className="
                grid gap-[0.3rem] font-medium text-slate-900
                grid-cols-[repeat(auto-fit,minmax(220px,1fr))]
              "
            >
              {blog02.toc.map((item, idx) => (
                <a
                  key={idx}
                  href={`#div-${idx + 1}`}
                  className="block p-2 rounded hover:bg-blue-100 transition"
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>

          {/* ---------------- SECTION 1 ---------------- */}
          <section id="div-1" className="mb-10">
            <h2 className="text-4xl font-extrabold text-slate-900 mt-12 mb-4">
              {blog02.section1.title}
            </h2>

            <p className="text-xl font-semibold mb-4">{blog02.section1.subtitle}</p>

            <div className="border-l-4 border-blue-600 bg-blue-50 pl-4 py-2 rounded-md italic text-blue-900 shadow-md mb-4">
              {blog02.section1.points.map((point, idx) => (
                <p key={idx}>{point}</p>
              ))}
            </div>

            <p className="text-sm text-slate-500 mb-4">{blog02.section1.desc1}</p>

            <p className="text-lg font-medium mb-4">
              {blog02.section1.desc2.split("action")[0]}
              <span className="font-bold text-blue-600">action</span>
              {blog02.section1.desc2.split("action")[1]}
            </p>

            <p>{blog02.section1.note}</p>
          </section>

          {/* ---------------- SECTION 2 ---------------- */}
          <section id="div-2" className="mb-10">
            <h2 className="text-3xl font-extrabold mb-3">{blog02.section2.title}</h2>
            <p className="mb-3">{blog02.section2.intro}</p>

            <ul className="bg-sky-100 border border-sky-200 p-4 rounded space-y-3">
              {blog02.section2.list.map((item, idx) => (
                <li key={idx} className="relative pl-6">
                  <span className="absolute left-0 text-blue-600 font-bold">→</span>
                  {item}
                </li>
              ))}
            </ul>

            <p className="text-center mt-4 text-lg font-bold">
              {blog02.section2.closing}
            </p>
          </section>

          {/* ---------------- SECTION 3 ---------------- */}
          <section id="div-3" className="mb-10">
            <h2 className="text-4xl font-extrabold text-slate-900 mt-12 mb-4">
              {blog02.section3.title}
            </h2>

            <p className="mb-4">{blog02.section3.intro}</p>

            <div className="p-6 bg-red-100 rounded-xl border-2 border-red-300 shadow-md mb-6">
              <p className="font-bold text-lg text-red-700 mb-3">
                {blog02.section3.redTitle}
              </p>

              <ul>
                {blog02.section3.list.map((item, idx) => (
                  <li key={idx} className="relative pl-6 mb-3">
                    <span className="absolute left-0 text-blue-600 font-bold">→</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <p className="font-bold text-xl">{blog02.section3.outroTitle}</p>
            <p>{blog02.section3.outro}</p>
          </section>

          {/* ---------------- SECTION 4 ---------------- */}
          <section id="div-4" className="mb-10">
            <h2 className="text-4xl font-extrabold mt-12 mb-4">{blog02.section4.title}</h2>
            <p className="mb-6">{blog02.section4.intro}</p>

            <div className="grid gap-6 mb-8 grid-cols-[repeat(auto-fit,minmax(280px,1fr))]">
              {blog02.section4.cards.map((card, idx) => (
                <div
                  key={idx}
                  className="bg-blue-100/60 p-5 rounded-md border-t-4 border-blue-600 shadow-md"
                >
                  <h3 className="text-xl font-bold text-blue-600 mb-2">{card.title}</h3>
                  <p>{card.desc}</p>
                </div>
              ))}
            </div>

            <p className="text-center text-xl font-bold italic">
              {blog02.section4.closing}
            </p>
          </section>

          {/* ---------------- SECTION 5 ---------------- */}
          <section id="div-5" className="mb-10">
            <h2 className="text-4xl font-extrabold mt-12 mb-4">{blog02.section5.title}</h2>

            <p className="text-lg font-medium mb-4">{blog02.section5.intro}</p>

            <ul className="flex flex-col gap-4">
              {blog02.section5.list.map((item, idx) => (
                <li
                  key={idx}
                  className="p-4 border-l-4 border-blue-600 bg-blue-50 rounded-md shadow"
                >
                  <span className="font-extrabold">{item.bold}</span>
                  {item.text}
                </li>
              ))}
            </ul>

            <p className="mt-6 text-center font-extrabold text-xl text-blue-600">
              {blog02.section5.closing}
            </p>
          </section>

          {/* ---------------- SECTION 6 ---------------- */}
          <section id="div-6" className="mb-10">
            <h2 className="text-4xl font-extrabold mt-12 mb-4">{blog02.section6.title}</h2>

            <p className="mb-4 text-lg">{blog02.section6.intro}</p>

            <ul>
              {blog02.section6.list.map((item, idx) => (
                <li key={idx} className="relative pl-6 mb-3">
                  <span className="absolute left-0 text-blue-600 font-bold">→</span>
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-6 text-center text-2xl font-bold p-4 bg-yellow-50 border-b-4 border-yellow-400 rounded-xl">
              {blog02.section6.closing}
            </p>
          </section>

          {/* ---------------- SECTION 7 ---------------- */}
          <section id="div-7" className="mb-10">
            <h2 className="text-4xl font-extrabold mt-12 mb-4">{blog02.section7.title}</h2>

            <p className="mb-6 text-lg">{blog02.section7.intro}</p>

            <div className="flex flex-col gap-5">
              {blog02.section7.steps.map((step, idx) => (
                <div
                  key={idx}
                  className="p-5 bg-blue-100/60 rounded-md flex gap-4 shadow"
                >
                  <span className="min-w-[3rem] text-2xl bg-white border-2 border-blue-600 rounded-full p-2 font-bold text-center">
                    {step.num}
                  </span>
                  <div>
                    <strong className="text-lg">{step.title}</strong>
                    <br />
                    {step.desc}
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-8 text-center italic text-lg text-slate-500">
              {blog02.section7.closing}
            </p>
          </section>

          {/* ---------------- SECTION 8 ---------------- */}
          <section id="div-8" className="mb-10">
            <h2 className="text-4xl font-extrabold mt-12 mb-4">{blog02.section8.title}</h2>
            <p className="mb-4 text-lg">{blog02.section8.intro}</p>

            <div className="bg-blue-200/70 p-6 rounded-xl shadow-lg border-b-8 border-blue-600">
              <ol className="list-decimal list-inside flex flex-col gap-3 text-xl font-semibold">
                {blog02.section8.questions.map((q, idx) => (
                  <li key={idx}>{q}</li>
                ))}
              </ol>
            </div>

            <p className="mt-6 text-center text-sm text-slate-600">
              {blog02.section8.closing}
            </p>
          </section>

          {/* ---------------- SECTION 9 ---------------- */}
          <section id="div-9" className="mb-10 text-center">
            <h2 className="text-4xl font-extrabold mt-12 mb-6 inline-block">
              {blog02.section9.title}
            </h2>

            <div className="max-w-xl mx-auto mb-8 flex flex-col gap-4 text-xl font-medium">
              {blog02.section9.statements.map((s, idx) => (
                <p key={idx} className="text-slate-700">
                  {s}
                </p>
              ))}

              <p className="text-4xl font-extrabold text-blue-600">
                {blog02.section9.clarityLine}
              </p>
            </div>

            <ul className="mt-8 flex flex-col gap-3 text-2xl italic font-semibold">
              {blog02.section9.list.map((li, idx) => (
                <li key={idx}>{li}</li>
              ))}
            </ul>

            <p className="mt-10 text-3xl font-extrabold p-6 bg-yellow-100 border-4 border-yellow-400 rounded-xl shadow-lg">
              If you learn only one thing today, let it be this:
              <br />
              <span className="block mt-3 text-4xl text-blue-600">
                "{blog02.section9.highlight}"
              </span>
            </p>
          </section>

          {/* ---------------- SECTION 10 ---------------- */}
          <section
            id="div-10"
            className="mt-16 mb-8 text-center p-8 bg-slate-900 rounded-2xl shadow-xl"
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              {blog02.section10.title}
            </h2>

            <p className="text-gray-300 mb-6">{blog02.section10.desc}</p>

            <a
              href="#"
              className="
                inline-block px-10 py-4 text-xl font-bold text-white bg-blue-600 
                rounded-full border-2 border-white shadow transition duration-300 hover:scale-105
              "
            >
              {blog02.section10.buttonText}
            </a>

            <p className="text-xs text-slate-500 mt-3">{blog02.section10.note}</p>
          </section>
        </main>

        {/* FOOTER */}
        <footer className="mt-8 pt-6 text-center text-sm text-slate-500 border-t">
          {blog02.footer}
        </footer>
      </div>
    </div>
  );
}
