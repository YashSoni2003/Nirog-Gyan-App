// import { useState, useEffect } from 'react'
// import { useParams } from 'react-router-dom'
// import doctorsData from '../data/doctors.json'
// import { Doctor } from '../types/Doctor'

// const BookAppointment = () => {
//   const { id } = useParams<{ id: string }>()
//   const [doctor, setDoctor] = useState<Doctor | null>(null)

//   const [name, setName] = useState('')
//   const [email, setEmail] = useState('')
//   const [date, setDate] = useState('')
//   const [time, setTime] = useState('')
//   const [submitted, setSubmitted] = useState(false)

//   useEffect(() => {
//     const doc = (doctorsData as Doctor[]).find((d) => d.id === id)
//     setDoctor(doc || null)
//   }, [id])

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault()
//     if (name && email && date && time) {
//       setSubmitted(true)
//     } else {
//       alert('Please fill all fields.')
//     }
//   }

//   if (!doctor) return <div className="text-center mt-10 text-red-500">Doctor not found.</div>

//   if (submitted)
//     return (
//       <div className="text-center mt-20">
//         <h2 className="text-2xl font-semibold text-green-600">Appointment Confirmed!</h2>
//         <p className="mt-2">Thank you, {name}. Your appointment with {doctor.name} is booked.</p>
//       </div>
//     )

//   return (
//     <div className="max-w-lg mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
//       <h1 className="text-xl font-bold mb-4 text-center">Book Appointment with {doctor.name}</h1>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div>
//           <label className="block mb-1 font-medium">Patient Name</label>
//           <input
//             type="text"
//             className="w-full px-3 py-2 border rounded-md"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             required
//           />
//         </div>
//         <div>
//           <label className="block mb-1 font-medium">Email</label>
//           <input
//             type="email"
//             className="w-full px-3 py-2 border rounded-md"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//           />
//         </div>
//         <div>
//           <label className="block mb-1 font-medium">Date</label>
//           <input
//             type="date"
//             className="w-full px-3 py-2 border rounded-md"
//             value={date}
//             onChange={(e) => setDate(e.target.value)}
//             required
//           />
//         </div>
//         <div>
//           <label className="block mb-1 font-medium">Time</label>
//           <input
//             type="time"
//             className="w-full px-3 py-2 border rounded-md"
//             value={time}
//             onChange={(e) => setTime(e.target.value)}
//             required
//           />
//         </div>
//         <button
//           type="submit"
//           className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
//         >
//           Confirm Appointment
//         </button>
//       </form>
//     </div>
//   )
// }

// export default BookAppointment
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import doctorsData from '../data/doctors.json';
import { Doctor } from '../types/Doctor';
import AvailabilityBadge from '../components/AvailabilityBadge';

const BookAppointment = () => {
  const { id } = useParams<{ id: string }>();
  const [doctor, setDoctor] = useState<Doctor | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const doc = (doctorsData as Doctor[]).find((d) => d.id === id);
    setDoctor(doc || null);
  }, [id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && date && time) {
      setSubmitted(true);
    } else {
      alert('Please fill all fields.');
    }
  };

  const getDayFromDate = (dateStr: string): keyof Doctor['schedule'] | null => {
    if (!dateStr) return null;
    const dayIndex = new Date(dateStr).getDay(); // 0 = Sunday, 6 = Saturday
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[dayIndex] as keyof Doctor['schedule'];
  };

  const day = getDayFromDate(date);
  const availableTimes = doctor && day ? doctor.schedule[day] ?? [] : [];


  if (!doctor)
    return <div className="text-center mt-10 text-red-500">Doctor not found.</div>;

  if (submitted)
    return (
      <div className="text-center mt-20">
        <h2 className="text-2xl font-semibold text-green-600">Appointment Confirmed!</h2>
        <p className="mt-2">
          Thank you, {name}. Your appointment with {doctor.name} is booked at {time} on {date}.
        </p>
      </div>
    );

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
      {/* Doctor Preview */}
      <div className="flex flex-col items-center text-center mb-6">
        <img
          src={doctor.image}
          alt={doctor.name}
          className="w-24 h-24 rounded-full object-cover shadow-md border-2 border-indigo-300"
        />
        <h1 className="text-xl font-bold mt-2">{doctor.name}</h1>
        <p className="text-gray-600">{doctor.specialization}</p>
        <AvailabilityBadge status={doctor.availability} />
      </div>

      {/* Appointment Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Patient Name</label>
          <input
            type="text"
            className="w-full px-3 py-2 border rounded-md"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Email</label>
          <input
            type="email"
            className="w-full px-3 py-2 border rounded-md"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Date</label>
          <input
            type="date"
            className="w-full px-3 py-2 border rounded-md"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              setTime('');
            }}
            required
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Time</label>
          {availableTimes.length > 0 ? (
            <select
              className="w-full px-3 py-2 border rounded-md"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            >
              <option value="">Select a time</option>
              {availableTimes.map((t, index) => (
                <option key={index} value={t}>
                  {t}
                </option>
              ))}
            </select>
          ) : (
            <input
              type="time"
              className="w-full px-3 py-2 border rounded-md"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            />
          )}
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Confirm Appointment
        </button>
      </form>
    </div>
  );
};

export default BookAppointment;
