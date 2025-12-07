import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const TopDoctorsComponent = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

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

  if (loading) {
    return <div className="text-center py-10">Loading doctors...</div>;
  }

  return (
    <div className="px-8 py-6 bg-gray-50">
      <h1 className="text-3xl font-semibold text-center text-gray-800">
        Top Doctors to Book
      </h1>
      <p className="mt-2 text-center text-gray-600">
        Simply browse through our extensive list of trusted doctors.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
        {doctors.slice(0, 10).map((doctor) => (
          <div
            onClick={() => navigate(`/doctor/${doctor._id}`)}
            key={doctor._id}
            className="bg-white shadow-md rounded-lg p-4 flex flex-col items-center overflow-hidden cursor-pointer hover:-translate-y-2 transition-all duration-500"
          >
            <img
              src={`http://localhost:5000${doctor.photo}`}
              alt={doctor.name}
              className="w-24 h-24 rounded-full mb-4"
            />
            <div className="text-center">
              <p className="text-green-500 font-semibold text-sm">
                Available
              </p>
              <p className="text-lg font-medium text-gray-800 mt-1">
                {doctor.name}
              </p>
              <p className="text-gray-600">{doctor.specialization}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-8">
        <button
          onClick={() => {
            navigate("/doctors");
            scrollTo(0, 0);
          }}
          className="px-6 py-2 text-white bg-gray-600 hover:bg-gray-700 rounded-lg"
        >
          More
        </button>
      </div>
    </div>
  );
};



export default TopDoctorsComponent;
