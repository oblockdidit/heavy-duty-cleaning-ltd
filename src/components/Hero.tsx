import { ArrowRight, Shield, Clock, Award, Sparkles } from 'lucide-react';

interface HeroProps {
  onNavigate: (page: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const features = [
    { icon: Shield, title: '100% Satisfaction', subtitle: 'Guaranteed Quality' },
    { icon: Clock, title: '24/7 Available', subtitle: 'Always Ready' },
    { icon: Award, title: 'Certified Experts', subtitle: 'Professional Team' },
  ];

  const services = [
    {
      title: 'Commercial Cleaning',
      description: 'Premium office and commercial space solutions',
      image: 'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'Residential Services',
      description: 'Luxury home cleaning with meticulous attention',
      image: 'https://images.pexels.com/photos/4239091/pexels-photo-4239091.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'Deep Cleaning',
      description: 'Comprehensive sanitization and restoration',
      image: 'https://images.pexels.com/photos/4107120/pexels-photo-4107120.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'Specialized Services',
      description: 'Post-construction, move-in/out, and more',
      image: 'https://images.pexels.com/photos/6196960/pexels-photo-6196960.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
  ];

  return (
    <div className="pt-32">
      <section className="relative bg-gradient-to-br from-[#1a365d] via-[#2d3748] to-[#1a365d] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#d4af37] rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#d4af37] rounded-full filter blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-[#d4af37]/30 rounded-full px-4 py-2 mb-6">
                <Sparkles className="text-[#d4af37]" size={18} />
                <span className="text-sm font-medium">Premium Cleaning Solutions</span>
              </div>

              <h1 className="font-serif text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Excellence in
                <span className="block text-[#d4af37]">Every Detail</span>
              </h1>

              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Professional cleaning services that transform spaces with meticulous care,
                advanced techniques, and unwavering commitment to perfection.
              </p>

              <div className="flex flex-wrap gap-4 mb-12">
                <button
                  onClick={() => onNavigate('contact')}
                  className="bg-[#d4af37] text-[#1a365d] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#c19a2e] transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center gap-2"
                >
                  Schedule Consultation
                  <ArrowRight size={20} />
                </button>
                <button
                  onClick={() => onNavigate('services')}
                  className="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/20 transition-all duration-300"
                >
                  Explore Services
                </button>
              </div>

              <div className="grid grid-cols-3 gap-6">
                {features.map((feature, index) => (
                  <div key={index} className="text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-[#d4af37]/20 rounded-lg mb-3">
                      <feature.icon className="text-[#d4af37]" size={24} />
                    </div>
                    <div className="font-semibold text-sm">{feature.title}</div>
                    <div className="text-xs text-gray-400">{feature.subtitle}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="absolute inset-0 bg-[#d4af37]/20 rounded-3xl blur-3xl"></div>
              <img
                src="https://images.pexels.com/photos/4239039/pexels-photo-4239039.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Professional Cleaning Service"
                className="relative rounded-2xl shadow-2xl w-full h-[500px] object-cover border-4 border-white/10"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-[#1a365d] mb-4">
              Comprehensive Cleaning Solutions
            </h2>
            <p className="text-xl text-[#2d3748] max-w-3xl mx-auto">
              From commercial spaces to luxury residences, we deliver excellence across all service categories
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a365d]/80 to-transparent"></div>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-bold text-[#1a365d] mb-2">
                    {service.title}
                  </h3>
                  <p className="text-[#2d3748] mb-4">
                    {service.description}
                  </p>
                  <button
                    onClick={() => onNavigate('services')}
                    className="text-[#d4af37] font-semibold hover:text-[#c19a2e] transition-colors flex items-center gap-1"
                  >
                    Learn More
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-[#e5e5e5] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-4xl font-bold text-[#1a365d] mb-6">
                Why Choose Heavy Duty Cleaning?
              </h2>
              <div className="space-y-6">
                {[
                  {
                    title: 'Professional Excellence',
                    description: 'Our certified team brings years of expertise and dedication to every project, ensuring flawless results.'
                  },
                  {
                    title: 'Premium Quality Standards',
                    description: 'We use cutting-edge equipment and eco-friendly products to deliver superior cleaning outcomes.'
                  },
                  {
                    title: 'Comprehensive Solutions',
                    description: 'From routine maintenance to specialized deep cleaning, we handle all your needs with precision.'
                  },
                  {
                    title: '24/7 Availability',
                    description: 'Our team is always ready to serve you, with flexible scheduling to fit your convenience.'
                  },
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-[#d4af37] rounded-lg flex items-center justify-center text-white font-bold text-xl">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-[#1a365d] mb-2">{item.title}</h3>
                      <p className="text-[#2d3748]">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/4239148/pexels-photo-4239148.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Professional Team"
                className="rounded-2xl shadow-2xl w-full h-[600px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#1a365d] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl font-bold mb-6">
            Ready to Experience Excellence?
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Join hundreds of satisfied clients who trust Heavy Duty Cleaning for their most important spaces.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="bg-[#d4af37] text-[#1a365d] px-10 py-4 rounded-lg font-semibold text-lg hover:bg-[#c19a2e] transition-all duration-300 shadow-xl hover:shadow-2xl inline-flex items-center gap-2"
          >
            Request Service Quote
            <ArrowRight size={20} />
          </button>
        </div>
      </section>
    </div>
  );
}
