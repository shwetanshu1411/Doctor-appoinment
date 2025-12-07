// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import doctor1 from '../assets/doctor1.png';
// import doctor2 from '../assets/doctor2.png';
// import doctor3 from '../assets/doctor3.png';
// import doctor4 from '../assets/doctor4.png';
// import doctor5 from '../assets/doctor5.png';
// import doctor6 from '../assets/doctor6.png';
// import doctor7 from '../assets/doctor7.png';
// import doctor8 from '../assets/doctor8.png';
// import doctor9 from '../assets/doctor9.png';
// import doctor10 from '../assets/doctor10.png';

// const doctors = [
//   { id: 1, name: 'Dr. Richard James', specialization: 'General Physician', image: doctor1 },
//   { id: 2, name: 'Dr. Emily Larsen', specialization: 'Gynecologist', image: doctor2 },
//   { id: 3, name: 'Dr. Sarah Patel', specialization: 'Dermatologist', image: doctor3 },
//   { id: 4, name: 'Dr. Christopher Lee', specialization: 'Pediatrics', image: doctor4 },
//   { id: 5, name: 'Dr. Michael Davis', specialization: 'Neurologist', image: doctor5 },
//   { id: 6, name: 'Dr. Arohi Kumar', specialization: 'Gastroenterologist', image: doctor6 },
//   { id: 7, name: 'Dr. Rohan Mehta', specialization: 'Cardiologist', image: doctor7 },
//   { id: 8, name: 'Dr. Sneha Kapoor', specialization: 'Orthopedic', image: doctor8 },
//   { id: 9, name: 'Dr. Anshul Jain', specialization: 'Orthopedic', image: doctor9 },
//   { id: 10, name: 'Dr. Vikram Shah', specialization: 'Orthopedic', image: doctor10 },
// ];

// function AllDoctors() {
//   const [selectedSpecialization, setSelectedSpecialization] = useState('All');
//   const navigate = useNavigate();

//   const specializations = [
//     'All',
//     'General Physician',
//     'Gynecologist',
//     'Dermatologist',
//     'Pediatrics',
//     'Neurologist',
//     'Gastroenterologist',
//     'Cardiologist',
//     'Orthopedic',
//   ];

//   // Filter doctors based on the selected specialization
//   const filteredDoctors =
//     selectedSpecialization === 'All'
//       ? doctors
//       : doctors.filter((doctor) => doctor.specialization === selectedSpecialization);

//   const handleDoctorClick = (doctorId) => {
//     navigate(`/doctor/${doctorId}`); // Navigate to the doctor's details page using their ID
//   };

//   return (
//     <div className="flex">
//       {/* Sidebar */}
//       <div className="w-1/4 p-5 border-r">
//         <h2 className="text-xl font-bold mb-5">Filter by Specialization</h2>
//         <ul className="space-y-2">
//           {specializations.map((specialization) => (
//             <li key={specialization}>
//               <button
//                 onClick={() => setSelectedSpecialization(specialization)}
//                 className={`w-full text-left px-3 py-2 rounded ${
//                   selectedSpecialization === specialization
//                     ? 'bg-gray-700 text-white'
//                     : 'hover:bg-blue-200'
//                 }`}
//               >
//                 {specialization}
//               </button>
//             </li>
//           ))}
//         </ul>
//       </div>

//       {/* Doctor List */}
//       <div className="w-3/4 p-5">
//         <h2 className="text-2xl font-bold mb-5">All Doctors</h2>
//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
//           {filteredDoctors.map((doctor) => (
//             <div
//               key={doctor.id}
//               className="p-4 border rounded shadow-md cursor-pointer hover:shadow-lg"
//               onClick={() => handleDoctorClick(doctor.id)} // Use doctor's ID for navigation
//             >
//               <img
//                 src={doctor.image}
//                 alt={doctor.name}
//                 className="w-full h-40 object-cover rounded mb-3"
//               />
//               <h3 className="text-xl font-semibold">{doctor.name}</h3>
//               <p className="text-gray-600">{doctor.specialization}</p>
//             </div>
//           ))}
//         </div>
//         {filteredDoctors.length === 0 && (
//           <p className="text-gray-500 mt-5">No doctors found for the selected specialization.</p>
//         )}
//       </div>
//     </div>
//   );
// }

// export default AllDoctors;


import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function AllDoctors() {
  const [selectedSpecialization, setSelectedSpecialization] = useState('All');
  const [doctors, setDoctors] = useState([]); // All doctors from database
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch doctors from backend when page loads
  useEffect(() => {
    fetch("http://localhost:5000/api/admin/doctors")
      .then((res) => res.json())
      .then((data) => {
        setDoctors(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching doctors:", err);
        setLoading(false);
      });
  }, []);

  // Get unique specializations from doctors
  const specializations = ['All', ...new Set(doctors.map(doc => doc.specialization))];

  // Apply filter
  const filteredDoctors =
    selectedSpecialization === 'All'
      ? doctors
      : doctors.filter((doctor) => doctor.specialization === selectedSpecialization);

  const handleDoctorClick = (doctorId) => {
    navigate(`/doctor/${doctorId}`); // Navigate to doctor detail page
  };

  if (loading) {
    return <div className="text-center py-10">Loading doctors...</div>;
  }

  return (
    <div className="flex">
      {/* Sidebar */}
      <div className="w-1/4 p-5 border-r">
        <h2 className="text-xl font-bold mb-5">Filter by Specialization</h2>
        <ul className="space-y-2">
          {specializations.map((specialization) => (
            <li key={specialization}>
              <button
                onClick={() => setSelectedSpecialization(specialization)}
                className={`w-full text-left px-3 py-2 rounded ${
                  selectedSpecialization === specialization
                    ? 'bg-gray-700 text-white'
                    : 'hover:bg-blue-200'
                }`}
              >
                {specialization}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Doctor List */}
      <div className="w-3/4 p-5">
        <h2 className="text-2xl font-bold mb-5">All Doctors</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredDoctors.map((doctor) => (
            <div
              key={doctor._id}
              className="p-4 border rounded shadow-md cursor-pointer hover:shadow-lg"
              onClick={() => handleDoctorClick(doctor._id)}
            >
              <img
                src={`http://localhost:5000${doctor.photo}`}
                alt={doctor.name}
                className="w-full h-40 object-cover rounded mb-3"
              />
              <h3 className="text-xl font-semibold">{doctor.name}</h3>
              <p className="text-gray-600">{doctor.specialization}</p>
              <p className="text-sm text-gray-500">{doctor.experience} Years Experience</p>
              <p className="text-sm text-gray-500">{doctor.contact}</p>
            </div>
          ))}
        </div>
        {filteredDoctors.length === 0 && (
          <p className="text-gray-500 mt-5">No doctors found for the selected specialization.</p>
        )}
      </div>
    </div>
  );
}

export default AllDoctors;
