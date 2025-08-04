import React, { useState } from 'react';
import { Search, User, Calendar, MapPin, Heart, FileText, AlertCircle, CheckCircle, Clock, Phone } from 'lucide-react';
import { PatientReferral } from '../types';

interface PatientLookupProps {
  onLookup: (referralId: string) => PatientReferral | null;
  onUpdateStatus: (referralId: string, status: PatientReferral['status']) => void;
}

export const PatientLookup: React.FC<PatientLookupProps> = ({ onLookup, onUpdateStatus }) => {
  const [searchId, setSearchId] = useState('');
  const [patient, setPatient] = useState<PatientReferral | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchId.trim()) return;

    setIsSearching(true);
    setError('');
    
    try {
      const result = onLookup(searchId.trim());
      if (result) {
        setPatient(result);
      } else {
        setError('Referral ID not found. Please check the ID and try again.');
        setPatient(null);
      }
    } catch (err) {
      setError('An error occurred while searching. Please try again.');
      setPatient(null);
    } finally {
      setIsSearching(false);
    }
  };

  const handleStatusUpdate = (newStatus: PatientReferral['status']) => {
    if (patient) {
      onUpdateStatus(patient.referralId, newStatus);
      setPatient({ ...patient, status: newStatus });
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'accepted': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-green-100 text-green-800 border-green-200';
    }
  };

  const InfoCard = ({ title, icon: Icon, children }: { title: string; icon: any; children: React.ReactNode }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center space-x-2 mb-4">
        <Icon className="h-5 w-5 text-blue-600" />
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      </div>
      {children}
    </div>
  );

  const InfoRow = ({ label, value }: { label: string; value: string }) => (
    <div className="flex justify-between py-2 border-b border-gray-100 last:border-b-0">
      <span className="text-sm font-medium text-gray-600">{label}:</span>
      <span className="text-sm text-gray-900">{value || 'Not specified'}</span>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Patient Lookup</h2>
      </div>

      {/* Search Form */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <form onSubmit={handleSearch} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Enter Referral ID
            </label>
            <div className="flex space-x-3">
              <div className="flex-1">
                <input
                  type="text"
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value)}
                  placeholder="e.g., MED24A1B2C3D4E5F6"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <button
                type="submit"
                disabled={isSearching || !searchId.trim()}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium flex items-center space-x-2 hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              >
                <Search className="h-4 w-4" />
                <span>{isSearching ? 'Searching...' : 'Search'}</span>
              </button>
            </div>
          </div>
        </form>

        {error && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-2">
            <AlertCircle className="h-5 w-5 text-red-500" />
            <p className="text-red-700">{error}</p>
          </div>
        )}
      </div>

      {/* Patient Information */}
      {patient && (
        <div className="space-y-6">
          {/* Header with status */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900">{patient.patientName}</h3>
                <p className="text-gray-600">Referral ID: {patient.referralId}</p>
              </div>
              <div className="flex items-center space-x-3">
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getUrgencyColor(patient.urgencyLevel)}`}>
                  {patient.urgencyLevel.toUpperCase()}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(patient.status)}`}>
                  {patient.status.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Status Update Buttons */}
            <div className="flex space-x-2">
              <button
                onClick={() => handleStatusUpdate('accepted')}
                disabled={patient.status === 'accepted'}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-1"
              >
                <CheckCircle className="h-4 w-4" />
                <span>Accept</span>
              </button>
              <button
                onClick={() => handleStatusUpdate('completed')}
                disabled={patient.status === 'completed'}
                className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-1"
              >
                <CheckCircle className="h-4 w-4" />
                <span>Complete</span>
              </button>
              <button
                onClick={() => handleStatusUpdate('cancelled')}
                disabled={patient.status === 'cancelled'}
                className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-1"
              >
                <AlertCircle className="h-4 w-4" />
                <span>Cancel</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Patient Details */}
            <InfoCard title="Patient Information" icon={User}>
              <div className="space-y-2">
                <InfoRow label="Name" value={patient.patientName} />
                <InfoRow label="Age" value={`${patient.patientAge} years`} />
                <InfoRow label="Gender" value={patient.patientGender} />
                <InfoRow label="Contact" value={patient.contactNumber} />
                <InfoRow label="Emergency Contact" value={patient.emergencyContact} />
                <InfoRow label="Patient ID" value={patient.patientId} />
              </div>
            </InfoCard>

            {/* Medical Information */}
            <InfoCard title="Medical Information" icon={Heart}>
              <div className="space-y-2">
                <InfoRow label="Medical Problem" value={patient.medicalProblem} />
                <InfoRow label="Diagnosis" value={patient.diagnosis} />
                <InfoRow label="Symptoms" value={patient.symptoms} />
                <InfoRow label="Allergies" value={patient.allergies} />
              </div>
            </InfoCard>

            {/* Referral Information */}
            <InfoCard title="Referral Details" icon={MapPin}>
              <div className="space-y-2">
                <InfoRow label="From Hospital" value={patient.referringHospital} />
                <InfoRow label="Referring Doctor" value={patient.referringDoctor} />
                <InfoRow label="To Hospital" value={patient.receivingHospital} />
                <InfoRow label="Specialty" value={patient.recommendedSpecialty} />
                <InfoRow label="Date" value={new Date(patient.timestamp).toLocaleDateString()} />
              </div>
            </InfoCard>

            {/* Vital Signs */}
            <InfoCard title="Vital Signs" icon={Heart}>
              <div className="space-y-2">
                <InfoRow label="Blood Pressure" value={patient.vitalSigns.bloodPressure} />
                <InfoRow label="Temperature" value={patient.vitalSigns.temperature} />
                <InfoRow label="Pulse Rate" value={patient.vitalSigns.pulseRate} />
                <InfoRow label="Respiratory Rate" value={patient.vitalSigns.respiratoryRate} />
              </div>
            </InfoCard>
          </div>

          {/* Treatment and History */}
          <div className="grid grid-cols-1 gap-6">
            <InfoCard title="Treatment & History" icon={FileText}>
              <div className="space-y-4">
                {patient.reasonForReferral && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Reason for Referral</h4>
                    <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded-lg">{patient.reasonForReferral}</p>
                  </div>
                )}
                {patient.medicationsProvided && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Medications Provided</h4>
                    <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded-lg">{patient.medicationsProvided}</p>
                  </div>
                )}
                {patient.treatmentGiven && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Treatment Given</h4>
                    <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded-lg">{patient.treatmentGiven}</p>
                  </div>
                )}
                {patient.medicalHistory && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Medical History</h4>
                    <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded-lg">{patient.medicalHistory}</p>
                  </div>
                )}
                {patient.notes && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Additional Notes</h4>
                    <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded-lg">{patient.notes}</p>
                  </div>
                )}
              </div>
            </InfoCard>
          </div>
        </div>
      )}
    </div>
  );
};