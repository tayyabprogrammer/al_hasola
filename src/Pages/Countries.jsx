import React, { useState } from 'react';
import { Link } from 'react-router-dom';

/* ─── Countries Data ─── */
const countriesData = [
  {
    id: 1,
    name: 'Saudi Arabia',
    flag: '🇸🇦',
    capital: 'Riyadh',
    currency: 'Saudi Riyal (SAR)',
    language: 'Arabic, English',
    demand: 'Very High',
    jobsCount: '500+',
    salary: 'SAR 1500 - 5000',
    popularJobs: ['Driver', 'Labor', 'Nurse', 'Electrician', 'Technician'],
    description: 'Kingdom of Saudi Arabia is the largest destination for Pakistani workers with high demand in construction, healthcare, and transportation sectors.',
    image: 'https://images.pexels.com/photos/258117/pexels-photo-258117.jpeg',
    benefits: ['Free accommodation', 'Medical insurance', 'Annual ticket', 'Overtime pay'],
    requirements: ['Valid passport', 'Relevant experience', 'Medical fitness', 'Good conduct'],
  },
  {
    id: 2,
    name: 'United Arab Emirates',
    flag: '🇦🇪',
    capital: 'Abu Dhabi',
    currency: 'UAE Dirham (AED)',
    language: 'Arabic, English',
    demand: 'Very High',
    jobsCount: '400+',
    salary: 'AED 2000 - 8000',
    popularJobs: ['Driver', 'Nurse', 'Hotel Staff', 'Electrician', 'Sales'],
    description: 'UAE offers excellent opportunities across Dubai, Abu Dhabi, and Sharjah in hospitality, construction, and retail sectors.',
    image: 'https://images.pexels.com/photos/210182/pexels-photo-210182.jpeg',
    benefits: ['Tax-free salary', 'Free accommodation', 'Medical coverage', 'Annual leave'],
    requirements: ['Valid passport', 'Experience certificate', 'Good English', 'Police clearance'],
  },
  {
    id: 3,
    name: 'Qatar',
    flag: '🇶🇦',
    capital: 'Doha',
    currency: 'Qatari Riyal (QAR)',
    language: 'Arabic, English',
    demand: 'High',
    jobsCount: '300+',
    salary: 'QAR 2000 - 6000',
    popularJobs: ['Construction', 'Driver', 'Technician', 'Security', 'Housekeeping'],
    description: 'Qatar has booming construction and infrastructure sectors with world-class working conditions.',
    image: 'https://images.pexels.com/photos/326055/pexels-photo-326055.jpeg',
    benefits: ['Free housing', 'Transport provided', 'Health insurance', 'Annual ticket'],
    requirements: ['Valid passport', 'Skills certificate', 'Medical test', 'Age 22-50'],
  },
  {
    id: 4,
    name: 'Kuwait',
    flag: '🇰🇼',
    capital: 'Kuwait City',
    currency: 'Kuwaiti Dinar (KD)',
    language: 'Arabic, English',
    demand: 'Medium',
    jobsCount: '200+',
    salary: 'KD 150 - 400',
    popularJobs: ['Driver', 'Electrician', 'Plumber', 'Nurse', 'Teacher'],
    description: 'Kuwait offers stable employment opportunities with competitive salaries in oil and gas, healthcare, and education sectors.',
    image: 'https://images.pexels.com/photos/2876507/pexels-photo-2876507.jpeg',
    benefits: ['Free accommodation', 'Medical insurance', 'Annual leave', 'End of service benefits'],
    requirements: ['Valid passport', 'Educational certificates', 'Experience letter', 'Medical fitness'],
  },
  {
    id: 5,
    name: 'Malaysia',
    flag: '🇲🇾',
    capital: 'Kuala Lumpur',
    currency: 'Malaysian Ringgit (RM)',
    language: 'Malay, English',
    demand: 'Growing',
    jobsCount: '150+',
    salary: 'RM 2000 - 5000',
    popularJobs: ['Manufacturing', 'Technician', 'Catering', 'IT Staff', 'Supervisor'],
    description: 'Malaysia is an emerging destination for Pakistani workers in manufacturing, electronics, and service industries.',
    image: 'https://images.pexels.com/photos/1424664/pexels-photo-1424664.jpeg',
    benefits: ['Free accommodation', 'Medical coverage', 'Annual ticket', 'Training provided'],
    requirements: ['Valid passport', 'Skills certificate', 'Experience', 'Age 21-45'],
  },
  {
    id: 6,
    name: 'Oman',
    flag: '🇴🇲',
    capital: 'Muscat',
    currency: 'Omani Rial (OMR)',
    language: 'Arabic, English',
    demand: 'Medium',
    jobsCount: '120+',
    salary: 'OMR 180 - 400',
    popularJobs: ['Driver', 'Technician', 'Labor', 'Hotel Staff', 'Electrician'],
    description: 'Oman offers peaceful working environment with good opportunities in construction, logistics, and hospitality.',
    image: 'https://images.pexels.com/photos/2164162/pexels-photo-2164162.jpeg',
    benefits: ['Free housing', 'Transport', 'Medical insurance', 'Annual ticket'],
    requirements: ['Valid passport', 'Experience', 'Medical test', 'Good conduct'],
  },
  {
    id: 7,
    name: 'Bahrain',
    flag: '🇧🇭',
    capital: 'Manama',
    currency: 'Bahraini Dinar (BHD)',
    language: 'Arabic, English',
    demand: 'Medium',
    jobsCount: '80+',
    salary: 'BHD 180 - 400',
    popularJobs: ['Driver', 'Technician', 'Hotel Staff', 'Sales', 'Security'],
    description: 'Bahrain has growing opportunities in banking, tourism, and construction sectors.',
    image: 'https://images.pexels.com/photos/1370360/pexels-photo-1370360.jpeg',
    benefits: ['Accommodation', 'Medical coverage', 'Annual leave', 'Overtime'],
    requirements: ['Valid passport', 'Skills certificate', 'Experience', 'Age 22-50'],
  },
];

