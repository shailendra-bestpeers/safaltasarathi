import React from 'react';
import { useParams } from 'react-router-dom';
import { Clock, Calendar, ArrowLeft, Share2, Bookmark } from 'lucide-react';
import blogData from "../../../../../../app/data/blog/blogData";

const Blog03 = () => {
  const { blogId } = useParams();
  const blog = blogData.find((item) => item.id == blogId);

  if (!blog) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Blog post not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      {/* Back Button */}
      <div className="max-w-4xl mx-auto mb-6">
        <button 
          onClick={() => window.history.back()}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors duration-200 group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-200" />
          <span className="font-medium">Back to Blogs</span>
        </button>
      </div>

      {/* Main Content */}
      <article className="max-w-4xl mx-auto">
        {/* Hero Image with Overlay */}
        <div className="relative rounded-2xl overflow-hidden shadow-2xl mb-8 group">
          <img
            src={blog.img}
            alt={blog.title}
            className="w-full h-96 object-cover transform group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          
          {/* Category Badge */}
          <div className="absolute top-6 left-6">
            <span className={`px-4 py-2 rounded-full text-sm font-semibold text-white backdrop-blur-md bg-white/20 ${blog.border} shadow-lg`}>
              {blog.category || 'Article'}
            </span>
          </div>
        </div>

        {/* Content Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 relative overflow-hidden">
          {/* Decorative Element */}
          <div className={`absolute top-0 left-0 w-2 h-32 ${blog.border.replace('border-', 'bg-')}`} />
          
          {/* Meta Information */}
          <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{blog.time}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{blog.date || 'Recently Published'}</span>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            {blog.title}
          </h1>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 mb-8 pb-8 border-b border-gray-200">
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors duration-200">
              <Share2 className="w-4 h-4" />
              <span className="text-sm font-medium">Share</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors duration-200">
              <Bookmark className="w-4 h-4" />
              <span className="text-sm font-medium">Save</span>
            </button>
          </div>

          {/* Description */}
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed text-lg">
              {blog.desc}
            </p>
          </div>

          {/* Author Section (Optional) */}
          {blog.author && (
            <div className="mt-12 pt-8 border-t border-gray-200">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-xl font-bold">
                  {blog.author.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{blog.author}</p>
                  <p className="text-sm text-gray-500">Author</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </article>
    </div>
  );
};

export default Blog03;