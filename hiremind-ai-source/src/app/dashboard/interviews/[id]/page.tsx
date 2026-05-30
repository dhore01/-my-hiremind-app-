"use client";

import React, { useState, useEffect, useRef } from 'react';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import DashboardLayout from '@/components/DashboardLayout';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { 
  Mic, 
  MicOff, 
  Video, 
  VideoOff, 
  CheckCircle2, 
  AlertCircle, 
  MessageSquare, 
  ArrowRight,
  RefreshCcw,
  Sparkles,
  Award,
  BarChart3,
  ThumbsUp,
  ThumbsDown,
  ChevronRight
} from 'lucide-react';
import { 
  generateQuestions, 
  evaluateAnswer, 
  InterviewSession, 
  InterviewQuestion, 
  AnswerFeedback,
  InterviewType
} from '@/services/interviewService';
import { cn } from '@/utils/helpers';

export default function InterviewSessionPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const role = searchParams.get('role') || 'Software Engineer';
  const type = (searchParams.get('type') as InterviewType) || 'behavioral';

  const [session, setSession] = useState<InterviewSession | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState<InterviewQuestion | null>(null);
  const [stage, setStage] = useState<'intro' | 'interview' | 'evaluating' | 'report'>('intro');
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [feedback, setFeedback] = useState<AnswerFeedback | null>(null);
  const [timer, setTimer] = useState(0);
  const [allFeedback, setAllFeedback] = useState<AnswerFeedback[]>([]);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const newSession = generateQuestions(role, type);
    setSession(newSession);
    setCurrentQuestion(newSession.questions[0]);
  }, [role, type]);

  useEffect(() => {
    if (isRecording) {
      timerRef.current = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRecording]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartInterview = () => {
    setStage('interview');
  };

  const handleToggleRecording = () => {
    if (isRecording) {
      // Stop recording and "transcribe"
      setIsRecording(false);
      setTranscript("In my last project, I was responsible for migrating our legacy state management to Redux. I encountered some challenges with complex asynchronous actions but I managed to resolve them by implementing Redux-Saga...");
    } else {
      setIsRecording(true);
      setTranscript('');
      setTimer(0);
    }
  };

  const handleSubmitAnswer = () => {
    if (!currentQuestion || !transcript) return;
    
    setStage('evaluating');
    
    // Simulate AI processing
    setTimeout(() => {
      const result = evaluateAnswer(currentQuestion, transcript);
      setFeedback(result);
      setAllFeedback(prev => [...prev, result]);
      
      if (session && session.currentQuestionIndex < session.questions.length - 1) {
        // Move to next question after showing feedback or immediately?
        // Let's show report after one question for this demo or handle next
        setStage('report');
      } else {
        setStage('report');
      }
    }, 2000);
  };

  if (!session || !currentQuestion) return null;

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">{role} Interview</h1>
            <p className="text-sm text-muted">{type.charAt(0).toUpperCase() + type.slice(1)} Session</p>
          </div>
          {stage === 'interview' && (
            <div className="flex items-center gap-3">
              <div className="px-3 py-1 rounded-full bg-red-500/10 text-red-500 text-xs font-bold border border-red-500/20 flex items-center gap-2">
                <div className={cn("w-2 h-2 rounded-full bg-red-500", isRecording && "animate-pulse")} />
                {isRecording ? 'RECORDING' : 'IDLE'}
              </div>
              <div className="text-sm font-mono text-muted">{formatTime(timer)}</div>
            </div>
          )}
        </div>

        {stage === 'intro' && (
          <Card className="glass p-12 text-center space-y-8">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <Video className="w-10 h-10 text-primary" />
            </div>
            <div className="space-y-4">
              <h2 className="text-3xl font-bold">Ready to start?</h2>
              <p className="text-muted max-w-lg mx-auto">
                This session will consist of {session.questions.length} questions. 
                Make sure your microphone is working and you are in a quiet environment.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto pt-4">
              <div className="p-4 rounded-2xl bg-card border border-border space-y-2">
                <Mic className="w-5 h-5 text-primary mx-auto" />
                <p className="text-xs font-bold">Audio Ready</p>
              </div>
              <div className="p-4 rounded-2xl bg-card border border-border space-y-2">
                <Video className="w-5 h-5 text-primary mx-auto" />
                <p className="text-xs font-bold">Video Ready</p>
              </div>
              <div className="p-4 rounded-2xl bg-card border border-border space-y-2">
                <Sparkles className="w-5 h-5 text-primary mx-auto" />
                <p className="text-xs font-bold">AI Coach Active</p>
              </div>
            </div>
            <Button size="lg" className="px-12 gap-2" onClick={handleStartInterview}>
              I'm Ready <ArrowRight className="w-5 h-5" />
            </Button>
          </Card>
        )}

        {stage === 'interview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {/* Question Card */}
              <Card className="glass p-8 space-y-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
                <div className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-widest">
                  <MessageSquare className="w-4 h-4" />
                  Question {session.currentQuestionIndex + 1}
                </div>
                <h2 className="text-2xl font-bold leading-tight">
                  {currentQuestion.text}
                </h2>
                
                {transcript && !isRecording && (
                  <div className="mt-8 p-6 rounded-2xl bg-primary/5 border border-primary/10 space-y-3">
                    <p className="text-xs font-bold uppercase text-primary/70">Your Answer (Transcript)</p>
                    <p className="text-sm leading-relaxed italic text-foreground/80">"{transcript}"</p>
                  </div>
                )}
              </Card>

              {/* Controls */}
              <div className="flex justify-center gap-4">
                <Button 
                  variant={isRecording ? "secondary" : "glass"} 
                  size="lg" 
                  className={cn("h-16 w-16 rounded-full p-0 flex items-center justify-center", isRecording && "bg-red-500 hover:bg-red-600 text-white border-none animate-pulse")}
                  onClick={handleToggleRecording}
                >
                  {isRecording ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                </Button>
                {transcript && !isRecording && (
                  <Button size="lg" className="px-8 gap-2 h-16 rounded-full" onClick={handleSubmitAnswer}>
                    Submit Answer <ChevronRight className="w-5 h-5" />
                  </Button>
                )}
              </div>
            </div>

            <div className="space-y-6">
              {/* AI Coach Placeholder */}
              <Card className="glass p-4 aspect-[4/5] flex flex-col items-center justify-center text-center space-y-4 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-transparent" />
                <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-primary to-blue-600 p-1 relative z-10">
                  <div className="w-full h-full rounded-full bg-card flex items-center justify-center overflow-hidden">
                    <div className="text-5xl">🤖</div>
                  </div>
                  {isRecording && (
                    <div className="absolute inset-0 rounded-full border-4 border-primary animate-ping opacity-50" />
                  )}
                </div>
                <div className="relative z-10">
                  <h3 className="font-bold">AI Interviewer</h3>
                  <p className="text-xs text-muted">Listening for your response...</p>
                </div>
                
                {/* Visual Audio Levels */}
                <div className="flex items-end gap-1 h-8 mt-4 relative z-10">
                  {[...Array(8)].map((_, i) => (
                    <div 
                      key={i} 
                      className={cn(
                        "w-1.5 bg-primary rounded-full transition-all duration-150",
                        isRecording ? "animate-bounce" : "h-1"
                      )} 
                      style={{ 
                        height: isRecording ? `${Math.random() * 100}%` : '4px',
                        animationDelay: `${i * 0.1}s`
                      }} 
                    />
                  ))}
                </div>
              </Card>
            </div>
          </div>
        )}

        {stage === 'evaluating' && (
          <Card className="glass p-20 text-center space-y-8">
            <div className="relative w-24 h-24 mx-auto">
              <RefreshCcw className="w-24 h-24 text-primary animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">AI Coach is analyzing your response...</h2>
              <p className="text-muted">Evaluating keywords, sentiment, and structure.</p>
            </div>
          </Card>
        )}

        {stage === 'report' && feedback && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Report Top Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="glass p-6 flex flex-col items-center justify-center text-center space-y-2 md:col-span-1">
                <div className="relative w-24 h-24 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="48" cy="48" r="42" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-border" />
                    <circle 
                      cx="48" cy="48" r="42" stroke="currentColor" strokeWidth="8" fill="transparent" 
                      strokeDasharray={2 * Math.PI * 42} 
                      strokeDashoffset={2 * Math.PI * 42 * (1 - feedback.score / 100)}
                      className="text-primary transition-all duration-1000"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute text-xl font-bold">{feedback.score}%</span>
                </div>
                <p className="text-xs font-bold uppercase tracking-widest text-muted">Overall Score</p>
              </Card>
              
              <Card className="glass p-6 space-y-4 md:col-span-3">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-yellow-500" />
                  <h3 className="font-bold text-lg">Performance Insights</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-green-500">
                      <ThumbsUp className="w-4 h-4" />
                      <span className="text-sm font-bold">Strengths</span>
                    </div>
                    <ul className="text-sm space-y-1 text-muted">
                      {feedback.strengths.map((s, i) => <li key={i} className="flex gap-2">• {s}</li>)}
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-primary">
                      <ThumbsDown className="w-4 h-4" />
                      <span className="text-sm font-bold">Areas to Improve</span>
                    </div>
                    <ul className="text-sm space-y-1 text-muted">
                      {feedback.improvements.map((s, i) => <li key={i} className="flex gap-2">• {s}</li>)}
                    </ul>
                  </div>
                </div>
              </Card>
            </div>

            {/* Keyword Coverage */}
            <Card className="glass p-8 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-primary" />
                  Keyword Coverage
                </h3>
                <div className="flex gap-4">
                  <div className="flex items-center gap-1.5 text-xs font-medium">
                    <div className="w-2.5 h-2.5 rounded-full bg-primary"></div>
                    <span>Used</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-medium">
                    <div className="w-2.5 h-2.5 rounded-full bg-border"></div>
                    <span>Missed</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                {feedback.keywordCoverage.map((item, i) => (
                  <div 
                    key={i} 
                    className={cn(
                      "px-4 py-2 rounded-xl text-sm font-medium border transition-all",
                      item.used 
                        ? "bg-primary/10 border-primary/20 text-primary" 
                        : "bg-muted-bg border-border text-muted"
                    )}
                  >
                    {item.keyword}
                  </div>
                ))}
              </div>
            </Card>

            {/* AI Suggested Answer */}
            <Card className="glass p-8 space-y-4 border-primary/20 bg-primary/5">
              <div className="flex items-center gap-2 text-primary">
                <Sparkles className="w-5 h-5" />
                <h3 className="font-bold text-lg">AI Recommended Response</h3>
              </div>
              <p className="text-sm leading-relaxed text-foreground/80 italic">
                "{feedback.suggestedAnswer}"
              </p>
              <div className="pt-4 flex justify-end">
                <Button variant="glass" size="sm" className="gap-2">
                  Copy to Clipboard
                </Button>
              </div>
            </Card>

            {/* Navigation */}
            <div className="flex justify-between items-center pt-8">
              <Button variant="ghost" onClick={() => router.push('/dashboard/interviews')}>
                Exit Session
              </Button>
              <div className="flex gap-4">
                <Button variant="glass" className="gap-2">
                  <RefreshCcw className="w-4 h-4" />
                  Try Again
                </Button>
                <Button className="gap-2">
                  Next Question <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
