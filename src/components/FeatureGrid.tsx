'use client';

import React from 'react';
import { 
  BrainCircuit, ShieldCheck, Activity, LineChart, 
  Sparkles, Heart, Wind, Shield, Zap 
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function FeatureGrid() {
  const features = [
    {
      title: 'AI Report Analysis',
      description: 'NLP and OCR models scan raw laboratory sheets to extract text and structure vitals automatically.',
      icon: BrainCircuit,
      color: 'text-primary',
      bg: 'bg-primary/10'
    },
    {
      title: 'Renal & Kidney Monitoring',
      description: 'Tracks creatinine clearance, calculates eGFR stages, and runs CKD risk assessment checks.',
      icon: Sparkles,
      color: 'text-cyan-glow',
      bg: 'bg-cyan-glow/10'
    },
    {
      title: 'Diabetes Risk Prediction',
      description: 'Analyzes HbA1c, fasting glucose levels, and microvascular filtration loads to flag early insulin resistance.',
      icon: Activity,
      color: 'text-warning-glow',
      bg: 'bg-warning-glow/10'
    },
    {
      title: 'Cardiovascular Intelligence',
      description: 'Calculates 5-10 year ASCVD risk scores using systolic/diastolic blood pressure and arterial stiffness checks.',
      icon: Heart,
      color: 'text-danger-glow',
      bg: 'bg-danger-glow/10'
    },
    {
      title: 'Lung Health Analysis',
      description: 'Maps blood oxygen saturation (SpO₂) and respiration metrics to track oxygen absorption rates.',
      icon: Wind,
      color: 'text-blue-500',
      bg: 'bg-blue-500/10'
    },
    {
      title: 'Personalized Care Plans',
      description: 'Synthesizes active clinical guidelines to create customized diet limits, exercise schedules, and pill timings.',
      icon: ShieldCheck,
      color: 'text-success-glow',
      bg: 'bg-success-glow/10'
    },
    {
      title: 'Biometric Progress Tracking',
      description: 'Generates trend charts and baseline comparison graphs over weekly, monthly, and yearly timeframes.',
      icon: LineChart,
      color: 'text-purple-glow',
      bg: 'bg-purple-glow/10'
    },
    {
      title: 'Secure HIPAA Storage',
      description: 'AES-256 bit encryption ensures patient records remain confidential and secure in our cloud architecture.',
      icon: Shield,
      color: 'text-indigo-500',
      bg: 'bg-indigo-500/10'
    },
    {
      title: 'Real-time Processing',
      description: 'Clinical reports are parsed and translated into actionable insights in under 5 seconds.',
      icon: Zap,
      color: 'text-amber-500',
      bg: 'bg-amber-500/10'
    }
  ];

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 15 } }
  };

  return (
    <section className="py-20 relative overflow-hidden bg-foreground/[0.01]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">Core Advantages</h2>
          <p className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Advanced Clinical Intelligence
          </p>
          <p className="text-base text-foreground/60">
            Engineered to deliver precision medical reporting, secure record containment, and integrated physiological models.
          </p>
        </div>

        {/* Feature Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            
            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                className="glass glass-interactive p-6 rounded-2xl border-white/5 flex flex-col justify-between h-[230px]"
              >
                <div className="space-y-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${feature.bg} ${feature.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  
                  <h3 className="text-lg font-bold text-foreground">{feature.title}</h3>
                  <p className="text-xs text-foreground/60 leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                <div className="text-[10px] text-foreground/35 font-mono uppercase tracking-wider">
                  CLINICAL INTEGRITY MET
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
