import React from "react";
import VideoCard from "./card/VideoCard";
import FounderContentCard from "./card/FounderContentCard";
import founderSectionData, { FounderContentCardData, videoCardData } from "../../../app/data/founderSection/founderSectionData";

const FounderSection = () => {
  return (
    <section id="about" className="py-20 bg-white">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

    <div className="text-center mb-12">
      <div className="inline-block px-4 py-2 bg-blue-500/10 rounded-lg mb-3">
        <span className="text-blue-500 font-semibold text-sm">
          {founderSectionData.topHeadline}
        </span>
      </div>

      <h2 className="text-[clamp(1.875rem,4vw,3rem)] font-semibold text-[#0A0E27] mb-3">
        {founderSectionData.secondTopHeadline}
      </h2>

      <p className="text-slate-600 max-w-2xl mx-auto text-[clamp(1.125rem,2.5vw,1.25rem)]">
        {founderSectionData.paragraph}
      </p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
      
      <div className="flex justify-center">
        <VideoCard videoCard={videoCardData} />
      </div>

      <div className="p-8 bg-white rounded-2xl border border-black/10 shadow-md">
        <FounderContentCard FounderContentCardData={FounderContentCardData} />
      </div>

    </div>

  </div>
</section>

  );
};

export default FounderSection;
