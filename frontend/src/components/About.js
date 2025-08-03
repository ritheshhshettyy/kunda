import React from 'react';
import { templeInfo, templeHistory, heroImages } from '../data/mock';
import { Calendar, Users, Heart, Star } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Calendar,
      title: "Ancient Heritage",
      description: "Centuries-old temple with rich cultural significance"
    },
    {
      icon: Users,
      title: "Community Hub", 
      description: "Center of spiritual and cultural activities"
    },
    {
      icon: Heart,
      title: "Divine Blessings",
      description: "Experience peace and spiritual awakening"
    },
    {
      icon: Star,
      title: "Architectural Marvel",
      description: "Traditional Tuluva and Dravidian architecture"
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-orange-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About Our Sacred Temple
          </h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the divine heritage and spiritual significance of Sri Kundeshwar Temple
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Text Content */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              A Sacred Journey Through Time
            </h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              {templeInfo.description}
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              {templeHistory.content}
            </p>
            
            {/* Key Highlights */}
            <div className="bg-orange-50 p-6 rounded-xl">
              <h4 className="text-xl font-semibold text-orange-800 mb-4">Divine Significance</h4>
              <ul className="space-y-2">
                {templeHistory.significance.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Star size={16} className="text-orange-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src={heroImages[1]}
                alt="Temple Architecture"
                className="w-full h-96 object-cover transform hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border border-orange-100">
              <div className="text-center">
                <p className="text-3xl font-bold text-orange-600">{templeInfo.established}</p>
                <p className="text-gray-600 font-medium">Established</p>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white p-6 rounded-xl shadow-lg border border-orange-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 group-hover:bg-orange-200 transition-colors duration-300">
                <feature.icon size={28} className="text-orange-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h4>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 bg-orange-600 rounded-2xl p-8 text-center text-white">
          <div className="grid md:grid-cols-4 gap-6">
            <div>
              <p className="text-4xl font-bold mb-2">500+</p>
              <p className="text-orange-200">Years of Heritage</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">10,000+</p>
              <p className="text-orange-200">Devotees Monthly</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">50+</p>
              <p className="text-orange-200">Festivals Annually</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">24/7</p>
              <p className="text-orange-200">Divine Presence</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;