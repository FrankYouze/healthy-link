import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { ReferralForm } from './components/ReferralForm';
import { PatientLookup } from './components/PatientLookup';
import { ReferralsList } from './components/ReferralsList';
import { PatientReferral } from './types';
import { storage } from './utils/storage';
import { CheckCircle, AlertCircle } from 'lucide-react';
import { useEffect, useState } from "react";


function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [referrals, setReferrals] = useState<PatientReferral[]>([]);
  const [statistics, setStatistics] = useState({
    total: 0,
    pending: 0,
    completed: 0,
    critical: 0,
    todayCount: 0
  });
  const [notification, setNotification] = useState<{
    type: 'success' | 'error';
    message: string;
    id?: string;
  } | null>(null);

  useEffect(() => {
    loadReferrals();
  }, []);

  const loadReferrals = () => {
    const allReferrals = storage.getAllReferrals();
    const stats = storage.getStatistics();
    setReferrals(allReferrals);
    setStatistics(stats);
  };

  const showNotification = (type: 'success' | 'error', message: string, referralId?: string) => {
    setNotification({ type, message, id: referralId });
    setTimeout(() => setNotification(null), 5000);
  };

  const handleReferralSubmit = (referral: PatientReferral) => {
    try {
      storage.saveReferral(referral);
      loadReferrals();
      showNotification('success', `Referral created successfully! ID: ${referral.referralId}`, referral.referralId);
      setActiveView('dashboard');
    } catch (error) {
      showNotification('error', 'Failed to create referral. Please try again.');
    }
  };

  const handlePatientLookup = (referralId: string): PatientReferral | null => {
    return storage.getReferralById(referralId);
  };

  const handleStatusUpdate = (referralId: string, status: PatientReferral['status']) => {
    try {
      const success = storage.updateReferral(referralId, { status });
      if (success) {
        loadReferrals();
        showNotification('success', `Referral status updated to ${status.toUpperCase()}`);
      } else {
        showNotification('error', 'Failed to update referral status');
      }
    } catch (error) {
      showNotification('error', 'Failed to update referral status');
    }
  };

  const handleViewReferral = (referral: PatientReferral) => {
    // This would typically open a detailed view modal
    // For now, we'll just switch to lookup view and show the referral
    setActiveView('lookup');
  };

  const handleExportData = () => {
    try {
      const data = storage.exportData();
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `medical-referrals-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showNotification('success', 'Data exported successfully');
    } catch (error) {
      showNotification('error', 'Failed to export data');
    }
  };

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard statistics={statistics} recentReferrals={referrals} />;
      case 'create':
        return <ReferralForm onSubmit={handleReferralSubmit} />;
      case 'lookup':
        return (
          <PatientLookup 
            onLookup={handlePatientLookup} 
            onUpdateStatus={handleStatusUpdate}
          />
        );
      case 'referrals':
        return (
          <ReferralsList 
            referrals={referrals}
            onViewReferral={handleViewReferral}
            onExportData={handleExportData}
          />
        );
      default:
        return <Dashboard statistics={statistics} recentReferrals={referrals} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation 
        activeView={activeView}
        onViewChange={setActiveView}
        statisticsData={statistics}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>

      {/* Notification Toast */}
      {notification && (
        <div className="fixed top-4 right-4 z-50 max-w-md">
          <div className={`rounded-lg shadow-lg p-4 ${
            notification.type === 'success' 
              ? 'bg-green-50 border border-green-200' 
              : 'bg-red-50 border border-red-200'
          }`}>
            <div className="flex items-start">
              <div className="flex-shrink-0">
                {notification.type === 'success' ? (
                  <CheckCircle className="h-5 w-5 text-green-400" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-red-400" />
                )}
              </div>
              <div className="ml-3">
                <p className={`text-sm font-medium ${
                  notification.type === 'success' ? 'text-green-800' : 'text-red-800'
                }`}>
                  {notification.message}
                </p>
                {notification.id && (
                  <p className="text-xs text-gray-600 mt-1">
                    Click to copy: {notification.id}
                  </p>
                )}
              </div>
              <div className="ml-auto pl-3">
                <button
                  onClick={() => setNotification(null)}
                  className={`inline-flex rounded-md p-1.5 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                    notification.type === 'success'
                      ? 'text-green-500 hover:bg-green-100 focus:ring-green-600'
                      : 'text-red-500 hover:bg-red-100 focus:ring-red-600'
                  }`}
                >
                  <span className="sr-only">Dismiss</span>
                  <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}



export default App;
