// import { Doctor } from '../types/Doctor';
import DoctorCard from './DoctorCard';
import { Doctor } from '../types/Doctor';

type Props = {
  doctors: Doctor[];
};

const DoctorList = ({ doctors }: Props) => {
  return (
    <section className="py-6 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Our Doctors
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default DoctorList;
