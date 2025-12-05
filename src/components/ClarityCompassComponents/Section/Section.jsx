import React from "react";

export default function Section({ id, title, subtitle, children }) {
  return (
    <section
      id={id}
      style={{
        background: "#ffffff",
        padding: "32px", // increased from 24px
        borderRadius: "14px",
        boxShadow: "0 3px 8px rgba(0,0,0,0.12)",
        marginBottom: "32px", // increased spacing
      }}
    >
      <h2
        style={{
          fontSize: "26px", // 20px → 26px (+25%+)
          fontWeight: "700",
          marginBottom: "8px",
          color: "#0f172a",
        }}
      >
        {title}
      </h2>

      <p
        style={{
          color: "#0284c7",
          fontWeight: "600",
          fontSize: "18px", // increased
          marginBottom: "20px",
        }}
      >
        {subtitle}
      </p>

      {children}
    </section>
  );
}
