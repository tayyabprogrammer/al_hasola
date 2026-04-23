import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { addWorkerRegistration } from '../firebase/services';  // ✅ Firebase import
import JobCategoriesSection from '../Components/Sections/JobCategoriesSection';

/* ─── Job Categories ─── */
const jobCategories = [
  { icon: '🚗', name: 'Driving', jobs: '200+', demand: 'High' },
  { icon: '🔧', name: 'Construction', jobs: '500+', demand: 'Very High' },
  { icon: '🏥', name: 'Healthcare', jobs: '150+', demand: 'High' },
  { icon: '⚡', name: 'Electrical', jobs: '180+', demand: 'High' },
  { icon: '🏨', name: 'Hospitality', jobs: '120+', demand: 'Medium' },
  { icon: '🍳', name: 'Catering', jobs: '100+', demand: 'Medium' },
  { icon: '🔩', name: 'Mechanical', jobs: '160+', demand: 'High' },
  { icon: '💼', name: 'Office Staff', jobs: '80+', demand: 'Medium' },
];

/* ─── Required Documents ─── */
const requiredDocs = [
  { icon: '🪪', name: 'CNIC', desc: 'Computerized National Identity Card (Copy)' },
  { icon: '📘', name: 'Passport', desc: 'Valid passport with minimum 2 years validity' },
  { icon: '🎓', name: 'Educational Certificates', desc: 'Matric, Intermediate, Bachelor (Attested)' },
  { icon: '📋', name: 'Experience Letters', desc: 'Previous employment proof (if any)' },
  { icon: '📸', name: 'Photographs', desc: '4-6 recent passport size photos (white background)' },
  { icon: '🩺', name: 'Medical Certificate', desc: 'From registered medical center' },
];

/* ─── Process Steps ─── */
const processSteps = [
  { step: '01', icon: '📝', title: 'Register Online', desc: 'Fill out the registration form' },
  { step: '02', icon: '📄', title: 'Submit Documents', desc: 'Provide required documents' },
  { step: '03', icon: '🎯', title: 'Skill Assessment', desc: 'Evaluation of your skills' },
  { step: '04', icon: '🎤', title: 'Interview', desc: 'Employer interview' },
  { step: '05', icon: '✅', title: 'Selection', desc: 'Job offer received' },
  { step: '06', icon: '✈️', title: 'Visa & Travel', desc: 'Visa processing & departure' },
];

/* ─── Benefits ─── */
const benefits = [
  { icon: '💰', title: 'Competitive Salary', desc: 'Market competitive packages' },
  { icon: '🏠', title: 'Free Accommodation', desc: 'Company provided housing' },
  { icon: '🩺', title: 'Medical Insurance', desc: 'Health coverage included' },
  { icon: '✈️', title: 'Annual Leave', desc: 'Paid vacation & ticket' },
  { icon: '📈', title: 'Career Growth', desc: 'Promotion opportunities' },
  { icon: '🤝', title: 'Legal Protection', desc: 'Proper work contracts' },
];

