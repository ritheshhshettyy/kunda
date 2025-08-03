import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Clock, IndianRupee, Calendar, CheckCircle } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const SevaList = () => {
  const [sevas, setSevas] = useState([]);
  const [selectedSeva, setSelectedSeva] = useState(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  // Fetch sevas from API
  useEffect(() => {
    const fetchSevas = async () => {
      try {
        const response = await fetch(`${BACKEND_URL}/api/seva`);
        if (response.ok) {
          const data = await response.json();
          setSevas(data);
        } else {
          console.error('Failed to fetch sevas');
        }
      } catch (error) {
        console.error('Error fetching sevas:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSevas();
  }, []);

  const handleSevaBooking = async (seva) => {
    // For now, show a booking modal/form
    // In a real implementation, you'd show a form to collect devotee details
    const devoteeName = prompt("Enter your name:");
    const devoteeEmail = prompt("Enter your email:");
    const devoteePhone = prompt("Enter your phone number:");
    
    if (!devoteeName || !devoteeEmail || !devoteePhone) {
      toast({
        title: "Booking Cancelled",
        description: "All details are required for booking.",
        variant: "destructive",
      });
      return;
    }

    try {
      const bookingData = {
        seva_id: seva._id,
        devotee_name: devoteeName,
        email: devoteeEmail,
        phone: devoteePhone,
        booking_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days from now
      };

      const response = await fetch(`${BACKEND_URL}/api/seva/book`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingData)
      });

      if (response.ok) {
        const result = await response.json();
        toast({
          title: "Seva Booked Successfully! 🙏",
          description: `Your ${seva.name} has been booked. Check your email for confirmation details.`,
          duration: 5000,
        });
        setSelectedSeva(seva);
        setTimeout(() => setSelectedSeva(null), 3000);
      } else {
        const error = await response.json();
        throw new Error(error.detail || 'Booking failed');
      }
    } catch (error) {
      console.error('Booking error:', error);
      toast({
        title: "Booking Failed",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <section id="seva" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xl text-gray-600">Loading seva services...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="seva" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Sacred Seva Services
          </h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Participate in divine rituals and experience the blessings of Lord Kundeshwara
          </p>
        </div>

        {/* Seva Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sevaList.map((seva) => (
            <Card 
              key={seva.id} 
              className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-orange-100 overflow-hidden"
            >
              <CardHeader className="bg-gradient-to-br from-orange-50 to-orange-100 p-6">
                <CardTitle className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-orange-700 transition-colors duration-300">
                  {seva.name}
                </CardTitle>
                <div className="flex items-center gap-2 text-orange-600">
                  <IndianRupee size={20} />
                  <span className="text-2xl font-bold">{seva.price.replace('₹', '')}</span>
                </div>
              </CardHeader>
              
              <CardContent className="p-6">
                <CardDescription className="text-gray-700 mb-4 leading-relaxed">
                  {seva.description}
                </CardDescription>
                
                <div className="flex items-center gap-2 text-gray-600 mb-6">
                  <Clock size={16} />
                  <span className="text-sm">{seva.duration}</span>
                </div>

                <Button 
                  onClick={() => handleSevaBooking(seva)}
                  disabled={selectedSeva?.id === seva.id}
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  {selectedSeva?.id === seva.id ? (
                    <div className="flex items-center gap-2">
                      <CheckCircle size={18} />
                      <span>Booked!</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Calendar size={18} />
                      <span>Book Now</span>
                    </div>
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Special Notice */}
        <div className="mt-16 bg-orange-50 border border-orange-200 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-orange-800 mb-4">Special Instructions</h3>
          <div className="grid md:grid-cols-2 gap-6 text-left text-gray-700 max-w-4xl mx-auto">
            <div>
              <h4 className="font-semibold text-orange-700 mb-2">Advance Booking:</h4>
              <p>Please book seva at least 24 hours in advance for proper arrangements.</p>
            </div>
            <div>
              <h4 className="font-semibold text-orange-700 mb-2">Special Occasions:</h4>
              <p>Festival sevas require advance booking of 7-15 days depending on the occasion.</p>
            </div>
            <div>
              <h4 className="font-semibold text-orange-700 mb-2">Dress Code:</h4>
              <p>Traditional attire is preferred. Devotees should maintain sanctity and reverence.</p>
            </div>
            <div>
              <h4 className="font-semibold text-orange-700 mb-2">Prasadam:</h4>
              <p>Sacred prasadam will be provided after completion of seva rituals.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SevaList;