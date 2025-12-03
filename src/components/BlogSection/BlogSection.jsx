import blogData, { blogPagedata } from "./blogData";
import BlogCard from "./card/BlogCard";

export default function BlogSection() {
  return (
    <section id="blogs" className="py-[clamp(60px,10vw,100px)] bg-[#F8FAFC]">
      <div className="max-w-[1200px] mx-auto px-[clamp(16px,4vw,24px)]">
        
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

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-8">
          {blogData.map((blog, index) => (
            <BlogCard key={index} blog={blog} />
          ))}
        </div>
      </div>
    </section>
  );
}
