import { useEffect, useState } from "react";

export default function DoctorList() {
  const [doctors, setDoctors] = useState([]);
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    specialization: "",
    experience: "",
    contact: "",
    photo: null,
  });
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = () => {
    fetch("http://localhost:5000/api/admin/doctors")
      .then((res) => res.json())
      .then((data) => setDoctors(data))
      .catch((err) => console.error(err));
  };

  const handleEdit = (doctor) => {
    setEditingDoctor(doctor._id);
    setEditForm({
      name: doctor.name,
      specialization: doctor.specialization,
      experience: doctor.experience,
      contact: doctor.contact,
      photo: null,
    });
    setPreview(`http://localhost:5000${doctor.photo}`);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleEditPhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setEditForm((prev) => ({ ...prev, photo: file }));
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("name", editForm.name);
    data.append("specialization", editForm.specialization);
    data.append("experience", editForm.experience);
    data.append("contact", editForm.contact);
    if (editForm.photo) {
      data.append("photo", editForm.photo);
    }

    try {
      const res = await fetch(`http://localhost:5000/api/admin/doctors/${editingDoctor}`, {
        method: "PUT",
        body: data,
      });
      if (res.ok) {
        alert("Doctor updated successfully!");
        setEditingDoctor(null);
        setPreview(null);
        fetchDoctors();
      } else {
        alert("Error updating doctor");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this doctor?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/admin/doctors/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        alert("Doctor deleted successfully!");
        fetchDoctors();
      } else {
        alert("Error deleting doctor");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
        🩺 Doctors Directory
      </h2>

      {/* Edit Modal */}
      {editingDoctor && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-lg max-w-md w-full">
            <h3 className="text-xl font-semibold mb-4">Edit Doctor</h3>
            <form onSubmit={handleUpdate}>
              <input
                type="text"
                name="name"
                placeholder="Doctor Name"
                value={editForm.name}
                onChange={handleEditChange}
                className="w-full mb-3 p-2 border rounded"
                required
              />
              <input
                type="text"
                name="specialization"
                placeholder="Specialization"
                value={editForm.specialization}
                onChange={handleEditChange}
                className="w-full mb-3 p-2 border rounded"
                required
              />
              <input
                type="number"
                name="experience"
                placeholder="Experience (years)"
                value={editForm.experience}
                onChange={handleEditChange}
                className="w-full mb-3 p-2 border rounded"
                required
              />
              <input
                type="text"
                name="contact"
                placeholder="Contact Info"
                value={editForm.contact}
                onChange={handleEditChange}
                className="w-full mb-3 p-2 border rounded"
                required
              />
              <input
                type="file"
                accept="image/*"
                onChange={handleEditPhotoChange}
                className="mb-3"
              />
              {preview && (
                <img
                  src={preview}
                  alt="Preview"
                  className="mb-3 w-32 h-32 object-cover rounded border"
                />
              )}
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  Update
                </button>
                <button
                  type="button"
                  onClick={() => setEditingDoctor(null)}
                  className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Grid of doctors */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {doctors.map((doc) => (
          <div
            key={doc._id}
            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition p-5 flex flex-col items-center text-center"
          >
            {/* Doctor photo */}
            <img
              src={`http://localhost:5000${doc.photo}`}
              alt={doc.name}
              className="w-24 h-24 object-cover rounded-full border-4 border-blue-100 mb-4"
            />

            {/* Doctor name */}
            <h3 className="text-lg font-semibold text-gray-800">
              {doc.name}
            </h3>

            {/* Specialization */}
            <p className="text-blue-600 font-medium">{doc.specialization}</p>

            {/* Experience */}
            <p className="text-gray-500 text-sm">
              {doc.experience} Years Experience
            </p>

            {/* Contact */}
            <p className="text-gray-600 mt-2">{doc.contact}</p>

            {/* Action buttons */}
            <div className="flex gap-3 mt-4">
              <button
                onClick={() => handleEdit(doc)}
                className="px-4 py-1 text-sm bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(doc._id)}
                className="px-4 py-1 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
