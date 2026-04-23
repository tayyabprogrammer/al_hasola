import React from 'react';
import { Link } from 'react-router-dom';
import SectionHeader from './SectionHeader';
import img1 from "../../assets/1.jpeg"
import img2 from "../../assets/2.jpeg"
import img3 from "../../assets/3.jpeg"
import img4 from "../../assets/4.jpeg"
import img5 from "../../assets/5.jpeg"
import img6 from "../../assets/6.jpeg"
import img7 from "../../assets/7.jpeg"
import img8 from "../../assets/8.jpeg"

const categories = [
  { icon: '🔧', label: 'Construction', jobs: '30', desc: 'Builders, Laborers, Supervisors', image: img3 },
  { icon: '🏥', label: 'Healthcare', jobs: '15', desc: 'Nurses, Doctors, Technicians', image: img4 },
  { icon: '🚗', label: 'Driving', jobs: '25', desc: 'Drivers, Helpers, Cleaners', image: img2 },
  { icon: '🏨', label: 'Hospitality', jobs: '12', desc: 'Hotel Staff, Chefs, Waiters', image: img8 },
  { icon: '⚡', label: 'Electrical', jobs: '18', desc: 'Electricians, Technicians', image: img6 },
  { icon: '🍳', label: 'Catering', jobs: '10', desc: 'Chefs, Kitchen Staff', image: img5 },
  { icon: '🔩', label: 'Mechanical', jobs: '20', desc: 'Mechanics, Technicians', image: img7 },
  { icon: '💼', label: 'Management', jobs: '8', desc: 'Managers, Supervisors', image: img1 },
];

const JobCategoriesSection = () => {
  return (
    <section className="pt-0 pb-16 md:pb-20 bg-[#faf8f4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader 
          eyebrow="Explore Openings"
          title="Job Categories"
          description="We recruit across a wide range of industries and skill levels."
        />
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {categories.map((c, i) => (
            <Link key={i} to="/jobs" className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="relative h-40 overflow-hidden">
                <img src={c.image} alt={c.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                <div className="absolute bottom-3 left-3">
                  <span className="text-3xl drop-shadow-lg">{c.icon}</span>
                </div>
                <div className="absolute top-3 right-3 bg-[#c9a84c]/90 backdrop-blur-sm text-[#0a1628] text-xs font-bold px-2 py-1 rounded-full">
                  {c.jobs}+ Jobs
                </div>
              </div>
              <div className="p-4 text-center">
                <h3 className="font-['Playfair_Display'] text-lg font-semibold text-[#0a1628] group-hover:text-[#c9a84c] transition-colors">
                  {c.label}
                </h3>
                <p className="text-gray-400 text-xs mt-1">{c.desc}</p>
                <div className="mt-3 inline-flex items-center gap-1 text-[#c9a84c] text-sm font-medium opacity-0 group-hover:opacity-100 transition-all translate-y-1 group-hover:translate-y-0">
                  View Jobs
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
              <div className="absolute inset-0 border-2 border-[#c9a84c]/0 rounded-2xl group-hover:border-[#c9a84c]/50 transition-all duration-300 pointer-events-none"></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JobCategoriesSection;