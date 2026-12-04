import React from 'react';
import { User, Briefcase, Layers, Check } from 'lucide-react';

const SOLUTIONS = [
  {
    title: 'For Individuals',
    icon: User,
    color: '#2479C2',
    tint: '#eaf2fb',
    items: ['Virtual & physical cards', 'International spending', 'Cross-border transfers', 'Family member cards'],
  },
  {
    title: 'For Businesses',
    icon: Briefcase,
    color: '#61AF39',
    tint: '#eef7e7',
    items: ['Employee payment cards', 'Spending management', 'International supplier payments', 'Business account management'],
  },
  {
    title: 'For Institutions',
    icon: Layers,
    color: '#7C3AED',
    tint: '#f2ebfe',
    items: ['Launch your own fintech programme', 'Branded card solutions', 'White-label applications', 'API integration'],
  },
];

export default function FintechSolutionCards() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {SOLUTIONS.map((solution) => {
        const Icon = solution.icon;
        return (
          <div
            key={solution.title}
            className="rounded-2xl bg-white p-6 shadow-[0_10px_30px_-18px_rgba(15,23,42,0.35)] border border-slate-100"
            style={{ borderTop: `4px solid ${solution.color}` }}
          >
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
              style={{ backgroundColor: solution.tint }}
            >
              <Icon className="w-5 h-5" style={{ color: solution.color }} />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-4">{solution.title}</h3>
            <ul className="space-y-2.5">
              {solution.items.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                  <Check className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: '#61AF39' }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}