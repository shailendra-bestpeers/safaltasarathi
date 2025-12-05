import React from "react";
import { progressHeaderData } from "../sectionsData";
 // ✅ import data file

export default function ProgressHeader({ completed = 0, total = 11 }) {
  const percent = Math.round((completed / total) * 100);

  return (
    <header
      className="print_hide blog-progress-header"
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        backgroundColor: "white",
        borderBottom: "1px solid #eee",
        boxShadow: "0 4px 12px #0000000d",
        padding: "0.75rem 0",
      }}
    >
      <div className="container mx-auto px-4">
        
        {/* Heading */}
        <h1 className="text-[20px] font-semibold text-[#0d3d67] leading-tight">
          {progressHeaderData.heading}
        </h1>

        {/* Subheading */}
        <div className="flex items-center gap-3 mt-1">
          <span className="text-sm text-gray-700 leading-none">
            {progressHeaderData.subheading}
          </span>

          <span id="progress-text" className="text-sm font-medium leading-none">
            {completed} / {total} ({percent}%)
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 bg-gray-200 rounded-full mt-2 overflow-hidden">
          <div
            id="progress-bar-fill"
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${percent}%`,
              backgroundColor: "#0d3d67",
            }}
          />
        </div>

      </div>
    </header>
  );
}
