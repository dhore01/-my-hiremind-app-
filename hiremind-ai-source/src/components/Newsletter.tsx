"use client";

import React, { useState } from 'react';
import Card from './ui/Card';
import Button from './ui/Button';
import { Mail, Send, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitted(true);
    setEmail('');
  };

  return (
    <section className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="glass bg-gradient-to-br from-primary/10 via-card to-indigo-500/10 p-12 md:p-16 overflow-hidden relative border-primary/20">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-6 leading-tight">
                Get career tips delivered <br className="hidden md:block" /> to your inbox
              </h2>
              <p className="text-lg text-muted mb-8 max-w-md">
                Join our newsletter and receive weekly AI-powered insights on how to land your next big role.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  No spam
                </div>
                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  Free templates
                </div>
                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  Industry news
                </div>
              </div>
            </div>

            <div className="relative">
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-card/50 border border-green-500/20 rounded-3xl p-8 text-center space-y-4"
                >
                  <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8 text-green-500" />
                  </div>
                  <h3 className="text-xl font-bold">You're on the list!</h3>
                  <p className="text-muted">Thanks for joining our community. Check your email for your first career guide.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted w-5 h-5" />
                    <input
                      type="email"
                      required
                      placeholder="Enter your email address"
                      className="w-full bg-card border border-border rounded-2xl py-4 pl-12 pr-4 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-lg"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <Button type="submit" fullWidth size="lg" className="gap-2 h-14 text-lg">
                    Join Newsletter <Send className="w-5 h-5" />
                  </Button>
                  <p className="text-xs text-muted text-center">
                    By subscribing, you agree to our Privacy Policy and Terms of Service.
                  </p>
                </form>
              )}
            </div>
          </div>

          {/* Decorative Background Elements */}
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-primary/20 blur-3xl rounded-full opacity-50" />
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-500/20 blur-3xl rounded-full opacity-50" />
        </Card>
      </div>
    </section>
  );
};

export default Newsletter;
