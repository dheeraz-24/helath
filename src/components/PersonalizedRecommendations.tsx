'use client';

import React, { useState } from 'react';
import { Apple, Dumbbell, Pill, Moon, Droplet, Heart, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ReportData } from '../data/reports';

interface PersonalizedRecommendationsProps {
  report: ReportData;
}

type TabType = 'all' | 'diet' | 'exercise' | 'medication' | 'lifestyle' | 'alerts';

export default function PersonalizedRecommendations({ report }: PersonalizedRecommendationsProps) {
  const [activeTab, setActiveTab] = useState<TabType>('all');
  const recs = report.recommendations;

  const categories = [
    { id: 'all', label: 'All Recommendations' },
    { id: 'diet', label: 'Diet & Nutrition' },
    { id: 'exercise', label: 'Physical Exercise' },
    { id: 'medication', label: 'Clinical Meds' },
    { id: 'lifestyle', label: 'Sleep & Hydration' },
    { id: 'alerts', label: 'Emergency Alerts' }
  ];

  // Map recommendations into structured cards
  const getFilteredItems = () => {
    const items: { category: string; content: string; icon: React.ElementType; color: string; bg: string }[] = [];

    if (activeTab === 'all' || activeTab === 'diet') {
      recs.diet.forEach(d => items.push({
        category: 'Diet & Nutrition',
        content: d,
        icon: Apple,
        color: 'text-success-glow',
        bg: 'bg-success-glow/10'
      }));
    }

    if (activeTab === 'all' || activeTab === 'exercise') {
      recs.exercise.forEach(e => items.push({
        category: 'Physical Exercise',
        content: e,
        icon: Dumbbell,
        color: 'text-cyan-glow',
        bg: 'bg-cyan-glow/10'
      }));
    }

    if (activeTab === 'all' || activeTab === 'medication') {
      recs.medication.forEach(m => items.push({
        category: 'Clinical Meds',
        content: m,
        icon: Pill,
        color: 'text-primary',
        bg: 'bg-primary/10'
      }));
    }

    if (activeTab === 'all' || activeTab === 'lifestyle') {
      recs.sleep.forEach(s => items.push({
        category: 'Sleep Cycle',
        content: s,
        icon: Moon,
        color: 'text-purple-glow',
        bg: 'bg-purple-glow/10'
      }));
      recs.hydration.forEach(h => items.push({
        category: 'Hydration',
        content: h,
        icon: Droplet,
        color: 'text-blue-500',
        bg: 'bg-blue-500/10'
      }));
      recs.lifestyle.forEach(l => items.push({
        category: 'Lifestyle',
        content: l,
        icon: Heart,
        color: 'text-rose-500',
        bg: 'bg-rose-500/10'
      }));
    }

    if (activeTab === 'all' || activeTab === 'alerts') {
      recs.alerts.forEach(a => items.push({
        category: 'Critical Alert',
        content: a,
        icon: AlertTriangle,
        color: 'text-danger-glow',
        bg: 'bg-danger-glow/10'
      }));
    }

    return items;
  };

  const filteredItems = getFilteredItems();

  return (
    <section id="recommendations" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">Care Pathway</h2>
          <p className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Personalized Recommendations
          </p>
          <p className="text-base text-foreground/60">
            Tailored physiological guidelines, nutritional limits, and clinical warnings generated automatically by our diagnostic core.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                activeTab === tab.id
                  ? 'bg-primary text-white border-primary shadow-md shadow-primary/10'
                  : 'bg-card border-card-border text-foreground/75 hover:bg-foreground/[0.02]'
              }`}
            >
              {tab.label}
              {tab.id === 'alerts' && recs.alerts.length > 0 && (
                <span className="ml-1.5 px-1.5 py-0.5 text-[9px] font-bold bg-danger-glow text-white rounded-full">
                  {recs.alerts.length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 min-h-[300px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="col-span-full flex flex-col items-center justify-center text-center p-12 glass rounded-2xl border-white/5"
              >
                <AlertTriangle className="w-8 h-8 text-foreground/30 mb-2" />
                <div className="text-sm font-bold text-foreground/50">No High-Risk Alerts Found</div>
                <p className="text-xs text-foreground/40 mt-1">This clinical profile is currently stable with no urgent notifications.</p>
              </motion.div>
            ) : (
              filteredItems.map((item, idx) => {
                const Icon = item.icon;
                const isAlert = item.category === 'Critical Alert';
                
                return (
                  <motion.div
                    layout
                    key={`${item.category}-${idx}`}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className={`p-6 rounded-2xl glass border-white/5 flex flex-col justify-between h-[200px] relative overflow-hidden group ${
                      isAlert ? 'border-danger-glow/30 bg-danger-glow/[0.02]' : 'glass-interactive'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider font-mono ${
                          isAlert ? 'bg-danger-glow/10 text-danger-glow border border-danger-glow/20' : 'bg-foreground/[0.04] text-foreground/60 border border-card-border'
                        }`}>
                          {item.category}
                        </span>
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${item.bg} ${item.color}`}>
                          <Icon className="w-4.5 h-4.5" />
                        </div>
                      </div>
                      
                      <p className="text-sm text-foreground/80 font-medium leading-relaxed">
                        {item.content}
                      </p>
                    </div>

                    <div className="text-[10px] text-foreground/45 border-t border-card-border/80 pt-3">
                      {isAlert ? 'IMMEDIATE CLINICAL ACTION' : 'CLINICAL GUIDELINE'}
                    </div>
                  </motion.div>
                );
              })
            )}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
