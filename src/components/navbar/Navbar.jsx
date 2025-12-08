import { useState } from "react";
import { Menu, X } from "lucide-react";
import Button from "../Button";
import navbarData, { logo } from "../../../app/data/navbar/navbarData";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm px-6 py-4 flex items-center justify-between">
     <a href="/" className="flex items-center">
  <img
    src={logo.location}
    alt={logo.name}
    className="h-13 w-auto"
  />
</a>


      <div className="hidden md:flex items-center gap-8 text-gray-700">
        <ul className="flex items-center gap-8 text-gray-700">
          {navbarData.map((val, i) => (
            <a
              key={i}
              href={val.link}
              className="hover:text-black transition cursor-pointer"
            >
              {val.name}
            </a>
          ))}
        </ul>

        <Button
          text="Free Resources"
          href="#waitlist"
          bg="linear-gradient(135deg, rgb(59, 130, 246) 0%, rgb(37, 99, 235) 100%)"
          color="#fff"
        />
      </div>

      <button className="md:hidden" onClick={() => setOpen(!open)}>
        {open ? <X size={28} /> : <Menu size={28} />}
      </button>

      {open && (
        <div className="absolute top-full left-0 w-full bg-white/90 backdrop-blur-xl border-b border-slate-200 shadow-sm flex flex-col gap-4 px-6 py-4 md:hidden">
          {navbarData.map((val, i) => (
            <a
              key={i}
              href={val.link}
              className="cursor-pointer hover:text-black"
            >
              {val.name}
            </a>
          ))}

          <Button
            text="Free Resources"
            href="#waitlist"
            bg="linear-gradient(135deg, rgb(59, 130, 246) 0%, rgb(37, 99, 235) 100%)"
            color="#fff"
          />
        </div>
      )}
    </nav>
  );
}
