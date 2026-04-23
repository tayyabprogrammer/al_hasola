import React from 'react';
import { Link } from 'react-router-dom';
import ServicesSection from '../Components/Sections/ServicesSection';
import CountriesSection from '../Components/Sections/CountriesSection';
import JobCategoriesSection from '../Components/Sections/JobCategoriesSection';

/* ─── Services Data ─── */
const mainServices = [
  {
    id: 1,
    icon: '👷',
    title: 'For Workers',
    subtitle: 'Job Placement Services',
    description: 'Complete assistance for Pakistani workers seeking employment abroad. From job matching to final deployment, we handle everything.',
    features: [
      'Free job counseling & guidance',
      'CV preparation & interview training',
      'Job matching with top employers',
      'Visa & documentation support',
      'Medical & biometric assistance',
      'Pre-departure orientation',
    ],
    ctaText: 'Register as Worker',
    ctaLink: '/workers',
    bgColor: 'bg-white',
  },
  {
    id: 2,
    icon: '🏢',
    title: 'For Employers',
    subtitle: 'Manpower Supply Solutions',
    description: 'Reliable workforce solutions for international companies seeking skilled Pakistani professionals.',
    features: [
      'Demand letter processing',
      'Candidate screening & shortlisting',
      'Interview arrangement (online/offline)',
      'Visa & immigration support',
      'Group mobilization services',
      'Post-placement support',
    ],
    ctaText: 'Hire Workers',
    ctaLink: '/employers',
    bgColor: 'bg-[#faf8f4]',
  },
  {
    id: 3,
    icon: '📋',
    title: 'Visa & Documentation',
    subtitle: 'Complete Processing',
    description: 'End-to-end visa processing and documentation services for hassle-free international recruitment.',
    features: [
      'Work visa processing',
      'Document attestation',
      'Passport & ID assistance',
      'Medical test coordination',
      'Biometric verification',
      'Travel arrangements',
    ],
    ctaText: 'Get Assistance',
    ctaLink: '/contact',
    bgColor: 'bg-white',
  },
  {
    id: 4,
    icon: '🎓',
    title: 'Pre-Departure Training',
    subtitle: 'Skills & Orientation',
    description: 'Comprehensive training programs to prepare workers for international work environments.',
    features: [
      'Cultural orientation',
      'Language basics training',
      'Workplace safety guidelines',
      'Contract understanding',
      'Rights & responsibilities',
      'Emergency procedures',
    ],
    ctaText: 'Learn More',
    ctaLink: '/contact',
    bgColor: 'bg-[#faf8f4]',
  },
];

/* ─── Industries We Serve ─── */
const industries = [
  { icon: '🏗️', name: 'Construction', jobs: '500+ Jobs' },
  { icon: '🏥', name: 'Healthcare', jobs: '300+ Jobs' },
  { icon: '🚗', name: 'Transport', jobs: '400+ Jobs' },
  { icon: '🏨', name: 'Hospitality', jobs: '250+ Jobs' },
  { icon: '⚡', name: 'Oil & Gas', jobs: '200+ Jobs' },
  { icon: '🔧', name: 'Manufacturing', jobs: '350+ Jobs' },
  { icon: '💻', name: 'IT & Tech', jobs: '150+ Jobs' },
  { icon: '🍳', name: 'Catering', jobs: '180+ Jobs' },
];

/* ─── Process Steps ─── */
const processSteps = [
  { step: '01', icon: '📝', title: 'Registration', desc: 'Register online or visit our office' },
  { step: '02', icon: '📄', title: 'Document Submission', desc: 'Submit your CV & documents' },
  { step: '03', icon: '🎯', title: 'Job Matching', desc: 'We match you with suitable jobs' },
  { step: '04', icon: '🎤', title: 'Interview', desc: 'Employer interview process' },
  { step: '05', icon: '✅', title: 'Selection', desc: 'Job offer & acceptance' },
  { step: '06', icon: '✈️', title: 'Visa & Deployment', desc: 'Visa processing & final departure' },
];

/* ─── Countries We Serve ─── */
const serviceCountries = [
  { flag: '🇸🇦', name: 'Saudi Arabia', demand: 'High Demand' },
  { flag: '🇦🇪', name: 'UAE', demand: 'Very High' },
  { flag: '🇶🇦', name: 'Qatar', demand: 'High' },
  { flag: '🇰🇼', name: 'Kuwait', demand: 'Medium' },
  { flag: '🇲🇾', name: 'Malaysia', demand: 'Growing' },
  { flag: '🇴🇲', name: 'Oman', demand: 'Medium' },
];

