'use client';

import React, { useState } from 'react';
import { Star, ChevronDown, HelpCircle, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FAQItem {
  q: string;
  a: string;
}

export default function TestimonialsFAQ() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

  const testimonials = [
    {
      quote: "The AI helped detect early kidney disease before symptoms appeared, allowing me to take proactive measures immediately.",
      author: "Sarah M.",
      condition: "Kidney Health Patient",
      rating: 5
    },
    {
      quote: "The personalized recommendations significantly improved my blood pressure. In 3 months, my systolic fell from 145 to 122.",
      author: "David K.",
      condition: "Hypertension Patient",
      rating: 5
    },
    {
      quote: "An incredible platform for proactive healthcare. As a physician, I find the multi-system correlation map extremely useful.",
      author: "Dr. Helen S., MD",
      condition: "Clinical Consultant",
      rating: 5
    }
  ];

  const faqs: FAQItem[] = [
    {
      q: "How does the AI analyze my reports?",
      a: "The diagnostic core uses advanced optical character recognition (OCR) and Natural Language Processing (NLP) to extract structural clinical metrics from PDFs or scans. The parsed values (such as creatinine, blood glucose, and hemoglobin) are then evaluated through medical algorithms referenced against peer-reviewed healthcare standards."
    },
    {
      q: "Is my personal medical data secure?",
      a: "Yes. Data security is our highest priority. All uploads are encrypted in transit and at rest using AES-256 bit keys. Our cloud sandbox is fully HIPAA-compliant. Furthermore, personally identifiable information (PII) is automatically decoupled from health parameters before passing through the diagnostics model."
    },
    {
      q: "Which types of reports are supported?",
      a: "We support standard laboratory reports including Complete Blood Count (CBC), Basic Metabolic Panel (BMP), Comprehensive Metabolic Panel (CMP), Lipid Panels, Urinalysis, Renal Clearance panels, and vitals history logs. We support PDF, JPEG, and PNG formats."
    },
    {
      q: "How accurate are the AI diagnostic insights?",
      a: "Our extraction parser achieves 99.8% precision on typed medical documentation. The correlation system references official clinical models (e.g., AHA/ACC for cardiovascular risk, KDIGO for kidney disease staging). However, these insights are for educational purposes and must be verified by a licensed clinician."
    },
    {
      q: "Can doctors use this platform directly?",
      a: "Yes. Physicians and clinical providers use our dashboard to monitor patient progress over long intervals, review systemic correlations, and use the automated summaries to accelerate clinical checkups."
    }
  ];

  return (
    <section id="faq" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 relative">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Testimonials (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">Reviews</h2>
              <h3 className="text-3xl font-extrabold tracking-tight">
                What Patients Say
              </h3>
              <p className="text-sm text-foreground/60 leading-relaxed">
                Hear from patients who have successfully reversed metabolic strain, stabilized renal markers, and managed arterial pressure.
              </p>
            </div>

            <div className="space-y-6">
              {testimonials.map((t, idx) => (
                <div 
                  key={idx} 
                  className="glass p-5 rounded-2xl border-white/5 space-y-3 relative hover:scale-[1.01] transition-transform"
                >
                  <Quote className="absolute top-4 right-4 w-10 h-10 text-primary/5 pointer-events-none" />
                  
                  {/* Rating Stars */}
                  <div className="flex gap-0.5 text-amber-500">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  
                  <p className="text-sm text-foreground/80 font-medium leading-relaxed italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  
                  <div className="pt-2 flex items-center gap-2 border-t border-card-border/60">
                    <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                      {t.author[0]}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-foreground">{t.author}</div>
                      <div className="text-[10px] text-foreground/45 font-mono uppercase">{t.condition}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: FAQ Accordion (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-purple-glow">Questions</h2>
              <h3 className="text-3xl font-extrabold tracking-tight">
                Frequently Asked Questions
              </h3>
              <p className="text-sm text-foreground/60 leading-relaxed">
                Have questions about our clinical validation, sandboxing protocols, or document processing? Find key details here.
              </p>
            </div>

            {/* Accordion list */}
            <div className="space-y-4">
              {faqs.map((faq, idx) => {
                const isOpen = openFAQ === idx;
                
                return (
                  <div 
                    key={idx}
                    className="glass rounded-2xl border-white/5 overflow-hidden transition-colors"
                  >
                    <button
                      onClick={() => setOpenFAQ(isOpen ? null : idx)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-bold text-foreground text-sm hover:bg-foreground/[0.01] transition-colors"
                    >
                      <span className="flex items-center gap-2.5">
                        <HelpCircle className="w-4 h-4 text-primary flex-shrink-0" />
                        <span>{faq.q}</span>
                      </span>
                      <ChevronDown className={`w-4 h-4 text-foreground/40 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`} />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: 'auto' }}
                          exit={{ height: 0 }}
                          transition={{ duration: 0.3, ease: 'easeInOut' }}
                        >
                          <div className="px-6 pb-6 pt-1 text-xs text-foreground/65 leading-relaxed border-t border-card-border/50">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
