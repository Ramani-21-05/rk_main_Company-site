import React, { useState, useEffect } from "react";
import { Volume2, VolumeX, Menu, X, Terminal, ArrowUpRight } from "lucide-react";
import { audio } from "../utils/audio";

export default function Navbar() {
  const [isMuted, setIsMuted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [daysRemaining, setDaysRemaining] = useState(150);

  useEffect(() => {
    setIsMuted(audio.isMuted);

    // Dynamic calculation towards graduation horizon (~May/June 2026)
    const targetDate = new Date("2026-06-30T00:00:00");
    const now = new Date();
    const diffTime = targetDate - now;
    const diffDays = Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
    setDaysRemaining(diffDays || 150);
  }, []);

  const handleMuteToggle = () => {
    const muted = audio.toggleMute();
    setIsMuted(muted);
  };

  const navItems = [
    { label: "Live Desk", href: "#live-desk", number: "01" },
    { label: "Specimen Lab", href: "#specimens", number: "02" },
    { label: "Proof of Work", href: "#proof-of-work", number: "03" },
    { label: "Hardware Dossier", href: "#hardware", number: "04" },
    { label: "Dispatch", href: "#contact", number: "05" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#FBF9F5]/90 backdrop-blur-md border-b border-[#E6E1D6]">
      {/* Top micro ticker */}
      <div className="border-b border-[#E6E1D6]/70 py-1.5 px-4 sm:px-8 text-[11px] font-mono tracking-wider text-[#7C808E] flex justify-between items-center bg-[#F4EFE6]/50">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            <span className="pulse-dot"></span>
            <span className="text-[#111216] font-semibold">DUAL-NODE ACTIVE</span>
          </span>
          <span className="hidden sm:inline text-[#A6A9B4]">|</span>
          <span className="hidden sm:inline">11.0168° N, 76.9558° E · COIMBATORE, TN</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="meta-tag meta-tag-amber !py-0.5 !px-2 !text-[10px]">
            HORIZON: {daysRemaining} DAYS TO DEGREE
          </div>
          <a
            href="https://github.com/Ramani-21-05"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => audio.playClick(1.2)}
            className="hidden md:inline-flex items-center gap-1 text-[#111216] hover:text-[#0F4CFF] transition-colors"
          >
            <span>GITHUB</span>
            <ArrowUpRight size={11} />
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="monograph-container py-3.5 flex items-center justify-between">
        {/* Brand / Logo */}
        <a
          href="#"
          onClick={() => audio.playClick()}
          className="flex items-baseline gap-2 text-decoration-none group"
        >
          <span className="font-serif italic text-2xl sm:text-3xl font-normal text-[#111216] tracking-tight group-hover:text-[#0F4CFF] transition-colors">
            Ramani
          </span>
          <span className="font-mono text-xs text-[#7C808E] uppercase tracking-widest hidden sm:inline">
            / rkws.in
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => audio.playTick()}
              className="text-xs font-meta uppercase tracking-wider text-[#484C56] hover:text-[#111216] transition-colors flex items-center gap-1.5 py-1"
            >
              <span className="font-mono text-[10px] text-[#A6A9B4]">{item.number}.</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {/* Audio Haptic Toggle */}
          <button
            onClick={handleMuteToggle}
            className={`p-2 rounded border transition-all flex items-center gap-1.5 text-xs font-mono ${
              !isMuted
                ? "bg-[#EEF2FF] border-[#0F4CFF]/30 text-[#0F4CFF]"
                : "bg-transparent border-[#E6E1D6] text-[#7C808E] hover:text-[#111216]"
            }`}
            title={!isMuted ? "Mute Synthesized Audio Feedback" : "Enable Web Audio Feedback"}
            aria-label="Toggle Audio Feedback"
          >
            {!isMuted ? (
              <>
                <Volume2 size={15} />
                <span className="hidden xl:inline text-[11px] font-semibold">HAPTIC AUDIO</span>
                <span className="hidden sm:flex items-center h-3">
                  <span className="audio-bar"></span>
                  <span className="audio-bar"></span>
                  <span className="audio-bar"></span>
                </span>
              </>
            ) : (
              <>
                <VolumeX size={15} />
                <span className="hidden xl:inline text-[11px]">AUDIO OFF</span>
              </>
            )}
          </button>

          {/* Direct Contact Button */}
          <a
            href="#contact"
            onClick={() => audio.playLatch()}
            className="tactile-btn tactile-btn-primary hidden sm:inline-flex text-[11px] !py-2 !px-3.5"
          >
            <span>DISPATCH TRANSMISSION</span>
            <ArrowUpRight size={13} />
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => {
              audio.playClick();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="lg:hidden p-2 text-[#111216] hover:bg-[#F4EFE6] rounded border border-[#E6E1D6]"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E6E1D6] bg-[#FBF9F5] px-6 py-6 space-y-4">
          <div className="text-[11px] font-mono text-[#7C808E] uppercase tracking-wider mb-2">
            Navigation Index
          </div>
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => {
                audio.playClick();
                setMobileMenuOpen(false);
              }}
              className="block font-meta text-base uppercase tracking-wider text-[#111216] py-2 border-b border-[#E6E1D6]/60 flex items-center justify-between"
            >
              <span>{item.label}</span>
              <span className="font-mono text-xs text-[#0F4CFF]">{item.number}</span>
            </a>
          ))}
          <div className="pt-2">
            <a
              href="#contact"
              onClick={() => {
                audio.playLatch();
                setMobileMenuOpen(false);
              }}
              className="tactile-btn tactile-btn-primary w-full text-center"
            >
              DISPATCH TRANSMISSION
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
