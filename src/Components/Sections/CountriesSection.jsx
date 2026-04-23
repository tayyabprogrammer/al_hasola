import React from 'react';
import { Link } from 'react-router-dom';
import SectionHeader from './SectionHeader';
import saudia from '../../assets/Saudi_Arabia.jpeg';
import uae from '../../assets/UAE.jpeg';
import qatar from '../../assets/qatar.jpeg';
import malaysia from '../../assets/malaysia.jpeg';
import romania from '../../assets/Romania.jpeg';
import turkey from '../../assets/Turkey.jpeg';

const countries = [
  { 
    name: 'Saudi Arabia', 
    flag: '🇸🇦', 
    jobs: '30+ Jobs', 
    capital: 'Riyadh', 
    salary: 'SAR 1500-5000', 
    demand: 'Very High', 
    image: saudia 
  },
  { 
    name: 'UAE', 
    flag: '🇦🇪', 
    jobs: '25+ Jobs', 
    capital: 'Abu Dhabi', 
    salary: 'AED 2000-8000', 
    demand: 'Very High', 
    image: uae 
  },
  { 
    name: 'Qatar', 
    flag: '🇶🇦', 
    jobs: '20+ Jobs', 
    capital: 'Doha', 
    salary: 'QAR 2000-6000', 
    demand: 'High', 
    image: qatar 
  },
  { 
    name: 'Malaysia', 
    flag: '🇲🇾', 
    jobs: '15+ Jobs', 
    capital: 'Kuala Lumpur', 
    salary: 'RM 2000-5000', 
    demand: 'Growing', 
    image: malaysia 
  },
  { 
    name: 'Romania', 
    flag: '🇷🇴', 
    jobs: '10+ Jobs', 
    capital: 'Bucharest', 
    salary: 'EUR 500-1000', 
    demand: 'Medium', 
    image: romania 
  },
  { 
    name: 'Turkey', 
    flag: '🇹🇷', 
    jobs: '12+ Jobs', 
    capital: 'Ankara', 
    salary: 'TRY 8000-15000', 
    demand: 'Medium', 
    image: turkey 
  },
];

const CountriesSection = () => {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader 
          eyebrow="Where We Send"
          title="Top Destinations"
          description="Explore job opportunities in our most active hiring countries."
        />
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {countries.map((c, i) => (
            <Link 
              key={i} 
              to="/countries" 
              className="group relative block bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={c.image} 
                  alt={c.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                
                {/* Flag */}
                <div className="absolute top-3 left-3">
                  <span className="text-4xl drop-shadow-lg">{c.flag}</span>
                </div>
                
                {/* Jobs Count */}
                <div className="absolute top-3 right-3 bg-[#c9a84c] text-[#0a1628] text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                  {c.jobs}
                </div>
                
                {/* Country Name */}
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="text-white font-['Playfair_Display'] text-xl font-bold drop-shadow-lg">
                    {c.name}
                  </h3>
                </div>
              </div>
              
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[#c9a84c]">📍</span>
                    <span className="text-gray-500 text-sm">{c.capital}</span>
                  </div>
                  <div className={`text-xs px-2 py-1 rounded-full font-semibold ${
                    c.demand === 'Very High' ? 'bg-red-100 text-red-600' :
                    c.demand === 'High' ? 'bg-orange-100 text-orange-600' :
                    c.demand === 'Growing' ? 'bg-green-100 text-green-600' :
                    'bg-blue-100 text-blue-600'
                  }`}>
                    {c.demand} Demand
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-[#c9a84c]">💰</span>
                    <span className="text-gray-500 text-sm">{c.salary}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[#c9a84c] text-sm font-medium opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-0">
                    View Jobs
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
              
              {/* Golden Border on Hover */}
              <div className="absolute inset-0 border-2 border-[#c9a84c]/0 rounded-2xl group-hover:border-[#c9a84c]/50 transition-all duration-300 pointer-events-none"></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CountriesSection;