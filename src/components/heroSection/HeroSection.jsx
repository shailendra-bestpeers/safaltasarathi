import { ArrowRight, CircleCheckBig } from "lucide-react";
import heroSectionData from "../../../app/data/heroSection/heroSectionData";

export default function HeroSection() {
  return (
    <section
      id="top"
      className="
        relative min-h-[90vh] flex items-center justify-center
        pt-24 pb-12 text-center overflow-hidden
        bg-[linear-gradient(135deg,#0A0E27_0%,#1A1F3A_50%,#2563EB_100%)]
      "
    >
      <div
        aria-hidden="true"
        className="
          absolute inset-0 opacity-50
          bg-[linear-gradient(to_right,rgba(59,130,246,0.1),rgba(6,182,212,0.1))]
        "
      ></div>

      <div className="max-w-[900px] relative z-10 px-4">
        <h1
          className="
            mb-6 text-white font-bold
            text-[clamp(2.25rem,5vw,4.5rem)]
            leading-[1.1]
          "
        >
          {heroSectionData.mainHeading}
        </h1>

        <p
          className="
            text-white/90 mx-auto mb-10 max-w-[700px]
            text-[clamp(1.125rem,2.5vw,1.25rem)]
            leading-relaxed
          "
        >
          {heroSectionData.subHeading}
        </p>

        <div className="flex justify-center flex-wrap gap-3 mb-12">
          <a
            href="#waitlist"
            className="
              inline-flex items-center gap-2 text-lg font-semibold
              bg-gradient-to-r from-blue-500 to-cyan-500
              text-white px-6 py-3 rounded-lg shadow-lg shadow-blue-400/30
            "
          >
            {heroSectionData.firstButton}
            <ArrowRight size={20} />
          </a>

          <a
            href="#our-method"
            className="
              text-white border-2 border-white/30 px-6 py-3
              rounded-lg font-medium
            "
          >
            {heroSectionData.secondButton}
          </a>
        </div>

        <div className="mt-8 flex justify-center flex-wrap items-center gap-6">
          {[
            "Complete Career System",
            "AI-Powered Tools",
            "200+ Interview Questions",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <CircleCheckBig size={20} className="text-blue-400" />
              <span className="text-white/90 text-sm">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
