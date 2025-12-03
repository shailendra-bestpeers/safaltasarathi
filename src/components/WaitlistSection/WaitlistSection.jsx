import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { motion } from "framer-motion";
import WaitlistCard from "./card/WaitlistCard";
import WaitlistCardData from "./card/WaitlistCardData";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import { waitlistDescription, waitlistHeading } from "./WaitlistSectionData";

export default function WaitlistSection() {
  const isSlider = WaitlistCardData.length >= 3;

  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section id="waitlist" className="py-20 bg-[#F8F9FA]">
      <div className="max-w-6xl mx-auto px-4">

        <div className="text-center mb-8">
          <h2 className="text-[clamp(1.875rem,4vw,3rem)] font-semibold text-[#0A0E27] mb-2">
            {waitlistHeading}
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            {waitlistDescription}
          </p>
        </div>

        {!isSlider ? (
          /* Normal grid for 1–2 cards */
          <motion.div
            initial="hidden"
            animate="show"
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1, transition: { staggerChildren: 0.15 } },
            }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {WaitlistCardData.map((item, index) => (
              <WaitlistCard key={index} {...item} />
            ))}
          </motion.div>
        ) : (
          /* Slider for 3+ cards */
          <div className="relative">

            {/* LEFT ARROW */}
            <button
              ref={prevRef}
              className="
                cursor-pointer 
                absolute 
                top-1/2 
                -translate-y-1/2 
                z-10

                left-2         /* Mobile */
                md:-left-10    /* Desktop */
              "
            >
              <ChevronLeft
                size={32}          /* Mobile size */
                className="md:w-[42px] md:h-[42px]" /* Desktop size */
                strokeWidth={1.5}
              />
            </button>

            {/* RIGHT ARROW */}
            <button
              ref={nextRef}
              className="
                cursor-pointer 
                absolute 
                top-1/2 
                -translate-y-1/2 
                z-10

                right-2        /* Mobile */
                md:-right-10   /* Desktop */
              "
            >
              <ChevronRight
                size={32}          /* Mobile size */
                className="md:w-[42px] md:h-[42px]" /* Desktop size */
                strokeWidth={1.5}
              />
            </button>

            <Swiper
              modules={[Navigation]}
              spaceBetween={20}
              slidesPerView={1}
              breakpoints={{ 768: { slidesPerView: 2 } }}

              /* Fix navigation ref issue */
              onSwiper={(swiper) => {
                setTimeout(() => {
                  swiper.params.navigation.prevEl = prevRef.current;
                  swiper.params.navigation.nextEl = nextRef.current;

                  swiper.navigation.destroy();
                  swiper.navigation.init();
                  swiper.navigation.update();
                });
              }}
            >
              {WaitlistCardData.map((item, index) => (
                <SwiperSlide key={index}>
                  <WaitlistCard {...item} />
                </SwiperSlide>
              ))}
            </Swiper>

          </div>
        )}

      </div>
    </section>
  );
}
