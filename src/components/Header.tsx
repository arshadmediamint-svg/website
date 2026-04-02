import { GraduationCap } from 'lucide-react';
import { PageType } from '../types';

interface HeaderProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
}

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const navItems: { label: string; page: PageType }[] = [
    { label: 'Home', page: 'home' },
    { label: 'About Course', page: 'course' },
    { label: 'About Us', page: 'about' },
    { label: 'Contact', page: 'contact' },
  ];

  const handleCall = () => {
    window.location.href = 'tel:+919876543210';
  };

  return (
    <header className="sticky top-0 bg-white shadow-md z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div
            className="flex items-center cursor-pointer gap-3 flex-shrink-0"
            onClick={() => onNavigate('home')}
          >
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center shadow-md">
              <GraduationCap className="text-white" size={28} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Madhu Cloud Academy</h1>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 ml-auto">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => onNavigate(item.page)}
                className={`px-2 py-2 text-base font-medium transition-colors border-b-2 ${
                  currentPage === item.page
                    ? 'text-blue-600 border-blue-600'
                    : 'text-gray-700 hover:text-blue-600 border-transparent hover:border-blue-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <nav className="md:hidden flex space-x-4 pb-3 overflow-x-auto">
          {navItems.map((item) => (
            <button
              key={item.page}
              onClick={() => onNavigate(item.page)}
              className={`text-sm font-medium whitespace-nowrap pb-2 border-b-2 transition-colors ${
                currentPage === item.page
                  ? 'text-blue-600 border-blue-600'
                  : 'text-gray-700 border-transparent'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
