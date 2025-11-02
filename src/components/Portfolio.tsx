import { TrendingUp, Users, DollarSign, Eye } from 'lucide-react';

const Portfolio = () => {
  const caseStudies = [
    {
      client: 'TechStart Inc.',
      title: 'B2B Lead Generation Campaign',
      description: 'Comprehensive digital strategy that transformed their online presence and lead pipeline',
      metrics: [
        { icon: TrendingUp, label: 'Lead Growth', value: '340%' },
        { icon: DollarSign, label: 'Revenue Increase', value: '$2.5M' },
        { icon: Users, label: 'New Clients', value: '180+' }
      ],
      image: 'https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'B2B Marketing'
    },
    {
      client: 'FashionHub',
      title: 'Social Media Transformation',
      description: 'Multi-platform social strategy that built a thriving community and drove e-commerce sales',
      metrics: [
        { icon: Users, label: 'Follower Growth', value: '500K+' },
        { icon: Eye, label: 'Monthly Reach', value: '5M' },
        { icon: DollarSign, label: 'Sales Boost', value: '280%' }
      ],
      image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Social Media'
    },
    {
      client: 'HealthPlus Clinics',
      title: 'Local SEO & Reputation Management',
      description: 'Strategic SEO campaign that dominated local search results and increased patient bookings',
      metrics: [
        { icon: TrendingUp, label: 'Search Ranking', value: '#1' },
        { icon: Users, label: 'New Patients', value: '450+' },
        { icon: Eye, label: 'Website Traffic', value: '380%' }
      ],
      image: 'https://images.pexels.com/photos/3184393/pexels-photo-3184393.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'SEO'
    },
    {
      client: 'EduLearn Platform',
      title: 'Google Ads Performance Campaign',
      description: 'Data-driven advertising strategy that maximized ROI and student enrollments',
      metrics: [
        { icon: DollarSign, label: 'ROI', value: '650%' },
        { icon: Users, label: 'Enrollments', value: '2,400' },
        { icon: TrendingUp, label: 'Cost Per Lead', value: '-45%' }
      ],
      image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Paid Ads'
    }
  ];

  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A2540] mb-4">
            Success Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real results for real businesses. See how we've helped our clients achieve their goals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {caseStudies.map((study, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={study.image}
                  alt={study.client}
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-[#FF6600] text-white px-4 py-2 rounded-full text-sm font-semibold">
                  {study.category}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#0A2540] mb-2">{study.client}</h3>
                <h4 className="text-lg font-semibold text-[#007BFF] mb-3">{study.title}</h4>
                <p className="text-gray-600 mb-6">{study.description}</p>

                <div className="grid grid-cols-3 gap-4 mb-6">
                  {study.metrics.map((metric, idx) => (
                    <div key={idx} className="text-center">
                      <metric.icon size={24} className="mx-auto mb-2 text-[#007BFF]" />
                      <div className="text-2xl font-bold text-[#FF6600]">{metric.value}</div>
                      <div className="text-xs text-gray-600">{metric.label}</div>
                    </div>
                  ))}
                </div>

                <button className="w-full bg-[#0A2540] hover:bg-[#007BFF] text-white py-3 rounded-lg font-semibold transition-all duration-300">
                  View Case Study
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-6">Want to see similar results for your business?</p>
          <a
            href="#contact"
            className="inline-block bg-[#FF6600] hover:bg-[#e55a00] text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
          >
            Start Your Success Story
          </a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
