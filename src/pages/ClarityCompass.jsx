import { useState, useEffect } from "react";
import clarityData from "../components/ClarityCompassComponents/clarityData";

import Section from "../components/ClarityCompassComponents/Section/Section";
import Input from "../components/ClarityCompassComponents/Input/Input";
import InputGroup from "../components/ClarityCompassComponents/InputGroup/InputGroup";
import Textarea from "../components/ClarityCompassComponents/Textarea/Textarea";

import useProgress from "../hooks/useProgress";
import { exportToPDF, exportToPNG } from "../utils/pdfExport";

import Certificate from "../components/ClarityCompassComponents/Certificate/Certificate";
import Header from "../components/ClarityCompassComponents/Header/Header";
import Navigation from "../components/ClarityCompassComponents/Navigation/Navigation";
import ProgressBar from "../components/ClarityCompassComponents/ProgressBar/ProgressBar";
import Footer from "../components/ClarityCompassComponents/Footer/Footer";

export default function ClarityCompass() {
  const [data, setData] = useState(clarityData);
  const [errors, setErrors] = useState({
  fullName: "",
  phone: "",
  email: "",
  date: "",
});

  // ---------------- LOAD FROM LOCAL STORAGE ----------------
  useEffect(() => {
    const saved = localStorage.getItem("clarityData");
    if (saved) {
      try {
        setData(JSON.parse(saved));
      } catch (err) {
        console.error("Invalid local storage data:", err);
      }
    }
  }, []);

  const progress = useProgress(data);


  const validateCommitField = (field, value) => {
  let msg = "";

  switch (field) {
    case "fullName":
      if (!value.trim()) msg = "Full name is required.";
      else if (value.trim().length < 3) msg = "Must be at least 3 characters.";
      break;

    case "phone":
      if (!value.trim()) msg = "Phone number is required.";
      else if (!/^[0-9]{10}$/.test(value))
        msg = "Phone must be exactly 10 digits.";
      break;

    case "email":
      if (!value.trim()) msg = "Email is required.";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
        msg = "Invalid email format.";
      break;

    case "date":
      if (!value) msg = "Date is required.";
      break;

    default:
      break;
  }

  setErrors((prev) => ({ ...prev, [field]: msg }));
};


  // ---------------------------------------------------------
  // ✅ FIXED handleChange — supports nested + array + simple fields
  // ---------------------------------------------------------
  const handleChange = (
    section,
    field,
    value,
    index = null,
    subField = null
  ) => {
    setData((prev) => {
      const copy = structuredClone(prev);

      // Case 1 → Wins: achievements[index].achievement
      if (index !== null && subField) {
        copy[section][field][index][subField] = value;
        return copy;
      }

      // Case 2 → InputGroup arrays (hardSkills[index])
      if (index !== null) {
        copy[section][field][index] = value;
        return copy;
      }

      // Case 3 → Simple fields (superpower.who)
      copy[section][field] = value;

      return copy;
    });
  };

  // ADD MORE WIN ENTRY
  const addMoreWin = () => {
    setData((prev) => ({
      ...prev,
      wins: {
        achievements: [
          ...prev.wins.achievements,
          { achievement: "", reason: "", strength: "" },
        ],
      },
    }));
  };

  // CLEAR ALL DATA
  const clearAll = () => {
    localStorage.removeItem("clarityData");
    setData(clarityData);
  };

  // SAVE TO LOCAL STORAGE
  const saveToLocalStorage = () => {
    localStorage.setItem("clarityData", JSON.stringify(data));
    alert("Data saved!");
  };

  // PDF / PNG exports
  const downloadFullPDF = () =>
    exportToPDF("clarity-page", "ClarityCompass.pdf");
  const downloadCertificatePNG = () =>
    exportToPNG("certificate-section", "Certificate.png");

  return (
    <div
      id="clarity-page"
      style={{
        minHeight: "100vh",
        background: "rgb(237 246 254)",
        padding: "48px",
      }}
    >
      {/* Hidden Certificate */}
      <div style={{ position: "absolute", left: "-9999px", top: 0 }}>
        <div id="certificate-section">
          <Certificate data={data} />
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div style={{ maxWidth: "1200px", margin: "40px auto" }}>
        <Header />

        <Navigation />

        <ProgressBar
          progress={progress}
          saveToLocalStorage={saveToLocalStorage}
        />

        {/* -----------------------------------------------------
            1) WINS
        ------------------------------------------------------ */}
        <Section
          id="Wins"
          title="1) Celebrate Your Wins"
          subtitle="🌟 Proof You're Closer Than You Think"
        >
          <p
            style={{
              fontSize: "clamp(0.875rem, 1.5vw, 1rem)",
              color: "rgb(100,116,139)",
              marginBottom: "16px",
              lineHeight: "1.6",
            }}
          >
            You're already better than you think. This section is here to wake
            up your inner strength. Write down 1–3 real wins.
          </p>

          {data.wins.achievements.map((item, index) => (
            <div
              key={index}
              style={{
                marginBottom: "24px",
                paddingBottom: "16px",
                borderBottom: "1px solid rgb(229,231,235)",
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(250px, 1fr))",
                  gap: "16px",
                }}
              >
                <Input
                  label="Achievement"
                  value={item.achievement}
                  placeholder="e.g., Organized college fest"
                  onChange={(v) =>
                    handleChange(
                      "wins",
                      "achievements",
                      v,
                      index,
                      "achievement"
                    )
                  }
                />

                <Input
                  label="Why it felt good"
                  value={item.reason}
                  placeholder="e.g., Everyone enjoyed it"
                  onChange={(v) =>
                    handleChange("wins", "achievements", v, index, "reason")
                  }
                />

                <Input
                  label="Strength used"
                  value={item.strength}
                  placeholder="e.g., Leadership"
                  onChange={(v) =>
                    handleChange("wins", "achievements", v, index, "strength")
                  }
                />
              </div>
            </div>
          ))}

          <div style={{ textAlign: "center", marginTop: "24px" }}>
            <button
              onClick={addMoreWin}
              style={{
                padding: "10px 20px",
                backgroundColor: "rgb(59,130,246)",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              Add More
            </button>
          </div>
        </Section>

        {/* -----------------------------------------------------
            2) PROFILE
        ------------------------------------------------------ */}
        <Section
          id="Profile"
          title="2) Your Profile"
          subtitle="🔧 Your Success Toolkit"
        >
          <p
            style={{
              fontSize: "clamp(0.875rem, 1.5vw, 1rem)",
              color: "rgb(100,116,139)",
              marginBottom: "16px",
              lineHeight: "1.6",
            }}
          >
            These aren't just skills — they're your strongest assets.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "16px",
            }}
          >
            <InputGroup
              label="Hard skills"
              list={data.profile.hardSkills}
              onChange={(v, i) => handleChange("profile", "hardSkills", v, i)}
            />

            <InputGroup
              label="Soft skills"
              list={data.profile.softSkills}
              onChange={(v, i) => handleChange("profile", "softSkills", v, i)}
            />

            <InputGroup
              label="Passions"
              list={data.profile.passions}
              onChange={(v, i) => handleChange("profile", "passions", v, i)}
            />
          </div>

          <div
            style={{
              padding: "16px",
              background: "rgb(219,234,254)",
              borderRadius: "12px",
              fontStyle: "italic",
              marginTop: "16px",
            }}
          >
            The more you understand your strengths and passions, the more people
            see your value.
          </div>
        </Section>

        {/* -----------------------------------------------------
            3) SUPERPOWER
        ------------------------------------------------------ */}
        <Section
          id="Superpower"
          title="3) Superpower (One-liner)"
          subtitle="⚡ Your Story in a Single Line"
        >
          <p
            style={{
              fontSize: "clamp(0.875rem, 1.5vw, 1rem)",
              color: "rgb(100,116,139)",
              marginBottom: "16px",
            }}
          >
            You're more than a resume. Define your one-line identity.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "16px",
            }}
          >
            <Input
              label="Who I am"
              value={data.superpower.who}
              placeholder="e.g., curious problem-solver"
              onChange={(v) => handleChange("superpower", "who", v)}
            />

            <Input
              label="What I do best"
              value={data.superpower.best}
              placeholder="e.g., simplifying ideas"
              onChange={(v) => handleChange("superpower", "best", v)}
            />

            <Input
              label="What I love"
              value={data.superpower.love}
              placeholder="e.g., helping others"
              onChange={(v) => handleChange("superpower", "love", v)}
            />

            <Input
              label="Who I help"
              value={data.superpower.help}
              placeholder="e.g., students, teams"
              onChange={(v) => handleChange("superpower", "help", v)}
            />

            <Input
              label="Impact"
              value={data.superpower.impact}
              placeholder="e.g., build useful products"
              onChange={(v) => handleChange("superpower", "impact", v)}
            />
          </div>
        </Section>

        {/* -----------------------------------------------------
            4) SMART GOAL
        ------------------------------------------------------ */}
        <Section
          id="SmartGoal"
          title="4) Your SMART Goal"
          subtitle="🎯 Turn Your Dream into a Done Deal"
        >
          <p
            style={{
              fontSize: "clamp(0.875rem, 1.5vw, 1rem)",
              color: "rgb(100,116,139)",
              marginBottom: "16px",
            }}
          >
            A dream becomes a plan when it becomes SMART.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "16px",
            }}
          >
            <Input
              label="Specific"
              value={data.smartGoal.specific}
              onChange={(v) => handleChange("smartGoal", "specific", v)}
            />

            <Input
              label="Measurable"
              value={data.smartGoal.measurable}
              onChange={(v) => handleChange("smartGoal", "measurable", v)}
            />

            <Input
              label="Achievable"
              value={data.smartGoal.achievable}
              onChange={(v) => handleChange("smartGoal", "achievable", v)}
            />

            <Input
              label="Relevant"
              value={data.smartGoal.relevant}
              onChange={(v) => handleChange("smartGoal", "relevant", v)}
            />

            <Input
              label="Time-bound"
              value={data.smartGoal.timebound}
              onChange={(v) => handleChange("smartGoal", "timebound", v)}
            />
          </div>

          <div
            style={{
              padding: "16px",
              background: "rgb(219,234,254)",
              borderRadius: "12px",
              fontStyle: "italic",
              marginTop: "16px",
            }}
          >
            When your goal has a timeline, it becomes real.
          </div>
        </Section>

        {/* -----------------------------------------------------
            5) VISION
        ------------------------------------------------------ */}
        <Section
  id="Vision"
  title="5) Vision"
  subtitle="🌅 See It. Feel It. Build It."
