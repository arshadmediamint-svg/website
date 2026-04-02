import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';

export default function Contact() {
  const contactMethods = [
    {
      icon: Phone,
      title: 'Call Us',
      primary: '+91 98765 43210',
      secondary: '+91 98765 43211',
      action: () => window.location.href = 'tel:+919876543210',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      primary: '+91 98765 43210',
      secondary: 'Quick Response Guaranteed',
      action: () => window.open('https://wa.me/919876543210?text=Hi, I want to know more about Madhu Cloud Academy', '_blank'),
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Mail,
      title: 'Email Us',
      primary: 'info@madhucloudacademy.com',
      secondary: 'admissions@madhucloudacademy.com',
      action: () => window.location.href = 'mailto:info@madhucloudacademy.com',
      color: 'from-purple-500 to-purple-600'
    }
  ];

  const locations = [
    {
      city: 'Hyderabad',
      address: 'HITEC City, Madhapur',
      details: 'Tech Hub Location',
      landmark: 'Near Cyber Towers'
    },
    {
      city: 'Bangalore',
      address: 'Koramangala',
      details: 'IT Corridor',
      landmark: 'Near Sony World Signal'
    },
    {
      city: 'Nellore',
      address: 'Central Business District',
      details: 'Main Branch',
      landmark: 'Near Bus Stand'
    }
  ];

  const timings = [
    { day: 'Monday - Friday', time: '9:00 AM - 8:00 PM' },
    { day: 'Saturday - Sunday', time: '9:00 AM - 6:00 PM' }
  ];

  const handleWhatsApp = () => {
    window.open('https://wa.me/919876543210?text=Hi, I want to schedule a free counseling session', '_blank');
  };

  const handleCall = () => {
    window.location.href = 'tel:+919876543210';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Get In Touch
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Have questions? We're here to help you start your cloud and data engineering journey
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {contactMethods.map((method, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow">
                <div className={`bg-gradient-to-br ${method.color} p-6 text-white`}>
                  <method.icon size={40} className="mb-3" />
                  <h3 className="text-2xl font-bold">{method.title}</h3>
                </div>
                <div className="p-6">
                  <p className="text-lg font-semibold text-gray-900 mb-2">{method.primary}</p>
                  <p className="text-gray-600 mb-6">{method.secondary}</p>
                  <button
                    onClick={method.action}
                    className={`w-full px-6 py-3 bg-gradient-to-br ${method.color} text-white rounded-lg font-semibold hover:opacity-90 transition-opacity`}
                  >
                    Contact Now
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 md:p-12 text-white text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Free Career Counseling
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Not sure which course is right for you? Schedule a free consultation with our expert trainer
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleWhatsApp}
                className="px-10 py-4 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold text-lg transition-all transform hover:scale-105 shadow-lg"
              >
                Book via WhatsApp
              </button>
              <button
                onClick={handleCall}
                className="px-10 py-4 bg-white text-blue-600 hover:bg-blue-50 rounded-lg font-semibold text-lg transition-all transform hover:scale-105 shadow-lg"
              >
                Call to Book
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Locations
            </h2>
            <p className="text-lg text-gray-600">
              Choose the center most convenient for you
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {locations.map((location, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <MapPin size={32} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 text-center mb-4">{location.city}</h3>
                <div className="space-y-2 text-center">
                  <p className="text-gray-700 font-medium">{location.address}</p>
                  <p className="text-gray-600">{location.details}</p>
                  <p className="text-sm text-blue-600">{location.landmark}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                Office Hours
              </h2>
              <div className="space-y-6">
                {timings.map((timing, index) => (
                  <div key={index} className="flex items-start space-x-4 bg-white rounded-xl p-6 shadow-md">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock size={24} className="text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-lg mb-1">{timing.day}</h3>
                      <p className="text-gray-600">{timing.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 bg-blue-50 border-l-4 border-blue-600 rounded-lg p-6">
                <p className="text-gray-700">
                  <span className="font-semibold">Note:</span> We're available for calls and WhatsApp consultations even outside office hours. Don't hesitate to reach out!
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                Quick Contact Form
              </h2>
              <div className="bg-white rounded-xl shadow-lg p-8">
                <p className="text-gray-600 mb-6">
                  For the fastest response, we recommend contacting us directly via WhatsApp or phone. Our team typically responds within minutes!
                </p>
                <div className="space-y-4">
                  <button
                    onClick={handleWhatsApp}
                    className="w-full px-6 py-4 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold text-lg transition-colors flex items-center justify-center space-x-3"
                  >
                    <MessageCircle size={24} />
                    <span>Message on WhatsApp</span>
                  </button>
                  <button
                    onClick={handleCall}
                    className="w-full px-6 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-lg transition-colors flex items-center justify-center space-x-3"
                  >
                    <Phone size={24} />
                    <span>Call Now</span>
                  </button>
                  <a
                    href="mailto:info@madhucloudacademy.com"
                    className="w-full px-6 py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold text-lg transition-colors flex items-center justify-center space-x-3"
                  >
                    <Mail size={24} />
                    <span>Send Email</span>
                  </a>
                </div>

                <div className="mt-8 pt-8 border-t">
                  <h3 className="font-semibold text-gray-900 mb-4">What to Expect:</h3>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      <span>Immediate response during business hours</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      <span>Detailed course information and curriculum</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      <span>Personalized career guidance</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      <span>Batch schedules and enrollment details</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Take the Next Step?
          </h2>
          <p className="text-xl text-gray-300 mb-10 leading-relaxed">
            Your journey to a successful cloud and data engineering career starts with a simple conversation
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleWhatsApp}
              className="px-10 py-4 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold text-xl transition-all transform hover:scale-105 shadow-xl"
            >
              Chat on WhatsApp
            </button>
            <button
              onClick={handleCall}
              className="px-10 py-4 bg-white text-gray-900 hover:bg-gray-100 rounded-lg font-semibold text-xl transition-all transform hover:scale-105 shadow-xl"
            >
              Call Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
