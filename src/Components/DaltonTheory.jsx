import { useState, useEffect } from "react";

const DaltonTheory = () => {
  const [selectedPrinciple, setSelectedPrinciple] = useState(null);
  const [animatedAtoms, setAnimatedAtoms] = useState([]);

  const principles = [
    {
      id: 1,
      title: "Every matter is made up of atoms",
      description:
        "All substances, whether solid, liquid, or gas, are composed of tiny, indivisible particles called atoms.",
      color: "bg-blue-500",
    },
    {
      id: 2,
      title: "Atoms are indivisible and indestructible",
      description:
        "Atoms cannot be broken down into smaller parts and cannot be destroyed in chemical reactions.",
      color: "bg-green-500",
    },
    {
      id: 3,
      title: "All atoms of an element are identical",
      description:
        "Atoms of the same element have identical mass and properties.",
      color: "bg-purple-500",
    },
    {
      id: 4,
      title: "Atoms of different elements differ",
      description:
        "Different elements have atoms with different sizes and masses.",
      color: "bg-orange-500",
    },
    {
      id: 5,
      title: "Chemical reactions rearrange atoms",
      description:
        "In chemical reactions, atoms are rearranged but not created or destroyed.",
      color: "bg-red-500",
    },
  ];

  const limitations = [
    "Could not account for the existence of isotopes",
    "Did not explain the atom's internal structure",
    "Later discoveries showed atoms are divisible",
  ];

  useEffect(() => {
    // Generate random atoms for background animation
    const atoms = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 20 + 10,
      color: ["bg-blue-400", "bg-green-400", "bg-purple-400", "bg-orange-400"][
        Math.floor(Math.random() * 4)
      ],
      animationDelay: Math.random() * 2,
    }));
    setAnimatedAtoms(atoms);
  }, []);

  const AtomVisualization = () => (
    <div className="relative w-full h-64 bg-gray-800 rounded-lg overflow-hidden mb-6">
      {/* Background animated atoms */}
      {animatedAtoms.map((atom) => (
        <div
          key={atom.id}
          className={`absolute rounded-full ${atom.color} opacity-20 animate-pulse`}
          style={{
            left: `${atom.x}%`,
            top: `${atom.y}%`,
            width: `${atom.size}px`,
            height: `${atom.size}px`,
            animationDelay: `${atom.animationDelay}s`,
          }}
        />
      ))}

      {/* Central Dalton atom representation */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          <div className="w-32 h-32 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full animate-spin-slow shadow-lg flex items-center justify-center">
            <div className="text-gray-800 font-bold text-sm text-center">
              Dalton's
              <br />
              Solid Sphere
              <br />
              Model
            </div>
          </div>
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-500 rounded-full animate-bounce"></div>
          <div
            className="absolute -bottom-2 -left-2 w-6 h-6 bg-green-500 rounded-full animate-bounce"
            style={{ animationDelay: "0.5s" }}
          ></div>
          <div
            className="absolute top-1/2 -left-4 w-4 h-4 bg-purple-500 rounded-full animate-bounce"
            style={{ animationDelay: "1s" }}
          ></div>
        </div>
      </div>

      {/* Floating text */}
      <div className="absolute top-4 left-4 text-blue-300 text-sm animate-fade-in">
        "Atoms are indivisible"
      </div>
      <div
        className="absolute bottom-4 right-4 text-green-300 text-sm animate-fade-in"
        style={{ animationDelay: "1s" }}
      >
        "Like tiny billiard balls"
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#111826] text-white p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            Dalton's Atomic Theory (1803)
          </h1>
          <p className="text-gray-300 text-lg">
            John Dalton's groundbreaking theory that laid the foundation for
            modern atomic science
          </p>
        </div>

        {/* Atom Visualization */}
        <AtomVisualization />

        {/* Principles Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6 text-blue-400">
            Five Key Principles
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {principles.map((principle) => (
              <div
                key={principle.id}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                  selectedPrinciple === principle.id
                    ? "border-yellow-400 bg-[#1e293b]"
                    : "border-gray-600 bg-gray-800/50 hover:border-gray-500"
                }`}
                onClick={() =>
                  setSelectedPrinciple(
                    selectedPrinciple === principle.id ? null : principle.id
                  )
                }
              >
                <div className="flex items-center mb-2">
                  <div
                    className={`w-4 h-4 rounded-full ${principle.color} mr-3 animate-pulse`}
                  ></div>
                  <span className="font-semibold text-sm">{principle.id}</span>
                </div>
                <h3 className="font-bold text-white mb-2">{principle.title}</h3>
                {selectedPrinciple === principle.id && (
                  <p className="text-gray-300 text-sm animate-fade-in">
                    {principle.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Laws Explained */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-green-400">
            Laws Explained by Dalton's Theory
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              "Law of Conservation of Mass",
              "Law of Constant Composition",
              "Law of Multiple Proportions",
              "Law of Reciprocal Proportions",
            ].map((law, index) => (
              <div
                key={index}
                className="p-4 bg-[#1e293b] rounded-lg border border-green-500/30 hover:border-green-500/60 transition-colors"
              >
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-3 animate-pulse"></div>
                  <span className="text-green-300">{law}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Limitations */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-red-400">
            Limitations of Dalton's Theory
          </h2>
          <div className="space-y-3">
            {limitations.map((limitation, index) => (
              <div
                key={index}
                className="p-4 bg-[#1e293b] rounded-lg border border-red-500/30 hover:border-red-500/60 transition-colors"
              >
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-red-500 rounded-full mr-3 animate-pulse"></div>
                  <span className="text-red-300">{limitation}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Historical Context */}
        <div className="bg-[#1e293b] rounded-lg p-6 border border-yellow-500/30">
          <h2 className="text-2xl font-bold mb-4 text-yellow-400">
            Historical Impact
          </h2>
          <p className="text-gray-300 leading-relaxed">
            John Dalton's atomic theory, proposed in 1803, was revolutionary for
            its time. It provided the first scientific explanation for the
            behavior of matter and laid the groundwork for modern chemistry.
            Although later discoveries revealed some limitations, Dalton's work
            remains fundamental to our understanding of atomic structure and
            chemical reactions.
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default DaltonTheory;
