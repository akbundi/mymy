"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface AuthPageProps {
  mode: "login" | "signup";
  onToggleMode: () => void;
  onAuth: (user: any) => void;
}

export default function AuthPage({
  mode,
  onToggleMode,
  onAuth,
}: AuthPageProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (mode === "signup") {
      // Save user data to localStorage
      const user = {
        name: formData.name,
        email: formData.email,
        joinedAt: new Date().toISOString(),
      };
      onAuth(user);
    } else {
      // For login, check if user exists
      const existingUser = localStorage.getItem("pulse_user");
      if (existingUser) {
        onAuth(JSON.parse(existingUser));
      } else {
        // Create a quick user profile
        const user = {
          name: formData.email.split("@")[0],
          email: formData.email,
          joinedAt: new Date().toISOString(),
        };
        onAuth(user);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 px-6">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-900/10 via-black to-black" />
        <motion.div
          className="absolute top-1/3 right-1/3 w-96 h-96 rounded-full bg-yellow-500/5 blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="glass-card p-8 md:p-10">
          <h2 className="text-4xl font-display mb-2 text-center">
            {mode === "signup" ? "Create Account" : "Welcome Back"}
          </h2>
          <p className="text-gray-400 text-center mb-8">
            {mode === "signup"
              ? "Begin your olfactory journey"
              : "Continue your scent discovery"}
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {mode === "signup" && (
              <div>
                <label className="block text-sm text-gray-400 mb-2 uppercase tracking-wide">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-yellow-500/50 focus:outline-none focus:ring-2 focus:ring-yellow-500/20 transition-all"
                  placeholder="Julian de Luxe"
                />
              </div>
            )}

            <div>
              <label className="block text-sm text-gray-400 mb-2 uppercase tracking-wide">
                Email
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-yellow-500/50 focus:outline-none focus:ring-2 focus:ring-yellow-500/20 transition-all"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2 uppercase tracking-wide">
                Password
              </label>
              <input
                type="password"
                required
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-yellow-500/50 focus:outline-none focus:ring-2 focus:ring-yellow-500/20 transition-all"
                placeholder="••••••••"
              />
            </div>

            <motion.button
              type="submit"
              className="w-full btn-primary text-black font-semibold"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {mode === "signup" ? "Create Account" : "Sign In"}
            </motion.button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={onToggleMode}
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              {mode === "signup"
                ? "Already have an account? Sign in"
                : "Don't have an account? Sign up"}
            </button>
          </div>
        </div>

        <p className="text-center text-xs text-gray-600 mt-6">
          By continuing, you agree to PULSE's Terms of Service and Privacy
          Policy
        </p>
      </motion.div>
    </div>
  );
}
