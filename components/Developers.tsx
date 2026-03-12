import React from 'react';
import { Terminal, Code2, Globe, Boxes } from 'lucide-react';

const Developers = () => {
  return (
    <section className="py-24 px-6 md:px-[120px] bg-black">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        <div className="flex-1 space-y-8">
          <div className="space-y-4">
            <h2 className="text-[32px] md:text-[48px] font-medium text-white leading-tight">
              Build the future, <br /> one line at a time.
            </h2>
            <p className="text-white/60 text-[18px] max-w-xl">
              EOS provides the most developer-friendly environment in the Web3 space. Write in familiar languages, deploy with confidence, and scale without limits.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/5 transition-colors">
              <Terminal className="w-5 h-5 text-white/80 mt-1" />
              <div>
                <h4 className="text-white font-medium">CLI Tooling</h4>
                <p className="text-white/40 text-[13px]">Powerful command-line interfaces for seamless deployment.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/5 transition-colors">
              <Code2 className="w-5 h-5 text-white/80 mt-1" />
              <div>
                <h4 className="text-white font-medium">Smart SDKs</h4>
                <p className="text-white/40 text-[13px]">Type-safe SDKs for every major programming language.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/5 transition-colors">
              <Globe className="w-5 h-5 text-white/80 mt-1" />
              <div>
                <h4 className="text-white font-medium">Global Nodes</h4>
                <p className="text-white/40 text-[13px]">Low-latency access via a globally distributed node network.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/5 transition-colors">
              <Boxes className="w-5 h-5 text-white/80 mt-1" />
              <div>
                <h4 className="text-white font-medium">Modular Stack</h4>
                <p className="text-white/40 text-[13px]">Interoperable components that fit into your existing workflow.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 w-full lg:w-auto">
          <div className="glass-morphism rounded-3xl overflow-hidden border-white/10 aspect-square md:aspect-video lg:aspect-square flex items-center justify-center relative p-8">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-50" />
            <div className="w-full h-full bg-[#050505] rounded-2xl border border-white/10 p-6 flex flex-col gap-4 font-mono text-sm overflow-hidden shadow-2xl">
              <div className="flex gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
              </div>
              <div className="space-y-2">
                <p className="text-[#c678dd]">import <span className="text-white">{`{ EOS }`}</span> <span className="text-[#c678dd]">from</span> <span className="text-[#98c379]">"@eos-network/core"</span>;</p>
                <p className="text-white/40 md:block hidden">// Initialize the future</p>
                <p className="text-[#e06c75]"><span className="text-[#c678dd]">const</span> <span className="text-[#e06c75]">node</span> <span className="text-white">=</span> <span className="text-[#c678dd]">new</span> <span className="text-[#61afef]">EOS</span>({`{`}</p>
                <p className="text-white ml-4">network: <span className="text-[#98c379]">"mainnet"</span>,</p>
                <p className="text-white ml-4">latency: <span className="text-[#d19a66]">"ultra-low"</span>,</p>
                <p className="text-white ml-4">consensus: <span className="text-[#98c379]">"async-bft"</span></p>
                <p className="text-white">{`});`}</p>
                <p className="text-white/40 mt-4 md:block hidden">// Launch application</p>
                <p className="text-[#e06c75]"><span className="text-[#c678dd]">await</span> <span className="text-[#e06c75]">node</span>.<span className="text-[#61afef]">deploy</span>();</p>
              </div>
              <div className="absolute bottom-4 right-4 animate-glow">
                <div className="px-3 py-1 rounded-full bg-white/10 text-[10px] text-white/60 border border-white/20 backdrop-blur-md font-sans">
                  Compiled successfully
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Developers;
