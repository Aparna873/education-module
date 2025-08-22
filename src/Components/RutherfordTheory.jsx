import { useState, useEffect } from "react";

const RutherfordTheory = () => {
  const [activeTab, setActiveTab] = useState("experiment");
  const [particles, setParticles] = useState([]);
  const [isRunning, setIsRunning] = useState(false);

  // Generate alpha particles for the gold foil experiment
  useEffect(() => {
    if (isRunning && activeTab === "experiment") {
      const interval = setInterval(() => {
        const newParticle = {
          id: Math.random(),
          x: 0,
          y: Math.random() * 300 + 50,
          vx: 2,
          vy: 0,
          deflected: Math.random() < 0.1,
          strongDeflection: Math.random() < 0.001,
        };

        setParticles((prev) => [...prev.slice(-20), newParticle]);
      }, 200);

      return () => clearInterval(interval);
    }
  }, [isRunning, activeTab]);

  // Animate particles
  useEffect(() => {
    if (isRunning) {
      const animationInterval = setInterval(() => {
        setParticles((prev) =>
          prev
            .map((particle) => {
              const newX = particle.x + particle.vx;
              const newY = particle.y + particle.vy;

              if (newX >= 300 && newX <= 320) {
                if (particle.strongDeflection) {
                  particle.vx = -particle.vx;
                  particle.vy = (Math.random() - 0.5) * 2;
                } else if (particle.deflected) {
                  particle.vy += (Math.random() - 0.5) * 1;
                }
              }

              return {
                ...particle,
                x: newX,
                y: newY,
              };
            })
            .filter((particle) => particle.x < 600 && particle.x > -50)
        );
      }, 50);

      return () => clearInterval(animationInterval);
    }
  }, [isRunning]);

  const OrbitingElectrons = () => {
    const [rotation, setRotation] = useState(0);

    useEffect(() => {
      const interval = setInterval(() => {
        setRotation((prev) => (prev + 2) % 360);
      }, 50);
      return () => clearInterval(interval);
    }, []);

    return (
      <div className="relative w-80 h-80 mx-auto">
        {/* Nucleus */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-red-500 rounded-full flex items-center justify-center shadow-lg">
          <div className="text-white font-bold text-xs">
            <div>p⁺</div>
            <div>n⁰</div>
          </div>
        </div>

        {/* Electron orbits */}
        {[80, 120, 160].map((radius, index) => (
          <div
            key={index}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          >
            <div
              className="border-2 border-dashed border-gray-400 rounded-full"
              style={{
                width: `${radius * 2}px`,
                height: `${radius * 2}px`,
                transform: `rotate(${rotation + index * 120}deg)`,
              }}
            >
              <div
                className="absolute w-4 h-4 bg-green-500 rounded-full shadow-lg flex items-center justify-center text-white text-xs font-bold"
                style={{
                  top: "-8px",
                  left: "50%",
                  transform: "translateX(-50%)",
                }}
              >
                e⁻
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#111826] text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            Rutherford's Atomic Model (1911)
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Ernest Rutherford's gold foil experiment revolutionized our
            understanding of atomic structure by discovering the nucleus.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-gray-800 rounded-lg p-1 flex">
            <button
              onClick={() => setActiveTab("experiment")}
              className={`px-6 py-3 rounded-md font-medium transition-all ${
                activeTab === "experiment"
                  ? "bg-blue-600 text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Gold Foil Experiment
            </button>
            <button
              onClick={() => setActiveTab("model")}
              className={`px-6 py-3 rounded-md font-medium transition-all ${
                activeTab === "model"
                  ? "bg-blue-600 text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Nuclear Model
            </button>
          </div>
        </div>

        {/* Content */}
        {activeTab === "experiment" && (
          <div className="space-y-8">
            {/* Experiment Simulation */}
            <div className="bg-gray-800 rounded-xl p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-yellow-400">
                  Alpha Ray Scattering Experiment
                </h3>
                <button
                  onClick={() => setIsRunning(!isRunning)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    isRunning
                      ? "bg-red-600 hover:bg-red-700"
                      : "bg-green-600 hover:bg-green-700"
                  }`}
                >
                  {isRunning ? "Stop" : "Start"} Experiment
                </button>
              </div>

              <div className="relative w-full h-96 bg-gray-900 rounded-lg overflow-hidden border-2 border-gray-700">
                {/* Alpha source */}
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 w-8 h-16 bg-purple-600 rounded flex items-center justify-center">
                  <span className="text-xs font-bold">α</span>
                </div>

                {/* Gold foil */}
                <div className="absolute left-72 top-0 w-2 h-full bg-yellow-500 opacity-80">
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-yellow-400 font-bold text-sm">
                    Gold Foil
                  </div>
                </div>

                {/* ZnS Screen */}
                <div className="absolute right-4 top-0 w-4 h-full bg-green-400 opacity-60">
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-green-400 font-bold text-sm whitespace-nowrap">
                    ZnS Screen
                  </div>
                </div>

                {/* Alpha particles */}
                {particles.map((particle) => (
                  <div
                    key={particle.id}
                    className="absolute w-2 h-2 bg-red-500 rounded-full"
                    style={{
                      left: `${particle.x}px`,
                      top: `${particle.y}px`,
                      boxShadow: "0 0 4px rgba(239, 68, 68, 0.8)",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Observations */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-green-900/30 border border-green-500 rounded-xl p-6">
                <div className="text-green-400 text-xl font-bold mb-2">
                  Most Particles
                </div>
                <div className="text-green-300 mb-2">
                  Passed straight through
                </div>
                <div className="text-gray-300 text-sm">
                  Indicating that most of the atom is empty space
                </div>
              </div>

              <div className="bg-yellow-900/30 border border-yellow-500 rounded-xl p-6">
                <div className="text-yellow-400 text-xl font-bold mb-2">
                  Few Particles
                </div>
                <div className="text-yellow-300 mb-2">Were deflected</div>
                <div className="text-gray-300 text-sm">
                  Suggesting repulsion from positive charges
                </div>
              </div>

              <div className="bg-red-900/30 border border-red-500 rounded-xl p-6">
                <div className="text-red-400 text-xl font-bold mb-2">
                  1 in 1000
                </div>
                <div className="text-red-300 mb-2">Bounced back (180°)</div>
                <div className="text-gray-300 text-sm">
                  Revealing a dense, positive nucleus
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "model" && (
          <div className="space-y-8">
            {/* Nuclear Model Visualization */}
            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="text-2xl font-bold text-yellow-400 mb-6 text-center">
                Rutherford's Nuclear Model
              </h3>
              <OrbitingElectrons />

              <div className="mt-8 grid md:grid-cols-2 gap-6">
                <div className="bg-red-900/20 border border-red-500 rounded-lg p-4">
                  <h4 className="text-red-400 font-bold text-lg  mb-2">
                    Nucleus
                  </h4>
                  <ul className="text-gray-300 text-base space-y-1">
                    <li>• Contains most of the atom's mass</li>
                    <li>• Positively charged (protons)</li>
                    <li>• Very small compared to atom size</li>
                    <li>• Located at the center</li>
                  </ul>
                </div>

                <div className="bg-green-900/20 border border-green-500 rounded-lg p-4">
                  <h4 className="text-green-400 text-lg font-bold mb-2">
                    Electrons
                  </h4>
                  <ul className="text-gray-300 text-base space-y-1">
                    <li>• Orbit around the nucleus</li>
                    <li>• Negatively charged</li>
                    <li>• Much smaller mass than nucleus</li>
                    <li>• Move in circular paths</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Limitations */}
            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="text-2xl font-bold text-orange-400 mb-4">
                Limitations of Rutherford's Model
              </h3>
              <div className="space-y-4">
                <div className="bg-orange-900/20 border border-orange-500 rounded-lg p-4">
                  <h4 className="text-orange-400 font-bold mb-2 text-lg ">
                    Stability Problem
                  </h4>
                  <p className="text-gray-300 text-base">
                    According to classical physics, orbiting electrons should
                    lose energy and spiral into the nucleus, making atoms
                    unstable. But atoms are stable in reality.
                  </p>
                </div>

                <div className="bg-orange-900/20 border border-orange-500 rounded-lg p-4">
                  <h4 className="text-orange-400 font-bold mb-2 text-lg ">
                    Spectrum Problem
                  </h4>
                  <p className="text-gray-300 text-base">
                    The model predicted a continuous spectrum, but experiments
                    showed atoms emit line spectra, indicating specific energy
                    levels.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RutherfordTheory;
