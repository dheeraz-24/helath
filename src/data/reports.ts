export interface ReportData {
  id: string;
  name: string;
  patientInfo: {
    age: number;
    gender: string;
    date: string;
    summary: string;
  };
  clinicalBaseline: {
    diagnosis: string;
    riskAssessment: string;
    profileSummary: string;
  };
  timeline: {
    onset: string;
    duration: string;
    severity: string;
    painAssessment: string;
    clinicalObs: string;
    aiCorrelation: string;
  }[];
  indicators: {
    glucose: {
      current: number;
      trend: 'up' | 'down' | 'stable';
      status: 'Normal' | 'Prediabetes' | 'Elevated' | 'Critical';
      history: { name: string; value: number }[];
    };
    bloodPressure: {
      systolic: number;
      diastolic: number;
      riskLevel: 'Normal' | 'Elevated' | 'Stage 1 Hypertension' | 'Stage 2 Hypertension' | 'Crisis';
      history: { name: string; systolic: number; diastolic: number }[];
    };
    lungFunction: {
      spo2: number;
      respRate: number;
      status: 'Normal' | 'Mild Hypoxia' | 'Hypoxia';
    };
  };
  kidneyAnalysis: {
    creatinine: number;
    egfr: number;
    ckdStage: string;
    diabetesCorrelation: string;
    bpImpact: string;
    aiInsights: string;
  };
  recommendations: {
    diet: string[];
    exercise: string[];
    medication: string[];
    sleep: string[];
    hydration: string[];
    lifestyle: string[];
    alerts: string[];
  };
  progress: {
    weekly: { label: string; bpSystolic: number; bpDiastolic: number; glucose: number; egfr: number; heartScore: number }[];
    monthly: { label: string; bpSystolic: number; bpDiastolic: number; glucose: number; egfr: number; heartScore: number }[];
    yearly: { label: string; bpSystolic: number; bpDiastolic: number; glucose: number; egfr: number; heartScore: number }[];
  };
  dashboard: {
    healthScore: number;
    upcomingTests: { test: string; date: string }[];
    medications: { name: string; dosage: string; time: string }[];
    doctorNotes: string;
    riskAlerts: { type: 'info' | 'warning' | 'critical'; message: string }[];
  };
}

