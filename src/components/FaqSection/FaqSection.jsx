import { useState } from "react";
import faqData, { faqPageContent } from "../../../app/data/FaqSection/faqData";
import FaqItem from "./card/FaqCard";

export default function FaqSection() {
  const [open, setOpen] = useState(0);

  const toggle = (i) => {
    setOpen(open === i ? -1 : i);
  };

  return (
    <section id="faqs" className="py-[clamp(60px,10vw,80px)]">
      <div className="max-w-[1200px] mx-auto px-[clamp(16px,4vw,24px)]">


        <div className="text-center mb-[clamp(40px,6vw,56px)]">
          <div className="inline-block px-4 py-2 bg-blue-500/10 rounded-lg mb-4">
            <span className="text-blue-500 font-semibold text-sm tracking-wide">
              {faqPageContent.heading}
            </span>
          </div>

          <h2 className="text-[clamp(1.875rem,5vw,3rem)] font-semibold text-slate-900 mb-4 leading-tight">
            {faqPageContent.subheading}
          </h2>

          <p className="text-slate-500 max-w-[700px] mx-auto text-[clamp(1rem,2vw,1.125rem)] leading-relaxed">
            {faqPageContent.paragraph}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[clamp(14px,2.5vw,20px)] max-w-[900px] mx-auto">
          {faqData.map((item, i) => (
            <FaqItem
              key={i}
              item={item}
              index={i}
              open={open}
              toggle={toggle}
            />
          ))}
        </div>

        <div className="text-center mt-[clamp(48px,8vw,64px)] px-6 py-8 bg-slate-50 border border-slate-200 rounded-2xl">
          <h3 className="text-[clamp(1.25rem,3vw,1.5rem)] font-semibold text-slate-900 mb-3">
            {faqPageContent.blogmessage}
          </h3>
          <p className="text-slate-500 mb-6 text-[clamp(0.9rem,2vw,1rem)]">
            {faqPageContent.blogmessage2}
          </p>

          <a
            href="mailto:info@safaltasarathi.com"
            className="inline-block px-7 py-3 text-blue-900 font-semibold rounded-lg shadow-[0_0_20px_rgba(59,130,246,0.3)] transition hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(59,130,246,0.4)]"
          >
            {faqPageContent.buttonname}
          </a>
        </div>
      </div>
    </section>
  );
}
