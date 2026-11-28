import React from "react";
import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import LiveTradingCockpit from "../components/LiveTradingCockpit.jsx";
import SpecimenWorkbench from "../components/SpecimenWorkbench.jsx";
import ProofOfWork from "../components/ProofOfWork.jsx";
import HardwareDossier from "../components/HardwareDossier.jsx";
import ContactFooter from "../components/ContactFooter.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#111216] selection:bg-[#0F4CFF] selection:text-white">
      {/* Tactile Paper Noise Overlay for warm editorial feel */}
      <div className="tactile-paper-grain"></div>

      {/* Flagship Components */}
      <Navbar />
      <main>
        <Hero />
        <LiveTradingCockpit />
        <SpecimenWorkbench />
        <ProofOfWork />
        <HardwareDossier />
      </main>
      <ContactFooter />
    </div>
  );
}
