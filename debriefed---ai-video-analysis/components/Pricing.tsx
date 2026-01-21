
import React from 'react';
import { UserPlan } from '../types';

interface PricingProps {
  currentPlan: UserPlan;
}

const Pricing: React.FC<PricingProps> = ({ currentPlan }) => {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      description: 'Perfect for exploring how it works.',
      features: [
        '2 Analyses total',
        'Standard AI feedback',
        'Basic metrics scoring',
        'Low-priority processing',
        'Max 50MB file size'
      ],
      buttonText: currentPlan === UserPlan.FREE ? 'Current Plan' : 'Downgrade',
      disabled: currentPlan === UserPlan.FREE,
      popular: false
    },
    {
      name: 'Pro',
      price: '$29',
      description: 'For serious creators who want to win.',
      features: [
        'Unlimited analyses',
        'Deep-dive psychology analysis',
        'Timestamped critique',
        'Script rewrite suggestions',
        'Max 500MB file size',
        'Priority processing',
        '24/7 Support'
      ],
      buttonText: currentPlan === UserPlan.PAID ? 'Current Plan' : 'Upgrade to Pro',
      disabled: currentPlan === UserPlan.PAID,
      popular: true
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Simple, Transparent Pricing</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Investing in your growth is the only way to beat the algorithm.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {plans.map((plan) => (
          <div 
            key={plan.name} 
            className={`glass p-10 rounded-3xl flex flex-col relative overflow-hidden transition-all hover:scale-[1.02]
              ${plan.popular ? 'border-indigo-500/50 shadow-2xl shadow-indigo-500/10' : 'border-gray-800'}
            `}
          >
            {plan.popular && (
              <div className="absolute top-0 right-0 px-4 py-1 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-bl-xl">
                Most Popular
              </div>
            )}
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-4xl font-black text-white">{plan.price}</span>
                <span className="text-gray-500 text-sm">/ month</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">{plan.description}</p>
            </div>

            <ul className="space-y-4 mb-10 flex-grow">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-sm text-gray-300">
                  <svg className={`w-5 h-5 ${plan.popular ? 'text-indigo-400' : 'text-gray-500'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>

            <button 
              disabled={plan.disabled}
              className={`w-full py-4 rounded-xl font-bold text-lg transition-all
                ${plan.popular 
                  ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20' 
                  : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'}
                ${plan.disabled ? 'opacity-50 cursor-not-allowed' : ''}
              `}
            >
              {plan.buttonText}
            </button>
          </div>
        ))}
      </div>

      <div className="mt-20 glass p-8 rounded-3xl border-indigo-500/20 max-w-3xl mx-auto text-center">
        <h4 className="font-bold mb-4 flex items-center justify-center gap-2">
          <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          Enterprise & Agency Plans
        </h4>
        <p className="text-gray-400 text-sm mb-6">
          Managing multiple creators? Need API access for your internal dashboard? We offer custom solutions for teams and agencies.
        </p>
        <button className="text-indigo-400 font-bold hover:underline">Contact Sales Team</button>
      </div>
    </div>
  );
};

export default Pricing;
