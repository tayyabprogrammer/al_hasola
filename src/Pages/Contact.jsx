import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { addContactMessage } from '../firebase/services';

const Contact = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    // Submit to Firebase
    const result = await addContactMessage(formData);
    
    if (result.success) {
      setFormSubmitted(true);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setTimeout(() => setFormSubmitted(false), 5000);
    } else {
      setError('Failed to send message. Please try again.');
      console.error('Error:', result.error);
    }
    setLoading(false);
  };

  return (
    <div className="font-['DM_Sans'] text-[#0a1628] overflow-x-hidden">
      
      {/* ══ HERO SECTION ══ */}
      <section className="relative min-h-[40vh] bg-[#0a1628] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#c9a84c]/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#c9a84c]/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-[#c9a84c]/10 border border-[#c9a84c]/30 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-[#c9a84c] rounded-full animate-pulse"></span>
              <span className="text-[#e8c96a] text-xs font-semibold tracking-wider uppercase">Get in Touch</span>
            </div>
            
            <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl lg:text-6xl text-white mb-6">
              Contact <span className="text-[#c9a84c]">Us</span>
            </h1>
            
            <p className="text-white/60 text-base md:text-lg leading-relaxed">
              Have questions? We're here to help. Reach out to us anytime.
            </p>
          </div>
        </div>
      </section>

      {/* ══ CONTACT INFO CARDS ══ */}
      <section className="py-12 -mt-8 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { icon: '📍', title: 'Visit Us', info: 'Office no.9,Rose Arcade Plaza, Rehmanabad, Rawalpindi, Pakistan', link: null },
              { icon: '📞', title: 'Call Us', info: '+92 331 9866709', link: 'tel:+923319866709' },
              { icon: '💬', title: 'WhatsApp', info: '+92 331 9866709', link: 'https://wa.me/923319866709' },
              { icon: '✉️', title: 'Email Us', info: 'info@alhaosla.com', link: 'mailto:info@alhaosla.com' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-xl p-5 text-center shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 group">
                <div className="w-14 h-14 bg-[#c9a84c]/10 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                  <span className="text-2xl">{item.icon}</span>
                </div>
                <h3 className="font-semibold text-[#0a1628] mb-1">{item.title}</h3>
                {item.link ? (
                  <a href={item.link} className="text-gray-500 text-sm hover:text-[#c9a84c] transition-colors">
                    {item.info}
                  </a>
                ) : (
                  <p className="text-gray-500 text-sm">{item.info}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CONTACT FORM & MAP SECTION ══ */}
      <section className="py-16 md:py-20 bg-[#faf8f4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            
            {/* Left Column - Contact Form */}
            <div>
              <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
                <div className="mb-6">
                  <span className="text-[#c9a84c] text-xs font-semibold tracking-wider uppercase">Send Message</span>
                  <h2 className="font-['Playfair_Display'] text-2xl md:text-3xl text-[#0a1628] mt-2">
                    Get In Touch
                  </h2>
                  <div className="w-12 h-0.5 bg-[#c9a84c] rounded-full mt-3"></div>
                </div>

                {formSubmitted ? (
                  <div className="text-center py-12">
                    <span className="text-6 block mb-4">✅</span>
                    <h3 className="text-xl font-semibold text-[#0a1628] mb-2">Message Sent!</h3>
                    <p className="text-gray-500">Thank you for contacting us. We'll get back to you within 24 hours.</p>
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
                        <label className="block text-sm font-medium text-[#0a1628] mb-1">Your Name *</label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 transition-all"
                          placeholder="Enter your name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#0a1628] mb-1">Email Address *</label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 transition-all"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-[#0a1628] mb-1">Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 transition-all"
                          placeholder="+92 XXX XXXXXXX"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#0a1628] mb-1">Subject *</label>
                        <select
                          name="subject"
                          required
                          value={formData.subject}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 transition-all"
                        >
                          <option value="">Select Subject</option>
                          <option value="Job Inquiry">Job Inquiry</option>
                          <option value="Worker Registration">Worker Registration</option>
                          <option value="Employer Hiring">Employer Hiring</option>
                          <option value="General Question">General Question</option>
                          <option value="Complaint">Complaint</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#0a1628] mb-1">Message *</label>
                      <textarea
                        name="message"
                        rows="5"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 transition-all"
                        placeholder="Tell us how we can help you..."
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-[#c9a84c] text-[#0a1628] py-3 rounded-lg font-semibold hover:bg-[#e8c96a] transition-all hover:-translate-y-0.5 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? 'Sending...' : 'Send Message →'}
                    </button>

                    <p className="text-center text-gray-400 text-xs">
                      We'll get back to you within 24 hours. Your information is secure with us.
                    </p>
                  </form>
                )}
              </div>
            </div>

            {/* Right Column - Map & Office Info */}
            <div className="space-y-6">
              {/* Google Map */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="p-4 border-b border-gray-100">
                  <h3 className="font-semibold text-[#0a1628]">📍 Our Location</h3>
                </div>
                <div className="h-64 w-full">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3321.806988792278!2d73.07513229999999!3d33.636246199999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df9562ea197653%3A0x710fdcef15a1335b!2sRose%20Arcade!5e0!3m2!1sen!2s!4v1776935938817!5m2!1sen!2s"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Office Location"
                  ></iframe>
                </div>
              </div>

              {/* Office Hours */}
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">🕐</span>
                  <h3 className="font-semibold text-[#0a1628]">Office Hours</h3>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Monday - Friday</span>
                    <span className="text-[#0a1628] font-medium">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Saturday</span>
                    <span className="text-[#0a1628] font-medium">10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Sunday</span>
                    <span className="text-[#0a1628] font-medium">Closed</span>
                  </div>
                </div>
              </div>

              {/* Social Media Links */}
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">📱</span>
                  <h3 className="font-semibold text-[#0a1628]">Follow Us</h3>
                </div>
                <div className="flex gap-4">
                  <a href="#" className="w-12 h-12 bg-[#faf8f4] rounded-full flex items-center justify-center hover:bg-[#c9a84c] hover:text-white transition-all group">
                    <span className="text-xl group-hover:text-white">📘</span>
                  </a>
                  <a href="#" className="w-12 h-12 bg-[#faf8f4] rounded-full flex items-center justify-center hover:bg-[#c9a84c] hover:text-white transition-all group">
                    <span className="text-xl group-hover:text-white">📸</span>
                  </a>
                  <a href="#" className="w-12 h-12 bg-[#faf8f4] rounded-full flex items-center justify-center hover:bg-[#c9a84c] hover:text-white transition-all group">
                    <span className="text-xl group-hover:text-white">💼</span>
                  </a>
                  <a href="#" className="w-12 h-12 bg-[#faf8f4] rounded-full flex items-center justify-center hover:bg-[#c9a84c] hover:text-white transition-all group">
                    <span className="text-xl group-hover:text-white">🐦</span>
                  </a>
                </div>
              </div>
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
              { q: 'How can I register as a worker?', a: 'You can register by filling out the registration form on our For Workers page or visiting our office.' },
              { q: 'How long does it take to get a job?', a: 'The process typically takes 4-8 weeks from registration to deployment, depending on employer requirements.' },
              { q: 'Is there any registration fee?', a: 'No, registration with AL-Haosla is completely free.' },
              { q: 'How can employers hire workers?', a: 'Employers can submit a demand letter through our For Employers page or contact us directly.' },
              { q: 'What documents do I need?', a: 'CNIC, Passport, Educational certificates, Experience letters, and recent photographs.' },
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
            Whether you're looking for a job or need to hire workers, we're here to help.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/workers" className="bg-[#c9a84c] text-[#0a1628] px-8 py-3 rounded-lg font-semibold hover:bg-[#e8c96a] transition-all hover:-translate-y-0.5 shadow-lg">
              Register as Worker
            </Link>
            <Link to="/employers" className="border border-white/30 text-white px-8 py-3 rounded-lg font-medium hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all">
              Hire Workers
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;