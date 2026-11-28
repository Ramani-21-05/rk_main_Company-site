import React, { useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp, Cpu, Database, GitBranch, Shield, Zap, Terminal } from "lucide-react";
import { audio } from "../utils/audio";

export default function ProofOfWork() {
  const [expandedId, setExpandedId] = useState("pow-01");

  const projects = [
    {
      id: "pow-01",
      number: "01",
      badge: "QUANTITATIVE MICROSTRUCTURE",
      title: "Master Setup 2.0: 183M Tick High-Frequency Engine",
      summary:
        "Intraday equities algorithmic trading architecture engineered on microsecond tick level data. Eliminates static share ceilings through dynamic capital recirculation and strict statutory friction auditing.",
      metrics: [
        { label: "Dataset Ingestion", val: "183,491,208 Ticks" },
        { label: "Target / Ratchet", val: "2.0R Target / +0.80R Lock" },
        { label: "Impulse Trigger", val: "0.90x SMA10 Early Volume" },
        { label: "Friction Enforced", val: "STT, NSE, GST, +₹0.05 Maker" },
      ],
      problem:
        "Most intraday strategies collapse in production because backtests assume zero slippage, neglect statutory taxes, or enforce artificial static price caps. During the European market open (09:26 - 09:40 IST), cross-market flow creates violent false breakouts that wipe out early morning alpha.",
      architecture:
        "Built directly atop raw microsecond tick datasets on NVMe storage. Implements early wholesale limit entries inside the spread at 09:16:00 upon 0.90x SMA10 volume impulse. Locks out entries during the 09:26-09:40 trap zone, assumes conservative stop-loss resolution on bar touches, and dynamically sizes shares based on exact risk distance and active equity.",
      technologies: ["Python", "Polars", "NumPy", "FYERS API", "Linux POSIX shm", "NVMe Direct I/O"],
      githubUrl: "https://github.com/Ramani-21-05",
    },
    {
      id: "pow-02",
      number: "02",
      badge: "DEEP LEARNING / STATE SPACES",
      title: "SLR-SSM: Linear Mamba State-Space Sign Language Engine",
      summary:
        "Continuous Indian & American Sign Language recognition replacing quadratic Transformer attention with continuous-time Selective State Spaces (Mamba-2 / S4).",
      metrics: [
        { label: "Inference Latency", val: "11.8 ms (L=2048)" },
        { label: "Memory Complexity", val: "O(L) Linear vs O(L²)" },
        { label: "Input Landmarks", val: "63 Spatial Coordinates" },
        { label: "Frame Rate", val: "60 FPS Continuous" },
      ],
      problem:
        "Continuous gesture recognition requires processing multi-minute video streams. Conventional Transformers suffer quadratic memory blowups O(L²) as sequence length grows, causing GPU out-of-memory errors on edge devices and high latency that prevents real-time accessibility.",
      architecture:
        "Implemented selective state-space parameterization where input keypoints dynamically modulate the continuous discretization factor Δ. Allows the model to filter irrelevant idle frames while selectively compressing salient hand and finger movements into fixed-size latent state vectors in sub-millisecond execution loops.",
      technologies: ["PyTorch", "Mamba-2", "State Space Models (S4)", "MediaPipe", "CUDA", "FastAPI"],
      githubUrl: "https://github.com/Ramani-21-05",
    },
    {
      id: "pow-03",
      number: "03",
      badge: "AUTONOMOUS LINUX PLUMBING",
      title: "AGY-Core: Dual-Node Adversarial Agent Mesh",
      summary:
        "Zero-hallucination autonomous operating infrastructure running across Fedora Workstation and Arch Linux. SQLite WAL memory store with FTS5 episodic history recall and native Linux plumbing.",
      metrics: [
        { label: "Node Architecture", val: "Fedora ⚔️ Arch Linux (Dot)" },
        { label: "Memory Engine", val: "SQLite WAL + FTS5 Full-Text" },
        { label: "Process Isolation", val: "Cgroups v2 + /dev/shm" },
        { label: "Heartbeat Watchdog", val: "systemd User Units" },
      ],
      problem:
        "AI agents frequently hallucinate domain numbers, overwrite config files, and fail silently when system processes hang. Typical setups store state in messy markdown flat files that get corrupted during multi-agent concurrent writes.",
      architecture:
        "Constructed a centralized SQLite WAL engine with typed invariant schemas. Deployed Node 1 (Fedora) as primary executor and Node 2 (Arch Dot at 172.28.30.54) as an adversarial Red Team that ruthlessly stress-tests assumptions, audit trails, and network latency. Integrated with Linux cgroups v2 memory limits and systemd watchdog auto-recovery.",
      technologies: ["Python", "SQLite (WAL/FTS5)", "Linux systemd", "Cgroups v2", "ZRAM LZO-RLE", "D-Bus"],
      githubUrl: "https://github.com/Ramani-21-05",
    },
    {
      id: "pow-04",
      number: "04",
      badge: "MACHINE LEARNING / LOW LATENCY",
      title: "ASL LightGBM Micro-Latency Gesture Classifier",
      summary:
        "High-throughput gradient boosted decision tree classifier achieving 98.4% gesture accuracy with sub-millisecond CPU inference time, requiring zero GPU acceleration.",
      metrics: [
        { label: "Inference Time", val: "0.82 ms per gesture" },
        { label: "Macro F1 Score", val: "98.4% Test Accuracy" },
        { label: "Model Footprint", val: "4.2 MB Binary" },
        { label: "Hardware Req", val: "Zero GPU (CPU Native)" },
      ],
      problem:
        "Deploying deep neural networks for simple gesture triggers creates unnecessary power draw and hardware requirements on client devices, making edge deployment expensive and battery-draining.",
      architecture:
        "Constructed geometric invariant feature vectors (angles, joint distances, relative vector projections) and trained a tuned LightGBM ensemble with histogram-based binning. Deployed with POSIX shared memory ring buffers for zero-copy inter-process communication.",
      technologies: ["LightGBM", "Scikit-Learn", "MediaPipe", "NumPy", "C++ Shared Memory"],
      githubUrl: "https://github.com/Ramani-21-05",
    },
    {
      id: "pow-05",
      number: "05",
      badge: "SYSTEMS TELEMETRY & TRIAGE",
      title: "Placement Reality & Distress Radar Platform",
      summary:
        "Engineering bottleneck triage engine that analyzes live failure modes, PCIe hardware bus brownouts, and real-world employment data distributions.",
      metrics: [
        { label: "Diagnostic Scope", val: "Kernel dmesg + PCIe DMA" },
        { label: "Data Pipeline", val: "Automated Web Ingestion" },
        { label: "Analysis Engine", val: "Statistical Quantiles" },
        { label: "Target Metric", val: "Zero Marketing Hype" },
      ],
      problem:
        "Colleges and recruiters advertise inflated placement averages that mask median realities. Similarly, developer machines experience intermittent PCIe bus brownouts that traditional software monitoring fails to catch.",
      architecture:
        "Developed end-to-end data pipeline parsing raw employment filings and kernel ring buffers. Generates honest empirical quantile distributions and automatic kernel module parameter fixes (e.g. Realtek rtw89 PCIe clock request and ASPM power state locks).",
      technologies: ["React", "FastAPI", "Pandas", "Udev Rules", "Linux Kernel Modprobe"],
      githubUrl: "https://github.com/Ramani-21-05",
    },
  ];

  const toggleExpand = (id) => {
    audio.playClick(1.1);
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="proof-of-work" className="py-16 md:py-24 border-b border-[#E6E1D6] bg-white">
      <div className="monograph-container">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[#E6E1D6]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-[11px] text-[#0F4CFF] font-semibold uppercase tracking-wider bg-[#EEF2FF] px-2.5 py-0.5 border border-[#0F4CFF]/20">
                ENGINEERING DOSSIERS
              </span>
              <span className="font-mono text-xs text-[#7C808E] uppercase tracking-wider">
                EMPIRICAL PROOF OF WORK
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#111216]">
              Production Systems &amp; Artifacts
            </h2>
          </div>
          <p className="font-sans text-sm text-[#484C56] max-w-md mt-4 md:mt-0">
            Real codebases running live on bare-metal Linux. No toy tutorial apps. 
            Every project demonstrates friction-first engineering, statistical invariants, and measurable throughput.
          </p>
        </div>

        {/* Project Dossier Accordion / Cards */}
        <div className="space-y-6">
          {projects.map((proj) => {
            const isExpanded = expandedId === proj.id;
            return (
              <div
                key={proj.id}
                className={`proof-card border transition-all rounded ${
                  isExpanded
                    ? "border-[#111216] shadow-md bg-[#FBF9F5]"
                    : "border-[#E6E1D6] hover:border-[#111216]/50 bg-white"
                }`}
              >
                {/* Header Row */}
                <div
                  onClick={() => toggleExpand(proj.id)}
                  className="p-6 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 select-none"
                >
                  <div className="flex items-start gap-4">
                    <span className="font-mono text-xl sm:text-2xl font-bold text-[#0F4CFF] pt-0.5">
                      {proj.number}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="meta-tag meta-tag-blue !py-0.5 !text-[10px]">
                          {proj.badge}
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-serif text-[#111216]">
                        {proj.title}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-[#484C56] mt-1 max-w-3xl">
                        {proj.summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end md:self-center shrink-0">
                    <span className="font-mono text-xs text-[#7C808E] hidden sm:inline">
                      {isExpanded ? "COLLAPSE SPEC" : "EXPAND SPEC"}
                    </span>
                    <button
                      className="p-2 rounded border border-[#E6E1D6] hover:bg-[#F4EFE6] text-[#111216]"
                      aria-label="Toggle details"
                    >
                      {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                  </div>
                </div>

                {/* Metrics Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-b border-[#E6E1D6] bg-[#F4EFE6]/50 divide-x divide-[#E6E1D6] px-6 py-3 font-mono text-xs">
                  {proj.metrics.map((m, i) => (
                    <div key={i} className="py-1 px-2 first:pl-0">
                      <div className="text-[10px] text-[#7C808E] uppercase">{m.label}</div>
                      <div className="font-bold text-[#111216] text-xs sm:text-sm mt-0.5">{m.val}</div>
                    </div>
                  ))}
                </div>

                {/* Expanded Deep-Dive Section */}
                {isExpanded && (
                  <div className="p-6 sm:p-8 space-y-6 border-t border-[#E6E1D6] bg-white">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Problem Statement */}
                      <div className="p-5 bg-[#FBF9F5] border border-[#E6E1D6] rounded">
                        <div className="font-mono text-xs uppercase tracking-wider text-[#DC2626] font-bold mb-2 flex items-center gap-1.5">
                          <Shield size={14} />
                          THE FRICTION / FAILURE MODE
                        </div>
                        <p className="font-sans text-xs sm:text-sm text-[#484C56] leading-relaxed">
                          {proj.problem}
                        </p>
                      </div>

                      {/* Technical Architecture */}
                      <div className="p-5 bg-[#FBF9F5] border border-[#E6E1D6] rounded">
                        <div className="font-mono text-xs uppercase tracking-wider text-[#059669] font-bold mb-2 flex items-center gap-1.5">
                          <Zap size={14} />
                          THE ARCHITECTURAL SOLUTION
                        </div>
                        <p className="font-sans text-xs sm:text-sm text-[#484C56] leading-relaxed">
                          {proj.architecture}
                        </p>
                      </div>
                    </div>

                    {/* Technology Stack & GitHub Link */}
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E6E1D6]">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-mono text-[11px] text-[#7C808E] mr-2">TECH STACK:</span>
                        {proj.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[11px] px-2 py-0.5 bg-[#F4EFE6] border border-[#E6E1D6] text-[#111216] rounded"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => audio.playClick(1.2)}
                        className="tactile-btn tactile-btn-secondary text-xs !py-1.5 !px-3"
                      >
                        <GitBranch size={13} />
                        <span>INSPECT GITHUB REPOSITORY</span>
                        <ArrowUpRight size={13} />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
