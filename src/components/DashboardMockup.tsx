'use client';

import React, { useState } from 'react';
import { Activity, Clock, Calendar, CheckSquare, Square, FileText, AlertTriangle, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { ReportData } from '../data/reports';

interface DashboardMockupProps {
  report: ReportData;
}

export default function DashboardMockup({ report }: DashboardMockupProps) {
  const db = report.dashboard;
  
  // Interactive checklist state
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  const toggleCheck = (idx: number) => {
    setCheckedItems(prev => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  // Convert recommendations into 4 simple daily tasks for the checklist
  const getTasks = () => {
    const tasks = [];
    if (report.id === 'default') {
      tasks.push('Complete daily 20-minute morning cardio jog', 'Hydrate: Drink 3 liters of water', 'Take Omega-3 & Vitamin D supplements', 'Practice 10-minute evening mindfulness');
    } else if (report.id === 'kidney') {
      tasks.push('Measure blood pressure (Target < 130/80)', 'Restrict sodium: Under 1,500mg daily limit', 'Avoid all NSAIDs (ibuprofen, naproxen)', 'Drink exactly 2 liters of fluid today');
    } else {
      tasks.push('Perform controlled 30-minute flat walk', 'Check blood pressure in morning and evening', 'Restrict saturated fats and high-cholesterol foods', 'Take Amlodipine 5mg at 8:00 AM');
    }
    return tasks;
  };

  const tasks = getTasks();

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-success-glow';
    if (score >= 70) return 'text-warning-glow';
    return 'text-danger-glow';
  };

  const getAlertIconClass = (type: string) => {
    switch (type) {
      case 'critical': return 'bg-danger-glow/10 text-danger-glow border-danger-glow/20';
      case 'warning': return 'bg-warning-glow/10 text-warning-glow border-warning-glow/20';
      default: return 'bg-primary/10 text-primary border-primary/20';
    }
  };

  return (
    <section id="dashboard" className="py-20 relative overflow-hidden bg-grid">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-purple-glow">Patient Portal</h2>
          <p className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Integrated Patient Dashboard
          </p>
          <p className="text-base text-foreground/60">
            A high-fidelity mockup of the clinical workspace, detailing daily tasks, medications, upcoming schedules, and risk alerts.
          </p>
        </div>

        {/* Dashboard Frame */}
        <div className="glass rounded-3xl border-white/10 shadow-2xl p-6 lg:p-8 space-y-8 bg-background/60">
          
          {/* Dashboard Header Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-card-border">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-success-glow animate-pulse" />
                <span className="text-xs font-bold text-foreground/50 uppercase tracking-wider font-mono">WORKSPACE SECURED (HIPAA)</span>
              </div>
              <h3 className="text-xl font-bold text-foreground">Interactive Medical Console</h3>
            </div>
            
            {/* Metadata Summary */}
            <div className="flex gap-4 text-xs font-medium text-foreground/50 font-mono">
              <div>AGE: <span className="text-foreground font-semibold">{report.patientInfo.age}</span></div>
              <div>GENDER: <span className="text-foreground font-semibold">{report.patientInfo.gender}</span></div>
              <div>COMPILED: <span className="text-foreground font-semibold">{report.patientInfo.date}</span></div>
            </div>
          </div>

          {/* Widgets Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            
            {/* Widget 1: Health Score & Recent PDF log (4 cols) */}
            <div className="md:col-span-4 flex flex-col gap-6">
              
              {/* Score Circle Card */}
              <div className="glass p-6 rounded-2xl border-white/5 flex flex-col items-center text-center justify-center space-y-4">
                <div className="text-xs font-bold text-foreground/45 uppercase tracking-wider font-mono">Overall Health Score</div>
                
                {/* Score Dial */}
                <div className="relative w-32 h-32 flex items-center justify-center">
                  <svg className="w-32 h-32 rotate-[-90deg]" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="15.9155" fill="none" className="text-foreground/5" strokeWidth="3" />
                    <circle 
                      cx="18" 
                      cy="18" 
                      r="15.9155" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="3.2" 
                      strokeDasharray={`${db.healthScore}, 100`} 
                      className={`transition-all duration-1000 ${getScoreColor(db.healthScore)}`} 
                      strokeLinecap="round" 
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-4xl font-extrabold text-foreground">{db.healthScore}</span>
                    <span className="text-[9px] text-foreground/40 font-bold uppercase">Index Rating</span>
                  </div>
                </div>

                <div className="text-[11px] text-foreground/50 leading-relaxed max-w-[200px]">
                  Aggregated biomarker score. Targets: above 85 for normal health clearance.
                </div>
              </div>

              {/* Recent Uploads Log */}
              <div className="glass p-5 rounded-2xl border-white/5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-bold text-foreground/45 uppercase tracking-wider font-mono mb-4">Ingested Documents</div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-2.5 rounded-xl bg-foreground/[0.02] border border-card-border">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-bold text-foreground truncate">{report.name}</div>
                        <div className="text-[9px] text-foreground/45 font-mono">1.2 MB • CLINICAL_OCR_SUCCESS</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="text-[9px] text-foreground/45 font-mono pt-4 border-t border-card-border mt-4">
                  DOC_STORAGE_ID: r_98A31Xm72
                </div>
              </div>

            </div>

            {/* Widget 2: Today's Tasks & Med Checklist (5 cols) */}
            <div className="md:col-span-5 flex flex-col gap-6">
              
              {/* Daily Checklist */}
              <div className="glass p-6 rounded-2xl border-white/5 space-y-4 flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-foreground/45 uppercase tracking-wider font-mono">Today&apos;s Pathways</span>
                  <span className="text-[10px] text-primary font-bold">4 Tasks Assigned</span>
                </div>

                <div className="space-y-3.5">
                  {tasks.map((task, idx) => {
                    const isChecked = !!checkedItems[idx];
                    
                    return (
                      <div 
                        key={idx}
                        onClick={() => toggleCheck(idx)}
                        className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                          isChecked 
                            ? 'bg-success-glow/[0.02] border-success-glow/20 text-foreground/50' 
                            : 'bg-foreground/[0.02] border-card-border text-foreground hover:bg-foreground/[0.04]'
                        }`}
                      >
                        {isChecked ? (
                          <CheckSquare className="w-4.5 h-4.5 text-success-glow flex-shrink-0 mt-0.5" />
                        ) : (
                          <Square className="w-4.5 h-4.5 text-foreground/30 flex-shrink-0 mt-0.5" />
                        )}
                        <span className={`text-xs font-medium leading-tight ${isChecked ? 'line-through' : ''}`}>
                          {task}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Medication Reminders */}
              <div className="glass p-6 rounded-2xl border-white/5 space-y-4">
                <div className="text-xs font-bold text-foreground/45 uppercase tracking-wider font-mono">Clinical Med Reminders</div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {db.medications.length === 0 ? (
                    <div className="col-span-full py-4 text-center text-xs text-foreground/45 font-mono">
                      No prescription medicines indicated.
                    </div>
                  ) : (
                    db.medications.map((med, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-foreground/[0.02] border border-card-border flex items-center justify-between gap-3">
                        <div className="space-y-0.5">
                          <div className="text-xs font-bold text-foreground leading-none">{med.name}</div>
                          <div className="text-[9px] text-foreground/45">{med.dosage}</div>
                        </div>
                        <div className="flex items-center gap-1 text-[9px] font-bold text-primary font-mono uppercase bg-primary/10 px-2 py-0.5 rounded-lg border border-primary/20">
                          <Clock className="w-3 h-3" />
                          <span>{med.time.split(' ')[0]}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>

            {/* Widget 3: Upcoming schedules & Doctor Notes (3 cols) */}
            <div className="md:col-span-3 flex flex-col gap-6">
              
              {/* Doctor's Notes */}
              <div className="glass p-5 rounded-2xl border-white/5 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-bold text-foreground/45 uppercase tracking-wider font-mono">Primary Physician Memo</div>
                  <p className="text-xs text-foreground/75 leading-relaxed mt-4 italic font-medium">
                    &ldquo;{db.doctorNotes}&rdquo;
                  </p>
                </div>
                
                <div className="flex items-center gap-2 pt-3 border-t border-card-border mt-4">
                  <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                    Dr
                  </div>
                  <div className="text-[10px] text-foreground/40 font-mono">
                    SIGNED: DR. CARTER, MD
                  </div>
                </div>
              </div>

              {/* Upcoming Tests */}
              <div className="glass p-5 rounded-2xl border-white/5 space-y-3">
                <div className="text-xs font-bold text-foreground/45 uppercase tracking-wider font-mono">Lab Schedules</div>
                <div className="space-y-3">
                  {db.upcomingTests.map((t, idx) => (
                    <div key={idx} className="space-y-0.5">
                      <div className="text-[11px] font-bold text-foreground leading-tight">{t.test}</div>
                      <div className="flex items-center gap-1 text-[9px] text-foreground/45 font-mono">
                        <Calendar className="w-3 h-3 text-primary" />
                        <span>{t.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

          {/* Risk Alerts Bar (Widget 4) */}
          <div className="space-y-3 pt-6 border-t border-card-border">
            <div className="text-xs font-bold text-foreground/45 uppercase tracking-wider font-mono">Clinical Warning Alerts</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {db.riskAlerts.map((alert, idx) => (
                <div 
                  key={idx} 
                  className={`p-4 rounded-xl border flex items-center gap-3.5 ${getAlertIconClass(alert.type)}`}
                >
                  <AlertTriangle className="w-5 h-5 flex-shrink-0 animate-bounce" />
                  <div className="text-xs font-semibold leading-relaxed">
                    {alert.message}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
