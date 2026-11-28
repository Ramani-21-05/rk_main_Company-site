import React from "react";
import { ArrowDown, Cpu, Activity, ShieldCheck, Terminal, Layers } from "lucide-react";
import { audio } from "../utils/audio";

export default function Hero() {
  return (
    <section className="relative pt-12 pb-16 md:pt-20 md:pb-24 border-b border-[#E6E1D6]">
      <div className="monograph-container">
        {/* Top taxonomy label */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] text-[#0F4CFF] font-semibold uppercase tracking-wider bg-[#EEF2FF] px-2.5 py-1 border border-[#0F4CFF]/20">
              DOSSIER · VOL. 2026.1
            </span>
            <span className="font-mono text-xs text-[#7C808E] uppercase tracking-wider">
              PROOF-OF-WORK MONOGRAPH
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-xs font-mono text-[#7C808E]">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#059669]"></span>
              CAPITAL ALLOCATION ENGINE
            </span>
            <span className="text-[#E6E1D6]">/</span>
            <span>ZERO STATIC CEILINGS</span>
          </div>
        </div>

        {/* Monumental Editorial Headline */}
        <div className="max-w-5xl mb-8">
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-serif font-normal text-[#111216] tracking-tight leading-[1.05] mb-6">
            Quantitative Alpha <br />
            <span className="editorial-italic text-[#0F4CFF]">&amp; Systems Plumber.</span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl font-sans text-[#484C56] font-normal leading-relaxed max-w-3xl">
            I break bare-metal hardware bottlenecks, model intraday orderflow microstructure across{" "}
            <strong className="text-[#111216] font-semibold underline decoration-[#0F4CFF]/40 decoration-2 underline-offset-4">
              183M ticks
            </strong>
            , and construct autonomous agent swarms that execute under real statutory friction.
          </p>
        </div>

        {/* Identity & Conviction Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-12">
          {/* Main Statement */}
          <div className="lg:col-span-8 p-6 sm:p-8 bg-white border border-[#E6E1D6] relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#F4EFE6]/60 -mr-16 -mt-16 rounded-full pointer-events-none"></div>

            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-[#7C808E] mb-3 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#0F4CFF]"></span>
                OPERATIONAL MANDATE
              </div>
              <p className="font-sans text-base sm:text-lg text-[#111216] leading-relaxed mb-6">
                Final-year Artificial Intelligence &amp; Data Science student based in Coimbatore. 
                I reject resume marketing slogans and generic tutorial clones. 
                Everything built here is grounded in raw empirical benchmarks: kernel-level Linux plumbing, 
                linear-time State Space Models (Mamba/S4), and sub-millisecond quantitative telemetry.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#E6E1D6]">
              <a
                href="#specimens"
                onClick={() => audio.playLatch()}
                className="tactile-btn tactile-btn-primary"
              >
                <span>OPEN SPECIMEN WORKBENCH</span>
                <Layers size={14} />
              </a>

              <a
                href="#proof-of-work"
                onClick={() => audio.playClick(1.1)}
                className="tactile-btn tactile-btn-secondary"
              >
                <span>INSPECT PROOF OF WORK</span>
                <ArrowDown size={14} />
              </a>
            </div>
          </div>

          {/* Quick Hardware & Invariant Telemetry Widget */}
          <div className="lg:col-span-4 p-6 bg-[#F4EFE6]/80 border border-[#E6E1D6] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#111216] font-bold flex items-center gap-1.5">
                  <Terminal size={13} className="text-[#0F4CFF]" />
                  ACTIVE SYSTEM TOPOLOGY
                </span>
                <span className="meta-tag meta-tag-emerald !py-0.5 !text-[10px]">VERIFIED</span>
              </div>

              <div className="space-y-3 font-mono text-xs">
                <div className="flex justify-between py-1.5 border-b border-[#E6E1D6]">
                  <span className="text-[#7C808E]">NODE 1 (LOCAL)</span>
                  <span className="text-[#111216] font-semibold">Fedora 43 · ZRAM Swap</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#E6E1D6]">
                  <span className="text-[#7C808E]">NODE 2 (ADVERSARY)</span>
                  <span className="text-[#111216] font-semibold">Arch Linux (172.28.30.54)</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#E6E1D6]">
                  <span className="text-[#7C808E]">PRIMARY DATASET</span>
                  <span className="text-[#111216] font-semibold">183,491,208 Ticks (NVMe)</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#E6E1D6]">
                  <span className="text-[#7C808E]">QUANT FRICTION</span>
                  <span className="text-[#059669] font-semibold">Statutory + ₹0.05 Maker</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-[#7C808E]">ENTRY LOCKOUT</span>
                  <span className="text-[#D97706] font-semibold">09:26:00 - 09:40:00 IST</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#E6E1D6] flex items-center justify-between text-[11px] font-mono text-[#7C808E]">
              <span>EPISODIC STORE: SQLite WAL</span>
              <span className="text-[#0F4CFF] font-semibold">AGY CORE 2.0</span>
            </div>
          </div>
        </div>

        {/* Micro-metrics Ribbon */}
        <div className="grid grid-cols-2 md:grid-cols-4 border border-[#E6E1D6] bg-white divide-y md:divide-y-0 md:divide-x divide-[#E6E1D6]">
          <div className="p-5 sm:p-6">
            <div className="font-mono text-xs text-[#7C808E] uppercase tracking-wider mb-1">
              Dataset Ingestion
            </div>
            <div className="font-mono text-2xl sm:text-3xl font-bold text-[#111216] tracking-tight">
              183M+
            </div>
            <div className="text-xs text-[#484C56] mt-1 font-sans">
              Microsecond NSE tick records normalized.
            </div>
          </div>

          <div className="p-5 sm:p-6">
            <div className="font-mono text-xs text-[#7C808E] uppercase tracking-wider mb-1">
              Inference Complexity
            </div>
            <div className="font-mono text-2xl sm:text-3xl font-bold text-[#0F4CFF] tracking-tight">
              O(L)
            </div>
            <div className="text-xs text-[#484C56] mt-1 font-sans">
              Linear State-Space Mamba vs O(L²) Transformer.
            </div>
          </div>

          <div className="p-5 sm:p-6">
            <div className="font-mono text-xs text-[#7C808E] uppercase tracking-wider mb-1">
              Dynamic Sizing
            </div>
            <div className="font-mono text-2xl sm:text-3xl font-bold text-[#059669] tracking-tight">
              0 Static
            </div>
            <div className="text-xs text-[#484C56] mt-1 font-sans">
              Zero static share ceilings. Continuous recirculation.
            </div>
          </div>

          <div className="p-5 sm:p-6">
            <div className="font-mono text-xs text-[#7C808E] uppercase tracking-wider mb-1">
              Adversarial Node
            </div>
            <div className="font-mono text-2xl sm:text-3xl font-bold text-[#111216] tracking-tight">
              Dual Mesh
            </div>
            <div className="text-xs text-[#484C56] mt-1 font-sans">
              Fedora ⚔️ Arch Linux Red Team validation.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
