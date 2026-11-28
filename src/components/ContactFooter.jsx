import React, { useState, useEffect } from "react";
import { ArrowUpRight, Copy, Check, Sparkles, Terminal, Mail, Globe, MapPin } from "lucide-react";
import confetti from "canvas-confetti";
import { audio } from "../utils/audio";

export default function ContactFooter() {
  const [copiedKey, setCopiedKey] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  const sshPublicKey = "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIK7M3QhT5R0zGqWv9P1eXkNm2yA4bFc8JpLq9vRtYuW1 rk@fedora-workstation";
  const emailAddress = "ramani@rkws.in";

  useEffect(() => {
    const updateIST = () => {
      const now = new Date();
      const options = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      setCurrentTime(new Intl.DateTimeFormat("en-IN", options).format(now));
    };

    updateIST();
    const interval = setInterval(updateIST, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyKey = () => {
    navigator.clipboard.writeText(sshPublicKey);
    audio.playTone(880, 0.08, "sine", 0.08);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    audio.playTone(880, 0.08, "sine", 0.08);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleFireConfetti = () => {
    audio.playTone(523.25, 0.08, "sine", 0.08);
    setTimeout(() => audio.playTone(659.25, 0.08, "sine", 0.08), 80);
    setTimeout(() => audio.playTone(783.99, 0.12, "sine", 0.08), 160);

    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.8 },
      colors: ["#0F4CFF", "#059669", "#D97706", "#111216"],
    });
  };

  return (
    <footer id="contact" className="pt-20 pb-12 bg-white border-t border-[#E6E1D6]">
      <div className="monograph-container">
        {/* Main Call to Action Box */}
        <div className="p-8 sm:p-12 md:p-16 bg-[#FBF9F5] border border-[#E6E1D6] rounded mb-16 relative overflow-hidden">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="font-mono text-[11px] text-[#0F4CFF] font-semibold uppercase tracking-wider bg-[#EEF2FF] px-2.5 py-0.5 border border-[#0F4CFF]/20">
                DISPATCH &amp; RECRUITMENT HORIZON
              </span>
              <span className="font-mono text-xs text-[#7C808E] uppercase tracking-wider">
                DAY 0 → MONTH 5
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif text-[#111216] leading-tight mb-6">
              Seeking high-impact systems <br />
              <span className="editorial-italic text-[#0F4CFF]">&amp; quant infrastructure roles.</span>
            </h2>

            <p className="font-sans text-base sm:text-lg text-[#484C56] leading-relaxed mb-8">
              Final-year Artificial Intelligence &amp; Data Science student preparing to graduate. 
              Targeting engineering roles, quant infrastructure teams, or paid internships where 
              bare-metal performance, algorithmic precision, and autonomous systems velocity matter.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${emailAddress}`}
                onClick={() => audio.playLatch()}
                className="tactile-btn tactile-btn-primary"
              >
                <Mail size={15} />
                <span>DIRECT EMAIL TRANSMISSION</span>
                <ArrowUpRight size={14} />
              </a>

              <button
                onClick={handleCopyEmail}
                className="tactile-btn tactile-btn-secondary"
              >
                {copiedEmail ? (
                  <>
                    <Check size={14} className="text-[#059669]" />
                    <span>EMAIL COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    <span>COPY EMAIL ({emailAddress})</span>
                  </>
                )}
              </button>

              <button
                onClick={handleFireConfetti}
                className="tactile-btn tactile-btn-secondary hover:!bg-[#EEF2FF] hover:!border-[#0F4CFF]/40 text-[#0F4CFF]"
                title="Celebrate Launch"
              >
                <Sparkles size={14} />
                <span>LAUNCH CELEBRATION</span>
              </button>
            </div>
          </div>
        </div>

        {/* Verification & Coordinates Dossier */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-12 border-b border-[#E6E1D6]">
          {/* Identity Verification (SSH Key) */}
          <div className="p-6 bg-[#F4EFE6]/60 border border-[#E6E1D6] rounded">
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-xs uppercase tracking-wider text-[#111216] font-bold flex items-center gap-1.5">
                <Terminal size={14} className="text-[#0F4CFF]" />
                PUBLIC SSH KEY (ED25519)
              </span>
              <button
                onClick={handleCopyKey}
                className="text-xs font-mono text-[#0F4CFF] hover:underline flex items-center gap-1"
              >
                {copiedKey ? <Check size={12} className="text-[#059669]" /> : <Copy size={12} />}
                <span>{copiedKey ? "COPIED" : "COPY KEY"}</span>
              </button>
            </div>
            <pre className="p-3 bg-white border border-[#E6E1D6] rounded font-mono text-[11px] text-[#484C56] overflow-x-auto select-all">
              <code>{sshPublicKey}</code>
            </pre>
          </div>

          {/* Location & Real-Time IST Clock */}
          <div className="p-6 bg-[#F4EFE6]/60 border border-[#E6E1D6] rounded flex flex-col justify-between">
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-[#111216] font-bold flex items-center gap-1.5 mb-3">
                <MapPin size={14} className="text-[#059669]" />
                LOCATION &amp; LIVE TIME
              </div>
              <div className="font-mono text-2xl font-bold text-[#111216]">
                {currentTime || "16:30:00"} <span className="text-sm font-normal text-[#7C808E]">IST (UTC+5:30)</span>
              </div>
              <div className="text-xs font-sans text-[#484C56] mt-1">
                Coimbatore, Tamil Nadu, India · 11.0168° N, 76.9558° E
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-[#E6E1D6] text-xs font-mono">
              <a
                href="https://github.com/Ramani-21-05"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => audio.playClick(1.2)}
                className="flex items-center gap-1.5 text-[#111216] hover:text-[#0F4CFF]"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                </svg>
                <span>GITHUB / RAMANI-21-05</span>
                <ArrowUpRight size={11} />
              </a>
              <span className="text-[#E6E1D6]">|</span>
              <span className="text-[#059669] font-semibold">● WORKSTATION ONLINE</span>
            </div>
          </div>
        </div>

        {/* Colophon & Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-xs text-[#7C808E]">
          <div>
            © {new Date().getFullYear()} RAMANI · FLAGSHIP MONOGRAPH · RKWS.IN
          </div>
          <div className="flex items-center gap-4">
            <span>ZERO TEMPLATE LOCK-IN</span>
            <span>·</span>
            <span>NO AI SLUDGE</span>
            <span>·</span>
            <span className="text-[#0F4CFF]">ANTIGRAVITY CORE</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
