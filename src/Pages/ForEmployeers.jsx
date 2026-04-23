import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { addEmployerInquiry } from '../firebase/services';
import JobCategoriesSection from '../Components/Sections/JobCategoriesSection';
import SectionHeader from '../Components/Sections/SectionHeader';
import img1 from "../assets/1.jpeg"
import img2 from "../assets/2.jpeg"
import img3 from "../assets/3.jpeg"
import img4 from "../assets/4.jpeg"
import img5 from "../assets/5.jpeg"
import img6 from "../assets/6.jpeg"
import img7 from "../assets/7.jpeg"
import img8 from "../assets/8.jpeg"

/* ─── Services for Employers ─── */
const employerServices = [
  {
    icon: '📝',
    title: 'Demand Letter Processing',
    desc: 'We help you prepare and process demand letters for foreign workers.',
    features: ['Legal documentation', 'Government approval', 'Fast processing'],
  },
  {
    icon: '🎯',
    title: 'Candidate Screening',
    desc: 'Thorough screening to find the best candidates for your requirements.',
    features: ['Skills assessment', 'Background verification', 'Interview coordination'],
  },
  {
    icon: '📋',
    title: 'Visa Processing',
    desc: 'Complete visa documentation and processing support.',
    features: ['Work visa assistance', 'Medical coordination', 'Biometric support'],
  },
  {
    icon: '✈️',
    title: 'Mobilization',
    desc: 'End-to-end support for worker deployment.',
    features: ['Travel arrangements', 'Airport pickup', 'Settlement support'],
  },
];

/* ─── Industries We Supply ─── */
const industries = [
  { icon: '🏗️', name: 'Construction', workers: '500+', demand: 'High' },
  { icon: '🏥', name: 'Healthcare', workers: '300+', demand: 'Very High' },
  { icon: '🚗', name: 'Transport & Logistics', workers: '400+', demand: 'High' },
  { icon: '🏨', name: 'Hospitality', workers: '250+', demand: 'Medium' },
  { icon: '⚡', name: 'Oil & Gas', workers: '200+', demand: 'High' },
  { icon: '🔧', name: 'Manufacturing', workers: '350+', demand: 'Medium' },
];

const categories = [
  { icon: '🔧', label: 'Construction', jobs: '', desc: 'Builders, Laborers, Supervisors', image: img3 },
  { icon: '🏥', label: 'Healthcare', jobs: '', desc: 'Nurses, Doctors, Technicians', image: img4 },
  { icon: '🚗', label: 'Driving', jobs: '', desc: 'Drivers, Helpers, Cleaners', image: img2 },
  { icon: '🏨', label: 'Hospitality', jobs: '', desc: 'Hotel Staff, Chefs, Waiters', image: img8 },
  { icon: '⚡', label: 'Electrical', jobs: '', desc: 'Electricians, Technicians', image: img6 },
  { icon: '🍳', label: 'Catering', jobs: '', desc: 'Chefs, Kitchen Staff', image: img5 },
  { icon: '🔩', label: 'Mechanical', jobs: '', desc: 'Mechanics, Technicians', image: img7 },
  { icon: '💼', label: 'Management', jobs: '', desc: 'Managers, Supervisors', image: img1 },
];
/* ─── Process Steps ─── */
const processSteps = [
  { step: '01', icon: '📞', title: 'Initial Consultation', desc: 'Discuss your manpower requirements' },
  { step: '02', icon: '📝', title: 'Demand Letter', desc: 'Submit demand letter to our office' },
  { step: '03', icon: '🎯', title: 'Candidate Sourcing', desc: 'We find matching candidates' },
  { step: '04', icon: '🎤', title: 'Interviews', desc: 'Online or in-person interviews' },
  { step: '05', icon: '✅', title: 'Selection', desc: 'Finalize and select candidates' },
  { step: '06', icon: '✈️', title: 'Deployment', desc: 'Visa processing & final deployment' },
];

