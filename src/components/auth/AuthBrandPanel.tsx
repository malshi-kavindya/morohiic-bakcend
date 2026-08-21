import { motion } from 'framer-motion';
import { Database, ArrowDown, GitBranch, Sparkles, ShieldCheck, Cpu } from 'lucide-react';

const flowSteps = [
  { label: 'DATA', icon: Database },
  { label: 'TRANSFORM', icon: GitBranch },
  { label: 'ENRICH', icon: Sparkles },
  { label: 'VALIDATE', icon: ShieldCheck },
  { label: 'AI-READY', icon: Cpu },
];

export function AuthBrandPanel() {
  return (
    <div className="relative hidden h-full flex-col justify-between overflow-hidden bg-surface p-12 lg:flex">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-accent/10 blur-[120px]" />
      <div className="absolute -right-20 bottom-1/4 h-80 w-80 rounded-full bg-accent-2/10 blur-[100px]" />

      <div className="relative z-10">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-bg">
            <div className="h-4 w-4 rounded-sm bg-gradient-to-br from-accent to-accent-2" />
          </div>
          <span className="text-lg font-semibold tracking-tight text-text-primary">
            MORPHIIC
          </span>
        </div>
      </div>

      <div className="relative z-10 max-w-md">
        <h1 className="text-4xl font-bold leading-tight tracking-tight text-text-primary">
          Transform Enterprise Data
          <br />
          <span className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent">
            Into AI-Ready Intelligence.
          </span>
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-text-secondary">
          Morphiic takes fragmented enterprise data, intelligently transforms and
          enriches it, validates its quality, and delivers AI-ready information at
          scale.
        </p>

        <div className="mt-10 space-y-2">
          {flowSteps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.label} className="flex items-center gap-3">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.15 + 0.3 }}
                  className="flex w-44 items-center gap-2.5 rounded-lg border border-border bg-bg/60 px-3 py-2"
                >
                  <Icon className="h-4 w-4 text-accent" />
                  <span className="text-xs font-medium tracking-wider text-text-primary">
                    {step.label}
                  </span>
                </motion.div>
                {i < flowSteps.length - 1 && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 16 }}
                    transition={{ delay: i * 0.15 + 0.4 }}
                    className="ml-[1.35rem] w-px bg-gradient-to-b from-accent/50 to-transparent"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="relative z-10 text-xs text-text-secondary">
        Enterprise Data Transformation Platform
      </div>
    </div>
  );
}
