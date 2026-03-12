"use client";
import React, { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import WaitlistButton from './WaitlistButton';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const navLinks = ["Get Started", "Developers", "Features", "Resources"];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 py-5 ${
      scrolled ? 'bg-black/60 backdrop-blur-xl border-b border-white/5 py-4 px-6 md:px-[100px]' : 'bg-transparent px-6 md:px-[120px]'
    }`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left Side: Logo and Nav Links */}
        <div className="flex items-center gap-[40px]">
          {/* Placeholder Logo */}
          <div className="flex items-center justify-start text-white font-bold tracking-tighter text-2xl uppercase italic select-none">
            EOS
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-[30px]">
            {navLinks.map((link) => (
              <div key={link} className="flex items-center gap-2 cursor-pointer group">
                <span className="text-white text-[14px] font-medium opacity-60 group-hover:opacity-100 transition-opacity">
                  {link}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-white/40 group-hover:text-white transition-colors" />
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: CTA */}
        <div className="flex items-center">
          <WaitlistButton className={scrolled ? 'scale-95' : 'scale-100'} />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
