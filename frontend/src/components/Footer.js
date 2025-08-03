import React from 'react';
import { templeInfo, contactInfo } from '../data/mock';
import { MapPin, Phone, Mail, Clock, Heart } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Temple Information */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="text-2xl font-bold text-orange-400 mb-4">
              {templeInfo.name}
            </h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Experience divine blessings and spiritual peace at the ancient Kundeshwar Temple, a sacred abode of Lord Shiva in the heart of coastal Karnataka.
            </p>
            <div className="text-orange-200">
              <p className="font-semibold">Deity: {templeInfo.deity}</p>
              <p>Established: {templeInfo.established}</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-semibold text-orange-400 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { name: 'Home', href: '#home' },
                { name: 'About Temple', href: '#about' },
                { name: 'Seva Booking', href: '#seva' },
                { name: 'History', href: '#history' },
                { name: 'Photo Gallery', href: '#gallery' },
                { name: 'Contact Us', href: '#contact' }
              ].map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-300 hover:text-orange-400 transition-colors duration-200"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-xl font-semibold text-orange-400 mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin size={16} className="text-orange-400 mt-1 flex-shrink-0" />
                <p className="text-gray-300 text-sm">
                  Kundeshwar Temple<br />
                  Kundapur, Karnataka 576201
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} className="text-orange-400" />
                <p className="text-gray-300 text-sm">{contactInfo.phone}</p>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-orange-400" />
                <p className="text-gray-300 text-sm">{contactInfo.email}</p>
              </div>
            </div>
          </div>

          {/* Darshan Timings */}
          <div>
            <h4 className="text-xl font-semibold text-orange-400 mb-4">
              <Clock size={20} className="inline mr-2" />
              Darshan Timings
            </h4>
            <div className="space-y-2 text-gray-300">
              <div>
                <p className="font-semibold text-orange-200">Morning</p>
                <p className="text-sm">5:00 AM - 12:00 PM</p>
              </div>
              <div>
                <p className="font-semibold text-orange-200">Evening</p>
                <p className="text-sm">4:00 PM - 8:00 PM</p>
              </div>
              <p className="text-xs text-gray-400 mt-3">
                Extended timings on festivals and special occasions
              </p>
            </div>
          </div>
        </div>

        {/* Important Notice */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="bg-orange-900/20 border border-orange-700 rounded-lg p-4">
            <h5 className="text-orange-400 font-semibold mb-2">Temple Guidelines</h5>
            <ul className="text-gray-300 text-sm space-y-1">
              <li>• Maintain silence and sanctity within temple premises</li>
              <li>• Traditional attire is recommended for darshan</li>
              <li>• Mobile phones should be kept on silent mode</li>
              <li>• Photography restrictions apply in certain areas</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              <p>© 2024 Sri Kundeshwar Temple. All rights reserved.</p>
            </div>
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <span>Made with</span>
              <Heart size={16} className="text-red-500 fill-red-500" />
              <span>for divine service</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;