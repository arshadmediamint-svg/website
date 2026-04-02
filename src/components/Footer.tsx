import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Madhu Cloud Academy</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Empowering careers through expert-led cloud and data engineering training.
              Transform your future with hands-on learning and real-world projects.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm">
                <Phone size={16} className="text-blue-400" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Mail size={16} className="text-blue-400" />
                <span>info@madhucloudacademy.com</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Our Locations</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3 text-sm">
                <MapPin size={16} className="text-blue-400 mt-1 flex-shrink-0" />
                <span>Hyderabad</span>
              </div>
              <div className="flex items-start space-x-3 text-sm">
                <MapPin size={16} className="text-blue-400 mt-1 flex-shrink-0" />
                <span>Bangalore</span>
              </div>
              <div className="flex items-start space-x-3 text-sm">
                <MapPin size={16} className="text-blue-400 mt-1 flex-shrink-0" />
                <span>Nellore</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Madhu Cloud Academy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
