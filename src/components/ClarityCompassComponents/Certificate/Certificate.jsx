// Certificate.jsx
// Tailwind + Inline CSS hybrid styling (optimized for reuse)

import React from "react";

export default function Certificate({ data }) {
  const bgStyle = {
    background: "linear-gradient(135deg,#667eea 0%,#764ba2 100%)",
  };

  return (
    <div
      className="relative rounded-2xl p-8 md:p-12 shadow-2xl border-8 border-white overflow-hidden"
      style={bgStyle}
    >
      {/* Corner borders */}
      <div className="absolute top-5 left-5 w-20 h-20 border-t-4 border-l-4 border-white/30 rounded-tr-md"></div>
      <div className="absolute top-5 right-5 w-20 h-20 border-t-4 border-r-4 border-white/30 rounded-tl-md"></div>

      {/* Content */}
      <div className="text-center relative z-10 text-white">
        {/* Title */}
        <div className="inline-block bg-white/10 p-2 rounded-full mb-4 shadow-sm">
          <h1
            className="text-3xl md:text-4xl font-extrabold tracking-wide bg-clip-text text-transparent"
            style={{
              background: "linear-gradient(135deg,#667eea 0%,#764ba2 100%)",
            }}
          >
            Certificate of Clarity & Action
          </h1>
        </div>

        {/* Awarded text */}
        <p className="mt-4 text-lg font-medium">
          This certificate is proudly awarded to
        </p>

        {/* Name Box */}
        <div className="mt-6 inline-block bg-white/90 p-6 rounded-xl shadow-md border-2 border-yellow-300/30">
          <span
            className="text-5xl md:text-6xl font-extrabold"
            style={{ fontFamily: "Georgia, serif" }}
          >
            {data?.certificate?.name || "Your Name"}
          </span>
        </div>

        <p className="mt-6 text-white/90 text-lg font-medium">
          for successfully completing the Clarity Journey and defining their
          unique
        </p>

        {/* Heading */}
        <div className="mt-2 text-2xl font-bold">Superpower Statement</div>

        {/* Quote Box */}
        <div className="mt-6 mx-auto max-w-3xl p-6 rounded-xl bg-white text-slate-900 italic border-2 border-yellow-300/40 shadow-lg">
          "As ___, I use my talent for ___, fueled by my passion for ___, to
          help ___ ___."
        </div>

        {/* Footer Signatures */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
          {/* Left signature */}
          <div>
            <div className="h-12 border-b-4 border-white/80 w-56 mb-2 shadow-sm"></div>
            <div className="font-serif font-bold text-white text-lg">
              Rozgar Sarathi
            </div>
            <div className="text-white/90 text-sm font-medium">Guidance Partner</div>
          </div>

          {/* Center details */}
          <div className="text-center bg-white/95 p-4 rounded-lg shadow">
            <div className="text-xs text-slate-500 font-semibold">Awarded on:</div>
            <div className="font-bold text-sky-600">
              {data?.certificate?.awardedOn || "2025-12-05"}
            </div>

            <div className="mt-2 text-xs text-slate-500 font-semibold">
              Certificate ID
            </div>
            <div className="font-mono font-bold text-blue-700">
              {data?.certificate?.id || "S14-18479415"}
            </div>
          </div>

          {/* Right signature */}
          <div className="text-right">
            <div className="h-12 border-b-4 border-white/80 w-56 ml-auto mb-2 shadow-sm"></div>
            <div className="font-serif font-bold text-white text-lg">
              Safaltha Sarthi
            </div>
            <div className="text-white/90 text-sm font-medium">Success Partner</div>
          </div>
        </div>
      </div>
    </div>
  );
}
