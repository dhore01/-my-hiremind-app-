"use client";

import React from 'react';
import Card from './ui/Card';
import { Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Senior Software Engineer',
    company: 'Google',
    image: 'SC',
    quote: 'HireMind AI helped me identify exactly what was missing from my resume for big tech roles. The mock interviews felt incredibly real.',
    result: 'Offer at Google'
  },
  {
    name: 'James Wilson',
    role: 'Product Manager',
    company: 'Meta',
    image: 'JW',
    quote: 'The ATS scoring is a game changer. I went from zero callbacks to three interviews in one week after using the optimizer.',
    result: 'Offer at Meta'
  },
  {
    name: 'Elena Rodriguez',
    role: 'Frontend Developer',
    company: 'Stripe',
    image: 'ER',
    quote: 'I was pivoting from a different industry and didn’t know how to translate my skills. The AI coach gave me the confidence I needed.',
    result: 'Offer at Stripe'
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-muted-bg/30 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            Success stories from our community
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Join thousands of job seekers who have accelerated their careers with HireMind AI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="glass p-8 h-full flex flex-col justify-between hover:border-primary/50 transition-all duration-300 group">
                <div>
                  <Quote className="w-10 h-10 text-primary/20 mb-6 group-hover:text-primary/40 transition-colors" />
                  <p className="text-foreground leading-relaxed mb-8 italic">
                    "{t.quote}"
                  </p>
                </div>
                <div className="flex items-center gap-4 border-t border-border pt-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-indigo-600 flex items-center justify-center text-white font-bold shrink-0">
                    {t.image}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-foreground truncate">{t.name}</p>
                    <p className="text-xs text-muted truncate">{t.role} @ {t.company}</p>
                    <div className="mt-1 inline-flex items-center px-2 py-0.5 rounded-full bg-green-500/10 text-green-500 text-[10px] font-bold uppercase tracking-wider">
                      {t.result}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-primary/5 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-indigo-500/5 blur-3xl rounded-full pointer-events-none" />
    </section>
  );
};

export default Testimonials;