/* ─── Testimonials ─── */
const testimonials = [
  {
    name: 'Ahmed Al-Rashid',
    position: 'HR Director, Saudi Construction Co.',
    text: 'AL-Haosla has been our trusted recruitment partner for 5+ years. Their professionalism and worker quality are exceptional.',
    rating: 5,
    company: 'Saudi Construction Group',
  },
  {
    name: 'Sarah Johnson',
    position: 'Operations Manager, UAE Healthcare',
    text: 'The team at AL-Haosla understands our requirements perfectly. They provide well-screened, qualified candidates every time.',
    rating: 5,
    company: 'Dubai Medical Center',
  },
  {
    name: 'Khalid Al-Thani',
    position: 'Project Director, Qatar',
    text: 'Highly recommended! They handle everything from demand letter to deployment. Very transparent and efficient.',
    rating: 5,
    company: 'Doha Construction LLC',
  },
];

const ForEmployeers = () => {
  const [formData, setFormData] = useState({
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    country: '',
    workersRequired: '',
    jobTitles: '',
    message: '',
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    // Submit to Firebase
    const result = await addEmployerInquiry(formData);
    
    if (result.success) {
      setFormSubmitted(true);
      setFormData({
        companyName: '',
        contactPerson: '',
        email: '',
        phone: '',
        country: '',
        workersRequired: '',
        jobTitles: '',
        message: '',
      });
      setTimeout(() => setFormSubmitted(false), 5000);
    } else {
      setError('Failed to submit request. Please try again.');
      console.error('Error:', result.error);
    }
    setLoading(false);
  };

  return (
    <div className="font-['DM_Sans'] text-[#0a1628] overflow-x-hidden">
      
      {/* ══ HERO SECTION ══ */}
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
                Hire Skilled <br />
                <span className="text-[#c9a84c]">Pakistani Workers</span>
              </h1>
              
              <p className="text-white/60 text-base md:text-lg leading-relaxed mb-8">
                Access a vast pool of talented, trained, and experienced Pakistani professionals. 
                We handle everything from recruitment to deployment.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link to="#contact-form" className="bg-[#c9a84c] text-[#0a1628] px-6 md:px-8 py-3 rounded-lg font-semibold hover:bg-[#e8c96a] transition-all hover:-translate-y-0.5 shadow-lg">
                  Request Workers
                </Link>
                <Link to="#process" className="border border-white/30 text-white px-6 md:px-8 py-3 rounded-lg font-medium hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all">
                  View Process
                </Link>
              </div>
            </div>

            {/* Right Column - Stats */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 md:p-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-[#c9a84c]">Employeers satisfied</div>
                  <div className="text-white/60 text-xs mt-1">100%</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-[#c9a84c]">98%</div>
                  <div className="text-white/60 text-xs mt-1">Retention Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-[#c9a84c]">within 24h</div>
                  <div className="text-white/60 text-xs mt-1">Response Time</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ WHY CHOOSE PAKISTANI WORKERS ══ */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#c9a84c] text-xs font-semibold tracking-wider uppercase">Why Pakistan?</span>
            <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-[#0a1628] mt-2 mb-4">
              Why Hire Pakistani Workers?
            </h2>
            <div className="w-12 h-0.5 bg-[#c9a84c] rounded-full mx-auto mt-5"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: '💪', title: 'Hardworking', desc: 'Known for dedication and strong work ethic' },
              { icon: '🎓', title: 'Skilled', desc: 'Well-trained in various trades and professions' },
              { icon: '🌍', title: 'Adaptable', desc: 'Quick to adapt to new environments and cultures' },
              { icon: '💰', title: 'Cost-Effective', desc: 'Competitive salary expectations' },
              { icon: '🔤', title: 'English Speaking', desc: 'Good English communication skills' },
              { icon: '✅', title: 'Legal Compliance', desc: 'Proper documentation and legal process' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-100 hover:shadow-md transition-all">
                <span className="text-3xl">{item.icon}</span>
                <div>
                  <h3 className="font-semibold text-[#0a1628] mb-1">{item.title}</h3>
                  <p className="text-gray-500 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ SERVICES FOR EMPLOYERS ══ */}
      <section className="py-16 md:py-20 bg-[#faf8f4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#c9a84c] text-xs font-semibold tracking-wider uppercase">What We Offer</span>
            <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-[#0a1628] mt-2 mb-4">
              Our Services for Employers
            </h2>
            <p className="text-gray-500 max-w-lg mx-auto">
              Complete recruitment solutions tailored to your business needs.
            </p>
            <div className="w-12 h-0.5 bg-[#c9a84c] rounded-full mx-auto mt-5"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {employerServices.map((service, i) => (
              <div key={i} className="bg-white rounded-xl p-6 border border-gray-100 hover:shadow-xl transition-all hover:-translate-y-1 group">
                <div className="w-14 h-14 bg-[#c9a84c]/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <span className="text-3xl">{service.icon}</span>
                </div>
                <h3 className="font-['Playfair_Display'] text-lg text-[#0a1628] mb-2">{service.title}</h3>
                <p className="text-gray-500 text-sm mb-3">{service.desc}</p>
                <ul className="space-y-1">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="text-gray-400 text-xs flex items-center gap-1">
                      <span className="text-[#c9a84c]">✓</span> {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ INDUSTRIES WE SUPPLY ══ */}
<section className="pt-0 pb-16 md:pb-20 bg-[#faf8f4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader 
          eyebrow="Explore Openings"
          title="Industries We Supply"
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

      {/* ══ PROCESS SECTION ══ */}
      <section id="process" className="py-16 md:py-20 bg-[#0a1628] relative overflow-hidden">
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
              Simple, transparent, and efficient process for employers.
            </p>
            <div className="w-12 h-0.5 bg-[#c9a84c] rounded-full mx-auto mt-5"></div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((step, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-[#c9a84c]/50 transition-all hover:-translate-y-1 group">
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

      {/* ══ TESTIMONIALS ══ */}
      <section className="py-16 md:py-20 bg-[#faf8f4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#c9a84c] text-xs font-semibold tracking-wider uppercase">Testimonials</span>
            <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-[#0a1628] mt-2 mb-4">
              What Our Clients Say
            </h2>
            <div className="w-12 h-0.5 bg-[#c9a84c] rounded-full mx-auto mt-5"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, i) => (
              <div key={i} className="bg-white rounded-xl p-6 border border-gray-100 hover:shadow-xl transition-all">
                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, idx) => (
                    <span key={idx} className="text-[#c9a84c] text-lg">★</span>
                  ))}
                </div>
                <p className="text-gray-600 text-sm italic mb-4">"{testimonial.text}"</p>
                <div className="border-t border-gray-100 pt-4">
                  <p className="font-semibold text-[#0a1628]">{testimonial.name}</p>
                  <p className="text-gray-400 text-xs">{testimonial.position}</p>
                  <p className="text-[#c9a84c] text-xs mt-1">{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CONTACT FORM SECTION ══ */}
      <section id="contact-form" className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            
            {/* Left Column - Info */}
            <div>
              <span className="text-[#c9a84c] text-xs font-semibold tracking-wider uppercase">Get Started</span>
              <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-[#0a1628] mt-2 mb-4">
                Request <span className="text-[#c9a84c]">Workers</span>
              </h2>
              <div className="w-12 h-0.5 bg-[#c9a84c] rounded-full mb-6"></div>
              
              <p className="text-gray-600 mb-6">
                Fill out the form and our team will contact you within 24 hours to discuss your manpower requirements.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#c9a84c]/10 rounded-full flex items-center justify-center">
                    <span className="text-[#c9a84c]">⏱️</span>
                  </div>
                  <div>
                    <p className="font-semibold text-[#0a1628]">Quick Response</p>
                    <p className="text-gray-500 text-sm">Within 24 hours</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#c9a84c]/10 rounded-full flex items-center justify-center">
                    <span className="text-[#c9a84c]">🤝</span>
                  </div>
                  <div>
                    <p className="font-semibold text-[#0a1628]">Free Consultation</p>
                    <p className="text-gray-500 text-sm">No obligation discussion</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#c9a84c]/10 rounded-full flex items-center justify-center">
                    <span className="text-[#c9a84c]">📋</span>
                  </div>
                  <div>
                    <p className="font-semibold text-[#0a1628]">Customized Solutions</p>
                    <p className="text-gray-500 text-sm">Tailored to your needs</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Form */}
            <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-100">
              {formSubmitted ? (
                <div className="text-center py-8">
                  <span className="text-5 block mb-4">✅</span>
                  <h3 className="text-xl font-semibold text-[#0a1628] mb-2">Request Sent!</h3>
                  <p className="text-gray-500">Our team will contact you within 24 hours.</p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="mt-4 bg-[#c9a84c] text-[#0a1628] px-4 py-2 rounded-lg font-semibold hover:bg-[#e8c96a] transition-all"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="bg-red-100 text-red-600 p-3 rounded-lg text-sm">
                      {error}
                    </div>
                  )}
                  
                  <div>
                    <label className="block text-sm font-medium text-[#0a1628] mb-1">Company Name *</label>
                    <input
                      type="text"
                      name="companyName"
                      required
                      value={formData.companyName}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 transition-all"
                      placeholder="Enter your company name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#0a1628] mb-1">Contact Person *</label>
                    <input
                      type="text"
                      name="contactPerson"
                      required
                      value={formData.contactPerson}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 transition-all"
                      placeholder="Your full name"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#0a1628] mb-1">Email *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 transition-all"
                        placeholder="company@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#0a1628] mb-1">Phone *</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 transition-all"
                        placeholder="+XXX XXX XXX"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#0a1628] mb-1">Country *</label>
                      <select
                        name="country"
                        required
                        value={formData.country}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 transition-all"
                      >
                        <option value="">Select Country</option>
                        <option value="Saudi Arabia">Saudi Arabia</option>
                        <option value="UAE">UAE</option>
                        <option value="Qatar">Qatar</option>
                        <option value="Kuwait">Kuwait</option>
                        <option value="Malaysia">Malaysia</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#0a1628] mb-1">Workers Required *</label>
                      <input
                        type="number"
                        name="workersRequired"
                        required
                        value={formData.workersRequired}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 transition-all"
                        placeholder="Number of workers"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#0a1628] mb-1">Job Titles Required *</label>
                    <input
                      type="text"
                      name="jobTitles"
                      required
                      value={formData.jobTitles}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 transition-all"
                      placeholder="e.g., Drivers, Nurses, Electricians"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#0a1628] mb-1">Additional Requirements</label>
                    <textarea
                      name="message"
                      rows="3"
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 transition-all"
                      placeholder="Any specific requirements or questions..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#c9a84c] text-[#0a1628] py-3 rounded-lg font-semibold hover:bg-[#e8c96a] transition-all hover:-translate-y-0.5 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Submitting...' : 'Submit Request →'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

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
              { q: 'How long does the recruitment process take?', a: 'Typically 4-8 weeks from demand letter to deployment, depending on visa processing.' },
              { q: 'What is the minimum number of workers I can request?', a: 'We accept requests for any number of workers, from single placements to bulk hiring.' },
              { q: 'Do you provide replacement if a worker leaves?', a: 'Yes, we have a replacement policy within the warranty period. Contact us for details.' },
              { q: 'How do you screen candidates?', a: 'We conduct skills assessments, background verification, and interviews before presenting candidates.' },
              { q: 'What documentation do you provide?', a: 'Complete documentation including demand letter, work contracts, visa papers, and insurance.' },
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
            Ready to Hire Pakistani Workers?
          </h2>
          <p className="text-white/50 mb-8">
            Contact us today for a free consultation about your manpower requirements.
          </p>
          <Link to="#contact-form" className="inline-block bg-[#c9a84c] text-[#0a1628] px-8 py-3 rounded-lg font-semibold hover:bg-[#e8c96a] transition-all hover:-translate-y-0.5 shadow-lg">
            Request Workers Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ForEmployeers;