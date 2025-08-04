import { PatientReferral } from '../types';

const REFERRALS_KEY = 'medical_referrals';
const HOSPITALS_KEY = 'hospitals';

export const storage = {
  // Referral operations
  saveReferral: (referral: PatientReferral): void => {
    const referrals = storage.getAllReferrals();
    referrals.push(referral);
    localStorage.setItem(REFERRALS_KEY, JSON.stringify(referrals));
  },

  getAllReferrals: (): PatientReferral[] => {
    const data = localStorage.getItem(REFERRALS_KEY);
    return data ? JSON.parse(data) : [];
  },

  getReferralById: (referralId: string): PatientReferral | null => {
    const referrals = storage.getAllReferrals();
    return referrals.find(r => r.referralId === referralId) || null;
  },

  updateReferral: (referralId: string, updates: Partial<PatientReferral>): boolean => {
    const referrals = storage.getAllReferrals();
    const index = referrals.findIndex(r => r.referralId === referralId);
    
    if (index !== -1) {
      referrals[index] = { ...referrals[index], ...updates };
      localStorage.setItem(REFERRALS_KEY, JSON.stringify(referrals));
      return true;
    }
    return false;
  },

  deleteReferral: (referralId: string): boolean => {
    const referrals = storage.getAllReferrals();
    const filtered = referrals.filter(r => r.referralId !== referralId);
    
    if (filtered.length !== referrals.length) {
      localStorage.setItem(REFERRALS_KEY, JSON.stringify(filtered));
      return true;
    }
    return false;
  },

  // Search operations
  searchReferrals: (query: string): PatientReferral[] => {
    const referrals = storage.getAllReferrals();
    const lowercaseQuery = query.toLowerCase();
    
    return referrals.filter(referral =>
      referral.patientName.toLowerCase().includes(lowercaseQuery) ||
      referral.referralId.toLowerCase().includes(lowercaseQuery) ||
      referral.medicalProblem.toLowerCase().includes(lowercaseQuery) ||
      referral.referringHospital.toLowerCase().includes(lowercaseQuery)
    );
  },

  // Export functionality
  exportData: (): string => {
    const referrals = storage.getAllReferrals();
    return JSON.stringify(referrals, null, 2);
  },

  // Statistics
  getStatistics: () => {
    const referrals = storage.getAllReferrals();
    return {
      total: referrals.length,
      pending: referrals.filter(r => r.status === 'pending').length,
      completed: referrals.filter(r => r.status === 'completed').length,
      critical: referrals.filter(r => r.urgencyLevel === 'critical').length,
      todayCount: referrals.filter(r => {
        const today = new Date().toDateString();
        const referralDate = new Date(r.timestamp).toDateString();
        return today === referralDate;
      }).length
    };
  }
};