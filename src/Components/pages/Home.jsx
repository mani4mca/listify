import React from "react";
import HeroSection from "../Hero";
import { FiArrowRight } from "react-icons/fi";
import background from "../../img/background.png";
import AboutImg from "../../img/how-it-work-img.png";
import { HiOutlineMail, HiOutlinePhone } from "react-icons/hi";


const Home = () => {
  return (
    <>
      <HeroSection />

      <section className="w-full py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <div className="flex justify-center">
            <img
              src={AboutImg}
              alt="Section"
              className="w-full max-w-md rounded-xl"
            />
          </div>

          <div className="text-center md:text-left">
            <h2 className="text-2xl py-4 font-bold">
              <span className="text-red-600">How it Works</span>
            </h2>

            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Bringing businesses & communities together.
            </h2>

            <p className="text-gray-600 text-lg py-4 leading-relaxed">
              Everything is clean, responsive and built with Tailwind CSS.
            </p>
          </div>
        </div>
      </section>



<section
  className="relative py-48 px-6 bg-center bg-cover bg-no-repeat bg-fixed"
  style={{ backgroundImage: `url(${background})` }}
>
  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/50"></div>

  {/* Content */}
  <div className="relative max-w-4xl mx-auto text-center text-white z-10 space-y-6">
    <h2 className="text-6xl font-bold">Get Business Exposure</h2>

    <p className="text-sm leading-relaxed">
      Your business deserves efficiently unleash cross-media information without cross-media value. Quickly maximize timely deliverables 
      for real-time schemas. Dramatically maintain clicks-and-mortar solutions without functional solutions.
    </p>

    {/* Centered Button with More Padding */}
    <div className="flex justify-center mt-6 ">
      <button className="bg-red-600 text-white rounded-md px-8 py-4 flex items-center gap-3 hover:bg-red-700 text-lg font-medium">
        How It Works <FiArrowRight />
      </button>
    </div>
  </div>
</section>

<section className="bg-red-50 py-8 max-w-12xl mx-auto px-32">
      <div className="flex flex-col md:flex-row items-center md:justify-between gap-6">
        {/* Left Content */}
        <div className="md:flex-1 text-left md:text-left">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Customer Support</h2>
          <p className="text-gray-700 max-w-md">
            Fusce venenatis turpis vel orci scelerisque, ut feugiat dolor rhoncus. Proin id ligula...
          </p>
        </div>

        {/* Right Content */}
        <div className="flex gap-8 items-center">
          {/* Email */}
          <div className="flex items-center gap-3">
            <div className="p-3 bg-red-100 rounded-lg text-red-600">
              <HiOutlineMail className="w-6 h-6" />
            </div>
            <span className="text-gray-900">hello@listify.com</span>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-3">
            <div className="p-3 bg-red-100 rounded-lg text-red-600">
              <HiOutlinePhone className="w-6 h-6" />
            </div>
            <span className="text-gray-900">+001789654321</span>
          </div>
        </div>
      </div>
    </section>














    </>
  );
};

export default Home;
