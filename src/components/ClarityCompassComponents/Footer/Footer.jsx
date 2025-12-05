import React from "react";

const Footer = ({ clearAll, downloadFullPDF, downloadCertificatePNG }) => {
  return (
    <footer
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "12px",
        justifyContent: "center",
        marginTop: "32px",
      }}
    >
      {/* CLEAR ALL */}
      <button
        onClick={clearAll}
        style={{
          padding: "12px 24px",
          borderRadius: "8px",
          background: "#ffffff",
          border: "1px solid rgb(229,231,235)",
          cursor: "pointer",
          fontWeight: 600,
          fontSize: "clamp(0.85rem, 1.8vw, 1rem)",
        }}
      >
        Clear All
      </button>

      {/* DOWNLOAD PDF */}
      <button
        onClick={downloadFullPDF}
        title="Download worksheet PDF"
        style={{
          padding: "12px 24px",
          borderRadius: "8px",
          background: "rgb(59,130,246)", // sky-500
          color: "#ffffff",
          border: "none",
          cursor: "pointer",
          fontWeight: 600,
          fontSize: "clamp(0.85rem, 1.8vw, 1rem)",
        }}
      >
        Download PDF
      </button>

      {/* DOWNLOAD CERTIFICATE */}
      <button
        onClick={downloadCertificatePNG}
        style={{
          padding: "12px 24px",
          borderRadius: "8px",
          background: "rgb(59,130,246)",
          color: "#ffffff",
          border: "none",
          cursor: "pointer",
          fontWeight: 600,
          opacity: 1,
          fontSize: "clamp(0.85rem, 1.8vw, 1rem)",
        }}
      >
        Download Certificate
      </button>
    </footer>
  );
};

export default Footer;
