import { Target, Eye, Award, Users } from 'lucide-react';

const About = () => {
  const team = [
    {
      name: 'Sarah Johnson',
      title: 'CEO & Founder',
      image: 'https://images.pexels.com/photos/3184299/pexels-photo-3184299.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Michael Chen',
      title: 'Head of Strategy',
      image: 'https://images.pexels.com/photos/3184611/pexels-photo-3184611.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Emily Rodriguez',
      title: 'Social Media Director',
      image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'David Thompson',
      title: 'SEO Specialist',
      image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const achievements = [
    'Google Partner Certified',
    'Meta Business Partner',
    'HubSpot Gold Partner',
    'Forbes Top 50 Marketing Agencies 2024'
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A2540] mb-4">
            About Maro Digital
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Empowering businesses through innovative digital marketing solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div>
            <img
              src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Our Team"
              className="rounded-2xl shadow-xl"
            />
          </div>
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-[#0A2540]">Who We Are</h3>
            <p className="text-gray-600 leading-relaxed">
              Maro Digital is a premier digital marketing agency based in the USA, dedicated to transforming businesses through innovative digital solutions. Since our founding, we've helped hundreds of companies achieve remarkable growth through strategic marketing campaigns and cutting-edge digital strategies.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our expertise spans across all major digital channels, from social media management and SEO to comprehensive training programs that empower the next generation of digital marketers. We combine data-driven insights with creative excellence to deliver measurable results for our clients.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <div className="text-center p-8 bg-white rounded-xl shadow-lg">
            <Target size={48} className="mx-auto mb-4 text-[#007BFF]" />
            <h3 className="text-2xl font-bold text-[#0A2540] mb-3">Our Mission</h3>
            <p className="text-gray-600">
              To deliver exceptional digital marketing solutions that drive real business growth and empower professionals with cutting-edge skills.
            </p>
          </div>
          <div className="text-center p-8 bg-white rounded-xl shadow-lg">
            <Eye size={48} className="mx-auto mb-4 text-[#007BFF]" />
            <h3 className="text-2xl font-bold text-[#0A2540] mb-3">Our Vision</h3>
            <p className="text-gray-600">
              To be the most trusted digital marketing partner, recognized for innovation, results, and excellence in training.
            </p>
          </div>
          <div className="text-center p-8 bg-white rounded-xl shadow-lg">
            <Award size={48} className="mx-auto mb-4 text-[#007BFF]" />
            <h3 className="text-2xl font-bold text-[#0A2540] mb-3">Our Values</h3>
            <p className="text-gray-600">
              Innovation, integrity, client success, continuous learning, and measurable results drive everything we do.
            </p>
          </div>
        </div>

        <div className="mb-20">
          <h3 className="text-3xl font-bold text-[#0A2540] text-center mb-12">Meet Our Team</h3>
          <div className="grid md:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center group">
                <div className="relative overflow-hidden rounded-xl mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540] to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-300"></div>
                </div>
                <h4 className="text-xl font-bold text-[#0A2540]">{member.name}</h4>
                <p className="text-gray-600">{member.title}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-[#007BFF] to-[#0A2540] rounded-2xl p-8 text-white">
          <h3 className="text-3xl font-bold text-center mb-8">Achievements & Certifications</h3>
          <div className="grid md:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="flex items-center gap-3 bg-white/10 backdrop-blur-lg rounded-lg p-4">
                <Award size={24} className="text-[#FF6600] flex-shrink-0" />
                <span className="font-medium">{achievement}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
