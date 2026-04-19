"use client";

import { motion } from "framer-motion";
import { slideInFromLeft, slideInFromRight } from "@/lib/motion";

export const About = () => {
  return (
    <section
      id="about-me"
      className="flex flex-col md:flex-row items-center justify-center gap-10 px-10 py-20"
    >
      {/* Left Content */}
      <motion.div
        variants={slideInFromLeft(0.5)}
        initial="hidden"
        animate="visible"
        className="flex flex-col gap-6 max-w-[600px]"
      >
        <h1 className="text-4xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
          About Me
        </h1>

        <p className="text-gray-300 text-lg leading-relaxed">
          I am a passionate Computer Science graduate with a strong interest in
          full stack development, UI/UX design, and AI-based solutions. I enjoy
          building scalable and user-friendly applications that solve real-world
          problems.
        </p>

        <p className="text-gray-400">
          I have experience working with technologies like Java, Python, SQL,
          and modern web tools. I have also worked on machine learning projects
          involving CNN and GAN models, focusing on security and performance.
        </p>

        <p className="text-gray-400">
          I am always eager to learn new technologies, improve my problem-solving
          skills, and contribute to impactful software solutions.
        </p>
      </motion.div>

      {/* Right Side (Highlights) */}
      <motion.div
        variants={slideInFromRight(0.8)}
        initial="hidden"
        animate="visible"
        className="flex flex-col gap-5 text-gray-300"
      >
        <div className="bg-[#0f0f1a] p-5 rounded-xl border border-[#2A0E61]">
          🎓 B.E. Computer Science  
          <br /> P.A. College of Engineering and Technology
        </div>

        <div className="bg-[#0f0f1a] p-5 rounded-xl border border-[#2A0E61]">
          🏆 First Prize – Karpagam College (AI Paper Presentation)
        </div>

        <div className="bg-[#0f0f1a] p-5 rounded-xl border border-[#2A0E61]">
          💡 Interests: Full Stack Development, AI/ML, UI/UX Design
        </div>
      </motion.div>
    </section>
  );
};