import React from "react";
import { Instagram, Facebook, Youtube } from "lucide-react";
import logo from "../assets/logo.png";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className="w-full text-white"
      style={{
        background:
          "linear-gradient(100deg, #000 0%, #000 18%, #0A1B33 32%, #000 55%)",
      }}
    >
      <div className="container mx-auto px-8 py-32">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-24 mb-32">
          <div className="space-y-8">
            <img src={logo} alt="CampaignButler Logo" className="h-10 w-auto" />
          </div>
          <div className="space-y-6">
            <a
              href="#"
              className="block text-white hover:text-red-500 transition-colors text-base"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="block text-white hover:text-red-500 transition-colors text-base"
            >
              Terms & Conditions
            </a>
            <a
              href="#"
              className="block text-white hover:text-red-500 transition-colors text-base"
            >
              Contact Us
            </a>
          </div>
          <div className="space-y-6">
            <a
              href="#"
              className="block text-white hover:text-red-500 transition-colors text-base"
            >
              Support Center
            </a>
            <a
              href="#"
              className="block text-white hover:text-red-500 transition-colors text-base"
            >
              Campaign Resources
            </a>
            <a
              href="#"
              className="block text-white hover:text-red-500 transition-colors text-base"
            >
              Blog
            </a>
          </div>

          <div className="flex justify-end items-start">
            <button
              onClick={scrollToTop}
              className="w-16 h-16 bg-red-600 hover:bg-red-700 rounded-lg flex items-center justify-center transition-colors"
              aria-label="Scroll to top"
            >
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path d="M5 15l7-7 7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-16">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            <p className="text-gray-400 text-lg">
              © 2025 Campaign Butler. All Rights Reserved.
            </p>
            <div className="flex items-center gap-10">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-8 h-8" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-8 h-8" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-8 h-8" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="X (Twitter)"
              >
                <svg
                  className="w-8 h-8"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="TikTok"
              >
                <svg
                  className="w-8 h-8"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
