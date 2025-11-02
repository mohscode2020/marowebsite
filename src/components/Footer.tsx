import { Facebook, Instagram, Linkedin, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0A2540] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <img src="/logo_maro.jpg" alt="Maro Digital" className="h-12 mb-4 rounded-lg" />
            <p className="text-gray-400 mb-4">
              Leading digital marketing agency delivering exceptional results through innovation and expertise.
            </p>
            <div className="flex gap-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="bg-white/10 hover:bg-[#1877F2] p-2 rounded-full transition-all duration-300">
                <Facebook size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="bg-white/10 hover:bg-[#E4405F] p-2 rounded-full transition-all duration-300">
                <Instagram size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="bg-white/10 hover:bg-[#0A66C2] p-2 rounded-full transition-all duration-300">
                <Linkedin size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="bg-white/10 hover:bg-[#1DA1F2] p-2 rounded-full transition-all duration-300">
                <Twitter size={20} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="bg-white/10 hover:bg-[#FF0000] p-2 rounded-full transition-all duration-300">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Services</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#services" className="hover:text-[#FF6600] transition-colors">Digital Marketing Strategy</a></li>
              <li><a href="#services" className="hover:text-[#FF6600] transition-colors">SEO & SEM</a></li>
              <li><a href="#services" className="hover:text-[#FF6600] transition-colors">Social Media Management</a></li>
              <li><a href="#services" className="hover:text-[#FF6600] transition-colors">Google & Meta Ads</a></li>
              <li><a href="#services" className="hover:text-[#FF6600] transition-colors">Content Creation</a></li>
              <li><a href="#services" className="hover:text-[#FF6600] transition-colors">Website Design</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#about" className="hover:text-[#FF6600] transition-colors">About Us</a></li>
              <li><a href="#training" className="hover:text-[#FF6600] transition-colors">Training Programs</a></li>
              <li><a href="#portfolio" className="hover:text-[#FF6600] transition-colors">Portfolio</a></li>
              <li><a href="#blog" className="hover:text-[#FF6600] transition-colors">Blog</a></li>
              <li><a href="#contact" className="hover:text-[#FF6600] transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-[#FF6600] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#FF6600] transition-colors">Terms & Conditions</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Contact Info</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-[#FF6600] flex-shrink-0 mt-1" />
                <span>123 Digital Avenue, Suite 500<br />New York, NY 10001, USA</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-[#FF6600] flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-[#FF6600] flex-shrink-0" />
                <span>info@marodigital.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 Maro Digital Marketing. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-[#FF6600] transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-[#FF6600] transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-[#FF6600] transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
