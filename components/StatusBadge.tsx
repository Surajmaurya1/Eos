import React from 'react';

const StatusBadge = () => {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[20px] bg-white/10 border border-white/20 backdrop-blur-sm">
      <div className="w-1 h-1 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
      <div className="text-[13px] font-medium tracking-tight">
        <span className="text-white/60">Early access available from</span>
        <span className="text-white"> May 1, 2026</span>
      </div>
    </div>
  );
};

export default StatusBadge;
