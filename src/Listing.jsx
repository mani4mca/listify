import React, { useState } from "react";
import { FaUser, FaEnvelope, FaPhone, FaLock } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import background from "./assets/background.png";

const RegistrationForm = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted Data:", user);
  };

  return (
    <div>
      {/* TOP HERO SECTION */}

      <div
        className="relative py-48 px-6 bg-center bg-cover bg-no-repeat bg-fixed"
        style={{ backgroundImage: `url(${background})` }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50 pointer-events-none"></div>

        {/* Content */}
        <div className="relative max-w-4xl mx-auto text-center text-white z-10 space-y-6">
          <h2 className="text-6xl font-bold">Get Business Exposure</h2>
          <p className="text-sm leading-relaxed">
            Your business deserves efficiently unleash cross-media information
            without cross-media value. Quickly maximize timely deliverables for
            real-time schemas. Dramatically maintain clicks-and-mortar solutions
            without functional solutions.
          </p>
          <div className="flex justify-center mt-6">
            <button className="bg-red-600 text-white rounded-md px-8 py-4 flex items-center gap-3 hover:bg-red-700 text-lg font-medium">
              How It Works <FiArrowRight />
            </button>
          </div>
        </div>
      </div>

      {/* REGISTRATION FORM SECTION */}
      <div className="py-32 flex items-center justify-center bg-gradient-to-br from-pink-100 to-yellow-100 p-5">
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md"
        >
          <h2 className="text-2xl font-bold text-center mb-6 text-gray-700">
            Registration Form
          </h2>

          {/* Name */}
          <div className="flex items-center border p-2 mb-4 rounded-md">
            <FaUser className="text-gray-500 mr-2" />
            <input
              type="text"
              name="name"
              placeholder="Enter Name"
              value={user.name}
              onChange={handleChange}
              className="w-full outline-none"
            />
          </div>

          {/* Email */}
          <div className="flex items-center border p-2 mb-4 rounded-md">
            <FaEnvelope className="text-gray-500 mr-2" />
            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={user.email}
              onChange={handleChange}
              className="w-full outline-none"
            />
          </div>

          {/* Phone */}
          <div className="flex items-center border p-2 mb-4 rounded-md">
            <FaPhone className="text-gray-500 mr-2" />
            <input
              type="tel"
              name="phone"
              placeholder="Enter Phone Number"
              value={user.phone}
              onChange={handleChange}
              className="w-full outline-none"
            />
          </div>

          {/* Password */}
          <div className="flex items-center border p-2 mb-6 rounded-md">
            <FaLock className="text-gray-500 mr-2" />
            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              value={user.password}
              onChange={handleChange}
              className="w-full outline-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-pink-500 hover:bg-pink-600 text-white py-2 rounded-md font-semibold transition"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegistrationForm;
