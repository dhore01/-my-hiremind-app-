"use client";

import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import Card from '@/components/ui/Card';
import { 
  FileText, 
  Video, 
  TrendingUp, 
  CheckCircle2,
  Clock,
  ArrowUpRight,
  Briefcase,
  Target,
  ChevronRight,
  Zap,
  Star
} from 'lucide-react';
import Button from '@/components/ui/Button';
import { cn } from '@/utils/helpers';
import Link from 'next/link';

const DashboardPage: React.FC = () => {
  const stats = [
    { name: 'ATS Score', value: '85/100', change: '+12%', icon: TrendingUp, color: 'text-green-500', bg: 'bg-green-500/10' },
    { name: 'Applications', value: '24', change: '5 active', icon: Briefcase, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { name: 'Interviews', value: '12', change: '2 upcoming', icon: Video, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { name: 'Resumes', value: '8', change: '2 optimized', icon: FileText, color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
  ];

  const recentActivities = [
    { title: 'Resume optimized for Senior Frontend Dev', time: '2 hours ago', icon: FileText, status: 'Completed', color: 'text-indigo-500' },
    { title: 'Mock interview session with AI Coach', time: 'Yesterday', icon: Video, status: 'Completed', color: 'text-purple-500' },
    { title: 'New job match: Product Designer at Stripe', time: '2 days ago', icon: Star, status: 'New', color: 'text-yellow-500' },
    { title: 'Application status updated: Google (Interviewing)', time: '3 days ago', icon: Briefcase, status: 'Update', color: 'text-blue-500' },
  ];

  const upcomingInterviews = [
    { company: 'Meta', role: 'Frontend Lead', date: 'Tomorrow, 10:00 AM', type: 'Technical' },
    { company: 'Stripe', role: 'Software Engineer', date: 'May 28, 2:30 PM', type: 'Behavioral' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8 pb-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Welcome back, John!</h1>
            <p className="text-muted mt-1">Your job search is gaining momentum. You have 2 interviews this week.</p>
          </div>
          <div className="flex gap-3">
            <Link href="/dashboard/ats">
              <Button variant="glass" className="gap-2">
                <Target className="w-4 h-4" />
                New Scan
              </Button>
            </Link>
            <Link href="/dashboard/tracker">
              <Button className="gap-2">
                <PlusIcon className="w-4 h-4" />
                Add Job
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <Card key={stat.name} className="p-6 glass hover:border-primary/30 transition-all cursor-pointer group">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-muted">{stat.name}</p>
                  <h3 className="text-2xl font-bold mt-1 group-hover:text-primary transition-colors">{stat.value}</h3>
                  <p className={cn("text-[10px] mt-1 font-bold flex items-center gap-1 uppercase tracking-wider", stat.color)}>
                    {stat.change}
                  </p>
                </div>
                <div className={cn("p-3 rounded-xl border border-border group-hover:border-primary/30 transition-all", stat.bg, stat.color)}>
                  <stat.icon className="h-5 w-5" />
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Activity */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="glass p-6">
              <div className="flex justify-between items-center mb-6 px-2">
                <h3 className="text-lg font-bold">Recent Activity</h3>
                <Button variant="ghost" size="sm" className="text-xs gap-1">
                  View All <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
              <div className="space-y-2">
                {recentActivities.map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-muted-bg transition-colors group cursor-pointer border border-transparent hover:border-border">
                    <div className={cn("h-10 w-10 rounded-xl bg-card border border-border flex items-center justify-center transition-all group-hover:scale-110", item.color)}>
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold group-hover:text-primary transition-colors">{item.title}</p>
                      <p className="text-xs text-muted flex items-center gap-1 mt-1">
                        <Clock className="w-3 h-3" />
                        {item.time}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-muted opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0" />
                  </div>
                ))}
              </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="glass p-6 bg-gradient-to-br from-primary/10 via-transparent to-transparent space-y-4">
                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white">
                  <Video className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Mock Interview</h3>
                  <p className="text-xs text-muted mt-1">Practice with our AI coach and get real-time feedback.</p>
                </div>
                <Link href="/dashboard/interviews" className="block">
                  <Button size="sm" fullWidth className="gap-2">
                    Start Practice <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </Card>

              <Card className="glass p-6 bg-gradient-to-br from-indigo-500/10 via-transparent to-transparent space-y-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-500 flex items-center justify-center text-white">
                  <Star className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Resume Boost</h3>
                  <p className="text-xs text-muted mt-1">Let AI rewrite your experience sections for maximum impact.</p>
                </div>
                <Link href="/dashboard/resume" className="block">
                  <Button size="sm" fullWidth variant="glass" className="gap-2 border-indigo-500/20 text-indigo-500 hover:bg-indigo-500/10">
                    Optimize Now <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </Card>
            </div>
          </div>

          {/* Sidebar Area */}
          <div className="space-y-8">
            <Card className="glass p-6 space-y-6">
              <h3 className="text-lg font-bold px-2">Upcoming Interviews</h3>
              <div className="space-y-4">
                {upcomingInterviews.map((interview, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-card/50 border border-border space-y-3 relative overflow-hidden group hover:border-primary/50 transition-colors">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full translate-x-12 translate-y-[-12px]" />
                    <div className="flex justify-between items-start relative z-10">
                      <div>
                        <p className="text-xs font-bold text-primary uppercase tracking-widest">{interview.type}</p>
                        <h4 className="font-bold mt-1">{interview.role}</h4>
                        <p className="text-sm text-muted">{interview.company}</p>
                      </div>
                    </div>
                    <div className="pt-2 flex items-center gap-2 text-xs font-medium text-muted relative z-10">
                      <Clock className="w-3.5 h-3.5" />
                      {interview.date}
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="ghost" fullWidth size="sm" className="text-xs">Schedule Reminder</Button>
            </Card>

            <Card className="glass p-8 text-center space-y-4 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-indigo-600" />
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto text-primary">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="font-bold">Upgrade to Premium</h3>
              <p className="text-xs text-muted leading-relaxed">
                Get unlimited ATS scans, AI resume rewriting, and unlimited mock interviews.
              </p>
              <Link href="/dashboard/settings" className="block">
                <Button size="sm" fullWidth>Upgrade Now</Button>
              </Link>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

const PlusIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
);

export default DashboardPage;
