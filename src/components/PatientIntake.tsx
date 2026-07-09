'use client';

import React, { useRef, useState } from 'react';
import { Upload, Brain, FileText, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface PatientIntakeProps {
  onReportSelect: (type: 'default' | 'kidney' | 'cardio') => void;
  isParsing: boolean;
  setIsParsing: (parsing: boolean) => void;
  activeReportId: string;
}

export default function PatientIntake({ onReportSelect, isParsing, setIsParsing, activeReportId }: PatientIntakeProps) {
  const [dragActive, setDragActive] = useState(false);
  const [parseStep, setParseStep] = useState(0);
  const [fileName, setFileName] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const parseSteps = [
    'Scanning document structure...',
    'Extracting vitals & lab data (creatinine, blood glucose)...',
    'Running multi-system clinical correlation engine...',
    'Generating baseline profile & care recommendations...'
  ];

  const simulateParsing = (selectedType: 'kidney' | 'cardio') => {
    setIsParsing(true);
    setParseStep(0);
    
    const interval = setInterval(() => {
      setParseStep((prev) => {
        if (prev < parseSteps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          setTimeout(() => {
            setIsParsing(false);
            onReportSelect(selectedType);
            // Scroll to indicators section
            const target = document.getElementById('indicators');
            if (target) {
              target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }, 800);
          return prev;
        }
      });
    }, 1200);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setFileName(file.name);
      // Simulate kidney report load for any random drop
      simulateParsing('kidney');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFileName(file.name);
      // Simulate cardio report load for random selection
      simulateParsing('cardio');
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 15 } }
  };

  return (
    <section id="intake" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">Intake Stage</h2>
          <p className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Digital Patient Intake
          </p>
          <p className="text-base text-foreground/60">
            A secure, automated onboarding sequence that ingests raw clinical documentation and maps it to patient indicators.
          </p>
        </div>

        {/* 3 Steps Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {/* Card 1: Upload Reports */}
          <motion.div variants={cardVariants} className="glass p-6 rounded-2xl border-white/5 flex flex-col justify-between h-[360px] relative overflow-hidden group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">1. Upload Reports</h3>
              <p className="text-sm text-foreground/60 leading-relaxed">
                Securely drop laboratory blood sheets, urine panels, medical history profiles, or radiology insights.
              </p>
            </div>

            {/* Interactive Upload Box */}
            <div 
              className={`mt-4 border-2 border-dashed rounded-xl p-4 text-center transition-all ${
                dragActive ? 'border-primary bg-primary/5' : 'border-card-border hover:border-primary/45'
              }`}
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
            >
              <input 
                ref={fileInputRef}
                type="file" 
                className="hidden" 
                accept=".pdf,.png,.jpg,.jpeg,.txt"
                onChange={handleFileChange}
              />
              
              <AnimatePresence mode="wait">
                {isParsing ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-2 space-y-2"
                  >
                    <Loader2 className="w-6 h-6 text-primary animate-spin" />
                    <span className="text-xs font-semibold text-foreground/70">Processing File...</span>
                  </motion.div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={triggerFileInput}
                    className="cursor-pointer py-2 space-y-1.5"
                  >
                    <Upload className="w-6 h-6 mx-auto text-foreground/40 group-hover:text-primary transition-colors" />
                    <p className="text-xs font-medium text-foreground/75">
                      Drag file or <span className="text-primary underline">browse</span>
                    </p>
                    <p className="text-[10px] text-foreground/45">PDF, PNG, JPG up to 10MB</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Card 2: AI Data Parsing */}
          <motion.div variants={cardVariants} className="glass p-6 rounded-2xl border-white/5 flex flex-col justify-between h-[360px] relative overflow-hidden">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
                <Brain className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">2. AI Data Parsing</h3>
              <p className="text-sm text-foreground/60 leading-relaxed">
                The optical character recognition (OCR) and semantic NLP modules automatically extract vital metrics.
              </p>
            </div>

            {/* Simulated Parsing Details */}
            <div className="mt-4 p-4 rounded-xl bg-foreground/[0.02] border border-card-border h-[130px] flex flex-col justify-center">
              {isParsing ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 text-cyan-500 animate-spin flex-shrink-0" />
                    <span className="text-[11px] font-semibold text-cyan-600 dark:text-cyan-400 font-mono uppercase tracking-wider">AI Parsing Active</span>
                  </div>
                  <p className="text-xs text-foreground/80 font-medium h-8 line-clamp-2">
                    {parseSteps[parseStep]}
                  </p>
                  <div className="w-full h-1 bg-foreground/[0.05] rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-cyan-500"
                      initial={{ width: '0%' }}
                      animate={{ width: `${((parseStep + 1) / parseSteps.length) * 100}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs text-foreground/45 font-mono">
                    STATUS: READY
                  </div>
                  <div className="text-xs space-y-1.5">
                    <div className="flex items-center gap-2 text-foreground/75">
                      <CheckCircle2 className="w-3.5 h-3.5 text-success-glow flex-shrink-0" />
                      <span>Demographics mapped</span>
                    </div>
                    <div className="flex items-center gap-2 text-foreground/75">
                      <CheckCircle2 className="w-3.5 h-3.5 text-success-glow flex-shrink-0" />
                      <span>Creatinine, eGFR, Glucose, BP metrics extracted</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Card 3: Clinical Baseline */}
          <motion.div variants={cardVariants} className="glass p-6 rounded-2xl border-white/5 flex flex-col justify-between h-[360px] relative overflow-hidden">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-600 dark:text-purple-400">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">3. Clinical Baseline</h3>
              <p className="text-sm text-foreground/60 leading-relaxed">
                Generates a baseline risk profile to track metabolic changes and triggers targeted multi-system warnings.
              </p>
            </div>

            {/* Baseline Preview */}
            <div className="mt-4 p-4 rounded-xl bg-foreground/[0.02] border border-card-border h-[130px] flex flex-col justify-center">
              <div className="text-[10px] text-foreground/40 font-mono uppercase">Current Active Baseline</div>
              <div className="text-sm font-bold text-foreground mt-1 line-clamp-1">
                {activeReportId === 'default' && 'Standard Wellness Baseline'}
                {activeReportId === 'kidney' && 'Stage 3a Chronic Kidney Disease'}
                {activeReportId === 'cardio' && 'High ASCVD Risk Assessment'}
              </div>
              <p className="text-[11px] text-foreground/50 mt-1 line-clamp-2 leading-relaxed">
                {activeReportId === 'default' && 'Normal metabolic and kidney profiles. low-risk benchmarks.'}
                {activeReportId === 'kidney' && 'Reduced glomerular filtration rates with elevated creatinine levels.'}
                {activeReportId === 'cardio' && 'Cardiovascular mechanical stress from Stage 2 blood pressure.'}
              </p>
              <div className="mt-2 text-[10px] text-primary font-semibold flex items-center gap-1">
                <span>View indicators below</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Demo Fast Triggers */}
        <div className="mt-12 text-center">
          <p className="text-xs text-foreground/50 font-medium mb-3 uppercase tracking-wider">Or click a preset sample report to simulate ingestion</p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => simulateParsing('kidney')}
              disabled={isParsing}
              className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                activeReportId === 'kidney' 
                  ? 'bg-primary/10 border-primary text-primary' 
                  : 'bg-card border-card-border text-foreground/80 hover:bg-foreground/[0.03]'
              }`}
            >
              Preset 1: Renal Panel (CKD Stage 3)
            </button>
            <button
              onClick={() => simulateParsing('cardio')}
              disabled={isParsing}
              className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                activeReportId === 'cardio' 
                  ? 'bg-primary/10 border-primary text-primary' 
                  : 'bg-card border-card-border text-foreground/80 hover:bg-foreground/[0.03]'
              }`}
            >
              Preset 2: Cardiac Panel (Hypertension)
            </button>
            <button
              onClick={() => {
                setIsParsing(true);
                setTimeout(() => {
                  setIsParsing(false);
                  onReportSelect('default');
                }, 1000);
              }}
              disabled={isParsing}
              className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                activeReportId === 'default' 
                  ? 'bg-primary/10 border-primary text-primary' 
                  : 'bg-card border-card-border text-foreground/80 hover:bg-foreground/[0.03]'
              }`}
            >
              Preset 3: Healthy Baseline
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
