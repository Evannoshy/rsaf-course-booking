// Types for the RSAF Course Booking App (Dataverse-backed)

export interface ICourse {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  staffGroup: string[];
  date: string;
  duration: string;
  cost: string;
  category: string;
  location: string;
  availableSlots: number;
  totalSlots: number;
}

export interface IBooking {
  id: string;
  courseId: string;
  fullName: string;
  email: string;
  phone: string;
  rank: string;
  department: string;
  additionalInfo?: string;
  bookedOn: string;
}

export interface IUserProfile {
  displayName: string;
  email: string;
  jobTitle: string;
  department: string;
}
