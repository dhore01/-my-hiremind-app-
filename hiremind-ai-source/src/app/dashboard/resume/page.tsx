"use client";

import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { 
  FileText, 
  Sparkles, 
  Download, 
  ArrowLeftRight,
  CheckCircle2,
  Copy,
  Zap,
  ArrowRight
} from 'lucide-react';
import { cn } from '@/utils/helpers';

const ResumeOptimizerPage = () => {
  const [originalResume, setOriginalResume] = useState('');
  const [optimizedResume, setOptimizedResume] = useState('');
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [step, setStep] = useState<'input' | 'compare'>('input');

  const handleOptimize = () => {
    setIsOptimizing(true);
    // Simulate AI processing
    setTimeout(() => {
      setOptimizedResume(
        originalResume 
        ? `[OPTIMIZED BY HIREMIND AI]\n\n${originalResume.replace(/Expert/g, "Distinguished Expert").replace(/Skills/g, "Key Strategic Competencies")}`
        : "Your optimized content will appear here..."
      );
      setIsOptimizing(false);
      setStep('compare');
    }, 2000);
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Resume Optimizer</h1>
            <p className="text-muted mt-1">Enhance your resume content using our specialized career-focused AI.</p>
          </div>
          {step === 'compare' && (
            <div className="flex gap-4">
              <Button variant="ghost" onClick={() => setStep('input')}>Back to Input</Button>
              <Button className="gap-2">
                <Download className="w-4 h-4" />
                Download PDF
              </Button>
            </div>
          )}
        </div>

        {step === 'input' ? (
          <Card className="glass p-8 max-w-4xl mx-auto space-y-6">
            <div className="flex flex-col items-center text-center space-y-4 mb-4">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                <Sparkles className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold">Ready to stand out?</h2>
              <p className="text-muted max-w-md">
                Paste your current resume or specific sections you want to improve. 
                Our AI will rewrite it for maximum impact and ATS compatibility.
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold ml-1">Current Resume Content</label>
              <textarea
                className="w-full h-80 bg-muted-bg border border-border rounded-2xl p-6 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none font-mono"
                placeholder="Paste your resume content here..."
                value={originalResume}
                onChange={(e) => setOriginalResume(e.target.value)}
              />
            </div>

            <Button 
              size="lg" 
              fullWidth 
              className="gap-2 h-14 text-lg" 
              disabled={!originalResume || isOptimizing}
              onClick={handleOptimize}
            >
              {isOptimizing ? (
                <>
                  <Zap className="w-6 h-6 animate-pulse" />
                  AI is crafting your success...
                </>
              ) : (
                <>
                  <Sparkles className="w-6 h-6" />
                  Generate Improved Resume
                </>
              )}
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in zoom-in-95 duration-500">
            {/* Original */}
            <div className="space-y-4">
              <div className="flex items-center justify-between px-2">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <FileText className="w-5 h-5 text-muted" />
                  Original
                </h3>
                <span className="text-xs font-medium text-muted uppercase tracking-widest">Read Only</span>
              </div>
              <Card className="glass p-6 h-[600px] overflow-y-auto bg-card/30">
                <pre className="whitespace-pre-wrap font-mono text-sm opacity-60">
                  {originalResume}
                </pre>
              </Card>
            </div>

            {/* Optimized */}
            <div className="space-y-4">
              <div className="flex items-center justify-between px-2">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  AI Optimized
                </h3>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" className="h-8 px-2">
                    <Copy className="w-4 h-4" />
                  </Button>
                  <div className="flex items-center gap-1.5 px-3 h-8 rounded-full bg-green-500/10 text-green-500 text-xs font-bold border border-green-500/20">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Enhanced
                  </div>
                </div>
              </div>
              <Card className="glass p-6 h-[600px] overflow-y-auto border-primary/20 ring-1 ring-primary/10 shadow-lg shadow-primary/5">
                <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed text-foreground">
                  {optimizedResume}
                </pre>
              </Card>
            </div>

            <Card className="lg:col-span-2 glass p-6 flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-r from-primary/5 to-transparent">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-white">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold">Next Step: Interview Practice</h4>
                  <p className="text-sm text-muted">Your resume looks great! Now, let's prepare for the behavioral interview.</p>
                </div>
              </div>
              <Button className="gap-2 group">
                Go to Mock Interviews
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Card>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ResumeOptimizerPage;
