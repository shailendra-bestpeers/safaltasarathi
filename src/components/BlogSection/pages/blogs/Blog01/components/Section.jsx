import Notes from "./Notes";

export default function Section({ id, title, subtitle, content, checked, onToggle }) {
  return (
    <section
      id={id}
      className="blog-section-box bg-white p-6 rounded-xl border border-gray-200 shadow-sm"
    >
      {/* TITLE + CHECKBOX */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="blog-section-title text-[22px] font-bold leading-tight">
            {title}
          </h2>

          {subtitle && (
            <p className="text-gray-600 text-[15px] leading-snug mt-1">
              {subtitle}
            </p>
          )}
        </div>

        <label className="flex items-center gap-2 text-[14px] cursor-pointer">
          <input
            type="checkbox"
            checked={checked}
            onChange={onToggle}
            className="w-4 h-4 accent-[#0d3d67] cursor-pointer"
          />
          <span>{checked ? "Done" : "Mark"}</span>
        </label>
      </div>

      {/* CONTENT — EXACT TYPOGRAPHY */}
      <div
        className="mt-3 text-[15px] leading-relaxed text-gray-800"
        dangerouslySetInnerHTML={{ __html: content }}
      />

      {/* NOTES */}
      <div className="mt-4">
        <Notes id={id} />
      </div>
    </section>
  );
}
