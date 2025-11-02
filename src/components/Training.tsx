import { Clock, Monitor, Award, BookOpen } from 'lucide-react';

const Training = () => {
  const courses = [
    {
      name: 'Social Media Marketing',
      duration: '4 Weeks',
      mode: 'Online/Onsite',
      description: 'Master Facebook, Instagram, LinkedIn, and Twitter strategies for business growth',
      topics: ['Platform Strategies', 'Content Planning', 'Analytics', 'Paid Advertising'],
      image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      name: 'SEO Masterclass',
      duration: '6 Weeks',
      mode: 'Online',
      description: 'Complete SEO training from keyword research to advanced link building techniques',
      topics: ['Keyword Research', 'On-Page SEO', 'Link Building', 'Technical SEO'],
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      name: 'Google Ads & Analytics',
      duration: '4 Weeks',
      mode: 'Online',
      description: 'Learn to create, optimize, and scale profitable Google advertising campaigns',
      topics: ['Campaign Setup', 'Budget Management', 'Conversion Tracking', 'Analytics'],
      image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      name: 'Digital Strategy Bootcamp',
      duration: '8 Weeks',
      mode: 'Hybrid',
      description: 'Comprehensive digital marketing strategy and planning for business success',
      topics: ['Strategy Planning', 'Multi-Channel Marketing', 'ROI Optimization', 'Case Studies'],
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  return (
    <section id="training" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A2540] mb-4">
            Training Programs
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Industry-leading courses to advance your digital marketing career
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {courses.map((course, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.name}
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-[#FF6600] text-white px-4 py-2 rounded-full font-semibold">
                  {course.duration}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#0A2540] mb-2">{course.name}</h3>

                <div className="flex gap-4 mb-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Clock size={16} className="text-[#007BFF]" />
                    {course.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Monitor size={16} className="text-[#007BFF]" />
                    {course.mode}
                  </div>
                </div>

                <p className="text-gray-600 mb-4">{course.description}</p>

                <div className="mb-4">
                  <h4 className="font-semibold text-[#0A2540] mb-2 flex items-center gap-2">
                    <BookOpen size={18} className="text-[#FF6600]" />
                    What You'll Learn:
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {course.topics.map((topic, idx) => (
                      <div key={idx} className="text-sm text-gray-600 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-[#007BFF] rounded-full"></span>
                        {topic}
                      </div>
                    ))}
                  </div>
                </div>

                <button className="w-full bg-[#007BFF] hover:bg-[#0056b3] text-white py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105">
                  Enroll Now
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-[#0A2540] to-[#007BFF] rounded-2xl p-8 text-white">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <Award size={40} className="mx-auto mb-4 text-[#FF6600]" />
              <h3 className="text-2xl font-bold mb-2">Certified Training</h3>
              <p className="text-gray-300">Industry-recognized certificates upon completion</p>
            </div>
            <div>
              <Monitor size={40} className="mx-auto mb-4 text-[#FF6600]" />
              <h3 className="text-2xl font-bold mb-2">Flexible Learning</h3>
              <p className="text-gray-300">Online, onsite, and hybrid options available</p>
            </div>
            <div>
              <BookOpen size={40} className="mx-auto mb-4 text-[#FF6600]" />
              <h3 className="text-2xl font-bold mb-2">Real-World Projects</h3>
              <p className="text-gray-300">Hands-on experience with actual campaigns</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Training;
