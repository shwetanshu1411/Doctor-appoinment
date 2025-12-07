import aboutimage from "../assets/aboutimage.png";

function AboutUs() {
  return (
    <div className="max-w-6xl mx-auto p-10">
      <div className="flex flex-wrap items-center">
        {/* Left Section: Image */}
        <div className="w-full md:w-1/2 p-5">
          <img
            src={aboutimage}
            alt="Doctors"
            className="rounded-lg shadow-lg w-full h-auto"
          />
        </div>
        {/* Right Section: Text */}
        <div className="w-full md:w-1/2 p-5">
          <h2 className="text-2xl font-bold mb-5">ABOUT US</h2>
          <p className="text-gray-700 mb-4">
            Welcome to Prescripto, your trusted partner in managing your
            healthcare needs conveniently and efficiently. At Prescripto, we
            understand the challenges individuals face when it comes to
            scheduling doctor appointments and managing their health records.
          </p>
          <p className="text-gray-700 mb-4">
            Prescripto is committed to excellence in healthcare technology. We
            continuously strive to enhance our platform, integrating the latest
            advancements to improve user experience and deliver superior
            service. Whether you are booking your first appointment or managing
            ongoing care, Prescripto is here to support you every step of the
            way.
          </p>
          <h3 className="text-2xl font-bold mb-3">Our Vision</h3>
          <p className="text-gray-700">
            Our vision at Prescripto is to create a seamless healthcare
            experience for every user. We aim to bridge the gap between patients
            and healthcare providers, making it easier for you to access the
            care you need when you need it.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
