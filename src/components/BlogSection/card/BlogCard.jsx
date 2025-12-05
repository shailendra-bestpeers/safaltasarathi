import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function BlogCard({ blog }) {
  const navigate = useNavigate();
  return (
    <div
      className={`bg-white ${blog.border} rounded-2xl overflow-hidden shadow-md cursor-pointer flex flex-col transition-all duration-300 hover:-translate-y-1`}
    >
      {/* Blog Image */}
      <div className="h-[220px] bg-slate-100 flex items-center justify-center overflow-hidden">
        <img
          src={blog.img}
          alt={blog.title}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <span className="text-slate-500 text-sm mb-2 font-medium">
          {blog.time}
        </span>

        <h3 className="text-[clamp(1.25rem,2vw,1.5rem)] font-bold text-slate-900 mb-3 leading-snug">
          {blog.title}
        </h3>

        <p className="text-slate-600 text-[clamp(0.9rem,1.5vw,1rem)] mb-5 flex-1">
          {blog.desc}
        </p>

        <button
          style={{ width: "10em" }}
          className=" cursor-pointer
            border-2 border-slate-900 
            text-slate-900 font-semibold 
            px-4 py-2      
            rounded-lg 
            inline-flex items-center gap-2 
            transition 
            hover:bg-blue-500 hover:text-white 
            hover:border-transparent     
          "
          onClick={()=>navigate(`/blog/${blog.id}`)} 
        >
          {blog.buttonname}
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
