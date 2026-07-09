'use client';
/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { useState, useEffect } from 'react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Calendar, TrendingUp, Heart, Activity, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';
import { ReportData } from '../data/reports';

interface ProgressTrackingProps {
  report: ReportData;
}

type MetricType = 'bp' | 'glucose' | 'egfr' | 'heart';
type TimeframeType = 'weekly' | 'monthly' | 'yearly';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass p-3 rounded-xl border-white/5 text-[11px] font-medium shadow-xl space-y-1">
        <div className="text-foreground/45 font-semibold font-mono uppercase">{label}</div>
        {payload.map((pld: any) => (
          <div key={pld.name} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: pld.stroke || pld.fill }} />
            <span className="text-foreground/75 font-semibold">{pld.name}:</span>
            <span className="text-foreground font-extrabold">{pld.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function ProgressTracking({ report }: ProgressTrackingProps) {
  const [activeMetric, setActiveMetric] = useState<MetricType>('bp');
  const [activeTimeframe, setActiveTimeframe] = useState<TimeframeType>('weekly');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const progressData = report.progress[activeTimeframe];

  const metrics = [
    { id: 'bp', label: 'Blood Pressure', icon: Activity, color: '#2563eb' },
    { id: 'glucose', label: 'Blood Sugar', icon: ShieldAlert, color: '#f97316' },
    { id: 'egfr', label: 'Kidney Function', icon: TrendingUp, color: '#06b6d4' },
    { id: 'heart', label: 'Heart Health Score', icon: Heart, color: '#ef4444' }
  ];

  const timeframes = [
    { id: 'weekly', label: 'Weekly' },
    { id: 'monthly', label: 'Monthly' },
    { id: 'yearly', label: 'Yearly' }
  ];

  const getChartConfig = () => {
    switch (activeMetric) {
      case 'bp':
        return {
          title: 'Blood Pressure Tracking',
          yDomain: [60, 180],
          targetLineY: 120,
          targetLabel: 'Systolic Target (<120)'
        };
      case 'glucose':
        return {
          title: 'Fasting Glucose Tracking',
          yDomain: [70, 160],
          targetLineY: 100,
          targetLabel: 'Normal Threshold (<100)'
        };
      case 'egfr':
        return {
          title: 'Glomerular Filtration Rate (eGFR)',
          yDomain: [30, 120],
          targetLineY: 60,
          targetLabel: 'Stage 3 CKD Bound (60)'
        };
      case 'heart':
        return {
          title: 'Heart Health score index',
          yDomain: [40, 100],
          targetLineY: 85,
          targetLabel: 'Excellent Score (>85)'
        };
    }
  };

  const config = getChartConfig();

  return (
    <section id="progress" className="py-20 relative overflow-hidden bg-foreground/[0.01]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">Clinical Trends</h2>
          <p className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Biometric Progress Tracking
          </p>
          <p className="text-base text-foreground/60">
            Compare daily, monthly, or yearly medical trajectories. Track how recommendations translate to physical biomarkers.
          </p>
        </div>

        {/* Dashboard Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Metric Selector */}
          <div className="lg:col-span-3 flex flex-col gap-3 justify-center">
            <div className="text-xs font-bold text-foreground/40 font-mono uppercase tracking-wider mb-2 pl-2">Select Biomarker</div>
            {metrics.map((m) => {
              const Icon = m.icon;
              const isSelected = activeMetric === m.id;
              
              return (
                <button
                  key={m.id}
                  onClick={() => setActiveMetric(m.id as MetricType)}
                  className={`w-full p-4 rounded-2xl glass text-left flex items-center gap-3 transition-all cursor-pointer ${
                    isSelected 
                      ? 'border-primary/30 bg-primary/[0.03] shadow-md' 
                      : 'hover:bg-foreground/[0.02] border-white/5'
                  }`}
                >
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                    isSelected ? 'bg-primary/10 text-primary' : 'bg-foreground/[0.04] text-foreground/60'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-foreground">{m.label}</div>
                    <div className="text-[10px] text-foreground/45 mt-0.5">
                      {m.id === 'bp' && `${report.indicators.bloodPressure.systolic}/${report.indicators.bloodPressure.diastolic} mmHg`}
                      {m.id === 'glucose' && `${report.indicators.glucose.current} mg/dL`}
                      {m.id === 'egfr' && `${report.kidneyAnalysis.egfr} eGFR`}
                      {m.id === 'heart' && `${report.dashboard.healthScore} Score`}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Interactive Recharts Canvas */}
          <div className="lg:col-span-9 glass rounded-3xl border-white/5 p-6 flex flex-col justify-between min-h-[450px]">
            {/* Chart Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
              <div>
                <h3 className="text-lg font-bold text-foreground">{config.title}</h3>
                <p className="text-xs text-foreground/50">Baseline comparison under ongoing treatment path</p>
              </div>

              {/* Timeframe Toggles */}
              <div className="flex p-1 rounded-xl bg-foreground/[0.03] border border-card-border">
                {timeframes.map((tf) => (
                  <button
                    key={tf.id}
                    onClick={() => setActiveTimeframe(tf.id as TimeframeType)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      activeTimeframe === tf.id
                        ? 'bg-background text-foreground shadow-sm'
                        : 'text-foreground/60 hover:text-foreground'
                    }`}
                  >
                    {tf.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Recharts Canvas */}
            <div className="flex-1 w-full min-h-[280px]">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  {activeMetric === 'bp' ? (
                    <LineChart data={progressData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--card-border)" />
                      <XAxis dataKey="label" stroke="rgba(156, 163, 175, 0.5)" style={{ fontSize: '10px', fontFamily: 'monospace' }} />
                      <YAxis domain={config.yDomain} stroke="rgba(156, 163, 175, 0.5)" style={{ fontSize: '10px', fontFamily: 'monospace' }} />
                      <Tooltip content={<CustomTooltip />} />
                      
                      <ReferenceLine y={config.targetLineY} stroke="#dc2626" strokeDasharray="4 4" label={{ value: config.targetLabel, fill: '#dc2626', fontSize: 9, position: 'insideBottomRight' }} />
                      <ReferenceLine y={80} stroke="#16a34a" strokeDasharray="4 4" label={{ value: 'Diastolic Target (<80)', fill: '#16a34a', fontSize: 9, position: 'insideTopRight' }} />
                      
                      <Line type="monotone" name="Systolic BP" dataKey="bpSystolic" stroke="#3b82f6" strokeWidth={3} activeDot={{ r: 6 }} />
                      <Line type="monotone" name="Diastolic BP" dataKey="bpDiastolic" stroke="#a78bfa" strokeWidth={2.5} />
                    </LineChart>
                  ) : activeMetric === 'glucose' ? (
                    <AreaChart data={progressData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorGlucose" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#f97316" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="#f97316" stopOpacity={0.0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--card-border)" />
                      <XAxis dataKey="label" stroke="rgba(156, 163, 175, 0.5)" style={{ fontSize: '10px', fontFamily: 'monospace' }} />
                      <YAxis domain={config.yDomain} stroke="rgba(156, 163, 175, 0.5)" style={{ fontSize: '10px', fontFamily: 'monospace' }} />
                      <Tooltip content={<CustomTooltip />} />
                      
                      <ReferenceLine y={config.targetLineY} stroke="#dc2626" strokeDasharray="4 4" label={{ value: config.targetLabel, fill: '#dc2626', fontSize: 9, position: 'insideBottomRight' }} />
                      
                      <Area type="monotone" name="Fasting Glucose" dataKey="glucose" stroke="#f97316" fillOpacity={1} fill="url(#colorGlucose)" strokeWidth={3} activeDot={{ r: 6 }} />
                    </AreaChart>
                  ) : activeMetric === 'egfr' ? (
                    <AreaChart data={progressData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorEgfr" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--card-border)" />
                      <XAxis dataKey="label" stroke="rgba(156, 163, 175, 0.5)" style={{ fontSize: '10px', fontFamily: 'monospace' }} />
                      <YAxis domain={config.yDomain} stroke="rgba(156, 163, 175, 0.5)" style={{ fontSize: '10px', fontFamily: 'monospace' }} />
                      <Tooltip content={<CustomTooltip />} />
                      
                      <ReferenceLine y={config.targetLineY} stroke="#ef4444" strokeDasharray="4 4" label={{ value: config.targetLabel, fill: '#ef4444', fontSize: 9, position: 'insideBottomRight' }} />
                      <ReferenceLine y={90} stroke="#22c55e" strokeDasharray="4 4" label={{ value: 'Optimal (>90)', fill: '#22c55e', fontSize: 9, position: 'insideTopRight' }} />
                      
                      <Area type="monotone" name="eGFR Filtration Rate" dataKey="egfr" stroke="#06b6d4" fillOpacity={1} fill="url(#colorEgfr)" strokeWidth={3} activeDot={{ r: 6 }} />
                    </AreaChart>
                  ) : (
                    <LineChart data={progressData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--card-border)" />
                      <XAxis dataKey="label" stroke="rgba(156, 163, 175, 0.5)" style={{ fontSize: '10px', fontFamily: 'monospace' }} />
                      <YAxis domain={config.yDomain} stroke="rgba(156, 163, 175, 0.5)" style={{ fontSize: '10px', fontFamily: 'monospace' }} />
                      <Tooltip content={<CustomTooltip />} />
                      
                      <ReferenceLine y={config.targetLineY} stroke="#22c55e" strokeDasharray="4 4" label={{ value: config.targetLabel, fill: '#22c55e', fontSize: 9, position: 'insideBottomRight' }} />
                      
                      <Line type="monotone" name="Heart Score" dataKey="heartScore" stroke="#ef4444" strokeWidth={3} activeDot={{ r: 6 }} />
                    </LineChart>
                  )}
                </ResponsiveContainer>
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-xs text-foreground/40 font-mono">LOADING VISUALIZATION...</div>
                </div>
              )}
            </div>

            {/* Recovery Timeline Note */}
            <div className="border-t border-card-border/80 pt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs text-foreground/50 mt-4">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-primary" />
                <span>Standard compliance: daily measurements at 08:00 AM.</span>
              </div>
              <div className="font-semibold text-primary">
                Estimated Recovery: 6 - 8 Weeks to target baseline.
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
