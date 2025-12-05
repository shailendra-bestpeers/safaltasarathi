import React from "react";

const Header = () => {
  return (
    <header
      style={{
        textAlign: "center",
        marginBottom: "clamp(24px, 4vw, 48px)",
      }}
    >
      {/* MAIN HEADING */}
      <h1
        style={{
          fontSize: "clamp(2rem, 6vw, 3.5rem)",
          fontWeight: 800,
          color: "rgb(59,130,246)", // sky-600
          marginBottom: "16px",
        }}
      >
        Clarity Compass
      </h1>

      {/* SUBHEADING */}
      <h2
        style={{
          fontSize: "clamp(1.5rem, 4vw, 2rem)",
          fontWeight: 700,
          color: "rgb(15,23,42)", // slate-900
          marginBottom: "24px",
        }}
      >
        From Stuck to Unstoppable
      </h2>

      {/* DESCRIPTION BLOCK */}
      <div
        style={{
          fontSize: "clamp(0.9rem, 2vw, 1.1rem)",
          color: "rgb(15,23,42)",
          lineHeight: "1.6",
          marginBottom: "24px",
        }}
      >
        <p style={{ marginBottom: "12px" }}>
          This Clarity Compass is worth <strong>₹1,999</strong> — and you're
          getting it for <strong>FREE</strong>.
        </p>

        <p style={{ marginBottom: "12px" }}>
          Thanks to <strong>Safalta Sarathi</strong>, you now have access to a
          premium career clarity system designed to take you:
        </p>

        <p
          style={{
            fontWeight: 600,
            color: "rgb(59,130,246)", // sky-600
          }}
        >
          From Confusion → to Clarity → to Confidence → to Getting Hired → to
          Becoming Unstoppable.
        </p>

        <p style={{ fontWeight: 400, color: "black" }}>
          Use it fully. Own it deeply. <br />
          You're already ahead — now keep going.
        </p>
      </div>

      {/* MESSAGE BOX */}
      <div
        style={{
          margin: "0 auto",
          padding: "clamp(16px, 3vw, 24px)",
          background: "rgb(219,234,254)", // sky-100
          borderRadius: "12px",
          maxWidth: "700px",
        }}
      >
        <p
          style={{
            fontSize: "clamp(1rem, 2vw, 1.2rem)",
            fontWeight: 600,
            marginBottom: "8px",
          }}
        >
          A message from Safalta Sarathi
        </p>

        <p
          style={{
            fontSize: "clamp(0.875rem, 1.5vw, 1rem)",
            color: "rgb(100,116,139)", // slate-500
          }}
        >
          This isn't just a form — it's your turning point. Every answer you
          write is a step out of confusion and into clarity.
        </p>
      </div>
    </header>
  );
};

export default Header;
