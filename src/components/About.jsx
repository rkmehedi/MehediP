import React from 'react';
import aboutImage from '../assets/laptop.jpg';
import { FiAward, FiCode, FiUsers, FiFileText, FiBriefcase } from 'react-icons/fi';

export default function About() {
  const personalInfo = [
    { label: "Fullname", value: "Mehedi Hassan" },
    { label: "Address", value: "Khulna, Bangladesh" },
    { label: "Email", value: "astermehedi@gmail.com" },
    { label: "Phone", value: "+88019-12716966" },
  ];

  const stats = [
    { value: "1+", label: "Years Experience", icon: <FiAward /> },
    { value: "15+", label: "Projects Completed", icon: <FiFileText /> },
    { value: "20+", label: "Happy Clients", icon: <FiUsers /> },
    { value: "20K+", label: "Lines of Code", icon: <FiCode /> },
  ];

  return (
    <section id="about" className="container mx-auto px-6 flex flex-col justify-center">
      <div className="w-full pt-16 md:pt-24">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div className="flex justify-center">
            <div className="relative w-full max-w-2xl">
              <div className="image-background-shape"></div>
              <div className="relative z-10">
                <img
                  src={aboutImage}
                  alt="coding mode"
                  className="rounded-3xl w-full h-auto object-cover"
                />
                <div className="image-overlay-card border border-[#828df8] text-[#828df8] rounded-lg shadow-sm hover:shadow-md hover:border-[#828df8] transition duration-200">
                  <div className="text-2xl primary-text"><FiBriefcase /></div>
                  <div>
                    <p className="font-bold text-sm text-black">Currently working at</p>
                    <p className="text-xs muted-text">Bdcalling IT Ltd.</p>
                    <p className="text-xs muted-text">Web Developer</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center md:text-left">
            <h2 className="text-4xl font-bold mb-6">
              About <span className="gradient-text">Me</span>
            </h2>
            <p className="muted-text text-lg mb-6">
              I am a passionate Full Stack Developer with expertise in the MERN stack and extensive experience in Project Management. I've helped numerous clients transform their ideas into powerful web applications.
            </p>
            <div className="space-y-3 mb-8">
              {personalInfo.map(info => (
                <div key={info.label} className="flex items-center justify-center md:justify-start gap-3">
                  <span className="font-bold primary-text w-24">{info.label}:</span>
                  <span className="muted-text">{info.value}</span>
                </div>
              ))}
            </div>

            <a href="#contact" className="inline-flex items-center justify-center px-6 py-3 rounded-md text-sm font-semibold text-white gradient-bg shadow-lg mb-12">
              Contact Me
            </a>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map(stat => (
                <div key={stat.label} className="stat-card">
                  <div className="text-3xl primary-text mb-2 mx-auto">{stat.icon}</div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs muted-text">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
