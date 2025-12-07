// admin/pages/ManageSlots.jsx
import { useState, useEffect } from "react";
import axios from "axios";

function ManageSlots() {
  const [slots, setSlots] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  // Fetch all slots
  useEffect(() => {
    axios.get("http://localhost:5000/api/slots")
      .then((res) => setSlots(res.data))
      .catch((err) => console.error(err));

    axios.get("http://localhost:5000/api/admin/doctors")
      .then((res) => setDoctors(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Add new slot
  const handleAddSlot = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/slots", {
        doctorId,
        date,
        time,
      });
      setSlots([...slots, res.data]);
      setDoctorId("");
      setDate("");
      setTime("");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Manage Slots</h2>

      {/* Add Slot Form */}
      <form onSubmit={handleAddSlot} className="space-y-4 bg-white shadow-md p-4 rounded-lg">
        <select
          value={doctorId}
          onChange={(e) => setDoctorId(e.target.value)}
          className="border p-2 rounded w-full"
          required
        >
          <option value="">Select Doctor</option>
          {doctors.map((doc) => (
            <option key={doc._id} value={doc._id}>
              {doc.name} - {doc.specialization}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border p-2 rounded w-full"
          required
        />

        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="border p-2 rounded w-full"
          required
        />

        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
          Add Slot
        </button>
      </form>

      {/* Slot List */}
      <div className="mt-6">
        <h3 className="text-xl font-semibold mb-2">All Slots</h3>
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th className="border px-4 py-2">Doctor</th>
              <th className="border px-4 py-2">Date</th>
              <th className="border px-4 py-2">Time</th>
            </tr>
          </thead>
          <tbody>
            {slots.map((slot) => (
              <tr key={slot._id}>
                <td className="border px-4 py-2">
                  {slot.doctorId?.name} ({slot.doctorId?.specialization})
                </td>
                <td className="border px-4 py-2">{slot.date}</td>
                <td className="border px-4 py-2">{slot.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ManageSlots;
