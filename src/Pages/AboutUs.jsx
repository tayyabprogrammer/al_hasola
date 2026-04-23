import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ceo from '../assets/ceo.JPEG'
import profile from '../profile/profile.pdf'
import liscence from '../assets/liscnece.jpg'
import junaid from '../assets/junaid.jpeg'
import tayyab from '../assets/tayyab.png'
import member from '../assets/new.jpeg'

/* ─── Team Members Data ─── */
const teamMembers = [
  {
    name: 'Muhammad Tayyab Tahir',
    position: 'General Manager',
    experience: '3+ Years',
    image: tayyab,
    initials: 'MA',
  },
   {
    name: 'Dr.Zahid',
    position: 'Manager',
    experience: '3+ Years',
    image: member,
    initials: 'MA',
  },
  {
    name: 'Syed Junaid Tariq',
    position: 'Operations Manager',
    experience: '3+ Years',
    image: junaid,
    initials: 'AR',
  },
  {
    name: 'Adnan Shah',
    position: 'HR Manager',
    experience: '3+ Years',
    icon: '👩‍💼',
    initials: 'SK',
  },
  {
    name: 'Hafiz Awais Ali Tahir',
    position: 'Visa Processing Head',
    experience: '3+ Years',
    icon: '👨‍💼',
    initials: 'UG',
  },
];

/* ─── Milestones Data ─── */
const milestones = [
  { year: '2010', title: 'Company Founded', desc: 'Started our journey in recruitment' },
  { year: '2013', title: 'First International Contract', desc: 'Placed workers in Saudi Arabia' },
  { year: '2017', title: 'Expanded to 10+ Countries', desc: 'UAE, Qatar, Kuwait added' },
  { year: '2020', title: '5000+ Workers Placed', desc: 'Major milestone achieved' },
  { year: '2024', title: 'BEOE Licensed #5009', desc: 'Government recognition' },
];

/* ─── Core Values ─── */
const coreValues = [
  { icon: '✅', title: 'Transparency', desc: 'No hidden charges, clear communication' },
  { icon: '⚖️', title: 'Legality', desc: '100% compliant with labor laws' },
  { icon: '🤝', title: 'Trust', desc: 'Building long-term relationships' },
  { icon: '🎯', title: 'Excellence', desc: 'Quality service guaranteed' },
];

