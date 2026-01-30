"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface DiscoveryFlowProps {
  onComplete: (answers: any) => void;
}

export default function DiscoveryFlow({ onComplete }: DiscoveryFlowProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    mood: "",
    timeOfDay: "",
    environment: "",
    personality: { introvert: 50 },
    memories: {
      rain: false,
      coffee: false,
      books: false,
      flowers: false,
      leather: false,
    },
  });

  const totalSteps = 5;

  const handleNext = () => {
    if (step < totalSteps - 1) {
      setStep(step + 1);
    } else {
      onComplete(answers);
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const canProceed = () => {
    switch (step) {
      case 0:
        return answers.mood !== "";
      case 1:
        return answers.timeOfDay !== "";
      case 2:
        return answers.environment !== "";
      case 3:
        return true;
      case 4:
        return true;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 px-6">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-yellow-900/5 to-black" />

      <div className="relative z-10 w-full max-w-3xl">
        {/* Progress bar */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-400 uppercase tracking-wider">
              Scent Discovery
            </span>
            <span className="text-sm text-gray-400">
              {step + 1} / {totalSteps}
            </span>
          </div>
          <div className="h-1 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-yellow-600 to-yellow-400"
              initial={{ width: "0%" }}
              animate={{ width: `${((step + 1) / totalSteps) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {step === 0 && (
            <StepContainer key="step0">
              <h2 className="text-4xl md:text-5xl font-display mb-6">
                What mood resonates with you most?
              </h2>
              <p className="text-gray-400 mb-8">
                Choose the energy that defines your essence
              </p>
              <div className="grid grid-cols-2 gap-4">
                {["Calm", "Bold", "Sensual", "Fresh"].map((mood) => (
                  <OptionCard
                    key={mood}
                    label={mood}
                    selected={answers.mood === mood.toLowerCase()}
                    onClick={() =>
                      setAnswers({ ...answers, mood: mood.toLowerCase() })
                    }
                  />
                ))}
              </div>
            </StepContainer>
          )}

          {step === 1 && (
            <StepContainer key="step1">
              <h2 className="text-4xl md:text-5xl font-display mb-6">
                When do you feel most alive?
              </h2>
              <p className="text-gray-400 mb-8">
                Select your preferred time of day
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    key: "morning",
                    label: "Morning",
                    desc: "Dawn's first light",
                  },
                  {
                    key: "afternoon",
                    label: "Afternoon",
                    desc: "Golden hour glow",
                  },
                  { key: "evening", label: "Evening", desc: "Sunset serenity" },
                  { key: "night", label: "Night", desc: "Midnight mystique" },
                ].map((time) => (
                  <OptionCard
                    key={time.key}
                    label={time.label}
                    description={time.desc}
                    selected={answers.timeOfDay === time.key}
                    onClick={() =>
                      setAnswers({ ...answers, timeOfDay: time.key })
                    }
                  />
                ))}
              </div>
            </StepContainer>
          )}

          {step === 2 && (
            <StepContainer key="step2">
              <h2 className="text-4xl md:text-5xl font-display mb-6">
                Where does your spirit roam?
              </h2>
              <p className="text-gray-400 mb-8">
                Choose your ideal environment
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { key: "ocean", label: "Ocean", desc: "Salt air & waves" },
                  { key: "forest", label: "Forest", desc: "Ancient trees" },
                  { key: "cafe", label: "Café", desc: "Urban warmth" },
                  { key: "city", label: "Night City", desc: "Electric energy" },
                ].map((env) => (
                  <OptionCard
                    key={env.key}
                    label={env.label}
                    description={env.desc}
                    selected={answers.environment === env.key}
                    onClick={() =>
                      setAnswers({ ...answers, environment: env.key })
                    }
                  />
                ))}
              </div>
            </StepContainer>
          )}

          {step === 3 && (
            <StepContainer key="step3">
              <h2 className="text-4xl md:text-5xl font-display mb-6">
                Define your social presence
              </h2>
              <p className="text-gray-400 mb-8">
                Where do you fall on the spectrum?
              </p>
              <div className="glass-card p-8">
                <div className="flex justify-between mb-4 text-sm text-gray-400 uppercase tracking-wide">
                  <span>Introvert</span>
                  <span>Extrovert</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={answers.personality.introvert}
                  onChange={(e) =>
                    setAnswers({
                      ...answers,
                      personality: { introvert: parseInt(e.target.value) },
                    })
                  }
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer 
                    [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 
                    [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full 
                    [&::-webkit-slider-thumb]:bg-gradient-to-r [&::-webkit-slider-thumb]:from-yellow-600 
                    [&::-webkit-slider-thumb]:to-yellow-400 [&::-webkit-slider-thumb]:shadow-lg 
                    [&::-webkit-slider-thumb]:shadow-yellow-500/30"
                />
                <div className="mt-6 text-center">
                  <div className="text-5xl font-display text-gold-gradient">
                    {answers.personality.introvert}
                  </div>
                  <div className="text-sm text-gray-400 mt-2">
                    {answers.personality.introvert < 30 && "Highly Extroverted"}
                    {answers.personality.introvert >= 30 &&
                      answers.personality.introvert < 70 &&
                      "Balanced"}
                    {answers.personality.introvert >= 70 &&
                      "Highly Introverted"}
                  </div>
                </div>
              </div>
            </StepContainer>
          )}

          {step === 4 && (
            <StepContainer key="step4">
              <h2 className="text-4xl md:text-5xl font-display mb-6">
                What memories move you?
              </h2>
              <p className="text-gray-400 mb-8">
                Select all that resonate with your soul
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { key: "rain", label: "Rain", icon: "🌧️" },
                  { key: "coffee", label: "Coffee", icon: "☕" },
                  { key: "books", label: "Books", icon: "📚" },
                  { key: "flowers", label: "Flowers", icon: "🌸" },
                  { key: "leather", label: "Leather", icon: "🧳" },
                ].map((memory) => (
                  <MemoryCard
                    key={memory.key}
                    label={memory.label}
                    icon={memory.icon}
                    selected={
                      answers.memories[
                        memory.key as keyof typeof answers.memories
                      ]
                    }
                    onClick={() =>
                      setAnswers({
                        ...answers,
                        memories: {
                          ...answers.memories,
                          [memory.key]:
                            !answers.memories[
                              memory.key as keyof typeof answers.memories
                            ],
                        },
                      })
                    }
                  />
                ))}
              </div>
            </StepContainer>
          )}
        </AnimatePresence>

        {/* Navigation buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center justify-between mt-12"
        >
          <button
            onClick={handleBack}
            disabled={step === 0}
            className="btn-secondary disabled:opacity-30 disabled:cursor-not-allowed"
          >
            Back
          </button>

          <button
            onClick={handleNext}
            disabled={!canProceed()}
            className="btn-primary text-black disabled:opacity-30 disabled:cursor-not-allowed"
          >
            {step === totalSteps - 1 ? "Complete Discovery" : "Continue"}
          </button>
        </motion.div>
      </div>
    </div>
  );
}

function StepContainer({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}

function OptionCard({ label, description, selected, onClick }: any) {
  return (
    <motion.button
      onClick={onClick}
      className={`glass-card p-6 text-left transition-all duration-300 ${
        selected
          ? "border-yellow-500/50 bg-yellow-500/10"
          : "border-white/10 hover:border-white/20"
      }`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="text-2xl font-display mb-2">{label}</div>
      {description && (
        <div className="text-sm text-gray-400">{description}</div>
      )}
      {selected && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-4 right-4 w-6 h-6 rounded-full bg-yellow-500 flex items-center justify-center"
        >
          <span className="text-black text-xs">✓</span>
        </motion.div>
      )}
    </motion.button>
  );
}

function MemoryCard({ label, icon, selected, onClick }: any) {
  return (
    <motion.button
      onClick={onClick}
      className={`glass-card p-6 text-center transition-all duration-300 ${
        selected
          ? "border-yellow-500/50 bg-yellow-500/10"
          : "border-white/10 hover:border-white/20"
      }`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="text-4xl mb-3">{icon}</div>
      <div className="text-lg font-medium">{label}</div>
    </motion.button>
  );
}
