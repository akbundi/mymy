"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface DashboardProps {
  user: any;
  profile: any;
  onRetakeQuiz: () => void;
}

export default function Dashboard({
  user,
  profile,
  onRetakeQuiz,
}: DashboardProps) {
  const [activeTab, setActiveTab] = useState<
    "profile" | "collection" | "scanner"
  >("profile");

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-display mb-4">
            Welcome back,{" "}
            <span className="text-gold-gradient">{user.name}</span>
          </h1>
          <p className="text-gray-400 text-lg">Your personal scent sanctuary</p>
        </motion.div>

        {/* Tab navigation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex gap-4 mb-8 border-b border-white/10"
        >
          <TabButton
            active={activeTab === "profile"}
            onClick={() => setActiveTab("profile")}
          >
            Scent DNA
          </TabButton>
          <TabButton
            active={activeTab === "scanner"}
            onClick={() => setActiveTab("scanner")}
          >
            Scanner
          </TabButton>
          <TabButton
            active={activeTab === "collection"}
            onClick={() => setActiveTab("collection")}
          >
            Collection
          </TabButton>
        </motion.div>

        {/* Content */}
        {activeTab === "profile" && (
          <ProfileTab profile={profile} onRetakeQuiz={onRetakeQuiz} />
        )}
        {activeTab === "scanner" && <ScannerTab />}
        {activeTab === "collection" && <CollectionTab />}
      </div>
    </div>
  );
}

function TabButton({ active, onClick, children }: any) {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-3 text-sm uppercase tracking-wider transition-all relative ${
        active ? "text-white" : "text-gray-500 hover:text-gray-300"
      }`}
    >
      {children}
      {active && (
        <motion.div
          layoutId="activeTab"
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-yellow-600 to-yellow-400"
        />
      )}
    </button>
  );
}

function ProfileTab({ profile, onRetakeQuiz }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      {/* Main profile card */}
      <div className="glass-card p-8 md:p-12">
        <div className="flex items-start justify-between mb-8">
          <div>
            <h2 className="text-4xl font-display mb-2 text-gold-gradient italic">
              "{profile.archetype}"
            </h2>
            <p className="text-gray-400">{profile.description}</p>
          </div>
          <button onClick={onRetakeQuiz} className="btn-secondary text-sm">
            Retake Quiz
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <StatCard
            label="Precision"
            value={`${profile.precision}%`}
            color="yellow"
          />
          <StatCard
            label="Projection"
            value={profile.projection}
            color="orange"
          />
          <StatCard
            label="Dominant Family"
            value={profile.dominantFamily}
            color="amber"
          />
        </div>

        <div className="border-t border-white/10 pt-8">
          <h3 className="text-xl font-display mb-6">Molecular Breakdown</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {Object.entries(profile.percentages)
              .sort(([, a]: any, [, b]: any) => b - a)
              .map(([family, percent]: any) => (
                <div key={family} className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="flex justify-between mb-2">
                      <span className="text-sm uppercase tracking-wider text-gray-400">
                        {family}
                      </span>
                      <span className="text-sm text-yellow-500">
                        {percent}%
                      </span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-yellow-600 to-yellow-400"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Notes card */}
      <div className="glass-card p-8 md:p-12">
        <h3 className="text-2xl font-display mb-6">Scent Notes</h3>
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="text-sm text-gray-500 uppercase tracking-wider mb-3">
              Top Notes
            </div>
            <div className="space-y-2">
              {profile.notes.top.map((note: string) => (
                <div key={note} className="text-white">
                  {note}
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="text-sm text-gray-500 uppercase tracking-wider mb-3">
              Heart Notes
            </div>
            <div className="space-y-2">
              {profile.notes.heart.map((note: string) => (
                <div key={note} className="text-white">
                  {note}
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="text-sm text-gray-500 uppercase tracking-wider mb-3">
              Base Notes
            </div>
            <div className="space-y-2">
              {profile.notes.base.map((note: string) => (
                <div key={note} className="text-white">
                  {note}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ScannerTab() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-12"
    >
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl font-display mb-4">Fragrance Archive</h2>
        <p className="text-gray-400 mb-8">Visual Recognition AI</p>

        <div className="aspect-video bg-white/5 rounded-2xl border-2 border-dashed border-white/10 flex items-center justify-center mb-8">
          <div>
            <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-gray-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <p className="text-gray-500 uppercase tracking-wider text-sm">
              Capture your luxury bottle
            </p>
          </div>
        </div>

        <div className="text-sm text-gray-600">
          <p className="mb-2">
            Digital Collection:{" "}
            <span className="text-yellow-500">0 Artifacts</span>
          </p>
        </div>
      </div>
    </motion.div>
  );
}

function CollectionTab() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-12"
    >
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl font-display mb-4">Your Collection</h2>
        <p className="text-gray-400 mb-12">
          Curated recommendations based on your Scent DNA
        </p>

        <div className="grid gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="glass-card p-6 flex items-center gap-6">
              <div className="w-20 h-20 rounded-lg bg-white/5 flex-shrink-0" />
              <div className="flex-1 text-left">
                <h4 className="text-xl font-display mb-2">Coming Soon</h4>
                <p className="text-sm text-gray-400">
                  Personalized fragrance recommendations
                </p>
              </div>
              <button className="btn-secondary text-sm">Explore</button>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function StatCard({ label, value, color }: any) {
  const colorMap: any = {
    yellow: "from-yellow-600 to-yellow-400",
    orange: "from-orange-600 to-orange-400",
    amber: "from-amber-600 to-amber-400",
  };

  return (
    <div className="text-center">
      <div
        className={`text-4xl font-display mb-2 bg-gradient-to-r ${colorMap[color]} bg-clip-text text-transparent`}
      >
        {value}
      </div>
      <div className="text-sm text-gray-500 uppercase tracking-wider">
        {label}
      </div>
    </div>
  );
}
