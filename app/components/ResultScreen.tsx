"use client";

import { motion } from "framer-motion";

interface ResultScreenProps {
  profile: any;
  onViewDashboard: () => void;
}

export default function ResultScreen({
  profile,
  onViewDashboard,
}: ResultScreenProps) {
  const {
    archetype,
    percentages,
    notes,
    description,
    tagline,
    precision,
    projection,
  } = profile;

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="text-sm text-yellow-500 uppercase tracking-widest mb-4">
            Personal Archetype
          </div>
          <h1 className="text-6xl md:text-7xl font-display mb-6 text-gold-gradient italic">
            "{archetype}"
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>
        </motion.div>

        {/* DNA Visualization Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-8 md:p-12 mb-8"
        >
          <div className="grid md:grid-cols-2 gap-12">
            {/* Left: Notes breakdown */}
            <div>
              <h3 className="text-2xl font-display mb-6">Scent Architecture</h3>

              <div className="space-y-6">
                <NoteSection
                  title="Top Notes"
                  notes={notes.top}
                  color="yellow"
                />
                <NoteSection
                  title="Heart Notes"
                  notes={notes.heart}
                  color="orange"
                />
                <NoteSection
                  title="Base Notes"
                  notes={notes.base}
                  color="amber"
                />
              </div>
            </div>

            {/* Right: Composition breakdown */}
            <div>
              <h3 className="text-2xl font-display mb-6">
                Molecular Composition
              </h3>

              <div className="space-y-4">
                {Object.entries(percentages)
                  .sort(([, a]: any, [, b]: any) => b - a)
                  .map(([family, percent]: any) => (
                    <div key={family}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm uppercase tracking-wider text-gray-400">
                          {family}
                        </span>
                        <span className="text-sm font-medium text-yellow-500">
                          {percent}%
                        </span>
                      </div>
                      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-yellow-600 to-yellow-400"
                          initial={{ width: 0 }}
                          animate={{ width: `${percent}%` }}
                          transition={{ duration: 1, delay: 0.5 }}
                        />
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tagline card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-8 md:p-12 mb-8"
        >
          <div className="text-center">
            <p className="text-2xl md:text-3xl font-display italic mb-6 leading-relaxed">
              {tagline}
            </p>
            <div className="flex items-center justify-center gap-12 mt-8">
              <div>
                <div className="text-4xl font-display text-gold-gradient mb-2">
                  {precision}%
                </div>
                <div className="text-sm text-gray-500 uppercase tracking-wider">
                  Precision
                </div>
              </div>
              <div className="w-px h-12 bg-white/10" />
              <div>
                <div className="text-2xl font-display text-white mb-2">
                  {projection}
                </div>
                <div className="text-sm text-gray-500 uppercase tracking-wider">
                  Projection
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button onClick={onViewDashboard} className="btn-primary text-black">
            View Dashboard
          </button>
          <button className="btn-secondary">Explore Collection</button>
        </motion.div>

        {/* Footer note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-12 text-sm text-gray-600"
        >
          <p className="uppercase tracking-wider">
            This is how the world smells you.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

function NoteSection({ title, notes, color }: any) {
  const colorMap: any = {
    yellow: "bg-yellow-500/20 border-yellow-500/30",
    orange: "bg-orange-500/20 border-orange-500/30",
    amber: "bg-amber-500/20 border-amber-500/30",
  };

  return (
    <div>
      <div className="text-sm text-gray-500 uppercase tracking-wider mb-3">
        {title}
      </div>
      <div className="flex flex-wrap gap-2">
        {notes.map((note: string) => (
          <motion.span
            key={note}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className={`px-4 py-2 rounded-full text-sm border ${colorMap[color]}`}
          >
            {note}
          </motion.span>
        ))}
      </div>
    </div>
  );
}
