'use client';

import React from 'react';
import { Upload, Play, Shield, Activity, BarChart3, BrainCircuit, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeroSectionProps {
  onUploadClick: () => void;
  onViewDemo: () => void;
}

export default function HeroSection({ onUploadClick, onViewDemo }: HeroSectionProps) {
  return (
    <section id="hero" className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center pt-8 pb-16 overflow-hidden bg-grid">
      {/* Decorative blurred background shapes */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full bg-primary/10 blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl animate-pulse-slow" style={{ animationDelay: '-3s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-cyan-500/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text content */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left space-y-8">
            {/* Tagline */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider"
            >
              <BrainCircuit className="w-3.5 h-3.5" />
              <span>Next-Gen Clinical Engine</span>
            </motion.div>

            {/* Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight"
            >
              Transform Diagnostic Data into{' '}
              <span className="bg-gradient-to-r from-primary via-cyan-500 to-purple-600 bg-clip-text text-transparent">
                Personalized Intelligence
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-xl text-lg text-foreground/70 leading-relaxed"
            >
              Upload clinical medical reports and receive immediate AI-powered insights for kidney function, cardiovascular risk, glycemic health, respiration benchmarks, and clinically correlated lifestyle pathways.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <button
                onClick={onUploadClick}
                className="flex items-center justify-center gap-2.5 px-7 py-4 text-base font-semibold text-white rounded-2xl bg-gradient-to-r from-primary via-blue-600 to-cyan-500 hover:opacity-95 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 active:scale-98 transition-all"
              >
                <Upload className="w-5 h-5" />
                <span>Upload Report</span>
              </button>
              <button
                onClick={onViewDemo}
                className="flex items-center justify-center gap-2.5 px-7 py-4 text-base font-semibold text-foreground bg-card border border-card-border hover:bg-foreground/[0.03] rounded-2xl shadow-sm hover:shadow active:scale-98 transition-all glass-interactive"
              >
                <Play className="w-5 h-5 text-primary" />
                <span>View Live Demo</span>
              </button>
            </motion.div>

            {/* Credential row */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 pt-4 border-t border-card-border/50 w-full"
            >
              <div className="flex items-center gap-1.5 text-xs text-foreground/50">
                <Shield className="w-4 h-4 text-success-glow" />
                <span>HIPAA Compliant Data Handling</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-foreground/50">
                <CheckCircle2 className="w-4 h-4 text-success-glow" />
                <span>Secure 256-Bit SSL Encryption</span>
              </div>
            </motion.div>
          </div>

          {/* Hero Illustration (Interactive Dashboard Mockup) */}
          <div className="lg:col-span-6 w-full flex justify-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-[500px] aspect-[4/3] rounded-3xl glass p-5 shadow-2xl flex flex-col justify-between overflow-hidden group border-white/10"
            >
              {/* Radial gradient overlay */}
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-cyan-500/10 blur-xl group-hover:bg-cyan-500/20 transition-colors" />
              
              {/* Scan-line animation */}
              <motion.div 
                className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent z-20 pointer-events-none"
                animate={{ top: ['0%', '100%', '0%'] }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              />

              {/* Mockup Header */}
              <div className="flex items-center justify-between pb-3 border-b border-card-border">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="px-3 py-1 rounded-full bg-foreground/[0.04] text-[10px] font-mono text-foreground/60 border border-card-border">
                  analysis_session_9381.pdf
                </div>
              </div>

              {/* Mockup Body Content */}
              <div className="flex-1 grid grid-cols-12 gap-3 py-3">
                {/* Left Side Info */}
                <div className="col-span-8 space-y-3">
                  {/* Patient Info Card */}
                  <div className="p-3 rounded-2xl bg-foreground/[0.02] border border-card-border">
                    <div className="text-[10px] text-foreground/40 font-mono">PATIENT IDENTIFIER</div>
                    <div className="text-sm font-bold text-foreground">John Doe, 58M</div>
                    <div className="mt-1.5 h-1.5 w-3/4 rounded-full bg-foreground/[0.05] overflow-hidden">
                      <motion.div 
                        className="h-full bg-gradient-to-r from-primary to-cyan-500"
                        initial={{ width: 0 }}
                        animate={{ width: '85%' }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                      />
                    </div>
                  </div>

                  {/* Diagnoses Panel */}
                  <div className="p-3 rounded-2xl bg-foreground/[0.02] border border-card-border flex items-center justify-between gap-3">
                    <div className="flex-1 space-y-1">
                      <div className="text-[10px] text-foreground/40 font-mono">AI CLINICAL ASSISTANCE</div>
                      <div className="text-xs font-semibold text-foreground">Extracting Kidney Indicators...</div>
                      <div className="text-[10px] text-foreground/50">eGFR values analyzed at 44 mL/min</div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
                      <BrainCircuit className="w-4 h-4 animate-pulse-slow" />
                    </div>
                  </div>
                </div>

                {/* Right Side Stats */}
                <div className="col-span-4 flex flex-col justify-between gap-3">
                  {/* Health Score */}
                  <div className="flex-1 p-3 rounded-2xl bg-foreground/[0.02] border border-card-border flex flex-col items-center justify-center text-center">
                    <div className="text-[9px] text-foreground/40 font-mono uppercase">Health Score</div>
                    <motion.div 
                      className="text-2xl font-extrabold text-cyan-500"
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', delay: 0.6 }}
                    >
                      82
                    </motion.div>
                    <div className="text-[8px] text-success-glow font-bold mt-1 bg-success-glow/10 px-1.5 py-0.5 rounded-full">
                      +4.2% Trend
                    </div>
                  </div>

                  {/* Indicator Box */}
                  <div className="p-3 rounded-2xl bg-foreground/[0.02] border border-card-border">
                    <div className="flex items-center gap-1.5 text-[9px] text-foreground/40 font-mono uppercase">
                      <Activity className="w-3 h-3 text-red-500" />
                      <span>BP Vital</span>
                    </div>
                    <div className="text-sm font-extrabold text-foreground mt-1">128/82</div>
                    <div className="text-[8px] text-foreground/50">Optimal Range</div>
                  </div>
                </div>
              </div>

              {/* Mockup Footer (Realtime ECG signal) */}
              <div className="border-t border-card-border/80 pt-3 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs text-foreground/60 font-semibold">
                  <BarChart3 className="w-4 h-4 text-primary" />
                  <span>Real-time Clinical Correlation</span>
                </div>
                {/* SVG ECG Signal */}
                <svg className="w-24 h-6 text-primary" viewBox="0 0 100 30" fill="none">
                  <path
                    d="M0,15 L30,15 L35,5 L40,25 L45,12 L50,15 L70,15 L73,2 L76,28 L79,10 L82,15 L100,15"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Floating badges around the dashboard */}
              <motion.div 
                className="absolute -top-3 -left-3 glass p-2 rounded-xl border-primary/20 flex items-center gap-2 shadow-lg animate-float"
                style={{ animationDelay: '1s' }}
              >
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-[10px] font-bold text-foreground/80">Creatinine OK</span>
              </motion.div>

              <motion.div 
                className="absolute -bottom-3 -right-3 glass p-2 rounded-xl border-purple-500/20 flex items-center gap-2 shadow-lg animate-float"
                style={{ animationDelay: '2.5s' }}
              >
                <div className="w-2.5 h-2.5 rounded-full bg-purple-500" />
                <span className="text-[10px] font-bold text-foreground/80">eGFR stage calculated</span>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
