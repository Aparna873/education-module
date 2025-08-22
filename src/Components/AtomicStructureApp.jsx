"use client";

import { useState } from "react";
import Isotopes from "./Isotopes";
import AtomicModels from "./AtomicModels";
import DaltonTheory from "./DaltonTheory";
import ThomsonTheory from "./ThomsonTheory";
import RutherfordTheory from "./RutherfordTheory";
import BohrTheory from "./BohrTheory";
import AtomNature from "./AtomNature";
import ElectronicConfiguration from "./ElectronicConfiguration";
import AtomicStructure from "./AtomicStructure";
import QuizSection from "./QuizSection";

export default function AtomicStructureApp() {
  const [highlightedParticle, setHighlightedParticle] = useState(null);
  const [highlightedIsotope, setHighlightedIsotope] = useState(null);
  const [currentTopic, setCurrentTopic] = useState(0);

  const topics = [
    { id: 0, title: "Atomic Structure", subtitle: "The Building Blocks of Matter", simulationType: "atom" },
    { id: 1, title: "Isotopes", subtitle: "Variants of Elements", simulationType: "isotopes" },
    { id: 2, title: "Atomic Models", subtitle: "Evolution of Atomic Theory", simulationType: "models" },
    { id: 3, title: "Dalton's Theory", subtitle: "Foundation of Atomic Science", simulationType: "dalton" },
    { id: 4, title: "Thomson's Model", subtitle: "Plum Pudding & Electron Discovery", simulationType: "thomson" },
    { id: 5, title: "Rutherford's Model", subtitle: "Nuclear Model & Gold Foil", simulationType: "rutherford" },
    { id: 6, title: "Bohr's Model", subtitle: "Quantized Energy Levels", simulationType: "bohr" },
    { id: 7, title: "Dual Nature & Quantum Numbers", subtitle: "Wave-Particle Duality", simulationType: "atomnature" },
    { id: 8, title: "Electronic Configuration", subtitle: "Electron Arrangement Principles", simulationType: "electronicconfig" },
  ];

  const currentTopicData = topics[currentTopic];

  const goToNextTopic = () => {
    if (currentTopic < topics.length - 1) {
      setCurrentTopic(currentTopic + 1);
      setHighlightedParticle(null);
      setHighlightedIsotope(null);
    }
  };

  const goToPreviousTopic = () => {
    if (currentTopic > 0) {
      setCurrentTopic(currentTopic - 1);
      setHighlightedParticle(null);
      setHighlightedIsotope(null);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="w-full rounded-2xl shadow-2xl relative">

        {/* Navigation at Top */}
        <div className="flex justify-between items-center py-6 border-b border-slate-700">
          {/* Previous Button */}
          <button
            onClick={goToPreviousTopic}
            disabled={currentTopic === 0}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all ${
              currentTopic === 0
                ? "bg-slate-700 text-slate-500 cursor-not-allowed"
                : "bg-slate-600 text-white hover:bg-slate-500"
            }`}
          >
            <span>←</span>
            <span>Previous</span>
          </button>

          {/* Topic Title + Subtitle */}
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white">{currentTopicData.title}</h1>
            <p className="text-gray-400 text-sm">{currentTopicData.subtitle}</p>
          </div>

          {/* Next Button */}
          <button
            onClick={goToNextTopic}
            disabled={currentTopic === topics.length - 1}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all ${
              currentTopic === topics.length - 1
                ? "bg-slate-700 text-slate-500 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            <span>Next</span>
            <span>→</span>
          </button>
        </div>

        {/* Main Content */}
        <div className="p-8">
          <div className="grid lg:grid-cols-4 gap-10 min-h-[600px]">
            
            {/* Left Column - Content */}
            <div className="lg:col-span-3 space-y-6">
              {currentTopicData.simulationType === "atom" ? (
                <AtomicStructure />
              ) : (
                <div className="h-full">
                  {currentTopicData.simulationType === "isotopes" ? (
                    <Isotopes
                      highlightedIsotope={highlightedIsotope}
                      setHighlightedIsotope={setHighlightedIsotope}
                    />
                  ) : currentTopicData.simulationType === "models" ? (
                    <AtomicModels />
                  ) : currentTopicData.simulationType === "dalton" ? (
                    <DaltonTheory />
                  ) : currentTopicData.simulationType === "thomson" ? (
                    <ThomsonTheory />
                  ) : currentTopicData.simulationType === "rutherford" ? (
                    <RutherfordTheory />
                  ) : currentTopicData.simulationType === "bohr" ? (
                    <BohrTheory />
                  ) : currentTopicData.simulationType === "atomnature" ? (
                    <AtomNature />
                  ) : currentTopicData.simulationType === "electronicconfig" ? (
                    <ElectronicConfiguration />
                  ) : null}
                </div>
              )}
            </div>

            {/* Right Column - Quiz */}
            <div>
              <QuizSection topicId={currentTopicData.id} />
            </div>
          </div>
        </div>

        {/* Bottom Topic Dots */}
        <div className="text-center py-6 border-t border-slate-700">
          <div className="text-sm text-gray-400 mb-2">
            Topic {currentTopic + 1} of {topics.length}
          </div>
          <div className="flex gap-2 justify-center">
            {topics.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full transition-colors cursor-pointer ${
                  index === currentTopic ? "bg-blue-500" : "bg-slate-600"
                }`}
                onClick={() => setCurrentTopic(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
