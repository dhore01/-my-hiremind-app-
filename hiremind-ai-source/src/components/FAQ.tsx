"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Plus, Minus } from 'lucide-react';
import Card from './ui/Card';

const faqs = [
  {
    question: "How accurate is the ATS scoring?",
    answer: "Our ATS engine is trained on thousands of job descriptions and real resume outcomes. It mimics the same algorithms used by top enterprise platforms like Workday and Greenhouse, providing over 95% accuracy in keyword detection and formatting issues."
  },
  {
    question: "Is my data secure?",
    answer: "Absolutely. We use enterprise-grade encryption and do not share your personal information with third parties. Your resumes and interview recordings are only used to provide you with feedback and are deleted upon request."
  },
  {
    question: "Can I use the AI mock interviews for technical roles?",
    answer: "Yes, we have specialized modules for Frontend, Backend, Full-stack, Data Science, and DevOps roles, featuring role-specific technical questions and problem-solving scenarios."
  },
  {
    question: "What comes with the Premium plan?",
    answer: "Premium includes unlimited ATS scans, full AI-powered resume rewriting (not just suggestions), unlimited mock interviews with advanced analytics, and priority support from our career experts."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-muted-bg/30 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted">
            Everything you need to know about the HireMind AI platform.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <Card key={i} className="glass overflow-hidden border-border/40">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className="font-bold text-lg text-foreground pr-8">{faq.question}</span>
                <div className={`shrink-0 transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`}>
                  <ChevronDown className="w-5 h-5 text-primary" />
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="px-6 pb-6 text-muted leading-relaxed border-t border-border/10 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
