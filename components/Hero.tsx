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
      <div className="relative z-10 flex flex-col items-center text-center px-6 pt-[200px] md:pt-[280px] pb-[102px]">
        {/* Badge */}
        <StatusBadge />

        <div className="mt-10 flex flex-col items-center gap-10">
          {/* Heading */}
          <h1 className="text-[36px] md:text-[56px] font-medium leading-[1.28] max-w-[613px] text-gradient">
            Web3 at the Speed <br className="hidden md:block" /> of Experience
          </h1>

          {/* Subtitle */}
          <div className="flex flex-col items-center gap-6">
            <p className="text-[15px] font-normal text-white/70 max-w-[680px] leading-relaxed">
              Powering seamless experiences and real-time connections, EOS is the base for creators who move with purpose, leveraging resilience, speed, and scale to shape the future.
            </p>

            {/* CTA Button */}
            <WaitlistButton variant="white" className="mt-2 scale-110" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
