import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      details: ['123 Professional Plaza', 'Suite 100', 'Your City, ST 12345'],
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: ['+1 (555) 123-4567', '+1 (555) 987-6543', '24/7 Emergency Line'],
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: ['info@heavydutycleaning.com', 'quotes@heavydutycleaning.com', 'support@heavydutycleaning.com'],
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: ['Monday - Friday: 24/7', 'Saturday: 24/7', 'Sunday: 24/7'],
    },
  ];

  return (
    <div className="pt-32 pb-20">
      <section className="bg-gradient-to-br from-[#1a365d] to-[#2d3748] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ready to experience professional excellence? Reach out for a consultation or service quote
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="font-serif text-4xl font-bold text-[#1a365d] mb-6">
              Get in Touch
            </h2>
            <p className="text-lg text-[#2d3748] mb-8">
              Fill out the form below and our team will respond within 24 hours to discuss your cleaning needs.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-[#1a365d] mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#d4af37] focus:outline-none transition-colors"
                  placeholder="John Smith"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-[#1a365d] mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#d4af37] focus:outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-[#1a365d] mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#d4af37] focus:outline-none transition-colors"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-semibold text-[#1a365d] mb-2">
                  Service Type
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#d4af37] focus:outline-none transition-colors"
                >
                  <option value="">Select a service</option>
                  <option value="commercial">Commercial Cleaning</option>
                  <option value="residential">Residential Services</option>
                  <option value="deep">Deep Cleaning</option>
                  <option value="specialized">Specialized Services</option>
                  <option value="other">Other / Consultation</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-[#1a365d] mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-[#d4af37] focus:outline-none transition-colors resize-none"
                  placeholder="Tell us about your cleaning needs..."
                />
              </div>

              <button
                type="submit"
                disabled={submitted}
                className="w-full bg-[#d4af37] text-[#1a365d] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#c19a2e] transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {submitted ? (
                  <>
                    <CheckCircle size={20} />
                    Message Sent Successfully!
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>

          <div>
            <div className="bg-gradient-to-br from-[#1a365d] to-[#2d3748] rounded-2xl p-8 text-white mb-8">
              <h3 className="font-serif text-3xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-8">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-[#d4af37] rounded-lg flex items-center justify-center">
                      <info.icon size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-2">{info.title}</h4>
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-gray-300">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#e5e5e5] to-white rounded-2xl p-8 border-2 border-gray-200">
              <h3 className="font-serif text-2xl font-bold text-[#1a365d] mb-4">
                Request an Estimate
              </h3>
              <p className="text-[#2d3748] mb-6">
                Get a detailed quote for your specific needs. Our team will assess your requirements
                and provide a comprehensive proposal within 24 hours.
              </p>
              <ul className="space-y-3">
                {['Free Consultation', 'Detailed Assessment', 'Customized Solutions', 'Transparent Pricing'].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="text-[#d4af37] flex-shrink-0" size={20} />
                    <span className="text-[#2d3748] font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-[#e5e5e5] to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="h-96">
              <img
                src="https://images.pexels.com/photos/684385/pexels-photo-684385.jpeg?auto=compress&cs=tinysrgb&w=1920"
                alt="Location Map"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
