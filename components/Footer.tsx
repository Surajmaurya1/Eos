import React from 'react';
import { Twitter, Github, Linkedin, Disc as Discord, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  const links = {
    Product: ["Features", "Security", "Scale", "Ecosystem"],
    Developers: ["Documentation", "API Reference", "SDKs", "Network Status"],
    Company: ["About Us", "Careers", "Press", "Contact"],
    Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"]
  };

  return (
    <footer className="bg-black pt-24 pb-12 px-6 md:px-[120px] border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12 mb-20">
          <div className="col-span-2 lg:col-span-1">
            <div className="text-white font-bold tracking-tighter text-2xl uppercase italic mb-6">
              EOS
            </div>
            <p className="text-white/40 text-[14px] leading-relaxed max-w-[200px]">
              The foundation for the next generation of decentralized experiences.
            </p>
          </div>

          {Object.entries(links).map(([category, items]) => (
            <div key={category} className="flex flex-col gap-6">
              <h4 className="text-white text-[14px] font-medium uppercase tracking-widest opacity-40">
                {category}
              </h4>
              <ul className="flex flex-col gap-4">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-white/60 hover:text-white text-[15px] transition-colors flex items-center gap-1 group">
                      {item}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all -translate-y-1 translate-x-1 group-hover:translate-y-0 group-hover:translate-x-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-8">
          <div className="text-white/30 text-[13px]">
            © 2026 EOS Network Foundation. All rights reserved.
          </div>
          
          <div className="flex items-center gap-6">
            <a href="#" className="p-2 rounded-full border border-white/5 hover:border-white/20 hover:bg-white/5 transition-all text-white/60 hover:text-white">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 rounded-full border border-white/5 hover:border-white/20 hover:bg-white/5 transition-all text-white/60 hover:text-white">
              <Github className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 rounded-full border border-white/5 hover:border-white/20 hover:bg-white/5 transition-all text-white/60 hover:text-white">
              <Discord className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 rounded-full border border-white/5 hover:border-white/20 hover:bg-white/5 transition-all text-white/60 hover:text-white">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
