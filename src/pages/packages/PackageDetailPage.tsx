import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { mockPackages } from '../../data/mockData';
import { TravelPackage } from '../../types';
import MainLayout from '../layouts/MainLayout';
import PackageDetail from '../../components/traveler/PackageDetail';

const PackageDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [travelPackage, setTravelPackage] = useState<TravelPackage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  useEffect(() => {
    // Simulate fetching data from an API
    setTimeout(() => {
      try {
        const foundPackage = mockPackages.find(pkg => pkg.id === id);
        if (foundPackage) {
          setTravelPackage(foundPackage);
        } else {
          setError('Package not found');
        }
      } catch (err) {
        setError('Failed to load package details');
      } finally {
        setLoading(false);
      }
    }, 500);
  }, [id]);
  
  return (
    <MainLayout>
      <div className="bg-gray-100 py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex justify-center items-center py-16">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          ) : error ? (
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <h3 className="text-xl font-medium text-gray-900 mb-2">Error</h3>
              <p className="text-gray-600">{error}</p>
            </div>
          ) : travelPackage ? (
            <PackageDetail travelPackage={travelPackage} />
          ) : null}
        </div>
      </div>
    </MainLayout>
  );
};

export default PackageDetailPage;