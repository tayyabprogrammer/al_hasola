import React from 'react';
import { Link } from 'react-router-dom';

const ParallaxSection = () => {
  return (
    <section className="relative w-full min-h-[500px] md:min-h-[550px] flex items-center justify-center overflow-hidden my-1">
      <div 
        className="absolute inset-0 bg-fixed bg-center bg-cover bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/3171837/pexels-photo-3171837.jpeg?auto=compress&cs=tinysrgb&w=1600')`,
          backgroundAttachment: 'fixed',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-[#0a1628]/70"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 text-center">
        <div className="inline-flex items-center gap-2 bg-[#c9a84c]/20 backdrop-blur-sm border border-[#c9a84c]/30 rounded-full px-4 py-2 mb-6">
          <span className="w-2 h-2 bg-[#c9a84c] rounded-full animate-pulse"></span>
          <span className="text-[#e8c96a] text-xs font-semibold tracking-wider uppercase">Limited Opportunities</span>
        </div>

        <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl lg:text-5xl text-white mb-4 leading-tight">
          Your Global Career
          <br />
          <span className="text-[#c9a84c]">Starts Here</span>
        </h2>

        <p className="text-white/70 text-base md:text-lg max-w-2xl mx-auto mb-6">
          Join thousands of Pakistani professionals who have found their dream jobs abroad with AL-Haosla.
        </p>

        <div className="flex flex-wrap justify-center gap-8 md:gap-12 mb-8">
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-[#c9a84c]">5+</div>
            <div className="text-white/60 text-xs uppercase tracking-wide">Countries</div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-[#c9a84c]">3+</div>
            <div className="text-white/60 text-xs uppercase tracking-wide">years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-bold text-[#c9a84c]">98%</div>
            <div className="text-white/60 text-xs uppercase tracking-wide">Success Rate</div>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 justify-center">
          <Link to="/jobs" className="bg-[#c9a84c] text-[#0a1628] px-6 md:px-8 py-3 rounded-lg font-semibold hover:bg-[#e8c96a] transition-all hover:-translate-y-0.5 shadow-lg">
            Browse Jobs
          </Link>
          <Link to="/contact" className="border border-white/30 text-white px-6 md:px-8 py-3 rounded-lg font-medium hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ParallaxSection;