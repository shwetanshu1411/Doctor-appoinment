import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function DoctorDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSlot, setSelectedSlot] = useState(null);

  useEffect(() => {
    // Fetch doctor details
    fetch(`http://localhost:5000/api/admin/doctors/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setDoctor(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching doctor:", err);
        setLoading(false);
      });

    // Fetch available slots for this doctor
    fetch(`http://localhost:5000/api/slots?doctorId=${id}`)
      .then((res) => res.json())
      .then((data) => {
        setSlots(data.filter(slot => slot.status === 'available'));
      })
      .catch((err) => console.error("Error fetching slots:", err));
  }, [id]);

  const handleBookSlot = async () => {
    if (!selectedSlot) {
      alert("Please select a slot");
      return;
    }

    try {
      const res = await fetch(`http://localhost:5000/api/slots/book/${selectedSlot._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: 'user123' }) // Replace with actual user ID
      });

      if (res.ok) {
        alert("Slot booked successfully!");
        navigate('/myappointments'); // Redirect to appointments page
      } else {
        alert("Failed to book slot");
      }
    } catch (err) {
      console.error("Error booking slot:", err);
      alert("Error booking slot");
    }
  };

  if (loading) {
    return <div className="text-center py-10">Loading doctor details...</div>;
  }

  if (!doctor) {
    return <div className="text-center py-10">Doctor not found</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Doctor Details */}
      <div className="bg-white shadow-lg rounded-lg p-6 mb-8">
        <div className="flex items-center space-x-6">
          <img
            src={`http://localhost:5000${doctor.photo}`}
            alt={doctor.name}
            className="w-32 h-32 rounded-full object-cover"
          />
          <div>
            <h1 className="text-3xl font-bold text-gray-800">{doctor.name}</h1>
            <p className="text-xl text-blue-600">{doctor.specialization}</p>
            <p className="text-gray-600">{doctor.experience} Years Experience</p>
            <p className="text-gray-600">{doctor.contact}</p>
          </div>
        </div>
      </div>

      {/* Available Slots */}
      <div className="bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4">Available Slots</h2>
        {slots.length === 0 ? (
          <p className="text-gray-500">No slots available</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {slots.map((slot) => (
              <div
                key={slot._id}
                className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                  selectedSlot?._id === slot._id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-300'
                }`}
                onClick={() => setSelectedSlot(slot)}
              >
                <p className="font-semibold">{new Date(slot.date).toDateString()}</p>
                <p className="text-gray-600">{slot.time}</p>
                <p className="text-green-600 text-sm">Available</p>
              </div>
            ))}
          </div>
        )}

        {slots.length > 0 && (
          <div className="mt-6">
            <button
              onClick={handleBookSlot}
              disabled={!selectedSlot}
              className={`px-6 py-3 rounded-lg font-semibold ${
                selectedSlot
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Book Selected Slot
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default DoctorDetail;
