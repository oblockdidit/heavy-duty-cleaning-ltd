import { Award, Users, Target, TrendingUp, Shield, Heart } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Shield,
      title: 'Excellence',
      description: 'We pursue perfection in every detail, ensuring exceptional results that exceed expectations.'
    },
    {
      icon: Heart,
      title: 'Integrity',
      description: 'Our commitment to honesty and transparency builds lasting trust with every client.'
    },
    {
      icon: Users,
      title: 'Dedication',
      description: 'Our team is devoted to delivering superior service with professionalism and care.'
    },
    {
      icon: Target,
      title: 'Innovation',
      description: 'We continuously adopt advanced techniques and eco-friendly solutions for better results.'
    },
  ];

  const stats = [
    { number: '15+', label: 'Years Experience' },
    { number: '5000+', label: 'Satisfied Clients' },
    { number: '50+', label: 'Professional Team' },
    { number: '100%', label: 'Satisfaction Rate' },
  ];

  const certifications = [
    'Licensed & Insured',
    'OSHA Certified',
    'Green Cleaning Certified',
    'BBB Accredited',
    'Industry Safety Standards',
    'Professional Training Programs',
  ];

  return (
    <div className="pt-32 pb-20">
      <section className="bg-gradient-to-br from-[#1a365d] to-[#2d3748] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-5xl font-bold mb-6">About Heavy Duty Cleaning LTD</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A legacy of excellence in professional cleaning services, built on trust, quality, and unwavering commitment
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-serif text-4xl font-bold text-[#1a365d] mb-6">
              Our Story
            </h2>
            <div className="space-y-4 text-lg text-[#2d3748] leading-relaxed">
              <p>
                Founded with a vision to transform the cleaning industry, Heavy Duty Cleaning LTD has grown
                from a small local operation to a trusted name in professional cleaning services across the region.
              </p>
              <p>
                Our journey began with a simple philosophy: deliver excellence in every detail. This commitment
                has guided us through years of growth, innovation, and the development of a team that shares
                our passion for perfection.
              </p>
              <p>
                Today, we serve a diverse range of clients from luxury residences to corporate facilities,
                always maintaining the same standards of quality and professionalism that built our reputation.
              </p>
              <p>
                We invest continuously in our team's training, the latest equipment, and eco-friendly solutions
                to ensure we remain at the forefront of the industry.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/4239146/pexels-photo-4239146.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Our Team"
              className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
            />
            <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-xl shadow-xl">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-[#d4af37] rounded-full flex items-center justify-center">
                  <Award className="text-white" size={32} />
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#1a365d]">15+</div>
                  <div className="text-sm text-[#2d3748]">Years of Excellence</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-[#e5e5e5] to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-[#1a365d] mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-[#2d3748] max-w-3xl mx-auto">
              The principles that guide every decision we make and every service we deliver
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#1a365d] to-[#2d3748] rounded-xl mb-6">
                  <value.icon className="text-[#d4af37]" size={28} />
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#1a365d] mb-3">
                  {value.title}
                </h3>
                <p className="text-[#2d3748]">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-br from-[#1a365d] to-[#2d3748] rounded-3xl p-12 text-white">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-5xl font-bold text-[#d4af37] mb-2">{stat.number}</div>
                <div className="text-lg text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl font-bold text-[#1a365d] mb-4">
            Professional Credentials
          </h2>
          <p className="text-xl text-[#2d3748] max-w-3xl mx-auto">
            Certified, insured, and committed to the highest industry standards
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 flex items-center gap-4"
            >
              <div className="flex-shrink-0 w-12 h-12 bg-[#d4af37] rounded-lg flex items-center justify-center">
                <Award className="text-white" size={24} />
              </div>
              <div className="font-semibold text-lg text-[#1a365d]">{cert}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-br from-[#1a365d] to-[#2d3748] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-4xl font-bold mb-6">
                Join Our Team
              </h2>
              <p className="text-xl text-gray-300 mb-6">
                We're always looking for dedicated professionals who share our commitment to excellence.
                Be part of a team that values quality, integrity, and continuous growth.
              </p>
              <ul className="space-y-3 mb-8">
                {['Competitive Compensation', 'Professional Development', 'Supportive Environment', 'Career Growth'].map((benefit, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <TrendingUp className="text-[#d4af37] flex-shrink-0" size={20} />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <button className="bg-[#d4af37] text-[#1a365d] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#c19a2e] transition-all duration-300 shadow-xl">
                View Career Opportunities
              </button>
            </div>
            <div>
              <img
                src="https://images.pexels.com/photos/4239145/pexels-photo-4239145.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Join Our Team"
                className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
