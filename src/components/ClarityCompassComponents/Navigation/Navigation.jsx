import React from "react";

const Navigation = () => {
  const tabs = [
    "Wins",
    "Profile",
    "Superpower",
    "Smart Goal",
    "Vision",
    "Commit",
  ];

  return (
    <nav
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "clamp(8px, 2vw, 12px)",
        marginBottom: "24px",
      }}
    >
      {tabs.map((tab) => (
        <a
          key={tab}
          href={`#${tab.replace(" ", "")}`} // handles "Smart Goal"
          style={{
            padding: "8px 16px",
            borderRadius: "9999px",
            background: "rgb(255,255,255)",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            fontSize: "clamp(0.75rem, 1.5vw, 0.875rem)",
            textDecoration: "none",
            color: "rgb(15,23,42)", // slate-900
            textTransform: "capitalize",
          }}
        >
          {tab}
        </a>
      ))}
    </nav>
  );
};

export default Navigation;
