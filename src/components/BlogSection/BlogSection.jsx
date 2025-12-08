import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import blogData, { blogPagedata } from "../../../app/data/blog/blogData";
import BlogCard from "./card/BlogCard";

export default function BlogSection() {
  const isSlider = blogData.length >= 3;

  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section id="blogs" className="py-[clamp(60px,10vw,100px)] bg-[#F8FAFC]">
      <div className="max-w-[1200px] mx-auto px-[clamp(16px,4vw,24px)]">
        
        {/* Heading */}
        <div className="text-center mb-[clamp(40px,6vw,60px)]">
          <div className="inline-block bg-blue-100 text-blue-500 px-5 py-2 rounded-lg text-sm font-bold uppercase tracking-wide mb-4">
            {blogPagedata.heading}
          </div>

          <h2 className="text-[clamp(2rem,5vw,3rem)] font-bold text-slate-900 mb-4 leading-tight">
            {blogPagedata.subHeading}
          </h2>

          <p className="text-slate-500 text-[clamp(1rem,2vw,1.25rem)] leading-relaxed max-w-[700px] mx-auto">
            {blogPagedata.paragraph}
          </p>
        </div>

        {/* If 1–2 blogs → GRID */}
        {!isSlider ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {blogData.map((blog, index) => (
              <BlogCard key={index} blog={blog} />
            ))}
          </div>
        ) : (
          /* If 3+ blogs → SLIDER */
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
                left-2 
                md:-left-10
              "
            >
              <ChevronLeft size={32} strokeWidth={1.5} />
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
                right-2 
                md:-right-10
              "
            >
              <ChevronRight size={32} strokeWidth={1.5} />
            </button>

            <Swiper
              modules={[Navigation]}
              spaceBetween={20}
              slidesPerView={1}
              breakpoints={{
                640: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
              }}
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
              {blogData.map((blog, index) => (
                <SwiperSlide key={index}>
                  <BlogCard blog={blog} />
                </SwiperSlide>
              ))}
            </Swiper>

          </div>
        )}

      </div>
    </section>
  );
}
