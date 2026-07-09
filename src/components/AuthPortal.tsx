'use client';

import React, { useState } from 'react';
import { Shield, Mail, Lock, User, ArrowRight, Activity, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AuthPortalProps {
  onLoginSuccess: (role: 'patient' | 'doctor', name: string, email: string) => void;
  onClose: () => void;
}

type AuthMode = 'login' | 'signup' | 'forgot';

export default function AuthPortal({ onLoginSuccess, onClose }: AuthPortalProps) {
  const [mode, setMode] = useState<AuthMode>('login');
  const [role, setRole] = useState<'patient' | 'doctor'>('patient');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    // Simulate server response
    setTimeout(() => {
      setIsLoading(false);
      if (mode === 'forgot') {
        setMessage({
          type: 'success',
          text: 'A password reset link has been dispatched to your verified email address.',
        });
        return;
      }

      if (mode === 'login') {
        if (email.includes('doctor') || email.includes('carter')) {
          onLoginSuccess('doctor', 'Dr. Adrian Carter', email || 'dr.carter@healthintelligence.org');
        } else {
          onLoginSuccess('patient', name || 'John Doe', email || 'john.doe@patientmail.com');
        }
      } else {
        // Sign up
        onLoginSuccess(role, name || (role === 'doctor' ? 'Dr. Adrian Carter' : 'John Doe'), email || 'user@healthintelligence.org');
      }
    }, 1200);
  };

  const handleQuickLogin = (selectedRole: 'patient' | 'doctor') => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      if (selectedRole === 'doctor') {
        onLoginSuccess('doctor', 'Dr. Adrian Carter', 'dr.carter@healthintelligence.org');
      } else {
        onLoginSuccess('patient', 'John Doe', 'john.doe@patientmail.com');
      }
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md">
      <div className="absolute inset-0" onClick={onClose} />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: -15 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="w-full max-w-md relative z-10 glass rounded-3xl border-white/10 shadow-2xl p-8 bg-background/60 overflow-hidden"
      >
        {/* Glow Effects */}
        <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-primary/10 blur-xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-cyan-500/10 blur-xl pointer-events-none" />

        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-2 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-primary/20">
            <Activity className="w-6 h-6 animate-pulse-slow" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground mt-2">
            {mode === 'login' && 'Welcome Back'}
            {mode === 'signup' && 'Create Workspace'}
            {mode === 'forgot' && 'Reset Access Key'}
          </h2>
          <p className="text-xs text-foreground/50 leading-relaxed max-w-[280px]">
            {mode === 'login' && 'Unlock clinical reports and health analytics summaries.'}
            {mode === 'signup' && 'Join Health Intelligence Platform as a patient or clinician.'}
            {mode === 'forgot' && 'Provide your registered email to dispatch reset instructions.'}
          </p>
        </div>

        {/* Message Banner */}
        <AnimatePresence mode="wait">
          {message && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`p-3 rounded-xl border text-xs font-medium mb-6 ${
                message.type === 'success'
                  ? 'bg-success-glow/10 border-success-glow/20 text-success-glow'
                  : 'bg-danger-glow/10 border-danger-glow/20 text-danger-glow'
              }`}
            >
              {message.text}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Forms */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <>
              {/* Role Selector */}
              <div className="grid grid-cols-2 gap-3 p-1 rounded-xl bg-foreground/[0.03] border border-card-border">
                <button
                  type="button"
                  onClick={() => setRole('patient')}
                  className={`py-2 rounded-lg text-xs font-semibold transition-all ${
                    role === 'patient'
                      ? 'bg-background text-foreground shadow-sm'
                      : 'text-foreground/50 hover:text-foreground'
                  }`}
                >
                  Patient Workspace
                </button>
                <button
                  type="button"
                  onClick={() => setRole('doctor')}
                  className={`py-2 rounded-lg text-xs font-semibold transition-all ${
                    role === 'doctor'
                      ? 'bg-background text-foreground shadow-sm'
                      : 'text-foreground/50 hover:text-foreground'
                  }`}
                >
                  Clinician Portal
                </button>
              </div>

              {/* Name Input */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-foreground/45 uppercase tracking-wider pl-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter full name"
                    className="w-full pl-10 pr-4 py-3 text-sm rounded-xl border border-card-border bg-foreground/[0.01] hover:border-primary/20 focus:border-primary focus:bg-background/80 outline-none transition-all"
                  />
                </div>
              </div>
            </>
          )}

          {/* Email Input */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-foreground/45 uppercase tracking-wider pl-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-10 pr-4 py-3 text-sm rounded-xl border border-card-border bg-foreground/[0.01] hover:border-primary/20 focus:border-primary focus:bg-background/80 outline-none transition-all"
              />
            </div>
          </div>

          {/* Password Input (only login/signup) */}
          {mode !== 'forgot' && (
            <div className="space-y-1">
              <div className="flex justify-between items-center px-1">
                <label className="text-[10px] font-bold text-foreground/45 uppercase tracking-wider">Password</label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={() => setMode('forgot')}
                    className="text-[10px] font-bold text-primary hover:underline"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 text-sm rounded-xl border border-card-border bg-foreground/[0.01] hover:border-primary/20 focus:border-primary focus:bg-background/80 outline-none transition-all"
                />
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-primary to-cyan-500 text-white font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-95 shadow-md shadow-primary/25 active:scale-98 transition-all disabled:opacity-50"
          >
            {isLoading ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <span>
                  {mode === 'login' && 'Verify & Enter'}
                  {mode === 'signup' && 'Provision Account'}
                  {mode === 'forgot' && 'Dispatch Reset Key'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Footer switches */}
        <div className="mt-6 pt-4 border-t border-card-border flex justify-between text-xs">
          {mode === 'login' ? (
            <>
              <span className="text-foreground/40">New to Platform?</span>
              <button onClick={() => setMode('signup')} className="text-primary font-bold hover:underline">
                Register Workspace
              </button>
            </>
          ) : (
            <>
              <span className="text-foreground/40">Already registered?</span>
              <button onClick={() => setMode('login')} className="text-primary font-bold hover:underline">
                Sign In Instead
              </button>
            </>
          )}
        </div>

        {/* Demo Accounts Quick-Fill Section */}
        {mode === 'login' && (
          <div className="mt-6 pt-4 border-t border-card-border text-center">
            <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-wider block mb-2.5">
              Select Demo Access Key
            </span>
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => handleQuickLogin('patient')}
                disabled={isLoading}
                className="flex-1 py-2 px-3 rounded-xl border border-card-border bg-foreground/[0.01] hover:bg-foreground/[0.03] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-glow" />
                <span>Patient Demo</span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('doctor')}
                disabled={isLoading}
                className="flex-1 py-2 px-3 rounded-xl border border-card-border bg-foreground/[0.01] hover:bg-foreground/[0.03] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Shield className="w-3.5 h-3.5 text-purple-glow" />
                <span>Doctor Demo</span>
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
