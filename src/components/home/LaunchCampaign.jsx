import React, { useState } from "react";
import profimage from "../../assets/profimage.png";
import vector from "../../assets/vector.png";

const LaunchCampaignSection = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    agreeToSMS: false,
  });

  const [showFullText, setShowFullText] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = () => {
    console.log("Form submitted:", formData);
  };

  return (
    <div className="w-full">
      <div
        className="min-h-[66.67vh] flex items-center justify-center p-8 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(105deg, #000 0%, #000 40%, #0A1B33 70%, #01060D 90%)",
        }}
      >
        <div
          className="absolute inset-y-0 right-0 w-1/4 opacity-80"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, #0A1B33 10%, #01060D 100%)",
          }}
        />

        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="grid md:grid-cols-2 gap-20 items-start">
            <div className="text-white space-y-8">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                  Ready to Launch Your
                </h1>
                <h1 className="text-4xl md:text-5xl font-bold text-red-500">
                  Winning Campaign?
                </h1>
              </div>

              <div className="space-y-6">
                <p className="text-xl font-semibold">
                  Get started today with Campaign Butler and receive:
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-2">
                      <svg
                        className="w-3 h-3 text-red-500"
                        viewBox="0 0 12 12"
                        fill="currentColor"
                      >
                        <path d="M6 0 L12 6 L6 12 Z" />
                      </svg>
                    </div>
                    <div className="text-lg">
                      <span className="font-bold">Same-day</span> domain and
                      email setup
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="mt-2">
                      <svg
                        className="w-3 h-3 text-red-500"
                        viewBox="0 0 12 12"
                        fill="currentColor"
                      >
                        <path d="M6 0 L12 6 L6 12 Z" />
                      </svg>
                    </div>
                    <div className="text-lg">
                      <span className="font-bold">Professional</span> website
                      within 72 hours
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="mt-2">
                      <svg
                        className="w-3 h-3 text-red-500"
                        viewBox="0 0 12 12"
                        fill="currentColor"
                      >
                        <path d="M6 0 L12 6 L6 12 Z" />
                      </svg>
                    </div>
                    <div className="text-lg">
                      <span className="font-bold">Dedicated</span> campaign
                      strategist
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="mt-2">
                      <svg
                        className="w-3 h-3 text-red-500"
                        viewBox="0 0 12 12"
                        fill="currentColor"
                      >
                        <path d="M6 0 L12 6 L6 12 Z" />
                      </svg>
                    </div>
                    <div className="text-lg">
                      <span className="font-bold">Complete</span> onboarding and
                      training
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-black/20 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-500 transition-all focus:ring-1 focus:ring-red-500/50 backdrop-blur-sm"
                />
              </div>

              <div>
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-black/20 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-500 transition-all focus:ring-1 focus:ring-red-500/50 backdrop-blur-sm"
                />
              </div>

              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-black/20 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-500 transition-all focus:ring-1 focus:ring-red-500/50 backdrop-blur-sm"
                />
              </div>

              <div>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number (optional)"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-black/20 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-500 transition-all focus:ring-1 focus:ring-red-500/50 backdrop-blur-sm"
                />
              </div>

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  name="agreeToSMS"
                  id="agreeToSMS"
                  checked={formData.agreeToSMS}
                  onChange={handleChange}
                  className="mt-1 w-5 h-5 rounded border-gray-700 bg-black/20 text-red-500 focus:ring-2 focus:ring-red-500/50 cursor-pointer backdrop-blur-sm"
                />
                <label
                  htmlFor="agreeToSMS"
                  className="text-sm text-gray-300 leading-relaxed"
                >
                  I agree to receive text messages from Campaign Butler. By
                  checking this box and providing your phone number,{" "}
                  {showFullText ? (
                    <>
                      you consent to receive SMS messages, which may include
                      promotional content and updates. Message and data rates
                      may apply. You can opt out at any time by replying STOP.{" "}
                      <button
                        type="button"
                        onClick={() => setShowFullText(false)}
                        className="text-red-500 hover:text-red-400 underline"
                      >
                        Show less
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowFullText(true)}
                      className="text-red-500 hover:text-red-400 underline"
                    >
                      Read more...
                    </button>
                  )}
                </label>
              </div>

              <button
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-4 px-6 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 text-lg shadow-lg hover:shadow-red-600/50 transform hover:-translate-y-0.5 hover:shadow-xl"
              >
                Launch My Campaign
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="absolute left-[15%] -top-25 z-30">
               <div className="w-[300px] h-[450px]">
            <img
              src={profimage}
              alt="Professional Consultant"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div
          className="min-h-[33.33vh] flex items-center p-8 relative overflow-hidden"
          style={{ backgroundColor: "#121c2b" }}
        >
          <div
            className="absolute left-0 w-[100vw] h-[100vh] pointer-events-none"
            style={{
              backgroundImage: `url(${vector})`,
              backgroundSize: "90% auto",
              backgroundPosition: "-400% center",
              backgroundRepeat: "no-repeat",
              transform: "rotate(-10deg)",
              opacity: 1,
            }}
          />

          <div className="container mx-auto max-w-6xl relative z-10">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div></div>
              <div className="text-white space-y-6">
                <h2 className="text-2xl md:text-3xl font-bold leading-tight">
                  Visibility Starts Here. Victory Follows.
                </h2>

                <p className="text-base md:text-lg text-white/90 leading-relaxed">
                  Don't leave your campaign success to chance. Partner with the
                  experts who understand what it takes to win in today's complex
                  political landscape.
                </p>

                <button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 flex items-center gap-2 text-lg shadow-lg hover:shadow-red-600/50 transform hover:-translate-y-0.5 hover:shadow-xl">
                  Get Started Today
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LaunchCampaignSection;