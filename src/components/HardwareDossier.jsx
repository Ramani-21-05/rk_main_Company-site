import React, { useState } from "react";
import { Terminal, Cpu, HardDrive, Wifi, ShieldAlert, CheckCircle, Copy, Check } from "lucide-react";
import { audio } from "../utils/audio";

export default function HardwareDossier() {
  const [activeTab, setActiveTab] = useState("kernel");
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  const snippets = {
    kernel: `# /etc/modprobe.d/rtw89.conf
# Lock PCIe clock request & ASPM power states to eliminate NIC sleep timeouts
options rtw89_core disable_ps_mode=y
options rtw89_pci disable_aspm_l1=y disable_aspm_l1ss=y disable_clkreq=y

# /etc/udev/rules.d/50-rtw89-power.rules
ACTION=="add", SUBSYSTEM=="pci", ATTR{vendor}=="0x10ec", ATTR{device}=="0xb851", ATTR{power/control}="on"`,

    memory: `# ZRAM Swap & Memory Cgroups v2 Invariant
$ zramctl
NAME       ALGORITHM DISKSIZE DATA COMPR TOTAL STREAMS MOUNTPOINT
/dev/zram0 lzo-rle      15.3G 2.4G  840M  1.1G      16 [SWAP]

# Cgroup v2 Memory Cap for High-Throughput Polars Ingestion
$ systemd-run --user --scope -p MemoryMax=12G -p MemoryHigh=10G python3 quant_ingest.py`,

    storage: `# /etc/fstab (Permanent NVMe Mount for 183M Tick Dataset)
UUID=7ca022b7-a37f-44e2-9b2f-9860b240ffb0 /run/media/rk/fe ext4 defaults,noatime,commit=60 0 2

# Direct NVMe Read Latency: ~14 µs random microsecond tick seek
# Total Ticks: 183,491,208 records across cash equities`,

    daemons: `# ~/.config/systemd/user/agy-watchd.service
[Unit]
Description=Antigravity Autonomous Workstation & Invariant Watchdog
After=network.target

[Service]
ExecStart=/home/rk/.gemini/antigravity-cli/bin/agy-watchd
Restart=always
RestartSec=3s
Environment=PYTHONUNBUFFERED=1

[Install]
WantedBy=default.target`,
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    audio.playTone(800, 0.05, "sine", 0.06);
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 2000);
  };

  return (
    <section id="hardware" className="py-16 md:py-24 border-b border-[#E6E1D6] bg-[#FBF9F5]">
      <div className="monograph-container">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[#E6E1D6]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-[11px] text-[#0F4CFF] font-semibold uppercase tracking-wider bg-[#EEF2FF] px-2.5 py-0.5 border border-[#0F4CFF]/20">
                SYSTEMS PLUMBING
              </span>
              <span className="font-mono text-xs text-[#7C808E] uppercase tracking-wider">
                BARE-METAL WORKSTATION DOSSIER
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#111216]">
              Workstation &amp; Kernel Topology
            </h2>
          </div>
          <p className="font-sans text-sm text-[#484C56] max-w-md mt-4 md:mt-0">
            Real software does not float in a vacuum. It interacts with CPU caches, PCIe power states, and Linux kernel ring buffers. Here is the exact substrate powering this machine.
          </p>
        </div>

        {/* 4 Architectural Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="p-5 bg-white border border-[#E6E1D6] rounded">
            <div className="w-9 h-9 rounded bg-[#EEF2FF] flex items-center justify-center text-[#0F4CFF] mb-4">
              <Cpu size={18} />
            </div>
            <div className="font-mono text-[11px] text-[#7C808E] uppercase">COMPUTE &amp; OS</div>
            <div className="font-serif text-lg text-[#111216] font-semibold mt-1">Fedora 43 Rawhide</div>
            <p className="text-xs font-sans text-[#484C56] mt-2">
              Modern glibc, PipeWire, KDE Plasma 6 Wayland, and bleeding-edge Linux kernel branch.
            </p>
          </div>

          <div className="p-5 bg-white border border-[#E6E1D6] rounded">
            <div className="w-9 h-9 rounded bg-[#ECFDF5] flex items-center justify-center text-[#059669] mb-4">
              <HardDrive size={18} />
            </div>
            <div className="font-mono text-[11px] text-[#7C808E] uppercase">STORAGE &amp; TICKS</div>
            <div className="font-serif text-lg text-[#111216] font-semibold mt-1">NVMe Direct I/O</div>
            <p className="text-xs font-sans text-[#484C56] mt-2">
              Dedicated `/dev/nvme0n1p8` partition hosting 183M tick dataset with `noatime` commit tuning.
            </p>
          </div>

          <div className="p-5 bg-white border border-[#E6E1D6] rounded">
            <div className="w-9 h-9 rounded bg-[#FFFBEB] flex items-center justify-center text-[#D97706] mb-4">
              <Terminal size={18} />
            </div>
            <div className="font-mono text-[11px] text-[#7C808E] uppercase">MEMORY GOVERNOR</div>
            <div className="font-serif text-lg text-[#111216] font-semibold mt-1">ZRAM + Cgroups v2</div>
            <p className="text-xs font-sans text-[#484C56] mt-2">
              LZO-RLE compressed in-RAM swap and per-process memory limits to prevent out-of-memory lockups.
            </p>
          </div>

          <div className="p-5 bg-white border border-[#E6E1D6] rounded">
            <div className="w-9 h-9 rounded bg-[#EEF2FF] flex items-center justify-center text-[#0F4CFF] mb-4">
              <Wifi size={18} />
            </div>
            <div className="font-mono text-[11px] text-[#7C808E] uppercase">PCIE BUS TUNING</div>
            <div className="font-serif text-lg text-[#111216] font-semibold mt-1">rtw89 Clock Lock</div>
            <p className="text-xs font-sans text-[#484C56] mt-2">
              Custom modprobe options locking PCIe clock requests and disabling ASPM sleep drops.
            </p>
          </div>
        </div>

        {/* Live Code / Config Inspector */}
        <div className="bg-[#0A0B0E] rounded border border-[#222633] text-white p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#1E2230]">
            {/* Tabs */}
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <button
                onClick={() => {
                  audio.playTick();
                  setActiveTab("kernel");
                }}
                className={`py-1.5 px-3 rounded border transition-colors ${
                  activeTab === "kernel"
                    ? "bg-[#0F4CFF] text-white border-[#0F4CFF]"
                    : "bg-[#15171E] text-[#8A8F9E] border-[#222633] hover:text-white"
                }`}
              >
                01. PCIE CLOCK REQUEST FIX
              </button>
              <button
                onClick={() => {
                  audio.playTick();
                  setActiveTab("memory");
                }}
                className={`py-1.5 px-3 rounded border transition-colors ${
                  activeTab === "memory"
                    ? "bg-[#0F4CFF] text-white border-[#0F4CFF]"
                    : "bg-[#15171E] text-[#8A8F9E] border-[#222633] hover:text-white"
                }`}
              >
                02. ZRAM &amp; CGROUPS V2
              </button>
              <button
                onClick={() => {
                  audio.playTick();
                  setActiveTab("storage");
                }}
                className={`py-1.5 px-3 rounded border transition-colors ${
                  activeTab === "storage"
                    ? "bg-[#0F4CFF] text-white border-[#0F4CFF]"
                    : "bg-[#15171E] text-[#8A8F9E] border-[#222633] hover:text-white"
                }`}
              >
                03. NVME DATASET FSTAB
              </button>
              <button
                onClick={() => {
                  audio.playTick();
                  setActiveTab("daemons");
                }}
                className={`py-1.5 px-3 rounded border transition-colors ${
                  activeTab === "daemons"
                    ? "bg-[#0F4CFF] text-white border-[#0F4CFF]"
                    : "bg-[#15171E] text-[#8A8F9E] border-[#222633] hover:text-white"
                }`}
              >
                04. SYSTEMD USER DAEMON
              </button>
            </div>

            {/* Copy Button */}
            <button
              onClick={() => handleCopy(snippets[activeTab])}
              className="tactile-btn tactile-btn-secondary !text-white !border-[#333846] hover:!bg-[#1A1D27] !py-1 !px-3 !text-xs self-start sm:self-auto"
            >
              {copiedSnippet ? (
                <>
                  <Check size={13} className="text-[#059669]" />
                  <span>COPIED SNIPPET</span>
                </>
              ) : (
                <>
                  <Copy size={13} />
                  <span>COPY SNIPPET</span>
                </>
              )}
            </button>
          </div>

          {/* Snippet Display */}
          <pre className="mt-4 p-4 bg-[#050608] rounded border border-[#161820] font-mono text-xs sm:text-sm text-[#38BDF8] overflow-x-auto leading-relaxed">
            <code>{snippets[activeTab]}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}
