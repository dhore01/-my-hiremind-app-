"use client";

import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { 
  User, 
  Mail, 
  Lock, 
  CreditCard, 
  Zap, 
  Check,
  ShieldCheck,
  Bell,
  Globe
} from 'lucide-react';
import { cn } from '@/utils/helpers';

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState<'profile' | 'subscription' | 'notifications'>('profile');

  const plans = [
    {
      name: 'Free',
      price: '$0',
      description: 'Perfect for getting started.',
      features: [
        '1 ATS scan per day',
        'Basic interview analysis',
        'Standard job tracker',
        'Limited resume templates'
      ],
      current: true,
      buttonText: 'Current Plan'
    },
    {
      name: 'Premium',
      price: '$19',
      period: '/mo',
      description: 'For serious job seekers.',
      features: [
        'Unlimited ATS scans',
        'Full AI resume optimization',
        'Unlimited mock interviews',
        'Advanced analytics',
        'Premium support'
      ],
      current: false,
      buttonText: 'Upgrade Now',
      highlight: true
    }
  ];

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Settings</h1>
          <p className="text-muted mt-1">Manage your account and subscription preferences.</p>
        </div>

        <div className="flex border-b border-border overflow-x-auto">
          {[
            { id: 'profile', label: 'Profile', icon: User },
            { id: 'subscription', label: 'Subscription', icon: CreditCard },
            { id: 'notifications', label: 'Notifications', icon: Bell },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors relative whitespace-nowrap",
                activeTab === tab.id ? "text-primary" : "text-muted hover:text-foreground"
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
              )}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {activeTab === 'profile' && (
              <Card className="glass p-8 space-y-8">
                <div className="flex items-center gap-6 pb-6 border-b border-border">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-indigo-600 flex items-center justify-center text-white text-2xl font-bold border-4 border-white/10">
                    JD
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold">John Doe</h3>
                    <p className="text-sm text-muted">Senior Frontend Engineer • Premium Member</p>
                    <Button variant="ghost" size="sm" className="h-8 px-2 -ml-2">Change Avatar</Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input label="Full Name" defaultValue="John Doe" icon={<User className="w-4 h-4" />} />
                  <Input label="Email Address" defaultValue="john@example.com" icon={<Mail className="w-4 h-4" />} />
                </div>

                <div className="space-y-4 pt-4 border-t border-border">
                  <h3 className="font-bold flex items-center gap-2">
                    <Lock className="w-4 h-4" />
                    Security
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input label="Current Password" type="password" placeholder="••••••••" />
                    <Input label="New Password" type="password" placeholder="••••••••" />
                  </div>
                </div>

                <div className="flex justify-end gap-4 pt-4">
                  <Button variant="ghost">Cancel</Button>
                  <Button>Save Changes</Button>
                </div>
              </Card>
            )}

            {activeTab === 'subscription' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {plans.map((plan) => (
                    <Card key={plan.name} className={cn(
                      "glass p-8 space-y-6 relative flex flex-col",
                      plan.highlight && "border-primary/50 ring-1 ring-primary/20 bg-primary/5 shadow-lg shadow-primary/5"
                    )}>
                      {plan.highlight && (
                        <div className="absolute top-0 right-8 -translate-y-1/2 bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                          Best Value
                        </div>
                      )}
                      <div>
                        <h3 className="text-2xl font-bold">{plan.name}</h3>
                        <div className="flex items-baseline gap-1 mt-2">
                          <span className="text-4xl font-bold">{plan.price}</span>
                          {plan.period && <span className="text-muted text-sm">{plan.period}</span>}
                        </div>
                        <p className="text-sm text-muted mt-2">{plan.description}</p>
                      </div>
                      <div className="space-y-3 flex-1">
                        {plan.features.map(f => (
                          <div key={f} className="flex items-center gap-2 text-sm">
                            <Check className="w-4 h-4 text-primary shrink-0" />
                            <span>{f}</span>
                          </div>
                        ))}
                      </div>
                      <Button 
                        variant={plan.current ? 'glass' : 'primary'} 
                        fullWidth 
                        disabled={plan.current}
                        className="mt-6"
                      >
                        {plan.buttonText}
                      </Button>
                    </Card>
                  ))}
                </div>

                <Card className="glass p-8 space-y-6">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Payment Method
                  </h3>
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-card border border-border">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-8 bg-muted rounded flex items-center justify-center font-bold text-[10px]">VISA</div>
                      <div>
                        <p className="text-sm font-bold">Visa ending in 4242</p>
                        <p className="text-xs text-muted">Expires 12/2026</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">Edit</Button>
                  </div>
                </Card>
              </div>
            )}

            {activeTab === 'notifications' && (
              <Card className="glass p-8 space-y-6">
                <h3 className="text-xl font-bold">Notification Preferences</h3>
                <div className="space-y-6">
                  {[
                    { title: 'Job Matches', desc: 'Get notified when new jobs matching your profile are found.' },
                    { title: 'Interview Reminders', desc: 'Reminders for your upcoming mock interviews.' },
                    { title: 'ATS Score Alerts', desc: 'Alerts when your resume score changes significantly.' },
                    { title: 'Newsletter', desc: 'Monthly tips on career growth and job hunting.' },
                  ].map((n) => (
                    <div key={n.title} className="flex items-center justify-between pb-6 border-b border-border last:border-0 last:pb-0">
                      <div>
                        <p className="font-bold">{n.title}</p>
                        <p className="text-sm text-muted">{n.desc}</p>
                      </div>
                      <div className="w-12 h-6 bg-primary/20 rounded-full relative cursor-pointer">
                        <div className="absolute right-1 top-1 w-4 h-4 bg-primary rounded-full" />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>

          <div className="space-y-8">
            <Card className="glass p-6 space-y-4">
              <h4 className="font-bold flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-primary" />
                Account Status
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Status</span>
                  <span className="text-green-500 font-bold">Active</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Member Since</span>
                  <span className="font-medium">Jan 12, 2024</span>
                </div>
              </div>
            </Card>

            <Card className="glass p-6 space-y-4 bg-gradient-to-br from-indigo-500/10 to-transparent">
              <h4 className="font-bold flex items-center gap-2">
                <Zap className="w-4 h-4 text-indigo-500" />
                Pro Tip
              </h4>
              <p className="text-xs text-muted leading-relaxed">
                Premium users are 3x more likely to get an interview invitation after using our AI Resume Optimizer.
              </p>
              <Button variant="ghost" size="sm" fullWidth className="text-xs">Learn More</Button>
            </Card>

            <Card className="glass p-6 space-y-4">
              <h4 className="font-bold flex items-center gap-2">
                <Globe className="w-4 h-4 text-primary" />
                Language
              </h4>
              <select className="w-full bg-card border border-border rounded-xl p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all">
                <option>English (US)</option>
                <option>English (UK)</option>
                <option>Spanish</option>
                <option>French</option>
              </select>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SettingsPage;
