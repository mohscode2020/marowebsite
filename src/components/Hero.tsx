import { ArrowRight, TrendingUp, Users, Award } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="pt-20 bg-gradient-to-br from-[#0A2540] via-[#0d3a5c] to-[#007BFF] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Transform Your Business with <span className="text-[#FF6600]">Digital Excellence</span>
            </h1>
            <p className="text-xl text-gray-300">
              Leading Digital Marketing Agency specializing in social media growth, strategic campaigns, and professional training programs.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="bg-[#FF6600] hover:bg-[#e55a00] px-8 py-4 rounded-full font-semibold flex items-center gap-2 transition-all duration-300 transform hover:scale-105"
              >
                Get Started <ArrowRight size={20} />
              </a>
              <a
                href="#training"
                className="border-2 border-white hover:bg-white hover:text-[#0A2540] px-8 py-4 rounded-full font-semibold transition-all duration-300"
              >
                Enroll Now
              </a>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Digital Marketing Team"
              className="rounded-2xl shadow-2xl"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-center">
            <TrendingUp size={40} className="mx-auto mb-4 text-[#FF6600]" />
            <h3 className="text-3xl font-bold">500+</h3>
            <p className="text-gray-300">Successful Campaigns</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-center">
            <Users size={40} className="mx-auto mb-4 text-[#FF6600]" />
            <h3 className="text-3xl font-bold">1000+</h3>
            <p className="text-gray-300">Students Trained</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-center">
            <Award size={40} className="mx-auto mb-4 text-[#FF6600]" />
            <h3 className="text-3xl font-bold">98%</h3>
            <p className="text-gray-300">Client Satisfaction</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
