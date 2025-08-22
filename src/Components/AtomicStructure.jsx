import { useState, useEffect } from "react";

// Atom Simulation Component
const AtomSimulation = ({ highlightedParticle }) => {
  const [electrons, setElectrons] = useState([
    { id: 1, angle: 0, orbit: 1 },
    { id: 2, angle: 120, orbit: 1 },
    { id: 3, angle: 240, orbit: 1 },
    { id: 4, angle: 60, orbit: 2 },
    { id: 5, angle: 180, orbit: 2 },
    { id: 6, angle: 300, orbit: 2 },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setElectrons((prev) =>
        prev.map((electron) => ({
          ...electron,
          angle: (electron.angle + (electron.orbit === 1 ? 2 : 1.5)) % 360,
        }))
      );
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const getElectronPosition = (angle, orbit) => {
    const radius = orbit === 1 ? 80 : 120;
    const x = Math.cos((angle * Math.PI) / 180) * radius;
    const y = Math.sin((angle * Math.PI) / 180) * radius;
    return { x, y };
  };

  return (
    <div className="relative w-80 h-80 mx-auto">
      {/* Orbital paths */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-40 h-40 border border-gray-600 rounded-full opacity-30"></div>
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-60 h-60 border border-gray-600 rounded-full opacity-30"></div>
      </div>

      {/* Nucleus */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className={`relative w-12 h-12 rounded-full transition-all duration-300 ${
            highlightedParticle === "nucleus" ? "ring-4 ring-blue-500" : ""
          }`}
          style={{
            background: "radial-gradient(circle, #ef4444 40%, #3b82f6 60%)",
          }}
        >
          {/* Protons and Neutrons visualization */}
          <div className="absolute inset-1 flex flex-wrap items-center justify-center gap-0.5">
            <div
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                highlightedParticle === "protons"
                  ? "ring-2 ring-white scale-125"
                  : ""
              }`}
              style={{ backgroundColor: "#ef4444" }}
            ></div>
            <div
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                highlightedParticle === "neutrons"
                  ? "ring-2 ring-white scale-125"
                  : ""
              }`}
              style={{ backgroundColor: "#3b82f6" }}
            ></div>
            <div
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                highlightedParticle === "protons"
                  ? "ring-2 ring-white scale-125"
                  : ""
              }`}
              style={{ backgroundColor: "#ef4444" }}
            ></div>
            <div
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                highlightedParticle === "neutrons"
                  ? "ring-2 ring-white scale-125"
                  : ""
              }`}
              style={{ backgroundColor: "#3b82f6" }}
            ></div>
          </div>
        </div>
      </div>

      {/* Electrons */}
      {electrons.map((electron) => {
        const { x, y } = getElectronPosition(electron.angle, electron.orbit);
        return (
          <div
            key={electron.id}
            className={`absolute w-3 h-3 rounded-full transition-all duration-300 ${
              highlightedParticle === "electrons"
                ? "ring-2 ring-white scale-125"
                : ""
            }`}
            style={{
              backgroundColor: "#eab308",
              left: `calc(50% + ${x}px - 6px)`,
              top: `calc(50% + ${y}px - 6px)`,
              boxShadow: "0 0 8px rgba(234, 179, 8, 0.6)",
            }}
          ></div>
        );
      })}
    </div>
  );
};

// Particle Info Card Component
const ParticleInfoCard = ({
  title,
  description,
  charge,
  location,
  color,
  isHighlighted,
  onClick,
}) => {
  return (
    <div
      className={`bg-slate-800 rounded-lg p-4 cursor-pointer transition-all duration-300 hover:scale-105 ${
        isHighlighted ? "ring-2 ring-blue-500 shadow-lg shadow-blue-500/20" : ""
      }`}
      onClick={onClick}
    >
      <div className="flex items-center gap-3 mb-2">
        <div
          className="w-4 h-4 rounded-full"
          style={{ backgroundColor: color }}
        ></div>
        <h3 className="text-lg font-semibold text-white">{title}</h3>
      </div>
      <p className="text-gray-300 text-base mb-2">{description}</p>
      <div className="text-sm text-gray-400">
        <p>
          <span className="font-medium ">Charge:</span> {charge}
        </p>
        <p>
          <span className="font-medium ">Location:</span> {location}
        </p>
      </div>
    </div>
  );
};

