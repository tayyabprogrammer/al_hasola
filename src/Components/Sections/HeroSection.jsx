import React from 'react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section className="relative min-h-[50vh] bg-[#0a1628] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#c9a84c]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#c9a84c]/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left Column */}
          <div>
            <div className="inline-flex items-center gap-2 bg-[#c9a84c]/10 border border-[#c9a84c]/30 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-[#c9a84c] rounded-full animate-pulse"></span>
              <span className="text-[#e8c96a] text-xs font-semibold tracking-wider uppercase">Hire From Pakistan</span>
            </div>
            
            <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl lg:text-6xl text-white mb-6">
              AL-Haosla International <br />
              <span className="text-[#c9a84c]">Recruitment Agency</span>
            </h1>
            
            <p className="text-white/60 text-base md:text-lg leading-relaxed mb-8">
              AL-Haosla International Recruitment Agency connects skilled Pakistani professionals with trusted employers across the Gulf, Asia, and beyond — with full transparency.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link to="/jobs" className="bg-[#c9a84c] text-[#0a1628] px-6 md:px-8 py-3 rounded-lg font-semibold hover:bg-[#e8c96a] transition-all hover:-translate-y-0.5 shadow-lg">
                Browse Jobs
              </Link>
              <Link to="/contact" className="border border-white/30 text-white px-6 md:px-8 py-3 rounded-lg font-medium hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all">
                Contact Us
              </Link>
            </div>
          </div>

          {/* Right Column - Trust Cards */}
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 md:p-8">
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-xl md:text-xl font-bold text-[#c9a84c]">Government Registered</div>
                <div className="text-white/60 text-xs mt-1">License RWP-5009</div>
              </div>
              <div className="text-center">
                <div className="text-xl md:text-xl font-bold text-[#c9a84c]">Trusted Since Establishment</div>
                <div className="text-white/60 text-xs mt-1">2+ years of service</div>
              </div>
              <div className="text-center">
                <div className="text-xl md:text-xl font-bold text-[#c9a84c]">24/7 Worker Support</div>
                <div className="text-white/60 text-xs mt-1">Always here for you</div>
              </div>
              <div className="text-center">
                <div className="text-xl md:text-xl font-bold text-[#c9a84c]">20+ Countries Network</div>
                <div className="text-white/60 text-xs mt-1">Gulf, Asia & Europe</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;