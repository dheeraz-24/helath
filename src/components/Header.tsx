'use client';

import React, { useState, useEffect } from 'react';
import { Activity, Sun, Moon, Upload, User, LogIn, Menu, X, Shield, Sparkles, LayoutDashboard } from 'lucide-react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  onUploadClick: () => void;
  pageMode: 'landing' | 'auth' | 'patient' | 'doctor';
  setPageMode: (mode: 'landing' | 'auth' | 'patient' | 'doctor') => void;
  isLoggedIn: boolean;
  userProfile: { name: string; email: string; role: 'patient' | 'doctor'; language: string };
  onLoginClick: () => void;
  onLogout: () => void;
}

export default function Header({ 
  darkMode, 
  setDarkMode, 
  onUploadClick,
  pageMode,
  setPageMode,
  isLoggedIn,
  userProfile,
  onLoginClick,
  onLogout
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const landingLinks = [
    { name: 'Features', href: '#features' },
    { name: 'How It Works', href: '#intake' },
    { name: 'Clinical Core', href: '#engine' },
    { name: 'Biometrics', href: '#progress' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${
      isScrolled || pageMode !== 'landing'
        ? 'bg-background/80 backdrop-blur-md border-b border-card-border shadow-sm' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <button 
          onClick={() => setPageMode('landing')}
          className="flex items-center gap-2 group cursor-pointer text-left"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary via-cyan-500 to-purple-500 flex items-center justify-center text-white shadow-md shadow-primary/20 group-hover:scale-105 transition-transform">
            <Activity className="w-5 h-5 animate-pulse-slow" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-sm sm:text-base tracking-tight text-foreground leading-none">
              Health <span className="text-primary">Intelligence</span>
            </span>
            <span className="text-[8px] text-foreground/50 tracking-wider font-semibold uppercase mt-0.5">Platform</span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {pageMode === 'landing' ? (
            landingLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3 py-2 text-xs font-semibold text-foreground/75 hover:text-primary rounded-lg hover:bg-foreground/[0.03] transition-colors"
              >
                {link.name}
              </a>
            ))
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPageMode('landing')}
                className="px-3 py-2 text-xs font-bold text-foreground/75 hover:text-primary rounded-lg"
              >
                Landing Page
              </button>
              {isLoggedIn && (
                <>
                  <button
                    onClick={() => setPageMode('patient')}
                    className={`px-3 py-2 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all ${
                      pageMode === 'patient' 
                        ? 'bg-primary/10 text-primary' 
                        : 'text-foreground/75 hover:text-primary'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Patient Workspace</span>
                  </button>
                  <button
                    onClick={() => setPageMode('doctor')}
                    className={`px-3 py-2 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all ${
                      pageMode === 'doctor' 
                        ? 'bg-purple-glow/10 text-purple-glow' 
                        : 'text-foreground/75 hover:text-primary'
                    }`}
                  >
                    <Shield className="w-3.5 h-3.5" />
                    <span>Clinician Console</span>
                  </button>
                </>
              )}
            </div>
          )}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          
          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="w-10 h-10 rounded-xl glass hover:bg-foreground/[0.05] flex items-center justify-center text-foreground/80 hover:text-foreground transition-colors cursor-pointer"
            aria-label="Toggle theme"
          >
            {darkMode ? (
              <Sun className="w-5 h-5 text-amber-400" />
            ) : (
              <Moon className="w-5 h-5 text-slate-700" />
            )}
          </button>

          {/* User Profile / Auth Toggle */}
          {isLoggedIn ? (
            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={() => setPageMode(userProfile.role === 'doctor' ? 'doctor' : 'patient')}
                className="flex items-center gap-2 px-3 py-2 rounded-xl border border-card-border bg-card/50 hover:bg-foreground/[0.02] text-xs font-bold transition-all cursor-pointer"
              >
                <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
                  {userProfile.name[0]}
                </div>
                <span className="max-w-[80px] truncate">{userProfile.name.split(' ')[0]}</span>
              </button>
              <button
                onClick={onLogout}
                className="px-3.5 py-2 text-xs font-bold text-danger-glow border border-danger-glow/20 bg-danger-glow/5 hover:bg-danger-glow/10 rounded-xl transition-all cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <button
              onClick={onLoginClick}
              className="hidden sm:flex items-center gap-2 px-4 py-2 text-xs font-bold text-foreground border border-card-border hover:bg-foreground/[0.02] rounded-xl active:scale-98 transition-all cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>Portal Sign In</span>
            </button>
          )}

          {/* Upload Primary CTA (visible only on landing) */}
          {pageMode === 'landing' && (
            <button
              onClick={onUploadClick}
              className="hidden sm:flex items-center gap-2 px-4 py-2 text-xs font-bold text-white rounded-xl bg-gradient-to-r from-primary to-cyan-500 hover:opacity-95 shadow-md shadow-primary/25 active:scale-98 transition-all cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              <span>Upload Report</span>
            </button>
          )}

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-10 h-10 rounded-xl glass flex items-center justify-center text-foreground hover:bg-foreground/[0.05] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-card-border bg-background/95 backdrop-blur-md px-4 py-4 space-y-3 shadow-lg"
          >
            {pageMode === 'landing' ? (
              landingLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-xl text-xs font-semibold text-foreground/75 hover:bg-foreground/[0.02] hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              ))
            ) : (
              <>
                <button
                  onClick={() => {
                    setPageMode('landing');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-foreground/75 hover:bg-foreground/[0.02]"
                >
                  Landing Page
                </button>
                {isLoggedIn && (
                  <>
                    <button
                      onClick={() => {
                        setPageMode('patient');
                        setMobileMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-foreground/75 hover:bg-foreground/[0.02] flex items-center gap-2"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-primary" />
                      <span>Patient Workspace</span>
                    </button>
                    <button
                      onClick={() => {
                        setPageMode('doctor');
                        setMobileMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-foreground/75 hover:bg-foreground/[0.02] flex items-center gap-2"
                    >
                      <Shield className="w-3.5 h-3.5 text-purple-glow" />
                      <span>Clinician Console</span>
                    </button>
                  </>
                )}
              </>
            )}

            {/* Mobile CTAs */}
            <div className="pt-3 border-t border-card-border space-y-2">
              {isLoggedIn ? (
                <div className="space-y-2">
                  <div className="px-3 py-2 rounded-xl bg-foreground/[0.02] text-xs font-semibold text-foreground truncate">
                    Signed in as: {userProfile.name}
                  </div>
                  <button
                    onClick={() => {
                      onLogout();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full py-2.5 rounded-xl border border-danger-glow/20 bg-danger-glow/5 text-danger-glow text-xs font-bold flex items-center justify-center cursor-pointer"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    onLoginClick();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2.5 rounded-xl border border-card-border bg-card text-foreground text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Portal Sign In</span>
                </button>
              )}
              {pageMode === 'landing' && (
                <button
                  onClick={() => {
                    onUploadClick();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2.5 rounded-xl bg-primary text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Upload className="w-4 h-4" />
                  <span>Upload Report</span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Progress Bar (Only visible on landing) */}
      {pageMode === 'landing' && (
        <motion.div 
          className="h-[2px] bg-gradient-to-r from-primary via-cyan-500 to-purple-500 origin-left"
          style={{ scaleX }}
        />
      )}
    </header>
  );
}
