import React from "react";

export default function InputGroup({ label, list = [], onChange }) {
  return (
    <div style={{ width: "100%" }}>
      {/* LABEL */}
      <label
        style={{
          display: "block",
          fontWeight: 600,
          marginBottom: "4px",
          fontSize: "clamp(0.875rem, 1.5vw, 1rem)", // responsive
          color: "#1e293b",
          textTransform: "capitalize",
        }}
      >
        {label}
      </label>

      {/* INPUT FIELDS */}
      {list.map((item, index) => (
        <input
          key={index}
          value={item ?? ""}
          onChange={(e) => onChange(e.target.value, index)}
          placeholder=""
          style={{
            width: "100%",
            padding: "8px 0",
            borderTop: "none",
            borderRight: "none",
            borderBottom: "1px solid rgb(229,231,235)", // soft gray border
            borderLeft: "none",
            background: "transparent",
            fontSize: "clamp(0.875rem, 1.5vw, 1rem)", // responsive
            marginTop: index === 0 ? "0px" : "8px",
            outline: "none",
          }}
        />
      ))}
    </div>
  );
}
