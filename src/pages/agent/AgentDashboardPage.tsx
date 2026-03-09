import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockPackages } from '../../data/mockData';
import { TravelPackage } from '../../types';
import { useAuth } from '../../context/AuthContext';
import MainLayout from '../layouts/MainLayout';
import PackagesList from '../../components/agent/PackagesList';
import Button from '../../components/common/Button';

const AgentDashboardPage: React.FC = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [packages, setPackages] = useState<TravelPackage[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // Check if user is authenticated and is an agent
    if (!currentUser || currentUser.role !== 'agent') {
      navigate('/login');
      return;
    }
    
    // Simulate fetching agent's packages
    setTimeout(() => {
      // Filter packages that belong to the current agent
      const agentPackages = mockPackages.filter(pkg => pkg.agentId === currentUser.id);
      setPackages(agentPackages);
      setLoading(false);
    }, 500);
  }, [currentUser, navigate]);
  
  const handleCreatePackage = () => {
    navigate('/agent/create-package');
  };
  
  const handleEditPackage = (id: string) => {
    navigate(`/agent/edit-package/${id}`);
  };
  
  const handleDeletePackage = (id: string) => {
    if (window.confirm('Are you sure you want to delete this package?')) {
      // Simulate deletion
      setPackages(packages.filter(pkg => pkg.id !== id));
      // In a real app, we would make an API call here
    }
  };
  
  return (
    <MainLayout>
      <div className="bg-gray-100 py-8 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Agent Dashboard</h1>
            <Button onClick={handleCreatePackage}>
              Create New Package
            </Button>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4">Welcome, {currentUser?.name}</h2>
            <p className="text-gray-600">
              This is your travel agent dashboard where you can manage your travel packages.
              Create compelling packages to attract travelers from around the world.
            </p>
          </div>
          
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Travel Packages</h2>
            
            {loading ? (
              <div className="flex justify-center items-center py-16">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
              </div>
            ) : (
              <PackagesList
                packages={packages}
                onEdit={handleEditPackage}
                onDelete={handleDeletePackage}
              />
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default AgentDashboardPage;