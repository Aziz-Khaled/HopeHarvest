import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import logo from 'figma:asset/c2f96e19d98a9eddcede2bde3f1c08c79fb03258.png';

export function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* About Column */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img src={logo} alt="HopeHarvest Logo" className="h-16 w-auto brightness-0 invert" />
            </div>
            <p className="text-gray-400 leading-relaxed">
              Fighting hunger and empowering communities across Tunisia through sustainable initiatives and compassionate action.
            </p>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-white mb-6">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="text-green-400 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="text-gray-400">info@hopeharvest.tn</p>
                  <p className="text-gray-400">contact@hopeharvest.tn</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="text-green-400 flex-shrink-0 mt-1" size={20} />
                <p className="text-gray-400">+216 71 123 456</p>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="text-green-400 flex-shrink-0 mt-1" size={20} />
                <p className="text-gray-400">
                  Avenue Habib Bourguiba<br />
                  Tunis, Tunisia
                </p>
              </div>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-white mb-6">Quick Links</h4>
            <div className="space-y-3">
              <a href="#home" className="block text-gray-400 hover:text-green-400 transition-colors">
                Home
              </a>
              <a href="#about-us" className="block text-gray-400 hover:text-green-400 transition-colors">
                About Us
              </a>
              <a href="#our-work" className="block text-gray-400 hover:text-green-400 transition-colors">
                Our Work
              </a>
              <a href="#events" className="block text-gray-400 hover:text-green-400 transition-colors">
                Events
              </a>
              <a href="#get-involved" className="block text-gray-400 hover:text-green-400 transition-colors">
                Get Involved
              </a>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="border-t border-gray-800 pt-8 pb-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-400">
              © 2025 HopeHarvest. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-green-400 transition-colors"
              >
                <Facebook size={24} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-green-400 transition-colors"
              >
                <Twitter size={24} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-green-400 transition-colors"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-green-400 transition-colors"
              >
                <Linkedin size={24} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
