import { useState, useEffect } from "react";

const AtomNature = () => {
  const [activeTab, setActiveTab] = useState("duality");
  const [selectedQuantumNumber, setSelectedQuantumNumber] = useState(null);
  const [waveAnimation, setWaveAnimation] = useState(true);

  // Animation for wave-particle duality
  useEffect(() => {
    const interval = setInterval(() => {
      setWaveAnimation((prev) => !prev);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const quantumNumbers = [
    {
      symbol: "n",
      name: "Principal Quantum Number",
      description: "Describes the energy level or shell (1, 2, 3, 4...)",
      color: "bg-blue-500",
      example: "n = 1 (K shell), n = 2 (L shell)",
    },
    {
      symbol: "l",
      name: "Azimuthal Quantum Number",
      description: "Indicates orbital shape (s, p, d, f)",
      color: "bg-green-500",
      example: "l = 0 (s), l = 1 (p), l = 2 (d), l = 3 (f)",
    },
    {
      symbol: "m",
      name: "Magnetic Quantum Number",
      description: "Describes orbital orientation in space",
      color: "bg-purple-500",
      example: "For p orbital: m = -1, 0, +1",
    },
    {
      symbol: "s",
      name: "Spin Quantum Number",
      description: "Specifies electron spin direction",
      color: "bg-red-500",
      example: "s = +½ (↑) or s = -½ (↓)",
    },
  ];

  const subatomicParticles = [
    {
      name: "Proton",
      charge: "+1",
      mass: "1.673 × 10⁻²⁷ kg",
      location: "Nucleus",
      color: "bg-red-500",
      role: "Determines atomic number and element identity",
    },
    {
      name: "Neutron",
      charge: "0",
      mass: "1.675 × 10⁻²⁷ kg",
      location: "Nucleus",
      color: "bg-gray-500",
      role: "Stabilizes nucleus, varies in isotopes",
    },
    {
      name: "Electron",
      charge: "-1",
      mass: "9.109 × 10⁻³¹ kg",
      location: "Electron shells",
      color: "bg-blue-500",
      role: "Responsible for chemical bonding and properties",
    },
  ];

  const DoubleSlitExperiment = () => (
    <div className="relative w-full h-64 bg-gray-900 rounded-lg overflow-hidden">
      {/* Electron source */}
      <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
        <div className="w-4 h-4 bg-yellow-400 rounded-full animate-pulse"></div>
        <span className="text-xs text-white mt-1 block">Electron Source</span>
      </div>

      {/* Double slit */}
      <div className="absolute left-1/3 top-0 w-2 h-full bg-white">
        <div className="absolute top-1/3 w-full h-8 bg-gray-900"></div>
        <div className="absolute bottom-1/3 w-full h-8 bg-gray-900"></div>
      </div>

      {/* Wave pattern */}
      {waveAnimation && (
        <div className="absolute left-8 top-1/2 transform -translate-y-1/2">
          <svg width="200" height="100" className="animate-pulse">
            <path
              d="M0,50 Q25,30 50,50 T100,50 T150,50 T200,50"
              stroke="#60a5fa"
              strokeWidth="2"
              fill="none"
              className="animate-pulse"
            />
            <path
              d="M0,50 Q25,70 50,50 T100,50 T150,50 T200,50"
              stroke="#60a5fa"
              strokeWidth="2"
              fill="none"
              className="animate-pulse"
            />
          </svg>
        </div>
      )}

      <div className="absolute right-4 top-0 w-8 h-full bg-green-400 rounded">
        <div className="absolute inset-0 bg-gradient-to-b from-green-300 via-green-500 to-green-300 opacity-70"></div>
        <span className="text-xs text-white absolute -right-16 top-1/2 transform -translate-y-1/2">
          Interference Pattern
        </span>
      </div>
    </div>
  );

  const WaveParticleDuality = () => (
    <div className="flex justify-center items-center space-x-8">
      <div className="text-center">
        <div
          className={`w-16 h-16 rounded-full ${
            waveAnimation
              ? "bg-blue-500"
              : "bg-transparent border-2 border-blue-500"
          } 
                       transition-all duration-1000 flex items-center justify-center`}
        >
          {!waveAnimation && (
            <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
          )}
        </div>
        <p className="text-sm mt-2 font-medium">
          {waveAnimation ? "Wave Nature" : "Particle Nature"}
        </p>
      </div>

      <div className="text-4xl text-gray-400">⇄</div>

      <div className="text-center">
        <div className="w-16 h-16 flex items-center justify-center">
          {waveAnimation ? (
            <svg width="60" height="40">
              <path
                d="M0,20 Q15,5 30,20 T60,20"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                className="text-blue-500"
              />
            </svg>
          ) : (
            <div className="w-4 h-4 bg-blue-500 rounded-full animate-bounce"></div>
          )}
        </div>
        <p className="text-sm mt-2 font-medium">Electron</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Atomic Nature & Quantum Numbers
        </h1>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-gray-800 rounded-lg p-1 flex space-x-1">
            {[
              { id: "duality", label: "Wave-Particle Duality" },
              { id: "quantum", label: "Quantum Numbers" },
              { id: "particles", label: "Subatomic Particles" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-md transition-all duration-300 ${
                  activeTab === tab.id
                    ? "bg-blue-600 text-white"
                    : "text-gray-300 hover:text-white hover:bg-gray-700"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {activeTab === "duality" && (
          <div className="space-y-8">
            <div className="bg-gray-800 rounded-xl p-6">
              <h2 className="text-2xl font-bold mb-4 text-blue-400">
                Dual Nature of Matter
              </h2>
              <p className="text-gray-300 mb-6">
                Electrons exhibit both wave and particle properties. This
                duality was demonstrated through the photoelectric effect and
                Thomas Young's double-slit experiment.
              </p>
              <WaveParticleDuality />
            </div>

            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4 text-green-400">
                Double-Slit Experiment
              </h3>
              <p className="text-gray-300 mb-4">
                When electrons pass through two slits, they create an
                interference pattern, proving their wave nature.
              </p>
              <DoubleSlitExperiment />
            </div>

            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4 text-purple-400">
                De Broglie's Conclusion
              </h3>
              <p className="text-gray-300">
                Since nature is symmetrical, if light can behave as both wave
                and particle, then matter should also exhibit wave-particle
                duality. This led to the concept of matter waves with wavelength
                λ = h/p.
              </p>
            </div>
          </div>
        )}

        {activeTab === "quantum" && (
          <div className="space-y-6">
            <div className="bg-gray-800 rounded-xl p-6">
              <h2 className="text-2xl font-bold mb-4 text-blue-400">
                Quantum Numbers
              </h2>
              <p className="text-gray-300 mb-6 text-base">
                Quantum numbers are a set of four numbers that describe the
                unique state of an electron in an atom, including its energy,
                shape, orientation, and spin.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {quantumNumbers.map((qn, index) => (
                <div
                  key={index}
                  className={`bg-gray-800 rounded-xl p-6 cursor-pointer transition-all duration-300 hover:scale-105 ${
                    selectedQuantumNumber === index
                      ? "ring-2 ring-blue-500"
                      : ""
                  }`}
                  onClick={() =>
                    setSelectedQuantumNumber(
                      selectedQuantumNumber === index ? null : index
                    )
                  }
                >
                  <div className="flex items-center mb-3">
                    <div
                      className={`w-12 h-12 ${qn.color} rounded-full flex items-center justify-center text-white font-bold text-xl mr-4`}
                    >
                      {qn.symbol}
                    </div>
                    <h3 className="text-lg font-bold text-white">{qn.name}</h3>
                  </div>
                  <p className="text-gray-300 mb-2">{qn.description}</p>
                  {selectedQuantumNumber === index && (
                    <div className="mt-4 p-3 bg-gray-700 rounded-lg">
                      <p className="text-sm text-blue-300">
                        Example: {qn.example}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "particles" && (
          <div className="space-y-6">
            <div className="bg-gray-800 rounded-xl p-6">
              <h2 className="text-2xl font-bold mb-4 text-blue-400">
                Subatomic Particles
              </h2>
              <p className="text-gray-300 mb-6">
                Atoms are composed of three fundamental particles with distinct
                properties.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {subatomicParticles.map((particle, index) => (
                <div
                  key={index}
                  className="bg-gray-800 rounded-xl p-6 hover:bg-gray-750 transition-colors"
                >
                  <div className="flex items-center mb-4">
                    <div
                      className={`w-16 h-16 ${particle.color} rounded-full flex items-center justify-center text-white font-bold mr-4`}
                    >
                      {particle.name[0]}
                    </div>
                    <h3 className="text-xl font-bold text-white">
                      {particle.name}
                    </h3>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Charge:</span>
                      <span className="text-white font-medium">
                        {particle.charge}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Mass:</span>
                      <span className="text-white font-medium text-xs">
                        {particle.mass}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Location:</span>
                      <span className="text-white font-medium">
                        {particle.location}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 p-3 bg-gray-700 rounded-lg">
                    <p className="text-xs text-gray-300">{particle.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AtomNature;
