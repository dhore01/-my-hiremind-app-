import React from 'react';
import { Check } from 'lucide-react';
import Button from './ui/Button';
import Card from './ui/Card';

const plans = [
  {
    name: 'Free',
    price: '$0',
    description: 'Perfect for getting started with your job search.',
    features: [
      '1 ATS scan per day',
      'Limited interview questions',
      'Basic resume analysis',
      'Community access',
    ],
    cta: 'Start for Free',
    variant: 'secondary',
  },
  {
    name: 'Premium',
    price: '$19',
    period: '/mo',
    description: 'The complete toolkit for serious job seekers.',
    features: [
      'Unlimited ATS scans',
      'Full AI resume optimization',
      'Unlimited mock interviews',
      'Advanced performance analytics',
      'Priority support',
    ],
    cta: 'Get Premium',
    variant: 'primary',
    popular: true,
  },
  {
    name: 'Professional',
    price: '$149',
    period: '/yr',
    description: 'Best value for long-term career growth.',
    features: [
      'Everything in Premium',
      'Personalized career roadmap',
      'Early access to new features',
      '2 months free',
    ],
    cta: 'Go Professional',
    variant: 'secondary',
  },
];

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base font-semibold text-primary tracking-wide uppercase">Pricing</h2>
          <p className="mt-2 text-3xl font-extrabold text-foreground sm:text-4xl">
            Simple, transparent pricing
          </p>
          <p className="mt-4 max-w-2xl text-xl text-muted mx-auto">
            Choose the plan that fits your career goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative flex flex-col h-full ${plan.popular ? 'border-primary ring-1 ring-primary' : ''}`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 px-4 py-1 bg-primary text-white text-xs font-bold rounded-full uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-foreground">{plan.name}</h3>
                <div className="mt-4 flex items-baseline">
                  <span className="text-4xl font-extrabold text-foreground">{plan.price}</span>
                  {plan.period && <span className="ml-1 text-xl text-muted">{plan.period}</span>}
                </div>
                <p className="mt-4 text-muted">{plan.description}</p>
              </div>

              <ul className="mb-10 space-y-4 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <Check className="w-5 h-5 text-primary shrink-0 mr-3" />
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                variant={plan.variant as any} 
                fullWidth 
                className={plan.popular ? 'shadow-xl' : ''}
              >
                {plan.cta}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
