import React from "react";
import FounderContentCardData from "./FounderContentCardData";

const FounderContentCard = () => {
  return (
    <>
      <h3 className="text-blue-500 text-[clamp(1.25rem,3vw,1.5rem)] font-semibold mb-4">
        {FounderContentCardData.headline}
      </h3>

      <div className="flex flex-col gap-4 text-[17px] leading-[1.8] text-[#2C3E50]">
        {FounderContentCardData.Content.map((val, i) => (
  <p key={i} dangerouslySetInnerHTML={{ __html: val }} />
))}


        <div className="mt-4 p-4 bg-blue-500/10 rounded-xl border-l-4 border-blue-500">
          <p className="text-[#0A0E27] font-medium italic">
            {FounderContentCardData.thought}
          </p>
        </div>
      </div>
    </>
  );
};

export default FounderContentCard;
