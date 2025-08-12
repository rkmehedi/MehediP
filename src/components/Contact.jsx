import React from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub, FaWhatsapp } from 'react-icons/fa';
import { FiSend } from 'react-icons/fi';

export default function Contact() {
  const contactDetails = [
    {
      icon: <FaEnvelope />,
      value: "astermehedi@gmail.com",
      href: "mailto:astermehedi@gmail.com"
    },
    {
      icon: <FaPhone />,
      value: "+88019-12716966",
      href: "tel:+8801912716966"
    },
    {
      icon: <FaMapMarkerAlt />,
      value: "Khulna, Bangladesh",
      href: "#"
    },
  ];

  return (
    <section id="contact" className=" container mx-auto px-0 flex flex-col justify-center">
      <div className="w-full py-12 md:py-18">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="muted-text mt-4 max-w-2xl mx-auto">
            Have a project in mind or just want to connect? Feel free to reach out to me for collaborations or questions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="contact-card">
            <div className="contact-card-inner">
              <h3 className="text-3xl font-semibold mb-4 text-color">Contact Information</h3>
              <p className="muted-text text-lg mb-8">
                Feel free to reach out for opportunities, collaborations, or just to say hi! I'm always open to discussing new projects and ideas.
              </p>
              <div className="space-y-6 mb-8">
                {contactDetails.map(detail => (
                  <a key={detail.value} href={detail.href} className="flex items-center gap-5 group">
                    <div className="text-3xl primary-text">
                      {detail.icon}
                    </div>
                    <p className="muted-text text-lg group-hover:primary-text transition-colors duration-300">{detail.value}</p>
                  </a>
                ))}
              </div>
              <h4 className="text-xl font-semibold mb-4 text-color">Connect with me</h4>
              <div className="flex gap-4 text-3xl">
                <a href="https://github.com/rkmehedi" target="_blank" rel="noopener noreferrer" className="social-icon"><FaGithub /></a>
                <a href="https://linkedin.com/in/astermehedi" target="_blank" rel="noopener noreferrer" className="social-icon"><FaLinkedin /></a>
                <a href="#" target="_blank" rel="noopener noreferrer" className="social-icon"><FaWhatsapp /></a>
              </div>
            </div>
          </div>

          <div className="w-full form-container">
            <h3 className="text-2xl font-semibold mb-6 text-center md:text-left text-color">Send me a message</h3>
            <form className="w-full space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="font-semibold mb-2 block text-color">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    placeholder="Enter your name" 
                    className="form-input"
                    required 
                  />
                </div>
                <div>
                  <label htmlFor="email" className="font-semibold mb-2 block text-color">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    placeholder="Enter your email" 
                    className="form-input"
                    required 
                  />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="font-semibold mb-2 block text-color">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  name="subject" 
                  placeholder="Enter subject line" 
                  className="form-input"
                  required 
                />
              </div>
              <div>
                <label htmlFor="message" className="font-semibold mb-2 block text-color">Your Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="6" 
                  placeholder="Enter your message" 
                  className="form-input"
                  required
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="w-full inline-flex items-center justify-center gap-2 px-8 py-3 rounded-md text-sm font-semibold text-white gradient-bg shadow-lg"
              >
                <FiSend />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
