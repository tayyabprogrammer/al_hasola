import React from 'react';
import SectionHeader from './SectionHeader';

const testimonials = [
  {
    name: 'Muhammad Arif',
    role: 'Electrician — Saudi Arabia',
    text: 'AL-Haosla ne mujhe Saudi Arabia mein achi job dilvai. Poora process transparent tha.',
    initials: 'MA',
  },
  {
    name: 'Khalid Mehmood',
    role: 'Driver — UAE',
    text: 'Very professional agency. Documents sab sahi the, koi hidden charges nahi.',
    initials: 'KM',
  },
  {
    name: 'Tariq Hassan',
    role: 'Construction — Qatar',
    text: 'Mera pehla overseas experience tha, lekin agency ne har step pe guide kiya.',
    initials: 'TH',
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-16 md:py-20 bg-[#faf8f4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader 
          eyebrow="Success Stories"
          title="What Our Workers Say"
        />
        
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white border-2 border-[#c9a84c]/30 rounded-xl p-6 md:p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#c9a84c]">
              <div className="text-5xl text-[#c9a84c]/40 mb-3 font-serif">"</div>
              <p className="text-gray-600 text-sm leading-relaxed mb-5">{t.text}</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#0a1628] flex items-center justify-center text-[#c9a84c] text-xs font-semibold border border-[#c9a84c]/30">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#0a1628]">{t.name}</div>
                  <div className="text-xs text-gray-400">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;