'use client';

import React from 'react';
import { Activity, TrendingUp, TrendingDown, ArrowRight, Wind, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { ReportData } from '../data/reports';

interface KeyHealthIndicatorsProps {
  report: ReportData;
}

export default function KeyHealthIndicators({ report }: KeyHealthIndicatorsProps) {
  const { glucose, bloodPressure, lungFunction } = report.indicators;

  // Determine status color classes
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Normal':
        return 'text-success-glow bg-success-glow/10 border-success-glow/20';
      case 'Prediabetes':
      case 'Elevated':
      case 'Stage 1 Hypertension':
      case 'Mild Hypoxia':
        return 'text-warning-glow bg-warning-glow/10 border-warning-glow/20';
      case 'Stage 2 Hypertension':
      case 'Critical':
      case 'Hypoxia':
      case 'Crisis':
        return 'text-danger-glow bg-danger-glow/10 border-danger-glow/20';
      default:
        return 'text-foreground/60 bg-foreground/5 border-card-border';
    }
  };

  const getDialColor = (status: string) => {
    switch (status) {
      case 'Normal': return '#16a34a';
      case 'Prediabetes':
      case 'Elevated':
      case 'Stage 1 Hypertension':
      case 'Mild Hypoxia': return '#ea580c';
      case 'Stage 2 Hypertension':
      case 'Critical':
      case 'Hypoxia':
      case 'Crisis': return '#dc2626';
      default: return '#2563eb';
    }
  };

  // Sparkline data helper
  const getSparklinePoints = (history: { value?: number; systolic?: number }[]) => {
    const values = history.map(h => h.value ?? h.systolic ?? 0);
    const min = Math.min(...values) - 5;
    const max = Math.max(...values) + 5;
    const range = max - min;
    const height = 40;
    const width = 140;
    
    return values.map((val, idx) => {
      const x = (idx / (values.length - 1)) * width;
      const y = height - ((val - min) / range) * height;
      return `${x},${y}`;
    }).join(' ');
  };

  return (
    <section id="indicators" className="py-20 bg-foreground/[0.01]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">Core Vitals</h2>
          <p className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Key Health Indicators
          </p>
          <p className="text-base text-foreground/60">
            Real-time biometric insights parsed from uploaded reports. Compare levels, trend patterns, and clinical risks.
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Blood Glucose */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass p-6 rounded-2xl border-white/5 flex flex-col justify-between h-[280px] hover:shadow-lg transition-shadow"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-foreground/45 uppercase tracking-wider font-mono">Blood Glucose</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getStatusColor(glucose.status)}`}>
                  {glucose.status}
                </span>
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-foreground">{glucose.current}</span>
                <span className="text-xs text-foreground/50 font-medium">mg/dL</span>
              </div>
              <div className="mt-1 flex items-center gap-1 text-[11px] font-semibold">
                {glucose.trend === 'up' && (
                  <>
                    <TrendingUp className="w-3.5 h-3.5 text-danger-glow" />
                    <span className="text-danger-glow">Fasting trend rising</span>
                  </>
                )}
                {glucose.trend === 'down' && (
                  <>
                    <TrendingDown className="w-3.5 h-3.5 text-success-glow" />
                    <span className="text-success-glow">Fasting trend stabilizing</span>
                  </>
                )}
                {glucose.trend === 'stable' && (
                  <>
                    <Activity className="w-3.5 h-3.5 text-primary" />
                    <span className="text-primary">Fasting levels stable</span>
                  </>
                )}
              </div>
            </div>

            {/* Sparkline Chart */}
            <div className="flex items-end justify-between pt-6 border-t border-card-border/80">
              <div className="text-xs text-foreground/50 space-y-1">
                <div>6-Month Trend</div>
                <div className="font-semibold text-foreground">Fasting Glycemia</div>
              </div>
              <svg className="w-36 h-10 text-primary overflow-visible" viewBox="0 0 140 40">
                <polyline
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={getSparklinePoints(glucose.history)}
                />
                {/* Glow effect on sparkline */}
                <polyline
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="opacity-15 blur-sm"
                  points={getSparklinePoints(glucose.history)}
                />
              </svg>
            </div>
          </motion.div>

          {/* Card 2: Blood Pressure */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass p-6 rounded-2xl border-white/5 flex flex-col justify-between h-[280px] hover:shadow-lg transition-shadow"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-foreground/45 uppercase tracking-wider font-mono">Blood Pressure</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getStatusColor(bloodPressure.riskLevel)}`}>
                  {bloodPressure.riskLevel}
                </span>
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-foreground">
                  {bloodPressure.systolic}
                  <span className="text-2xl font-light text-foreground/30 mx-1">/</span>
                  {bloodPressure.diastolic}
                </span>
                <span className="text-xs text-foreground/50 font-medium">mmHg</span>
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-[11px] text-foreground/60">
                <AlertCircle className="w-3.5 h-3.5 text-foreground/40" />
                <span>Target: &lt; 120/80 mmHg</span>
              </div>
            </div>

            {/* Circular Needle Gauge */}
            <div className="flex items-center justify-between pt-6 border-t border-card-border/80">
              <div className="text-xs text-foreground/50 space-y-1">
                <div>Systolic Gauge</div>
                <div className="font-semibold text-foreground">Hypertension Index</div>
              </div>
              
              {/* Semi-circular meter */}
              <div className="relative w-16 h-10 flex items-center justify-center overflow-hidden">
                <svg className="w-16 h-16 absolute -bottom-6 rotate-[135deg]" viewBox="0 0 36 36">
                  {/* Background Track */}
                  <path
                    className="text-foreground/5"
                    strokeWidth="3.5"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  {/* Gauge Fill */}
                  <path
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    stroke={getDialColor(bloodPressure.riskLevel)}
                    strokeDasharray={`${Math.min(100, Math.max(20, ((bloodPressure.systolic - 90) / 90) * 100))}, 100`}
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="text-xs font-bold text-foreground mt-4">{bloodPressure.systolic}</div>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Lung Function */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass p-6 rounded-2xl border-white/5 flex flex-col justify-between h-[280px] hover:shadow-lg transition-shadow"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-foreground/45 uppercase tracking-wider font-mono">Lung Function</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getStatusColor(lungFunction.status)}`}>
                  {lungFunction.status}
                </span>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div className="space-y-0.5">
                  <div className="text-[10px] text-foreground/40 font-semibold uppercase">OXYGEN SATURATION</div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-foreground">{lungFunction.spo2}%</span>
                    <span className="text-[10px] text-foreground/45">SpO₂</span>
                  </div>
                </div>
                <div className="w-px h-10 bg-card-border" />
                <div className="space-y-0.5 pl-4">
                  <div className="text-[10px] text-foreground/40 font-semibold uppercase">RESPIRATORY RATE</div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-foreground">{lungFunction.respRate}</span>
                    <span className="text-[10px] text-foreground/45">BPM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Pulmonary Ring Meter */}
            <div className="flex items-center justify-between pt-6 border-t border-card-border/80">
              <div className="text-xs text-foreground/50 space-y-1">
                <div className="flex items-center gap-1">
                  <Wind className="w-3.5 h-3.5 text-primary" />
                  <span>Pulmonary Status</span>
                </div>
                <div className="font-semibold text-foreground">Respiration Profile</div>
              </div>
              
              {/* Circular gauge */}
              <div className="relative w-12 h-12 flex items-center justify-center">
                <svg className="w-12 h-12 rotate-[-90deg]" viewBox="0 0 36 36">
                  <path
                    className="text-foreground/5"
                    strokeWidth="3.5"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    stroke="#0891b2"
                    strokeDasharray={`${lungFunction.spo2}, 100`}
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute text-[10px] font-bold text-foreground">{lungFunction.spo2}%</div>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
