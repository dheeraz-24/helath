'use client';

import React from 'react';
import { Clock, ShieldAlert, Heart, Clipboard, Link2, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { ReportData } from '../data/reports';

interface HistoryOfPresentIllnessProps {
  report: ReportData;
}

export default function HistoryOfPresentIllness({ report }: HistoryOfPresentIllnessProps) {
  const data = report.timeline[0];

  const milestones = [
    {
      title: 'Onset & Duration',
      value: `${data.onset} (${data.duration})`,
      icon: Clock,
      color: 'text-primary',
      bg: 'bg-primary/10',
      description: 'Timeline marking when the patient first experienced symptoms and their continuous duration.'
    },
    {
      title: 'Severity & Quality',
      value: data.severity,
      icon: ShieldAlert,
      color: 'text-warning-glow',
      bg: 'bg-warning-glow/10',
      description: 'Standardized clinical evaluation scoring pain intensity, onset patterns, and localized sensory details.'
    },
    {
      title: 'OPQRST Pain Assessment',
      value: data.painAssessment,
      icon: Heart,
      color: 'text-danger-glow',
      bg: 'bg-danger-glow/10',
      description: 'Clinical exploration: Onset parameters, Provoking factors, Quality, Radiation direction, Severity index, and Timing.'
    },
    {
      title: 'Clinical Observations',
      value: data.clinicalObs,
      icon: Clipboard,
      color: 'text-cyan-glow',
      bg: 'bg-cyan-glow/10',
      description: 'In-office observations, physical examination notes, vitals review, and secondary outward symptoms.'
    },
    {
      title: 'AI Correlation',
      value: data.aiCorrelation,
      icon: Link2,
      color: 'text-purple-glow',
      bg: 'bg-purple-glow/10',
      description: 'Engineered correlation mapping localized somatic symptoms to organ filtering thresholds and metabolic rates.'
    }
  ];

  return (
    <section id="timeline" className="py-20 relative overflow-hidden bg-foreground/[0.01]">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-purple-glow">Symptom Timeline</h2>
          <p className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            History of Present Illness (HPI)
          </p>
          <p className="text-base text-foreground/60">
            A chronological mapping of active symptoms, physical assessments, and computerized correlations.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative">
          {/* Vertical line track */}
          <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-primary via-cyan-500 to-purple-500 opacity-20" />

          {/* Timeline Nodes */}
          <div className="space-y-12">
            {milestones.map((item, idx) => {
              const isEven = idx % 2 === 0;
              const Icon = item.icon;
              
              return (
                <div key={item.title} className="relative flex flex-col md:flex-row items-start md:items-center">
                  
                  {/* Timeline bullet */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-background border-2 border-primary flex items-center justify-center z-10 shadow-sm">
                    <div className={`w-3.5 h-3.5 rounded-full bg-gradient-to-tr from-primary to-cyan-500`} />
                  </div>

                  {/* Left Side (Desktop) */}
                  <div className={`w-full md:w-1/2 pl-16 md:pl-0 md:pr-12 md:text-right ${isEven ? 'md:block' : 'md:opacity-0 md:pointer-events-none'}`}>
                    {isEven && (
                      <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5, type: 'spring' }}
                        className="glass p-6 rounded-2xl border-white/5 space-y-2 relative"
                      >
                        <div className="flex items-center md:justify-end gap-2 text-xs font-semibold text-primary font-mono uppercase">
                          <Icon className="w-3.5 h-3.5" />
                          <span>{item.title}</span>
                        </div>
                        <div className="text-base font-bold text-foreground leading-tight">
                          {item.value}
                        </div>
                        <p className="text-xs text-foreground/50 leading-relaxed">
                          {item.description}
                        </p>
                      </motion.div>
                    )}
                  </div>

                  {/* Right Side (Desktop) */}
                  <div className={`w-full md:w-1/2 pl-16 md:pl-12 text-left ${!isEven ? 'md:block' : 'md:hidden md:opacity-0 md:pointer-events-none'}`}>
                    {!isEven && (
                      <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5, type: 'spring' }}
                        className="glass p-6 rounded-2xl border-white/5 space-y-2 relative"
                      >
                        <div className="flex items-center gap-2 text-xs font-semibold text-primary font-mono uppercase">
                          <Icon className="w-3.5 h-3.5" />
                          <span>{item.title}</span>
                        </div>
                        <div className="text-base font-bold text-foreground leading-tight">
                          {item.value}
                        </div>
                        <p className="text-xs text-foreground/50 leading-relaxed">
                          {item.description}
                        </p>
                      </motion.div>
                    )}
                  </div>

                </div>
              );
            })}
          </div>
        </div>

        {/* Clinical Correlation Summary Box */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 glass p-6 rounded-2xl border-primary/20 bg-gradient-to-r from-primary/5 via-cyan-500/5 to-purple-500/5 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left"
        >
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center flex-shrink-0 animate-pulse-slow">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <div className="text-sm font-bold text-foreground">AI Correlation Insights</div>
            <p className="text-xs text-foreground/60 leading-relaxed mt-1">
              By mapping the symptom timeline against quantitative lab metrics, the diagnosis engine validates baseline stability and highlights underlying clinical patterns before symptoms escalate.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
