import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Clock, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { heroImages, templeInfo, darshanTimings } from '../data/mock';

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? heroImages.length - 1 : prevIndex - 1
    );
  };

  const scrollToSection = (sectionId) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-screen overflow-hidden">
      {/* Image Carousel */}
      <div className="absolute inset-0">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentImageIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={image}
              alt={`Temple view ${index + 1}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40"></div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevImage}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-2 rounded-full transition-all duration-200 z-10"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextImage}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-2 rounded-full transition-all duration-200 z-10"
      >
        <ChevronRight size={24} />
      </button>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            {templeInfo.name}
          </h1>
          <p className="text-xl md:text-2xl mb-4 text-orange-200">
            {templeInfo.deity}
          </p>
          <div className="flex items-center justify-center gap-2 mb-8 text-lg">
            <MapPin size={20} />
            <span>{templeInfo.location}</span>
          </div>
          <p className="text-lg mb-12 max-w-3xl mx-auto leading-relaxed text-gray-200">
            {templeInfo.description}
          </p>
          
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={() => scrollToSection('#seva')}
              size="lg"
              className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-200 shadow-xl hover:shadow-2xl transform hover:scale-105"
            >
              Book Seva Online
            </Button>
            <Button 
              onClick={() => scrollToSection('#about')}
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-orange-800 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-200 backdrop-blur-sm"
            >
              Learn More
            </Button>
          </div>

          {/* Darshan Timings */}
          <div className="mt-16 bg-white/10 backdrop-blur-sm rounded-2xl p-6 max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Clock size={24} className="text-orange-200" />
              <h3 className="text-xl font-semibold text-orange-200">Darshan Timings</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-4 text-center">
              <div>
                <p className="text-orange-200 text-sm uppercase tracking-wide">Morning</p>
                <p className="text-white font-semibold text-lg">{darshanTimings.morning}</p>
              </div>
              <div>
                <p className="text-orange-200 text-sm uppercase tracking-wide">Evening</p>
                <p className="text-white font-semibold text-lg">{darshanTimings.evening}</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm mt-4 italic">{darshanTimings.specialDays}</p>
          </div>
        </div>
      </div>

      {/* Image Indicators */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`w-3 h-3 rounded-full transition-all duration-200 ${
              index === currentImageIndex 
                ? 'bg-orange-500 scale-125' 
                : 'bg-white/50 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;