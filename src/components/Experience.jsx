import React from 'react';
import { FaGraduationCap, FaBriefcase } from 'react-icons/fa';

const educationData = [
  {
    date: "",
    title: "Bachelor of Science",
    subtitle: "BGMEA University of Fashion & Technology",
    description: ""
  },
  {
    date: "",
    title: "Diploma Engineering",
    subtitle: "North South Polytechnic Institute, Khulna",
    description: ""
  },
  {
    date: "",
    title: "Complete Web Development",
    subtitle: "By: Programming Hero",
    description: ""
  },
  {
    date: "",
    title: "Linux and SQL Expertise",
    subtitle: "By: Google",
    description: ""
  }
];

const experienceData = [
  {
    date: "Jun 2024 - Present",
    title: "Web Developer",
    subtitle: "Bdcalling IT Ltd.",
    description: "Developing and maintaining full-stack web applications using the MERN stack and WordPress. Collaborating with cross-functional teams to define, design, and ship new features."
  },
  {
    date: "Mar 2023 - Jun 2024",
    title: "Technical Manager",
    subtitle: "Super Cool Engineering",
    description: "Designed AutoCad,Photoshop,AI Files.AutoCAD lead designer Build Structural HVAC Terminal and 2D/3D Building Structure."
  },
];

const TimelineItem = ({ item, icon }) => (
  <div className="relative mb-8">
    <div className="absolute left-0 -translate-x-1/2 bg-[var(--bg-color)] rounded-full p-2 text-2xl primary-text border-2 border-primary-color">
      {icon}
    </div>
    <div className="pl-12">
      <p className="font-medium primary-text mb-1">{item.date}</p>
      <h3 className="font-bold text-xl mb-1">{item.title}</h3>
      <p className="font-medium mb-2 muted-text">{item.subtitle}</p>
      <p className="muted-text">{item.description}</p>
    </div>
  </div>
);

export default function Experience() {
  return (
    <section id="experience" className="container mx-auto px-0 flex flex-col justify-center">
      <div className="w-full pt-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold">
            My <span className="gradient-text">Journey</span>
          </h2>
          <p className="muted-text mt-4 max-w-2xl mx-auto">
            A summary of my professional experience and educational background.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h3 className="text-3xl font-bold text-center lg:text-left mb-8">Education</h3>
            <div className="relative border-l-2 border-purple-300/20">
              <div className="pl-2">
                {educationData.map((item, index) => (
                  <TimelineItem key={index} item={item} icon={<FaGraduationCap />} />
                ))}
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-center lg:text-left mb-8">Experience</h3>
            <div className="relative border-l-2 border-purple-300/20">
              <div className="pl-2">
                {experienceData.map((item, index) => (
                  <TimelineItem key={index} item={item} icon={<FaBriefcase />} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
