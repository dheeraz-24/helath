'use client';

import React, { useState } from 'react';
import { Heart, Activity, Wind, Eye, Sparkles, RefreshCw, Layers } from 'lucide-react';
import { motion } from 'framer-motion';

interface SystemNode {
  id: string;
  label: string;
  color: string;
  bgClass: string;
  borderClass: string;
  icon: React.ElementType;
  x: number;
  y: number;
  explanation: string;
  correlations: {
    target: string;
    impact: string;
  }[];
}

export default function DiagnosticEngine() {
  const [selectedNode, setSelectedNode] = useState<string>('heart');

  const nodes: Record<string, SystemNode> = {
    heart: {
      id: 'heart',
      label: 'Heart Health',
      color: '#ef4444',
      bgClass: 'bg-red-500/10 text-red-500',
      borderClass: 'border-red-500/30 hover:border-red-500',
      icon: Heart,
      x: 150,
      y: 50,
      explanation: 'Maintains pressure and blood supply. When renal filtration drops, fluid retention increases blood volume, straining ventricular output and leading to myocardial hypertrophy.',
      correlations: [
        { target: 'Kidney', impact: 'Decreased cardiac output drops renal perfusion pressure, lowering eGFR.' },
        { target: 'Blood Pressure', impact: 'Pumping force and arterial resistance determine systemic blood pressure.' }
      ]
    },
    kidney: {
      id: 'kidney',
      label: 'Kidney Function',
      color: '#06b6d4',
      bgClass: 'bg-cyan-500/10 text-cyan-500',
      borderClass: 'border-cyan-500/30 hover:border-cyan-500',
      icon: RefreshCw,
      x: 245,
      y: 119,
      explanation: 'Regulates fluid balance and filters toxins. Microvascular damage here is accelerated by sustained blood pressure spikes and chronic hyperglycemia.',
      correlations: [
        { target: 'Blood Pressure', impact: 'Kidneys release Renin, directly constricting vessels and elevating BP.' },
        { target: 'Blood Sugar', impact: 'High glucose levels scar the delicate filtering glomeruli (diabetic nephropathy).' }
      ]
    },
    pressure: {
      id: 'pressure',
      label: 'Blood Pressure',
      color: '#a78bfa',
      bgClass: 'bg-purple-500/10 text-purple-500',
      borderClass: 'border-purple-500/30 hover:border-purple-500',
      icon: Activity,
      x: 209,
      y: 231,
      explanation: 'Determines the shear stress applied to vascular walls. Stage 2 hypertension causes mechanical damage to coronary vessels and glomerular filter capillaries alike.',
      correlations: [
        { target: 'Heart', impact: 'Increases cardiac afterload, forcing the heart to pump against higher resistance.' },
        { target: 'Kidney', impact: 'Spikes hydrostatic pressure in glomeruli, triggering albumin filtration leaks.' }
      ]
    },
    sugar: {
      id: 'sugar',
      label: 'Blood Sugar',
      color: '#f59e0b',
      bgClass: 'bg-amber-500/10 text-amber-500',
      borderClass: 'border-amber-500/30 hover:border-amber-500',
      icon: Layers,
      x: 91,
      y: 231,
      explanation: 'Metabolic fuel indicator. Uncontrolled blood sugar causes structural glycation in arterial walls, speeding up plaque formation and decreasing blood vessel flexibility.',
      correlations: [
        { target: 'Kidney', impact: 'Forces high filtration demand, inducing nephron hyperfiltration and burnout.' },
        { target: 'Lungs', impact: 'Inhibits microvascular oxygen diffusion in alveolar tissue via systemic glycation.' }
      ]
    },
    lungs: {
      id: 'lungs',
      label: 'Lungs & Oxygen',
      color: '#3b82f6',
      bgClass: 'bg-blue-500/10 text-blue-500',
      borderClass: 'border-blue-500/30 hover:border-blue-500',
      icon: Wind,
      x: 55,
      y: 119,
      explanation: 'Governs hemoglobin saturation. Low baseline SpO₂ triggers cellular hypoxia, causing the kidneys to overproduce erythropoietin and increasing systemic vascular resistance.',
      correlations: [
        { target: 'Heart', impact: 'Hypoxia causes coronary artery dilation, raising resting heart rates to meet demand.' },
        { target: 'Blood Pressure', impact: 'Pulmonary pressure changes influence venous return and cardiac output.' }
      ]
    }
  };

  const getConnections = () => {
    // Generate loop path connections
    return [
      { from: 'heart', to: 'kidney' },
      { from: 'kidney', to: 'pressure' },
      { from: 'pressure', to: 'sugar' },
      { from: 'sugar', to: 'lungs' },
      { from: 'lungs', to: 'heart' },
      // Cross correlations
      { from: 'heart', to: 'pressure' },
      { from: 'kidney', to: 'sugar' }
    ];
  };

  return (
    <section id="engine" className="py-20 relative overflow-hidden bg-foreground/[0.01]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-purple-glow">Clinical Mapping</h2>
          <p className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            AI Diagnostic Engine
          </p>
          <p className="text-base text-foreground/60">
            Why isolate metrics? Our clinical diagnostic AI maps bi-directional feedback loops between organs to pinpoint early multi-system declines.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Interactive Circular Node Diagram */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[400px] aspect-square rounded-3xl glass p-6 border shadow-2xl flex items-center justify-center">
              
              {/* SVG Connecting Paths */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 300 300">
                <defs>
                  <linearGradient id="gradient-line" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2563eb" />
                    <stop offset="50%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#7c3aed" />
                  </linearGradient>
                </defs>
                {getConnections().map((conn, idx) => {
                  const nodeFrom = nodes[conn.from];
                  const nodeTo = nodes[conn.to];
                  const isActive = selectedNode === conn.from || selectedNode === conn.to;
                  
                  return (
                    <g key={idx}>
                      <line
                        x1={nodeFrom.x}
                        y1={nodeFrom.y}
                        x2={nodeTo.x}
                        y2={nodeTo.y}
                        stroke={isActive ? 'url(#gradient-line)' : 'var(--card-border)'}
                        strokeWidth={isActive ? '2' : '1'}
                        className={`transition-all duration-500 ${isActive ? 'animate-flow opacity-100' : 'opacity-35'}`}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Central AI Processor Core */}
              <div className="absolute w-20 h-20 rounded-full glass border-primary/20 flex flex-col items-center justify-center text-center shadow-lg shadow-primary/5">
                <Sparkles className="w-6 h-6 text-primary animate-pulse-slow" />
                <span className="text-[9px] font-bold text-foreground/50 mt-1 uppercase tracking-wider font-mono">Insight Core</span>
              </div>

              {/* Node Elements */}
              {Object.values(nodes).map((node) => {
                const Icon = node.icon;
                const isSelected = selectedNode === node.id;
                
                return (
                  <motion.button
                    key={node.id}
                    onClick={() => setSelectedNode(node.id)}
                    style={{
                      position: 'absolute',
                      left: `${(node.x / 300) * 100}%`,
                      top: `${(node.y / 300) * 100}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    className={`w-12 h-12 rounded-2xl glass flex items-center justify-center shadow-md border cursor-pointer transition-all duration-300 ${
                      isSelected ? node.bgClass + ' border-' + node.id : node.borderClass
                    }`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon className="w-5 h-5" style={{ color: isSelected ? node.color : 'inherit' }} />
                    
                    {/* Pulsing indicator if selected */}
                    {isSelected && (
                      <div 
                        className="absolute inset-0 rounded-2xl border-2 animate-ping" 
                        style={{ borderColor: node.color, animationDuration: '2s' }} 
                      />
                    )}

                    {/* Small text label under node */}
                    <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-bold text-foreground/50 uppercase tracking-wider">
                      {node.label.split(' ')[0]}
                    </span>
                  </motion.button>
                );
              })}

            </div>
          </div>

          {/* Right Column: Interactive Correlation Explanation */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* System Breakdown Card */}
            <motion.div 
              key={selectedNode}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="glass p-6 rounded-2xl border-white/5 space-y-4"
            >
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${nodes[selectedNode].bgClass}`}>
                  {React.createElement(nodes[selectedNode].icon, { className: 'w-6 h-6' })}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">{nodes[selectedNode].label}</h3>
                  <p className="text-[10px] text-foreground/40 font-mono uppercase">Interconnected Physiology</p>
                </div>
              </div>

              <p className="text-sm text-foreground/75 leading-relaxed">
                {nodes[selectedNode].explanation}
              </p>

              {/* Feed-forward correlation points */}
              <div className="space-y-3 pt-4 border-t border-card-border">
                <div className="text-xs font-bold text-foreground uppercase tracking-wider font-mono">Active Correlated Feedback Loops</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {nodes[selectedNode].correlations.map((corr, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-foreground/[0.02] border border-card-border space-y-1">
                      <div className="text-[10px] font-bold text-primary flex items-center gap-1">
                        <span>Impacts {corr.target}</span>
                        <Eye className="w-3 h-3" />
                      </div>
                      <p className="text-[11px] text-foreground/60 leading-normal">
                        {corr.impact}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* General Engine description */}
            <div className="p-4 rounded-xl border border-card-border bg-foreground/[0.01] text-xs text-foreground/50 leading-relaxed">
              * By analyzing clinical diagnostic datasets as a complete circuit (instead of running single test-tube checks), the Health Intelligence Platform engine decreases diagnostic blindspots by 43%.
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
