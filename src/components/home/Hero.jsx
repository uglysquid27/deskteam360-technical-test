import React from "react";
import heroBg from "../../assets/herobg.png";
import asset1 from "../../assets/asset1.png";
import asset2 from "../../assets/asset2.png";
import asset3 from "../../assets/asset3.png";
import ArrowIcon from "../svg/arrowicon";

const Hero = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0 rounded-br-[250px]"
        style={{
          background:
            "linear-gradient(105deg, #000 0%, #000 40%, #0A1B33 70%, #01060D 90%)",
        }}
      />
      <div className="absolute inset-0 z-10 hidden lg:block">
        <div className="container mx-auto px-8 sm:px-10 h-full">
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12 h-full">
            <div className="lg:w-1/2 w-full"></div>
            <div className="lg:w-1/2 w-full flex justify-center lg:justify-end items-center h-full">
              <div className="relative w-full max-w-2xl h-80 md:h-96 lg:h-[500px]">
                <img
                  src={asset1}
                  alt="Campaign Dashboard 1"
                  className="absolute inset-0 w-full h-full object-contain"
                />
                <img
                  src={asset2}
                  alt="Campaign Dashboard 2"
                  className="absolute inset-0 w-[92%] h-full object-contain"
                  style={{ transform: "translate(50px, 18px)" }}
                />
                <img
                  src={asset3}
                  alt="Campaign Dashboard 3"
                  className="absolute inset-0 w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-20 rounded-br-[250px] opacity-80"
        style={{
          background:
            "linear-gradient(105deg, #000 0%, #000 40%, #0A1B33 70%, #01060D 90%)",
        }}
      />

      <div className="relative z-30 h-full flex flex-col justify-between">
        <div className="flex-grow flex items-center pt-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-12 w-full">
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12">
              <div className="lg:w-1/2 w-full">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 sm:mb-8">
                  Win Your Next Election
                  <span className="block text-white mt-2 sm:mt-4">
                    with Campaign Butler's
                  </span>
                  <span className="block text-white">All-in-One Solution</span>
                </h1>

                <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-8 sm:mb-10 leading-relaxed">
                  From digital presence to boots on the ground, we deliver the
                  tools, technology, and expertise that modern campaigns need to
                  connect with voters and secure victory.
                </p>

                <div className="mb-8 sm:mb-12">
                  <div className="flex flex-col md:flex-row md:items-center gap-4 sm:gap-6 mb-4 sm:mb-6">
                    <div className="md:w-1/4">
                      <h2 className="text-lg sm:text-xl font-semibold text-gray-300">
                        Find Your Domain
                      </h2>
                    </div>

                    <div className="md:w-3/4">
                      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center">
                        <div className="relative w-full">
                          <input
                            type="text"
                            placeholder="Type here..."
                            className="w-full px-4 sm:px-6 py-2 text-sm sm:text-base border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 pr-14 sm:pr-16 bg-white"
                          />
                          <div className="absolute inset-y-0 right-0 flex items-center pr-3 sm:pr-4 pointer-events-none">
                            <span className="text-gray-700 font-medium text-xs sm:text-sm">
                              .vote
                            </span>
                          </div>
                        </div>
                        <button className="w-full sm:w-auto border-2 border-white text-white px-6 sm:px-8 py-2 rounded-lg font-semibold text-sm sm:text-base transition-all flex items-center justify-center gap-2 hover:bg-white/10">
                          Search
                          <span className="text-[#E63F3F]">
                            <ArrowIcon />
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="lg:w-1/2 w-full hidden lg:block"></div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-16 sm:pb-[100px]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <button className="w-full md:w-auto bg-[#E63F3F] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg shadow-lg hover:bg-[#d63232] transition-all flex items-center justify-center gap-3">
              Launch Your Campaign Today
              <span className="text-white">
                <ArrowIcon />
              </span>
            </button>

            <div className="hidden md:block flex-1 h-px bg-gray-500 mx-8"></div>

            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-white text-base sm:text-lg font-medium">
              <button className="flex items-center gap-2 hover:text-red-400 transition-colors">
                See Our Pricing
                <span className="text-[#E63F3F]">
                  <ArrowIcon />
                </span>
              </button>

              <span className="hidden sm:inline text-gray-400">|</span>

              <button className="flex items-center gap-2 hover:text-red-400 transition-colors">
                Schedule a Demo
                <span className="text-[#E63F3F]">
                  <ArrowIcon />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
