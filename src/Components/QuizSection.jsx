import { useEffect, useState } from "react";

const quizData = {
  0: [
    {
      id: "q1",
      question:
        "If an atom has 6 protons, how many electrons does a neutral atom have?",
      options: [
        { id: "a", text: "4 electrons", correct: false },
        { id: "b", text: "6 electrons", correct: true },
        { id: "c", text: "8 electrons", correct: false },
        { id: "d", text: "12 electrons", correct: false },
      ],
      explanation:
        "In a neutral atom, the number of electrons equals the number of protons.",
    },
    {
      id: "q2",
      question:
        "Which subatomic particle determines the identity of an element?",
      options: [
        { id: "a", text: "Electrons", correct: false },
        { id: "b", text: "Neutrons", correct: false },
        { id: "c", text: "Protons", correct: true },
        { id: "d", text: "Mass number", correct: false },
      ],
      explanation:
        "The number of protons (atomic number) determines the identity of an element.",
    },
  ],

  1: [
    {
      id: "q3",
      question:
        "What makes isotopes of the same element different from each other?",
      options: [
        { id: "a", text: "Number of protons", correct: false },
        { id: "b", text: "Number of electrons", correct: false },
        { id: "c", text: "Number of neutrons", correct: true },
        { id: "d", text: "Number of shells", correct: false },
      ],
      explanation:
        "Isotopes have the same number of protons but different numbers of neutrons.",
    },
    {
      id: "q4",
      question: "Which isotope of Carbon is commonly used for dating fossils?",
      options: [
        { id: "a", text: "Carbon-12", correct: false },
        { id: "b", text: "Carbon-13", correct: false },
        { id: "c", text: "Carbon-14", correct: true },
        { id: "d", text: "Carbon-16", correct: false },
      ],
      explanation: "Carbon-14 is radioactive and is used for carbon dating.",
    },
  ],
  2: [
    {
      id: "q3",
      question:
        "Which famous experiment was conducted by Ernest Rutherford that led to the discovery of the nucleus?",
      options: [
        { id: "a", text: "Oil drop experiment", correct: false },
        { id: "b", text: "Cathode ray experiment", correct: false },
        { id: "c", text: "Gold foil experiment", correct: true },
        { id: "d", text: "Canal ray experiment", correct: false },
      ],
      explanation:
        "In 1909, Rutherford (with Geiger and Marsden) performed the Gold Foil Experiment.",
    },
    {
      id: "q4",
      question: "Who proposed the Plum Pudding model?",
      options: [
        { id: "a", text: "John Dalton", correct: false },
        { id: "b", text: "JJ. Thomson", correct: true },
        { id: "c", text: "Ernest Rutherford", correct: false },
        { id: "d", text: "Niels Bohr", correct: false },
      ],
      explanation:
        "Thomson discovered electrons and proposed the plum pudding model",
    },
  ],

  3: [
    {
      id: "q5",
      question:
        "Which scientist first proposed that matter is made of indivisible atoms?",
      options: [
        { id: "a", text: "John Dalton", correct: true },
        { id: "b", text: "J.J. Thomson", correct: false },
        { id: "c", text: "Ernest Rutherford", correct: false },
        { id: "d", text: "Niels Bohr", correct: false },
      ],
      explanation:
        "John Dalton proposed the first atomic theory in the early 1800s.",
    },
    {
      id: "q6",
      question:
        "Dalton’s atomic theory stated that atoms of the same element are:",
      options: [
        { id: "a", text: "Different in mass", correct: false },
        { id: "b", text: "Identical in mass and properties", correct: true },
        { id: "c", text: "Electrically charged", correct: false },
        { id: "d", text: "Always unstable", correct: false },
      ],
      explanation:
        "Dalton said atoms of the same element are identical in mass and properties.",
    },
  ],

  4: [
    {
      id: "q7",
      question: "J.J. Thomson’s atomic model is also called the:",
      options: [
        { id: "a", text: "Solar System Model", correct: false },
        { id: "b", text: "Plum Pudding Model", correct: true },
        { id: "c", text: "Nuclear Model", correct: false },
        { id: "d", text: "Planetary Model", correct: false },
      ],
      explanation:
        "Thomson described the atom as electrons embedded in a positive sphere.",
    },
    {
      id: "q8",
      question: "According to Thomson, electrons are:",
      options: [
        { id: "a", text: "Randomly scattered inside the atom", correct: true },
        { id: "b", text: "Located in fixed shells", correct: false },
        { id: "c", text: "Inside the nucleus", correct: false },
        { id: "d", text: "Not part of atoms", correct: false },
      ],
      explanation:
        "In Thomson’s model, electrons were scattered within a sphere of positive charge.",
    },
  ],

  5: [
    {
      id: "q9",
      question:
        "What did Rutherford discover through the gold foil experiment?",
      options: [
        { id: "a", text: "Electrons orbit the nucleus", correct: false },
        { id: "b", text: "The atom has a dense nucleus", correct: true },
        { id: "c", text: "Atoms are indivisible", correct: false },
        { id: "d", text: "Neutrons exist", correct: false },
      ],
      explanation:
        "Rutherford showed that atoms have a dense, positively charged nucleus.",
    },
    {
      id: "q10",
      question: "Rutherford’s model failed to explain:",
      options: [
        { id: "a", text: "Existence of the nucleus", correct: false },
        { id: "b", text: "Stability of electrons in orbit", correct: true },
        { id: "c", text: "Presence of protons", correct: false },
        { id: "d", text: "Presence of empty space", correct: false },
      ],
      explanation:
        "Rutherford’s model couldn’t explain why electrons don’t spiral into the nucleus.",
    },
  ],

  6: [
    {
      id: "q11",
      question: "Who proposed the Planetary Model of the atom?",
      options: [
        { id: "a", text: "Dalton", correct: false },
        { id: "b", text: "Bohr", correct: true },
        { id: "c", text: "Rutherford", correct: false },
        { id: "d", text: "Thomson", correct: false },
      ],
      explanation:
        "Niels Bohr proposed that electrons revolve in fixed orbits around the nucleus.",
    },
    {
      id: "q12",
      question: "According to Bohr, electrons in an atom:",
      options: [
        { id: "a", text: "Lose energy continuously", correct: false },
        { id: "b", text: "Stay in fixed energy levels", correct: true },
        { id: "c", text: "Move randomly", correct: false },
        { id: "d", text: "Reside in the nucleus", correct: false },
      ],
      explanation:
        "Bohr stated electrons revolve in fixed energy levels without losing energy.",
    },
  ],

  7: [
    {
      id: "q13",
      question: "Which two particles in an atom have almost the same mass?",
      options: [
        { id: "a", text: "Proton and Electron", correct: false },
        { id: "b", text: "Neutron and Proton", correct: true },
        { id: "c", text: "Electron and Neutron", correct: false },
        { id: "d", text: "Nucleus and Proton", correct: false },
      ],
      explanation: "Protons and neutrons both have nearly equal mass (~1 amu).",
    },
    {
      id: "q14",
      question: "What is the relative charge of an electron?",
      options: [
        { id: "a", text: "+1", correct: false },
        { id: "b", text: "-1", correct: true },
        { id: "c", text: "0", correct: false },
        { id: "d", text: "+2", correct: false },
      ],
      explanation: "Electrons carry a relative charge of -1.",
    },
  ],

  8: [
    {
      id: "q15",
      question: "What does the electronic configuration of an element show?",
      options: [
        { id: "a", text: "Distribution of protons", correct: false },
        { id: "b", text: "Distribution of neutrons", correct: false },
        { id: "c", text: "Distribution of electrons in shells", correct: true },
        { id: "d", text: "Mass number", correct: false },
      ],
      explanation:
        "Electronic configuration shows electrons arranged in shells around the nucleus.",
    },
    {
      id: "q16",
      question: "How many electrons can the first shell (K shell) hold?",
      options: [
        { id: "a", text: "2", correct: true },
        { id: "b", text: "8", correct: false },
        { id: "c", text: "18", correct: false },
        { id: "d", text: "32", correct: false },
      ],
      explanation:
        "According to the 2n² rule, the first shell can hold 2 electrons.",
    },
  ],
  9: [
    {
      id: "q17",
      question: "What does the electronic configuration of an element show?",
      options: [
        { id: "a", text: "Distribution of protons", correct: false },
        { id: "b", text: "Distribution of neutrons", correct: false },
        { id: "c", text: "Distribution of electrons in shells", correct: true },
        { id: "d", text: "Mass number", correct: false },
      ],
      explanation:
        "Electronic configuration shows electrons arranged in shells around the nucleus.",
    },
    {
      id: "q18",
      question: "How many electrons can the first shell (K shell) hold?",
      options: [
        { id: "a", text: "2", correct: true },
        { id: "b", text: "8", correct: false },
        { id: "c", text: "18", correct: false },
        { id: "d", text: "32", correct: false },
      ],
      explanation:
        "According to the 2n² rule, the first shell can hold 2 electrons.",
    },
  ],
};

