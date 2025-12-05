// ClarityCompassData.js
// Full structured metadata + default fields extracted from ClarityCompass UI

const ClarityCompassData = {
  // -------------------------------------------------
  // CERTIFICATE
  // -------------------------------------------------
  certificate: {
    name: "Your Name",
    awardedOn: "",
    id: "",
  },

  // -------------------------------------------------
  // 1) WINS
  // -------------------------------------------------
  wins: {
    title: "1) Celebrate Your Wins",
    subtitle: "🌟 Proof You're Closer Than You Think",
    description:
      "You're already better than you think. This section is here to wake up your inner strength. Write down 1–3 real wins.",

    achievements: [
      { achievement: "", reason: "", strength: "" },
    ],

    labels: {
      achievement: "Achievement",
      reason: "Why it felt good",
      strength: "Strength used",
    },

    placeholders: {
      achievement: "e.g., Organized college fest",
      reason: "e.g., Everyone enjoyed it",
      strength: "e.g., Leadership",
    },
  },

  // -------------------------------------------------
  // 2) PROFILE
  // -------------------------------------------------
  profile: {
    title: "2) Your Profile",
    subtitle: "🔧 Your Success Toolkit",
    description: "These aren't just skills — they're your strongest assets.",

    hardSkills: ["", ""],
    softSkills: ["", ""],
    passions: ["", ""],

    labels: {
      hardSkills: "Hard skills",
      softSkills: "Soft skills",
      passions: "Passions",
    },
  },

  // -------------------------------------------------
  // 3) SUPERPOWER
  // -------------------------------------------------
  superpower: {
    title: "3) Superpower (One-liner)",
    subtitle: "⚡ Your Story in a Single Line",
    description: "You're more than a resume. Define your one-line identity.",

    who: "",
    best: "",
    love: "",
    help: "",
    impact: "",

    labels: {
      who: "Who I am",
      best: "What I do best",
      love: "What I love",
      help: "Who I help",
      impact: "Impact",
    },

    placeholders: {
      who: "e.g., curious problem-solver",
      best: "e.g., simplifying ideas",
      love: "e.g., helping others",
      help: "e.g., students, teams",
      impact: "e.g., build useful products",
    },
  },

  // -------------------------------------------------
  // 4) SMART GOAL
  // -------------------------------------------------
  smartGoal: {
    title: "4) Your SMART Goal",
    subtitle: "🎯 Turn Your Dream into a Done Deal",
    description: "A dream becomes a plan when it becomes SMART.",

    specific: "",
    measurable: "",
    achievable: "",
    relevant: "",
    timebound: "",

    labels: {
      specific: "Specific",
      measurable: "Measurable",
      achievable: "Achievable",
      relevant: "Relevant",
      timebound: "Time-bound",
    },
  },

  // -------------------------------------------------
  // 5) VISION
  // -------------------------------------------------
  vision: {
    title: "5) Vision",
    subtitle: "🌅 See It. Feel It. Build It.",
    description: "Paint a simple picture of your future.",

    threeYears: "",
    skills: "",
    day: "",
    difference: "",

    labels: {
      threeYears: "3 Years From Now — Career",
      skills: "Skills & Knowledge",
      day: "A Day in Your Ideal Life",
      difference: "The Difference You Make",
    },
  },

  // -------------------------------------------------
  // 6) COMMIT
  // -------------------------------------------------
  commit: {
    title: "6) Commitment",
    subtitle: "📝 Your Promise to Yourself",
    description: "This is your promise to the future you.",

    fullName: "",
    phone: "",
    email: "",
    date: "",

    labels: {
      fullName: "Full name",
      phone: "Phone",
      email: "Email",
      date: "Date",
    },
  },
};

export default ClarityCompassData;
