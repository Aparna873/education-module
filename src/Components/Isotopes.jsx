const IsotopesSimulation = ({ highlightedIsotope }) => {
  const isotopes = [
    {
      name: "Hydrogen-1",
      label: "Protium",
      protons: 1,
      neutrons: 0,
      electrons: 1,
      mass: 1,
    },
    {
      name: "Hydrogen-2",
      label: "Deuterium",
      protons: 1,
      neutrons: 1,
      electrons: 1,
      mass: 2,
    },
    {
      name: "Hydrogen-3",
      label: "Tritium",
      protons: 1,
      neutrons: 2,
      electrons: 1,
      mass: 3,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {isotopes.map((isotope, index) => (
          <div
            key={isotope.name}
            className={`bg-[#1e293b] rounded-lg p-4 transition-all duration-300 ${
              highlightedIsotope === isotope.name
                ? "ring-2 ring-blue-500 shadow-lg shadow-blue-500/20"
                : ""
            }`}
          >
            <h4 className="text-center text-lg font-semibold text-white mb-2">
              {isotope.name}
            </h4>
            <h5 className="text-center text-base text-green-500 mb-4">
              {isotope.label}
            </h5>

            {/* Isotope visualization */}
            <div className="relative w-32 h-32 mx-auto mb-4">
              {/* Electron orbit */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-28 h-28 border border-gray-600 rounded-full opacity-30"></div>
              </div>

              {/* Nucleus */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-8 h-8 rounded-full bg-yellow-400 flex items-center justify-center">
                  {/* Proton */}
                  <div className="w-2 h-2 rounded-full bg-red-500"></div>
                  {/* Neutrons */}
                  {Array.from({ length: isotope.neutrons }).map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-2 h-2 rounded-full bg-blue-500"
                      style={{
                        transform: `rotate(${
                          (i + 1) * (360 / (isotope.neutrons + 1))
                        }deg) translateX(8px)`,
                      }}
                    ></div>
                  ))}
                </div>
              </div>

              {/* Electron */}
              <div className="absolute top-2 left-1/2 transform -translate-x-1/2">
                <div className="w-2 h-2 rounded-full bg-yellow-300"></div>
              </div>
            </div>

            <div className="text-center text-sm text-gray-300">
              <p>Mass number: {isotope.mass}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function Isotopes({
  highlightedIsotope,
  setHighlightedIsotope,
}) {
  return (
    <div className="space-y-6">
      {/* Introduction Card */}
      <div className="bg-[#111826] rounded-lg p-6">
        <h2 className="text-2xl font-semibold mb-4 text-blue-400">
          Understanding Isotopes
        </h2>
        <p className="text-gray-300 leading-relaxed mb-4 text-lg">
          <span className="text-amber-300">Nucleons</span> are the components of
          the nucleus of an atom. A nucleon can either be a{" "}
          <span className="text-amber-300">Proton</span> or a{" "}
          <span className="text-amber-300">Neutron</span>. Each element has a
          unique number of protons in it, which is described by its unique
          atomic number.
        </p>
        <p className="text-gray-300 leading-relaxed text-lg">
          These variants of elements having a different nucleon number{" "}
          <span className="text-amber-300">
            (also known as the Mass Number)
          </span>{" "}
          are called isotopes of the element. Therefore,{" "}
          <span className="text-amber-300">Isotopes</span> of an element have
          the same number of protons but differ in the number of neutrons.
        </p>
      </div>

      {/* Interactive Simulation */}
      <div className="bg-[#0f1729] rounded-lg p-6">
        <h3 className="text-2xl text-blue-400 font-semibold mb-4 text-center">
          Hydrogen Isotopes
        </h3>
        <IsotopesSimulation highlightedIsotope={highlightedIsotope} />
        <p className="text-center text-gray-400 text-sm mt-4">
          Three naturally occurring isotopes of hydrogen
        </p>
      </div>
      <div className="grid grid-cols-2 rounded-lg bg-[#111826]">
        {/* Isotope Information */}
        <div className="p-6">
          <h3 className="text-2xl font-semibold mb-4 text-blue-400">
            Isotope Examples
          </h3>
          <div className="space-y-4 text-lg">
            <div className="border-l-4 border-red-500 pl-4">
              <h4 className="font-semibold text-white">Protium (H-1)</h4>
              <p className="text-gray-300 text-sm">
                1 proton, 0 neutrons, 1 electron
              </p>
            </div>
            <div className="border-l-4 border-green-500 pl-4">
              <h4 className="font-semibold text-white">Deuterium (H-2)</h4>
              <p className="text-gray-300 text-sm">
                1 proton, 1 neutron, 1 electron
              </p>
            </div>
            <div className="border-l-4 border-purple-500 pl-4">
              <h4 className="font-semibold text-white">Tritium (H-3)</h4>
              <p className="text-gray-300 text-sm">
                1 proton, 2 neutrons, 1 electron
              </p>
            </div>
          </div>
        </div>

        {/* Key Facts */}
        <div className=" p-6">
          <h3 className="text-2xl font-semibold mb-4 text-blue-400">
            Key Facts
          </h3>
          <div className="text-lg">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
              <p className="text-white">
                Isotopes have the same atomic number but different mass numbers
              </p>
            </div>
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
              <p className="text-white">
                Hydrogen has three naturally occurring isotopes
              </p>
            </div>
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
              <p className="text-white">Protium (H-1) has no neutrons</p>
            </div>
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
              <p className="text-white">
                Deuterium (H-2) and Tritium (H-3) have 1 and 2 neutrons
                respectively
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
