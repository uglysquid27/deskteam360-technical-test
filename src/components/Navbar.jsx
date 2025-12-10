import React, { useState } from "react";
import ArrowIcon from "./svg/arrowicon";
import logo from "../assets/logo.png";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -100;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent">
      <div className="w-full px-3 md:px-6">
        <div className="relative">
          <div className="flex justify-between items-center h-24">
            <div className="flex items-center">
              <a href="/" className="flex items-center">
                <img 
                  src={logo} 
                  alt="CampaignButler Logo"
                  className="h-10 w-auto"
                />
              </a>
            </div>

            <div className="hidden md:flex items-center space-x-8">

              <button onClick={() => scrollToSection("services")} className="text-white hover:text-gray-300">
                Services
              </button>

              <button onClick={() => scrollToSection("pricing")} className="text-white hover:text-gray-300">
                Pricing
              </button>

              <button onClick={() => scrollToSection("quickstart")} className="text-white hover:text-gray-300">
                Quick Start
              </button>

              <button onClick={() => scrollToSection("support")} className="text-white hover:text-gray-300">
                Support
              </button>

              <button onClick={() => scrollToSection("blog")} className="text-white hover:text-gray-300">
                Blog
              </button>

              <button className="flex items-center gap-2 bg-[#D63D53] text-white px-5 py-2.5 rounded-lg font-medium hover:bg-[#bf3448] transition">
                Contact
                <ArrowIcon className="w-4 h-4" />
              </button>
            </div>

            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-white"
              >
                <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>

          </div>

          <div className="absolute bottom-0 left-0 right-0 h-px bg-white/20"></div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 bg-black/90 shadow-lg rounded-b-lg">
            <div className="flex flex-col space-y-4 border-t border-white/10 pt-4">

              <button onClick={() => { scrollToSection("services"); setIsMenuOpen(false); }} className="text-white hover:text-gray-300">Services</button>

              <button onClick={() => { scrollToSection("pricing"); setIsMenuOpen(false); }} className="text-white hover:text-gray-300">Pricing</button>

              <button onClick={() => { scrollToSection("quickstart"); setIsMenuOpen(false); }} className="text-white hover:text-gray-300">Quick Start</button>

              <button onClick={() => { scrollToSection("support"); setIsMenuOpen(false); }} className="text-white hover:text-gray-300">Support</button>

              <button onClick={() => { scrollToSection("blog"); setIsMenuOpen(false); }} className="text-white hover:text-gray-300">Blog</button>

              <button className="flex items-center justify-center gap-2 bg-[#D63D53] text-white px-5 py-2.5 rounded-lg font-medium hover:bg-[#bf3448] transition">
                Contact
                <ArrowIcon className="w-4 h-4" />
              </button>

            </div>
          </div>
        )}

      </div>
    </nav>
  );
};

export default Navbar;