export const reports: Record<string, ReportData> = {
  default: {
    id: 'default',
    name: 'Standard Wellness Baseline',
    patientInfo: {
      age: 34,
      gender: 'Female',
      date: 'July 8, 2026',
      summary: 'Routine comprehensive physical and wellness screen.'
    },
    clinicalBaseline: {
      diagnosis: 'Optimal Cardiovascular & Metabolic Health',
      riskAssessment: 'Low overall risk across major metabolic and organ systems.',
      profileSummary: 'All vitals and metabolic factors align with standard age-adjusted healthy benchmarks.'
    },
    timeline: [
      {
        onset: 'No active acute symptoms',
        duration: 'N/A',
        severity: '0/10 Pain',
        painAssessment: 'No localizable pain or distress reported.',
        clinicalObs: 'Patient reports feeling energetic with healthy sleep patterns.',
        aiCorrelation: 'Baseline indicators show high correlation with regular aerobic physical exercise (150m/week).'
      }
    ],
    indicators: {
      glucose: {
        current: 88,
        trend: 'stable',
        status: 'Normal',
        history: [{ name: 'Jan', value: 92 }, { name: 'Mar', value: 89 }, { name: 'May', value: 90 }, { name: 'Jul', value: 88 }]
      },
      bloodPressure: {
        systolic: 116,
        diastolic: 74,
        riskLevel: 'Normal',
        history: [
          { name: 'Jan', systolic: 118, diastolic: 76 },
          { name: 'Mar', systolic: 120, diastolic: 78 },
          { name: 'May', systolic: 115, diastolic: 75 },
          { name: 'Jul', systolic: 116, diastolic: 74 }
        ]
      },
      lungFunction: {
        spo2: 99,
        respRate: 14,
        status: 'Normal'
      }
    },
    kidneyAnalysis: {
      creatinine: 0.82,
      egfr: 104,
      ckdStage: 'Stage 1 (Normal)',
      diabetesCorrelation: 'Normal fasting glucose (88 mg/dL) rules out diabetic nephropathy risks.',
      bpImpact: 'Optimal blood pressure (116/74) supports robust renal perfusion and microvascular safety.',
      aiInsights: 'Excellent glomerular filtration rates and normal creatinine levels indicate optimal kidney function. Maintain current hydration and diet.'
    },
    recommendations: {
      diet: ['Maintain balanced diet rich in leafy greens, fiber, and lean protein.', 'Keep sodium intake below 2,300 mg daily.'],
      exercise: ['Aim for 150 minutes of moderate intensity aerobic exercise per week.', 'Incorporate 2 days of strength training.'],
      medication: ['No prescription medications indicated.', 'Continue daily Vitamin D3 + Omega-3 supplements.'],
      sleep: ['Maintain 7.5 - 8 hours of sleep per night.', 'Set consistent sleep-wake cycles.'],
      hydration: ['Aim for 2.5 - 3 liters of water intake daily.'],
      lifestyle: ['Perform yearly standard wellness screen.', 'Practice daily mindfulness or stress management techniques.'],
      alerts: []
    },
    progress: {
      weekly: [
        { label: 'Mon', bpSystolic: 115, bpDiastolic: 75, glucose: 86, egfr: 104, heartScore: 92 },
        { label: 'Wed', bpSystolic: 118, bpDiastolic: 76, glucose: 90, egfr: 104, heartScore: 90 },
        { label: 'Fri', bpSystolic: 116, bpDiastolic: 74, glucose: 88, egfr: 104, heartScore: 93 },
        { label: 'Sun', bpSystolic: 114, bpDiastolic: 73, glucose: 85, egfr: 104, heartScore: 95 }
      ],
      monthly: [
        { label: 'Week 1', bpSystolic: 117, bpDiastolic: 76, glucose: 90, egfr: 104, heartScore: 91 },
        { label: 'Week 2', bpSystolic: 116, bpDiastolic: 75, glucose: 88, egfr: 104, heartScore: 93 },
        { label: 'Week 3', bpSystolic: 115, bpDiastolic: 74, glucose: 89, egfr: 104, heartScore: 94 },
        { label: 'Week 4', bpSystolic: 116, bpDiastolic: 74, glucose: 88, egfr: 104, heartScore: 95 }
      ],
      yearly: [
        { label: 'Q1', bpSystolic: 119, bpDiastolic: 77, glucose: 91, egfr: 102, heartScore: 89 },
        { label: 'Q2', bpSystolic: 117, bpDiastolic: 76, glucose: 89, egfr: 103, heartScore: 92 },
        { label: 'Q3', bpSystolic: 116, bpDiastolic: 74, glucose: 88, egfr: 104, heartScore: 94 },
        { label: 'Q4', bpSystolic: 115, bpDiastolic: 73, glucose: 87, egfr: 105, heartScore: 96 }
      ]
    },
    dashboard: {
      healthScore: 94,
      upcomingTests: [
        { test: 'Annual Lipid Panel', date: 'October 15, 2026' },
        { test: 'Routine Eye Exam', date: 'December 4, 2026' }
      ],
      medications: [
        { name: 'Omega-3 Fish Oil', dosage: '1000mg', time: 'With Breakfast' },
        { name: 'Vitamin D3', dosage: '2000 IU', time: 'Morning' }
      ],
      doctorNotes: 'Excellent physical scores. The patient maintains exceptional heart rate variability and blood pressure baseline. Continue current healthy habits.',
      riskAlerts: [
        { type: 'info', message: 'Seasonal flu vaccine booster scheduled for next month.' }
      ]
    }
  },
  kidney: {
    id: 'kidney',
    name: 'Renal & Metabolic Panel (Kidney Impairment)',
    patientInfo: {
      age: 58,
      gender: 'Male',
      date: 'July 8, 2026',
      summary: 'Follow-up on stage 2 diabetes, recurring fatigue, and mild ankle edema.'
    },
    clinicalBaseline: {
      diagnosis: 'Stage 3a Chronic Kidney Disease (CKD)',
      riskAssessment: 'Moderate-High risk of CKD progression and metabolic strain.',
      profileSummary: 'Lab findings reveal elevated serum creatinine and reduced estimated Glomerular Filtration Rate (eGFR), likely secondary to long-term hypertensive/diabetic stress.'
    },
    timeline: [
      {
        onset: 'Ankle swelling & early fatigue',
        duration: '3 Months',
        severity: '4/10 discomfort',
        painAssessment: 'Heavy sensation in lower extremities, dull back pain during exertion.',
        clinicalObs: 'Mild bilateral pitting edema around lower extremities. Sluggish reflexes.',
        aiCorrelation: 'Fatigue patterns correlate strongly with elevated blood glucose levels and renal filtration strain.'
      }
    ],
    indicators: {
      glucose: {
        current: 142,
        trend: 'up',
        status: 'Prediabetes',
        history: [{ name: 'Jan', value: 125 }, { name: 'Mar', value: 131 }, { name: 'May', value: 136 }, { name: 'Jul', value: 142 }]
      },
      bloodPressure: {
        systolic: 145,
        diastolic: 92,
        riskLevel: 'Stage 2 Hypertension',
        history: [
          { name: 'Jan', systolic: 135, diastolic: 88 },
          { name: 'Mar', systolic: 138, diastolic: 89 },
          { name: 'May', systolic: 142, diastolic: 91 },
          { name: 'Jul', systolic: 145, diastolic: 92 }
        ]
      },
      lungFunction: {
        spo2: 96,
        respRate: 18,
        status: 'Normal'
      }
    },
    kidneyAnalysis: {
      creatinine: 1.68,
      egfr: 44,
      ckdStage: 'Stage 3b (Moderate Impairment)',
      diabetesCorrelation: 'Fasting glucose of 142 mg/dL indicates uncontrolled hyperglycemia, accelerating microalbuminuria and glomerular sclerosis.',
      bpImpact: 'Persistent Stage 2 hypertension (145/92) increases hydrostatic pressure in the glomerulus, causing progressive nephron damage.',
      aiInsights: 'Elevated creatinine combined with reduced eGFR suggests early-to-mid stage kidney impairment. Prompt nephrology consult and strict glycemic control recommended.'
    },
    recommendations: {
      diet: ['Strictly limit sodium to under 1,500 mg per day.', 'Limit protein intake to 0.8g per kg of bodyweight to reduce renal filtration workload.', 'Reduce intake of high-potassium foods (bananas, potatoes) and phosphorus.'],
      exercise: ['Engage in 30 minutes of low-impact cardiovascular activity (brisk walking) 5 times weekly.', 'Avoid heavy weight training that spikes blood pressure.'],
      medication: ['Lisinopril 10mg daily (for renal protection & BP control).', 'Metformin 500mg twice daily with meals.', 'Discontinue all NSAIDs (ibuprofen, naproxen) as they are nephrotoxic.'],
      sleep: ['Ensure 7 - 9 hours of quality sleep.', 'Elevate legs at night to alleviate fluid retention.'],
      hydration: ['Maintain regulated fluid intake: 2 liters daily (do not over-hydrate or dehydrate).'],
      lifestyle: ['Monitor blood pressure daily in morning and evening.', 'Track daily weight; report sudden increases >2 lbs in 24 hours to doctor.'],
      alerts: ['Emergency warning: Seek immediate care for shortness of breath, sudden severe swelling, or confusion.']
    },
    progress: {
      weekly: [
        { label: 'Mon', bpSystolic: 148, bpDiastolic: 94, glucose: 146, egfr: 43, heartScore: 62 },
        { label: 'Wed', bpSystolic: 144, bpDiastolic: 91, glucose: 141, egfr: 44, heartScore: 65 },
        { label: 'Fri', bpSystolic: 146, bpDiastolic: 93, glucose: 143, egfr: 44, heartScore: 64 },
        { label: 'Sun', bpSystolic: 142, bpDiastolic: 90, glucose: 138, egfr: 45, heartScore: 68 }
      ],
      monthly: [
        { label: 'Week 1', bpSystolic: 146, bpDiastolic: 93, glucose: 144, egfr: 43, heartScore: 63 },
        { label: 'Week 2', bpSystolic: 145, bpDiastolic: 92, glucose: 142, egfr: 44, heartScore: 65 },
        { label: 'Week 3', bpSystolic: 143, bpDiastolic: 90, glucose: 139, egfr: 45, heartScore: 67 },
        { label: 'Week 4', bpSystolic: 141, bpDiastolic: 89, glucose: 136, egfr: 47, heartScore: 70 }
      ],
      yearly: [
        { label: 'Q1', bpSystolic: 136, bpDiastolic: 88, glucose: 126, egfr: 52, heartScore: 78 },
        { label: 'Q2', bpSystolic: 139, bpDiastolic: 89, glucose: 132, egfr: 49, heartScore: 73 },
        { label: 'Q3', bpSystolic: 142, bpDiastolic: 91, glucose: 138, egfr: 46, heartScore: 67 },
        { label: 'Q4', bpSystolic: 145, bpDiastolic: 92, glucose: 142, egfr: 44, heartScore: 65 }
      ]
    },
    dashboard: {
      healthScore: 65,
      upcomingTests: [
        { test: 'Serum Creatinine & eGFR re-test', date: 'August 1, 2026' },
        { test: 'Urine Albumin-to-Creatinine Ratio (UACR)', date: 'August 1, 2026' },
        { test: 'Nephrologist Consultation', date: 'August 14, 2026' }
      ],
      medications: [
        { name: 'Lisinopril', dosage: '10mg', time: '8:00 AM' },
        { name: 'Metformin', dosage: '500mg', time: '8:00 AM & 8:00 PM' }
      ],
      doctorNotes: 'Key indicators highlight impaired kidney filtration (eGFR: 44). Primary target is bringing blood pressure below 130/80 and controlling post-prandial blood glucose. Lisinopril is started for secondary renal protection.',
      riskAlerts: [
        { type: 'critical', message: 'Glomerular filtration rate is significantly reduced. eGFR of 44 indicates Stage 3 CKD.' },
        { type: 'warning', message: 'Blood Pressure (145/92) exceeds targets. Renal injury risk increased.' }
      ]
    }
  },
  cardio: {
    id: 'cardio',
    name: 'Cardiovascular Risk Panel',
    patientInfo: {
      age: 62,
      gender: 'Male',
      date: 'July 8, 2026',
      summary: 'Assessment for chest tightness during climbing stairs, histories of hyperlipidemia.'
    },
    clinicalBaseline: {
      diagnosis: 'Atherosclerotic Cardiovascular Disease (ASCVD) Risk',
      riskAssessment: 'High risk of ischemic cardiac event in the next 5-10 years.',
      profileSummary: 'Elevated systolic blood pressure (158 mmHg), borderline blood glucose, and historical arterial stiffness indicators suggest significant vascular overload.'
    },
    timeline: [
      {
        onset: 'Exertional chest tightness',
        duration: '2 Weeks',
        severity: '5/10 tightness',
        painAssessment: 'Squeezing chest pressure behind sternum, resolving with 5 minutes rest.',
        clinicalObs: 'Subtle carotid bruit bilaterally. EKG shows no acute ischemia but exhibits early signs of Left Ventricular Hypertrophy.',
        aiCorrelation: 'Exertional tightness resolves with rest, matching criteria for Stable Angina. Hypertensive stress exacerbates this condition.'
      }
    ],
    indicators: {
      glucose: {
        current: 108,
        trend: 'stable',
        status: 'Prediabetes',
        history: [{ name: 'Jan', value: 102 }, { name: 'Mar', value: 105 }, { name: 'May', value: 106 }, { name: 'Jul', value: 108 }]
      },
      bloodPressure: {
        systolic: 158,
        diastolic: 96,
        riskLevel: 'Stage 2 Hypertension',
        history: [
          { name: 'Jan', systolic: 148, diastolic: 92 },
          { name: 'Mar', systolic: 152, diastolic: 94 },
          { name: 'May', systolic: 155, diastolic: 95 },
          { name: 'Jul', systolic: 158, diastolic: 96 }
        ]
      },
      lungFunction: {
        spo2: 95,
        respRate: 20,
        status: 'Mild Hypoxia'
      }
    },
    kidneyAnalysis: {
      creatinine: 1.15,
      egfr: 76,
      ckdStage: 'Stage 2 (Mild Impairment)',
      diabetesCorrelation: 'Borderline glucose (108 mg/dL) creates mild advanced glycation endproduct (AGE) accumulation, slightly stressing vessels.',
      bpImpact: 'Severe hypertension (158/96) places intense strain on renal arterioles, initiating early nephron sclerosis and reducing eGFR from a baseline of 90 down to 76.',
      aiInsights: 'Hypertensive stress is directly causing mechanical strain on the coronary arteries and filtering vessels of the kidney. Immediate blood pressure control is paramount.'
    },
    recommendations: {
      diet: ['Adopt a strict DASH diet (Dietary Approaches to Stop Hypertension).', 'Reduce cholesterol intake: eliminate trans fats and reduce saturated fats.', 'Incorporate high-potassium foods under supervision, and omega-3 rich food.'],
      exercise: ['Engage in moderate, controlled aerobic exercise: 20-30 minutes of flat walking daily.', 'Absolutely avoid heavy isometric lifting or straining.'],
      medication: ['Amlodipine 5mg daily (Calcium Channel Blocker for vasodilation).', 'Atorvastatin 40mg daily (High-intensity statin for plaque stabilization).', 'Baby Aspirin (81mg) daily for anti-platelet therapy.'],
      sleep: ['Achieve 7.5 - 8 hours sleep.', 'Evaluate for obstructive sleep apnea (OSA) due to mild nighttime hypoxia.'],
      hydration: ['Maintain standard hydration: 2.5 liters daily.'],
      lifestyle: ['Strict smoking cessation (if applicable) and zero alcohol exposure.', 'Limit high-stress environments; monitor HR variability.'],
      alerts: ['Emergency warning: Go to emergency room immediately for chest pain spreading to neck/jaw/arm, cold sweats, or sudden slurred speech.']
    },
    progress: {
      weekly: [
        { label: 'Mon', bpSystolic: 160, bpDiastolic: 98, glucose: 110, egfr: 75, heartScore: 52 },
        { label: 'Wed', bpSystolic: 156, bpDiastolic: 95, glucose: 107, egfr: 76, heartScore: 56 },
        { label: 'Fri', bpSystolic: 158, bpDiastolic: 96, glucose: 108, egfr: 76, heartScore: 55 },
        { label: 'Sun', bpSystolic: 154, bpDiastolic: 93, glucose: 105, egfr: 77, heartScore: 61 }
      ],
      monthly: [
        { label: 'Week 1', bpSystolic: 158, bpDiastolic: 96, glucose: 108, egfr: 76, heartScore: 55 },
        { label: 'Week 2', bpSystolic: 154, bpDiastolic: 94, glucose: 106, egfr: 77, heartScore: 59 },
        { label: 'Week 3', bpSystolic: 151, bpDiastolic: 91, glucose: 104, egfr: 79, heartScore: 64 },
        { label: 'Week 4', bpSystolic: 147, bpDiastolic: 89, glucose: 103, egfr: 81, heartScore: 70 }
      ],
      yearly: [
        { label: 'Q1', bpSystolic: 142, bpDiastolic: 88, glucose: 99, egfr: 85, heartScore: 78 },
        { label: 'Q2', bpSystolic: 148, bpDiastolic: 91, glucose: 102, egfr: 82, heartScore: 71 },
        { label: 'Q3', bpSystolic: 153, bpDiastolic: 93, glucose: 105, egfr: 78, heartScore: 60 },
        { label: 'Q4', bpSystolic: 158, bpDiastolic: 96, glucose: 108, egfr: 76, heartScore: 55 }
      ]
    },
    dashboard: {
      healthScore: 55,
      upcomingTests: [
        { test: 'Exercise Stress Echocardiogram', date: 'July 14, 2026' },
        { test: 'Lipid Panel & hs-CRP', date: 'August 8, 2026' },
        { test: 'Cardiologist Consultation', date: 'July 20, 2026' }
      ],
      medications: [
        { name: 'Amlodipine', dosage: '5mg', time: '8:00 AM' },
        { name: 'Atorvastatin', dosage: '40mg', time: '8:00 PM' },
        { name: 'Aspirin (baby)', dosage: '81mg', time: 'With Breakfast' }
      ],
      doctorNotes: 'Exertional chest pressure represents classic stable angina symptoms. Urgent stress test is ordered. Initiated Amlodipine for immediate arterial vasodilation and Atorvastatin for cholesterol plaque stabilization.',
      riskAlerts: [
        { type: 'critical', message: 'Exertional angina and Stage 2 Hypertension (158/96) indicate elevated imminent cardiac risk.' },
        { type: 'warning', message: 'Mild hypoxia (SpO2: 95%) during sleep is reported. Home oxygen and sleep study recommended.' }
      ]
    }
  }
};
