import { useState } from "react";

const DoctorForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    specialization: "",
    experience: "",
    contact: "",
    photo: null,
  });
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = ({ target: { name, value } }) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhotoChange = ({ target }) => {
    const file = target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, photo: file }));

      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.photo) {
      alert("Please select a doctor image");
      return;
    }

    const data = new FormData();
    data.append("name", formData.name);
    data.append("specialization", formData.specialization);
    data.append("experience", formData.experience);
    data.append("contact", formData.contact);
    data.append("photo", formData.photo); // ✅ FIXED

    try {
      setLoading(true);
      const res = await fetch(
        `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/admin/doctors`,
        {
          method: "POST",
          body: data,
        }
      );

      const result = await res.json();
      if (res.ok) {
        alert("Doctor added successfully!");
        setFormData({ name: "", specialization: "", experience: "", contact: "", photo: null });
        setPreview(null);
      } else {
        alert(result.error || "Error adding doctor");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md mb-6 max-w-md mx-auto">
      <h3 className="text-xl font-semibold mb-4">Add Doctor</h3>

      <input
        type="text"
        name="name"
        placeholder="Doctor Name"
        value={formData.name}
        onChange={handleChange}
        className="w-full mb-3 p-2 border rounded"
        required
      />

      <input
        type="text"
        name="specialization"
        placeholder="Specialization"
        value={formData.specialization}
        onChange={handleChange}
        className="w-full mb-3 p-2 border rounded"
        required
      />

      <input
        type="number"
        name="experience"
        placeholder="Experience (years)"
        value={formData.experience}
        onChange={handleChange}
        className="w-full mb-3 p-2 border rounded"
        required
      />

      <input
        type="text"
        name="contact"
        placeholder="Contact Info"
        value={formData.contact}
        onChange={handleChange}
        className="w-full mb-3 p-2 border rounded"
        required
      />

      <input
        type="file"
        accept="image/*"
        onChange={handlePhotoChange}
        className="mb-3"
        required
      />

      {preview && (
        <img
          src={preview}
          alt="Doctor Preview"
          className="mb-3 w-32 h-32 object-cover rounded border"
        />
      )}

      <button
        type="submit"
        disabled={loading}
        className={`bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 ${
          loading && "opacity-50 cursor-not-allowed"
        }`}
      >
        {loading ? "Saving..." : "Save Doctor"}
      </button>
    </form>
  );
};

export default DoctorForm;
