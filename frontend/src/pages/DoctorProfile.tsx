// import { useParams, useNavigate } from 'react-router-dom'
// import { useEffect, useState } from 'react'
// import { Doctor } from '../types/Doctor'
// import doctorsData from '../data/doctors.json'

// const DoctorProfile = () => {
//   const { id } = useParams<{ id: string }>()
//   const navigate = useNavigate()
//   const [doctor, setDoctor] = useState<Doctor | null>(null)

//   useEffect(() => {
//     const foundDoctor = (doctorsData as Doctor[]).find((doc) => doc.id === id)
//     setDoctor(foundDoctor || null)
//   }, [id])

//   if (!doctor) return <div className="text-center mt-10 text-red-500">Doctor not found.</div>

//   return (
//     <div className="max-w-3xl mx-auto p-6">
//       <div className="bg-white shadow-lg rounded-lg p-6 flex flex-col sm:flex-row gap-6">
//         <img src={doctor.image} alt={doctor.name} className="w-32 h-32 rounded-full object-cover" />
//         <div>
//           <h1 className="text-2xl font-bold">{doctor.name}</h1>
//           <p className="text-gray-600">{doctor.specialization}</p>
//           <p
//             className={`mt-2 font-medium ${
//               doctor.availability === 'Available Today'
//                 ? 'text-green-500'
//                 : doctor.availability === 'Fully Booked'
//                 ? 'text-red-500'
//                 : 'text-yellow-500'
//             }`}
//           >
//             {doctor.availability}
//           </p>

//           <h2 className="mt-4 font-semibold">Availability Schedule:</h2>
//           <ul className="list-disc list-inside text-sm mt-1">
//             {Object.entries(doctor.schedule).map(([day, slots]) => (
//               <li key={day}>
//                 <span className="font-medium">{day}:</span> {slots.join(', ')}
//               </li>
//             ))}
//           </ul>

//           <button
//             onClick={() => navigate(`/book/${doctor.id}`)}
//             className="mt-6 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
//           >
//             Book Appointment
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default DoctorProfile
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Doctor } from '../types/Doctor';
import doctorsData from '../data/doctors.json';
import AvailabilityBadge from '../components/AvailabilityBadge';

const DoctorProfile = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState<Doctor | null>(null);

  useEffect(() => {
    const foundDoctor = (doctorsData as Doctor[]).find((doc) => doc.id === id);
    setDoctor(foundDoctor || null);
  }, [id]);

  if (!doctor)
    return (
      <div className="text-center mt-10 text-red-500">Doctor not found.</div>
    );

  return (
    <div className="max-w-3xl mx-auto p-6">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 text-blue-600 hover:underline text-sm"
      >
        ← Back to Doctors
      </button>

      <div className="bg-white shadow-lg rounded-lg p-6 flex flex-col sm:flex-row gap-6 items-center sm:items-start">
        <img
  src={require(`../assets/${doctor.image}`)}
  alt={doctor.name}
  className="w-32 h-32 rounded-full object-cover"
/>


        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-800">{doctor.name}</h1>
          <p className="text-gray-600">{doctor.specialization}</p>

          <div className="mt-2">
            <AvailabilityBadge status={doctor.availability} />
          </div>

          <h2 className="mt-6 font-semibold text-gray-700">Availability Schedule:</h2>
          <ul className="list-disc list-inside text-sm mt-2 space-y-1 text-gray-700">
            {Object.entries(doctor.schedule).map(([day, slots]) => (
              <li key={day}>
                <strong>{day}:</strong>{' '}
                {slots.length > 0 ? slots.join(', ') : 'Not Available'}
              </li>
            ))}
          </ul>

          <button
            onClick={() => navigate(`/book/${doctor.id}`)}
            className="mt-6 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
          >
            Book Appointment
          </button>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;
