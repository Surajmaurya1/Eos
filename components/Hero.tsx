import React from 'react';
import StatusBadge from './StatusBadge';
import WaitlistButton from './WaitlistButton';

const Hero = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-black flex flex-col items-center justify-center">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src="/background.mp4" type="video/mp4" />
      </video>

      {/* Black Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content Container */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 pt-[200px] md:pt-[280px] pb-[102px] animate-reveal">
        {/* Badge */}
        <StatusBadge />

        <div className="mt-10 flex flex-col items-center gap-10">
          {/* Heading */}
          <h1 className="text-[40px] md:text-[72px] font-medium leading-[1.1] max-w-[800px] text-gradient tracking-tight">
            Web3 at the Speed <br className="hidden md:block" /> of Experience
          </h1>

          {/* Subtitle */}
          <div className="flex flex-col items-center gap-8">
            <p className="text-[16px] md:text-[18px] font-normal text-white/50 max-w-[640px] leading-relaxed">
              Powering seamless experiences and real-time connections. EOS is the architecture for creators who move with purpose and scale.
            </p>

            {/* CTA Button */}
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <WaitlistButton variant="white" className="scale-110" />
              <button className="px-[29px] py-[11px] text-[14px] font-medium text-white/60 hover:text-white transition-colors">
                View Documentation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
