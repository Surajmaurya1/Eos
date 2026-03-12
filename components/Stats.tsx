import React from 'react';

const stats = [
  { label: "Transactions Per Second", value: "100K+" },
  { label: "Active Developers", value: "25,000" },
  { label: "Network Uptime", value: "99.99%" },
  { label: "Total TVL Locked", value: "$2.4B" }
];

const Stats = () => {
  return (
    <section className="py-24 px-6 md:px-[120px] bg-black border-y border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-24">
        {stats.map((stat, index) => (
          <div key={index} className="flex flex-col gap-2">
            <span className="text-[48px] md:text-[64px] font-medium text-white tracking-tighter">
              {stat.value}
            </span>
            <span className="text-[14px] text-white/40 uppercase tracking-widest font-medium">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
