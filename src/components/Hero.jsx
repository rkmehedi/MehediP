import React, { useEffect, useRef, useState } from "react";
import Lottie from "react-lottie-player";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import profileImage from "../assets/Mehedi.png";
import lottieJson from "../assets/hello_by_mehedi.json";
import "./Mycss.css";

export default function Hero() {
  const [typedText, setTypedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  const textIndexRef = useRef(0);
  const charIndexRef = useRef(0);
  const timeouts = useRef([]);

  const textArray = ["FullStack Developer", "WordPress Developer", "Programmer"];
  const typingDelay = 100;
  const erasingDelay = 50;
  const newTextDelay = 2000;

  useEffect(() => {
    const cleanup = () => {
      timeouts.current.forEach(clearTimeout);
      timeouts.current = [];
    };

    function type() {
      const currentWord = textArray[textIndexRef.current];
      if (charIndexRef.current < currentWord.length) {
        setIsTyping(true);
        setTypedText(currentWord.substring(0, charIndexRef.current + 1));
        charIndexRef.current++;
        timeouts.current.push(setTimeout(type, typingDelay));
      } else {
        setIsTyping(false);
        timeouts.current.push(setTimeout(erase, newTextDelay));
      }
    }

    function erase() {
      if (charIndexRef.current > 0) {
        setIsTyping(true);
        const currentWord = textArray[textIndexRef.current];
        setTypedText(currentWord.substring(0, charIndexRef.current - 1));
        charIndexRef.current--;
        timeouts.current.push(setTimeout(erase, erasingDelay));
      } else {
        setIsTyping(false);
        textIndexRef.current = (textIndexRef.current + 1) % textArray.length;
        timeouts.current.push(setTimeout(type, typingDelay + 500));
      }
    }

    timeouts.current.push(setTimeout(type, newTextDelay));

    return cleanup;
  }, []);

  return (
    <section id="home" className="container mx-auto px-6 flex flex-col items-center ">
      <div className="lottie-container">
        <Lottie
          loop
          animationData={lottieJson}
          play
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: "100%",
            height: "auto",
            transform: "translate(-50%, -50%) scale(1.0)",
            transformOrigin: "center center",
          }}
        />
      </div>
      <div className="container mx-auto  flex flex-col items-center">
        <main id="hero-section" className="w-full pb-16 md:pb-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div id="hero-text-content" className="text-center md:text-left">
              <p className="text-lg muted-text mb-4">
                <span className="welcome-badge">Welcome to my portfolio</span>
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
                I'm <span className="gradient-text">Mehedi</span>
              </h1>
              <div className="typing-effect text-2xl !sm:text-3xl !md:text-3xl font-bold primary-text mt-2 mb-4 h-12">
                I am a <span>{typedText}</span>
                <span className={`cursor ${isTyping ? "typing" : ""}`}>&nbsp;</span>
              </div>
              <p className="muted-text max-w-lg mx-auto md:mx-0 mb-8">
                A passionate FullStack Web Developer with a knack for creating beautiful, functional,
                and user-centered digital experiences.
              </p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                <a href="#contact" className="inline-flex items-center justify-center px-6 py-3 rounded-md text-sm font-semibold text-white gradient-bg shadow-lg">
                  Get in Touch
                </a>
                <a href="#projects" className="inline-flex items-center justify-center px-6 py-3 rounded-md text-sm font-semibold btn-secondary">
                  View Projects
                </a>
                <div className="flex items-center justify-center md:justify-start gap-4 text-2xl">
                  <a href="https://github.com/rkmehedi" target="_blank" rel="noopener noreferrer" className="muted-text hover:text-white transition-colors duration-300">
                    <FaGithub />
                  </a>
                  <a href="https://linkedin.com/in/astermehedi" target="_blank" rel="noopener noreferrer" className="muted-text hover:text-white transition-colors duration-300">
                    <FaLinkedin />
                  </a>
                  <a href="mailto:astermehedi@gmail.com" className="muted-text hover:text-white transition-colors duration-300">
                    <FaEnvelope />
                  </a>
                </div>
              </div>
            </div>
            <div className="flex justify-center items-center">
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
                <div className="absolute top-[10%] -left-[17%] bg-slate-800/50 backdrop-blur-sm p-3 rounded-lg shadow-lg animate-float z-10" style={{ animationDelay: "0s" }}>
                  <p className="text-sm font-semibold primary-text whitespace-nowrap">FullStack Developer</p>
                </div>
                <div className="absolute top-[45%] -right-[20%] bg-slate-800/50 backdrop-blur-sm p-3 rounded-lg shadow-lg animate-float z-10" style={{ animationDelay: "1s" }}>
                  <p className="text-sm font-semibold primary-text whitespace-nowrap">WordPress Developer</p>
                </div>
                <div className="absolute bottom-[10%] -left-[17%] bg-slate-800/50 backdrop-blur-sm p-3 rounded-lg shadow-lg animate-float z-10" style={{ animationDelay: "2s" }}>
                  <p className="text-sm font-semibold primary-text whitespace-nowrap">Programmer</p>
                </div>
                <div className="glow-container w-full h-full">
                  <div className="inner-content w-full h-full flex items-center justify-center">
                    <img
                      src={profileImage}
                      alt="Mehedi's Photo"
                      className="rounded-3xl w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "https://placehold.co/400x400/0f172a/ffffff?text=M";
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </section>
  );
}
