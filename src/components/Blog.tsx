import { Calendar, Clock, ArrowRight } from 'lucide-react';

const Blog = () => {
  const posts = [
    {
      title: '10 Social Media Trends Dominating 2024',
      excerpt: 'Discover the latest social media trends that are reshaping digital marketing strategies and how to leverage them for your business.',
      date: 'March 15, 2024',
      readTime: '5 min read',
      category: 'Social Media',
      image: 'https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'The Complete Guide to Google Ads in 2024',
      excerpt: 'Everything you need to know about creating, optimizing, and scaling profitable Google Ads campaigns for maximum ROI.',
      date: 'March 12, 2024',
      readTime: '8 min read',
      category: 'Paid Advertising',
      image: 'https://images.pexels.com/photos/3184321/pexels-photo-3184321.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'SEO Strategies That Actually Work',
      excerpt: 'Proven SEO techniques and best practices that will help your website rank higher and attract more organic traffic.',
      date: 'March 8, 2024',
      readTime: '6 min read',
      category: 'SEO',
      image: 'https://images.pexels.com/photos/3184398/pexels-photo-3184398.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'Email Marketing Automation: Best Practices',
      excerpt: 'Learn how to set up automated email campaigns that nurture leads and drive conversions on autopilot.',
      date: 'March 5, 2024',
      readTime: '7 min read',
      category: 'Email Marketing',
      image: 'https://images.pexels.com/photos/3184431/pexels-photo-3184431.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'Content Marketing: Creating Engaging Stories',
      excerpt: 'Master the art of storytelling in content marketing and learn how to create content that resonates with your audience.',
      date: 'March 1, 2024',
      readTime: '6 min read',
      category: 'Content Marketing',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'Analytics & Data-Driven Decision Making',
      excerpt: 'Understand how to leverage data analytics to make informed marketing decisions and optimize your campaigns.',
      date: 'February 28, 2024',
      readTime: '5 min read',
      category: 'Analytics',
      image: 'https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  return (
    <section id="blog" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A2540] mb-4">
            Latest Insights
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay updated with the latest trends, tips, and strategies in digital marketing
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <article
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-[#007BFF] text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {post.category}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    {post.readTime}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-[#0A2540] mb-3 line-clamp-2">
                  {post.title}
                </h3>

                <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>

                <button className="text-[#007BFF] hover:text-[#FF6600] font-semibold flex items-center gap-2 transition-colors">
                  Read More <ArrowRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="bg-[#0A2540] hover:bg-[#007BFF] text-white px-8 py-4 rounded-full font-semibold transition-all duration-300">
            View All Articles
          </button>
        </div>

        <div className="mt-16 bg-gradient-to-r from-[#007BFF] to-[#0A2540] rounded-2xl p-8 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h3>
          <p className="text-gray-200 mb-6 max-w-2xl mx-auto">
            Get the latest digital marketing insights, tips, and exclusive content delivered straight to your inbox
          </p>
          <div className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#FF6600]"
            />
            <button className="bg-[#FF6600] hover:bg-[#e55a00] px-8 py-3 rounded-full font-semibold transition-all duration-300">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;
