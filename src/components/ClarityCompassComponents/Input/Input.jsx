export default function Input({
  label,
  value,
  onChange,
  placeholder = "",
  type = "text",
  maxLength,
  styleOverride = {},
}) {
  return (
    <div style={{ width: "100%" }}>
      <label
        style={{
          fontWeight: 600,
          display: "block",
          marginBottom: "4px",
          fontSize: "clamp(0.875rem, 1.5vw, 1rem)",
          ...styleOverride,
        }}
      >
        {label}
      </label>

      <input
        type={type}
        value={value ?? ""}
        maxLength={maxLength}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: "100%",
          padding: "8px 0",
          border: "none",
          borderBottom: "1px solid rgb(229,231,235)",
          background: "transparent",
          fontSize: "clamp(0.875rem, 1.5vw, 1rem)",
          outline: "none",
          ...styleOverride,
        }}
      />
    </div>
  );
}
