
import contactimage from '../assets/contactimage.png'; // Replace with your image path

function Contact() {
  return (
    <div className="max-w-6xl mx-auto p-10">
      <div className="flex flex-wrap items-center">
        {/* Left Section: Image */}
        <div className="w-full md:w-1/2 p-5">
          <img
            src={contactimage}
            alt="Doctor Consultation"
            className="rounded-lg shadow-lg w-full h-auto"
          />
        </div>
        {/* Right Section: Text */}
        <div className="w-full md:w-1/2 p-5">
          <h2 className="text-2xl font-bold mb-5">CONTACT US</h2>
          <div className="mb-8">
            <h3 className="text-1xl font-semibold mb-3">OUR OFFICE</h3>
            <p className="text-gray-700 mb-2">00000 Willms Station</p>
            <p className="text-gray-700 mb-2">Suite 000, Chandwara, India</p>
            <p className="text-gray-700 mb-2">Tel: (000) 000-0000</p>
            <p className="text-gray-700">Email: shwetanshuchandwara@gmail.com</p>
          </div>
          <div>
            <h3 className="text-2xl font-semibold mb-3">CAREERS AT THAKUR CARE</h3>
            <p className="text-gray-700 mb-4">
              Learn more about our teams and job openings.
            </p>
            <button className="bg-transparent text-gray-600 font-semibold py-2 px-4 border border-gray-600 rounded hover:bg-gary-600 hover:text-white transition">
              Explore Jobs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
