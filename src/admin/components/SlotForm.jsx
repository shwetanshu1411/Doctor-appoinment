import { useState, useEffect } from "react";

const SlotForm = () => {
  const [formData, setFormData] = useState({
    doctorId: "",
    date: "",
    time: "",
  });
  const [loading, setLoading] = useState(false);
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/admin/doctors")
      .then((res) => res.json())
      .then((data) => setDoctors(data))
      .catch((err) => console.error(err));
  }, []);

  const handleChange = ({ target: { name, value } }) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const res = await fetch(
        `${import.meta.env.VITE_API_URL || ""}/api/slots`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      const result = await res.json();
      if (res.ok) {
        alert("Slot added successfully!");
        setFormData({ doctorId: "", date: "", time: "" });
      } else {
        alert(result.error || "Error adding slot");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded shadow-md mb-6"
    >
      <h3 className="text-xl font-semibold mb-4">Add Slot</h3>

      <select
        name="doctorId"
        value={formData.doctorId}
        onChange={handleChange}
        className="w-full mb-3 p-2 border rounded"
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
        name="date"
        value={formData.date}
        onChange={handleChange}
        className="w-full mb-3 p-2 border rounded"
        required
      />

      <input
        type="time"
        name="time"
        value={formData.time}
        onChange={handleChange}
        className="w-full mb-3 p-2 border rounded"
        required
      />

      <button
        type="submit"
        disabled={loading}
        className={`bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 ${
          loading && "opacity-50 cursor-not-allowed"
        }`}
      >
        {loading ? "Saving..." : "Save Slot"}
      </button>
    </form>
  );
};

export default SlotForm;
