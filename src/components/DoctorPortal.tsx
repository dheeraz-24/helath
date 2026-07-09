'use client';

import React, { useState, useEffect } from 'react';
import { 
  Shield, User, Search, FileText, CheckCircle2, Loader2, ArrowRight,
  Heart, Calendar, Activity, TrendingUp, Info, Plus, ChevronRight, Save, Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { ReportData } from '../data/reports';

interface DoctorPortalProps {
  reportsState: Record<string, ReportData>;
  onUpdateDoctorNotes: (reportId: string, notes: string) => void;
  onLogout: () => void;
}

export default function DoctorPortal({ reportsState, onUpdateDoctorNotes, onLogout }: DoctorPortalProps) {
  const [selectedPatientId, setSelectedPatientId] = useState<string>('kidney');
  const [searchTerm, setSearchTerm] = useState('');
  const [notesInput, setNotesInput] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  // Sync clinical notes input when selected patient changes
  useEffect(() => {
    if (reportsState[selectedPatientId]) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setNotesInput(reportsState[selectedPatientId].dashboard.doctorNotes);
    }
  }, [selectedPatientId, reportsState]);

  const handleSaveNotes = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      onUpdateDoctorNotes(selectedPatientId, notesInput);
      setIsSaving(false);
      alert('Clinician notes updated successfully. The patient dashboard has been synced with your edits.');
    }, 800);
  };

  const patientsList = [
    { id: 'kidney', name: 'John Doe', age: 58, gender: 'Male', risk: 'Critical', alert: 'Stage 3b CKD', reportName: 'Renal & Metabolic Panel' },
    { id: 'cardio', name: 'Sarah Jenkins', age: 62, gender: 'Female', risk: 'Warning', alert: 'ASCVD Risk Stage 2', reportName: 'Cardiovascular Risk Panel' },
    { id: 'default', name: 'Michael Chang', age: 34, gender: 'Male', risk: 'Low', alert: 'Optimal Vitals', reportName: 'Healthy Baseline' }
  ];

  const filteredPatients = patientsList.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.alert.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedReport = reportsState[selectedPatientId] || reportsState['default'];
  const db = selectedReport.dashboard;

  const handlePdfExport = () => {
    alert(`Generating Clinical PDF transcript for ${selectedReport.name}...\nExport complete.`);
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row min-h-[calc(100vh-4rem)] relative bg-grid">
      
      {/* Left Patient Registry Sidebar */}
      <aside className="w-full md:w-80 glass border-r border-card-border flex flex-col z-10 bg-background/90 md:bg-transparent">
        
        {/* Search Header */}
        <div className="p-4 border-b border-card-border space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-foreground/45 uppercase tracking-wider font-mono">Patient Registry</span>
            <span className="px-2 py-0.5 rounded bg-primary/10 text-primary text-[9px] font-bold font-mono">
              3 ACTIVE
            </span>
          </div>

          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" />
            <input
              type="text"
              placeholder="Search patients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-card-border bg-foreground/[0.01] hover:border-primary/20 focus:border-primary focus:bg-background/80 outline-none transition-all"
            />
          </div>
        </div>

        {/* Patient Registry List */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
          {filteredPatients.map(patient => {
            const isSelected = selectedPatientId === patient.id;
            return (
              <button
                key={patient.id}
                onClick={() => setSelectedPatientId(patient.id)}
                className={`w-full p-3.5 rounded-2xl text-left flex items-start justify-between border transition-all cursor-pointer ${
                  isSelected 
                    ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20' 
                    : 'bg-card/30 border-card-border hover:bg-foreground/[0.02] text-foreground'
                }`}
              >
                <div className="space-y-1">
                  <div className="text-xs font-bold flex items-center gap-1.5">
                    <span>{patient.name}</span>
                    <span className={`text-[8px] font-mono font-bold uppercase px-1.5 py-0.5 rounded-full ${
                      isSelected 
                        ? 'bg-white/20 text-white' 
                        : patient.risk === 'Critical' 
                        ? 'bg-danger-glow/10 text-danger-glow' 
                        : patient.risk === 'Warning'
                        ? 'bg-warning-glow/10 text-warning-glow'
                        : 'bg-success-glow/10 text-success-glow'
                    }`}>
                      {patient.risk}
                    </span>
                  </div>
                  <div className={`text-[10px] ${isSelected ? 'text-white/70' : 'text-foreground/45'} font-medium`}>
                    Age {patient.age} • {patient.gender}
                  </div>
                  <div className={`text-[9px] font-bold ${isSelected ? 'text-white/90' : 'text-primary'}`}>
                    {patient.alert}
                  </div>
                </div>
                <ChevronRight className={`w-4 h-4 mt-1 ${isSelected ? 'text-white/60' : 'text-foreground/30'}`} />
              </button>
            );
          })}
        </div>

        {/* Doctor portal control footer */}
        <div className="p-4 border-t border-card-border flex justify-between items-center text-xs">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
              AC
            </div>
            <div>
              <div className="font-bold text-foreground">Dr. Adrian Carter</div>
              <div className="text-[9px] text-foreground/40 font-mono">CLINICAL ROLE</div>
            </div>
          </div>
          <button 
            onClick={onLogout}
            className="p-2 rounded-lg hover:bg-danger-glow/10 text-danger-glow transition-colors cursor-pointer"
            title="Sign Out"
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Clinician Workspace Frame */}
      <main className="flex-1 p-4 lg:p-8 overflow-y-auto max-w-7xl mx-auto w-full space-y-6">
        
        {/* Clinician Header bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-card-border">
          <div>
            <h1 className="text-xl font-bold text-foreground">Clinician Diagnostic Console</h1>
            <p className="text-xs text-foreground/50">Reviewing AI-ingested biological data and appending medical guidelines.</p>
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={handlePdfExport}
              className="px-3.5 py-2 text-xs font-bold border border-card-border bg-card hover:bg-foreground/[0.02] rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Record</span>
            </button>
            <span className="px-3 py-1 rounded-xl bg-purple-glow/10 border border-purple-glow/20 text-purple-glow text-xs font-bold font-mono">
              ROLE: ATTENDING PHYSICIAN
            </span>
          </div>
        </div>

        {/* Vitals Summary Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="glass p-4 rounded-2xl border-white/5 space-y-1">
            <span className="text-[9px] font-mono text-foreground/45 uppercase">Patient Name</span>
            <div className="text-sm font-bold text-foreground">{selectedReport.patientInfo.summary}</div>
            <span className="text-[10px] text-foreground/40 font-medium block">
              Age {selectedReport.patientInfo.age} • {selectedReport.patientInfo.gender}
            </span>
          </div>

          <div className="glass p-4 rounded-2xl border-white/5 space-y-1">
            <span className="text-[9px] font-mono text-foreground/45 uppercase">Glomerular Filtration (eGFR)</span>
            <div className="text-sm font-bold text-foreground">{selectedReport.kidneyAnalysis.egfr} mL/min</div>
            <span className="text-[10px] text-foreground/40 font-medium block">
              CKD Stage: {selectedReport.kidneyAnalysis.ckdStage.split(' ')[0]}
            </span>
          </div>

          <div className="glass p-4 rounded-2xl border-white/5 space-y-1">
            <span className="text-[9px] font-mono text-foreground/45 uppercase">Systolic / Diastolic BP</span>
            <div className="text-sm font-bold text-foreground">
              {selectedReport.indicators.bloodPressure.systolic}/{selectedReport.indicators.bloodPressure.diastolic} mmHg
            </div>
            <span className="text-[10px] text-foreground/40 font-medium block truncate">
              {selectedReport.indicators.bloodPressure.riskLevel}
            </span>
          </div>

          <div className="glass p-4 rounded-2xl border-white/5 space-y-1">
            <span className="text-[9px] font-mono text-foreground/45 uppercase">Fasting Glucose</span>
            <div className="text-sm font-bold text-foreground">{selectedReport.indicators.glucose.current} mg/dL</div>
            <span className="text-[10px] text-foreground/40 font-medium block">
              {selectedReport.indicators.glucose.status} status
            </span>
          </div>
        </div>

        {/* Content columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left panel: AI Summaries, Lab progress charts (8 cols) */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* AI Diagnostics details */}
            <div className="glass p-6 rounded-3xl border-white/5 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider font-mono">
                <Info className="w-4.5 h-4.5" />
                <span>AI Clinical Report Extract</span>
              </div>
              <h3 className="text-base font-bold">{selectedReport.clinicalBaseline.diagnosis}</h3>
              <p className="text-xs text-foreground/70 leading-relaxed bg-foreground/[0.01] p-3 rounded-xl border border-card-border">
                {selectedReport.clinicalBaseline.profileSummary}
              </p>
              <div className="text-xs space-y-1.5">
                <span className="font-bold text-foreground uppercase tracking-wider text-[9px] font-mono block">Organ Systems Impact Mapping:</span>
                <p className="text-xs text-foreground/60 leading-relaxed font-medium">
                  {selectedReport.kidneyAnalysis.bpImpact}
                </p>
                <p className="text-xs text-foreground/60 leading-relaxed font-medium">
                  {selectedReport.kidneyAnalysis.diabetesCorrelation}
                </p>
              </div>
            </div>

            {/* Recharts progress chart */}
            <div className="glass p-6 rounded-3xl border-white/5 space-y-4">
              <div>
                <h3 className="text-xs font-bold text-foreground uppercase tracking-wider font-mono">Biometric Patient Trajectory</h3>
                <p className="text-[10px] text-foreground/40">Lab measurements mapped across weekly compliance tests.</p>
              </div>

              <div className="w-full h-52">
                {mounted ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={selectedReport.progress.weekly} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--card-border)" />
                      <XAxis dataKey="label" stroke="rgba(156, 163, 175, 0.4)" style={{ fontSize: '9px', fontFamily: 'monospace' }} />
                      <YAxis domain={[40, 160]} stroke="rgba(156, 163, 175, 0.4)" style={{ fontSize: '9px', fontFamily: 'monospace' }} />
                      <Tooltip contentStyle={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '12px' }} />
                      <Line type="monotone" name="Systolic BP" dataKey="bpSystolic" stroke="var(--primary)" strokeWidth={2.5} />
                      <Line type="monotone" name="Glucose" dataKey="glucose" stroke="var(--color-warning-glow)" strokeWidth={2} />
                      <Line type="monotone" name="eGFR" dataKey="egfr" stroke="var(--color-cyan-glow)" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs text-foreground/40 font-mono">
                    LOADING TREND VISUALIZATION...
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Right panel: Edit Physician notes, alerts checklist (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Interactive Notes Editor */}
            <div className="glass p-6 rounded-3xl border-white/5 flex-1 flex flex-col justify-between">
              <form onSubmit={handleSaveNotes} className="space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="text-xs font-bold text-foreground/45 uppercase tracking-wider font-mono">
                    Physician Notes (EHR)
                  </div>
                  <p className="text-[10px] text-foreground/45">
                    Write instructions here. Your notes update instantly in the patient&apos;s console dashboard.
                  </p>
                  <textarea
                    required
                    value={notesInput}
                    onChange={(e) => setNotesInput(e.target.value)}
                    placeholder="Enter clinician recommendations..."
                    rows={8}
                    className="w-full p-3 text-xs rounded-xl border border-card-border bg-foreground/[0.01] hover:border-primary/20 focus:border-primary focus:bg-background/80 outline-none transition-all resize-none leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSaving}
                  className="w-full py-2.5 rounded-xl bg-primary hover:opacity-95 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md active:scale-98 transition-all cursor-pointer mt-4"
                >
                  {isSaving ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      <span>Commit Note edits</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Test schedules panel */}
            <div className="glass p-5 rounded-3xl border-white/5 space-y-3">
              <span className="text-xs font-bold text-foreground/45 uppercase tracking-wider font-mono block">
                Prescribed Lab Schedules
              </span>
              <div className="space-y-3 mt-4">
                {db.upcomingTests.map((t, idx) => (
                  <div key={idx} className="flex gap-3 items-start">
                    <Calendar className="w-4 h-4 text-primary mt-0.5" />
                    <div>
                      <div className="text-[11px] font-bold text-foreground leading-tight">{t.test}</div>
                      <div className="text-[9px] text-foreground/45 font-mono">{t.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </main>

    </div>
  );
}
