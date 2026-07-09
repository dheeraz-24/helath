'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import PatientIntake from '@/components/PatientIntake';
import KeyHealthIndicators from '@/components/KeyHealthIndicators';
import KidneyFunctionAnalysis from '@/components/KidneyFunctionAnalysis';
import DiagnosticEngine from '@/components/DiagnosticEngine';
import PersonalizedRecommendations from '@/components/PersonalizedRecommendations';
import ProgressTracking from '@/components/ProgressTracking';
import DashboardMockup from '@/components/DashboardMockup';
import FeatureGrid from '@/components/FeatureGrid';
import TestimonialsFAQ from '@/components/TestimonialsFAQ';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';

// New Portal Imports
import AuthPortal from '@/components/AuthPortal';
import PatientDashboard from '@/components/PatientDashboard';
import DoctorPortal from '@/components/DoctorPortal';

import { reports, ReportData } from '@/data/reports';
import { Sparkles, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type PageMode = 'landing' | 'auth' | 'patient' | 'doctor';

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);
  const [pageMode, setPageMode] = useState<PageMode>('landing');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userProfile, setUserProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@patientmail.com',
    role: 'patient' as 'patient' | 'doctor',
    language: 'en'
  });

  // Global synchronized reports state
  const [reportsState, setReportsState] = useState<Record<string, ReportData>>(reports);
  const [activeReportId, setActiveReportId] = useState<'default' | 'kidney' | 'cardio'>('default');
  const [isParsing, setIsParsing] = useState(false);
  const [activePatientTab, setActivePatientTab] = useState('overview');
  const [showAuthModal, setShowAuthModal] = useState(false);

  // Sync dark mode class with root html element
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const activeReport = reportsState[activeReportId];

  const handleUpdateDoctorNotes = (reportId: string, notes: string) => {
    setReportsState(prev => ({
      ...prev,
      [reportId]: {
        ...prev[reportId],
        dashboard: {
          ...prev[reportId].dashboard,
          doctorNotes: notes
        }
      }
    }));
  };

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleUploadClick = () => {
    if (isLoggedIn) {
      if (userProfile.role === 'doctor') {
        setPageMode('doctor');
      } else {
        setPageMode('patient');
        setActivePatientTab('upload');
      }
    } else {
      // In landing page mode, scroll to intake simulation
      scrollTo('intake');
    }
  };

  const handleViewDemo = () => {
    setIsParsing(true);
    
    // Simulate loading a Demo kidney panel
    setTimeout(() => {
      setIsParsing(false);
      setActiveReportId('kidney');
      
      // Auto login as demo patient
      setIsLoggedIn(true);
      setUserProfile({
        name: 'John Doe',
        email: 'john.doe@patientmail.com',
        role: 'patient',
        language: 'en'
      });
      setPageMode('patient');
      setActivePatientTab('overview');
    }, 1500);
  };

  const handleBookDemo = () => {
    if (isLoggedIn) {
      if (userProfile.role === 'patient') {
        setPageMode('patient');
        setActivePatientTab('appointments');
      } else {
        setPageMode('doctor');
      }
    } else {
      setShowAuthModal(true);
    }
  };

  const handleLoginSuccess = (role: 'patient' | 'doctor', name: string, email: string) => {
    setIsLoggedIn(true);
    setUserProfile({
      name,
      email,
      role,
      language: 'en'
    });
    setShowAuthModal(false);
    
    if (role === 'doctor') {
      setPageMode('doctor');
    } else {
      setPageMode('patient');
      setActivePatientTab('overview');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserProfile({
      name: 'John Doe',
      email: 'john.doe@patientmail.com',
      role: 'patient',
      language: 'en'
    });
    setPageMode('landing');
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground selection:bg-primary/20 transition-colors duration-300">
      
      {/* Dynamic Header */}
      <Header 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
        onUploadClick={handleUploadClick}
        pageMode={pageMode}
        setPageMode={setPageMode}
        isLoggedIn={isLoggedIn}
        userProfile={userProfile}
        onLoginClick={() => setShowAuthModal(true)}
        onLogout={handleLogout}
      />

      <main className="flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          
          {/* LANDING PAGE ROUTE */}
          {pageMode === 'landing' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex-1"
            >
              {/* Hero Section */}
              <HeroSection 
                onUploadClick={handleUploadClick} 
                onViewDemo={handleViewDemo} 
              />

              {/* Patient Intake (Upload Simulation) */}
              <PatientIntake 
                onReportSelect={(type) => {
                  setActiveReportId(type);
                  // Auto-login patient to demonstrate portal integration
                  setIsLoggedIn(true);
                  setUserProfile({
                    name: type === 'kidney' ? 'John Doe' : type === 'cardio' ? 'Sarah Jenkins' : 'Michael Chang',
                    email: type === 'kidney' ? 'john.doe@patientmail.com' : type === 'cardio' ? 'sarah.j@patientmail.com' : 'michael.c@patientmail.com',
                    role: 'patient',
                    language: 'en'
                  });
                  setPageMode('patient');
                  setActivePatientTab('analysis');
                }}
                isParsing={isParsing}
                setIsParsing={setIsParsing}
                activeReportId={activeReportId}
              />

              {/* Animated medical dashboard preview on landing page */}
              <div className="py-8 bg-foreground/[0.01] border-t border-b border-card-border">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-6">
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-cyan-glow/10 text-cyan-glow text-xs font-bold uppercase tracking-wider font-mono">
                    <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                    <span>Real-time Visualization Engine Demo</span>
                  </span>
                  <h3 className="text-xl font-bold mt-2">Interactive Biometric Mapping Preview</h3>
                  <p className="text-xs text-foreground/50 max-w-lg mx-auto mt-1">
                    See how physical biomarkers are automatically scanned and cross-referenced in live interactive dashboards.
                  </p>
                </div>
                
                {/* Embedded Dashboard Preview widgets */}
                <DashboardMockup report={activeReport} />
                <DiagnosticEngine />
                <ProgressTracking report={activeReport} />
              </div>

              {/* Feature Grid */}
              <FeatureGrid />

              {/* Testimonials & FAQs */}
              <TestimonialsFAQ />

              {/* Final CTA */}
              <FinalCTA 
                onUploadClick={handleUploadClick} 
                onBookDemo={handleBookDemo} 
              />
            </motion.div>
          )}

          {/* PATIENT PORTAL ROUTE */}
          {pageMode === 'patient' && (
            <motion.div
              key="patient"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex-1 flex flex-col"
            >
              <PatientDashboard
                userProfile={userProfile}
                reportsState={reportsState}
                activeReportId={activeReportId}
                setActiveReportId={setActiveReportId}
                activeTab={activePatientTab}
                setActiveTab={setActivePatientTab}
                onLogout={handleLogout}
              />
            </motion.div>
          )}

          {/* CLINICIAN / DOCTOR PORTAL ROUTE */}
          {pageMode === 'doctor' && (
            <motion.div
              key="doctor"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex-1 flex flex-col"
            >
              <DoctorPortal
                reportsState={reportsState}
                onUpdateDoctorNotes={handleUpdateDoctorNotes}
                onLogout={handleLogout}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Footer (only visible on Landing page) */}
      {pageMode === 'landing' && <Footer />}

      {/* Secure Authentication Modal overlay */}
      <AnimatePresence>
        {showAuthModal && (
          <AuthPortal
            onLoginSuccess={handleLoginSuccess}
            onClose={() => setShowAuthModal(false)}
          />
        )}
      </AnimatePresence>

      {/* Global simulated loading screen while parsing */}
      {isParsing && (
        <div className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-md flex flex-col items-center justify-center text-center p-4">
          <div className="glass p-8 rounded-3xl border-primary/20 max-w-sm space-y-6 shadow-2xl flex flex-col items-center">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-primary to-cyan-500 flex items-center justify-center text-white shadow-lg animate-pulse-slow">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-foreground">AI Diagnostic Ingestion</h3>
              <p className="text-xs text-foreground/50 leading-relaxed">
                Reading clinical report structures and mapping multi-system baseline values. Please wait...
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-success-glow/10 text-success-glow text-[10px] font-bold uppercase tracking-wider font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Secure Sandboxed Ingestion</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
