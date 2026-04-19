"use client";

import { motion } from "framer-motion";

export const Contact = () => {
  return (
    <section
      id="contact"
      className="flex flex-col items-center justify-center py-20 px-6"
    >
      {/* Heading */}
      <h1 className="text-4xl md:text-5xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
        Contact Me
      </h1>

      {/* Subtext */}
      <p className="text-gray-400 mt-4 text-center max-w-xl">
        Feel free to reach out for collaborations, opportunities, or tech discussions.
      </p>

      {/* Contact Cards */}
      <div className="mt-12 w-full flex justify-center">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          
          {/* Email Card */}
          <div className="bg-[#0f0f1a] border border-[#2A0E61] p-6 rounded-xl text-center w-[280px] hover:scale-105 transition-transform duration-300">
            <h2 className="text-white text-lg font-semibold">Email</h2>
            <p className="text-gray-400 mt-2 break-words">
              ragavendrankannan2004@gmail.com
            </p>
          </div>

          {/* Phone Card */}
          <div className="bg-[#0f0f1a] border border-[#2A0E61] p-6 rounded-xl text-center w-[280px] hover:scale-105 transition-transform duration-300">
            <h2 className="text-white text-lg font-semibold">Phone</h2>
            <p className="text-gray-400 mt-2">
              +91 7200189526
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};