const ForWorkers = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    fatherName: '',
    cnic: '',
    dateOfBirth: '',
    passportNumber: '',
    passportExpiry: '',
    education: '',
    experience: '',
    skills: '',
    preferredCountry: '',
    phone: '',
    email: '',
    address: '',
    jobCategory: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    // ✅ Submit to Firebase
    const result = await addWorkerRegistration(formData);
    
    if (result.success) {
      setFormSubmitted(true);
      // Reset form
      setFormData({
        fullName: '', fatherName: '', cnic: '', dateOfBirth: '', passportNumber: '',
        passportExpiry: '', education: '', experience: '', skills: '', preferredCountry: '',
        phone: '', email: '', address: '', jobCategory: '', message: '',
      });
      setTimeout(() => setFormSubmitted(false), 5000);
    } else {
      setError('Registration failed. Please try again.');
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
                <span className="text-[#e8c96a] text-xs font-semibold tracking-wider uppercase">Start Your Journey</span>
              </div>
              
              <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl lg:text-6xl text-white mb-6">
                Find Your Dream <br />
                <span className="text-[#c9a84c]">Job Abroad</span>
              </h1>
              
              <p className="text-white/60 text-base md:text-lg leading-relaxed mb-8">
                Register with AL-Haosla and get access to thousands of job opportunities 
                in Gulf countries. Free counseling, visa assistance, and complete support.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link to="#register-form" className="bg-[#c9a84c] text-[#0a1628] px-6 md:px-8 py-3 rounded-lg font-semibold hover:bg-[#e8c96a] transition-all hover:-translate-y-0.5 shadow-lg">
                  Register Now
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
                  <div className="text-3xl md:text-4xl font-bold text-[#c9a84c]">3+</div>
                  <div className="text-white/60 text-xs mt-1">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-[#c9a84c]">20+</div>
                  <div className="text-white/60 text-xs mt-1">Countries</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-[#c9a84c]">98%</div>
                  <div className="text-white/60 text-xs mt-1">Success Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-[#c9a84c]">24/7</div>
                  <div className="text-white/60 text-xs mt-1">Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ JOB CATEGORIES SECTION ══ */}
      <JobCategoriesSection/>

      {/* ══ WHY WORK ABROAD SECTION ══ */}
      <section className="py-16 md:py-20 bg-[#faf8f4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#c9a84c] text-xs font-semibold tracking-wider uppercase">Benefits</span>
            <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-[#0a1628] mt-2 mb-4">
              Why Work Abroad With Us?
            </h2>
            <div className="w-12 h-0.5 bg-[#c9a84c] rounded-full mx-auto mt-5"></div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, i) => (
              <div key={i} className="bg-white rounded-xl p-6 border border-gray-100 hover:shadow-xl transition-all hover:-translate-y-1 group">
                <div className="w-14 h-14 bg-[#c9a84c]/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <span className="text-3xl">{benefit.icon}</span>
                </div>
                <h3 className="font-['Playfair_Display'] text-lg text-[#0a1628] mb-2">{benefit.title}</h3>
                <p className="text-gray-500 text-sm">{benefit.desc}</p>
              </div>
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
              Simple, transparent, and efficient process from registration to deployment.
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

      {/* ══ REQUIRED DOCUMENTS SECTION ══ */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            
            {/* Left Column */}
            <div>
              <span className="text-[#c9a84c] text-xs font-semibold tracking-wider uppercase">Documents</span>
              <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-[#0a1628] mt-2 mb-4">
                Required <span className="text-[#c9a84c]">Documents</span>
              </h2>
              <div className="w-12 h-0.5 bg-[#c9a84c] rounded-full mb-6"></div>
              <p className="text-gray-600 mb-6">
                Prepare these documents before registration to speed up your application process.
              </p>
              
              <div className="space-y-3">
                {requiredDocs.map((doc, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-100 hover:shadow-md transition-all">
                    <span className="text-2xl">{doc.icon}</span>
                    <div>
                      <p className="font-semibold text-[#0a1628] text-sm">{doc.name}</p>
                      <p className="text-gray-500 text-xs">{doc.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column - Tips */}
            <div className="bg-gradient-to-br from-[#0a1628] to-[#162240] rounded-2xl p-8 text-white">
              <span className="text-4 block mb-4">💡</span>
              <h3 className="font-['Playfair_Display'] text-xl mb-3">Pro Tips</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-sm">
                  <span className="text-[#c9a84c]">•</span> Ensure all documents are clear and readable
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <span className="text-[#c9a84c]">•</span> Keep scanned copies ready (JPEG/PDF)
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <span className="text-[#c9a84c]">•</span> Passport should have minimum 2 years validity
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <span className="text-[#c9a84c]">•</span> Get educational certificates attested
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <span className="text-[#c9a84c]">•</span> Update your CV with latest experience
                </li>
              </ul>
              <div className="border-t border-white/10 mt-6 pt-6">
                <p className="text-white/60 text-xs">Need help with documents? Contact our support team.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ REGISTRATION FORM SECTION ══ */}
      <section id="register-form" className="py-16 md:py-20 bg-[#faf8f4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-[#c9a84c] text-xs font-semibold tracking-wider uppercase">Register Now</span>
            <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-[#0a1628] mt-2 mb-4">
              Worker Registration Form
            </h2>
            <p className="text-gray-500">
              Fill out the form below to register with AL-Haosla. Our team will contact you within 24 hours.
            </p>
            <div className="w-12 h-0.5 bg-[#c9a84c] rounded-full mx-auto mt-5"></div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
            {formSubmitted ? (
              <div className="text-center py-12">
                <span className="text-6 block mb-4">✅</span>
                <h3 className="text-2xl font-semibold text-[#0a1628] mb-2">Registration Successful!</h3>
                <p className="text-gray-500 mb-4">Thank you for registering with AL-Haosla.</p>
                <p className="text-gray-500">Our team will contact you within 24 hours.</p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="mt-6 bg-[#c9a84c] text-[#0a1628] px-6 py-2 rounded-lg font-semibold hover:bg-[#e8c96a] transition-all"
                >
                  Register Another Person
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <div className="bg-red-100 text-red-600 p-3 rounded-lg text-sm">
                    {error}
                  </div>
                )}
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#0a1628] mb-1">Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 transition-all"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0a1628] mb-1">Father's Name *</label>
                    <input
                      type="text"
                      name="fatherName"
                      required
                      value={formData.fatherName}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 transition-all"
                      placeholder="Enter father's name"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#0a1628] mb-1">CNIC Number *</label>
                    <input
                      type="text"
                      name="cnic"
                      required
                      value={formData.cnic}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 transition-all"
                      placeholder="12345-6789012-3"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0a1628] mb-1">Date of Birth *</label>
                    <input
                      type="date"
                      name="dateOfBirth"
                      required
                      value={formData.dateOfBirth}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 transition-all"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#0a1628] mb-1">Passport Number *</label>
                    <input
                      type="text"
                      name="passportNumber"
                      required
                      value={formData.passportNumber}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 transition-all"
                      placeholder="Enter passport number"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0a1628] mb-1">Passport Expiry Date *</label>
                    <input
                      type="date"
                      name="passportExpiry"
                      required
                      value={formData.passportExpiry}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 transition-all"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#0a1628] mb-1">Education *</label>
                    <select
                      name="education"
                      required
                      value={formData.education}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 transition-all"
                    >
                      <option value="">Select Education</option>
                      <option value="Matric">Matric</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Bachelor">Bachelor</option>
                      <option value="Master">Master</option>
                      <option value="Diploma">Diploma</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0a1628] mb-1">Experience (Years) *</label>
                    <select
                      name="experience"
                      required
                      value={formData.experience}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 transition-all"
                    >
                      <option value="">Select Experience</option>
                      <option value="Fresher">Fresher</option>
                      <option value="1-2">1-2 Years</option>
                      <option value="3-5">3-5 Years</option>
                      <option value="5-10">5-10 Years</option>
                      <option value="10+">10+ Years</option>
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#0a1628] mb-1">Skills *</label>
                    <input
                      type="text"
                      name="skills"
                      required
                      value={formData.skills}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 transition-all"
                      placeholder="e.g., Driving, Electrician, Nursing"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0a1628] mb-1">Preferred Country *</label>
                    <select
                      name="preferredCountry"
                      required
                      value={formData.preferredCountry}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 transition-all"
                    >
                      <option value="">Select Country</option>
                      <option value="Saudi Arabia">Saudi Arabia</option>
                      <option value="UAE">UAE</option>
                      <option value="Qatar">Qatar</option>
                      <option value="Kuwait">Kuwait</option>
                      <option value="Malaysia">Malaysia</option>
                      <option value="Any">Any Country</option>
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#0a1628] mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 transition-all"
                      placeholder="+92 XXX XXXXXXX"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0a1628] mb-1">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#0a1628] mb-1">Current Address *</label>
                  <input
                    type="text"
                    name="address"
                    required
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 transition-all"
                    placeholder="City, District, Province"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#0a1628] mb-1">Job Category *</label>
                  <select
                    name="jobCategory"
                    required
                    value={formData.jobCategory}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 transition-all"
                  >
                    <option value="">Select Job Category</option>
                    <option value="Driver">Driver</option>
                    <option value="Electrician">Electrician</option>
                    <option value="Nurse">Nurse</option>
                    <option value="Labor">Labor</option>
                    <option value="Technician">Technician</option>
                    <option value="Chef">Chef</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#0a1628] mb-1">Additional Message</label>
                  <textarea
                    name="message"
                    rows="3"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 transition-all"
                    placeholder="Any additional information or questions..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#c9a84c] text-[#0a1628] py-3 rounded-lg font-semibold hover:bg-[#e8c96a] transition-all hover:-translate-y-0.5 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Submitting...' : 'Submit Registration →'}
                </button>

                <p className="text-center text-gray-400 text-xs">
                  By submitting this form, you agree to our terms and conditions. 
                  Your information is secure with us.
                </p>
              </form>
            )}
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
              { q: 'Is there any registration fee?', a: 'No, registration with AL-Haosla is completely free.' },
              { q: 'How long does the recruitment process take?', a: 'Typically 4-8 weeks depending on visa processing and employer requirements.' },
              { q: 'Do you guarantee job placement?', a: 'We work hard to match you with suitable jobs, but placement depends on employer selection.' },
              { q: 'What documents do I need to register?', a: 'CNIC, Passport, Educational certificates, Experience letters, and photographs.' },
              { q: 'Which countries have the most job openings?', a: 'Currently Saudi Arabia, UAE, and Qatar have the highest demand.' },
              { q: 'Do you provide any training?', a: 'Yes, we provide pre-departure training and orientation before deployment.' },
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
            Ready to Start Your Journey?
          </h2>
          <p className="text-white/50 mb-8">
            Register today and take the first step towards your international career.
          </p>
          <Link to="#register-form" className="inline-block bg-[#c9a84c] text-[#0a1628] px-8 py-3 rounded-lg font-semibold hover:bg-[#e8c96a] transition-all hover:-translate-y-0.5 shadow-lg">
            Register Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ForWorkers;