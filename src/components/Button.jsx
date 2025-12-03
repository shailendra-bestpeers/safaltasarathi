import React from "react";

const Button = ({
  text = "Click Me",
  bg = "linear-gradient(135deg, rgb(59, 130, 246) 0%, rgb(37, 99, 235) 100%)",
  color = "#fff",
  height,
  width,
  href,
  onClick,
}) => {
  const styles = {
    background: bg,
    color,
    border: "none",
    borderRadius: "8px",
    padding: "10px 20px",
    fontWeight: 600,
    textDecoration: "none",
    minHeight: "40px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "rgba(59, 130, 246, 0.4) 0px 4px 14px",
    marginTop: "8px",
    transition: "0.3s",
    cursor: "pointer",

    ...(height && { height }),
    ...(width && { width }),
  };

  if (href) {
    return (
      <a href={href} style={styles}>
        {text}
      </a>
    );
  }

  return (
    <button style={styles} onClick={onClick}>
      {text}
    </button>
  );
};

export default Button;
