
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

      // For achievements (array of objects)
      if (Array.isArray(value) && typeof value[0] === "object") {
        const hasAnyFilled = value.some(item =>
          Object.values(item).some(v => v.trim() !== "")
        );
        if (hasAnyFilled) filled++;
        return;
      }

      // For simple arrays (skills / passions)
      if (Array.isArray(value)) {
        if (value.some(v => v.trim() !== "")) filled++;
        return;
      }

      // For simple fields
      if (value && value.trim() !== "") filled++;
    });

    const percent = Math.round((filled / total) * 100);
    setProgress(percent);
  };

  return progress;
}
