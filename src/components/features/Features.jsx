import React from "react";
import FeatureCard from "./card/FeatureCard";
import featureData, { FeatureCardData } from "../../../app/data/features/featureData";




const Features = () => {
  return (
    <section id="our-method" className="py-20 bg-[#F8F9FA]">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

    <div className="text-center mb-8">
      <h2 className="text-[clamp(1.875rem,4vw,3rem)] font-semibold text-[#0A0E27] mb-2">
        {featureData.heading}
      </h2>
      <p className="text-slate-500 max-w-xl mx-auto">
        {featureData.subheading}
      </p>
    </div>
   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
  {FeatureCardData.map((item, i) => (
    <FeatureCard item={item} key={i} />
  ))}
</div>

  </div>
</section>

  );
};

export default Features;
