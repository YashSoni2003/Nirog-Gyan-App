// export interface Doctor {
//   id: string
//   name: string
//   specialization: string
//   image: string
//   availability: 'Available Today' | 'Fully Booked' | 'On Leave'
//   schedule: {
//     [day: string]: string[] // optional days won't break
//   }
// }
// export interface DoctorSearchResult {
//   id: string
//   name: string
//   specialization: string
//   image: string
//   availability: 'Available Today' | 'Fully Booked' | 'On Leave'
// }
// export interface DoctorProfile extends Doctor {
//   bio: string
//   contact: {
//     phone: string
//     email: string
//   }
// }
export type AvailabilityStatus = 'Available Today' | 'Fully Booked' | 'On Leave';

export type Weekday =
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday'
  | 'Sunday';

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  image: string;
  availability: AvailabilityStatus;
  schedule: {
    [day in Weekday]?: string[]; // optional days won't break
  };
}

export interface DoctorSearchResult {
  id: string;
  name: string;
  specialization: string;
  image: string;
  availability: AvailabilityStatus;
}

export interface DoctorProfile extends Doctor {
  bio: string;
  contact: {
    phone: string;
    email: string;
  };
}
