'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  Activity, Upload, BrainCircuit, FileText, CheckCircle2, Loader2, ArrowRight,
  Heart, Calendar, Clock, Square, CheckSquare, Sparkles, MessageSquare, 
  Send, User, ShieldAlert, TrendingUp, Info, HelpCircle, Bell, Search, 
  Settings, LogOut, ChevronRight, Globe, Lock, Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { ReportData } from '../data/reports';

interface PatientDashboardProps {
  userProfile: { name: string; email: string; role: 'patient' | 'doctor'; language: string };
  reportsState: Record<string, ReportData>;
  activeReportId: 'default' | 'kidney' | 'cardio';
  setActiveReportId: (id: 'default' | 'kidney' | 'cardio') => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

export default function PatientDashboard({
  userProfile,
  reportsState,
  activeReportId,
  setActiveReportId,
  activeTab,
  setActiveTab,
  onLogout
}: PatientDashboardProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [checkedMeds, setCheckedMeds] = useState<Record<string, boolean>>({});
  const [checkedTasks, setCheckedTasks] = useState<Record<string, boolean>>({});
  
  // Chat state
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string; time: string }>>([
    { 
      sender: 'ai', 
      text: `Hello ${userProfile.name}. I am your Health Intelligence AI Assistant. I can help explain medical values, summarize your reports, or suggest lifestyle and diet improvements. How can I help you today?`, 
      time: '12:00 PM' 
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isChatTyping, setIsChatTyping] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Upload state
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadingFile, setUploadingFile] = useState<string | null>(null);
  const [uploadHistory, setUploadHistory] = useState<Array<{ name: string; date: string; size: string; status: string }>>([
    { name: 'Routine_Lab_Panel_July_2026.pdf', date: 'July 8, 2026', size: '1.2 MB', status: 'Completed' },
    { name: 'Cardio_EKG_Screen_May_2026.png', date: 'May 12, 2026', size: '2.4 MB', status: 'Completed' }
  ]);
  const [ocrStep, setOcrStep] = useState('');

  // Scheduler state
  const [selectedDept, setSelectedDept] = useState('General Wellness');
  const [selectedDoc, setSelectedDoc] = useState('Dr. Carter, MD (General Medicine)');
  const [selectedDate, setSelectedDate] = useState('2026-07-15');
  const [selectedTime, setSelectedTime] = useState('10:00 AM');
  const [isBooked, setIsBooked] = useState(false);

  // Settings State
  const [selectedLanguage, setSelectedLanguage] = useState(userProfile.language || 'en');
  const [darkModeActive, setDarkModeActive] = useState(true);
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [notifySMS, setNotifySMS] = useState(false);

  // Notification Alerts State
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'Clinical report analysis completed successfully.', type: 'success', time: '10 mins ago' },
    { id: 2, text: 'Care plan updated based on your latest kidney metrics.', type: 'info', time: '2 hours ago' },
    { id: 3, text: 'Upcoming Lipids Panel scheduled for next week.', type: 'warning', time: '1 day ago' }
  ]);

  const report = reportsState[activeReportId];
  const db = report.dashboard;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, isChatTyping]);

  const toggleMed = (name: string) => {
    setCheckedMeds(prev => ({ ...prev, [name]: !prev[name] }));
  };

  const toggleTask = (task: string) => {
    setCheckedTasks(prev => ({ ...prev, [task]: !prev[task] }));
  };

  // Translations
  const t: Record<string, Record<string, string>> = {
    en: {
      overview: 'Overview',
      upload: 'Upload Report',
      analysis: 'AI Analysis',
      carePlan: 'Care Plan',
      trends: 'Progress Trends',
      chatbot: 'Health AI Chat',
      booking: 'Appointments',
      settings: 'Settings',
      healthScore: 'Overall Health Score',
      riskAssessment: 'Risk Assessment',
      physicianNotes: 'Physician Memo',
      medications: 'Medication Reminders',
      upcomingTests: 'Upcoming Lab Tests'
    },
    es: {
      overview: 'Resumen',
      upload: 'Cargar Informe',
      analysis: 'Análisis IA',
      carePlan: 'Plan de Cuidado',
      trends: 'Tendencias',
      chatbot: 'Chat IA de Salud',
      booking: 'Citas Médicas',
      settings: 'Ajustes',
      healthScore: 'Puntuación de Salud',
      riskAssessment: 'Evaluación de Riesgo',
      physicianNotes: 'Memo del Médico',
      medications: 'Recordatorios de Medicamentos',
      upcomingTests: 'Próximas Pruebas'
    },
    fr: {
      overview: 'Aperçu',
      upload: 'Télécharger',
      analysis: 'Analyse IA',
      carePlan: 'Plan de Soins',
      trends: 'Évolution',
      chatbot: 'Assistant IA',
      booking: 'Rendez-vous',
      settings: 'Paramètres',
      healthScore: 'Score de Santé',
      riskAssessment: 'Évaluation des Risques',
      physicianNotes: 'Note du Médecin',
      medications: 'Rappels de Médicaments',
      upcomingTests: 'Examens À Venir'
    },
    de: {
      overview: 'Übersicht',
      upload: 'Bericht Hochladen',
      analysis: 'KI-Analyse',
      carePlan: 'Pflegeplan',
      trends: 'Gesundheitstrends',
      chatbot: 'KI-Gesundheits-Chat',
      booking: 'Termine',
      settings: 'Einstellungen',
      healthScore: 'Gesundheitsbewertung',
      riskAssessment: 'Risikoanalyse',
      physicianNotes: 'Notiz des Arztes',
      medications: 'Medikamenten-Erinnerungen',
      upcomingTests: 'Anstehende Labortests'
    }
  };

  const currentT = t[selectedLanguage] || t['en'];

  // AI Chat responses simulation
  const handleChatSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userText = chatInput;
    const userTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setChatMessages(prev => [...prev, { sender: 'user', text: userText, time: userTime }]);
    setChatInput('');
    setIsChatTyping(true);

    setTimeout(() => {
      let replyText = '';
      const textLower = userText.toLowerCase();

      if (textLower.includes('egfr') || textLower.includes('kidney') || textLower.includes('renal')) {
        if (activeReportId === 'kidney') {
          replyText = `Your current Glomerular Filtration Rate (eGFR) is 44 mL/min/1.73m², which indicates Stage 3 CKD. This means the kidneys are filtering waste moderately slower than normal. Common steps involve strict sodium reduction (<1,500mg/day) and avoiding NSAIDs like ibuprofen, which put excessive filtration load on renal tubules.`;
        } else {
          replyText = `Your eGFR is currently at ${report.kidneyAnalysis.egfr} mL/min/1.73m², which is in the healthy range (above 90). The filters are working optimally. Continuous hydration support is highly recommended.`;
        }
      } else if (textLower.includes('blood pressure') || textLower.includes('bp') || textLower.includes('hypertension')) {
        if (activeReportId === 'cardio') {
          replyText = `Your blood pressure stands at 158/96 mmHg, indicating Stage 2 Hypertension. The high pressures mechanical strain causes endothelial stiffness. Lisinopril or Amlodipine acts to dilate arteriole loops, reducing cardiac afterload. Avoid isometric lifting and excessive salt.`;
        } else if (activeReportId === 'kidney') {
          replyText = `Your blood pressure is 145/92 mmHg (Stage 2 Hypertension). In kidney impairment, maintaining blood pressure below 130/80 is crucial to prevent further glomerular injury. Your prescription for Lisinopril aims to protect renal micro-vessels.`;
        } else {
          replyText = `Your blood pressure is at a healthy baseline of 116/74 mmHg. Continue regular cardiovascular training to maintain vascular compliance.`;
        }
      } else if (textLower.includes('sugar') || textLower.includes('glucose') || textLower.includes('diabetes')) {
        if (activeReportId === 'kidney') {
          replyText = `Your blood glucose is 142 mg/dL. This prediabetic level increases Advanced Glycation End-products (AGEs), contributing to sclerosis in kidney glomeruli. Controlling carbs and Metformin adherence will protect both vascular walls and renal nephrons.`;
        } else {
          replyText = `Your fasting glucose is ${report.indicators.glucose.current} mg/dL, which indicates healthy insulin sensitivity. Keep up physical activities and a low-glycemic fiber diet.`;
        }
      } else {
        replyText = `I analyzed your active report: "${report.name}". Your general health index score is ${db.healthScore}/100. Based on clinical markers, you should prioritize: ${report.recommendations.diet[0]} and ${report.recommendations.exercise[0]}. Please note that I am an AI assistant and you should consult Dr. Adrian Carter for direct medical changes.`;
      }

      setIsChatTyping(false);
      setChatMessages(prev => [...prev, {
        sender: 'ai',
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 1500);
  };

  // OCR Upload simulation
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
      startOcrUpload(e.dataTransfer.files[0].name);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      startOcrUpload(e.target.files[0].name);
    }
  };

  const startOcrUpload = (fileName: string) => {
    setUploadingFile(fileName);
    setUploadProgress(10);
    setOcrStep('Ingesting document structures...');
    
    // Simulate multi-stage OCR and AI extraction
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev < 40) {
          setOcrStep('Extracting vital indicators & laboratory metadata...');
          return prev + 15;
        } else if (prev < 75) {
          setOcrStep('Running multi-system physiological correlation engine...');
          return prev + 20;
        } else if (prev < 95) {
          setOcrStep('Generating personalized care guidelines...');
          return prev + 15;
        } else {
          clearInterval(interval);
          setTimeout(() => {
            setUploadingFile(null);
            setUploadHistory(history => [
              { name: fileName, date: new Date().toLocaleDateString(), size: '1.8 MB', status: 'Completed' },
              ...history
            ]);
            // Switch active report to Kidney to show updated dashboard
            setActiveReportId('kidney');
            setNotifications(prevNotif => [
              { id: Date.now(), text: `Report "${fileName}" parsed. Kidney indicators loaded.`, type: 'success', time: 'Just now' },
              ...prevNotif
            ]);
            setActiveTab('analysis');
          }, 800);
          return 100;
        }
      });
    }, 900);
  };

  // Appointment scheduling simulation
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsBooked(true);
    setTimeout(() => {
      setIsBooked(false);
      alert(`Telehealth consultation booked successfully!\nSpecialty: ${selectedDept}\nDoctor: ${selectedDoc}\nDate: ${selectedDate}\nTime: ${selectedTime}`);
      setNotifications(prev => [
        { id: Date.now(), text: `Consultation confirmed with ${selectedDoc.split(' ')[0]} ${selectedDoc.split(' ')[1]}.`, type: 'success', time: 'Just now' },
        ...prev
      ]);
      setActiveTab('overview');
    }, 800);
  };

  // Export report simulation
  const handleExport = () => {
    alert("Compiling report baseline...\nGenerated Health_Intelligence_Summary.pdf\nSaving to downloads.");
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row min-h-[calc(100vh-4rem)] relative bg-grid">
      
      {/* Sidebar Navigation */}
      <aside className={`md:w-64 glass border-r border-card-border bg-background/90 md:bg-transparent flex flex-col justify-between z-30 transition-transform duration-300 fixed md:sticky top-16 h-[calc(100vh-4rem)] ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      }`}>
        <div className="p-4 space-y-6">
          
          {/* User profile summary */}
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-foreground/[0.02] border border-card-border">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-cyan-500 flex items-center justify-center text-white font-bold">
              {userProfile.name.split(' ')[0][0]}
            </div>
            <div>
              <div className="text-xs font-bold text-foreground">{userProfile.name}</div>
              <div className="text-[10px] text-foreground/45 truncate w-36">{userProfile.email}</div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {[
              { id: 'overview', label: currentT.overview, icon: Activity },
              { id: 'upload', label: currentT.upload, icon: Upload },
              { id: 'analysis', label: currentT.analysis, icon: BrainCircuit },
              { id: 'careplan', label: currentT.carePlan, icon: CheckCircle2 },
              { id: 'trends', label: currentT.trends, icon: TrendingUp },
              { id: 'chat', label: currentT.chatbot, icon: MessageSquare },
              { id: 'appointments', label: currentT.booking, icon: Calendar },
              { id: 'settings', label: currentT.settings, icon: Settings }
            ].map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center gap-3 transition-all cursor-pointer ${
                    isActive 
                      ? 'bg-primary text-white shadow-md shadow-primary/20' 
                      : 'text-foreground/75 hover:bg-foreground/[0.03] hover:text-foreground'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-card-border space-y-2">
          {/* Quick Active Preset Toggle */}
          <div className="space-y-1">
            <span className="text-[9px] font-bold text-foreground/40 uppercase tracking-wider font-mono">Current Report Preset</span>
            <div className="flex gap-1 bg-foreground/[0.03] p-0.5 rounded-lg border border-card-border">
              {(['default', 'kidney', 'cardio'] as const).map(id => (
                <button
                  key={id}
                  onClick={() => setActiveReportId(id)}
                  className={`flex-1 py-1 rounded text-[9px] font-bold transition-all ${
                    activeReportId === id
                      ? 'bg-background text-primary shadow-sm'
                      : 'text-foreground/50 hover:text-foreground'
                  }`}
                >
                  {id === 'default' && 'Healthy'}
                  {id === 'kidney' && 'Kidney'}
                  {id === 'cardio' && 'Cardiac'}
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={onLogout}
            className="w-full py-2 px-4 rounded-xl text-xs font-bold text-danger-glow hover:bg-danger-glow/10 flex items-center gap-3 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Hamburger Overlay for Mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-20 bg-background/50 backdrop-blur-xs md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Mobile Sidebar Trigger Bar */}
      <div className="md:hidden flex items-center justify-between p-3 border-b border-card-border bg-background/80 backdrop-blur-md sticky top-16 w-full z-20">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-lg border border-card-border bg-card flex items-center justify-center"
        >
          <Activity className="w-5 h-5 text-primary" />
        </button>
        <span className="text-xs font-bold uppercase tracking-wider text-foreground">
          {currentT[activeTab] || activeTab}
        </span>
        <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
          {userProfile.name[0]}
        </div>
      </div>

      {/* Main Workspace Frame */}
      <main className="flex-1 p-4 lg:p-8 overflow-y-auto max-w-7xl mx-auto w-full space-y-8">
        
        {/* Workspace Title & Metadata */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-card-border">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-foreground">
              {activeTab === 'overview' && 'Patient Intelligence Center'}
              {activeTab === 'upload' && 'Upload Lab Reports'}
              {activeTab === 'analysis' && 'AI Clinical Insights'}
              {activeTab === 'careplan' && 'Personalized Care Guidelines'}
              {activeTab === 'trends' && 'Biometric Trends'}
              {activeTab === 'chat' && 'Clinical Health AI'}
              {activeTab === 'appointments' && 'Telehealth Booking'}
              {activeTab === 'settings' && 'Platform Settings'}
            </h1>
            <p className="text-xs text-foreground/50 leading-relaxed">
              {activeTab === 'overview' && 'Holistic health matrix, baseline telemetry, and clinical warnings.'}
              {activeTab === 'upload' && 'Secure upload channel for blood panels, metabolic reports, and diagnostic assets.'}
              {activeTab === 'analysis' && 'Deep-learning multi-system correlations mapping physiological vectors.'}
              {activeTab === 'careplan' && 'Daily lifestyle paths, nutrition restrictions, and medication schedules.'}
              {activeTab === 'trends' && 'Historical health progressions plotting biometric compliance.'}
              {activeTab === 'chat' && 'Conversational AI mapping simple answers to complex health indices.'}
              {activeTab === 'appointments' && 'Schedule private consultations with certified telemedicine practitioners.'}
              {activeTab === 'settings' && 'Update language, notification channels, and security settings.'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={handleExport}
              className="px-3.5 py-2 text-xs font-bold border border-card-border bg-card hover:bg-foreground/[0.02] rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Export PDF</span>
            </button>
            <div className="px-3.5 py-2 rounded-xl bg-success-glow/10 border border-success-glow/20 text-success-glow text-xs font-bold font-mono flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-success-glow animate-ping" />
              <span>HIPAA SECURE</span>
            </div>
          </div>
        </div>

        {/* Tab Content Router */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab + '_' + activeReportId}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            
            {/* ============================================================== */}
            {/* OVERVIEW TAB                                                  */}
            {/* ============================================================== */}
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                
                {/* Left Column: Health Score Ring & Ingested Document & Memo */}
                <div className="lg:col-span-4 flex flex-col gap-6">
                  {/* Apple Health-style dial card */}
                  <div className="glass p-6 rounded-3xl border-white/5 flex flex-col items-center justify-center text-center space-y-6">
                    <span className="text-xs font-bold text-foreground/45 uppercase tracking-wider font-mono">
                      {currentT.healthScore}
                    </span>

                    {/* Score Circle */}
                    <div className="relative w-36 h-36 flex items-center justify-center">
                      <svg className="w-36 h-36 rotate-[-90deg]" viewBox="0 0 36 36">
                        <circle cx="18" cy="18" r="15.9155" fill="none" className="text-foreground/5" strokeWidth="2.8" />
                        <circle 
                          cx="18" 
                          cy="18" 
                          r="15.9155" 
                          fill="none" 
                          stroke={db.healthScore >= 90 ? 'var(--success)' : db.healthScore >= 70 ? 'var(--warning)' : 'var(--danger)'}
                          strokeWidth="3" 
                          strokeDasharray={`${db.healthScore}, 100`} 
                          className="transition-all duration-1000"
                          strokeLinecap="round" 
                        />
                      </svg>
                      <div className="absolute flex flex-col items-center">
                        <span className="text-5xl font-extrabold text-foreground">{db.healthScore}</span>
                        <span className="text-[10px] text-foreground/40 font-bold uppercase">Index Rating</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                        activeReportId === 'default' 
                          ? 'bg-success-glow/10 text-success-glow border border-success-glow/20' 
                          : activeReportId === 'kidney'
                          ? 'bg-warning-glow/10 text-warning-glow border border-warning-glow/20'
                          : 'bg-danger-glow/10 text-danger-glow border border-danger-glow/20'
                      }`}>
                        {report.clinicalBaseline.riskAssessment.split(' ')[0]} Risk
                      </span>
                    </div>

                    <p className="text-[11px] text-foreground/50 leading-relaxed">
                      Biometric calculations show your diagnostic baseline is {db.healthScore >= 90 ? 'Optimal' : db.healthScore >= 70 ? 'Strained' : 'Critical'}. Check recommendations to improve metrics.
                    </p>
                  </div>

                  {/* Physician Memo */}
                  <div className="glass p-6 rounded-3xl border-white/5 space-y-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-bold text-foreground/45 uppercase tracking-wider font-mono">
                        {currentT.physicianNotes}
                      </div>
                      <p className="text-xs text-foreground/80 leading-relaxed italic mt-4 font-medium bg-foreground/[0.01] p-3.5 rounded-xl border border-card-border">
                        &ldquo;{db.doctorNotes}&rdquo;
                      </p>
                    </div>

                    <div className="flex items-center gap-3 pt-3 border-t border-card-border mt-4">
                      <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                        Dr
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-foreground">Dr. Adrian Carter, MD</div>
                        <div className="text-[9px] text-foreground/40 font-mono">SIGNED • CLINICAL DIRECTOR</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Vitals grid, Medications, Tests, Notifications */}
                <div className="lg:col-span-8 flex flex-col gap-6">
                  
                  {/* Vitals Ribbon */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <div className="glass p-4 rounded-2xl border-white/5 space-y-2">
                      <div className="flex items-center justify-between text-foreground/40">
                        <span className="text-[10px] font-mono font-bold uppercase">Blood Sugar</span>
                        <HelpCircle className="w-3.5 h-3.5" />
                      </div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-xl font-bold">{report.indicators.glucose.current}</span>
                        <span className="text-[10px] text-foreground/50 font-medium">mg/dL</span>
                      </div>
                      <div className="text-[10px] font-bold flex items-center gap-1">
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          report.indicators.glucose.status === 'Normal' ? 'bg-success-glow' : 'bg-warning-glow'
                        }`} />
                        <span className={report.indicators.glucose.status === 'Normal' ? 'text-success-glow' : 'text-warning-glow'}>
                          {report.indicators.glucose.status}
                        </span>
                      </div>
                    </div>

                    <div className="glass p-4 rounded-2xl border-white/5 space-y-2">
                      <div className="flex items-center justify-between text-foreground/40">
                        <span className="text-[10px] font-mono font-bold uppercase">Blood Pressure</span>
                        <Activity className="w-3.5 h-3.5 text-primary" />
                      </div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-xl font-bold">
                          {report.indicators.bloodPressure.systolic}/{report.indicators.bloodPressure.diastolic}
                        </span>
                        <span className="text-[10px] text-foreground/50 font-medium">mmHg</span>
                      </div>
                      <span className="text-[9px] text-foreground/50 font-bold block truncate">
                        {report.indicators.bloodPressure.riskLevel}
                      </span>
                    </div>

                    <div className="glass p-4 rounded-2xl border-white/5 space-y-2 col-span-2 sm:col-span-1">
                      <div className="flex items-center justify-between text-foreground/40">
                        <span className="text-[10px] font-mono font-bold uppercase">Kidney eGFR</span>
                        <TrendingUp className="w-3.5 h-3.5 text-cyan-glow" />
                      </div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-xl font-bold">{report.kidneyAnalysis.egfr}</span>
                        <span className="text-[10px] text-foreground/50 font-medium">mL/min</span>
                      </div>
                      <span className="text-[9px] text-foreground/50 font-bold block">
                        CKD Stage: {report.kidneyAnalysis.ckdStage.split(' ')[0]}
                      </span>
                    </div>
                  </div>

                  {/* Recommendations & Med reminders */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Medications */}
                    <div className="glass p-6 rounded-3xl border-white/5 space-y-4">
                      <div className="text-xs font-bold text-foreground/45 uppercase tracking-wider font-mono">
                        {currentT.medications}
                      </div>
                      <div className="space-y-2.5">
                        {db.medications.length === 0 ? (
                          <div className="text-xs text-foreground/45 italic py-4">No medication reminders loaded.</div>
                        ) : (
                          db.medications.map((med, idx) => {
                            const isChecked = !!checkedMeds[med.name];
                            return (
                              <div 
                                key={idx}
                                onClick={() => toggleMed(med.name)}
                                className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                                  isChecked 
                                    ? 'bg-success-glow/[0.01] border-success-glow/20 text-foreground/40'
                                    : 'bg-foreground/[0.02] border-card-border hover:bg-foreground/[0.04]'
                                }`}
                              >
                                <div>
                                  <div className={`text-xs font-bold ${isChecked ? 'line-through' : ''}`}>
                                    {med.name}
                                  </div>
                                  <div className="text-[9px] text-foreground/45 font-medium">{med.dosage}</div>
                                </div>
                                <div className="flex items-center gap-1 text-[9px] font-mono font-bold bg-primary/10 border border-primary/20 text-primary px-2 py-0.5 rounded-lg">
                                  <Clock className="w-3 h-3" />
                                  <span>{med.time.split(' ')[0]}</span>
                                </div>
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>

                    {/* Upcoming Tests */}
                    <div className="glass p-6 rounded-3xl border-white/5 space-y-4 flex flex-col justify-between">
                      <div>
                        <div className="text-xs font-bold text-foreground/45 uppercase tracking-wider font-mono">
                          {currentT.upcomingTests}
                        </div>
                        <div className="space-y-3 mt-4">
                          {db.upcomingTests.map((t, idx) => (
                            <div key={idx} className="flex gap-3 items-start">
                              <Calendar className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                              <div>
                                <div className="text-xs font-bold text-foreground">{t.test}</div>
                                <div className="text-[10px] text-foreground/45 font-medium">{t.date}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <button
                        onClick={() => setActiveTab('appointments')}
                        className="w-full mt-4 py-2 px-3 rounded-xl border border-primary/20 bg-primary/5 text-primary text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-primary/10 transition-colors cursor-pointer"
                      >
                        <span>Schedule Clinical Appointment</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* System Notifications / Warnings Banner */}
                  <div className="glass p-6 rounded-3xl border-white/5 space-y-3">
                    <div className="flex items-center justify-between text-xs font-bold text-foreground/45 uppercase tracking-wider font-mono">
                      <span>Clinical Alert Ingestion</span>
                      <Bell className="w-4 h-4 text-primary" />
                    </div>
                    <div className="space-y-2">
                      {notifications.map(n => (
                        <div 
                          key={n.id}
                          className={`p-3 rounded-xl border flex items-center justify-between gap-3 ${
                            n.type === 'success' 
                              ? 'bg-success-glow/5 border-success-glow/15 text-foreground'
                              : n.type === 'warning'
                              ? 'bg-warning-glow/5 border-warning-glow/15 text-foreground'
                              : 'bg-primary/5 border-primary/15 text-foreground'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className={`w-1.5 h-1.5 rounded-full ${
                              n.type === 'success' ? 'bg-success-glow' : n.type === 'warning' ? 'bg-warning-glow' : 'bg-primary'
                            }`} />
                            <span className="text-xs font-medium">{n.text}</span>
                          </div>
                          <span className="text-[9px] text-foreground/40 font-mono whitespace-nowrap">{n.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* ============================================================== */}
            {/* UPLOAD TAB                                                    */}
            {/* ============================================================== */}
            {activeTab === 'upload' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                {/* Drag Drop and OCR state */}
                <div className="lg:col-span-7 space-y-6">
                  <div 
                    className={`border-2 border-dashed rounded-3xl p-12 text-center transition-all ${
                      dragActive ? 'border-primary bg-primary/5' : 'border-card-border bg-card/10 hover:border-primary/45'
                    }`}
                    onDragEnter={handleDrag}
                    onDragOver={handleDrag}
                    onDragLeave={handleDrag}
                    onDrop={handleDrop}
                  >
                    <input 
                      type="file" 
                      id="report-uploader-dashboard"
                      className="hidden" 
                      accept=".pdf,.png,.jpg,.jpeg,.txt"
                      onChange={handleFileChange}
                    />
                    
                    <AnimatePresence mode="wait">
                      {uploadingFile ? (
                        <motion.div 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex flex-col items-center justify-center space-y-4 py-8"
                        >
                          <Loader2 className="w-12 h-12 text-primary animate-spin" />
                          <div className="space-y-1">
                            <span className="text-sm font-bold text-foreground">AI Diagnostic Ingestion Active</span>
                            <p className="text-xs text-foreground/60 max-w-xs mx-auto leading-relaxed">
                              {ocrStep}
                            </p>
                          </div>
                          <div className="w-64 h-1.5 bg-foreground/[0.05] rounded-full overflow-hidden">
                            <motion.div 
                              className="h-full bg-gradient-to-r from-primary to-cyan-500"
                              initial={{ width: '0%' }}
                              animate={{ width: `${uploadProgress}%` }}
                              transition={{ duration: 0.3 }}
                            />
                          </div>
                          <span className="text-xs text-foreground/45 font-mono">{uploadProgress}% Complete</span>
                        </motion.div>
                      ) : (
                        <motion.div 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          onClick={() => document.getElementById('report-uploader-dashboard')?.click()}
                          className="cursor-pointer space-y-4 py-8"
                        >
                          <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto shadow-md">
                            <Upload className="w-8 h-8" />
                          </div>
                          <div className="space-y-1">
                            <p className="text-base font-bold text-foreground">
                              Drag diagnostic report here or <span className="text-primary underline">browse files</span>
                            </p>
                            <p className="text-xs text-foreground/45">Supports PDF, PNG, or JPG laboratory panels up to 10MB.</p>
                          </div>
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-success-glow/10 text-success-glow text-[10px] font-bold uppercase tracking-wider font-mono">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>HIPAA COMPLIANT & ENCRYPTED</span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Preset Quick simulation */}
                  <div className="glass p-6 rounded-3xl border-white/5">
                    <span className="text-xs font-bold text-foreground/45 uppercase tracking-wider font-mono block mb-3">
                      Simulate Preset Lab panels
                    </span>
                    <p className="text-xs text-foreground/50 leading-relaxed mb-4">
                      Click a preset panel to simulate scanning real laboratory documents under local sandboxed OCR:
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <button
                        onClick={() => startOcrUpload('Renal_Metabolic_Report_CKD3.pdf')}
                        disabled={!!uploadingFile}
                        className="px-4 py-2 rounded-xl text-xs font-semibold border border-card-border bg-card hover:bg-foreground/[0.02] flex items-center gap-2 cursor-pointer disabled:opacity-50"
                      >
                        <FileText className="w-4 h-4 text-cyan-glow" />
                        <span>Kidney Panel (CKD Stage 3)</span>
                      </button>
                      <button
                        onClick={() => startOcrUpload('Cardiac_Arterial_Stress_Panel.png')}
                        disabled={!!uploadingFile}
                        className="px-4 py-2 rounded-xl text-xs font-semibold border border-card-border bg-card hover:bg-foreground/[0.02] flex items-center gap-2 cursor-pointer disabled:opacity-50"
                      >
                        <FileText className="w-4 h-4 text-danger-glow" />
                        <span>Cardiac Panel (Stage 2 Hypertension)</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* History list */}
                <div className="lg:col-span-5 glass p-6 rounded-3xl border-white/5 space-y-4">
                  <div className="text-xs font-bold text-foreground/45 uppercase tracking-wider font-mono">
                    Document Upload History
                  </div>

                  <div className="space-y-3">
                    {uploadHistory.map((hist, idx) => (
                      <div key={idx} className="p-3.5 rounded-xl border border-card-border bg-foreground/[0.01] flex items-start justify-between gap-3">
                        <div className="flex gap-3">
                          <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                            <FileText className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-foreground truncate w-48 sm:w-64 lg:w-40">{hist.name}</div>
                            <div className="text-[9px] text-foreground/45 font-mono">{hist.date} • {hist.size}</div>
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded bg-success-glow/10 text-success-glow text-[9px] font-bold uppercase tracking-wider font-mono">
                          {hist.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================== */}
            {/* AI HEALTH ANALYSIS TAB                                        */}
            {/* ============================================================== */}
            {activeTab === 'analysis' && (
              <div className="space-y-6">
                
                {/* Diagnostics Executive Summary & Confidence Dial */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                  <div className="lg:col-span-8 glass p-6 rounded-3xl border-white/5 space-y-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider font-mono">
                      <BrainCircuit className="w-4 h-4 animate-pulse" />
                      <span>AI Extracted Executive Diagnosis</span>
                    </div>
                    <h3 className="text-xl font-bold">{report.clinicalBaseline.diagnosis}</h3>
                    <p className="text-sm text-foreground/80 leading-relaxed">
                      {report.clinicalBaseline.profileSummary}
                    </p>
                    <div className="p-4 rounded-xl border border-card-border bg-foreground/[0.01] text-xs text-foreground/60 leading-relaxed font-medium">
                      <span className="font-bold text-foreground">AI Assessment Summary:</span> {report.clinicalBaseline.riskAssessment}
                    </div>
                  </div>

                  <div className="lg:col-span-4 glass p-6 rounded-3xl border-white/5 flex flex-col items-center justify-center text-center space-y-4">
                    <span className="text-xs font-bold text-foreground/45 uppercase tracking-wider font-mono">AI Confidence Level</span>
                    
                    {/* Radial score */}
                    <div className="relative w-28 h-28 flex items-center justify-center">
                      <svg className="w-28 h-28 rotate-[-90deg]" viewBox="0 0 36 36">
                        <circle cx="18" cy="18" r="15.9155" fill="none" className="text-foreground/5" strokeWidth="3" />
                        <circle 
                          cx="18" 
                          cy="18" 
                          r="15.9155" 
                          fill="none" 
                          stroke="var(--cyan)" 
                          strokeWidth="3.2" 
                          strokeDasharray="96, 100" 
                          strokeLinecap="round" 
                        />
                      </svg>
                      <div className="absolute flex flex-col items-center">
                        <span className="text-3xl font-extrabold text-foreground">96%</span>
                        <span className="text-[8px] text-foreground/40 font-bold uppercase">Confidence</span>
                      </div>
                    </div>

                    <p className="text-[10px] text-foreground/50 leading-normal max-w-[180px]">
                      Calculated matching 25+ standard biochemical indicator ranges.
                    </p>
                  </div>
                </div>

                {/* Organ panels breakdowns */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Kidney */}
                  <div className="glass p-6 rounded-3xl border-white/5 space-y-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex items-center justify-center">
                        <TrendingUp className="w-4.5 h-4.5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold">Renal Function Analysis</h4>
                        <p className="text-[9px] text-foreground/40 font-mono uppercase">Glomerular Filtration loops</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-xs bg-foreground/[0.01] p-3 rounded-xl border border-card-border font-mono">
                      <div>Creatinine: <span className="text-foreground font-extrabold">{report.kidneyAnalysis.creatinine} mg/dL</span></div>
                      <div>eGFR score: <span className="text-foreground font-extrabold">{report.kidneyAnalysis.egfr} mL/min</span></div>
                      <div className="col-span-2">CKD Stage: <span className="text-foreground font-extrabold">{report.kidneyAnalysis.ckdStage}</span></div>
                    </div>
                    <p className="text-xs text-foreground/75 leading-relaxed">
                      {report.kidneyAnalysis.aiInsights}
                    </p>
                  </div>

                  {/* Cardiovascular */}
                  <div className="glass p-6 rounded-3xl border-white/5 space-y-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center">
                        <Heart className="w-4.5 h-4.5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold">Heart Health & BP Analysis</h4>
                        <p className="text-[9px] text-foreground/40 font-mono uppercase">Vascular stress and output</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-xs bg-foreground/[0.01] p-3 rounded-xl border border-card-border font-mono">
                      <div>BP Systolic: <span className="text-foreground font-extrabold">{report.indicators.bloodPressure.systolic} mmHg</span></div>
                      <div>BP Diastolic: <span className="text-foreground font-extrabold">{report.indicators.bloodPressure.diastolic} mmHg</span></div>
                      <div className="col-span-2">Risk Level: <span className="text-foreground font-extrabold">{report.indicators.bloodPressure.riskLevel}</span></div>
                    </div>
                    <p className="text-xs text-foreground/75 leading-relaxed">
                      {report.kidneyAnalysis.bpImpact}
                    </p>
                  </div>

                  {/* Metabolic Sugar */}
                  <div className="glass p-6 rounded-3xl border-white/5 space-y-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center">
                        <Activity className="w-4.5 h-4.5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold">Blood Glucose & Insulin</h4>
                        <p className="text-[9px] text-foreground/40 font-mono uppercase">Metabolic glycation vectors</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-xs bg-foreground/[0.01] p-3 rounded-xl border border-card-border font-mono">
                      <div>Glucose: <span className="text-foreground font-extrabold">{report.indicators.glucose.current} mg/dL</span></div>
                      <div>Status: <span className="text-foreground font-extrabold">{report.indicators.glucose.status}</span></div>
                    </div>
                    <p className="text-xs text-foreground/75 leading-relaxed">
                      {report.kidneyAnalysis.diabetesCorrelation}
                    </p>
                  </div>

                  {/* Lung */}
                  <div className="glass p-6 rounded-3xl border-white/5 space-y-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center">
                        <ShieldAlert className="w-4.5 h-4.5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold">Lung & Respiration</h4>
                        <p className="text-[9px] text-foreground/40 font-mono uppercase">Vascular oxygen saturation</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-xs bg-foreground/[0.01] p-3 rounded-xl border border-card-border font-mono">
                      <div>SpO2 level: <span className="text-foreground font-extrabold">{report.indicators.lungFunction.spo2}%</span></div>
                      <div>Resp rate: <span className="text-foreground font-extrabold">{report.indicators.lungFunction.respRate} breaths</span></div>
                    </div>
                    <p className="text-xs text-foreground/75 leading-relaxed">
                      Pulmonary gas exchange rates are {report.indicators.lungFunction.status}. Hypoxic indicators are monitored to ensure adequate vascular delivery.
                    </p>
                  </div>

                </div>

              </div>
            )}

            {/* ============================================================== */}
            {/* PERSONALIZED CARE PLAN TAB                                     */}
            {/* ============================================================== */}
            {activeTab === 'careplan' && (
              <div className="space-y-6">
                
                {/* Warnings first */}
                {report.recommendations.alerts.length > 0 && (
                  <div className="p-4.5 rounded-2xl border border-danger-glow/20 bg-danger-glow/10 text-danger-glow flex items-start gap-3">
                    <ShieldAlert className="w-5 h-5 flex-shrink-0 mt-0.5 animate-bounce" />
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider">Clinical Critical Alert</div>
                      <p className="text-xs mt-1 leading-relaxed font-semibold">
                        {report.recommendations.alerts[0]}
                      </p>
                    </div>
                  </div>
                )}

                {/* Goals Progress bar */}
                <div className="glass p-6 rounded-3xl border-white/5 space-y-3">
                  <div className="flex justify-between items-center text-xs font-bold text-foreground/45 uppercase tracking-wider font-mono">
                    <span>Daily Personalized Goals Progress</span>
                    <span className="text-primary font-bold">
                      {Math.round((Object.values(checkedTasks).filter(Boolean).length / report.recommendations.lifestyle.length) * 100) || 0}% Done
                    </span>
                  </div>
                  <div className="w-full h-2 bg-foreground/[0.05] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-primary to-cyan-500 transition-all duration-500"
                      style={{ width: `${(Object.values(checkedTasks).filter(Boolean).length / report.recommendations.lifestyle.length) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Lifestyle & Diet checklists */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Daily Tasks */}
                  <div className="glass p-6 rounded-3xl border-white/5 space-y-4">
                    <span className="text-xs font-bold text-foreground/45 uppercase tracking-wider font-mono block">
                      Assigned Daily Tasks
                    </span>
                    <div className="space-y-3">
                      {report.recommendations.lifestyle.map((task, idx) => {
                        const isChecked = !!checkedTasks[task];
                        return (
                          <div 
                            key={idx}
                            onClick={() => toggleTask(task)}
                            className={`p-3.5 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${
                              isChecked 
                                ? 'bg-success-glow/[0.02] border-success-glow/20 text-foreground/40'
                                : 'bg-foreground/[0.02] border-card-border hover:bg-foreground/[0.04] text-foreground'
                            }`}
                          >
                            {isChecked ? (
                              <CheckSquare className="w-5 h-5 text-success-glow flex-shrink-0 mt-0.5" />
                            ) : (
                              <Square className="w-5 h-5 text-foreground/30 flex-shrink-0 mt-0.5" />
                            )}
                            <span className={`text-xs font-medium leading-relaxed ${isChecked ? 'line-through' : ''}`}>
                              {task}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Diet & Hydration */}
                  <div className="glass p-6 rounded-3xl border-white/5 space-y-6">
                    <div className="space-y-3">
                      <span className="text-xs font-bold text-foreground/45 uppercase tracking-wider font-mono block">
                        Dietary Constraints
                      </span>
                      <ul className="space-y-2">
                        {report.recommendations.diet.map((item, idx) => (
                          <li key={idx} className="flex gap-2 text-xs text-foreground/75 items-start">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-glow mt-1.5 flex-shrink-0" />
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-3 pt-6 border-t border-card-border">
                      <span className="text-xs font-bold text-foreground/45 uppercase tracking-wider font-mono block">
                        Hydration Directive
                      </span>
                      <p className="text-xs text-foreground/80 leading-relaxed font-semibold">
                        {report.recommendations.hydration[0]}
                      </p>
                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* ============================================================== */}
            {/* BIOMETRIC TRENDS TAB                                           */}
            {/* ============================================================== */}
            {activeTab === 'trends' && (
              <div className="space-y-6">
                
                {/* Metric toggle grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {(['bp', 'glucose', 'egfr', 'heart'] as const).map(metric => (
                    <button
                      key={metric}
                      onClick={() => alert(`Metric selected: ${metric}. Chart updates in display below.`)}
                      className="p-4 rounded-2xl glass hover:bg-foreground/[0.02] border-white/5 text-left transition-all"
                    >
                      <div className="text-[10px] text-foreground/40 font-mono font-bold uppercase">
                        {metric === 'bp' && 'Systolic BP'}
                        {metric === 'glucose' && 'Fasting Glucose'}
                        {metric === 'egfr' && 'Kidney eGFR'}
                        {metric === 'heart' && 'Health Score'}
                      </div>
                      <div className="text-xl font-bold mt-1 text-foreground">
                        {metric === 'bp' && `${report.indicators.bloodPressure.systolic} mmHg`}
                        {metric === 'glucose' && `${report.indicators.glucose.current} mg/dL`}
                        {metric === 'egfr' && `${report.kidneyAnalysis.egfr}`}
                        {metric === 'heart' && `${db.healthScore}`}
                      </div>
                    </button>
                  ))}
                </div>

                {/* Recharts progress plot */}
                <div className="glass p-6 rounded-3xl border-white/5 space-y-6">
                  <div>
                    <h3 className="text-base font-bold text-foreground">Clinical Biomarker Trajectory</h3>
                    <p className="text-xs text-foreground/45">Weekly telemetry readings mapping multi-system indices.</p>
                  </div>

                  <div className="w-full h-80">
                    {mounted ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={report.progress.weekly} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--card-border)" />
                          <XAxis dataKey="label" stroke="rgba(156, 163, 175, 0.4)" style={{ fontSize: '10px' }} />
                          <YAxis domain={[40, 160]} stroke="rgba(156, 163, 175, 0.4)" style={{ fontSize: '10px' }} />
                          <Tooltip contentStyle={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '12px' }} />
                          <Line type="monotone" name="Systolic BP" dataKey="bpSystolic" stroke="var(--primary)" strokeWidth={3} />
                          <Line type="monotone" name="Glucose" dataKey="glucose" stroke="var(--color-warning-glow)" strokeWidth={2.5} />
                          <Line type="monotone" name="eGFR" dataKey="egfr" stroke="var(--color-cyan-glow)" strokeWidth={2.5} />
                          <Line type="monotone" name="Heart Score" dataKey="heartScore" stroke="var(--color-danger-glow)" strokeWidth={2.5} />
                        </LineChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs text-foreground/40 font-mono">
                        LOADING VISUALIZATION...
                      </div>
                    )}
                  </div>
                </div>

              </div>
            )}

            {/* ============================================================== */}
            {/* AI HEALTH ASSISTANT TAB                                        */}
            {/* ============================================================== */}
            {activeTab === 'chat' && (
              <div className="glass rounded-3xl border-white/5 flex flex-col h-[500px] overflow-hidden bg-background/40">
                {/* Chat Header */}
                <div className="p-4 border-b border-card-border flex items-center justify-between bg-background/50">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary to-cyan-500 flex items-center justify-center text-white shadow-md">
                      <BrainCircuit className="w-5 h-5 animate-pulse" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-foreground">AI Health Intelligence Assistant</div>
                      <div className="text-[9px] text-foreground/40 font-mono uppercase">ONLINE • CLINICAL_NLP_ACTIVE</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-warning-glow/10 text-warning-glow text-[9px] font-bold uppercase tracking-wider font-mono">
                    <Info className="w-3 h-3" />
                    <span>Informational Only</span>
                  </div>
                </div>

                {/* Chat messages stream */}
                <div className="flex-1 p-4 overflow-y-auto space-y-4">
                  {chatMessages.map((msg, idx) => (
                    <div 
                      key={idx}
                      className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-[75%] p-3.5 rounded-2xl text-xs leading-relaxed space-y-1 ${
                        msg.sender === 'user'
                          ? 'bg-primary text-white rounded-tr-none'
                          : 'glass border-card-border text-foreground rounded-tl-none bg-background/80'
                      }`}>
                        <p>{msg.text}</p>
                        <span className={`text-[8px] font-mono block text-right ${
                          msg.sender === 'user' ? 'text-white/60' : 'text-foreground/40'
                        }`}>
                          {msg.time}
                        </span>
                      </div>
                    </div>
                  ))}

                  {isChatTyping && (
                    <div className="flex justify-start">
                      <div className="glass p-3.5 rounded-2xl rounded-tl-none border-card-border flex items-center gap-1.5 bg-background/80">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  )}
                  <div ref={chatBottomRef} />
                </div>

                {/* Suggestions triggers */}
                <div className="p-3 border-t border-card-border bg-foreground/[0.01] flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-none">
                  {[
                    'Explain my eGFR rating',
                    'How can I lower my blood pressure?',
                    'Explain my blood sugar analysis'
                  ].map(sug => (
                    <button
                      key={sug}
                      onClick={() => setChatInput(sug)}
                      className="px-3 py-1.5 rounded-xl border border-card-border bg-card hover:bg-foreground/[0.02] text-[10px] font-semibold text-foreground/80 cursor-pointer"
                    >
                      {sug}
                    </button>
                  ))}
                </div>

                {/* Input form */}
                <form onSubmit={handleChatSend} className="p-3 border-t border-card-border flex gap-2.5 bg-background/50">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ask about your laboratory diagnostics..."
                    className="flex-1 px-4 py-2.5 text-xs rounded-xl border border-card-border bg-foreground/[0.01] hover:border-primary/20 focus:border-primary focus:bg-background/80 outline-none transition-all"
                  />
                  <button
                    type="submit"
                    className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center hover:opacity-95 shadow-md shadow-primary/20 active:scale-95 transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            )}

            {/* ============================================================== */}
            {/* APPOINTMENT SCHEDULER TAB                                      */}
            {/* ============================================================== */}
            {activeTab === 'appointments' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                
                {/* Form column */}
                <div className="lg:col-span-7 glass p-6 rounded-3xl border-white/5">
                  <h3 className="text-base font-bold text-foreground mb-6">Schedule Telehealth Consultation</h3>
                  
                  <form onSubmit={handleBookingSubmit} className="space-y-4">
                    {/* Specialty */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-foreground/45 uppercase tracking-wider">Clinical Specialty</label>
                      <select
                        value={selectedDept}
                        onChange={(e) => {
                          setSelectedDept(e.target.value);
                          if (e.target.value === 'Cardiology') {
                            setSelectedDoc('Dr. Robert Sterling, MD (Cardiologist)');
                          } else if (e.target.value === 'Nephrology') {
                            setSelectedDoc('Dr. Sarah Jenkins, MD (Nephrologist)');
                          } else {
                            setSelectedDoc('Dr. Carter, MD (General Medicine)');
                          }
                        }}
                        className="w-full px-3.5 py-3 text-xs rounded-xl border border-card-border bg-foreground/[0.01] outline-none"
                      >
                        <option>General Wellness</option>
                        <option>Nephrology</option>
                        <option>Cardiology</option>
                      </select>
                    </div>

                    {/* Clinician */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-foreground/45 uppercase tracking-wider">Assigned Practitioner</label>
                      <input
                        type="text"
                        readOnly
                        value={selectedDoc}
                        className="w-full px-3.5 py-3 text-xs rounded-xl border border-card-border bg-foreground/[0.03] outline-none"
                      />
                    </div>

                    {/* Date Time grid */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-foreground/45 uppercase tracking-wider">Consultation Date</label>
                        <input
                          type="date"
                          value={selectedDate}
                          onChange={(e) => setSelectedDate(e.target.value)}
                          className="w-full px-3.5 py-3 text-xs rounded-xl border border-card-border bg-foreground/[0.01] outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-foreground/45 uppercase tracking-wider">Time Slot</label>
                        <select
                          value={selectedTime}
                          onChange={(e) => setSelectedTime(e.target.value)}
                          className="w-full px-3.5 py-3 text-xs rounded-xl border border-card-border bg-foreground/[0.01] outline-none"
                        >
                          <option>09:00 AM</option>
                          <option>10:00 AM</option>
                          <option>11:30 AM</option>
                          <option>02:00 PM</option>
                          <option>03:30 PM</option>
                        </select>
                      </div>
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={isBooked}
                      className="w-full py-3 mt-4 rounded-xl bg-gradient-to-r from-primary to-cyan-500 text-white font-semibold text-xs flex items-center justify-center gap-2 hover:opacity-95 shadow-md active:scale-98 transition-all cursor-pointer"
                    >
                      {isBooked ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <>
                          <span>Secure Appointment Slot</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                </div>

                {/* Help column */}
                <div className="lg:col-span-5 glass p-6 rounded-3xl border-white/5 space-y-4">
                  <div className="text-xs font-bold text-foreground/45 uppercase tracking-wider font-mono">
                    Telehealth Clearance
                  </div>

                  <div className="p-4 rounded-xl border border-card-border bg-foreground/[0.01] text-xs text-foreground/60 leading-relaxed space-y-3">
                    <p>
                      * Telemedicine systems are fully integrated with patient EHR nodes.
                    </p>
                    <p>
                      * Consultations are recorded under HIPAA-compliant 256-bit secure loops. Your doctor will have immediate access to your uploaded report presets.
                    </p>
                  </div>
                </div>

              </div>
            )}

            {/* ============================================================== */}
            {/* SETTINGS TAB                                                  */}
            {/* ============================================================== */}
            {activeTab === 'settings' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                
                {/* Options Panel */}
                <div className="lg:col-span-7 glass p-6 rounded-3xl border-white/5 space-y-6">
                  
                  {/* Language */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-foreground/45 uppercase tracking-wider flex items-center gap-1.5">
                      <Globe className="w-4 h-4 text-primary" />
                      <span>Interface Language</span>
                    </label>
                    <div className="flex gap-2">
                      {[
                        { code: 'en', label: 'English' },
                        { code: 'es', label: 'Español' },
                        { code: 'fr', label: 'Français' },
                        { code: 'de', label: 'Deutsch' }
                      ].map(lang => (
                        <button
                          key={lang.code}
                          onClick={() => setSelectedLanguage(lang.code)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                            selectedLanguage === lang.code
                              ? 'bg-primary text-white border-primary shadow-sm'
                              : 'bg-card border-card-border text-foreground/80 hover:bg-foreground/[0.02]'
                          }`}
                        >
                          {lang.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Dark Mode */}
                  <div className="pt-4 border-t border-card-border flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-foreground">Global Light/Dark Theme</div>
                      <p className="text-[10px] text-foreground/45 mt-0.5">Toggle interface design palettes.</p>
                    </div>
                    <button
                      onClick={() => setDarkModeActive(!darkModeActive)}
                      className={`w-12 h-6.5 rounded-full p-1 transition-all ${
                        darkModeActive ? 'bg-primary flex justify-end' : 'bg-foreground/20 flex justify-start'
                      }`}
                    >
                      <span className="w-4.5 h-4.5 rounded-full bg-background shadow-md block" />
                    </button>
                  </div>

                  {/* Notifications */}
                  <div className="pt-4 border-t border-card-border space-y-3">
                    <div>
                      <div className="text-xs font-bold text-foreground">Notification Channels</div>
                      <p className="text-[10px] text-foreground/45 mt-0.5">Configure clinical notifications alerts delivery.</p>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="flex items-center gap-3 text-xs text-foreground/80 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={notifyEmail}
                          onChange={(e) => setNotifyEmail(e.target.checked)}
                          className="rounded border-card-border text-primary outline-none"
                        />
                        <span>Email Notifications</span>
                      </label>
                      <label className="flex items-center gap-3 text-xs text-foreground/80 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={notifySMS}
                          onChange={(e) => setNotifySMS(e.target.checked)}
                          className="rounded border-card-border text-primary outline-none"
                        />
                        <span>SMS Text Notifications</span>
                      </label>
                    </div>
                  </div>

                </div>

                {/* Profile update panel */}
                <div className="lg:col-span-5 glass p-6 rounded-3xl border-white/5 space-y-4">
                  <div className="text-xs font-bold text-foreground/45 uppercase tracking-wider font-mono flex items-center gap-2">
                    <User className="w-4.5 h-4.5 text-primary" />
                    <span>Demographics Baseline</span>
                  </div>

                  <div className="space-y-3 font-mono text-xs bg-foreground/[0.01] p-4 rounded-xl border border-card-border">
                    <div>ROLE: <span className="text-foreground font-extrabold uppercase">{userProfile.role}</span></div>
                    <div>PATIENT_NAME: <span className="text-foreground font-extrabold">{userProfile.name}</span></div>
                    <div>PATIENT_EMAIL: <span className="text-foreground font-extrabold">{userProfile.email}</span></div>
                    <div>ENCRYPTION_KEY: <span className="text-foreground font-bold">AES_256_GCM</span></div>
                  </div>
                </div>

              </div>
            )}

          </motion.div>
        </AnimatePresence>

      </main>

    </div>
  );
}
