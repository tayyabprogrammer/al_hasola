import React from 'react';
import { Link } from 'react-router-dom';

const CtaSection = () => {
  return (
    <section className="py-16 md:py-20 bg-[#0a1628] relative overflow-hidden">
      <div className="absolute top-[-60px] right-[-60px] w-[300px] h-[300px] rounded-full bg-gradient-radial from-[#c9a84c]/10 to-transparent"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h2 className="font-['Playfair_Display'] text-2xl md:text-3xl text-white mb-3">Ready to Start Your Overseas Journey?</h2>
            <p className="text-white/50">Register today and let our experts guide you to the right opportunity.</p>
          </div>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/workers" className="bg-[#c9a84c] text-[#0a1628] px-6 md:px-8 py-3 rounded-lg font-semibold hover:bg-[#e8c96a] transition-all hover:-translate-y-0.5 shadow-lg whitespace-nowrap">
              Register as Worker
            </Link>
            <Link to="/employers" className="border border-white/25 text-white px-6 md:px-8 py-3 rounded-lg font-medium hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all whitespace-nowrap">
              I'm an Employer
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;