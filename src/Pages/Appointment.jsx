// import { useParams } from 'react-router-dom';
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
//   { id: 1, name: 'Dr. Richard James', specialization: 'General Physician', image: doctor1, fee: 50, experience: 4 },
//     { id: 2, name: 'Dr. Emily Larsen', specialization: 'Gynecologist', image: doctor2, fee: 60, experience: 5 },
//      { id: 3, name: 'Dr. Sarah Patel', specialization: 'Dermatologist', image: doctor3, fee: 50, experience: 6 },
//       { id: 4, name: 'Dr. Christopher Lee', specialization: 'Pediatrics', image: doctor4,fee: 50, experience: 6 },
//         { id: 5, name: 'Dr. Michael Davis', specialization: 'Neurologist', image: doctor5,fee: 70, experience: 10 },
//         { id: 6, name: 'Dr. Arohi Kumar', specialization: 'Gastroenterologist', image: doctor6,fee:50,experience:5},
//        { id: 7, name: 'Dr. Rohan Mehta', specialization: 'Cardiologist', image: doctor7, fees: 60, experience: 6 },
//         { id: 8, name: 'Dr. Sneha Kapoor', specialization: 'Orthopedic', image: doctor8,fee: 40, experience: 8 },
//         { id: 9, name: 'Dr. Anshul Jain', specialization: 'Orthopedic', image: doctor9 ,fee: 40, experience: 8},
//         { id: 10, name: 'Dr. Vikram Shah', specialization: 'Orthopedic', image: doctor10 ,fee: 40, experience: 8},
//   // Add other doctors...
// ];

// function Appointment() {
//   const { id } = useParams();
//   const doctor = doctors.find((doc) => doc.id === parseInt(id));

//   if (!doctor) {
//     return <p>Doctor not found.</p>;
//   }

//   return (
//     <div className="max-w-4xl mx-auto p-5">
//       <div className="flex items-center gap-5">
//         <img src={doctor.image} alt={doctor.name} className="w-48 h-48 rounded-full" />
//         <div>
//           <h1 className="text-3xl font-bold">{doctor.name}</h1>
//           <p className="text-gray-600">{doctor.specialization}</p>
//           <p className="text-gray-500">Experience: {doctor.experience} Years</p>
//           <p className="text-gray-500">Appointment fee: ${doctor.fee}</p>
//         </div>
//       </div>
//       <div className="mt-5">
//         <h2 className="text-2xl font-bold mb-3">About</h2>
//         <p className="text-gray-700">
//           Dr. {doctor.name.split(' ')[1]} has a strong commitment to delivering comprehensive
//           medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.
//         </p>
//       </div>
//       <div className="mt-5">
//         <h2 className="text-2xl font-bold mb-3">Booking slots</h2>
//         <div className="flex flex-wrap gap-2">
//           {['10:00 am', '11:30 am', '12:00 pm', '12:30 pm', '01:00 pm'].map((slot) => (
//             <button
//               key={slot}
//               className="px-4 py-2 rounded bg-blue-100 hover:bg-blue-200 text-gray-600"
//             >
//               {slot}
//             </button>
//           ))}
//         </div>
//         <button className="mt-5 px-5 py-2 bg-gray-600 text-white rounded">
//           Book an appointment
//         </button>
//       </div>
//     </div>
//   );
// }

// export default Appointment;



import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import doctor1 from "../assets/doctor1.png";
import doctor2 from "../assets/doctor2.png";
import doctor3 from "../assets/doctor3.png";
import doctor4 from "../assets/doctor4.png";
import doctor5 from "../assets/doctor5.png";
import doctor6 from "../assets/doctor6.png";
import doctor7 from "../assets/doctor7.png";
import doctor8 from "../assets/doctor8.png";
import doctor9 from "../assets/doctor9.png";
import doctor10 from "../assets/doctor10.png";

