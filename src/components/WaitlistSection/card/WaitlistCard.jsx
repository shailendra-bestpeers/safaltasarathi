import { motion } from "framer-motion";
import { CircleCheckBig } from "lucide-react";
import * as Icons from "lucide-react";

export default function WaitlistCard({ icon, title, desc, features, buttonText,buttonLink }) {
  const Icon = Icons[icon];

  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex flex-col gap-3 h-full bg-white border border-black/10 rounded-2xl p-6 shadow-md"
    >

      <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br from-blue-500 to-cyan-500">
        <Icon size={32} stroke="#fff" />
      </div>


      <h3 className="text-[clamp(1.25rem,3vw,1.5rem)] font-semibold text-[#0A0E27]">
        {title}
      </h3>


      <p className="text-gray-600">{desc}</p>

      <ul className="flex flex-col gap-2 mt-2">
        {features.map((feat, index) => (
          <li key={index} className="flex items-center gap-2">
            <CircleCheckBig size={18} stroke="#3B82F6" />
            <span className="text-[14px] text-[#2C3E50]">{feat}</span>
          </li>
        ))}
      </ul>
<a href={buttonLink} target="_blank" rel="noopener noreferrer">
      <button className="cursor-pointer mt-auto w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold py-3 rounded-lg shadow-[0_4px_12px_rgba(59,130,246,0.3)]">
        {buttonText}
      </button>
      </a>
    </motion.div>
  );
}
