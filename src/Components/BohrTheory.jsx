import { useState } from "react";

const BohrTheory = () => {
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [transitionAnimation, setTransitionAnimation] = useState(false);
  const [currentElectronLevel, setCurrentElectronLevel] = useState(1);

  // Energy levels with colors and quantum numbers
  const energyLevels = [
    { n: 1, radius: 60, color: "#ff6b6b", energy: -13.6, electrons: 2 },
    { n: 2, radius: 100, color: "#4ecdc4", energy: -3.4, electrons: 8 },
    { n: 3, radius: 140, color: "#45b7d1", energy: -1.5, electrons: 18 },
    { n: 4, radius: 180, color: "#96ceb4", energy: -0.85, electrons: 32 },
  ];

  const handleEnergyTransition = (fromLevel, toLevel) => {
    setTransitionAnimation(true);
    setCurrentElectronLevel(toLevel);

    setTimeout(() => {
      setTransitionAnimation(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#111826] text-white p-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Bohr's Atomic Model (1913)
          </h1>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Niels Bohr introduced the concept of quantized energy levels,
            explaining atomic stability and spectral lines
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-[#1e293b] rounded-xl p-6">
            <h2 className="text-2xl font-bold mb-4 text-center text-blue-400">
              Interactive Bohr Model
            </h2>

            <div className="relative w-full h-96 flex items-center justify-center">
              {/* Energy Level Orbits */}
              {energyLevels.map((level, index) => (
                <div
                  key={level.n}
                  className={`absolute border-2 border-dashed rounded-full cursor-pointer transition-all duration-300 ${
                    selectedLevel === level.n
                      ? "border-white"
                      : "border-gray-600"
                  }`}
                  style={{
                    width: level.radius * 2,
                    height: level.radius * 2,
                    borderColor:
                      selectedLevel === level.n
                        ? level.color
                        : "rgba(156, 163, 175, 0.5)",
                  }}
                  onClick={() => setSelectedLevel(level.n)}
                >
                  {/* Energy Level Label */}
                  <div
                    className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-sm font-bold px-2 py-1 rounded"
                    style={{ color: level.color }}
                  >
                    n={level.n}
                  </div>

                  {/* Orbiting Electrons */}
                  {Array.from({ length: Math.min(level.electrons, 4) }).map(
                    (_, electronIndex) => (
                      <div
                        key={electronIndex}
                        className={`absolute w-3 h-3 rounded-full transition-all duration-1000 ${
                          transitionAnimation &&
                          currentElectronLevel === level.n
                            ? "animate-pulse"
                            : ""
                        }`}
                        style={{
                          backgroundColor: level.color,
                          top: "50%",
                          left: "50%",
                          transform: `translate(-50%, -50%) rotate(${
                            electronIndex * (360 / Math.min(level.electrons, 4))
                          }deg) translateX(${level.radius}px)`,
                          animation: `orbit-${level.n} ${
                            2 + level.n * 0.5
                          }s linear infinite`,
                        }}
                      >
                        <div className="w-full h-full bg-yellow-400 rounded-full shadow-lg"></div>
                      </div>
                    )
                  )}
                </div>
              ))}

              {/* Central Nucleus */}
              <div className="absolute w-8 h-8 bg-red-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                <span className="text-white text-xs font-bold">+</span>
              </div>

              {/* Energy Transition Arrows */}
              {transitionAnimation && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-yellow-400 text-2xl animate-bounce">
                    ⚡
                  </div>
                </div>
              )}
            </div>

            {/* Energy Level Info */}
            {selectedLevel && (
              <div className="mt-4 p-4 bg-[#1e293b] rounded-lg">
                <h3
                  className="font-bold text-lg mb-2"
                  style={{ color: energyLevels[selectedLevel - 1].color }}
                >
                  Energy Level n = {selectedLevel}
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-400">Energy:</span>
                    <span className="ml-2 font-bold">
                      {energyLevels[selectedLevel - 1].energy} eV
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-400">Max Electrons:</span>
                    <span className="ml-2 font-bold">
                      {energyLevels[selectedLevel - 1].electrons}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Transition Controls */}
            <div className="mt-4 flex flex-wrap gap-2 justify-center">
              {energyLevels.map((level) => (
                <button
                  key={level.n}
                  onClick={() =>
                    handleEnergyTransition(currentElectronLevel, level.n)
                  }
                  className="px-3 py-1 rounded text-sm font-bold transition-all duration-200 hover:scale-105"
                  style={{
                    backgroundColor: level.color,
                    color: "white",
                  }}
                >
                  Jump to n={level.n}
                </button>
              ))}
            </div>
          </div>

          {/* Key Postulates */}
          <div className="bg-[#1e293b] rounded-xl p-6">
            <h2 className="text-2xl font-bold mb-4 text-green-400">
              Bohr's Postulates
            </h2>
            <div className="space-y-8">
              {[
                {
                  title: "Stationary Orbits",
                  description:
                    "Electrons orbit the nucleus in fixed orbits without radiating energy",
                  icon: "🔄",
                },
                {
                  title: "Quantized Energy",
                  description:
                    "Energy levels are quantized and represented by quantum numbers (n)",
                  icon: "⚡",
                },
                {
                  title: "Energy Transitions",
                  description:
                    "Electrons jump between orbits by absorbing or emitting specific energy quanta",
                  icon: "↕️",
                },
                {
                  title: "No Radiation in Orbits",
                  description:
                    "Electrons in stationary orbits do not absorb or emit energy",
                  icon: "🚫",
                },
              ].map((postulate, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-3 p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                >
                  <span className="text-2xl">{postulate.icon}</span>
                  <div>
                    <h3 className="font-bold text-lg text-blue-300">
                      {postulate.title}
                    </h3>
                    <p className="text-gray-300 text-sm">
                      {postulate.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Achievements and Limitations */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Achievements */}
          <div className="bg-[#1e293b] rounded-xl p-6">
            <h2 className="text-2xl font-bold mb-4 text-green-400">
              Key Achievements
            </h2>
            <div className="space-y-3">
              {[
                "Explained atomic stability",
                "Predicted hydrogen spectrum accurately",
                "Introduced concept of quantized energy",
                "Explained line spectra of elements",
              ].map((achievement, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-gray-300">{achievement}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Limitations */}
          <div className="bg-[#1e293b] rounded-xl p-6">
            <h2 className="text-2xl font-bold mb-4 text-red-400">
              Limitations
            </h2>
            <div className="space-y-3">
              {[
                "Only works for single-electron species (H, He+, Li2+)",
                "Cannot explain fine structure of spectral lines",
                "Fails to explain Stark and Zeeman effects",
                "Violates Heisenberg's uncertainty principle",
              ].map((limitation, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                  <span className="text-gray-300">{limitation}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes orbit-1 {
          from {
            transform: translate(-50%, -50%) rotate(0deg) translateX(60px);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg) translateX(60px);
          }
        }
        @keyframes orbit-2 {
          from {
            transform: translate(-50%, -50%) rotate(0deg) translateX(100px);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg) translateX(100px);
          }
        }
        @keyframes orbit-3 {
          from {
            transform: translate(-50%, -50%) rotate(0deg) translateX(140px);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg) translateX(140px);
          }
        }
        @keyframes orbit-4 {
          from {
            transform: translate(-50%, -50%) rotate(0deg) translateX(180px);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg) translateX(180px);
          }
        }
      `}</style>
    </div>
  );
};

export default BohrTheory;
