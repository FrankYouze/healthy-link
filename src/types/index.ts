export interface PatientReferral {
  id: string;
  referralId: string;
  timestamp: string;
  
  // Patient Information
  patientName: string;
  patientAge: number;
  patientGender: 'male' | 'female' | 'other';
  patientId: string;
  contactNumber: string;
  emergencyContact: string;
  
  // Medical Information
  medicalProblem: string;
  symptoms: string;
  diagnosis: string;
  urgencyLevel: 'low' | 'medium' | 'high' | 'critical';
  
  // Referral Details
  referringHospital: string;
  referringDoctor: string;
  reasonForReferral: string;
  recommendedSpecialty: string;
  receivingHospital: string;
  
  // Treatment History
  medicationsProvided: string;
  treatmentGiven: string;
  vitalSigns: {
    bloodPressure: string;
    temperature: string;
    pulseRate: string;
    respiratoryRate: string;
  };
  
  // Additional Information
  allergies: string;
  medicalHistory: string;
  notes: string;
  
  status: 'pending' | 'accepted' | 'completed' | 'cancelled';
}

export interface Hospital {
  id: string;
  name: string;
  type: 'referring' | 'receiving' | 'both';
}