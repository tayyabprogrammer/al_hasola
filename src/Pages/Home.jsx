import React from 'react';
import HeroSection from '../Components/Sections/HeroSection';
import StatsSection from '../Components/Sections/StatsSection';
import ServicesSection from '../Components/Sections/ServicesSection';
import ParallaxSection from '../Components/Sections/ParallaxSection';
import JobCategoriesSection from '../Components/Sections/JobCategoriesSection';
import CountriesSection from '../Components/Sections/CountriesSection';
import TestimonialsSection from '../Components/Sections/TestimonialsSection';
import CtaSection from '../Components/Sections/CtaSection';

const Home = () => {
  return (
    <div className="font-['DM_Sans'] text-[#0a1628] overflow-x-hidden">
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <ParallaxSection />
      <JobCategoriesSection />
      <CountriesSection />
      <TestimonialsSection />
      <CtaSection />
    </div>
  );
};

export default Home;