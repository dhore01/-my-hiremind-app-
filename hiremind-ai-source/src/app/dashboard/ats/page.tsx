"use client";

import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { useATS } from '@/hooks/useATS';
import { 
  Upload, 
  FileText, 
  Search, 
  CheckCircle2, 
  AlertCircle, 
  Info,
  ArrowRight,
  RefreshCcw,
  Zap
} from 'lucide-react';
import { cn } from '@/utils/helpers';

const ATSAnalyzerPage = () => {
  const { score, analysis, isAnalyzing, error, runAnalysis, reset } = useATS();
  const [resumeText, setResumeText] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [activeTab, setActiveTab] = useState<'upload' | 'results'>('upload');

  const handleAnalyze = async () => {
    if (!resumeText || !jobDescription) return;
    await runAnalysis(resumeText, jobDescription);
    setActiveTab('results');
  };

  const handleReset = () => {
    reset();
    setResumeText('');
    setJobDescription('');
    setActiveTab('upload');
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-foreground">ATS Analyzer</h1>
            <p className="text-muted mt-1">Check how well your resume matches the job description.</p>
          </div>
          {activeTab === 'results' && (
            <Button variant="ghost" onClick={handleReset} className="gap-2">
              <RefreshCcw className="w-4 h-4" />
              New Analysis
            </Button>
          )}
        </div>

        {activeTab === 'upload' ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="glass p-6 space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <FileText className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold">Your Resume</h3>
              </div>
              <p className="text-sm text-muted">Paste your resume text below or upload a file.</p>
              
              <div className="relative">
                <textarea
                  className="w-full h-64 bg-muted-bg border border-border rounded-xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                  placeholder="Paste resume text here..."
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                />
                <div className="absolute bottom-4 right-4">
                  <Button variant="glass" size="sm" className="gap-2">
                    <Upload className="w-4 h-4" />
                    Upload PDF
                  </Button>
                </div>
              </div>
            </Card>

            <Card className="glass p-6 space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500">
                  <Search className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold">Job Description</h3>
              </div>
              <p className="text-sm text-muted">Paste the job description you're targeting.</p>
              
              <textarea
                className="w-full h-64 bg-muted-bg border border-border rounded-xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                placeholder="Paste job description here..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
              />
            </Card>

            <div className="lg:col-span-2 flex justify-center pt-4">
              <Button 
                size="lg" 
                className="px-12 gap-2" 
                disabled={!resumeText || !jobDescription || isAnalyzing}
                onClick={handleAnalyze}
              >
                {isAnalyzing ? (
                  <>
                    <RefreshCcw className="w-5 h-5 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5" />
                    Run ATS Scan
                  </>
                )}
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Results View */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Score Card */}
              <Card className="glass p-8 flex flex-col items-center justify-center text-center space-y-4 lg:col-span-1">
                <h3 className="text-lg font-medium text-muted">Match Score</h3>
                <div className="relative w-48 h-48 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="96"
                      cy="96"
                      r="88"
                      stroke="currentColor"
                      strokeWidth="12"
                      fill="transparent"
                      className="text-border"
                    />
                    <circle
                      cx="96"
                      cy="96"
                      r="88"
                      stroke="currentColor"
                      strokeWidth="12"
                      fill="transparent"
                      strokeDasharray={2 * Math.PI * 88}
                      strokeDashoffset={2 * Math.PI * 88 * (1 - (score || 0) / 100)}
                      className={cn(
                        "transition-all duration-1000 ease-out",
                        (score || 0) >= 80 ? "text-green-500" : (score || 0) >= 60 ? "text-yellow-500" : "text-red-500"
                      )}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-5xl font-bold">{score}%</span>
                    <span className="text-sm font-medium text-muted uppercase tracking-wider">
                      {(score || 0) >= 80 ? 'Excellent' : (score || 0) >= 60 ? 'Good' : 'Needs Work'}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-muted px-4">
                  {(score || 0) >= 80 
                    ? "Great job! Your resume is highly compatible with this role." 
                    : "There's room for improvement. Follow the suggestions below."}
                </p>
                <Button variant="primary" fullWidth className="mt-4 gap-2">
                  <Zap className="w-4 h-4" />
                  Optimize Resume
                </Button>
              </Card>

              {/* Keyword Analysis */}
              <Card className="glass p-6 lg:col-span-2 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold">Keyword Analysis</h3>
                  <div className="flex gap-4">
                    <div className="flex items-center gap-1.5 text-xs font-medium">
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                      <span>Found</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-medium">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                      <span>Missing</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {analysis?.keywordMatches.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-card border border-border group hover:border-primary/30 transition-colors">
                      <div className="flex items-center gap-3">
                        {item.found ? (
                          <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                        ) : (
                          <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
                        )}
                        <div>
                          <p className="text-sm font-medium">{item.keyword}</p>
                          <p className="text-[10px] text-muted uppercase tracking-wider font-bold">
                            {item.importance} Priority
                          </p>
                        </div>
                      </div>
                      {!item.found && (
                        <div className="w-1.5 h-8 bg-red-500 rounded-full"></div>
                      )}
                      {item.found && (
                        <div className="w-1.5 h-8 bg-green-500 rounded-full"></div>
                      )}
                    </div>
                  ))}
                  {(!analysis || analysis.keywordMatches.length === 0) && (
                    <div className="col-span-2 py-8 text-center text-muted italic">
                      No significant keywords detected. Try a more detailed job description.
                    </div>
                  )}
                </div>
              </Card>

              {/* Suggestions & Sections */}
              <Card className="glass p-6 lg:col-span-2 space-y-6">
                <h3 className="text-xl font-bold">Critical Suggestions</h3>
                <div className="space-y-4">
                  {analysis?.suggestions.map((suggestion, idx) => (
                    <div key={idx} className={cn(
                      "flex gap-4 p-4 rounded-2xl border transition-all",
                      suggestion.severity === 'critical' ? "bg-red-500/5 border-red-500/20" : 
                      suggestion.severity === 'warning' ? "bg-yellow-500/5 border-yellow-500/20" : 
                      "bg-blue-500/5 border-blue-500/20"
                    )}>
                      <div className={cn(
                        "p-2 rounded-xl h-fit shrink-0",
                        suggestion.severity === 'critical' ? "bg-red-500/10 text-red-500" : 
                        suggestion.severity === 'warning' ? "bg-yellow-500/10 text-yellow-500" : 
                        "bg-blue-500/10 text-blue-500"
                      )}>
                        {suggestion.severity === 'critical' ? <AlertCircle className="w-5 h-5" /> : 
                         suggestion.severity === 'warning' ? <Info className="w-5 h-5" /> : 
                         <Info className="w-5 h-5" />}
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider mb-1 opacity-70">{suggestion.category}</p>
                        <p className="text-sm font-medium leading-relaxed">{suggestion.message}</p>
                      </div>
                    </div>
                  ))}
                  {(!analysis || analysis.suggestions.length === 0) && (
                    <div className="py-4 text-center text-muted">No major issues found! Your resume structure is solid.</div>
                  )}
                </div>
              </Card>

              <Card className="glass p-6 lg:col-span-1 space-y-6">
                <h3 className="text-xl font-bold">Section Completeness</h3>
                <div className="space-y-4">
                  {analysis && Object.entries(analysis.sectionCompleteness).map(([section, complete]) => (
                    <div key={section} className="flex items-center justify-between p-2">
                      <span className="text-sm font-medium capitalize">{section}</span>
                      {complete ? (
                        <div className="flex items-center gap-1.5 text-xs text-green-500 font-bold">
                          <CheckCircle2 className="w-4 h-4" />
                          Complete
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 text-xs text-red-500 font-bold">
                          <AlertCircle className="w-4 h-4" />
                          Missing
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ATSAnalyzerPage;
