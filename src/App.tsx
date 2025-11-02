import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Training from './components/Training';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SocialWidget from './components/SocialWidget';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Training />
      <Portfolio />
      <Testimonials />
      <Blog />
      <Contact />
      <Footer />
      <SocialWidget />
      <WhatsAppButton />
    </div>
  );
}

export default App;
