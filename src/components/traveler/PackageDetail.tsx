import React from 'react';
import { Calendar, MapPin, DollarSign, Check, X } from 'lucide-react';
import { TravelPackage } from '../../types';
import Button from '../common/Button';

interface PackageDetailProps {
  travelPackage: TravelPackage;
}

const PackageDetail: React.FC<PackageDetailProps> = ({ travelPackage }) => {
  const {
    title,
    description,
    destination,
    duration,
    price,
    imageUrl,
    inclusions,
    exclusions,
    itinerary,
    featured,
  } = travelPackage;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="relative h-80">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover"
        />
        {featured && (
          <div className="absolute top-0 right-0 bg-amber-500 text-white px-4 py-2 m-4 rounded-md font-medium">
            Featured
          </div>
        )}
      </div>

      <div className="p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
        
        <div className="flex flex-wrap gap-4 mb-6">
          <div className="flex items-center text-gray-600">
            <MapPin className="h-5 w-5 text-blue-600 mr-1" />
            <span>{destination}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Calendar className="h-5 w-5 text-blue-600 mr-1" />
            <span>{duration} days</span>
          </div>
          <div className="flex items-center text-gray-900 font-bold text-xl">
            <span className="text-green-600 mr-1">₹</span>
            <span>{price}</span>
          </div>
        </div>

        <div className="prose max-w-none mb-8">
          <h2 className="text-xl font-semibold mb-2">Overview</h2>
          <p className="text-gray-700">{description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h2 className="text-xl font-semibold mb-4">What's Included</h2>
            <ul className="space-y-2">
              {inclusions.map((item, index) => (
                <li key={`inclusion-${index}`} className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4">What's Not Included</h2>
            <ul className="space-y-2">
              {exclusions.map((item, index) => (
                <li key={`exclusion-${index}`} className="flex items-start">
                  <X className="h-5 w-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Itinerary</h2>
          <div className="space-y-6">
            {itinerary.map((day, index) => (
              <div key={`day-${index}`} className="border-l-4 border-blue-500 pl-4">
                <h3 className="text-lg font-medium text-gray-900">Day {day.day}: {day.title}</h3>
                <p className="text-gray-700 mt-2">{day.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <Button size="lg">
            Book This Package
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PackageDetail;