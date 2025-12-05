import { sidebarData } from "../sectionsData";


export default function Sidebar({ sections, checked, onToggle }) {
  return (
    <aside
      className="print_hide hidden lg:block blog-sidebar"
      style={{
        width: "25%",
        position: "sticky",
        top: "2rem",
        alignSelf: "flex-start",
      }}
    >
      <div
        id="toc-container"
        className="bg-white p-6 rounded-xl shadow-md border border-gray-200"
      >
        {/* TITLE */}
        <h2 className="toc-title text-[18px] font-semibold text-gray-700 mb-4">
          {sidebarData.title}
        </h2>

        {/* LIST */}
        <ul id="toc-list" className="space-y-1">
          {sections.map((s) => {
            const isChecked = !!checked[s.id];
            return (
              <li
                key={s.id}
                className="toc-item flex items-start gap-3 py-1"
              >
                {/* CHECKBOX */}
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => onToggle(s.id)}
                  className="toc-checkbox w-5 h-5 mt-1 accent-[#0d3d67] cursor-pointer"
                />

                {/* LINK */}
                <a
                  href={`#${s.id}`}
                  className={`toc-link block w-full font-semibold text-[14px] transition ${
                    isChecked
                      ? "line-through text-gray-400"
                      : "text-gray-700 hover:underline"
                  }`}
                >
                  {s.title}
                </a>
              </li>
            );
          })}
        </ul>

        {/* PRINT BUTTON */}
        <div className="toc-print-button-container mt-4">
          <button
            onClick={() => window.print()}
            className="btn btn-primary w-full flex items-center justify-center gap-2 bg-[#0d3d67] text-white py-2.5 rounded-lg text-sm font-semibold"
          >
            {/* ICON */}
            <svg
              className="btn-icon w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m4 0v3a1 1 0 001 1h2a1 1 0 001-1v-3m2-10h-6a2 2 0 00-2 2v2h10V9a2 2 0 00-2-2z"
              ></path>
            </svg>

            {sidebarData.printButton}
          </button>
        </div>
      </div>
    </aside>
  );
}
