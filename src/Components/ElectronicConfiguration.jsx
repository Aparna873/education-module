import { useState } from "react";

// Orbital Filling Animation Component
const OrbitalFillingAnimation = ({ selectedPrinciple }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [selectedAtom, setSelectedAtom] = useState("Argon");

  const atoms = {
    Hydrogen: { symbol: "H", atomicNumber: 1, electrons: 1 },
    Helium: { symbol: "He", atomicNumber: 2, electrons: 2 },
    Lithium: { symbol: "Li", atomicNumber: 3, electrons: 3 },
    Carbon: { symbol: "C", atomicNumber: 6, electrons: 6 },
    Nitrogen: { symbol: "N", atomicNumber: 7, electrons: 7 },
    Oxygen: { symbol: "O", atomicNumber: 8, electrons: 8 },
    Fluorine: { symbol: "F", atomicNumber: 9, electrons: 9 },
    Neon: { symbol: "Ne", atomicNumber: 10, electrons: 10 },
    Sodium: { symbol: "Na", atomicNumber: 11, electrons: 11 },
    Magnesium: { symbol: "Mg", atomicNumber: 12, electrons: 12 },
    Aluminum: { symbol: "Al", atomicNumber: 13, electrons: 13 },
    Silicon: { symbol: "Si", atomicNumber: 14, electrons: 14 },
    Phosphorus: { symbol: "P", atomicNumber: 15, electrons: 15 },
    Sulfur: { symbol: "S", atomicNumber: 16, electrons: 16 },
    Chlorine: { symbol: "Cl", atomicNumber: 17, electrons: 17 },
    Argon: { symbol: "Ar", atomicNumber: 18, electrons: 18 },
    Potassium: { symbol: "K", atomicNumber: 19, electrons: 19 },
    Calcium: { symbol: "Ca", atomicNumber: 20, electrons: 20 },
  };

  const orbitals = [
    { name: "1s", energy: 1, maxElectrons: 2, electrons: [] },
    { name: "2s", energy: 2, maxElectrons: 2, electrons: [] },
    { name: "2p", energy: 3, maxElectrons: 6, electrons: [] },
    { name: "3s", energy: 4, maxElectrons: 2, electrons: [] },
    { name: "3p", energy: 5, maxElectrons: 6, electrons: [] },
    { name: "4s", energy: 6, maxElectrons: 2, electrons: [] },
    { name: "3d", energy: 7, maxElectrons: 10, electrons: [] },
  ];

  const [orbitalStates, setOrbitalStates] = useState(orbitals);

  const fillOrbitals = () => {
    setIsAnimating(true);
    setCurrentStep(0);

    // Reset orbitals
    const resetOrbitals = orbitals.map((orbital) => ({
      ...orbital,
      electrons: [],
    }));
    setOrbitalStates(resetOrbitals);

    const totalElectrons = atoms[selectedAtom].electrons;
    let electronCount = 0;

    const fillInterval = setInterval(() => {
      if (electronCount >= totalElectrons) {
        clearInterval(fillInterval);
        setIsAnimating(false);
        return;
      }

      setOrbitalStates((prevStates) => {
        const newStates = [...prevStates];

        // Find the lowest energy orbital that can accept an electron
        for (let i = 0; i < newStates.length; i++) {
          if (newStates[i].electrons.length < newStates[i].maxElectrons) {
            // For Hund's rule demonstration in p and d orbitals
            if (
              newStates[i].name.includes("p") ||
              newStates[i].name.includes("d")
            ) {
              const halfFilled = Math.ceil(newStates[i].maxElectrons / 2);
              if (newStates[i].electrons.length < halfFilled) {
                // Fill singly first
                newStates[i].electrons.push({ spin: "up", paired: false });
              } else {
                // Then pair up
                const unpairedIndex = newStates[i].electrons.findIndex(
                  (e) => !e.paired
                );
                if (unpairedIndex !== -1) {
                  newStates[i].electrons[unpairedIndex].paired = true;
                  newStates[i].electrons.push({ spin: "down", paired: true });
                }
              }
            } else {
              // s orbitals fill normally
              if (newStates[i].electrons.length === 0) {
                newStates[i].electrons.push({ spin: "up", paired: false });
              } else {
                newStates[i].electrons[0].paired = true;
                newStates[i].electrons.push({ spin: "down", paired: true });
              }
            }
            break;
          }
        }

        return newStates;
      });

      electronCount++;
      setCurrentStep(electronCount);
    }, 500);
  };

  return (
    <div className="bg-slate-800 rounded-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-white">
          Orbital Filling Demonstration
        </h3>
        <div className="flex gap-4 items-center">
          <div className="flex items-center gap-2">
            <label className="text-white text-sm">Select Atom:</label>
            <select
              value={selectedAtom}
              onChange={(e) => setSelectedAtom(e.target.value)}
              className="bg-slate-700 text-white px-3 py-1 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
              disabled={isAnimating}
            >
              {Object.keys(atoms).map((atomName) => (
                <option key={atomName} value={atomName}>
                  {atomName} ({atoms[atomName].symbol}) - Z=
                  {atoms[atomName].atomicNumber}
                </option>
              ))}
            </select>
          </div>
          <button
            onClick={fillOrbitals}
            disabled={isAnimating}
            className={`px-4 py-2 rounded-lg transition-all duration-300 ${
              isAnimating
                ? "bg-gray-600 text-gray-400 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            {isAnimating ? "Filling..." : "Start Animation"}
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {orbitalStates.map((orbital, index) => (
          <div key={orbital.name} className="flex items-center gap-4">
            <div className="w-12 text-center">
              <span className="text-white font-medium">{orbital.name}</span>
            </div>

            <div className="flex gap-1">
              {Array.from({ length: orbital.maxElectrons }).map(
                (_, electronIndex) => {
                  const electron = orbital.electrons[electronIndex];
                  return (
                    <div
                      key={electronIndex}
                      className="w-8 h-8 border-2 border-gray-600 rounded flex items-center justify-center relative"
                      style={{
                        backgroundColor: electron
                          ? electron.spin === "up"
                            ? "#006400"
                            : "#ef4444"
                          : "transparent",
                      }}
                    >
                      {electron && (
                        <span className="text-white text-xs font-bold">
                          {electron.spin === "up" ? "↑" : "↓"}
                        </span>
                      )}
                    </div>
                  );
                }
              )}
            </div>

            <div className="text-gray-400 text-sm">
              Energy Level: {orbital.energy}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 text-center">
        <p className="text-gray-300 text-sm">
          Electrons filled: {currentStep} / {atoms[selectedAtom].electrons} (
          {selectedAtom} - {atoms[selectedAtom].symbol})
        </p>
        <p className="text-gray-400 text-xs mt-1">
          Atomic Number: {atoms[selectedAtom].atomicNumber}
        </p>
      </div>
    </div>
  );
};

const UncertaintyPrincipleDemo = () => {
  const [measurementType, setMeasurementType] = useState("position");
  const [uncertainty, setUncertainty] = useState(0.5);
  const [isAnimating, setIsAnimating] = useState(true);

  return (
    <div className="bg-slate-800 rounded-lg p-6">
      <h3 className="text-xl font-semibold text-white mb-4">
        Heisenberg's Uncertainty Principle
      </h3>

      <div className="mb-6">
        <p className="text-gray-300 mb-4 text-center">
          <strong>ΔxΔp ≥ ℏ/2</strong> - The more precisely we know one property,
          the less precisely we can know the other.
        </p>

        <div className="flex gap-4 mb-6 justify-center">
          <button
            onClick={() => setMeasurementType("position")}
            className={`px-6 py-3 rounded-lg transition-all duration-300 font-semibold ${
              measurementType === "position"
                ? "bg-blue-600 text-white shadow-lg"
                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
            }`}
          >
            Precise Position
          </button>
          <button
            onClick={() => setMeasurementType("momentum")}
            className={`px-6 py-3 rounded-lg transition-all duration-300 font-semibold ${
              measurementType === "momentum"
                ? "bg-red-600 text-white shadow-lg"
                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
            }`}
          >
            Precise Momentum
          </button>
        </div>

        {/* Main Visualization Area */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Position Measurement */}
          <div className="bg-gray-900 rounded-lg p-4">
            <h4 className="text-center text-blue-400 font-semibold mb-3">
              Position Measurement
            </h4>
            <div className="relative h-32 bg-black rounded overflow-hidden">
              {measurementType === "position" ? (
                // Precise position - narrow wave packet
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div
                      className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"
                      style={{
                        boxShadow: "0 0 15px rgba(59, 130, 246, 0.8)",
                      }}
                    />
                    <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-blue-400 whitespace-nowrap">
                      Well-defined position
                    </div>
                  </div>
                </div>
              ) : (
                // Imprecise position - spread out wave
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex space-x-2">
                    {Array.from({ length: 7 }).map((_, i) => (
                      <div
                        key={i}
                        className="w-2 h-2 bg-blue-400 rounded-full opacity-60 animate-pulse"
                        style={{
                          animationDelay: `${i * 0.2}s`,
                          opacity:
                            0.3 + 0.4 * Math.exp(-Math.pow(i - 3, 2) / 4),
                        }}
                      />
                    ))}
                  </div>
                  <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-blue-400 whitespace-nowrap">
                    Uncertain position
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Momentum Measurement */}
          <div className="bg-gray-900 rounded-lg p-4">
            <h4 className="text-center text-red-400 font-semibold mb-3">
              Momentum Measurement
            </h4>
            <div className="relative h-32 bg-black rounded overflow-hidden">
              {measurementType === "momentum" ? (
                // Precise momentum - regular wave pattern
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex space-x-1">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <div
                        key={i}
                        className="w-1 bg-red-500 animate-bounce"
                        style={{
                          height: `${20 + 10 * Math.sin(i * 0.8)}px`,
                          animationDelay: `${i * 0.1}s`,
                          animationDuration: "0.8s",
                        }}
                      />
                    ))}
                  </div>
                  <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-red-400 whitespace-nowrap">
                    Well-defined momentum
                  </div>
                </div>
              ) : (
                // Imprecise momentum - irregular pattern
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex space-x-1">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <div
                        key={i}
                        className="w-1 bg-red-400 animate-pulse"
                        style={{
                          height: `${15 + 20 * Math.random()}px`,
                          animationDelay: `${Math.random() * 0.5}s`,
                          opacity: 0.4 + Math.random() * 0.4,
                        }}
                      />
                    ))}
                  </div>
                  <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-red-400 whitespace-nowrap">
                    Uncertain momentum
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Explanation */}
        <div className="mt-6 bg-slate-700 rounded-lg p-4">
          <div className="text-center">
            {measurementType === "position" ? (
              <div>
                <p className="text-blue-400 font-semibold mb-2">
                  Measuring Position Precisely
                </p>
                <p className="text-gray-300 text-sm">
                  When we pinpoint an electron's exact location, we disturb its
                  momentum. The more precisely we know where it is, the less we
                  can know about how fast it's moving or in which direction.
                </p>
              </div>
            ) : (
              <div>
                <p className="text-red-400 font-semibold mb-2">
                  Measuring Momentum Precisely
                </p>
                <p className="text-gray-300 text-sm">
                  When we measure an electron's momentum accurately, its
                  position becomes uncertain. We know its speed and direction
                  well, but we lose information about exactly where it is
                  located.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Mathematical Relationship */}
        <div className="mt-4 text-center bg-gray-900 rounded-lg p-4">
          <p className="text-yellow-400 font-mono text-lg mb-2">
            Δx × Δp ≥ ℏ/2
          </p>
          <div className="text-gray-400 text-sm space-y-1">
            <p>Δx = uncertainty in position</p>
            <p>Δp = uncertainty in momentum</p>
            <p>ℏ = reduced Planck constant</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Stark and Zeeman Effects Visualization
const FieldEffectsDemo = () => {
  const [fieldType, setFieldType] = useState("none");
  const [fieldStrength, setFieldStrength] = useState(0.5);

  return (
    <div className="bg-slate-800 rounded-lg p-6">
      <h3 className="text-xl font-semibold text-white mb-4">
        Stark & Zeeman Effects
      </h3>

      <div className="mb-6">
        <div className="flex gap-4 mb-4">
          <button
            onClick={() => setFieldType("none")}
            className={`px-4 py-2 rounded-lg transition-all duration-300 ${
              fieldType === "none"
                ? "bg-gray-600 text-white"
                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
            }`}
          >
            No Field
          </button>
          <button
            onClick={() => setFieldType("electric")}
            className={`px-4 py-2 rounded-lg transition-all duration-300 ${
              fieldType === "electric"
                ? "bg-yellow-600 text-white"
                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
            }`}
          >
            Electric Field (Stark)
          </button>
          <button
            onClick={() => setFieldType("magnetic")}
            className={`px-4 py-2 rounded-lg transition-all duration-300 ${
              fieldType === "magnetic"
                ? "bg-purple-600 text-white"
                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
            }`}
          >
            Magnetic Field (Zeeman)
          </button>
        </div>

        {fieldType !== "none" && (
          <div className="mb-4">
            <label className="block text-gray-300 text-sm mb-2">
              Field Strength
            </label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={fieldStrength}
              onChange={(e) =>
                setFieldStrength(Number.parseFloat(e.target.value))
              }
              className="w-full"
            />
          </div>
        )}

        <div className="relative h-40 bg-gray-900 rounded-lg overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            {fieldType === "none" && (
              <div className="text-center">
                <div className="w-16 h-16 border-4 border-blue-500 rounded-full flex items-center justify-center mb-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
                </div>
                <p className="text-gray-400 text-xs">Normal electron orbit</p>
              </div>
            )}

            {fieldType === "electric" && (
              <div className="text-center">
                <div className="relative">
                  <div
                    className="w-16 h-12 border-4 border-yellow-500 rounded-full flex items-center justify-center mb-2"
                    style={{
                      transform: `scaleY(${1 - fieldStrength * 0.3})`,
                      borderColor: `rgba(234, 179, 8, ${
                        0.5 + fieldStrength * 0.5
                      })`,
                    }}
                  >
                    <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
                  </div>
                  <div className="absolute -left-8 top-1/2 transform -translate-y-1/2 text-yellow-400 text-xs">
                    E+
                  </div>
                  <div className="absolute -right-8 top-1/2 transform -translate-y-1/2 text-yellow-400 text-xs">
                    E-
                  </div>
                </div>
                <p className="text-gray-400 text-xs">
                  Stark Effect: Electric field distorts orbit
                </p>
              </div>
            )}

            {fieldType === "magnetic" && (
              <div className="text-center">
                <div className="relative">
                  <div
                    className="w-16 h-16 border-4 border-purple-500 rounded-full flex items-center justify-center mb-2"
                    style={{
                      borderColor: `rgba(147, 51, 234, ${
                        0.5 + fieldStrength * 0.5
                      })`,
                      transform: `rotate(${fieldStrength * 45}deg)`,
                    }}
                  >
                    <div className="w-2 h-2 bg-purple-500 rounded-full animate-spin" />
                  </div>
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-purple-400 text-xs">
                    B↑
                  </div>
                </div>
                <p className="text-gray-400 text-xs">
                  Zeeman Effect: Magnetic field affects electron spin
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function ElectronicConfiguration() {
  const [activeTab, setActiveTab] = useState("filling");

  const principles = [
    {
      id: "aufbau",
      title: "Aufbau Principle",
      description: "Electrons fill the lowest energy orbitals first",
      details:
        'The word "Aufbau" means "building up" in German. This principle states that electrons occupy orbitals in order of increasing energy.',
      color: "bg-blue-600",
    },
    {
      id: "pauli",
      title: "Pauli's Exclusion Principle",
      description: "No two electrons can have the same set of quantum numbers",
      details:
        "This means that each orbital can hold a maximum of two electrons, and they must have opposite spins.",
      color: "bg-green-600",
    },
    {
      id: "hund",
      title: "Hund's Rule",
      description:
        "Electrons fill degenerate orbitals singly before pairing up",
      details:
        "This minimizes electron-electron repulsion and results in the most stable electron configuration.",
      color: "bg-purple-600",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Introduction Card */}
      <div className="bg-slate-800 rounded-lg p-6">
        <h2 className="text-2xl font-semibold mb-4 text-blue-400">
          Electronic Configuration
        </h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Electronic configuration describes how electrons are distributed among
          the various atomic orbitals in an atom. This arrangement follows
          specific principles that govern electron behavior and determine
          chemical properties.
        </p>
        <p className="text-gray-300 leading-relaxed">
          Understanding electronic configuration is crucial for predicting
          chemical bonding, reactivity, and the periodic properties of elements.
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 bg-slate-800 rounded-lg p-2">
        <button
          onClick={() => setActiveTab("filling")}
          className={`flex-1 py-2 px-4 rounded-lg transition-all duration-300 ${
            activeTab === "filling"
              ? "bg-blue-600 text-white"
              : "text-gray-300 hover:bg-gray-700"
          }`}
        >
          Orbital Filling
        </button>
        <button
          onClick={() => setActiveTab("principles")}
          className={`flex-1 py-2 px-4 rounded-lg transition-all duration-300 ${
            activeTab === "principles"
              ? "bg-blue-600 text-white"
              : "text-gray-300 hover:bg-gray-700"
          }`}
        >
          Principles
        </button>
        <button
          onClick={() => setActiveTab("uncertainty")}
          className={`flex-1 py-2 px-4 rounded-lg transition-all duration-300 ${
            activeTab === "uncertainty"
              ? "bg-blue-600 text-white"
              : "text-gray-300 hover:bg-gray-700"
          }`}
        >
          Uncertainty
        </button>
        <button
          onClick={() => setActiveTab("effects")}
          className={`flex-1 py-2 px-4 rounded-lg transition-all duration-300 ${
            activeTab === "effects"
              ? "bg-blue-600 text-white"
              : "text-gray-300 hover:bg-gray-700"
          }`}
        >
          Field Effects
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === "filling" && <OrbitalFillingAnimation />}

      {activeTab === "principles" && (
        <div className="space-y-4">
          <div className="bg-slate-800 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-white mb-4">
              Fundamental Principles
            </h3>
            <div className="grid gap-4">
              {principles.map((principle) => (
                <div key={principle.id} className="bg-slate-700 rounded-lg p-4">
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-4 h-4 rounded-full ${principle.color} mt-1 flex-shrink-0`}
                    />
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">
                        {principle.title}
                      </h4>
                      <p className="text-gray-300 mb-2">
                        {principle.description}
                      </p>
                      <p className="text-gray-400 text-sm">
                        {principle.details}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "uncertainty" && <UncertaintyPrincipleDemo />}

      {activeTab === "effects" && <FieldEffectsDemo />}

      {/* Key Facts */}
      <div className="bg-slate-800 rounded-lg p-6">
        <h3 className="text-xl font-semibold mb-4 text-blue-400">Key Facts</h3>
        <ul className="space-y-2 text-gray-300">
          <li className="flex items-start gap-2">
            <span className="text-pink-400">•</span>
            <span>
              Electronic configuration determines chemical behavior and bonding
              patterns
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-pink-400">•</span>
            <span>
              Heisenberg's uncertainty principle limits simultaneous measurement
              precision
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-pink-400">•</span>
            <span>
              External electric and magnetic fields can alter electron behavior
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-pink-400">•</span>
            <span>
              Quantum mechanics provides the foundation for understanding atomic
              structure
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
