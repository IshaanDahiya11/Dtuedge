import { Mail, Phone, MapPin, Send, Clock } from 'lucide-react';
import { useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock form submission
    alert('Thank you for reaching out! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="flex-1">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#fafaf9] via-white to-[#f8f6f3] border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20">
          <p className="micro-label text-[#800000] mb-4">CONTACT US</p>
          <h1 className="text-5xl md:text-6xl text-gray-900 mb-6">Get in Touch</h1>
          <p className="text-xl text-gray-600 max-w-3xl leading-relaxed">
            Have questions about our programs? Want to learn more about DTU EDGE? We're
            here to help.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Info - Takes 2 columns */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <p className="micro-label text-[#800000] mb-6">REACH OUT</p>
              <h2 className="text-3xl text-gray-900 mb-8">Contact Information</h2>
            </div>

            <div className="space-y-6">
              {/* Address */}
              <div className="card-primary rounded-xl p-6 card-hover">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#800000]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-[#800000]" />
                  </div>
                  <div>
                    <h3 className="text-lg text-gray-900 mb-2">Address</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Delhi Technological University
                      <br />
                      Shahbad Daulatpur, Main Bawana Road
                      <br />
                      Delhi - 110042, India
                    </p>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="card-primary rounded-xl p-6 card-hover">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#800000]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-[#800000]" />
                  </div>
                  <div>
                    <h3 className="text-lg text-gray-900 mb-2">Email</h3>
                    <p className="text-gray-600 leading-relaxed">
                      <a href="mailto:edge@dtu.ac.in" className="hover:text-[#800000] transition-colors">
                        edge@dtu.ac.in
                      </a>
                      <br />
                      <a href="mailto:support@dtuedge.in" className="hover:text-[#800000] transition-colors">
                        support@dtuedge.in
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="card-primary rounded-xl p-6 card-hover">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#800000]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-[#800000]" />
                  </div>
                  <div>
                    <h3 className="text-lg text-gray-900 mb-2">Phone</h3>
                    <p className="text-gray-600 leading-relaxed">
                      +91-8882465181
                    </p>
                  </div>
                </div>
              </div>

              {/* Office Hours */}
              <div className="card-secondary rounded-xl p-6 bg-[#f8f6f3]">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#800000]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="h-6 w-6 text-[#800000]" />
                  </div>
                  <div>
                    <h3 className="text-lg text-gray-900 mb-3">Office Hours</h3>
                    <div className="space-y-2 text-gray-600">
                      <p className="flex justify-between gap-8">
                        <span>Monday - Friday</span>
                        <span className="text-gray-900">9:00 AM - 6:00 PM</span>
                      </p>
                      <p className="flex justify-between gap-8">
                        <span>Saturday</span>
                        <span className="text-gray-900">10:00 AM - 2:00 PM</span>
                      </p>
                      <p className="flex justify-between gap-8">
                        <span>Sunday</span>
                        <span className="text-gray-900">Closed</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form - Takes 3 columns */}
          <div className="lg:col-span-3">
            <div className="card-primary rounded-2xl p-10">
              <p className="micro-label text-[#800000] mb-3">SEND A MESSAGE</p>
              <h2 className="text-3xl text-gray-900 mb-8">We'd Love to Hear From You</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm text-gray-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#800000] focus:border-transparent bg-white transition-all"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm text-gray-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#800000] focus:border-transparent bg-white transition-all"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm text-gray-700 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#800000] focus:border-transparent bg-white transition-all"
                    placeholder="What is this regarding?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#800000] focus:border-transparent bg-white transition-all resize-none"
                    placeholder="Tell us more..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-[#800000] text-white rounded-lg hover:bg-[#a52a2a] transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                >
                  <Send className="h-5 w-5" />
                  <span>Send Message</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Additional CTA */}
      <div className="bg-gradient-to-br from-[#fafaf9] to-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
          <div className="card-primary rounded-2xl p-12 text-center">
            <h3 className="text-2xl text-gray-900 mb-4">
              Looking for Admissions Information?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Visit our Programs page to explore all available courses and enrollment details
            </p>
            <a
              href="/programs"
              className="inline-flex items-center gap-2 px-8 py-3 bg-[#800000] text-white rounded-lg hover:bg-[#a52a2a] transition-all duration-300 hover:shadow-lg"
            >
              Explore Programs
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}