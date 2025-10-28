export type Id = string;

export type UserRole = 'patient' | 'doctor' | 'admin';

export interface BaseEntity {
  id: Id;
  createdAt: string; // ISO string
  updatedAt: string; // ISO string
}

export interface User extends BaseEntity {
  name: string;
  email: string;
  role: UserRole;
  phone?: string | null;
}

export interface Department extends BaseEntity {
  name: string;
  description?: string | null;
}

export interface Doctor extends BaseEntity {
  userId: Id; // references User
  departmentId: Id; // references Department
  specialization?: string | null;
  bio?: string | null;
}

export type AppointmentStatus = 'scheduled' | 'completed' | 'cancelled';

export interface Appointment extends BaseEntity {
  patientUserId: Id; // references User with role patient
  doctorUserId: Id; // references User with role doctor
  scheduledAt: string; // ISO string
  reason?: string | null;
  status: AppointmentStatus;
}

export interface Service extends BaseEntity {
  name: string;
  description?: string | null;
  price?: number | null;
}

export interface BlogPost extends BaseEntity {
  title: string;
  content: string;
  author?: string | null;
  publishedAt?: string | null;
}

export interface Testimonial extends BaseEntity {
  authorName: string;
  message: string;
  rating?: number | null; // 1..5
}

export interface Faq extends BaseEntity {
  question: string;
  answer: string;
}

export interface ContactSubmission extends BaseEntity {
  name: string;
  email: string;
  message: string;
}

export type CreateInput<T extends BaseEntity> = Omit<T, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateInput<T extends BaseEntity> = Partial<CreateInput<T>>;
