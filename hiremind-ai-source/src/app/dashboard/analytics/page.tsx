"use client";

import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import Card from '@/components/ui/Card';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  CheckCircle2, 
  Clock, 
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Target,
  Zap
} from 'lucide-react';
import { cn } from '@/utils/helpers';

const AnalyticsPage = () => {
  const stats = [
    { 
      name: 'Interview Conversion', 
      value: '24%', 
      trend: '+4.5%', 
      trendUp: true, 
      icon: Users, 
      color: 'text-blue-500', 
      bg: 'bg-blue-500/10' 
    },
    { 
      name: 'ATS Improvement', 
      value: '+12', 
      trend: 'Last 30d', 
      trendUp: true, 
      icon: Target, 
      color: 'text-green-500', 
      bg: 'bg-green-500/10' 
    },
    { 
      name: 'Total Applications', 
      value: '128', 
      trend: '+12', 
      trendUp: true, 
      icon: Clock, 
      color: 'text-purple-500', 
      bg: 'bg-purple-500/10' 
    },
    { 
      name: 'Offer Rate', 
      value: '8%', 
      trend: '+1%', 
      trendUp: true, 
      icon: CheckCircle2, 
      color: 'text-indigo-500', 
      bg: 'bg-indigo-500/10' 
    },
  ];

  const activityData = [
    { day: 'Mon', value: 3 },
    { day: 'Tue', value: 5 },
    { day: 'Wed', value: 2 },
    { day: 'Thu', value: 8 },
    { day: 'Fri', value: 6 },
    { day: 'Sat', value: 4 },
    { day: 'Sun', value: 7 },
  ];

  const statusData = [
    { label: 'Applied', count: 12, color: 'bg-blue-500' },
    { label: 'Interviewing', count: 5, color: 'bg-yellow-500' },
    { label: 'Offer', count: 2, color: 'bg-green-500' },
    { label: 'Rejected', count: 4, color: 'bg-red-500' },
  ];

  const skillsData = [
    { skill: 'React', level: 95, jobDemand: 90 },
    { skill: 'TypeScript', level: 85, jobDemand: 85 },
    { skill: 'Next.js', level: 70, jobDemand: 95 },
    { skill: 'Tailwind CSS', level: 90, jobDemand: 80 },
    { skill: 'Node.js', level: 65, jobDemand: 75 },
    { skill: 'GraphQL', level: 40, jobDemand: 60 },
  ];

  const maxActivityValue = Math.max(...activityData.map(d => d.value));

  return (
    <DashboardLayout>
      <div className="space-y-8 pb-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
            <p className="text-muted mt-1">Deep dive into your job search performance and skill match.</p>
          </div>
          <div className="flex items-center gap-2 bg-card border border-border p-1 rounded-xl glass">
            <button className="px-3 py-1.5 text-xs font-medium rounded-lg bg-primary text-white shadow-sm">Last 7 Days</button>
            <button className="px-3 py-1.5 text-xs font-medium rounded-lg text-muted hover:text-foreground">Last 30 Days</button>
            <button className="px-3 py-1.5 text-xs font-medium rounded-lg text-muted hover:text-foreground">All Time</button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <Card key={stat.name} className="p-6 glass group hover:border-primary/30 transition-all">
              <div className="flex justify-between items-start">
                <div className={cn("p-3 rounded-xl", stat.bg, stat.color)}>
                  <stat.icon className="h-5 w-5" />
                </div>
                <div className={cn(
                  "flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full",
                  stat.trendUp ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
                )}>
                  {stat.trendUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {stat.trend}
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-2xl font-bold">{stat.value}</h3>
                <p className="text-sm font-medium text-muted">{stat.name}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Activity Chart */}
          <Card className="lg:col-span-2 p-8 glass space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-bold">Application Activity</h3>
                <p className="text-xs text-muted">Daily applications submitted this week</p>
              </div>
              <BarChart3 className="text-muted h-5 w-5" />
            </div>
            
            <div className="h-64 w-full flex items-end justify-between gap-2 pt-4">
              {activityData.map((data, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-3 group">
                  <div 
                    className="w-full bg-primary/20 rounded-t-lg relative group-hover:bg-primary/40 transition-all duration-300"
                    style={{ height: `${(data.value / maxActivityValue) * 100}%` }}
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-foreground text-background text-[10px] font-bold py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                      {data.value}
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-muted uppercase tracking-wider">{data.day}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Status Distribution */}
          <Card className="p-8 glass space-y-6">
            <h3 className="text-lg font-bold">Application Status</h3>
            <div className="space-y-6">
              {statusData.map((status) => (
                <div key={status.label} className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-medium">{status.label}</span>
                    <span className="font-bold">{status.count}</span>
                  </div>
                  <div className="h-2 w-full bg-muted-bg rounded-full overflow-hidden">
                    <div 
                      className={cn("h-full rounded-full transition-all duration-1000", status.color)}
                      style={{ width: `${(status.count / 25) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-4 flex justify-center">
              <div className="flex items-center gap-2 text-xs text-muted">
                <Clock className="w-3 h-3" />
                <span>Updated 2 hours ago</span>
              </div>
            </div>
          </Card>

          {/* Skills Heatmap / Analysis */}
          <Card className="lg:col-span-3 p-8 glass">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
              <div>
                <h3 className="text-xl font-bold">Skills Heatmap</h3>
                <p className="text-sm text-muted">Match between your resume and market demand</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-3 h-3 rounded bg-primary" />
                  <span className="font-medium text-muted">Your Level</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-3 h-3 rounded bg-muted-bg border border-border" />
                  <span className="font-medium text-muted">Market Demand</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
              {skillsData.map((skill) => (
                <div key={skill.skill} className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold">{skill.skill}</span>
                    <div className="flex gap-2">
                      <span className="text-[10px] font-bold text-primary px-2 py-0.5 rounded bg-primary/10">YOU: {skill.level}%</span>
                      <span className="text-[10px] font-bold text-muted-foreground px-2 py-0.5 rounded bg-muted-bg border border-border">DEMAND: {skill.jobDemand}%</span>
                    </div>
                  </div>
                  <div className="relative h-4 w-full bg-muted-bg rounded-full overflow-hidden">
                    {/* Market Demand Background */}
                    <div 
                      className="absolute inset-y-0 left-0 bg-muted border-r border-border/50 transition-all duration-1000"
                      style={{ width: `${skill.jobDemand}%` }}
                    />
                    {/* Your Skill Level Foreground */}
                    <div 
                      className="absolute inset-y-0 left-0 bg-primary/80 transition-all duration-1000 h-2 my-1 ml-1 rounded-full"
                      style={{ width: `calc(${skill.level}% - 8px)` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <Card className="mt-12 bg-primary/5 border-primary/20 p-6 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20">
                  <Zap className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-lg">AI Recommendation</h4>
                  <p className="text-sm text-muted">Focus on improving your <strong>Next.js</strong> skills. It has 95% market demand but your current level is 70%.</p>
                </div>
              </div>
              <button className="whitespace-nowrap px-6 py-2.5 rounded-xl bg-primary text-white font-bold text-sm hover:bg-primary/90 transition-all shadow-md shadow-primary/10">
                Start Learning Plan
              </button>
            </Card>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

