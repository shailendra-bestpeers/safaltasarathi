import React from 'react'
import FeatureCardData from './FeatureCardData'


const FeatureCard = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {FeatureCardData.map((item, i) => (
        <div
          key={i}
          className="bg-white border border-black/10 rounded-2xl p-6 shadow-sm text-center"
        >
          <div className="w-16 h-16 bg-blue-500/10 rounded-xl flex items-center justify-center mx-auto mb-3">
            {item.icon}
          </div>

          <h3 className="text-[clamp(1.25rem,3vw,1.5rem)] font-semibold text-[#0A0E27] mb-2">
            {item.title}
          </h3>

          <p className="text-slate-500 text-sm">{item.desc}</p>
        </div>
      ))}
    </div>
  );
};

export default FeatureCard