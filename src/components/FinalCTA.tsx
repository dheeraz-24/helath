'use client';

import React from 'react';
import { Upload, Calendar, BrainCircuit } from 'lucide-react';
import { motion } from 'framer-motion';

interface FinalCTAProps {
  onUploadClick: () => void;
  onBookDemo: () => void;
}

export default function FinalCTA({ onUploadClick, onBookDemo }: FinalCTAProps) {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Decorative colored lights */}
      <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-cyan-500/5 to-purple-500/5 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-80 h-80 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 relative">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass p-10 sm:p-16 rounded-3xl border-white/10 text-center space-y-8 bg-gradient-to-tr from-card via-card to-primary/5 shadow-2xl relative overflow-hidden"
        >
          {/* Subtle background graphics */}
          <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-purple-500/5 blur-2xl pointer-events-none" />

          {/* Tagline */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider">
            <BrainCircuit className="w-3.5 h-3.5" />
            <span>Secure & Private Analysis</span>
          </div>

          {/* Headline */}
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            Ready to Turn Medical Reports into{' '}
            <span className="bg-gradient-to-r from-primary via-cyan-500 to-purple-500 bg-clip-text text-transparent">
              Actionable Insights?
            </span>
          </h3>

          {/* Subheading */}
          <p className="max-w-xl text-sm sm:text-base text-foreground/60 mx-auto leading-relaxed">
            Join thousands of patients who use Health Intelligence Platform to monitor kidney filtering capacity, track blood sugar trends, and maintain arterial pressure balance.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <button
              onClick={onUploadClick}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-white rounded-2xl bg-gradient-to-r from-primary via-blue-600 to-cyan-500 hover:opacity-95 shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 active:scale-98 transition-all"
            >
              <Upload className="w-5 h-5" />
              <span>Upload Report</span>
            </button>
            <button
              onClick={onBookDemo}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-foreground bg-card border border-card-border hover:bg-foreground/[0.03] rounded-2xl shadow-sm hover:shadow active:scale-98 transition-all glass-interactive"
            >
              <Calendar className="w-5 h-5 text-primary" />
              <span>Book Expert Consultation</span>
            </button>
          </div>

          <div className="text-[10px] text-foreground/40 font-mono pt-4 border-t border-card-border/80">
            COMPLIANT WITH HIPAA, GDPR, AND SOC2 SPECIFICATIONS
          </div>

        </motion.div>
      </div>
    </section>
  );
}
