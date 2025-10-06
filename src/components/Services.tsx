import { Building2, Home, Sparkles, Wrench, CheckCircle, Star } from 'lucide-react';

export default function Services() {
  const mainServices = [
    {
      icon: Building2,
      title: 'Commercial Cleaning',
      description: 'Comprehensive office and commercial space solutions designed for professional environments.',
      features: ['Office Buildings', 'Retail Spaces', 'Medical Facilities', 'Educational Institutions', 'Industrial Facilities'],
      image: 'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=1200'
    },
    {
      icon: Home,
      title: 'Residential Services',
      description: 'Luxury home cleaning with meticulous attention to detail and personalized care.',
      features: ['Regular Home Cleaning', 'Luxury Residences', 'Apartment Complexes', 'Vacation Properties', 'Estate Management'],
      image: 'https://images.pexels.com/photos/4239091/pexels-photo-4239091.jpeg?auto=compress&cs=tinysrgb&w=1200'
    },
    {
      icon: Sparkles,
      title: 'Deep Cleaning',
      description: 'Intensive cleaning and sanitization for thorough restoration and maintenance.',
      features: ['Complete Sanitization', 'Carpet & Upholstery', 'Window Cleaning', 'Floor Care', 'Detailed Surfaces'],
      image: 'https://images.pexels.com/photos/4107120/pexels-photo-4107120.jpeg?auto=compress&cs=tinysrgb&w=1200'
    },
    {
      icon: Wrench,
      title: 'Specialized Services',
      description: 'Expert solutions for unique cleaning challenges and specific requirements.',
      features: ['Post-Construction', 'Move-In/Move-Out', 'Event Cleanup', 'Emergency Services', 'Custom Projects'],
      image: 'https://images.pexels.com/photos/6196960/pexels-photo-6196960.jpeg?auto=compress&cs=tinysrgb&w=1200'
    },
  ];

  const qualityStandards = [
    'Certified Professional Team',
    'Eco-Friendly Products',
    'Advanced Equipment',
    'Quality Assurance Checks',
    'Comprehensive Insurance',
    '100% Satisfaction Guarantee',
  ];

  return (
    <div className="pt-32 pb-20">
      <section className="bg-gradient-to-br from-[#1a365d] to-[#2d3748] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive cleaning solutions delivered with professional excellence and unwavering commitment to quality
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="space-y-24">
          {mainServices.map((service, index) => (
            <div
              key={index}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#1a365d] to-[#2d3748] rounded-xl mb-6">
                  <service.icon className="text-[#d4af37]" size={32} />
                </div>
                <h2 className="font-serif text-4xl font-bold text-[#1a365d] mb-4">
                  {service.title}
                </h2>
                <p className="text-lg text-[#2d3748] mb-6">
                  {service.description}
                </p>
                <div className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <CheckCircle className="text-[#d4af37] flex-shrink-0" size={20} />
                      <span className="text-[#2d3748] font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <img
                  src={service.image}
                  alt={service.title}
                  className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-br from-[#e5e5e5] to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-[#1a365d] mb-4">
              Our Quality Standards
            </h2>
            <p className="text-xl text-[#2d3748] max-w-3xl mx-auto">
              Every service is delivered with the highest professional standards and quality guarantees
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {qualityStandards.map((standard, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#d4af37] rounded-lg flex items-center justify-center">
                    <Star className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-[#1a365d]">{standard}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-br from-[#1a365d] to-[#2d3748] rounded-3xl p-12 text-center text-white shadow-2xl">
          <h2 className="font-serif text-4xl font-bold mb-6">
            Custom Solutions Available
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Don't see exactly what you need? We create tailored cleaning solutions for unique requirements.
          </p>
          <button className="bg-[#d4af37] text-[#1a365d] px-10 py-4 rounded-lg font-semibold text-lg hover:bg-[#c19a2e] transition-all duration-300 shadow-xl hover:shadow-2xl">
            Discuss Your Needs
          </button>
        </div>
      </section>
    </div>
  );
}