>
  <p
    style={{
      fontSize: "clamp(0.875rem, 1.5vw, 1rem)",
      color: "rgb(100,116,139)",
      marginBottom: "16px",
    }}
  >
    Paint a simple picture of your future.
  </p>

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", // FIXED HERE
      gap: "16px",
      width: "100%",
    }}
  >
    <Textarea
      label="3 Years From Now — Career"
      value={data.vision.threeYears}
      onChange={(v) => handleChange("vision", "threeYears", v)}
    />

    <Textarea
      label="Skills & Knowledge"
      value={data.vision.skills}
      onChange={(v) => handleChange("vision", "skills", v)}
    />

    <Textarea
      label="A Day in Your Ideal Life"
      value={data.vision.day}
      onChange={(v) => handleChange("vision", "day", v)}
    />

    <Textarea
      label="The Difference You Make"
      value={data.vision.difference}
      onChange={(v) => handleChange("vision", "difference", v)}
    />
  </div>
</Section>


        {/* -----------------------------------------------------
            6) COMMIT
        ------------------------------------------------------ */}
        <Section
  id="Commit"
  title="6) Commitment"
  subtitle="📝 Your Promise to Yourself"
>
  <p
    style={{
      fontSize: "clamp(0.875rem, 1.5vw, 1rem)",
      color: "rgb(100,116,139)",
      marginBottom: "16px",
    }}
  >
    This is your promise to the future you.
  </p>

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      gap: "16px",
    }}
  >
    {/* FULL NAME */}
    <div>
      <Input
        label="Full name"
        value={data.commit.fullName}
        onChange={(v) => {
          handleChange("commit", "fullName", v);
          validateCommitField("fullName", v);
        }}
      />
      {errors.fullName && (
        <p style={{ color: "red", fontSize: "12px", marginTop: "4px" }}>
          {errors.fullName}
        </p>
      )}
    </div>

    {/* PHONE */}
    <div>
      <Input
        label="Phone"
        value={data.commit.phone}
        onChange={(v) => {
          handleChange("commit", "phone", v);
          validateCommitField("phone", v);
        }}
      />
      {errors.phone && (
        <p style={{ color: "red", fontSize: "12px", marginTop: "4px" }}>
          {errors.phone}
        </p>
      )}
    </div>

    {/* EMAIL */}
    <div>
      <Input
        label="Email"
        value={data.commit.email}
        onChange={(v) => {
          handleChange("commit", "email", v);
          validateCommitField("email", v);
        }}
      />
      {errors.email && (
        <p style={{ color: "red", fontSize: "12px", marginTop: "4px" }}>
          {errors.email}
        </p>
      )}
    </div>

    {/* DATE */}
    <div>
      <Input
        type="date"
        label="Date"
        value={data.commit.date}
        onChange={(v) => {
          handleChange("commit", "date", v);
          validateCommitField("date", v);
        }}
      />
      {errors.date && (
        <p style={{ color: "red", fontSize: "12px", marginTop: "4px" }}>
          {errors.date}
        </p>
      )}
    </div>
  </div>

  <div
    style={{
      padding: "16px",
      background: "rgb(219,234,254)",
      borderRadius: "12px",
      fontStyle: "italic",
      marginTop: "16px",
    }}
  >
    Your journey begins today.
  </div>
</Section>


        {/* FOOTER */}
        <Footer
          clearAll={clearAll}
          downloadFullPDF={downloadFullPDF}
          downloadCertificatePNG={downloadCertificatePNG}
        />
      </div>
    </div>
  );
}
