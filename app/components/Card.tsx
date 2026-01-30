"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  gradient?: boolean;
  hover?: boolean;
}

export default function Card({
  children,
  className = "",
  gradient = false,
  hover = true,
}: CardProps) {
  return (
    <motion.div
      className={`glass-card ${className}`}
      whileHover={hover ? { scale: 1.02 } : {}}
      transition={{ duration: 0.2 }}
    >
      {gradient && (
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-transparent rounded-2xl pointer-events-none" />
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

export function DNACard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <Card className="p-8" gradient>
      <div className="mb-6">
        <h3 className="text-2xl font-display mb-2">{title}</h3>
        {subtitle && <p className="text-sm text-gray-400">{subtitle}</p>}
      </div>
      {children}
    </Card>
  );
}

export function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <Card className="p-6 text-center" hover>
      <div className="text-4xl mb-4">{icon}</div>
      <h4 className="text-xl font-display mb-2">{title}</h4>
      <p className="text-sm text-gray-400">{description}</p>
    </Card>
  );
}
