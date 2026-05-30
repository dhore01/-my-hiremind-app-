"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/DashboardLayout';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { 
  Video, 
  ChevronRight, 
  Target, 
  BrainCircuit, 
  ShieldCheck,
  History,
  Play
} from 'lucide-react';
import { generateQuestions, InterviewType } from '@/services/interviewService';

export default function MockInterviewsPage() {
  const router = useRouter();
  const [role, setRole] = useState('');
  const [type, setType] = useState<InterviewType>('behavioral');
  const [isStarting, setIsStarting] = useState(false);

  const handleStart = () => {
    if (!role) return;
    setIsStarting(true);
    // In a real app, we'd save this to a database
    const session = generateQuestions(role, type);
    // Simulating a small delay
    setTimeout(() => {
      router.push(`/dashboard/interviews/${session.id}?role=${encodeURIComponent(role)}&type=${type}`);
    }, 800);
  };

  const interviewTypes: { id: InterviewType; title: string; desc: string; icon: any }[] = [
    { 
      id: 'behavioral', 
      title: 'Behavioral', 
      desc: 'Focused on past experiences and soft skills.', 
      icon: Target 
    },
    { 
      id: 'technical', 
      title: 'Technical', 
      desc: 'Domain-specific questions and problem solving.', 
      icon: BrainCircuit 
    },
    { 
      id: 'general', 
      title: 'General', 
      desc: 'Common interview questions for any role.', 
      icon: ShieldCheck 
    },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Mock Interviews</h1>
          <p className="text-muted mt-2">Practice with our AI Coach to sharpen your interview skills.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="glass p-6 space-y-2">
            <h3 className="text-sm font-medium text-muted uppercase tracking-wider">Total Sessions</h3>
            <p className="text-2xl font-bold">12</p>
          </Card>
          <Card className="glass p-6 space-y-2">
            <h3 className="text-sm font-medium text-muted uppercase tracking-wider">Average Score</h3>
            <p className="text-2xl font-bold">78%</p>
          </Card>
          <Card className="glass p-6 space-y-2">
            <h3 className="text-sm font-medium text-muted uppercase tracking-wider">Hours Practiced</h3>
            <p className="text-2xl font-bold">4.5</p>
          </Card>
        </div>

        <Card className="glass p-8 space-y-8">
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Start New Session</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <label className="text-sm font-medium text-muted">Target Role</label>
                <Input 
                  placeholder="e.g. Senior Frontend Engineer" 
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                />
              </div>
              <div className="space-y-4">
                <label className="text-sm font-medium text-muted">Interview Type</label>
                <div className="flex gap-2">
                  {interviewTypes.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setType(t.id)}
                      className={`flex-1 p-3 rounded-xl border transition-all text-left space-y-1 ${
                        type === t.id 
                          ? 'border-primary bg-primary/5 ring-1 ring-primary' 
                          : 'border-border bg-card hover:border-primary/50'
                      }`}
                    >
                      <t.icon className={`w-5 h-5 ${type === t.id ? 'text-primary' : 'text-muted'}`} />
                      <p className="text-sm font-bold">{t.title}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <Button 
              size="lg" 
              fullWidth 
              className="gap-2" 
              disabled={!role || isStarting}
              onClick={handleStart}
            >
              {isStarting ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Preparing Session...
                </div>
              ) : (
                <>
                  <Play className="w-5 h-5 fill-current" />
                  Start AI Interview
                </>
              )}
            </Button>
          </div>
        </Card>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Recent Sessions</h2>
            <Button variant="ghost" size="sm" className="gap-1">
              View All <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="space-y-3">
            {[
              { role: 'Product Manager', type: 'Behavioral', date: '2 days ago', score: 85 },
              { role: 'Software Engineer', type: 'Technical', date: '5 days ago', score: 72 },
              { role: 'UI Designer', type: 'Portfolio Review', date: '1 week ago', score: 91 },
            ].map((session, i) => (
              <Card key={i} className="glass p-4 flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <History className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold group-hover:text-primary transition-colors">{session.role}</h4>
                    <p className="text-xs text-muted">{session.type} • {session.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-sm font-bold">{session.score}%</p>
                    <p className="text-[10px] text-muted uppercase tracking-tighter">Score</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted group-hover:text-primary transition-all" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
