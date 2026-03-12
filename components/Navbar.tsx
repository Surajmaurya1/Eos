import React from 'react';
import { ChevronDown } from 'lucide-react';
import WaitlistButton from './WaitlistButton';

const Navbar = () => {
  const navLinks = ["Get Started", "Developers", "Features", "Resources"];

  return (
    <nav className="absolute top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-[120px] py-5">
      {/* Left Side: Logo and Nav Links */}
      <div className="flex items-center gap-[30px]">
        {/* Placeholder Logo */}
        <div className="w-[187px] h-[25px] flex items-center justify-start text-white font-bold tracking-tighter text-xl uppercase italic">
          SPACE LOGO
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-[30px]">
          {navLinks.map((link) => (
            <div key={link} className="flex items-center gap-[14px] cursor-pointer group">
              <span className="text-white text-[14px] font-medium opacity-80 group-hover:opacity-100 transition-opacity">
                {link}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-white/60 group-hover:text-white transition-colors" />
            </div>
          ))}
        </div>
      </div>

      {/* Right Side: CTA */}
      <div className="flex items-center">
        <WaitlistButton />
      </div>
    </nav>
  );
};

export default Navbar;
