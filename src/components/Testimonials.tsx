import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Jennifer Martinez',
      company: 'TechVision Inc.',
      role: 'CEO',
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400',
      text: 'Maro Digital transformed our online presence completely. Their strategic approach to social media and SEO increased our leads by 340% in just 6 months. Highly recommended!',
      rating: 5
    },
    {
      name: 'Robert Chen',
      company: 'EduLearn Platform',
      role: 'Marketing Director',
      image: 'https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=400',
      text: 'The training program was exceptional. Our team gained practical skills that we immediately applied to our campaigns. The ROI on our Google Ads improved by 650%.',
      rating: 5
    },
    {
      name: 'Amanda Brooks',
      company: 'FashionHub',
      role: 'Founder',
      image: 'https://images.pexels.com/photos/3756681/pexels-photo-3756681.jpeg?auto=compress&cs=tinysrgb&w=400',
      text: 'Working with Maro Digital was a game-changer for our e-commerce business. They helped us build a community of 500K+ engaged followers and tripled our online sales.',
      rating: 5
    },
    {
      name: 'Michael Thompson',
      company: 'HealthPlus Clinics',
      role: 'Operations Manager',
      image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=400',
      text: 'Their local SEO expertise helped us dominate search results in our area. We now rank #1 for all our target keywords and have seen a 380% increase in patient bookings.',
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-[#0A2540] to-[#007BFF] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our clients have to say about working with us.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-lg rounded-xl p-8 hover:bg-white/15 transition-all duration-300"
            >
              <Quote size={40} className="text-[#FF6600] mb-4" />

              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={20} className="text-[#FF6600] fill-current" />
                ))}
              </div>

              <p className="text-gray-200 text-lg mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-[#FF6600]"
                />
                <div>
                  <h4 className="font-bold text-white">{testimonial.name}</h4>
                  <p className="text-gray-300 text-sm">{testimonial.role}</p>
                  <p className="text-[#FF6600] text-sm">{testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