// Main App Component
export default function AtomicStructure() {
  const [highlightedParticle, setHighlightedParticle] = useState(null);

  const particleData = [
    {
      id: "protons",
      title: "Protons",
      description:
        "Positively charged particles that determine the atomic number of an element.",
      charge: "Positive (+1)",
      location: "Nucleus",
      color: "#ef4444",
    },
    {
      id: "neutrons",
      title: "Neutrons",
      description:
        "Neutral particles that contribute to the atomic mass but not the charge.",
      charge: "Neutral (0)",
      location: "Nucleus",
      color: "#3b82f6",
    },
    {
      id: "electrons",
      title: "Electrons",
      description:
        "Negatively charged particles that orbit around the nucleus in electron shells.",
      charge: "Negative (-1)",
      location: "Electron shells",
      color: "#eab308",
    },
  ];

  return (
    <div className="min-h-screen bg-[#111826] text-white p-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 ">
          {/* Left Column - Introduction and Simulation */}
          <div className="space-y-6">
            {/* Introduction Card */}
            <div className="bg-[#1e293b] rounded-lg p-6">
              <h2 className="text-2xl font-semibold mb-4 text-blue-400">
                What is Atomic Structure?
              </h2>
              <p className="text-gray-300 leading-relaxed mb-4 text-lg">
                The <span className="text-yellow-400">Atomic Structure</span> of
                an element refers to the constitution of its nucleus and the
                arrangement of electrons around it. Primarily, the atomic
                structure of matter is made up of protons, electrons and
                neutrons.
              </p>
              <p className="text-gray-300 leading-relaxed text-lg">
                The <span className="text-red-600">Protons</span> and{" "}
                <span className="text-blue-600">Neutrons</span> make up the
                nucleus of the atom, which is surrounded by the electrons
                belonging to the atom. The atomic number of an element describes
                the total number of protons in its nucleus.
              </p>
            </div>

            {/* Interactive Atom Simulation */}
            <div className="bg-[#1e293b] rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-4 text-center">
                Interactive Atom Model
              </h3>
              <AtomSimulation highlightedParticle={highlightedParticle} />
              <p className="text-center text-gray-400 text-sm mt-4">
                Click on the particle cards to highlight different components
              </p>
            </div>
          </div>

          {/* Right Column - Particle Info and Quiz */}
          <div className="space-y-6">
            {/* Particle Information Cards */}
            <div>
              <h3 className="text-2xl font-semibold mb-4 text-blue-400">
                Atomic Particles
              </h3>
              <div className="space-y-4">
                {particleData.map((particle) => (
                  <ParticleInfoCard
                    key={particle.id}
                    title={particle.title}
                    description={particle.description}
                    charge={particle.charge}
                    location={particle.location}
                    color={particle.color}
                    isHighlighted={highlightedParticle === particle.id}
                    onClick={() =>
                      setHighlightedParticle(
                        highlightedParticle === particle.id ? null : particle.id
                      )
                    }
                  />
                ))}
              </div>
            </div>

            {/* Key Facts */}
            <div className="bg-[#1e293b] rounded-lg p-6">
              <h3 className="text-2xl font-semibold mb-4 text-blue-400">
                Key Facts
              </h3>
              <div className="text-lg space-y-2">
                {/* First Fact */}
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                  <p>Atoms are mostly empty space</p>
                </div>

                {/* Second Fact */}
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                  <p>The nucleus contains 99.9% of the atom's mass</p>
                </div>

                {/* Third Fact */}
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                  <p>Electrons determine chemical properties</p>
                </div>

                {/* Fourth Fact */}
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                  <p>Atomic number = Number of protons</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
