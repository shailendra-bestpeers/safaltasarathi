import React from "react";

export default function Textarea({ label, value, onChange, rows = 3, placeholder = "" }) {
  return (
    <div style={{ width: "100%" }}>
      
      {/* LABEL */}
      <label
        style={{
          display: "block",
          fontWeight: 600,
          marginBottom: "4px",
          fontSize: "clamp(0.875rem, 1.5vw, 1rem)", // responsive text
          color: "#1e293b", // slate-800
        }}
      >
        {label}
      </label>

      {/* TEXTAREA */}
      <textarea
        rows={rows}
        value={value ?? ""}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: "100%",
          padding: "8px", 
          border: "1px solid rgb(229,231,235)", // gray-200/300 soft border
          borderRadius: "8px",
          fontSize: "clamp(0.875rem, 1.5vw, 1rem)", // responsive
          background: "#ffffff",
          outline: "none",
          resize: "vertical",
          lineHeight: "1.5",
        }}
      ></textarea>
    </div>
  );
}
