import React from 'react';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-slate-200 dark:border-white/10 mt-0">
      <div className="container mx-auto px-0">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start text-center md:text-left">
          <div className="mb-6 md:mb-0">
            <a href="#home" className="gradient-text text-2xl font-bold">
              Mehedi<span className="logo-span">.</span>
            </a>
            <p className="mt-2 text-sm max-w-xs mx-auto md:mx-0 muted-text">
              Crafting beautiful, user-centered web experiences.
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-6 md:mb-0">
            <a href="#home" className="muted-text hover:primary-text transition-colors duration-300">Home</a>
            <a href="#about" className="muted-text hover:primary-text transition-colors duration-300">About</a>
            <a href="#skills" className="muted-text hover:primary-text transition-colors duration-300">Skills</a>
            <a href="#projects" className="muted-text hover:primary-text transition-colors duration-300">Projects</a>
            <a href="#experience" className="muted-text hover:primary-text transition-colors duration-300">Experience</a>
            <a href="#contact" className="muted-text hover:primary-text transition-colors duration-300">Contact</a>
          </nav>

          <div className="mb-6 md:mb-0">
            <h4 className="font-semibold mb-4">Follow Me</h4>
            <div className="flex justify-center md:justify-start space-x-6 text-2xl">
              <a
                href="https://github.com/rkmehedi"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="muted-text hover:primary-text transition-colors duration-300"
              >
                <FaGithub />
              </a>
              <a
                href="https://linkedin.com/in/astermehedi"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="muted-text hover:primary-text transition-colors duration-300"
              >
                <FaLinkedin />
              </a>
              <a
                href="https://wa.me/8801912716966"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="muted-text hover:primary-text transition-colors duration-300"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>
        </div>

        <hr className="my-8 border-slate-200 dark:border-white/10" />

        <div className="text-center text-sm muted-text">
          &copy; {currentYear} Mehedi. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
