'use client';

import React from 'react';
import { Activity, ShieldCheck, Mail, Globe, GitFork } from 'lucide-react';

export default function Footer() {
  const footerLinks = [
    {
      title: 'Product',
      links: [
        { label: 'Ingestion Engine', href: '#' },
        { label: 'Multi-System Diagnostics', href: '#' },
        { label: 'Progress Metrics', href: '#' },
        { label: 'HIPAA Cloud Sandbox', href: '#' },
      ]
    },
    {
      title: 'Features',
      links: [
        { label: 'eGFR Kidney Stage', href: '#' },
        { label: 'ASCVD Cardiovascular', href: '#' },
        { label: 'HbA1c Blood Glucose', href: '#' },
        { label: 'SpO2 Lung Saturation', href: '#' },
      ]
    },
    {
      title: 'Resources',
      links: [
        { label: 'Clinical Documentation', href: '#' },
        { label: 'API Integration Docs', href: '#' },
        { label: 'HIPAA Security Blueprint', href: '#' },
        { label: 'Patient Support Portal', href: '#' },
      ]
    },
    {
      title: 'Legal & Privacy',
      links: [
        { label: 'Privacy Regulations', href: '#' },
        { label: 'Terms of Service', href: '#' },
        { label: 'HIPAA Compliance BAA', href: '#' },
        { label: 'Consent Guidelines', href: '#' },
      ]
    }
  ];

  return (
    <footer className="border-t border-card-border bg-foreground/[0.01] pt-16 pb-8 relative overflow-hidden">
      
      {/* Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 relative">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          
          {/* Logo Column */}
          <div className="col-span-2 space-y-4">
            <a href="#hero" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-cyan-500 flex items-center justify-center text-white shadow-md">
                <Activity className="w-4 h-4 animate-pulse-slow" />
              </div>
              <span className="font-bold text-sm tracking-tight text-foreground leading-none">
                Health <span className="text-primary">Intelligence</span>
                <span className="block text-[8px] text-foreground/45 uppercase tracking-wider font-semibold mt-0.5">Platform</span>
              </span>
            </a>
            <p className="text-xs text-foreground/50 leading-relaxed">
              Transforming unstructured diagnostic reports into personalized health insights. From Diagnostic Data to Personalized Care.
            </p>
            <div className="flex items-center gap-2.5 text-[10px] text-foreground/45 bg-foreground/[0.03] border border-card-border px-3 py-1.5 rounded-lg w-fit">
              <ShieldCheck className="w-4 h-4 text-success-glow" />
              <span>SOC2 TYPE II Certified Storage</span>
            </div>
          </div>

          {/* Link Columns */}
          {footerLinks.map((col, idx) => (
            <div key={idx} className="space-y-4">
              <h4 className="text-xs font-bold text-foreground uppercase tracking-wider font-mono">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <a 
                      href={link.href} 
                      className="text-xs text-foreground/60 hover:text-primary transition-colors font-medium"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-card-border/60 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-foreground/40 font-medium">
          <div>
            © {new Date().getFullYear()} Health Intelligence Platform. All rights reserved.
          </div>
          
          {/* Disclaimer (Very Important in Healthcare Apps) */}
          <div className="max-w-md text-center sm:text-right leading-relaxed text-[10px] text-foreground/35">
            Disclaimer: Health Intelligence Platform is an automated diagnostic information synthesis core. It is not a licensed medical practice and does not offer formal medical diagnoses or prescriptions.
          </div>

          <div className="flex gap-4">
            <a href="#" className="hover:text-primary transition-colors" aria-label="Github"><GitFork className="w-4 h-4" /></a>
            <a href="#" className="hover:text-primary transition-colors" aria-label="Email"><Mail className="w-4 h-4" /></a>
            <a href="#" className="hover:text-primary transition-colors" aria-label="Website"><Globe className="w-4 h-4" /></a>
          </div>
        </div>

      </div>
    </footer>
  );
}
