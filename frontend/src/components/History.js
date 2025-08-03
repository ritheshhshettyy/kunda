import React from 'react';
import { templeHistory, festivals } from '../data/mock';
import { Scroll, Calendar, Star, Crown } from 'lucide-react';

const History = () => {
  return (
    <section id="history" className="py-20 bg-gradient-to-b from-orange-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Divine History
          </h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore the ancient heritage and sacred traditions of Sri Kundeshwar Temple
          </p>
        </div>

        {/* Main History Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          {/* History Text */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-orange-100 p-3 rounded-full flex-shrink-0">
                <Scroll size={24} className="text-orange-600" />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  {templeHistory.title}
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  {templeHistory.content}
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div className="bg-white p-6 rounded-xl shadow-lg border border-orange-100">
              <h4 className="text-xl font-semibold text-orange-800 mb-4 flex items-center gap-2">
                <Crown size={20} />
                Historical Timeline
              </h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-3 h-3 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <p className="font-semibold text-gray-900">Ancient Period</p>
                    <p className="text-gray-600">Temple establishment by ancient sages and devotees</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-3 h-3 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <p className="font-semibold text-gray-900">Medieval Era</p>
                    <p className="text-gray-600">Patronage by coastal rulers and architectural enhancements</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-3 h-3 bg-orange-300 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <p className="font-semibold text-gray-900">Modern Times</p>
                    <p className="text-gray-600">Restoration and preservation of cultural heritage</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Significance Points */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-orange-600 to-orange-700 text-white p-8 rounded-2xl">
              <h4 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Star size={24} />
                Temple Significance
              </h4>
              <div className="space-y-4">
                {templeHistory.significance.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Star size={16} className="text-orange-200 mt-1 flex-shrink-0" />
                    <p className="text-orange-50">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Sacred Traditions */}
            <div className="bg-white p-6 rounded-xl shadow-lg border border-orange-100">
              <h4 className="text-xl font-semibold text-orange-800 mb-4">Sacred Traditions</h4>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Daily abhisheka rituals at dawn and dusk</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Annual Shivaratri celebrations with night-long prayers</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Traditional Tuluva cultural programs</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span>Community service and charitable activities</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Festivals Section */}
        <div>
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-10">
            Annual Festivals
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {festivals.map((festival, index) => (
              <div 
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg border border-orange-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
              >
                <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mb-4 group-hover:bg-orange-200 transition-colors duration-300">
                  <Calendar size={24} className="text-orange-600" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">{festival.name}</h4>
                <p className="text-orange-600 font-medium mb-3">{festival.date}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{festival.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default History;