const doctors = [
  { id: 1, name: "Dr. Richard James", specialization: "General Physician", image: doctor1, fee: 50, experience: 4 },
  { id: 2, name: "Dr. Emily Larsen", specialization: "Gynecologist", image: doctor2, fee: 60, experience: 5 },
  { id: 3, name: "Dr. Sarah Patel", specialization: "Dermatologist", image: doctor3, fee: 50, experience: 6 },
  { id: 4, name: "Dr. Christopher Lee", specialization: "Pediatrics", image: doctor4, fee: 50, experience: 6 },
  { id: 5, name: "Dr. Michael Davis", specialization: "Neurologist", image: doctor5, fee: 70, experience: 10 },
  { id: 6, name: "Dr. Arohi Kumar", specialization: "Gastroenterologist", image: doctor6, fee: 50, experience: 5 },
  { id: 7, name: "Dr. Rohan Mehta", specialization: "Cardiologist", image: doctor7, fee: 60, experience: 6 },
  { id: 8, name: "Dr. Sneha Kapoor", specialization: "Orthopedic", image: doctor8, fee: 40, experience: 8 },
  { id: 9, name: "Dr. Anshul Jain", specialization: "Orthopedic", image: doctor9, fee: 40, experience: 8 },
  { id: 10, name: "Dr. Vikram Shah", specialization: "Orthopedic", image: doctor10, fee: 40, experience: 8 },
];

function Appointment() {
  const { id } = useParams();
  const doctor = doctors.find((doc) => doc.id === parseInt(id));

  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch slots from backend
  useEffect(() => {
    if (!doctor) return;

    const fetchSlots = async () => {
      try {
        setLoading(true);
        const today = new Date().toISOString().split("T")[0]; // e.g., 2025-09-03
        const res = await fetch(`http://localhost:5000/api/slots/${doctor.id}/${today}`);
        const data = await res.json();
        setSlots(data);
      } catch (err) {
        console.error("Error fetching slots:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSlots();
  }, [doctor]);

  const handleBook = async () => {
    if (!selectedSlot) return alert("Please select a slot!");

    try {
      const res = await fetch(`http://localhost:5000/api/slots/book/${selectedSlot._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
      });

      const data = await res.json();
      if (res.ok) {
        alert("Appointment booked successfully!");
        setSlots((prev) =>
          prev.map((s) => (s._id === selectedSlot._id ? { ...s, status: "booked" } : s))
        );
        setSelectedSlot(null);
      } else {
        alert(data.error || "Failed to book slot");
      }
    } catch (err) {
      console.error("Error booking slot:", err);
    }
  };

  if (!doctor) return <p>Doctor not found.</p>;

  return (
    <div className="max-w-4xl mx-auto p-5">
      <div className="flex items-center gap-5">
        <img src={doctor.image} alt={doctor.name} className="w-48 h-48 rounded-full" />
        <div>
          <h1 className="text-3xl font-bold">{doctor.name}</h1>
          <p className="text-gray-600">{doctor.specialization}</p>
          <p className="text-gray-500">Experience: {doctor.experience} Years</p>
          <p className="text-gray-500">Appointment fee: ${doctor.fee}</p>
        </div>
      </div>

      <div className="mt-5">
        <h2 className="text-2xl font-bold mb-3">Booking slots</h2>

        {loading ? (
          <p>Loading slots...</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {slots.length === 0 ? (
              <p>No slots available today.</p>
            ) : (
              slots.map((slot) => (
                <button
                  key={slot._id}
                  disabled={slot.status === "booked"}
                  onClick={() => setSelectedSlot(slot)}
                  className={`px-4 py-2 rounded ${
                    slot.status === "booked"
                      ? "bg-red-200 text-gray-500 cursor-not-allowed"
                      : selectedSlot?._id === slot._id
                      ? "bg-blue-600 text-white"
                      : "bg-blue-100 hover:bg-blue-200 text-gray-600"
                  }`}
                >
                  {slot.time}
                </button>
              ))
            )}
          </div>
        )}

        <button
          onClick={handleBook}
          className="mt-5 px-5 py-2 bg-gray-600 text-white rounded disabled:opacity-50"
          disabled={!selectedSlot}
        >
          Book an appointment
        </button>
      </div>
    </div>
  );
}

export default Appointment;