const Services = () => {
  return (
    <div className="font-['DM_Sans'] text-[#0a1628] overflow-x-hidden">
      
      {/* ══ HERO SECTION ══ */}
      <section className="relative min-h-[50vh] md:min-h-[60vh] bg-[#0a1628] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#c9a84c]/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#c9a84c]/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-[#c9a84c]/10 border border-[#c9a84c]/30 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-[#c9a84c] rounded-full animate-pulse"></span>
              <span className="text-[#e8c96a] text-xs font-semibold tracking-wider uppercase">What We Do</span>
            </div>
            
            <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl lg:text-6xl text-white mb-6">
              Our <span className="text-[#c9a84c]">Services</span>
            </h1>
            
            <p className="text-white/60 text-base md:text-lg leading-relaxed">
              Comprehensive recruitment solutions for workers and employers, 
              ensuring a smooth and transparent process from start to finish.
            </p>
          </div>
        </div>
      </section>

      {/* ══ MAIN SERVICES SECTION ══ */}
      {mainServices.map((service, index) => (
        <section key={service.id} className={`py-16 md:py-20 ${service.bgColor}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`grid md:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
              
              {/* Left - Icon & Content */}
              <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                <div className="w-20 h-20 bg-[#c9a84c]/10 rounded-2xl flex items-center justify-center mb-6">
                  <span className="text-5xl">{service.icon}</span>
                </div>
                <span className="text-[#c9a84c] text-xs font-semibold tracking-wider uppercase">{service.subtitle}</span>
                <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-[#0a1628] mt-2 mb-4">
                  {service.title}
                </h2>
                <div className="w-12 h-0.5 bg-[#c9a84c] rounded-full mb-6"></div>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                {/* Features List */}
                <div className="grid sm:grid-cols-2 gap-3 mb-8">
                  {service.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="text-[#c9a84c]">✓</span>
                      <span className="text-gray-600 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <Link 
                  to={service.ctaLink} 
                  className="inline-flex items-center gap-2 bg-[#c9a84c] text-[#0a1628] px-6 py-3 rounded-lg font-semibold hover:bg-[#e8c96a] transition-all hover:-translate-y-0.5 shadow-lg"
                >
                  {service.ctaText}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
              
              {/* Right - Image/Illustration */}
              <div className={index % 2 === 1 ? 'md:order-1' : ''}>
                <div className="bg-gradient-to-br from-[#0a1628] to-[#162240] rounded-2xl p-8 text-center">
                  <span className="text-8xl block mb-4">{service.icon}</span>
                  <div className="border-t border-white/10 pt-6 mt-4">
                    <p className="text-white/60 text-sm">
                      Trusted by 500+ employers worldwide
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* ══ PROCESS SECTION ══ */}
      <section className="py-16 md:py-20 bg-[#0a1628] relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-[#c9a84c]/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#c9a84c] text-xs font-semibold tracking-wider uppercase">How It Works</span>
            <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-white mt-2 mb-4">
              Our Recruitment Process
            </h2>
            <p className="text-white/50 max-w-lg mx-auto">
              Simple, transparent, and efficient process from registration to deployment.
            </p>
            <div className="w-12 h-0.5 bg-[#c9a84c] rounded-full mx-auto mt-5"></div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((step, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-[#c9a84c]/50 transition-all duration-300 hover:-translate-y-1 group">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-4xl">{step.icon}</span>
                  <span className="text-[#c9a84c] font-bold text-2xl opacity-50">{step.step}</span>
                </div>
                <h3 className="text-white font-['Playfair_Display'] text-lg mb-2">{step.title}</h3>
                <p className="text-white/40 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ INDUSTRIES WE SERVE SECTION ══ */}
<JobCategoriesSection/>

      {/* ══ COUNTRIES SECTION ══ */}
<CountriesSection/>

      {/* ══ FAQ SECTION ══ */}
      <section className="py-16 md:py-20 bg-[#faf8f4]">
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
              { q: 'How long does the recruitment process take?', a: 'Typically 4-8 weeks depending on visa processing and employer requirements.' },
              { q: 'Is AL-Haosla a government licensed agency?', a: 'Yes, we are BEOE licensed (License No. 5009) and fully compliant with government regulations.' },
              { q: 'What documents are required for job application?', a: 'CNIC, Passport, Educational certificates, Experience letters, and recent photographs.' },
              { q: 'Do you charge any hidden fees?', a: 'No, our fee structure is completely transparent with no hidden charges.' },
              { q: 'Which countries have the most job openings?', a: 'Currently Saudi Arabia, UAE, and Qatar have the highest demand.' },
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
            Ready to Get Started?
          </h2>
          <p className="text-white/50 mb-8">
            Contact us today for a free consultation about your recruitment needs.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact" className="bg-[#c9a84c] text-[#0a1628] px-8 py-3 rounded-lg font-semibold hover:bg-[#e8c96a] transition-all hover:-translate-y-0.5 shadow-lg">
              Contact Us
            </Link>
            <Link to="/workers" className="border border-white/30 text-white px-8 py-3 rounded-lg font-medium hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all">
              Register as Worker
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;