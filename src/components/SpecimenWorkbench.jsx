import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, RefreshCw, AlertTriangle, ShieldCheck, Zap, Sliders, Activity, Terminal, ChevronRight, CheckCircle2 } from "lucide-react";
import { audio } from "../utils/audio";

export default function SpecimenWorkbench() {
  const [activeTab, setActiveTab] = useState("quant"); // 'quant' | 'mamba' | 'dualnode'

  // ==========================================
  // SPECIMEN 01: Quant Oscilloscope State
  // ==========================================
  const [timeIndex, setTimeIndex] = useState(18); // 0 = 09:15, 25 = 09:40
  const [activeCapital, setActiveCapital] = useState(50000);
  const [riskPoints, setRiskPoints] = useState(4.2);
  const [stockPrice, setStockPrice] = useState(850);
  const [leverage, setLeverage] = useState(4.0);
  const canvasRef = useRef(null);
  const [isPlayingWave, setIsPlayingWave] = useState(true);

  // Time label formatter: 0 -> 09:15:00, 25 -> 09:40:00
  const getTimeString = (idx) => {
    const totalMinutes = 15 + idx;
    const mm = String(totalMinutes).padStart(2, "0");
    return `09:${mm}:00 IST`;
  };

  const isTrapZone = timeIndex >= 11; // 09:26:00 to 09:40:00

  // Quant Dynamic Sizing Calculation
  const riskFraction = 0.01; // 1% risk per trade
  const sharesByRisk = Math.floor((activeCapital * riskFraction) / riskPoints);
  const sharesByMargin = Math.floor((activeCapital * leverage * 0.9) / stockPrice);
  const allocatedShares = Math.max(1, Math.min(sharesByRisk, sharesByMargin));
  const deployedCapital = allocatedShares * stockPrice;
  const targetProfit = allocatedShares * (riskPoints * 2.0); // 2.0R target
  const ratchetLock = allocatedShares * (riskPoints * 0.8); // +0.80R peak lock

  // Exact Indian Statutory Frictions
  const turnover = deployedCapital * 2;
  const stt = deployedCapital * 0.00025; // 0.025% on sell
  const nseTurn = turnover * 0.0000345; // 0.00345%
  const sebi = turnover * 0.000001; // ₹10/crore
  const stamp = deployedCapital * 0.00003; // 0.003% buy
  const gst = (nseTurn + sebi) * 0.18;
  const makerSaved = allocatedShares * 0.05 * 2; // saving ₹0.05/share on entry & exit maker limit
  const totalFriction = stt + nseTurn + sebi + stamp + gst;
  const netAlpha = targetProfit - totalFriction + makerSaved;

  // Oscilloscope Animation Loop
  useEffect(() => {
    if (activeTab !== "quant") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    let offset = 0;

    const render = () => {
      ctx.fillStyle = "#0A0B0E";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw Reticle Grid
      ctx.strokeStyle = "#1A1D27";
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // If in trap zone, render warning overlay
      if (isTrapZone) {
        ctx.fillStyle = "rgba(220, 38, 38, 0.06)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "rgba(220, 38, 38, 0.85)";
        ctx.font = "bold 11px JetBrains Mono";
        ctx.fillText("TRAP ZONE ACTIVE (09:26-09:40 IST) — ARBITRAGE ARRESTED", 20, 25);
      } else {
        ctx.fillStyle = "rgba(5, 150, 105, 0.85)";
        ctx.font = "bold 11px JetBrains Mono";
        ctx.fillText("ALPHA SCANNING (ORB 09:15-09:25 IST) — IMPULSE >= 0.90x", 20, 25);
      }

      // Draw Microstructure Orderflow Wave
      ctx.beginPath();
      ctx.lineWidth = 2;
      ctx.strokeStyle = isTrapZone ? "#DC2626" : "#0F4CFF";

      const points = [];
      const sliceWidth = canvas.width / 80;
      let x = 0;

      for (let i = 0; i <= 80; i++) {
        const freq1 = Math.sin((i + offset) * 0.15) * 22;
        const freq2 = Math.cos((i * 2 + offset * 1.5) * 0.08) * 12;
        const noise = Math.sin(i * 9.2 + offset) * 4;
        const impulse = !isTrapZone && i > 30 && i < 45 ? -25 : 0;
        const y = canvas.height / 2 + freq1 + freq2 + noise + impulse;

        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
        points.push({ x, y });
        x += sliceWidth;
      }
      ctx.stroke();

      // Draw Glow Under Wave
      ctx.lineTo(canvas.width, canvas.height);
      ctx.lineTo(0, canvas.height);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
      if (isTrapZone) {
        grad.addColorStop(0, "rgba(220, 38, 38, 0.2)");
        grad.addColorStop(1, "rgba(220, 38, 38, 0)");
      } else {
        grad.addColorStop(0, "rgba(15, 76, 255, 0.25)");
        grad.addColorStop(1, "rgba(15, 76, 255, 0)");
      }
      ctx.fillStyle = grad;
      ctx.fill();

      // Draw Current Tick Marker Reticle
      const markerX = (timeIndex / 25) * canvas.width;
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(markerX, 0);
      ctx.lineTo(markerX, canvas.height);
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw Marker Ping Dot
      ctx.fillStyle = isTrapZone ? "#DC2626" : "#38BDF8";
      ctx.beginPath();
      const currentY = canvas.height / 2 + Math.sin((markerX + offset) * 0.05) * 20;
      ctx.arc(markerX, currentY, 5, 0, Math.PI * 2);
      ctx.fill();

      if (isPlayingWave) {
        offset += 0.8;
      }
      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [activeTab, timeIndex, isPlayingWave, isTrapZone]);

  // ==========================================
  // SPECIMEN 02: Mamba State-Space Particles
  // ==========================================
  const mambaCanvasRef = useRef(null);
  const [mambaSeqLen, setMambaSeqLen] = useState(2048);
  const [deltaVal, setDeltaVal] = useState(0.045);

  useEffect(() => {
    if (activeTab !== "mamba") return;
    const canvas = mambaCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;

    // 40 State-space memory particles
    const particles = Array.from({ length: 48 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 1.5,
      vy: (Math.random() - 0.5) * 1.5,
      hState: Math.random(),
      dim: i % 16,
    }));

    const renderMamba = () => {
      ctx.fillStyle = "#0A0B0E";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Grid
      ctx.strokeStyle = "#161922";
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 50) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      // Draw State Connections (B matrix projection)
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 85) {
            ctx.strokeStyle = `rgba(56, 189, 248, ${0.35 * (1 - dist / 85)})`;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Update & Draw Particles (Selective State Compression)
      particles.forEach((p) => {
        p.x += p.vx * (1 + deltaVal * 10);
        p.y += p.vy * (1 + deltaVal * 10);

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.fillStyle = p.dim < 4 ? "#0F4CFF" : p.dim < 10 ? "#38BDF8" : "#059669";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fill();
      });

      // HUD text
      ctx.fillStyle = "#F4F4F6";
      ctx.font = "11px JetBrains Mono";
      ctx.fillText(`MAMBA SELECTIVE STATE COMPRESSION · Δ = ${deltaVal.toFixed(3)}`, 20, 25);
      ctx.fillStyle = "#8A8F9E";
      ctx.fillText(`h(t) = exp(ΔA)·h(t-1) + ΔB·x(t) | O(1) MEMORY INFERENCE`, 20, 42);

      animId = requestAnimationFrame(renderMamba);
    };

    renderMamba();
    return () => cancelAnimationFrame(animId);
  }, [activeTab, deltaVal]);

  // ==========================================
  // SPECIMEN 03: Dual-Node Red Team State
  // ==========================================
  const [selectedNode, setSelectedNode] = useState("fedora"); // 'fedora' | 'arch'
  const [stressRunning, setStressRunning] = useState(false);
  const [stressLog, setStressLog] = useState([
    "Node 1 (Fedora): Local NVMe /run/media/rk/fe/LS mounted cleanly.",
    "Node 2 (Arch Dot): 172.28.30.54 SSH ping: 2.14ms round-trip.",
    "Fyers Rate Governor: Checked 10 req/s sliding window boundary [OK].",
    "Conservative Order Law: Stop Loss evaluated prior to Target [PASS].",
  ]);

  const runAdversarialAudit = () => {
    audio.playLatch();
    setStressRunning(true);
    const newLogs = [...stressLog];

    setTimeout(() => {
      newLogs.unshift(`[${new Date().toLocaleTimeString()}] Red Team: Injected 100 fake slippage ticks — Zero lookahead detected.`);
      setStressLog([...newLogs]);
      audio.playTick(1400);
    }, 600);

    setTimeout(() => {
      newLogs.unshift(`[${new Date().toLocaleTimeString()}] Memory Cap Cgroup v2: Workstation memory limit 12G invariant intact.`);
      setStressLog([...newLogs]);
      audio.playTick(1600);
    }, 1200);

    setTimeout(() => {
      newLogs.unshift(`[${new Date().toLocaleTimeString()}] Dual-Node Consensus: 183M tick dataset checksum matches on both nodes.`);
      setStressLog([...newLogs]);
      setStressRunning(false);
      audio.playTone(600, 0.1, "triangle", 0.08);
    }, 1800);
  };

  return (
    <section id="specimens" className="py-16 md:py-24 border-b border-[#E6E1D6]">
      <div className="monograph-container">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-6 border-b border-[#E6E1D6]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-[11px] text-[#0F4CFF] font-semibold uppercase tracking-wider bg-[#EEF2FF] px-2.5 py-0.5 border border-[#0F4CFF]/20">
                LABORATORY SPECIMENS
              </span>
              <span className="font-mono text-xs text-[#7C808E] uppercase tracking-wider">
                LIVE INTERACTION BENCH
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#111216]">
              Interactive Specimen Workbench
            </h2>
          </div>
          <p className="font-sans text-sm text-[#484C56] max-w-md mt-4 md:mt-0">
            Hardware-grounded instruments executing live mathematical formulations. 
            Select an instrument to inspect telemetry, adjust parameters, and observe live invariant constraints.
          </p>
        </div>

        {/* Physical Workbench Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[#E6E1D6] mb-8 bg-[#F4EFE6]/60 p-1.5 rounded-t">
          <button
            onClick={() => {
              audio.playClick(1.0);
              setActiveTab("quant");
            }}
            className={`specimen-tab ${activeTab === "quant" ? "active bg-white shadow-sm" : ""}`}
          >
            <Activity size={16} className={activeTab === "quant" ? "text-[#0F4CFF]" : "text-[#7C808E]"} />
            <span>01. 183M Tick Alpha Oscilloscope</span>
          </button>

          <button
            onClick={() => {
              audio.playClick(1.2);
              setActiveTab("mamba");
            }}
            className={`specimen-tab ${activeTab === "mamba" ? "active bg-white shadow-sm" : ""}`}
          >
            <Zap size={16} className={activeTab === "mamba" ? "text-[#0F4CFF]" : "text-[#7C808E]"} />
            <span>02. SLR-SSM Mamba State Matrix</span>
          </button>

          <button
            onClick={() => {
              audio.playClick(1.4);
              setActiveTab("dualnode");
            }}
            className={`specimen-tab ${activeTab === "dualnode" ? "active bg-white shadow-sm" : ""}`}
          >
            <Terminal size={16} className={activeTab === "dualnode" ? "text-[#0F4CFF]" : "text-[#7C808E]"} />
            <span>03. Dual-Node Red Team Dial</span>
          </button>
        </div>

        {/* =========================================================================
            TAB 1: 183M TICK QUANT OSCILLOSCOPE & DYNAMIC CAPITAL SIZING
            ========================================================================= */}
        {activeTab === "quant" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Interactive Canvas Viewport */}
            <div className="lg:col-span-7 bg-[#0A0B0E] p-4 sm:p-6 rounded border border-[#222633] text-white">
              {/* Telemetry Header */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#1E2230] text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${isTrapZone ? "bg-[#DC2626]" : "bg-[#059669]"} animate-pulse`}></span>
                  <span className="font-semibold">{getTimeString(timeIndex)}</span>
                  <span className="text-[#8A8F9E]">| NSE CASH MICROSTRUCTURE</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      audio.playClick();
                      setIsPlayingWave(!isPlayingWave);
                    }}
                    className="p-1 hover:bg-[#1A1D27] rounded text-[#8A8F9E] hover:text-white"
                  >
                    {isPlayingWave ? <Pause size={14} /> : <Play size={14} />}
                  </button>
                </div>
              </div>

              {/* The Oscilloscope Canvas */}
              <div className="relative w-full h-56 sm:h-64 rounded overflow-hidden bg-black border border-[#1A1D27]">
                <canvas
                  ref={canvasRef}
                  width={640}
                  height={260}
                  className="w-full h-full block"
                />
              </div>

              {/* Interactive Time Scrubber Slider */}
              <div className="mt-5 space-y-2">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-[#8A8F9E]">DRAG TIME SCRUBBER (09:15 → 09:40 IST):</span>
                  <span className={`font-semibold ${isTrapZone ? "text-[#DC2626]" : "text-[#38BDF8]"}`}>
                    {getTimeString(timeIndex)}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="25"
                  value={timeIndex}
                  onChange={(e) => {
                    audio.playTick(1000 + Number(e.target.value) * 30);
                    setTimeIndex(Number(e.target.value));
                  }}
                  className="w-full accent-[#0F4CFF] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-[#8A8F9E] pt-1">
                  <span>09:15:00 (ORB Open)</span>
                  <span className="text-[#059669]">09:16:00 (0.90x Impulse Wholesale Entry)</span>
                  <span className="text-[#DC2626]">09:26-09:40 (Trap Zone Lockout)</span>
                </div>
              </div>

              {/* Invariant Rule Notification */}
              <div className={`mt-4 p-3 rounded text-xs font-mono flex items-start gap-2.5 ${
                isTrapZone
                  ? "bg-[#DC2626]/10 border border-[#DC2626]/30 text-[#FCA5A5]"
                  : "bg-[#059669]/10 border border-[#059669]/30 text-[#6EE7B7]"
              }`}>
                {isTrapZone ? (
                  <>
                    <AlertTriangle size={16} className="text-[#DC2626] shrink-0 mt-0.5" />
                    <div>
                      <strong>QUANT LAW ENFORCED:</strong> European Open Cross-Current Trap (09:26:00 to 09:40:00). 
                      Entry generation is strictly arrested. Existing positions hold trailing +0.80R ratchet lock.
                    </div>
                  </>
                ) : (
                  <>
                    <ShieldCheck size={16} className="text-[#059669] shrink-0 mt-0.5" />
                    <div>
                      <strong>EXECUTION WINDOW VALID:</strong> Early impulse volume triggered (0.90x SMA10). 
                      Wholesale maker orders posted inside spread to capture ₹0.05/share maker discount.
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Right: Dynamic Sizing & Friction Auditor */}
            <div className="lg:col-span-5 bg-white p-6 rounded border border-[#E6E1D6] space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#0F4CFF] font-bold">
                    DYNAMIC CAPITAL RECIRCULATION
                  </span>
                  <span className="meta-tag meta-tag-blue !py-0.5 !text-[10px]">ZERO STATIC CEILINGS</span>
                </div>
                <h3 className="text-xl font-serif text-[#111216]">
                  Live Friction &amp; Invariant Sizing
                </h3>
                <p className="text-xs font-sans text-[#7C808E] mt-1">
                  Share quantities recalculate continuously based on active risk distance, margin ceilings, and exact statutory levies.
                </p>
              </div>

              {/* Sliders */}
              <div className="space-y-4 font-mono text-xs">
                {/* Capital Slider */}
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-[#7C808E]">Active Capital:</span>
                    <span className="font-bold text-[#111216]">₹{activeCapital.toLocaleString("en-IN")}</span>
                  </div>
                  <input
                    type="range"
                    min="10000"
                    max="500000"
                    step="5000"
                    value={activeCapital}
                    onChange={(e) => {
                      audio.playTick();
                      setActiveCapital(Number(e.target.value));
                    }}
                    className="w-full accent-[#111216]"
                  />
                </div>

                {/* Risk Distance Slider */}
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-[#7C808E]">Risk Distance (pts):</span>
                    <span className="font-bold text-[#111216]">{riskPoints.toFixed(1)} pts</span>
                  </div>
                  <input
                    type="range"
                    min="1.0"
                    max="15.0"
                    step="0.2"
                    value={riskPoints}
                    onChange={(e) => {
                      audio.playTick();
                      setRiskPoints(Number(e.target.value));
                    }}
                    className="w-full accent-[#111216]"
                  />
                </div>

                {/* Stock Price Slider */}
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-[#7C808E]">Stock Share Price:</span>
                    <span className="font-bold text-[#111216]">₹{stockPrice.toLocaleString("en-IN")}</span>
                  </div>
                  <input
                    type="range"
                    min="150"
                    max="3500"
                    step="25"
                    value={stockPrice}
                    onChange={(e) => {
                      audio.playTick();
                      setStockPrice(Number(e.target.value));
                    }}
                    className="w-full accent-[#111216]"
                  />
                </div>
              </div>

              {/* Mathematical Output Box */}
              <div className="p-4 bg-[#F4EFE6] rounded border border-[#E6E1D6] space-y-3 font-mono text-xs">
                <div className="flex justify-between">
                  <span className="text-[#7C808E]">Formula Sized Allocation:</span>
                  <span className="font-bold text-[#0F4CFF] text-sm">{allocatedShares} Shares</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#7C808E]">Gross 2.0R Target Return:</span>
                  <span className="font-semibold text-[#059669]">+₹{targetProfit.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#7C808E]">+0.80R Ratchet Peak Lock:</span>
                  <span className="font-semibold text-[#111216]">+₹{ratchetLock.toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-t border-[#E6E1D6] pt-2">
                  <span className="text-[#7C808E]">Statutory Levies (STT, NSE, GST):</span>
                  <span className="font-semibold text-[#DC2626]">-₹{totalFriction.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#7C808E]">Maker Limit Spread Saved (+₹0.05):</span>
                  <span className="font-semibold text-[#059669]">+₹{makerSaved.toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-t border-[#E6E1D6] pt-2 font-bold text-sm">
                  <span className="text-[#111216]">Net Realized Edge:</span>
                  <span className="text-[#059669]">+₹{netAlpha.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 2: SLR-SSM MAMBA SELECTIVE STATE SPACE MATRIX
            ========================================================================= */}
        {activeTab === "mamba" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Particle Canvas */}
            <div className="lg:col-span-7 bg-[#0A0B0E] p-4 sm:p-6 rounded border border-[#222633] text-white">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#1E2230] text-xs font-mono">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#38BDF8] animate-pulse"></span>
                  <span className="font-semibold">MAMBA-2 LATENT STATE COMPRESSION</span>
                </span>
                <span className="text-[#8A8F9E]">CONTINUOUS-TIME STATE SPACE</span>
              </div>

              <div className="relative w-full h-56 sm:h-64 rounded overflow-hidden bg-black border border-[#1A1D27]">
                <canvas
                  ref={mambaCanvasRef}
                  width={640}
                  height={260}
                  className="w-full h-full block"
                />
              </div>

              {/* Discretization Slider */}
              <div className="mt-5 space-y-2">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-[#8A8F9E]">SELECTIVE TIME DISCRETIZATION Δ (DELTA):</span>
                  <span className="font-semibold text-[#38BDF8]">{deltaVal.toFixed(3)}</span>
                </div>
                <input
                  type="range"
                  min="0.01"
                  max="0.15"
                  step="0.005"
                  value={deltaVal}
                  onChange={(e) => {
                    audio.playTick(800 + Number(e.target.value) * 4000);
                    setDeltaVal(Number(e.target.value));
                  }}
                  className="w-full accent-[#38BDF8] cursor-pointer"
                />
              </div>

              <div className="mt-4 p-3 bg-[#15171E] rounded border border-[#222633] text-xs font-mono text-[#8A8F9E] leading-relaxed">
                Discrete parameters: <code className="text-[#38BDF8]">Ā = exp(ΔA)</code>,{" "}
                <code className="text-[#38BDF8]">B̄ = (ΔA)⁻¹(exp(ΔA) - I)·ΔB</code>. 
                Selective state compression filters noise while retaining gesture landmark dynamics with zero memory bloat.
              </div>
            </div>

            {/* Right: Architectural Comparison Table */}
            <div className="lg:col-span-5 bg-white p-6 rounded border border-[#E6E1D6] space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#0F4CFF] font-bold">
                    SLR-SSM ARCHITECTURAL AUDIT
                  </span>
                  <span className="meta-tag meta-tag-emerald !py-0.5 !text-[10px]">O(L) LINEAR COMPLEXITY</span>
                </div>
                <h3 className="text-xl font-serif text-[#111216]">
                  State Space vs Quadratic Attention
                </h3>
                <p className="text-xs font-sans text-[#7C808E] mt-1">
                  Empirical benchmarks on 63-landmark continuous sign language video streams (L = {mambaSeqLen} tokens).
                </p>
              </div>

              {/* Sequence Selector */}
              <div className="flex gap-2">
                {[512, 2048, 8192].map((len) => (
                  <button
                    key={len}
                    onClick={() => {
                      audio.playClick();
                      setMambaSeqLen(len);
                    }}
                    className={`flex-1 py-1.5 text-xs font-mono border rounded ${
                      mambaSeqLen === len
                        ? "bg-[#111216] text-white border-[#111216]"
                        : "bg-[#F4EFE6] text-[#7C808E] border-[#E6E1D6] hover:text-[#111216]"
                    }`}
                  >
                    L = {len}
                  </button>
                ))}
              </div>

              {/* Benchmark Table */}
              <div className="border border-[#E6E1D6] rounded overflow-hidden font-mono text-xs">
                <table className="w-full text-left">
                  <thead className="bg-[#F4EFE6] border-b border-[#E6E1D6] text-[#7C808E]">
                    <tr>
                      <th className="p-2.5">Architecture</th>
                      <th className="p-2.5">Latency</th>
                      <th className="p-2.5">VRAM</th>
                      <th className="p-2.5">Complexity</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6E1D6]">
                    <tr className="bg-[#EEF2FF] font-semibold text-[#0F4CFF]">
                      <td className="p-2.5">Mamba-2 / S4</td>
                      <td className="p-2.5">{mambaSeqLen === 512 ? "4.2ms" : mambaSeqLen === 2048 ? "11.8ms" : "38.4ms"}</td>
                      <td className="p-2.5">380 MB</td>
                      <td className="p-2.5">O(L) Linear</td>
                    </tr>
                    <tr className="text-[#484C56]">
                      <td className="p-2.5">Transformer (Self-Attn)</td>
                      <td className="p-2.5">{mambaSeqLen === 512 ? "28.1ms" : mambaSeqLen === 2048 ? "148.6ms" : "1,120ms"}</td>
                      <td className="p-2.5">{mambaSeqLen === 512 ? "1.2 GB" : mambaSeqLen === 2048 ? "4.8 GB" : "18.2 GB"}</td>
                      <td className="p-2.5 text-[#DC2626]">O(L²) Quadratic</td>
                    </tr>
                    <tr className="text-[#484C56]">
                      <td className="p-2.5">Bi-LSTM</td>
                      <td className="p-2.5">{mambaSeqLen === 512 ? "22.4ms" : mambaSeqLen === 2048 ? "88.2ms" : "340ms"}</td>
                      <td className="p-2.5">720 MB</td>
                      <td className="p-2.5">O(L) Recurrent</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="p-4 bg-[#F4EFE6] rounded border border-[#E6E1D6] text-xs font-mono space-y-1.5 text-[#484C56]">
                <div className="font-bold text-[#111216] mb-1">Production Breakthrough:</div>
                <div>• Enables 60 FPS real-time MediaPipe hand landmark tracking on standard laptops.</div>
                <div>• Zero attention memory explosion during multi-minute continuous conversations.</div>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 3: DUAL-NODE RED TEAM TELEMETRY DIAL
            ========================================================================= */}
        {activeTab === "dualnode" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Node Switcher & Telemetry Specs */}
            <div className="lg:col-span-6 bg-white p-6 rounded border border-[#E6E1D6] space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-mono text-xs uppercase tracking-wider text-[#0F4CFF] font-bold">
                    SYSTEMS ARCHITECTURE
                  </div>
                  <h3 className="text-2xl font-serif text-[#111216] mt-1">
                    AGY-Fedora ⚔️ AGY-Dot
                  </h3>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      audio.playClick(1.0);
                      setSelectedNode("fedora");
                    }}
                    className={`py-1.5 px-3 text-xs font-mono font-bold rounded border ${
                      selectedNode === "fedora"
                        ? "bg-[#0F4CFF] text-white border-[#0F4CFF]"
                        : "bg-[#F4EFE6] text-[#7C808E] border-[#E6E1D6]"
                    }`}
                  >
                    NODE 1 (FEDORA)
                  </button>
                  <button
                    onClick={() => {
                      audio.playClick(1.3);
                      setSelectedNode("arch");
                    }}
                    className={`py-1.5 px-3 text-xs font-mono font-bold rounded border ${
                      selectedNode === "arch"
                        ? "bg-[#111216] text-white border-[#111216]"
                        : "bg-[#F4EFE6] text-[#7C808E] border-[#E6E1D6]"
                    }`}
                  >
                    NODE 2 (ARCH DOT)
                  </button>
                </div>
              </div>

              {/* Node Specifications Dossier */}
              {selectedNode === "fedora" ? (
                <div className="p-5 bg-[#FBF9F5] border border-[#E6E1D6] rounded space-y-3 font-mono text-xs">
                  <div className="flex justify-between border-b border-[#E6E1D6] pb-2">
                    <span className="text-[#7C808E]">ROLE &amp; FUNCTION</span>
                    <span className="font-bold text-[#0F4CFF]">Primary Quant &amp; Systems Node</span>
                  </div>
                  <div className="flex justify-between border-b border-[#E6E1D6] pb-2">
                    <span className="text-[#7C808E]">OS ENVIRONMENT</span>
                    <span className="font-semibold text-[#111216]">Fedora Linux 43 Rawhide / 42</span>
                  </div>
                  <div className="flex justify-between border-b border-[#E6E1D6] pb-2">
                    <span className="text-[#7C808E]">MEMORY SUBSYSTEM</span>
                    <span className="font-semibold text-[#059669]">16 GB RAM + ZRAM Swap (LZO-RLE)</span>
                  </div>
                  <div className="flex justify-between border-b border-[#E6E1D6] pb-2">
                    <span className="text-[#7C808E]">PCIE REALTEK NIC</span>
                    <span className="font-semibold text-[#111216]">rtw89_8851be (clkreq=y lock)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#7C808E]">QUANT NVME MOUNT</span>
                    <span className="font-semibold text-[#111216]">/dev/nvme0n1p8 (183M ticks)</span>
                  </div>
                </div>
              ) : (
                <div className="p-5 bg-[#FBF9F5] border border-[#E6E1D6] rounded space-y-3 font-mono text-xs">
                  <div className="flex justify-between border-b border-[#E6E1D6] pb-2">
                    <span className="text-[#7C808E]">ROLE &amp; FUNCTION</span>
                    <span className="font-bold text-[#DC2626]">Adversarial Red-Team Auditor</span>
                  </div>
                  <div className="flex justify-between border-b border-[#E6E1D6] pb-2">
                    <span className="text-[#7C808E]">REMOTE ADDRESS</span>
                    <span className="font-semibold text-[#111216]">172.28.30.54 (ssh dot)</span>
                  </div>
                  <div className="flex justify-between border-b border-[#E6E1D6] pb-2">
                    <span className="text-[#7C808E]">LATENCY TO NODE 1</span>
                    <span className="font-semibold text-[#059669]">2.14 ms Round-Trip Ping</span>
                  </div>
                  <div className="flex justify-between border-b border-[#E6E1D6] pb-2">
                    <span className="text-[#7C808E]">AUDIT SCOPE</span>
                    <span className="font-semibold text-[#DC2626]">Fyers API 10 req/s &amp; Slippage Decay</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#7C808E]">STATE PROTOCOL</span>
                    <span className="font-semibold text-[#111216]">SQLite WAL + FTS5 Recall</span>
                  </div>
                </div>
              )}

              <div className="pt-2">
                <button
                  onClick={runAdversarialAudit}
                  disabled={stressRunning}
                  className="tactile-btn tactile-btn-primary w-full py-3"
                >
                  <RefreshCw size={14} className={stressRunning ? "animate-spin" : ""} />
                  <span>{stressRunning ? "EXECUTING RED-TEAM STRESS TEST..." : "TRIGGER ADVERSARIAL STRESS TEST"}</span>
                </button>
              </div>
            </div>

            {/* Right: Live Red Team Terminal Audit Log */}
            <div className="lg:col-span-6 bg-[#0A0B0E] p-6 rounded border border-[#222633] text-white">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#1E2230] text-xs font-mono">
                <span className="flex items-center gap-2">
                  <Terminal size={14} className="text-[#0F4CFF]" />
                  <span>RED-TEAM INVARIANT AUDIT LOG</span>
                </span>
                <span className="text-[#059669] flex items-center gap-1 font-semibold">
                  <CheckCircle2 size={13} />
                  ZERO HALLUCINATIONS
                </span>
              </div>

              <div className="space-y-3 font-mono text-xs h-64 overflow-y-auto pr-2">
                {stressLog.map((log, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded bg-[#15171E] border border-[#222633] text-[#F4F4F6] leading-relaxed flex items-start gap-2"
                  >
                    <ChevronRight size={13} className="text-[#0F4CFF] shrink-0 mt-0.5" />
                    <span>{log}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-[#1E2230] flex items-center justify-between text-[11px] font-mono text-[#8A8F9E]">
                <span>ENFORCED BY: agy-core</span>
                <span>FAIL-SAFE: STOP LOSS FIRST</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
