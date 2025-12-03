import { CircleHelp, ChevronDown } from "lucide-react";

export default function FaqItem({ item, index, open, toggle }) {
  return (
    <div
      className={`
        faq-item rounded-2xl overflow-hidden border transition-all relative
        ${
          open === index
            ? "bg-slate-50 border-2 border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.3)]"
            : "bg-white border border-slate-200 shadow-md"
        }
      `}
    >
      <button
        onClick={() => toggle(index)}
        className="w-full text-left bg-transparent border-none flex items-start gap-4 cursor-pointer px-6 py-5 transition"
      >
        <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
          <CircleHelp size={20} stroke="#3b82f6" />
        </div>

        <span className="flex-1 font-semibold text-slate-900 text-[clamp(0.95rem,2vw,1.0625rem)] leading-snug pt-2 pr-10">
          {item.q}
        </span>

        <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1 transition-transform">
          <ChevronDown
            size={18}
            stroke="#3b82f6"
            className={`transition-transform duration-300 ${
              open === index ? "rotate-180" : "rotate-0"
            }`}
          />
        </div>
      </button>

      <div
        className={`
          overflow-hidden transition-[max-height] duration-500
          ${open === index ? "max-h-[2000px]" : "max-h-0"}
        `}
      >
        <div
          className={`
            px-6 pb-5 pl-[78px] text-slate-600 
            text-[clamp(0.9rem,1.8vw,0.9375rem)] leading-[1.7] whitespace-pre-line
            transition-opacity duration-300
            ${open === index ? "opacity-100" : "opacity-0"}
          `}
        >
          {item.a}
        </div>
      </div>
    </div>
  );
}
