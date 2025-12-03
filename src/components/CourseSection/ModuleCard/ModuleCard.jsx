import { 
  Brain, 
  Target, 
  FileText, 
  Sparkles, 
  UserCheck,
  TrendingUp,
  CircleCheckBig 
} from "lucide-react";

const ICONS = { 
  brain: Brain, 
  target: Target, 
  "file-text": FileText, 
  sparkles: Sparkles,
  "user-check": UserCheck,
  "trending-up": TrendingUp
};

export default function CourseCard({ id, phase, description, icon, features }) {
  const Icon = ICONS[icon];

  return (
    <div className="module-card">
      <div className="module-number">{id}</div>

      <div className="module-header">
        <div className="module-icon">
          <Icon size={28} stroke="#3B82F6" />
        </div>

        <div className="module-title">
          <h3>{phase}</h3>
        </div>
      </div>

      <p className="module-desc">{description}</p>

      <ul className="feature-list">
        {features.map((feat, index) => (
          <li key={index} className="feature-item">
            <CircleCheckBig width={18} stroke="#3B82F6" />
            <span>{feat}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
