"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function ProcessingScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-20 px-6">
      <div className="absolute inset-0 bg-black">
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(234,179,8,0.1) 0%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="relative z-10 text-center max-w-2xl mx-auto">
        {/* Central scanning circle */}
        <div className="relative mb-12">
          <motion.div
            className="w-64 h-64 mx-auto rounded-full border-2 border-yellow-500/30 relative overflow-hidden"
            animate={{
              borderColor: [
                "rgba(234,179,8,0.3)",
                "rgba(234,179,8,0.8)",
                "rgba(234,179,8,0.3)",
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {/* Outer glow rings */}
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                className="absolute inset-0 rounded-full border border-yellow-500/20"
                initial={{ scale: 1, opacity: 0.6 }}
                animate={{
                  scale: [1, 1.5, 2],
                  opacity: [0.6, 0.3, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeOut",
                  delay: i * 0.4,
                }}
              />
            ))}

            {/* Scanning line */}
            <motion.div
              className="absolute inset-0"
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <div className="absolute top-1/2 left-1/2 w-full h-0.5 origin-left -translate-y-1/2 bg-gradient-to-r from-yellow-500 to-transparent" />
            </motion.div>

            {/* Center dot */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-yellow-500"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [1, 0.6, 1],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Particles */}
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute top-1/2 left-1/2 w-1 h-1 rounded-full bg-yellow-400"
                style={{
                  transformOrigin: "0 0",
                }}
                animate={{
                  x: [0, Math.cos((i * 30 * Math.PI) / 180) * 100],
                  y: [0, Math.sin((i * 30 * Math.PI) / 180) * 100],
                  opacity: [1, 0],
                  scale: [1, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeOut",
                  delay: i * 0.1,
                }}
              />
            ))}
          </motion.div>
        </div>

        {/* Text content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-4xl md:text-5xl font-display mb-6">
            Analyzing Your <span className="text-gold-gradient">PULSE</span>
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Processing biometric data through neural scent networks...
          </p>
        </motion.div>

        {/* Loading steps */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="space-y-3"
        >
          {[
            { text: "Mapping olfactory preferences", delay: 0 },
            { text: "Calibrating molecular signatures", delay: 0.5 },
            { text: "Decrypting scent DNA sequence", delay: 1 },
            { text: "Generating archetype profile", delay: 1.5 },
          ].map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: step.delay }}
              className="flex items-center justify-center gap-3 text-sm text-gray-500"
            >
              <motion.div
                className="w-1.5 h-1.5 rounded-full bg-yellow-500"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: step.delay,
                }}
              />
              <span className="uppercase tracking-wider">{step.text}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Progress percentage */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-12"
        >
          <motion.div
            className="text-6xl font-display text-gold-gradient"
            animate={{
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Counter />
          </motion.div>
          <div className="text-sm text-gray-500 mt-2 uppercase tracking-wider">
            Precision
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= 98) {
          clearInterval(interval);
          return 98;
        }
        return prev + Math.floor(Math.random() * 5) + 1;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return <span>{count}%</span>;
}
