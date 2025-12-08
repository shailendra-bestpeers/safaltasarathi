import WaitlistCard from "./card/WaitlistCard";
import WaitlistCardData, { waitlistDescription, waitlistHeading } from "./../../../app/data/WaitlistSection/WaitlistSectionData";

export default function WaitlistSection() {
  return (
    <section id="waitlist" className="py-20 bg-[#F8F9FA]">
      <div className="max-w-6xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-8">
          <h2 className="text-[clamp(1.875rem,4vw,3rem)] font-semibold text-[#0A0E27] mb-2">
            {waitlistHeading}
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            {waitlistDescription}
          </p>
        </div>

        {/* GRID — Always 2 Cards Per Row (1 row = 2 cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {WaitlistCardData.slice(0, 3).map((item, index) => (
            <WaitlistCard key={index} {...item} />
          ))}
        </div>

      </div>
    </section>
  );
}
