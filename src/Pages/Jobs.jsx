import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getJobs } from '../firebase/services';

/* ─── Categories for Filter ─── */
const categories = ['All', 'Driving', 'Healthcare', 'Electrical', 'Construction', 'Hospitality', 'Catering', 'Management'];

/* ─── Countries for Filter ─── */
const countries = ['All', 'Saudi Arabia', 'UAE', 'Qatar', 'Kuwait', 'Malaysia'];

const Jobs = () => {
  const [allJobs, setAllJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCountry, setSelectedCountry] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedJob, setSelectedJob] = useState(null);

  // Load jobs from Firebase
  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    setLoading(true);
    const result = await getJobs();
    if (result.success) {
      setAllJobs(result.data);
    } else {
      console.error("Error loading jobs:", result.error);
    }
    setLoading(false);
  };

  // Filter jobs
  const filteredJobs = allJobs.filter(job => {
    const matchCategory = selectedCategory === 'All' || job.category === selectedCategory;
    const matchCountry = selectedCountry === 'All' || job.country === selectedCountry;
    const matchSearch = job.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        job.description?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchCountry && matchSearch;
  });

  // Get urgency badge color
  const getUrgencyColor = (urgency) => {
    switch(urgency) {
      case 'Urgent': return 'bg-green-500';
      case 'High Demand': return 'bg-orange-500';
      case 'New': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  // Get country flag
  const getCountryFlag = (country) => {
    const flags = {
      'Saudi Arabia': '🇸🇦',
      'UAE': '🇦🇪',
      'Qatar': '🇶🇦',
      'Kuwait': '🇰🇼',
      'Malaysia': '🇲🇾',
      'Oman': '🇴🇲',
      'Bahrain': '🇧🇭',
    };
    return flags[country] || '🌍';
  };

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen bg-[#faf8f4] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#c9a84c] border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-500">Loading jobs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="font-['DM_Sans'] text-[#0a1628] overflow-x-hidden">
      
      {/* ══ HERO SECTION ══ */}
      <section className="relative min-h-[40vh] bg-[#0a1628] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#c9a84c]/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#c9a84c]/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-[#c9a84c]/10 border border-[#c9a84c]/30 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-[#c9a84c] rounded-full animate-pulse"></span>
              <span className="text-[#e8c96a] text-xs font-semibold tracking-wider uppercase">Current Openings</span>
            </div>
            
            <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl lg:text-6xl text-white mb-6">
              Find Your <span className="text-[#c9a84c]">Dream Job</span>
            </h1>
            
            <p className="text-white/60 text-base md:text-lg leading-relaxed">
              Explore hundreds of job opportunities across Gulf countries. 
              Your next career move starts here.
            </p>
          </div>
        </div>
      </section>

      {/* ══ SEARCH & FILTER SECTION ══ */}
      <section className="py-8 bg-white border-b border-gray-100 sticky top-0 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
              <input
                type="text"
                placeholder="Search jobs by title or keywords..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 transition-all"
              />
            </div>
          </div>

          {/* Category Filters */}
          <div className="mb-4">
            <p className="text-sm text-gray-500 mb-3">Filter by Category:</p>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedCategory === cat
                      ? 'bg-[#c9a84c] text-[#0a1628] shadow-md'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Country Filters */}
          <div>
            <p className="text-sm text-gray-500 mb-3">Filter by Country:</p>
            <div className="flex flex-wrap gap-2">
              {countries.map((country) => (
                <button
                  key={country}
                  onClick={() => setSelectedCountry(country)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedCountry === country
                      ? 'bg-[#c9a84c] text-[#0a1628] shadow-md'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {country === 'All' ? '🌍 All' : country}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ JOBS LISTING SECTION ══ */}
      <section className="py-12 md:py-16 bg-[#faf8f4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Results Count */}
          <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
            <p className="text-gray-500">
              Showing <span className="font-semibold text-[#0a1628]">{filteredJobs.length}</span> jobs
            </p>
            <p className="text-sm text-gray-400">
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </div>

          {/* Jobs Grid */}
          {filteredJobs.length > 0 ? (
            <div className="grid lg:grid-cols-2 gap-6">
              {filteredJobs.map((job) => (
                <div
                  key={job.id}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer"
                  onClick={() => setSelectedJob(selectedJob?.id === job.id ? null : job)}
                >
                  <div className="p-6">
                    {/* Header */}
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{getCountryFlag(job.country)}</span>
                        <h3 className="font-['Playfair_Display'] text-xl text-[#0a1628] group-hover:text-[#c9a84c] transition-colors">
                          {job.title}
                        </h3>
                      </div>
                      <span className={`${getUrgencyColor(job.urgency)} text-white text-xs px-2 py-1 rounded-full`}>
                        {job.urgency || 'Normal'}
                      </span>
                    </div>

                    {/* Details */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="flex items-center gap-2 text-gray-500 text-sm">
                        <span>📍</span> {job.country}
                      </div>
                      <div className="flex items-center gap-2 text-gray-500 text-sm">
                        <span>💰</span> {job.salary}
                      </div>
                      <div className="flex items-center gap-2 text-gray-500 text-sm">
                        <span>📋</span> {job.category}
                      </div>
                      <div className="flex items-center gap-2 text-gray-500 text-sm">
                        <span>⏰</span> {job.postedDate || 'New'}
                      </div>
                    </div>

                    {/* Benefits */}
                    {job.benefits && (
                      <div className="flex items-center gap-2 text-green-600 text-xs mb-4">
                        <span>✓</span> {job.benefits}
                      </div>
                    )}

                    {/* Expandable Details */}
                    {selectedJob?.id === job.id && (
                      <div className="mt-4 pt-4 border-t border-gray-100 animate-fade-up">
                        <p className="text-gray-600 text-sm mb-4">{job.description}</p>
                        <div className="mb-4">
                          <h4 className="font-semibold text-[#0a1628] text-sm mb-2">Requirements:</h4>
                          <ul className="list-disc list-inside space-y-1">
                            {job.requirements && job.requirements.map((req, i) => (
                              <li key={i} className="text-gray-500 text-sm">{req}</li>
                            ))}
                          </ul>
                        </div>
                        <Link
                          to="/workers"
                          className="inline-flex items-center gap-2 bg-[#c9a84c] text-[#0a1628] px-5 py-2 rounded-lg text-sm font-semibold hover:bg-[#e8c96a] transition-all"
                        >
                          Apply Now
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    )}

                    {/* View Details Button */}
                    {selectedJob?.id !== job.id && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedJob(job);
                        }}
                        className="text-[#c9a84c] text-sm font-semibold hover:underline"
                      >
                        View Details →
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            // No Results
            <div className="text-center py-16">
              <span className="text-6xl block mb-4">🔍</span>
              <h3 className="text-xl font-semibold text-[#0a1628] mb-2">No Jobs Found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria</p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedCountry('All');
                  setSearchTerm('');
                }}
                className="mt-4 text-[#c9a84c] font-semibold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ══ CAN'T FIND SECTION ══ */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <div className="bg-gradient-to-br from-[#0a1628] to-[#162240] rounded-2xl p-8 md:p-12">
            <span className="text-5 block mb-4">📢</span>
            <h2 className="font-['Playfair_Display'] text-2xl md:text-3xl text-white mb-3">
              Can't Find the Right Job?
            </h2>
            <p className="text-white/50 mb-6">
              Register with us and get notified when matching jobs become available.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/workers" className="bg-[#c9a84c] text-[#0a1628] px-6 py-2.5 rounded-lg font-semibold hover:bg-[#e8c96a] transition-all">
                Register as Worker
              </Link>
              <Link to="/contact" className="border border-white/30 text-white px-6 py-2.5 rounded-lg font-medium hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all">
                Contact Consultant
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══ WHY REGISTER SECTION ══ */}
      <section className="py-16 bg-[#faf8f4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#c9a84c] text-xs font-semibold tracking-wider uppercase">Benefits</span>
            <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-[#0a1628] mt-2 mb-4">
              Why Register With Us?
            </h2>
            <div className="w-12 h-0.5 bg-[#c9a84c] rounded-full mx-auto mt-5"></div>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: '🔔', title: 'Job Alerts', desc: 'Get notified for new matching jobs' },
              { icon: '📝', title: 'Free CV Review', desc: 'Professional CV assistance' },
              { icon: '🎯', title: 'Priority Processing', desc: 'Faster application process' },
              { icon: '📞', title: 'Dedicated Support', desc: '24/7 guidance & support' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-xl p-6 text-center border border-gray-100 hover:shadow-lg transition-all hover:-translate-y-1">
                <span className="text-4xl block mb-3">{item.icon}</span>
                <h3 className="font-semibold text-[#0a1628] mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA BANNER ══ */}
      <section className="py-16 bg-[#0a1628] relative overflow-hidden">
        <div className="absolute top-[-60px] right-[-60px] w-[300px] h-[300px] rounded-full bg-gradient-radial from-[#c9a84c]/10 to-transparent"></div>
        <div className="max-w-4xl mx-auto text-center px-4 relative z-10">
          <h2 className="font-['Playfair_Display'] text-2xl md:text-3xl text-white mb-4">
            Ready to Start Your Career Abroad?
          </h2>
          <p className="text-white/50 mb-8">
            Register today and take the first step towards your international career.
          </p>
          <Link to="/workers" className="inline-block bg-[#c9a84c] text-[#0a1628] px-8 py-3 rounded-lg font-semibold hover:bg-[#e8c96a] transition-all hover:-translate-y-0.5 shadow-lg">
            Register Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Jobs;