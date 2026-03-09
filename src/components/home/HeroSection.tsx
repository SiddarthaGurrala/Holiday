import React from 'react';
import { Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const HeroSection: React.FC = () => {
  return (
    <div
      className="relative h-screen max-h-[800px] min-h-[600px] bg-cover bg-center"
      style={{ backgroundImage: 'url(/H61.jpg)' }} // Updated line
    >
      <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
        <div className="text-center max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight">
            Discover the World with TravelEase
          </h1>
          <p className="mt-6 text-xl sm:text-2xl text-white">
            Explore curated travel packages from expert agents around the globe.
          </p>

          <div className="mt-10 max-w-xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="p-4">
                <div className="flex items-center">
                  <div className="flex-grow">
                    <input
                      type="text"
                      placeholder="Where do you want to go?"
                      className="w-full border-0 focus:ring-0 text-gray-800 placeholder-gray-400"
                    />
                  </div>
                  <Link
                    to="/packages"
                    className="ml-4 bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 transition-colors duration-200"
                  >
                    <Search className="h-6 w-6" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Link to="/packages?destination=bali" className="text-white hover:text-blue-200 font-medium">
                Bali
              </Link>
              <span className="text-gray-400">•</span>
              <Link to="/packages?destination=paris" className="text-white hover:text-blue-200 font-medium">
                Paris
              </Link>
              <span className="text-gray-400">•</span>
              <Link to="/packages?destination=tokyo" className="text-white hover:text-blue-200 font-medium">
                Tokyo
              </Link>
              <span className="text-gray-400">•</span>
              <Link to="/packages?destination=new+york" className="text-white hover:text-blue-200 font-medium">
                New York
              </Link>
              <span className="text-gray-400">•</span>
              <Link to="/packages" className="text-white hover:text-blue-200 font-medium">
                View All
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black to-transparent opacity-70"></div>
    </div>
  );
};

export default HeroSection;
