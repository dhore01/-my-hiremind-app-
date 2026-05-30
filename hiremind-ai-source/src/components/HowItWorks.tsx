"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { SearchCheck, Sparkles, Video, Trophy } from 'lucide-react';

const steps = [
  {
    title: 'Scan',
    description: 'Upload your resume and the job description to get an instant ATS compatibility score.',
    icon: SearchCheck,
    color: 'bg-blue-500',
    delay: 0
  },
  {
    title: 'Optimize',
    description: 'Use our career-focused AI to rewrite sections of your resume for maximum impact.',
    icon: Sparkles,
    color: 'bg-purple-500',
    delay: 0.2
  },
  {
    title: 'Practice',
    description: 'Complete mock interviews with our AI coach and receive real-time, actionable feedback.',
    icon: Video,
    color: 'bg-indigo-500',
    delay: 0.4
  },
  {
    title: 'Get Hired',
    description: 'Apply with confidence knowing you are prepared for both the filters and the interview.',
    icon: Trophy,
    color: 'bg-green-500',
    delay: 0.6
  }
];

const HowItWorks = () => {
  return (
    <section className="py-24 bg-card relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            How HireMind AI works
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            A simple, 4-step process to transform your career prospects.
          </p>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: step.delay }}
                className="flex flex-col items-center text-center"
              >
                <div className={`w-20 h-20 ${step.color} rounded-3xl flex items-center justify-center text-white shadow-xl shadow-${step.color.split('-')[1]}-500/20 mb-8 relative group`}>
                  <step.icon className="w-10 h-10 transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-card border border-border rounded-full flex items-center justify-center text-sm font-bold text-foreground shadow-sm">
                    {i + 1}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
                <p className="text-muted leading-relaxed max-w-xs">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
