import React from 'react';
import SectionHeader from './SectionHeader';

const services = [
  {
    icon: '🌍',
    title: 'Overseas Placement',
    desc: 'We connect skilled Pakistani workers with top employers across Gulf, Asia & beyond.',
  },
  {
    icon: '📋',
    title: 'Visa & Documentation',
    desc: 'End-to-end support for work visas, attestation, and all travel paperwork.',
  },
  {
    icon: '🏢',
    title: 'Employer Solutions',
    desc: 'Tailored manpower supply for companies seeking reliable Pakistani workforce.',
  },
  {
    icon: '🎓',
    title: 'Pre-Departure Training',
    desc: 'Cultural orientation and skills briefing so workers thrive from day one.',
  },
];

const ServicesSection = () => {
  return (
    <section className="mb-4 pt-16 md:pt-20 pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader 
          eyebrow="What We Offer"
          title="Our Core Services"
          description="From job placement to visa processing — we handle everything so you can focus on your new career."
        />
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <div key={i} className="bg-white border-2 border-[#c9a84c]/30 rounded-xl p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[#c9a84c] relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-24 h-1 bg-gradient-to-r from-[#c9a84c] to-transparent"></div>
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="font-['Playfair_Display'] text-lg text-[#0a1628] mb-2">{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;