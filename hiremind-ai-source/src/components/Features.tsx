import React from 'react';
import { ShieldCheck, Zap, BarChart3, Users, Globe, Smartphone } from 'lucide-react';
import Card from './ui/Card';

const features = [
  {
    title: 'ATS Compatibility Score',
    description: 'Instantly scan your resume against specific job descriptions and get a real-time compatibility score.',
    icon: ShieldCheck,
    color: 'text-blue-500',
    bgColor: 'bg-blue-50',
  },
  {
    title: 'AI Resume Optimization',
    description: 'Receive AI-powered suggestions to rewrite your resume, highlighting the skills that matter most to recruiters.',
    icon: Zap,
    color: 'text-indigo-500',
    bgColor: 'bg-indigo-50',
  },
  {
    title: 'Adaptive Mock Interviews',
    description: 'Practice with an AI interviewer that learns from your responses and provides personalized coaching.',
    icon: Users,
    color: 'text-cyan-500',
    bgColor: 'bg-cyan-50',
  },
  {
    title: 'Performance Analytics',
    description: 'Track your improvement over time with detailed dashboards and specific feedback on your interview style.',
    icon: BarChart3,
    color: 'text-amber-500',
    bgColor: 'bg-amber-50',
  },
  {
    title: 'Global Job Market Insights',
    description: 'Access data-driven insights into industry trends and required skills for your target roles.',
    icon: Globe,
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-50',
  },
  {
    title: 'Mobile-First Experience',
    description: 'Prepare for your career on the go with our fully responsive and seamless mobile application.',
    icon: Smartphone,
    color: 'text-rose-500',
    bgColor: 'bg-rose-50',
  },
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-muted-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base font-semibold text-primary tracking-wide uppercase">Features</h2>
          <p className="mt-2 text-3xl font-extrabold text-foreground sm:text-4xl">
            Everything you need to land your next role
          </p>
          <p className="mt-4 max-w-2xl text-xl text-muted mx-auto">
            Our all-in-one AI career coach bridges the gap between your application and a job offer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="hover:-translate-y-1 transition-transform duration-300">
              <div className={`w-12 h-12 ${feature.bgColor} rounded-xl flex items-center justify-center mb-6`}>
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
