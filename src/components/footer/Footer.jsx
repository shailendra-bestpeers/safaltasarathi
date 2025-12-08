import footerData from "../../../app/data/footer/footerData";
import * as Icons from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 bg-[#1A1F3A] border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4">

        <div className="flex justify-between items-center flex-wrap gap-6">

          <div className="flex items-center gap-2">
            <img
              src={footerData.logo.location}
              alt={footerData.logo.name}
               className="h-18 w-auto object-cover bg-white"
            />
          </div>

          <div className="flex flex-col gap-3">
            {footerData.footerLinks.map((item, index) => (
              <FooterLink
                key={index}
                href={item.link}
                icon={item.icon}
                label={item.label}
              />
            ))}
          </div>
        </div>

        <div className="mt-6 text-center pt-6 border-t border-white/10">
          <p className="text-white/50 text-sm">
            {footerData.lisence}
          </p>
        </div>

      </div>
    </footer>
  );
}


function FooterLink({ href, icon, label }) {
  const IconComp = Icons[icon]; 

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 text-white/70 hover:text-white transition"
    >
      <IconComp size={18} />  
      <span>{label}</span>
    </a>
  );
}
