import React from "react";

export default function Certificate({ data }) {
  // Auto pull data from form
  const name = data?.commit?.fullName || "Your Name";

  // Auto generate date (today)
  const awardedOn =
    data?.commit?.date ||
    new Date().toISOString().split("T")[0];

  // Auto certificate ID
  const certificateId =
    "CC-" + Math.floor(100000 + Math.random() * 900000);

  // Superpower statement
  const who = data?.superpower?.who || "___";
  const best = data?.superpower?.best || "___";
  const love = data?.superpower?.love || "___";
  const help = data?.superpower?.help || "___";
  const impact = data?.superpower?.impact || "___";

  return (
    <div
      id="certificate-section"
      style={{
        position: "relative",
        borderRadius: "16px",
        padding: "40px",
        boxShadow: "0 24px 48px rgba(0,0,0,0.18)",
        border: "8px solid white",
        overflow: "hidden",
        background: "linear-gradient(135deg,#667eea 0%,#764ba2 100%)",
      }}
    >
      {/* Corner Decorations */}
      <div
        style={{
          position: "absolute",
          top: "20px",
          left: "20px",
          width: "80px",
          height: "80px",
          borderTop: "4px solid rgba(255,255,255,0.3)",
          borderLeft: "4px solid rgba(255,255,255,0.3)",
          borderTopLeftRadius: "6px",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: "20px",
          right: "20px",
          width: "80px",
          height: "80px",
          borderTop: "4px solid rgba(255,255,255,0.3)",
          borderRight: "4px solid rgba(255,255,255,0.3)",
          borderTopRightRadius: "6px",
        }}
      />

      {/* Main Content */}
      <div
        style={{
          textAlign: "center",
          position: "relative",
          zIndex: 2,
          color: "white",
        }}
      >
        {/* Title */}
        <div
          style={{
            display: "inline-block",
            padding: "10px 20px",
            background: "rgba(255,255,255,0.12)",
            borderRadius: "999px",
            marginBottom: "20px",
            boxShadow: "0 3px 6px rgba(0,0,0,0.12)",
          }}
        >
          <h1
            style={{
              paddingBottom:"22px",
              paddingLeft:"5px",
              paddingRight:"5px",
              fontSize: "30px",
              fontWeight: "800",
              letterSpacing: "1.2px",
              background: "linear-gradient(135deg,#667eea,#764ba2)",
              WebkitBackgroundClip: "text",
              color: "black",
              margin: 0,
            }}
          >
            Certificate of Clarity & Action
          </h1>
        </div>

        <p
          style={{
            marginTop: "20px",
            fontSize: "22px",
            fontWeight: 500,
          }}
        >
          This certificate is proudly awarded to
        </p>

        {/* Name Box */}
        <div
          style={{
            marginTop: "30px",
            display: "inline-block",
            background: "rgba(255,255,255,0.9)",
            padding: "30px",
            borderRadius: "20px",
            border: "3px solid rgba(253,224,71,0.3)",
            boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
          }}
        >
          <span
            style={{
              fontSize: "70px",
              fontWeight: "800",
              fontFamily: "Georgia, serif",
              color: "#1a1a1a",
            }}
          >
            {name}
          </span>
        </div>

        <p
          style={{
            marginTop: "30px",
            fontSize: "22px",
            fontWeight: 500,
            color: "rgba(255,255,255,0.9)",
          }}
        >
          for successfully completing the Clarity Journey and defining their
          unique
        </p>

        {/* Section Title */}
        <div
          style={{
            marginTop: "12px",
            fontSize: "30px",
            fontWeight: "700",
          }}
        >
          Superpower Statement
        </div>

        {/* Statement Box */}
        <div
          style={{
            marginTop: "30px",
            maxWidth: "700px",
            marginLeft: "auto",
            marginRight: "auto",
            padding: "30px",
            background: "white",
            color: "#1e293b",
            fontStyle: "italic",
            fontSize: "22px",
            border: "3px solid rgba(253,224,71,0.4)",
            borderRadius: "20px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
            lineHeight: "1.6",
          }}
        >
          {`"As ${who}, I use my talent for ${best}, fueled by my passion for ${love}, to help ${help} ${impact}."`}
        </div>

        {/* Footer Signatures */}
        <div
          style={{
            marginTop: "40px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "24px",
            alignItems: "end",
          }}
        >
          {/* Left */}
          <div>
            <div
              style={{
                width: "240px",
                height: "55px",
                borderBottom: "5px solid rgba(255,255,255,0.85)",
                marginBottom: "10px",
                boxShadow: "0 3px 6px rgba(0,0,0,0.12)",
              }}
            />

            <div
              style={{
                fontFamily: "serif",
                fontWeight: 700,
                fontSize: "25px",
              }}
            >
              Rozgar Sarathi
            </div>

            <div
              style={{
                fontSize: "18px",
                color: "rgba(255,255,255,0.9)",
              }}
            >
              Guidance Partner
            </div>
          </div>

          {/* Center Box */}
          <div
            style={{
              textAlign: "center",
              background: "rgba(255,255,255,0.95)",
              padding: "20px",
              borderRadius: "14px",
              boxShadow: "0 6px 16px rgba(0,0,0,0.18)",
            }}
          >
            <div
              style={{
                fontSize: "15px",
                color: "#64748b",
                fontWeight: 600,
              }}
            >
              Awarded on:
            </div>

            <div
              style={{
                fontSize: "22px",
                fontWeight: 700,
                color: "#0284c7",
              }}
            >
              {awardedOn}
            </div>

            <div
              style={{
                marginTop: "10px",
                fontSize: "15px",
                color: "#64748b",
                fontWeight: 600,
              }}
            >
              Certificate ID
            </div>

            <div
              style={{
                fontFamily: "monospace",
                fontSize: "18px",
                fontWeight: 700,
                color: "#1d4ed8",
              }}
            >
              {certificateId}
            </div>
          </div>

          {/* Right */}
          <div style={{ textAlign: "right" }}>
            <div
              style={{
                width: "240px",
                height: "55px",
                borderBottom: "5px solid rgba(255,255,255,0.85)",
                marginBottom: "10px",
                marginLeft: "auto",
                boxShadow: "0 3px 6px rgba(0,0,0,0.12)",
              }}
            />

            <div
              style={{
                fontFamily: "serif",
                fontWeight: 700,
                fontSize: "25px",
              }}
            >
              Safaltha Sarthi
            </div>

            <div
              style={{
                fontSize: "18px",
                color: "rgba(255,255,255,0.9)",
              }}
            >
              Success Partner
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
