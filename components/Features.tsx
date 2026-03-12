import React from 'react';
import { Zap, Shield, Cpu, Scale } from 'lucide-react';

const features = [
  {
    icon: <Zap className="w-6 h-6 text-white" />,
    title: "Instant Settlement",
    description: "Execute transactions at the speed of thought with our high-throughput architecture and optimized consensus lag."
  },
  {
    icon: <Shield className="w-6 h-6 text-white" />,
    title: "Resilient Security",
    description: "Battle-tested infrastructure designed to withstand complex network conditions without compromising integrity."
  },
  {
    icon: <Cpu className="w-6 h-6 text-white" />,
    title: "Developer First",
    description: "Powerful SDKs and intuitive APIs that make building decentralized applications feel like standard web development."
  },
  {
    icon: <Scale className="w-6 h-6 text-white" />,
    title: "Unmatched Scale",
    description: "Horizontal scaling capabilities that grow with your user base, supporting millions of transactions per second."
  }
];

const Features = () => {
  return (
    <section className="relative py-24 px-6 md:px-[120px] bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-[32px] md:text-[48px] font-medium text-white mb-4">Engineered for Performance</h2>
          <p className="text-white/60 text-[16px] md:text-[18px] max-w-2xl">
            The foundation of the next web requires more than just speed. It requires a fundamental shift in how we handle state, scale, and security.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="glass p-8 rounded-[24px] hover:bg-white/[0.05] transition-all duration-500 group border-white/5"
            >
              <div className="w-12 h-12 rounded-[16px] bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:scale-110 transition-transform duration-500">
                {feature.icon}
              </div>
              <h3 className="text-[20px] font-medium text-white mb-3 tracking-tight">{feature.title}</h3>
              <p className="text-white/50 text-[14px] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
