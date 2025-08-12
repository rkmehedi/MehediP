import React from 'react';
import { TbBrandVscode } from "react-icons/tb";
import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaJsSquare, FaGitAlt, FaFigma, FaJava, FaWordpress, FaElementor, FaUsers, FaGithub, FaLightbulb } from 'react-icons/fa';
import { SiMongodb, SiExpress, SiTailwindcss, SiFirebase, SiVercel, SiAdobephotoshop, SiCanva, SiMui, SiJetbrains, SiJsonwebtokens, SiWoocommerce, SiAutocad } from 'react-icons/si';
import { FiServer, FiMessageSquare, FiClipboard } from 'react-icons/fi';

const skillsData = [
  {
    category: "Frontend",
    icon: <FaReact />,
    skills: [
      { name: "React", icon: <FaReact /> },
      { name: "JavaScript", icon: <FaJsSquare /> },
      { name: "HTML5", icon: <FaHtml5 /> },
      { name: "CSS3", icon: <FaCss3Alt /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
      { name: "Material UI", icon: <SiMui /> },
    ],
  },
  {
    category: "Backend",
    icon: <FaNodeJs />,
    skills: [
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "Express.js", icon: <SiExpress /> },
      { name: "MongoDB", icon: <SiMongodb /> },
      { name: "Firebase", icon: <SiFirebase /> },
      { name: "REST APIs", icon: <FiServer /> },
      { name: "JWT", icon: <SiJsonwebtokens /> },
      { name: "Java", icon: <FaJava /> },
    ],
  },
  {
    category: "Tools & Platforms",
    icon: <FaGitAlt />,
    skills: [
      { name: "Git", icon: <FaGitAlt /> },
      { name: "GitHub", icon: <FaGithub /> },
      { name: "VSCode", icon: <TbBrandVscode /> },
      { name: "JetBrains IDEs", icon: <SiJetbrains /> },
      { name: "Figma", icon: <FaFigma /> },
      { name: "Vercel", icon: <SiVercel /> },
    ],
  },
  {
    category: "Design",
    icon: <FaFigma />,
    skills: [
      { name: "Photoshop", icon: <SiAdobephotoshop /> },
      { name: "Canva", icon: <SiCanva /> },
      { name: "AutoCAD", icon: <SiAutocad /> },
    ],
  },
  {
    category: "CMS",
    icon: <FaWordpress />,
    skills: [
      { name: "WordPress", icon: <FaWordpress /> },
      { name: "Elementor", icon: <FaElementor /> },
      { name: "WooCommerce", icon: <SiWoocommerce /> },
    ],
  },
  {
    category: "Soft Skills",
    icon: <FiMessageSquare />,
    skills: [
      { name: "Communication", icon: <FaUsers /> },
      { name: "Project Mgmt", icon: <FiClipboard /> },
      { name: "Problem Solving", icon: <FaLightbulb /> },
    ],
  },
];

const SkillCategoryCard = ({ categoryData }) => (
  <div className="bg-white/5 dark:bg-slate-800/10 border border-purple-300/20 rounded-2xl p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-purple-500/20 hover:border-primary-color">
    <div className="text-5xl mb-4 primary-text mx-auto inline-block">{categoryData.icon}</div>
    <h3 className="text-2xl font-bold mb-6">{categoryData.category}</h3>
    <div className="grid grid-cols-[repeat(auto-fill,minmax(80px,1fr))] gap-6">
      {categoryData.skills.map(skill => (
        <div key={skill.name} className="flex flex-col items-center gap-2 transition-colors duration-300 hover:primary-text">
          <div className="text-4xl">{skill.icon}</div>
          <p className="font-semibold text-sm text-center">{skill.name}</p>
        </div>
      ))}
    </div>
  </div>
);

export default function Skills() {
  return (
    <section id="skills" className=" container mx-auto  flex flex-col justify-center">
      <div className="w-full pt-16 md:pt-24">
        <div className="text-center mb-12">
            <h2 className="text-4xl font-bold">
              My <span className="gradient-text">Skills</span>
            </h2>
            <p className="muted-text mt-4 max-w-2xl mx-auto">
                I am proficient in a variety of technologies and tools. Here are some of the key skills I bring to the table.
            </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillsData.map(category => (
            <SkillCategoryCard key={category.category} categoryData={category} />
          ))}
        </div>
      </div>
    </section>
  );
}
