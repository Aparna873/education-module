import { useState, useEffect } from "react";

const AtomicModels = () => {
  const [selectedModel, setSelectedModel] = useState(null);
  const [animationKey, setAnimationKey] = useState(0);

  const models = [
    {
      id: "dalton",
      name: "Dalton's Atomic Model",
      year: "1803",
      scientist: "John Dalton",
      description: "Atoms are indivisible solid spheres",
      color: "bg-blue-500",
      animation: "animate-pulse",
    },
    {
      id: "thomson",
      name: "Thomson's Plum Pudding Model",
      year: "1897",
      scientist: "J.J. Thomson",
      description: "Electrons embedded in positive sphere",
      color: "bg-purple-500",
      animation: "animate-bounce",
    },
    {
      id: "rutherford",
      name: "Rutherford's Nuclear Model",
      year: "1911",
      scientist: "Ernest Rutherford",
      description: "Dense nucleus with orbiting electrons",
      color: "bg-red-500",
      animation: "animate-spin",
    },
    {
      id: "bohr",
      name: "Bohr's Model",
      year: "1913",
      scientist: "Niels Bohr",
      description: "Electrons in fixed energy levels",
      color: "bg-green-500",
      animation: "animate-pulse",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationKey((prev) => prev + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const DaltonModel = () => (
    <div className="flex justify-center items-center h-48">
      <div
        className={`w-24 h-24 ${models[0].color} rounded-full ${models[0].animation} shadow-lg`}
      >
        <div className="w-full h-full flex items-center justify-center text-white font-bold">
          ATOM
        </div>
      </div>
    </div>
  );

  const ThomsonModel = () => (
    <div className="flex justify-center items-center h-48">
      <div
        className={`relative w-32 h-32 ${models[1].color} rounded-full ${models[1].animation} shadow-lg opacity-70`}
      >
        {/* Electrons scattered throughout */}
        <div className="absolute top-4 left-6 w-3 h-3 bg-yellow-400 rounded-full animate-ping"></div>
        <div className="absolute top-8 right-4 w-3 h-3 bg-yellow-400 rounded-full animate-ping delay-100"></div>
        <div className="absolute bottom-6 left-8 w-3 h-3 bg-yellow-400 rounded-full animate-ping delay-200"></div>
        <div className="absolute bottom-4 right-6 w-3 h-3 bg-yellow-400 rounded-full animate-ping delay-300"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-yellow-400 rounded-full animate-ping delay-150"></div>
      </div>
    </div>
  );

  const RutherfordModel = () => (
    <div className="flex justify-center items-center h-48">
      <div className="relative">
        {/* Nucleus */}
        <div
          className={`w-8 h-8 ${models[2].color} rounded-full shadow-lg animate-pulse`}
        ></div>

        {/* Electron orbits */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-24 h-24 border-2 border-gray-400 rounded-full animate-spin">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-yellow-400 rounded-full"></div>
          </div>
          <div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-16 border-2 border-gray-400 rounded-full animate-spin"
            style={{ animationDirection: "reverse" }}
          >
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-yellow-400 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );

  const BohrModel = () => (
    <div className="flex justify-center items-center h-48">
      <div className="relative">
        {/* Nucleus */}
        <div
          className={`w-6 h-6 ${models[3].color} rounded-full shadow-lg animate-pulse`}
        ></div>

        {/* Energy levels */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          {/* First orbit */}
          <div className="w-16 h-16 border-2 border-blue-300 rounded-full animate-spin">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-blue-400 rounded-full"></div>
          </div>
          {/* Second orbit */}
          <div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 border-2 border-green-300 rounded-full animate-spin"
            style={{ animationDirection: "reverse", animationDuration: "3s" }}
          >
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-green-400 rounded-full"></div>
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-green-400 rounded-full"></div>
          </div>
          {/* Third orbit */}
          <div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-2 border-purple-300 rounded-full animate-spin"
            style={{ animationDuration: "4s" }}
          >
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-purple-400 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderModel = (modelId) => {
    switch (modelId) {
      case "dalton":
        return <DaltonModel />;
      case "thomson":
        return <ThomsonModel />;
      case "rutherford":
        return <RutherfordModel />;
      case "bohr":
        return <BohrModel />;
      default:
        return <DaltonModel />;
    }
  };

  return (
    <div className="min-h-screen bg-[#111826] text-white p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Atomic Models: Evolution of Atomic Theory
          </h1>
          <p className="text-gray-300 text-lg">
            Understanding how our knowledge of atomic structure developed over
            centuries
          </p>
        </div>

        {/* Timeline */}
        <div className="mb-12">
          <div className="flex pt-6 justify-center items-center space-x-8 overflow-x-auto pb-4">
            {models.map((model, index) => (
              <div
                key={model.id}
                className="flex flex-col items-center min-w-max"
              >
                <div
                  className={`w-16 h-16 ${
                    model.color
                  } rounded-full flex items-center justify-center cursor-pointer transform transition-all duration-300 hover:scale-110 ${
                    selectedModel === model.id ? "ring-4 ring-white" : ""
                  } ${model.animation}`}
                  onClick={() => setSelectedModel(model.id)}
                >
                  <span className="text-white font-bold text-sm">
                    {model.year}
                  </span>
                </div>
                <div className="text-center mt-2">
                  <p className="text-sm font-semibold">{model.scientist}</p>
                </div>
                {index < models.length - 1 && (
                  <div className="absolute top-8 left-20 w-8 h-0.5 bg-gray-600 hidden md:block"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Model Display */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Animation Area */}
          <div className="bg-[#1e293b] rounded-xl p-6 border border-gray-700">
            <h3 className="text-xl font-semibold mb-4 text-center">
              {selectedModel
                ? models.find((m) => m.id === selectedModel)?.name
                : "Select a Model"}
            </h3>
            <div key={animationKey}>
              {selectedModel
                ? renderModel(selectedModel)
                : renderModel("dalton")}
            </div>
          </div>

          {/* Model Information */}
          <div className="bg-[#1e293b] rounded-xl p-6 border border-gray-700">
            <h3 className="text-xl font-semibold mb-4">Model Details</h3>
            {selectedModel ? (
              <div className="space-y-4">
                {(() => {
                  const model = models.find((m) => m.id === selectedModel);
                  return (
                    <>
                      <div>
                        <h4 className="font-semibold text-blue-400">
                          Scientist:
                        </h4>
                        <p>{model.scientist}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-blue-400">Year:</h4>
                        <p>{model.year}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-blue-400">
                          Key Concept:
                        </h4>
                        <p>{model.description}</p>
                      </div>
                    </>
                  );
                })()}
              </div>
            ) : (
              <p className="text-gray-400">
                Click on a timeline point to learn about that atomic model
              </p>
            )}
          </div>
        </div>

        {/* Models Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {models.map((model) => (
            <div
              key={model.id}
              className={`bg-[#1e293b] rounded-xl p-4 border border-gray-700 cursor-pointer transform transition-all duration-300 hover:scale-105 ${
                selectedModel === model.id ? "ring-2 ring-blue-400" : ""
              }`}
              onClick={() => setSelectedModel(model.id)}
            >
              <div className="text-center">
                <div
                  className={`w-12 h-12 ${model.color} rounded-full mx-auto mb-3 ${model.animation}`}
                ></div>
                <h4 className="font-semibold text-sm mb-1">{model.name}</h4>
                <p className="text-xs text-gray-400">{model.scientist}</p>
                <p className="text-xs text-gray-500">{model.year}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Key Facts */}
        <div className="mt-12 bg-[#1e293b] rounded-xl p-6 border border-gray-700">
          <h3 className="text-2xl font-semibold mb-4 text-blue-400">
            Evolution Timeline
          </h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <p>
                <span className="font-semibold">1803:</span> Dalton proposed
                atoms as indivisible solid spheres
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
              <p>
                <span className="font-semibold">1897:</span> Thomson discovered
                electrons and proposed the "plum pudding" model
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <p>
                <span className="font-semibold">1911:</span> Rutherford
                discovered the nucleus through gold foil experiment
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <p>
                <span className="font-semibold">1913:</span> Bohr introduced
                quantized energy levels for electrons
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AtomicModels;
