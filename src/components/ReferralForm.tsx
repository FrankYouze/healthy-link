import React, { useState } from 'react';
import { Save, AlertCircle, User, Heart, FileText, Building2 } from 'lucide-react';
import { PatientReferral } from '../types';
import { generateReferralId, generatePatientId } from '../utils/idGenerator';

interface ReferralFormProps {
  onSubmit: (referral: PatientReferral) => void;
}

export const ReferralForm: React.FC<ReferralFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    patientName: '',
    patientAge: '',
    patientGender: 'male' as 'male' | 'female' | 'other',
    contactNumber: '',
    emergencyContact: '',
    medicalProblem: '',
    symptoms: '',
    diagnosis: '',
    urgencyLevel: 'medium' as 'low' | 'medium' | 'high' | 'critical',
    referringHospital: '',
    referringDoctor: '',
    reasonForReferral: '',
    recommendedSpecialty: '',
    receivingHospital: '',
    medicationsProvided: '',
    treatmentGiven: '',
    bloodPressure: '',
    temperature: '',
    pulseRate: '',
    respiratoryRate: '',
    allergies: '',
    medicalHistory: '',
    notes: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.patientName.trim()) newErrors.patientName = 'Patient name is required';
    if (!formData.patientAge || isNaN(Number(formData.patientAge))) newErrors.patientAge = 'Valid age is required';
    if (!formData.contactNumber.trim()) newErrors.contactNumber = 'Contact number is required';
    if (!formData.medicalProblem.trim()) newErrors.medicalProblem = 'Medical problem is required';
    if (!formData.referringHospital.trim()) newErrors.referringHospital = 'Referring hospital is required';
    if (!formData.referringDoctor.trim()) newErrors.referringDoctor = 'Referring doctor is required';
    if (!formData.reasonForReferral.trim()) newErrors.reasonForReferral = 'Reason for referral is required';
    if (!formData.receivingHospital.trim()) newErrors.receivingHospital = 'Receiving hospital is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);

    const referral: PatientReferral = {
      id: generatePatientId(),
      referralId: generateReferralId(),
      timestamp: new Date().toISOString(),
      patientName: formData.patientName.trim(),
      patientAge: Number(formData.patientAge),
      patientGender: formData.patientGender,
      patientId: generatePatientId(),
      contactNumber: formData.contactNumber.trim(),
      emergencyContact: formData.emergencyContact.trim(),
      medicalProblem: formData.medicalProblem.trim(),
      symptoms: formData.symptoms.trim(),
      diagnosis: formData.diagnosis.trim(),
      urgencyLevel: formData.urgencyLevel,
      referringHospital: formData.referringHospital.trim(),
      referringDoctor: formData.referringDoctor.trim(),
      reasonForReferral: formData.reasonForReferral.trim(),
      recommendedSpecialty: formData.recommendedSpecialty.trim(),
      receivingHospital: formData.receivingHospital.trim(),
      medicationsProvided: formData.medicationsProvided.trim(),
      treatmentGiven: formData.treatmentGiven.trim(),
      vitalSigns: {
        bloodPressure: formData.bloodPressure.trim(),
        temperature: formData.temperature.trim(),
        pulseRate: formData.pulseRate.trim(),
        respiratoryRate: formData.respiratoryRate.trim()
      },
      allergies: formData.allergies.trim(),
      medicalHistory: formData.medicalHistory.trim(),
      notes: formData.notes.trim(),
      status: 'pending'
    };

    try {
      onSubmit(referral);
      // Reset form
      setFormData({
        patientName: '',
        patientAge: '',
        patientGender: 'male',
        contactNumber: '',
        emergencyContact: '',
        medicalProblem: '',
        symptoms: '',
        diagnosis: '',
        urgencyLevel: 'medium',
        referringHospital: '',
        referringDoctor: '',
        reasonForReferral: '',
        recommendedSpecialty: '',
        receivingHospital: '',
        medicationsProvided: '',
        treatmentGiven: '',
        bloodPressure: '',
        temperature: '',
        pulseRate: '',
        respiratoryRate: '',
        allergies: '',
        medicalHistory: '',
        notes: ''
      });
    } catch (error) {
      console.error('Error submitting referral:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const FormSection = ({ title, icon: Icon, children }: { title: string; icon: any; children: React.ReactNode }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center space-x-2 mb-4">
        <Icon className="h-5 w-5 text-blue-600" />
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      </div>
      {children}
    </div>
  );

  const InputField = ({ 
    label, 
    name, 
    type = 'text', 
    required = false, 
    placeholder = '', 
    rows = undefined,
    options = undefined
  }: {
    label: string;
    name: string;
    type?: string;
    required?: boolean;
    placeholder?: string;
    rows?: number;
    options?: { value: string; label: string }[];
  }) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {rows ? (
        <textarea
          name={name}
          value={(formData as any)[name]}
          onChange={handleChange}
          rows={rows}
          placeholder={placeholder}
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
            errors[name] ? 'border-red-300' : 'border-gray-300'
          }`}
        />
      ) : options ? (
        <select
          name={name}
          value={(formData as any)[name]}
          onChange={handleChange}
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
            errors[name] ? 'border-red-300' : 'border-gray-300'
          }`}
        >
          {options.map(option => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          name={name}
          value={(formData as any)[name]}
          onChange={handleChange}
          placeholder={placeholder}
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
            errors[name] ? 'border-red-300' : 'border-gray-300'
          }`}
        />
      )}
      {errors[name] && (
        <p className="mt-1 text-sm text-red-600 flex items-center">
          <AlertCircle className="h-4 w-4 mr-1" />
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Create New Referral</h2>
      </div>

      <FormSection title="Patient Information" icon={User}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <InputField label="Patient Name" name="patientName" required placeholder="Full name" />
          <InputField label="Age" name="patientAge" type="number" required placeholder="Age in years" />
          <InputField 
            label="Gender" 
            name="patientGender" 
            options={[
              { value: 'male', label: 'Male' },
              { value: 'female', label: 'Female' },
              { value: 'other', label: 'Other' }
            ]} 
          />
          <InputField label="Contact Number" name="contactNumber" required placeholder="Phone number" />
          <InputField label="Emergency Contact" name="emergencyContact" placeholder="Emergency contact number" />
        </div>
      </FormSection>

      <FormSection title="Medical Information" icon={Heart}>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField label="Medical Problem" name="medicalProblem" required placeholder="Primary medical condition" />
            <InputField 
              label="Urgency Level" 
              name="urgencyLevel" 
              options={[
                { value: 'low', label: 'Low' },
                { value: 'medium', label: 'Medium' },
                { value: 'high', label: 'High' },
                { value: 'critical', label: 'Critical' }
              ]} 
            />
          </div>
          <InputField label="Symptoms" name="symptoms" rows={3} placeholder="Describe patient symptoms" />
          <InputField label="Diagnosis" name="diagnosis" rows={2} placeholder="Medical diagnosis" />
          
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-3">Vital Signs</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <InputField label="Blood Pressure" name="bloodPressure" placeholder="e.g., 120/80" />
              <InputField label="Temperature" name="temperature" placeholder="e.g., 98.6°F" />
              <InputField label="Pulse Rate" name="pulseRate" placeholder="e.g., 72 bpm" />
              <InputField label="Respiratory Rate" name="respiratoryRate" placeholder="e.g., 16/min" />
            </div>
          </div>
        </div>
      </FormSection>

      <FormSection title="Referral Details" icon={Building2}>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField label="Referring Hospital" name="referringHospital" required placeholder="Hospital name" />
            <InputField label="Referring Doctor" name="referringDoctor" required placeholder="Doctor name" />
            <InputField label="Recommended Specialty" name="recommendedSpecialty" placeholder="e.g., Cardiology" />
            <InputField label="Receiving Hospital" name="receivingHospital" required placeholder="Destination hospital" />
          </div>
          <InputField label="Reason for Referral" name="reasonForReferral" rows={3} required placeholder="Detailed reason for referral" />
        </div>
      </FormSection>

      <FormSection title="Treatment & History" icon={FileText}>
        <div className="space-y-4">
          <InputField label="Medications Provided" name="medicationsProvided" rows={3} placeholder="List medications given" />
          <InputField label="Treatment Given" name="treatmentGiven" rows={3} placeholder="Treatment provided" />
          <InputField label="Allergies" name="allergies" rows={2} placeholder="Known allergies" />
          <InputField label="Medical History" name="medicalHistory" rows={3} placeholder="Relevant medical history" />
          <InputField label="Additional Notes" name="notes" rows={3} placeholder="Any additional information" />
        </div>
      </FormSection>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium flex items-center space-x-2 hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
        >
          <Save className="h-4 w-4" />
          <span>{isSubmitting ? 'Creating Referral...' : 'Create Referral'}</span>
        </button>
      </div>
    </form>
  );
};