import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ darkMode, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-blue-600/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center cursor-pointer group">
            <svg width="120" viewBox="0 0 162.75 46.5" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[110px] sm:w-[120px]">
                <g className="fill-white transition-opacity duration-300 group-hover:opacity-90">
                    {/* SARAH */}
                    <g transform="translate(15.79201, 31.58561)"><path d="M 8.171875 0.40625 C 6.679688 0.40625 5.226562 0.238281 3.8125 -0.09375 C 2.40625 -0.425781 1.242188 -0.875 0.328125 -1.4375 L 2.28125 -5.859375 C 3.144531 -5.367188 4.109375 -4.972656 5.171875 -4.671875 C 6.234375 -4.367188 7.253906 -4.21875 8.234375 -4.21875 C 9.066406 -4.21875 9.664062 -4.296875 10.03125 -4.453125 C 10.394531 -4.617188 10.578125 -4.863281 10.578125 -5.1875 C 10.578125 -5.570312 10.335938 -5.859375 9.859375 -6.046875 C 9.390625 -6.234375 8.613281 -6.4375 7.53125 -6.65625 C 6.144531 -6.945312 4.988281 -7.257812 4.0625 -7.59375 C 3.132812 -7.925781 2.328125 -8.472656 1.640625 -9.234375 C 0.960938 -10.003906 0.625 -11.039062 0.625 -12.34375 C 0.625 -13.476562 0.9375 -14.503906 1.5625 -15.421875 C 2.195312 -16.347656 3.144531 -17.078125 4.40625 -17.609375 C 5.664062 -18.148438 7.195312 -18.421875 9 -18.421875 C 10.238281 -18.421875 11.453125 -18.285156 12.640625 -18.015625 C 13.828125 -17.753906 14.878906 -17.363281 15.796875 -16.84375 L 13.96875 -12.453125 C 12.195312 -13.335938 10.523438 -13.78125 8.953125 -13.78125 C 7.390625 -13.78125 6.609375 -13.40625 6.609375 -12.65625 C 6.609375 -12.289062 6.835938 -12.019531 7.296875 -11.84375 C 7.765625 -11.664062 8.53125 -11.472656 9.59375 -11.265625 C 10.96875 -11.003906 12.125 -10.707031 13.0625 -10.375 C 14.007812 -10.039062 14.828125 -9.492188 15.515625 -8.734375 C 16.210938 -7.984375 16.5625 -6.957031 16.5625 -5.65625 C 16.5625 -4.519531 16.242188 -3.492188 15.609375 -2.578125 C 14.972656 -1.660156 14.023438 -0.929688 12.765625 -0.390625 C 11.503906 0.140625 9.972656 0.40625 8.171875 0.40625 Z M 8.171875 0.40625 "></path></g>
                    <g transform="translate(32.679549, 31.58561)"><path d="M 13.734375 -3.140625 L 6.890625 -3.140625 L 5.6875 0 L -0.484375 0 L 7.375 -18 L 13.34375 -18 L 21.21875 0 L 14.9375 0 Z M 12.0625 -7.515625 L 10.3125 -12.03125 L 8.5625 -7.515625 Z M 12.0625 -7.515625 "></path></g>
                    <g transform="translate(53.396995, 31.58561)"><path d="M 9.1875 -4.53125 L 7.53125 -4.53125 L 7.53125 0 L 1.46875 0 L 1.46875 -18 L 10.140625 -18 C 11.796875 -18 13.238281 -17.722656 14.46875 -17.171875 C 15.707031 -16.628906 16.660156 -15.84375 17.328125 -14.8125 C 18.003906 -13.78125 18.34375 -12.582031 18.34375 -11.21875 C 18.34375 -9.925781 18.050781 -8.800781 17.46875 -7.84375 C 16.882812 -6.882812 16.039062 -6.125 14.9375 -5.5625 L 18.71875 0 L 12.234375 0 Z M 12.21875 -11.21875 C 12.21875 -11.882812 12.007812 -12.398438 11.59375 -12.765625 C 11.1875 -13.140625 10.570312 -13.328125 9.75 -13.328125 L 7.53125 -13.328125 L 7.53125 -9.109375 L 9.75 -9.109375 C 10.570312 -9.109375 11.1875 -9.289062 11.59375 -9.65625 C 12.007812 -10.019531 12.21875 -10.539062 12.21875 -11.21875 Z M 12.21875 -11.21875 "></path></g>
                    <g transform="translate(72.546489, 31.58561)"><path d="M 13.734375 -3.140625 L 6.890625 -3.140625 L 5.6875 0 L -0.484375 0 L 7.375 -18 L 13.34375 -18 L 21.21875 0 L 14.9375 0 Z M 12.0625 -7.515625 L 10.3125 -12.03125 L 8.5625 -7.515625 Z M 12.0625 -7.515625 "></path></g>
                    <g transform="translate(93.263935, 31.58561)"><path d="M 19.21875 -18 L 19.21875 0 L 13.140625 0 L 13.140625 -6.640625 L 7.53125 -6.640625 L 7.53125 0 L 1.46875 0 L 1.46875 -18 L 7.53125 -18 L 7.53125 -11.625 L 13.140625 -11.625 L 13.140625 -18 Z M 19.21875 -18 "></path></g>
                    {/* AI */}
                    <g transform="translate(118.584473, 31.58561)"><path d="M 13.734375 -3.140625 L 6.890625 -3.140625 L 5.6875 0 L -0.484375 0 L 7.375 -18 L 13.34375 -18 L 21.21875 0 L 14.9375 0 Z M 12.0625 -7.515625 L 10.3125 -12.03125 L 8.5625 -7.515625 Z M 12.0625 -7.515625 "></path></g>
                    <g transform="translate(139.301919, 31.58561)"><path d="M 1.46875 -18 L 7.53125 -18 L 7.53125 0 L 1.46875 0 Z M 1.46875 -18 "></path></g>
                </g>
            </svg>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-sm font-semibold text-white/80 hover:text-white transition-colors">Products</a>
            <a href="#" className="text-sm font-semibold text-white/80 hover:text-white transition-colors">Benefit</a>
            <a href="#" className="text-sm font-semibold text-white/80 hover:text-white transition-colors">How it Works</a>
            <a href="#" className="text-sm font-semibold text-white/80 hover:text-white transition-colors">Pricing</a>
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button className="text-white font-medium text-sm hover:text-yellow-300 transition-colors">Log In</button>
            <button className="bg-white text-blue-600 px-6 py-2.5 rounded-full text-sm font-bold transition-all hover:bg-blue-50 hover:shadow-lg shadow-md">
              Get Started
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-4">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-blue-600 absolute w-full shadow-2xl border-t border-blue-500">
          <div className="px-4 pt-4 pb-8 space-y-2">
            <a href="#" className="block px-3 py-3 text-base font-medium text-white rounded-xl hover:bg-blue-700 transition-colors">Products</a>
            <a href="#" className="block px-3 py-3 text-base font-medium text-white rounded-xl hover:bg-blue-700 transition-colors">Benefit</a>
            <a href="#" className="block px-3 py-3 text-base font-medium text-white rounded-xl hover:bg-blue-700 transition-colors">How it Works</a>
            <div className="pt-6 flex flex-col gap-4 px-3">
              <button className="text-white font-medium text-left">Log In</button>
              <button className="w-full bg-white text-blue-600 px-5 py-3.5 rounded-xl text-base font-bold shadow-lg">
                Get Started
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;