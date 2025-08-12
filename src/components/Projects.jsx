import React from 'react';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import p1 from '../assets/p1.png';
import p2 from '../assets/p2.png';

const featuredProjects = [
  {
    title: "Nexyn Pets",
    description: "Welcome to the Nexyn Pet House project — a modern, full-stack MERN application designed to connect pets in need with loving homes. This platform allows users to browse and adopt pets, create and manage donation campaigns, and provides a comprehensive dashboard for both users and administrators to manage all aspects of the adoption process.",
    image: p1,
    tags: ["React.js", "JavaScript", "Express", "Tailwind CSS", "Firebase", "JWT", "Stripe", "MongoDB"],
    liveLink: "https://a12rkmehedi.netlify.app/",
    githubLink: "https://github.com/rkmehedi/Nexyn-Pets",
  },
  {
    title: "Nexyn Foods",
    description: "Welcome to the Nexyn Foods frontend a modern, full-stack restaurant management web application. This platform allows users to browse a diverse menu, add their own food items, and manage their orders, providing a seamless and engaging experience for all food lovers. Built using React.js, Tailwind CSS, DaisyUIand secured with Firebase Authentication.",
    image: p2,
    tags: ["React.js", "JavaScript", "Express", "Tailwind CSS", "Firebase", "JWT", "MongoDB"],
    liveLink: "https://a11rkmehedi.netlify.app/",
    githubLink: "https://github.com/rkmehedi/Nexyn-Foods",
  },
];

const FeaturedProjectCard = ({ project, index }) => (
  <div className="featured-project-card">
    <div className={`overflow-hidden ${index % 2 === 1 ? 'md:order-2' : ''}`}>
      <img 
        src={project.image} 
        alt={project.title}
        className="project-image rounded-xl lg:h-150 lg:w-90 xl:h-150 xl:w-90 h-80 w-40"
        onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "https://placehold.co/600x700/0f172a/ffffff?text=Image+Error"; }}
      />
    </div>
    <div className="flex flex-col h-full justify-between items-center py-7">
      <div>
        <h3 className="text-3xl font-bold mb-4">{project.title}</h3>
        <p className="muted-text text-md mb-6">{project.description}</p>
      </div>
      <div>
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map(tag => (
            <span key={tag} className="project-tag px-3 py-1 text-xs rounded-full">{tag}</span>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="link-button gradient-bg text-white">
            <FiExternalLink /> Live Demo
          </a>
          <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="link-button btn-secondary">
            <FiGithub /> View Code
          </a>
        </div>
      </div>
    </div>
  </div>
);

const ProjectCard = ({ project }) => (
  <div className="project-card">
    <div className="overflow-hidden">
      <img 
        src={project.image} 
        alt={project.title}
        className="project-image w-full h-56 object-cover"
        onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "https://placehold.co/600x400/0f172a/ffffff?text=Image+Error"; }}
      />
    </div>
    <div className="p-6 flex flex-col flex-grow">
      <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
      <p className="muted-text text-md mb-4 flex-grow">{project.description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tags.map(tag => (
          <span key={tag} className="project-tag px-3 py-1 text-xs rounded-full">{tag}</span>
        ))}
      </div>
      <div className="flex items-center gap-4 mt-auto">
        <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 primary-text hover:text-white transition-colors duration-300">
          <FiExternalLink /> Live Demo
        </a>
        <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 primary-text hover:text-white transition-colors duration-300">
          <FiGithub /> View Code
        </a>
      </div>
    </div>
  </div>
);

export default function Projects() {
  return (
    <section id="projects" className=" container mx-auto px-0 flex flex-col justify-center">
      <div className="w-full pt-16 md:pt-24">
        <div className="text-center">
          <h2 className="text-4xl font-bold">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="muted-text mt-4 max-w-2xl mx-auto">
            Explore my recent web development projects showcasing my expertise in the MERN stack and project management.
          </p>
        </div>
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center mb-8">Featured Projects</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <FeaturedProjectCard key={index} project={project} index={index} />
            ))}
          </div>
        </div>
        {/* <div>
          <h3 className="text-3xl font-bold text-center mb-8">Other Projects</h3>
        </div> */}
      </div>
    </section>
  );
}
