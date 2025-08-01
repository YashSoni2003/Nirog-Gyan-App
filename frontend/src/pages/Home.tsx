// import { useEffect, useState } from 'react'
// import { Doctor } from '../types/Doctor'
// import DoctorCard from '../components/DoctorCard'
// import doctorsData from '../data/doctors.json'

// const Home = () => {
//   const [doctors, setDoctors] = useState<Doctor[]>([])
//   const [search, setSearch] = useState('')

//   useEffect(() => {
//     setDoctors(doctorsData as Doctor[])
//   }, [])

//   const filteredDoctors = doctors.filter(
//     (doc) =>
//       doc.name.toLowerCase().includes(search.toLowerCase()) ||
//       doc.specialization.toLowerCase().includes(search.toLowerCase())
//   )

//   return (
//     <div className="max-w-6xl mx-auto p-6">
//       <h1 className="text-3xl font-bold text-center mb-6">Find a Doctor</h1>
//       <input
//         type="text"
//         placeholder="Search by name or specialization"
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         className="w-full mb-6 px-4 py-2 border rounded-md shadow-sm"
//       />
//       <div className="flex flex-wrap justify-center gap-6">
//         {filteredDoctors.map((doctor) => (
//           <DoctorCard key={doctor.id} doctor={doctor} />
//         ))}
//       </div>
//     </div>
//   )
// }

// export default Home
import { useState } from 'react'
import SearchBar from '../components/SearchBar'
import DoctorList from '../components/DoctorList'
import { useDoctors } from '../context/DoctorsContext'

const Home = () => {
  const { doctors } = useDoctors()
  const [searchTerm, setSearchTerm] = useState('')

  const filteredDoctors = doctors.filter(
    (doc) =>
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.specialization.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="pt-20 px-4">
      <h1 className="text-3xl font-bold text-center mb-4">Find a Doctor</h1>
      <div className="max-w-xl mx-auto">
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
      </div>

      {/* <h2 className="text-2xl font-semibold text-center my-6">Our Doctors</h2> */}

      {filteredDoctors.length > 0 ? (
        <DoctorList doctors={filteredDoctors} />
      ) : (
        <p className="text-center text-gray-500 mt-10">No doctors found.</p>
      )}
    </div>
  )
}

export default Home


