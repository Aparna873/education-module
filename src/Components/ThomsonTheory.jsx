import { useState, useEffect } from "react";

const ThomsonTheory = () => {
  const [animationActive, setAnimationActive] = useState(true);
  const [beamPosition, setBeamPosition] = useState("center");

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationActive((prev) => !prev);
      setBeamPosition((prev) => {
        if (prev === "center") return "up";
        if (prev === "up") return "down";
        return "center";
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white p-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
            Thomson's Cathode Ray Experiment
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            The groundbreaking experiment that discovered electrons (1897)
          </p>
        </div>

        <div className="bg-[#111826] rounded-2xl p-8 mb-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold text-yellow-400 mb-2">
              Cathode Ray Tube Experiment
            </h2>
            <p className="text-gray-400">
              Clean diagram showing electron beam deflection
            </p>
          </div>

          <div className="flex justify-center mb-8">
            <div className="relative w-full max-w-5xl h-80 bg-gray-900 rounded-lg overflow-visible">
              {/* Fluorescent Screen - Left side curved */}
              <div className="absolute left-8 top-8 bottom-8 w-16">
                <div className="w-full h-full bg-gradient-to-r from-yellow-300 to-green-400 rounded-l-full shadow-lg opacity-90"></div>
                <span className="absolute -left-32 top-1/2 transform -translate-y-1/2 text-lg font-bold text-purple-400 bg-gray-900 px-3 py-2 rounded border border-purple-400/30">
                  Fluorescent screen
                </span>
              </div>

              <div className="absolute left-24 right-24 top-16 bottom-16 bg-gray-700/30 border-2 border-gray-500 rounded-lg">
                <div
                  className={`absolute left-8 right-8 h-1 bg-gradient-to-r from-cyan-400 to-green-400 shadow-lg transition-all duration-2000 ease-in-out ${
                    beamPosition === "up"
                      ? "top-8"
                      : beamPosition === "down"
                      ? "bottom-8"
                      : "top-1/2 transform -translate-y-1/2"
                  }`}
                >
                  {[...Array(8)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-2 h-2 bg-cyan-300 rounded-full"
                      style={{
                        left: `${i * 12}%`,
                        top: "-3px",
                        animation: `pulse 1s infinite ${i * 0.2}s`,
                        boxShadow: "0 0 8px rgba(103, 232, 249, 0.8)",
                      }}
                    ></div>
                  ))}
                </div>

                {/* Electron beam label */}
                <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-sm font-bold text-cyan-300 bg-gray-900/80 px-2 py-1 rounded">
                  Electron beam
                </div>
              </div>

              {/* Anode - Right side */}
              <div className="absolute right-32 top-20 bottom-20">
                <div className="w-8 h-full bg-gradient-to-l from-blue-500 to-blue-400 rounded shadow-lg relative">
                  {/* Hole in anode */}
                  <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-8 bg-gray-900 rounded"></div>
                </div>
                <span className="absolute left-1/2 transform -translate-x-1/2 -top-12 text-lg font-bold text-purple-400 bg-gray-900 px-3 py-2 rounded border border-purple-400/30 whitespace-nowrap">
                  Anode
                </span>
              </div>

              {/* Control Grid */}
              <div className="absolute right-48 top-12">
                <div className="w-16 h-8 bg-blue-600 rounded shadow-lg"></div>
                <div className="w-12 h-6 bg-blue-500 rounded shadow-lg mt-2 ml-2"></div>
                <span className="absolute -top-20 left-2/3 transform -translate-x-1/2 text-lg font-bold text-purple-400 bg-gray-900 px-3 py-2 rounded border border-purple-400/30 whitespace-nowrap">
                  Control grid
                </span>
              </div>

              {/* Deflecting Coils */}
              <div className="absolute right-64 top-8">
                <div className="w-20 h-12 bg-blue-600 rounded shadow-lg"></div>
                <span className="absolute -top-12 -left-1/3 transform -translate-x-1/2 text-lg font-bold text-purple-400 bg-gray-900 px-3 py-2 rounded border border-purple-400/30 whitespace-nowrap">
                  Deflecting coils
                </span>
              </div>

              <div className="absolute right-64 bottom-8">
                <div className="w-20 h-12 bg-blue-600 rounded shadow-lg"></div>
              </div>

              {/* Focusing Coil */}
              <div className="absolute right-80 top-16 bottom-16">
                <div className="w-12 h-full bg-blue-500 rounded shadow-lg"></div>
                <span className="absolute -left-20 top-1/2 transform -translate-y-1/2 text-lg font-bold text-purple-400 bg-gray-900 px-3 py-2 rounded border border-purple-400/30 whitespace-nowrap">
                  Focusing coil
                </span>
              </div>

              {/* Heater */}
              <div className="absolute right-16 top-1/2 transform -translate-y-1/2">
                <div className="w-6 h-16 bg-gradient-to-t from-orange-500 to-red-500 rounded shadow-lg"></div>
                <span className="absolute -right-24 top-1/2 transform -translate-y-1/2 text-lg font-bold text-purple-400 bg-gray-900 px-3 py-2 rounded border border-purple-400/30">
                  Heater
                </span>
              </div>

              {/* Impact point on screen */}
              <div
                className={`absolute left-12 w-6 h-6 bg-white rounded-full opacity-80 shadow-lg transition-all duration-2000 ease-in-out ${
                  beamPosition === "up"
                    ? "top-12"
                    : beamPosition === "down"
                    ? "bottom-12"
                    : "top-1/2 transform -translate-y-1/2"
                }`}
                style={{
                  boxShadow: "0 0 20px rgba(255, 255, 255, 0.8)",
                }}
              ></div>
            </div>
          </div>

          <div className="text-center mb-6">
            <p className="text-lg text-gray-300 max-w-4xl mx-auto">
              The electron beam deflects when electric field is applied between
              the deflecting coils, proving that cathode rays are negatively
              charged particles
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-[#111826] rounded-xl p-6">
            <h3 className="text-xl font-semibold text-green-400 mb-4">
              Key Observations
            </h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-cyan-400 rounded-full"></div>
                <span className="text-gray-300">
                  Cathode rays travel in straight lines
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                <span className="text-gray-300">
                  Rays deflect toward positive electrode
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                <span className="text-gray-300">
                  Rays produce fluorescent glow on screen
                </span>
              </div>
            </div>
          </div>

          <div className="bg-[#111826] rounded-xl p-6">
            <h3 className="text-xl font-semibold text-orange-400 mb-4">
              Thomson's Discovery
            </h3>
            <div className="space-y-3">
              <div className="bg-[#1e293b] rounded-lg p-3">
                <p className="text-sm text-gray-300">
                  <span className="text-blue-400 font-semibold">
                    Electrons:
                  </span>{" "}
                  Cathode rays are negatively charged particles
                </p>
              </div>
              <div className="bg-[#1e293b] rounded-lg p-3">
                <p className="text-sm text-gray-300">
                  <span className="text-green-400 font-semibold">Mass:</span>{" "}
                  Much lighter than hydrogen atoms
                </p>
              </div>
              <div className="bg-[#1e293b] rounded-lg p-3">
                <p className="text-sm text-gray-300">
                  <span className="text-purple-400 font-semibold">Impact:</span>{" "}
                  Atoms contain smaller subatomic particles
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#111826]  rounded-xl p-6">
          <h3 className="text-xl font-semibold text-blue-400 mb-4">
            Historical Significance
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="text-gray-300">
              <p className="mb-2">• First subatomic particle discovered</p>
              <p>• Proved atoms are not indivisible</p>
            </div>
            <div className="text-gray-300">
              <p className="mb-2">• Led to the plum pudding atomic model</p>
              <p>• Foundation for modern electronics</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThomsonTheory;