export default function QuizSection({ topicId }) {
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState({});

  const handleAnswer = (questionId, optionId) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionId,
    }));
    setShowResult((prev) => ({
      ...prev,
      [questionId]: true,
    }));
  };

  const resetQuiz = (questionId) => {
    setAnswers((prev) => {
      const newAnswers = { ...prev };
      delete newAnswers[questionId];
      return newAnswers;
    });
    setShowResult((prev) => ({
      ...prev,
      [questionId]: false,
    }));
  };

  return (
    <div className="space-y-6">
      {quizData[topicId]?.map((q) => {
        const selected = answers[q.id];
        const showThisResult = showResult[q.id];

        return (
          <div
            key={q.id}
            className="p-6 rounded-lg bg-gray-900 text-white shadow-lg"
          >
            <h2 className="text-yellow-400 text-lg mb-5">Quick Quiz</h2>
            <h3 className="mb-4 font-semibold text-lg">{q.question}</h3>

            <div className="space-y-2">
              {q.options.map((opt) => {
                const isSelected = selected === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => !selected && handleAnswer(q.id, opt.id)}
                    className={`w-full text-left px-4 py-2 rounded-lg border transition
                      ${
                        isSelected
                          ? opt.correct
                            ? "bg-green-600 border-green-400"
                            : "bg-red-600 border-red-400"
                          : "bg-gray-800 border-gray-600 hover:bg-blue-500"
                      }
                    `}
                  >
                    <span className="font-medium">{opt.id.toUpperCase()}.</span>{" "}
                    {opt.text}
                    {isSelected && opt.correct && (
                      <span className="float-right">✅</span>
                    )}
                    {isSelected && !opt.correct && (
                      <span className="float-right">❌</span>
                    )}
                  </button>
                );
              })}
            </div>

            {showThisResult && selected && (
              <p className="mt-3 text-sm text-gray-300">
                {q.options.find((opt) => opt.id === selected)?.correct
                  ? `Correct! ${q.explanation}`
                  : `Incorrect. ${q.explanation}`}
              </p>
            )}

            {showThisResult && (
              <button
                onClick={() => resetQuiz(q.id)}
                className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg"
              >
                Try Again
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
