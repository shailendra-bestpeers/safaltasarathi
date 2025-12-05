import React from "react";

const ProgressBar = ({ progress, saveToLocalStorage }) => {
  return (
    <div
      style={{
        marginBottom: "24px",
      }}
    >
      {/* Top Row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "8px",
        }}
      >
        <span
          style={{
            fontSize: "clamp(0.75rem, 1.5vw, 0.875rem)",
            fontWeight: 600,
          }}
        >
          Progress: {progress}%
        </span>

        <button
          onClick={saveToLocalStorage}
          style={{
            padding: "6px 16px",
            borderRadius: "8px",
            background: "rgb(255, 255, 255)",
            border: "1px solid rgb(229,231,235)", // gray-200
            cursor: "pointer",
            fontSize: "clamp(0.75rem, 1.5vw, 0.875rem)",
          }}
        >
          Save
        </button>
      </div>

      {/* Progress Bar Track */}
      <div
        style={{
          width: "100%",
          height: "8px",
          background: "rgb(255,255,255)", // white bar background
          borderRadius: "9999px",
          overflow: "hidden",
        }}
      >
        {/* Fill Bar */}
        <div
          style={{
            height: "100%",
            width: `${progress}%`,
            background: "rgb(59,130,246)", // sky-500
            transition: "width 0.3s",
          }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
