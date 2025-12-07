// import React from "react";

function Footer() {
  return (
    <div className="bg-white md:mx-10 px-5 py-10">
      {/* Footer Content */}
      <div className="grid sm:grid-cols-[3fr_1fr_1fr] gap-10 lg:gap-20 my-10 text-sm">
        {/* Left Section */}
        <div>
          {/* <img className="mb-5 w-20" src={hospitalLogo} alt="Thakur Care Hospital Logo" /> */}
          <h1 className="text-2xl mb-5 font-bold text-gray-700">THAKUR CARE</h1>
          <p className="text-gray-600 leading-6">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Exercitationem unde minus sunt deserunt quaerat nulla itaque, eligendi culpa voluptates omnis cupiditate, aliquam maiores rerum. Unde et facilis quasi quis sint?
          </p>
        </div>
        {/* Center Section */}
        <div>
          <p className="text-xl font-medium mb-5">COMPANY</p>
          <ul className="flex flex-col gap-3 text-gray-600">
            <li><a href="#" className="hover:text-gray-900">Home</a></li>
            <li><a href="#" className="hover:text-gray-900">About us</a></li>
            <li><a href="#" className="hover:text-gray-900">Contact us</a></li>
            <li><a href="#" className="hover:text-gray-900">Privacy Policy</a></li>
          </ul>
        </div>
        {/* Right Section */}
        <div>
          <p className="text-xl font-medium mb-5">CONTACT US</p>
          <ul className="flex flex-col gap-3 text-gray-600">
            <li>Address: 123, abc street, xyz city, 123456</li>
            <li>Phone: 1234567890</li>
            <li>Email: shwetanshuchandwara@gmail.com</li>
          </ul>
        </div>
      </div>
      {/* Footer Bottom */}
      <div className="border-t border-gray-300 mt-10 pt-5 text-center">
        <p className="text-sm text-gray-600">
          &copy; 2024 Thakur Care - All Rights Reserved
        </p>
      </div>
    </div>
  );
}

export default Footer;
