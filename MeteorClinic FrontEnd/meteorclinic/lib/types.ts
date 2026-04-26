export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'doctor' | 'patient';
  phone?: string;
  is_active: boolean;
}

export interface Doctor {
  id: number;
  user_id: number;
  specialization: string;
  bio?: string;
  consultation_fee: number;
  is_available: boolean;
  user: User;
}

export interface Appointment {
  id: number;
  doctor_id: number;
  patient_id: number;
  service_id?: number;
  appointment_date: string;
  appointment_time: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  notes?: string;
  doctor?: Doctor;
  patient?: User;
  service?: Service;
}

export interface Service {
  id: number;
  name: string;
  description?: string;
  price: number;
  duration?: string;
  is_active: boolean;
}

export interface AuthResponse {
  message: string;
  user: User;
  token: string;
}