const AboutUs = () => {
  const statsRef = useRef(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStatsVisible(true); },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="font-['DM_Sans'] text-[#0a1628] overflow-x-hidden">
      
      {/* ══ HERO SECTION ══ */}
      <section className="relative min-h-[50vh] md:min-h-[60vh] bg-[#0a1628] flex items-center overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#c9a84c]/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#c9a84c]/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-[#c9a84c]/10 border border-[#c9a84c]/30 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-[#c9a84c] rounded-full animate-pulse"></span>
              <span className="text-[#e8c96a] text-xs font-semibold tracking-wider uppercase">Our Story</span>
            </div>
            
            <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl lg:text-6xl text-white mb-6">
              About <span className="text-[#c9a84c]">AL-Haosla</span>
            </h1>
            
            <p className="text-white/60 text-base md:text-lg leading-relaxed">
              We are a government-licensed recruitment agency dedicated to connecting 
              Pakistani talent with global opportunities since 2023.
            </p>
          </div>
        </div>
      </section>

      {/* ══ OUR STORY SECTION ══ */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            
            {/* Left Column - Content */}
            <div>
              <span className="text-[#c9a84c] text-xs font-semibold tracking-wider uppercase">Who We Are</span>
              <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-[#0a1628] mt-2 mb-4">
                Your Trusted Partner in <br />
                <span className="text-[#c9a84c]">Global Recruitment</span>
              </h2>
              <div className="w-12 h-0.5 bg-[#c9a84c] rounded-full mb-6"></div>
              
              <p className="text-gray-600 mb-4 leading-relaxed">
                AL-Haosla International Recruitment Agency has been a pioneer in connecting 
                Pakistani workforce with international employers since 2023. With our BEOE 
                License No. 5009, we ensure 100% legal and transparent recruitment process.
              </p>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our mission is to provide halal, legal, and dignified employment opportunities 
                to Pakistani workers while supplying skilled manpower to companies across 
                the Gulf, Asia, and beyond.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 bg-[#c9a84c]/10 rounded-full flex items-center justify-center text-[#c9a84c]">✓</span>
                  <span className="text-sm">Government Licensed</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 bg-[#c9a84c]/10 rounded-full flex items-center justify-center text-[#c9a84c]">✓</span>
                  <span className="text-sm">3+ Years Experience</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 bg-[#c9a84c]/10 rounded-full flex items-center justify-center text-[#c9a84c]">✓</span>
                  <span className="text-sm">98% Satisfied Clients</span>
                </div>
              </div>
            </div>

            {/* Right Column - Stats Card */}
            <div className="bg-gradient-to-br from-[#0a1628] to-[#162240] rounded-2xl p-8 text-white">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-[#c9a84c]">3+</div>
                  <div className="text-white/60 text-xs mt-1">Years of Excellence</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-[#c9a84c]">5+</div>
                  <div className="text-white/60 text-xs mt-1">Countries Served</div>
                </div>

                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-[#c9a84c]">98%</div>
                  <div className="text-white/60 text-xs mt-1">Success Rate</div>
                </div>
              </div>
              <div className="border-t border-white/10 mt-6 pt-6 text-center">
                <p className="text-white/80 text-sm">BEOE Licensed #5009</p>
                <p className="text-[#c9a84c] text-xs mt-1">Government Registered Agency</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ══ CEO MESSAGE SECTION ══ */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            
            {/* Image Circle Style */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-[#c9a84c] shadow-xl">
                  <img 
                    src={ceo}
                    alt="CEO"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-[#0a1628] text-white px-4 py-1 rounded-full whitespace-nowrap">
                  <span className="text-[#c9a84c]">👨‍💼</span> Tahir Khaliq
                </div>
              </div>
            </div>
            
            {/* Message */}
            <div>
              <span className="text-[#c9a84c] text-xs font-semibold tracking-wider uppercase">CEO's Note</span>
              <h2 className="font-['Playfair_Display'] text-3xl text-[#0a1628] mt-2 mb-4">
                A Message From <br />
                Our Founder
              </h2>
              <div className="w-12 h-0.5 bg-[#c9a84c] rounded-full mb-5"></div>
              
              <p className="text-gray-600 mb-4 leading-relaxed">
                "At AL-Haosla, we don't just find jobs — we build careers and transform families. 
                Every worker we place is a story of hope, hard work, and a better future."
              </p>
              
              <p className="text-gray-600 mb-4 leading-relaxed">
                With over 15 years in the recruitment industry, I've seen firsthand how a 
                legitimate job opportunity can change someone's life. That's why transparency, 
                legality, and trust are at the core of everything we do.
              </p>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                Whether you're a worker seeking opportunities abroad or an employer looking 
                for skilled Pakistani talent — we're here to help you succeed.
              </p>
              
              <div className="flex items-center gap-3">
                <div className="w-12 h-0.5 bg-[#c9a84c]"></div>
                <p className="font-['Playfair_Display'] text-[#0a1628]">Tahir Khaliq</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 md:py-20 bg-[#faf8f4]">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          
          {/* Heading */}
          <h2 className="font-['Playfair_Display'] text-2xl md:text-3xl text-[#0a1628] mb-3">
            Looking For A Quick Summary Of
          </h2>
          <h2 className="font-['Playfair_Display'] text-2xl md:text-3xl text-[#c9a84c] mb-6">
            Our Impact And Services.
          </h2>
          
          {/* Small Divider */}
          <div className="w-12 h-0.5 bg-[#c9a84c] mx-auto mb-8"></div>
          
          {/* Download Button */}
          <a 
            href={profile} 
            download
            className="inline-flex items-center gap-2 bg-[#c9a84c] text-[#0a1628] px-8 py-3 rounded-lg font-semibold hover:bg-[#e8c96a] transition-all hover:-translate-y-0.5 shadow-md"
          >
            <span>📄</span>
            Download Company Profile
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </a>
          
        </div>
      </section>
      {/* ══ CORE VALUES SECTION ══ */}
      <section className="py-16 md:py-20 bg-[#faf8f4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#c9a84c] text-xs font-semibold tracking-wider uppercase">Our Principles</span>
            <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-[#0a1628] mt-2 mb-4">
              Core Values
            </h2>
            <p className="text-gray-500 max-w-lg mx-auto">
              The principles that guide everything we do.
            </p>
            <div className="w-12 h-0.5 bg-[#c9a84c] rounded-full mx-auto mt-5"></div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, i) => (
              <div key={i} className="bg-white rounded-xl p-6 text-center border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{value.icon}</div>
                <h3 className="font-['Playfair_Display'] text-lg text-[#0a1628] mb-2">{value.title}</h3>
                <p className="text-gray-500 text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* ══ LICENSE & CERTIFICATIONS SECTION ══ */}
      <section className="py-16 md:py-20 bg-[#faf8f4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            
            {/* Left - License Info */}
            <div>
              <span className="text-[#c9a84c] text-xs font-semibold tracking-wider uppercase">Our Credentials</span>
              <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-[#0a1628] mt-2 mb-4">
                Licensed & <br />
                <span className="text-[#c9a84c]">Government Approved</span>
              </h2>
              <div className="w-12 h-0.5 bg-[#c9a84c] rounded-full mb-6"></div>
              
              <div className="bg-white rounded-xl p-6 mb-6 border border-gray-100">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-4xl">📜</span>
                  <div>
                    <div className="font-bold text-[#0a1628]">BEOE License No. 5009</div>
                    <div className="text-gray-500 text-sm">Government of Pakistan - Bureau of Emigration & Overseas Employment</div>
                  </div>
                </div>
                <p className="text-gray-600 text-sm">
                  Our license ensures that we operate under strict government regulations, 
                  providing safe and legal recruitment services to workers and employers.
                </p>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="text-[#c9a84c]">✓</span> ISO Certified
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="text-[#c9a84c]">✓</span> Member of REAP
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="text-[#c9a84c]">✓</span> OEC Approved
                </div>
              </div>
            </div>

            {/* Right - License Image Placeholder */}
           {/* Right - License Image with Frame */}
<div className="relative">
  {/* Golden Frame Effect */}
  <div className="absolute -inset-1 bg-gradient-to-r from-[#c9a84c] to-[#e8c96a] rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>
  
  <div className="relative bg-gradient-to-br from-[#0a1628] to-[#162240] rounded-2xl p-4 md:p-6 text-center">
    <div className="rounded-xl overflow-hidden border-2 border-[#c9a84c]/30">
      <img 
        src={liscence} 
        alt="BEOE License Certificate" 
        className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
      />
    </div>
    <div className="mt-4 flex items-center justify-center gap-2">
      <span className="text-[#c9a84c]">✅</span>
      <p className="text-white/70 text-xs">BEOE License #5009 • Government Registered</p>
    </div>
  </div>
</div>
          </div>
        </div>
      </section>

      {/* ══ TEAM SECTION ══ */}
<section className="py-16 md:py-20 bg-gray-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-12">
      <span className="text-[#c9a84c] text-xs font-semibold tracking-wider uppercase">Our Leadership</span>
      <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-[#0a1628] mt-2 mb-4">
        Meet Our Team
      </h2>
      <p className="text-gray-500 max-w-lg mx-auto">
        Dedicated professionals committed to your success.
      </p>
      <div className="w-12 h-0.5 bg-[#c9a84c] rounded-full mx-auto mt-5"></div>
    </div>

    {/* Mobile Slider */}
    <div className="md:hidden relative">
      <div className="overflow-hidden">
        <div className="flex transition-transform duration-300 ease-in-out">
          {teamMembers.map((member, i) => (
            <div key={i} className="w-full flex-shrink-0 px-4">
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                <div className="h-80 overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover object-top hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="font-['Playfair_Display'] text-xl text-[#0a1628] mb-1">{member.name}</h3>
                  <p className="text-[#c9a84c] text-sm font-semibold mb-2">{member.position}</p>
                  <p className="text-gray-400 text-xs">{member.experience} Experience</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Desktop Grid - 2 Rows */}
    <div className="hidden md:grid md:grid-cols-3 gap-8">
      {teamMembers.slice(0, 3).map((member, i) => (
        <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group">
          <div className="h-96 overflow-hidden">
            <img 
              src={member.image} 
              alt={member.name} 
              className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
            />
          </div>
          <div className="p-6 text-center">
            <h3 className="font-['Playfair_Display'] text-xl text-[#0a1628] mb-1">{member.name}</h3>
            <p className="text-[#c9a84c] text-sm font-semibold mb-2">{member.position}</p>
            <p className="text-gray-400 text-xs">{member.experience} Experience</p>
          </div>
        </div>
      ))}
    </div>
    
    <div className="hidden md:flex md:justify-center md:mt-8">
      <div className="grid md:grid-cols-2 gap-8 max-w-3xl w-full">
        {teamMembers.slice(3, 5).map((member, i) => (
          <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group">
            <div className="h-96 overflow-hidden">
              <img 
                src={member.image} 
                alt={member.name} 
                className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="p-6 text-center">
              <h3 className="font-['Playfair_Display'] text-xl text-[#0a1628] mb-1">{member.name}</h3>
              <p className="text-[#c9a84c] text-sm font-semibold mb-2">{member.position}</p>
              <p className="text-gray-400 text-xs">{member.experience} Experience</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
</section>

      {/* ══ WHY CHOOSE US SECTION ══ */}
      <section className="py-16 md:py-20 bg-[#faf8f4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            
            {/* Left - Reasons */}
            <div>
              <span className="text-[#c9a84c] text-xs font-semibold tracking-wider uppercase">Why AL-Haosla?</span>
              <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-[#0a1628] mt-2 mb-4">
                What Makes Us <br />
                <span className="text-[#c9a84c]">Different?</span>
              </h2>
              <div className="w-12 h-0.5 bg-[#c9a84c] rounded-full mb-6"></div>
              
              <div className="space-y-4">
                {[
                  '100% Legal & Transparent Recruitment Process',
                  'No Hidden Charges - Clear Fee Structure',
                  'Pre-departure Training & Orientation',
                  '24/7 Support for Workers Abroad',
                  'Direct Contracts with International Employers',
                  'Fast Visa Processing & Documentation',
                ].map((reason, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-white rounded-lg hover:shadow-md transition-all">
                    <span className="text-[#c9a84c] text-xl">✓</span>
                    <span className="text-gray-700 text-sm">{reason}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - CTA Card */}
            <div className="bg-gradient-to-br from-[#0a1628] to-[#162240] rounded-2xl p-8 text-center">
              <span className="text-5 block mb-4">🚀</span>
              <h3 className="text-white font-['Playfair_Display'] text-2xl mb-3">Ready to Work With Us?</h3>
              <p className="text-white/60 text-sm mb-6">
                Whether you're looking for a job or need to hire workers, we're here to help.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link to="/workers" className="bg-[#c9a84c] text-[#0a1628] px-6 py-2.5 rounded-lg font-semibold hover:bg-[#e8c96a] transition-all">
                  Register as Worker
                </Link>
                <Link to="/contact" className="border border-white/30 text-white px-6 py-2.5 rounded-lg font-medium hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ CTA BANNER ══ */}
      <section className="py-16 md:py-20 bg-[#0a1628] relative overflow-hidden">
        <div className="absolute top-[-60px] right-[-60px] w-[300px] h-[300px] rounded-full bg-gradient-radial from-[#c9a84c]/10 to-transparent"></div>
        <div className="max-w-4xl mx-auto text-center px-4 relative z-10">
          <h2 className="font-['Playfair_Display'] text-2xl md:text-3xl text-white mb-4">
            Start Your Global Career Journey Today
          </h2>
          <p className="text-white/50 mb-8">
            Join thousands of successful Pakistanis who found their dream jobs through AL-Haosla.
          </p>
          <Link to="/contact" className="inline-block bg-[#c9a84c] text-[#0a1628] px-8 py-3 rounded-lg font-semibold hover:bg-[#e8c96a] transition-all hover:-translate-y-0.5 shadow-lg">
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;