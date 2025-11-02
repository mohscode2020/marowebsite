import { Target, Search, Share2, BarChart3, Palette, Globe, Mail, TrendingUp } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Target,
      title: 'Digital Marketing Strategy',
      description: 'Comprehensive digital strategies tailored to your business goals and target audience.',
      benefits: ['Market Analysis', 'Goal Setting', 'ROI Optimization']
    },
    {
      icon: Search,
      title: 'SEO & SEM',
      description: 'Boost your visibility with expert search engine optimization and marketing strategies.',
      benefits: ['Keyword Research', 'On-Page SEO', 'Link Building']
    },
    {
      icon: Share2,
      title: 'Social Media Management',
      description: 'Grow your brand across all major social platforms with engaging content and strategy.',
      benefits: ['Content Creation', 'Community Management', 'Growth Strategies']
    },
    {
      icon: BarChart3,
      title: 'Google & Meta Ads',
      description: 'Drive targeted traffic and conversions with optimized advertising campaigns.',
      benefits: ['Campaign Setup', 'Budget Optimization', 'Performance Tracking']
    },
    {
      icon: Palette,
      title: 'Content Creation & Branding',
      description: 'Build a strong brand identity with compelling content and visual design.',
      benefits: ['Brand Identity', 'Graphic Design', 'Video Production']
    },
    {
      icon: Globe,
      title: 'Website Design & Maintenance',
      description: 'Professional, responsive websites that convert visitors into customers.',
      benefits: ['Custom Design', 'Mobile Responsive', 'Ongoing Support']
    },
    {
      icon: Mail,
      title: 'Email Marketing Automation',
      description: 'Nurture leads and retain customers with automated email campaigns.',
      benefits: ['Campaign Design', 'Automation Setup', 'A/B Testing']
    },
    {
      icon: TrendingUp,
      title: 'Data Analytics & Reporting',
      description: 'Make informed decisions with comprehensive analytics and performance insights.',
      benefits: ['Dashboard Setup', 'Custom Reports', 'Actionable Insights']
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A2540] mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive digital solutions to help your business thrive in the modern marketplace
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="bg-gradient-to-br from-[#007BFF] to-[#0A2540] w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <service.icon size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#0A2540] mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <ul className="space-y-2">
                {service.benefits.map((benefit, idx) => (
                  <li key={idx} className="text-sm text-gray-500 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#FF6600] rounded-full"></span>
                    {benefit}
                  </li>
                ))}
              </ul>
              <button className="mt-6 text-[#007BFF] font-semibold hover:text-[#FF6600] transition-colors">
                Learn More →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