/* ─── Quick Stats ─── */
const quickStats = [
  { icon: '🌍', value: '7', label: 'Countries' },
  { icon: '💼', value: '5000+', label: 'Workers Placed' },
  { icon: '📋', value: '20+', label: 'Industries' },
  { icon: '⭐', value: '98%', label: 'Success Rate' },
];

const Countries = () => {
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCountries = countriesData.filter(country =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="font-['DM_Sans'] text-[#0a1628] overflow-x-hidden">
      
      {/* ══ HERO SECTION ══ */}
      <section className="relative min-h-[50vh] bg-[#0a1628] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#c9a84c]/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#c9a84c]/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-[#c9a84c]/10 border border-[#c9a84c]/30 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-[#c9a84c] rounded-full animate-pulse"></span>
              <span className="text-[#e8c96a] text-xs font-semibold tracking-wider uppercase">Destinations</span>
            </div>
            
            <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl lg:text-6xl text-white mb-6">
              Countries We <span className="text-[#c9a84c]">Serve</span>
            </h1>
            
            <p className="text-white/60 text-base md:text-lg leading-relaxed">
              Explore job opportunities across 5+ countries in the Gulf, Asia, and beyond. 
              Find your perfect destination for overseas employment.
            </p>
          </div>
        </div>
      </section>

      {/* ══ QUICK STATS ══ */}
      <section className="py-8 -mt-8 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickStats.map((stat, i) => (
              <div key={i} className="bg-white rounded-xl p-4 text-center shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                <span className="text-3xl block mb-2">{stat.icon}</span>
                <div className="text-2xl font-bold text-[#c9a84c]">{stat.value}</div>
                <div className="text-gray-500 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ SEARCH BAR ══ */}
      <section className="py-8">
        <div className="max-w-2xl mx-auto px-4">
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
            <input
              type="text"
              placeholder="Search countries..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 transition-all"
            />
          </div>
        </div>
      </section>

      {/* ══ COUNTRIES GRID SECTION ══ */}
      <section className="py-12 md:py-16 bg-[#faf8f4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {filteredCountries.map((country) => (
              <div
                key={country.id}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 group"
              >
                {/* Country Header with Flag Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={country.image}
                    alt={country.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 flex items-center gap-3">
                    <span className="text-5xl">{country.flag}</span>
                    <div>
                      <h2 className="text-2xl font-['Playfair_Display'] text-white font-bold">{country.name}</h2>
                      <p className="text-white/70 text-sm">{country.jobsCount} Jobs Available</p>
                    </div>
                  </div>
                  <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold ${
                    country.demand === 'Very High' ? 'bg-red-500 text-white' :
                    country.demand === 'High' ? 'bg-orange-500 text-white' :
                    'bg-blue-500 text-white'
                  }`}>
                    {country.demand} Demand
                  </div>
                </div>

                {/* Country Details */}
                <div className="p-6">
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-gray-400 text-xs">Capital</p>
                      <p className="text-[#0a1628] text-sm font-semibold">{country.capital}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-xs">Currency</p>
                      <p className="text-[#0a1628] text-sm font-semibold">{country.currency}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-xs">Language</p>
                      <p className="text-[#0a1628] text-sm font-semibold">{country.language}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-xs">Avg. Salary</p>
                      <p className="text-[#c9a84c] text-sm font-bold">{country.salary}</p>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {country.description}
                  </p>

                  {/* Popular Jobs */}
                  <div className="mb-4">
                    <p className="text-gray-400 text-xs mb-2">Popular Jobs:</p>
                    <div className="flex flex-wrap gap-2">
                      {country.popularJobs.map((job, idx) => (
                        <span key={idx} className="bg-[#faf8f4] text-gray-600 text-xs px-2 py-1 rounded-full">
                          {job}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Expandable Details */}
                  {selectedCountry === country.id && (
                    <div className="mt-4 pt-4 border-t border-gray-100 animate-fade-up">
                      <div className="grid md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <p className="text-gray-400 text-xs mb-2">Benefits:</p>
                          <ul className="space-y-1">
                            {country.benefits.map((benefit, idx) => (
                              <li key={idx} className="text-gray-600 text-sm flex items-center gap-2">
                                <span className="text-[#c9a84c]">✓</span> {benefit}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="text-gray-400 text-xs mb-2">Requirements:</p>
                          <ul className="space-y-1">
                            {country.requirements.map((req, idx) => (
                              <li key={idx} className="text-gray-600 text-sm flex items-center gap-2">
                                <span className="text-[#c9a84c]">•</span> {req}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <Link
                          to="/jobs"
                          className="flex-1 bg-[#c9a84c] text-[#0a1628] text-center py-2 rounded-lg font-semibold hover:bg-[#e8c96a] transition-all"
                        >
                          View Jobs
                        </Link>
                        <Link
                          to="/workers"
                          className="flex-1 border border-[#c9a84c] text-[#c9a84c] text-center py-2 rounded-lg font-semibold hover:bg-[#c9a84c] hover:text-[#0a1628] transition-all"
                        >
                          Apply Now
                        </Link>
                      </div>
                    </div>
                  )}

                  {/* View Details Button */}
                  {selectedCountry !== country.id && (
                    <button
                      onClick={() => setSelectedCountry(country.id)}
                      className="w-full text-center text-[#c9a84c] font-semibold text-sm hover:underline mt-2"
                    >
                      View Details →
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* No Results */}
          {filteredCountries.length === 0 && (
            <div className="text-center py-16">
              <span className="text-6xl block mb-4">🌍</span>
              <h3 className="text-xl font-semibold text-[#0a1628] mb-2">No Countries Found</h3>
              <p className="text-gray-500">Try searching with a different term</p>
            </div>
          )}
        </div>
      </section>

      {/* ══ COMPARISON TABLE SECTION ══ */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#c9a84c] text-xs font-semibold tracking-wider uppercase">Compare</span>
            <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-[#0a1628] mt-2 mb-4">
              Country Comparison
            </h2>
            <p className="text-gray-500 max-w-lg mx-auto">
              Compare key factors to help you choose your destination.
            </p>
            <div className="w-12 h-0.5 bg-[#c9a84c] rounded-full mx-auto mt-5"></div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-2xl shadow-lg overflow-hidden">
              <thead className="bg-[#0a1628] text-white">
                <tr>
                  <th className="px-4 py-3 text-left">Country</th>
                  <th className="px-4 py-3 text-left">Currency</th>
                  <th className="px-4 py-3 text-left">Avg Salary</th>
                  <th className="px-4 py-3 text-left">Demand</th>
                  <th className="px-4 py-3 text-left">Popular Jobs</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {countriesData.map((country, i) => (
                  <tr key={i} className="hover:bg-[#faf8f4] transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{country.flag}</span>
                        <span className="font-semibold text-[#0a1628]">{country.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-600 text-sm">{country.currency}</td>
                    <td className="px-4 py-3 text-[#c9a84c] font-semibold text-sm">{country.salary}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${
                        country.demand === 'Very High' ? 'bg-red-100 text-red-600' :
                        country.demand === 'High' ? 'bg-orange-100 text-orange-600' :
                        'bg-blue-100 text-blue-600'
                      }`}>
                        {country.demand}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-500 text-sm">
                      {country.popularJobs.slice(0, 2).join(', ')}...
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ══ WHY CHOOSE THESE COUNTRIES ══ */}
      <section className="py-16 md:py-20 bg-[#faf8f4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#c9a84c] text-xs font-semibold tracking-wider uppercase">Advantages</span>
            <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-[#0a1628] mt-2 mb-4">
              Why Work in Gulf Countries?
            </h2>
            <div className="w-12 h-0.5 bg-[#c9a84c] rounded-full mx-auto mt-5"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: '💰', title: 'Tax-Free Income', desc: 'Most Gulf countries offer tax-free salaries, allowing you to save more.' },
              { icon: '🕌', title: 'Islamic Environment', desc: 'Halal food, prayer facilities, and Islamic culture.' },
              { icon: '✈️', title: 'Close to Pakistan', desc: 'Short flight distance, easy to visit family.' },
              { icon: '🏥', title: 'Free Healthcare', desc: 'Employer-provided medical insurance coverage.' },
              { icon: '🏠', title: 'Free Accommodation', desc: 'Most employers provide housing and transport.' },
              { icon: '📈', title: 'Career Growth', desc: 'Excellent opportunities for promotion and skill development.' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-xl p-6 text-center border border-gray-100 hover:shadow-xl transition-all hover:-translate-y-1 group">
                <div className="w-16 h-16 bg-[#c9a84c]/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <span className="text-3xl">{item.icon}</span>
                </div>
                <h3 className="font-['Playfair_Display'] text-lg text-[#0a1628] mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ FAQ SECTION ══ */}
      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#c9a84c] text-xs font-semibold tracking-wider uppercase">FAQs</span>
            <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-[#0a1628] mt-2 mb-4">
              Frequently Asked Questions
            </h2>
            <div className="w-12 h-0.5 bg-[#c9a84c] rounded-full mx-auto mt-5"></div>
          </div>

          <div className="space-y-4">
            {[
              { q: 'Which country is best for Pakistani workers?', a: 'Saudi Arabia and UAE currently have the highest demand and best opportunities for Pakistani workers across multiple sectors.' },
              { q: 'What is the average salary in Gulf countries?', a: 'Salaries vary by country and profession, ranging from $300 to $2000+ per month plus benefits.' },
              { q: 'Do I need to know Arabic to work there?', a: 'Basic English is sufficient for most jobs. Arabic is a plus but not mandatory.' },
              { q: 'How long is the work contract?', a: 'Typically 2 years, renewable based on employer and employee agreement.' },
              { q: 'Can I bring my family?', a: 'Family visa depends on salary and job position. Higher salaries allow family sponsorship.' },
              { q: 'What benefits are provided?', a: 'Most employers provide accommodation, transport, medical insurance, and annual ticket.' },
            ].map((faq, i) => (
              <div key={i} className="bg-white rounded-xl p-6 border border-gray-100 hover:shadow-md transition-all">
                <h3 className="font-semibold text-[#0a1628] mb-2">{faq.q}</h3>
                <p className="text-gray-500 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA BANNER ══ */}
      <section className="py-16 md:py-20 bg-[#0a1628] relative overflow-hidden">
        <div className="absolute top-[-60px] right-[-60px] w-[300px] h-[300px] rounded-full bg-gradient-radial from-[#c9a84c]/10 to-transparent"></div>
        <div className="max-w-4xl mx-auto text-center px-4 relative z-10">
          <h2 className="font-['Playfair_Display'] text-2xl md:text-3xl text-white mb-4">
            Ready to Work Abroad?
          </h2>
          <p className="text-white/50 mb-8">
            Register with AL-Haosla and start your journey to your dream destination.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/workers" className="bg-[#c9a84c] text-[#0a1628] px-8 py-3 rounded-lg font-semibold hover:bg-[#e8c96a] transition-all hover:-translate-y-0.5 shadow-lg">
              Register as Worker
            </Link>
            <Link to="/contact" className="border border-white/30 text-white px-8 py-3 rounded-lg font-medium hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Countries;