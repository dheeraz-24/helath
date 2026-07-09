'use client';

import React from 'react';
import { Activity, ShieldAlert, Sparkles, HeartHandshake, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';
import { ReportData } from '../data/reports';

interface KidneyFunctionAnalysisProps {
  report: ReportData;
}

export default function KidneyFunctionAnalysis({ report }: KidneyFunctionAnalysisProps) {
  const { creatinine, egfr, ckdStage, diabetesCorrelation, bpImpact, aiInsights } = report.kidneyAnalysis;

  // Determine health state (impaired if egfr < 60)
  const isImpaired = egfr < 60;
  const isMild = egfr >= 60 && egfr < 90;
  
  const getGlowColor = () => {
    if (isImpaired) return 'shadow-red-500/10 border-red-500/20';
    if (isMild) return 'shadow-amber-500/10 border-amber-500/20';
    return 'shadow-cyan-500/10 border-cyan-500/20';
  };

  const getBadgeClass = () => {
    if (isImpaired) return 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20';
    if (isMild) return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20';
    return 'bg-success-glow/10 text-success-glow border-success-glow/20';
  };

  return (
    <section id="kidney" className="py-20 relative overflow-hidden">
      {/* Decorative glows */}
      <div className={`absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full blur-3xl opacity-20 pointer-events-none transition-all duration-700 ${
        isImpaired ? 'bg-red-500' : isMild ? 'bg-amber-500' : 'bg-cyan-500'
      }`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">Organ Health</h2>
          <p className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Kidney Function Analysis
          </p>
          <p className="text-base text-foreground/60">
            A comprehensive mapping of glomerular filtration efficiency, metabolic clearance, and diabetic-hypertensive correlations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Premium SVG Kidney Illustration */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div 
              className={`relative w-full max-w-[360px] aspect-square rounded-3xl glass p-8 flex items-center justify-center border shadow-2xl transition-all duration-700 ${getGlowColor()}`}
              whileHover={{ scale: 1.02 }}
            >
              {/* Spinning background circles */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[85%] h-[85%] rounded-full border border-dashed border-foreground/5 animate-spin" style={{ animationDuration: '40s' }} />
                <div className="w-[70%] h-[70%] rounded-full border border-dashed border-primary/5 animate-spin" style={{ animationDuration: '25s', animationDirection: 'reverse' }} />
              </div>

              {/* Kidney Vector Graphic */}
              <svg 
                className={`w-[75%] h-[75%] transition-all duration-700 ${
                  isImpaired ? 'text-red-500/80' : isMild ? 'text-amber-500/80' : 'text-cyan-500/80'
                }`} 
                viewBox="0 0 200 200" 
                fill="none"
              >
                {/* Left Kidney */}
                <motion.path
                  d="M100,50 C40,50 30,110 30,140 C30,170 60,180 80,180 C95,180 100,165 100,150 C100,165 105,180 120,180 C140,180 170,170 170,140 C170,110 160,50 100,50 Z"
                  fill="url(#kidney-gradient)"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  initial={{ strokeDasharray: '0 500' }}
                  animate={{ strokeDasharray: '500 0' }}
                  transition={{ duration: 2, ease: "easeOut" }}
                />
                
                {/* Filtration pathways (Ureters & vessels) */}
                <path 
                  d="M100,150 L100,195 M88,142 L65,190 M112,142 L135,190" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeDasharray="4 4" 
                  className="opacity-60"
                />

                {/* Glomerulus network overlay nodes */}
                <circle cx="70" cy="110" r="4" fill="currentColor" className="animate-ping" style={{ animationDuration: '3s' }} />
                <circle cx="130" cy="110" r="4" fill="currentColor" className="animate-ping" style={{ animationDuration: '4s' }} />
                <circle cx="100" cy="90" r="5" fill="currentColor" className="animate-pulse-slow" />
                <circle cx="100" cy="130" r="3" fill="currentColor" />

                {/* Gradients */}
                <defs>
                  <linearGradient id="kidney-gradient" x1="100" y1="50" x2="100" y2="180" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="currentColor" stopOpacity="0.15" />
                    <stop offset="50%" stopColor="currentColor" stopOpacity="0.08" />
                    <stop offset="100%" stopColor="currentColor" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Status Badge overlay */}
              <div className="absolute bottom-6 flex flex-col items-center">
                <span className="text-[10px] text-foreground/45 uppercase tracking-wider font-mono">Kidney Health State</span>
                <span className="text-xs font-bold text-foreground mt-1">
                  {isImpaired ? 'Impaired Filtration' : isMild ? 'Early Strain' : 'Optimal Capacity'}
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Lab Indicators & AI Insights */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Vitals Summary Card */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* eGFR Metric */}
              <div className="glass p-4 rounded-2xl border-white/5 space-y-1.5">
                <div className="text-[10px] text-foreground/45 font-mono uppercase">Glomerular Filtration (eGFR)</div>
                <div className="text-3xl font-extrabold text-foreground">{egfr}</div>
                <div className="text-[10px] text-foreground/50">mL/min/1.73m²</div>
              </div>

              {/* Creatinine Metric */}
              <div className="glass p-4 rounded-2xl border-white/5 space-y-1.5">
                <div className="text-[10px] text-foreground/45 font-mono uppercase">Serum Creatinine</div>
                <div className="text-3xl font-extrabold text-foreground">{creatinine}</div>
                <div className="text-[10px] text-foreground/50">mg/dL (Clearance rate)</div>
              </div>

              {/* CKD Stage Badge */}
              <div className="glass p-4 rounded-2xl border-white/5 flex flex-col justify-center space-y-1">
                <div className="text-[10px] text-foreground/45 font-mono uppercase">Calculated Stage</div>
                <div className={`mt-1 py-1.5 px-3 text-xs font-bold rounded-xl text-center border uppercase tracking-wider ${getBadgeClass()}`}>
                  {ckdStage.split(' ')[0]} {ckdStage.split(' ')[1] || ''}
                </div>
              </div>
            </div>

            {/* Pathophysiological Correlations */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Diabetes Correlation */}
              <div className="glass p-5 rounded-2xl border-white/5 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-cyan-600 dark:text-cyan-400 font-mono uppercase">
                  <RefreshCw className="w-4 h-4 animate-spin-slow" />
                  <span>Glycemic Impact</span>
                </div>
                <p className="text-xs text-foreground/70 leading-relaxed">
                  {diabetesCorrelation}
                </p>
              </div>

              {/* BP Impact */}
              <div className="glass p-5 rounded-2xl border-white/5 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-purple-600 dark:text-purple-400 font-mono uppercase">
                  <HeartHandshake className="w-4 h-4" />
                  <span>Vascular Pressure</span>
                </div>
                <p className="text-xs text-foreground/70 leading-relaxed">
                  {bpImpact}
                </p>
              </div>
            </div>

            {/* AI Insights Bubble */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-5 rounded-2xl glass border-primary/30 bg-gradient-to-r from-primary/5 to-cyan-500/5 relative overflow-hidden"
            >
              {/* Decorative sparkles */}
              <div className="absolute top-3 right-3 text-primary opacity-30 animate-pulse-slow">
                <Sparkles className="w-5 h-5" />
              </div>
              
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                  <Activity className="w-4.5 h-4.5" />
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-bold text-foreground flex items-center gap-1.5 uppercase font-mono tracking-wider">
                    <span>Clinical AI Engine Diagnostics</span>
                  </div>
                  <p className="text-xs text-foreground/80 font-medium leading-relaxed">
                    &ldquo;{aiInsights}&rdquo;
                  </p>
                </div>
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
