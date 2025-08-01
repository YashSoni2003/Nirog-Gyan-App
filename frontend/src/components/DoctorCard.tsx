// import { Doctor } from '../types/Doctor'
// import { Link } from 'react-router-dom'

// type Props = {
//   doctor: Doctor
// }

// const DoctorCard = ({ doctor }: Props) => {
//   return (
//     <div className="bg-white rounded-xl shadow-md p-4 w-full sm:w-80">
//       <img
//         src={doctor.image}
//         alt={doctor.name}
//         className="w-24 h-24 rounded-full mx-auto object-cover"
//       />
//       <h2 className="text-xl font-semibold text-center mt-4">{doctor.name}</h2>
//       <p className="text-sm text-center text-gray-600">{doctor.specialization}</p>
//       <p
//         className={`text-center mt-2 font-medium ${
//           doctor.availability === 'Available Today'
//             ? 'text-green-500'
//             : doctor.availability === 'Fully Booked'
//             ? 'text-red-500'
//             : 'text-yellow-500'
//         }`}
//       >
//         {doctor.availability}
//       </p>
//       <Link
//         to={`/doctor/${doctor.id}`}
//         className="block mt-4 text-center text-blue-600 hover:underline"
//       >
//         View Profile
//       </Link>
//     </div>
//   )
// }

// export default DoctorCard
import { Doctor } from '../types/Doctor'
import { Link } from 'react-router-dom'

// Dynamically require image from assets folder
const getImagePath = (image: string) => {
  try {
    return require(`../assets/${image}`)
  } catch {
    return '' // fallback if image not found
  }
}

type Props = {
  doctor: Doctor
}

const DoctorCard = ({ doctor }: Props) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-4 w-full sm:w-80 text-center">
      <img
        src={getImagePath(doctor.image)}
        alt={doctor.name}
        className="w-24 h-24 rounded-full mx-auto object-cover border-2 border-gray-300"
      />
      <h2 className="text-xl font-semibold mt-4">{doctor.name}</h2>
      <p className="text-sm text-gray-600 dark:text-gray-300">{doctor.specialization}</p>
      <p
        className={`mt-2 font-medium ${
          doctor.availability === 'Available Today'
            ? 'text-green-500'
            : doctor.availability === 'Fully Booked'
            ? 'text-red-500'
            : 'text-yellow-500'
        }`}
      >
        {doctor.availability}
      </p>
      <Link
        to={`/doctor/${doctor.id}`}
        className="block mt-4 text-blue-600 hover:underline"
      >
        View Profile
      </Link>
    </div>
  )
}

export default DoctorCard

