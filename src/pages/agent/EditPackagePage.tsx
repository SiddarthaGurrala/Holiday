import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockPackages } from '../../data/mockData';
import { TravelPackage } from '../../types';
import { useAuth } from '../../context/AuthContext';
import MainLayout from '../layouts/MainLayout';
import PackageForm from '../../components/agent/PackageForm';

const EditPackagePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [travelPackage, setTravelPackage] = useState<TravelPackage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  useEffect(() => {
    // Check if user is authenticated and is an agent
    if (!currentUser || currentUser.role !== 'agent') {
      navigate('/login');
      return;
    }
    
    // Simulate fetching package data
    setTimeout(() => {
      try {
        const foundPackage = mockPackages.find(pkg => pkg.id === id);
        if (foundPackage) {
          // Check if package belongs to the current agent
          if (foundPackage.agentId === currentUser.id) {
            setTravelPackage(foundPackage);
          } else {
            setError('You do not have permission to edit this package');
          }
        } else {
          setError('Package not found');
        }
      } catch (err) {
        setError('Failed to load package details');
      } finally {
        setLoading(false);
      }
    }, 500);
  }, [id, currentUser, navigate]);
  
  const handleSubmit = (data: Partial<TravelPackage>) => {
    // In a real app, we would make an API call here
    console.log('Updating package:', data);
    
    // Simulate success
    setTimeout(() => {
      // Redirect to dashboard
      navigate('/agent/dashboard');
    }, 1000);
  };
  
  return (
    <MainLayout>
      <div className="bg-gray-100 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Edit Travel Package</h1>
            <p className="mt-2 text-gray-600">
              Update the details of your travel package.
            </p>
          </div>
          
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
            <PackageForm
              initialData={travelPackage}
              onSubmit={handleSubmit}
            />
          ) : null}
        </div>
      </div>
    </MainLayout>
  );
};

export default EditPackagePage;