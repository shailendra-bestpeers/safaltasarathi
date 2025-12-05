
import { useEffect, useState } from "react";

export default function useProgress(data) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    calculateProgress();
  }, [data]);

  const calculateProgress = () => {
    if (!data) return;

    const fieldsToCheck = [
      ["wins", "achievements"],
      ["profile", "hardSkills"],
      ["superpower", "who"],
      ["smartGoal", "specific"],
      ["vision", "threeYears"],
      ["commit", "fullName"],
    ];

    let total = fieldsToCheck.length;
    let filled = 0;

    fieldsToCheck.forEach(([section, field]) => {
      const value = data?.[section]?.[field];

      if (Array.isArray(value)) {
        if (value.some((v) => v && v.toString().trim() !== "")) {
          filled++;
        }
      } else {
        if (value && value.toString().trim() !== "") {
          filled++;
        }
      }
    });

    const percent = Math.round((filled / total) * 100);
    setProgress(percent);
  };

  return progress;
}
