import React, { useState, useEffect } from 'react';
import { CgMenuRight, CgClose } from 'react-icons/cg';
import { FiSun, FiMoon } from 'react-icons/fi';

const ThemeToggle = () => {
    const [theme, setTheme] = useState('dark');

    useEffect(() => {
        const savedTheme = localStorage.getItem('color-theme');
        const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
        if (savedTheme === 'light' || (!savedTheme && prefersLight)) {
            setTheme('light');
        } else {
            setTheme('dark');
        }
    }, []);

    useEffect(() => {
        if (theme === 'light') {
            document.documentElement.classList.add('light');
            localStorage.setItem('color-theme', 'light');
        } else {
            document.documentElement.classList.remove('light');
            localStorage.setItem('color-theme', 'dark');
        }
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
    };

    return (
        <button 
            onClick={toggleTheme} 
            type="button" 
            className="relative w-8 h-8 flex items-center justify-center rounded-lg focus:outline-none"
            aria-label="Toggle theme"
        >
            <div
                className="text-2xl absolute transition-all duration-300 ease-in-out text-yellow-400"
                style={{ 
                    opacity: theme === 'dark' ? 1 : 0, 
                    transform: theme === 'dark' ? 'rotate(0deg) scale(1)' : 'rotate(-90deg) scale(0.5)' 
                }}
            >
                <FiSun />
            </div>
            <div
                className="text-2xl absolute transition-all duration-300 ease-in-out text-slate-400"
                style={{ 
                    opacity: theme === 'light' ? 1 : 0, 
                    transform: theme === 'light' ? 'rotate(0deg) scale(1)' : 'rotate(90deg) scale(0.5)' 
                }}
            >
                <FiMoon />
            </div>
        </button>
    );
};

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { href: "#home", title: "Home" },
        { href: "#about", title: "About" },
        { href: "#skills", title: "Skills" },
        { href: "#projects", title: "Projects" },
        { href: "#experience", title: "Experience" },
        { href: "#contact", title: "Contact" },
    ];

    return (
        <nav className="sticky top-0 z-50">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <a href="#home" className="gradient-text text-2xl font-bold logo-text">
                    Mehedi<span className="logo-span">.</span>
                </a>
                <div className="hidden md:flex items-center space-x-4">
                    <ul className="flex items-center space-x-6">
                        {navLinks.map(link => (
                            <li key={link.href}>
                                <a href={link.href} className="nav-link transition-colors duration-300">{link.title}</a>
                            </li>
                        ))}
                    </ul>
                    <ThemeToggle />
                    <a href="resume.pdf" download="Mehedi-Resume.pdf" className="inline-flex items-center justify-center px-4 py-2 rounded-md text-sm font-semibold text-white gradient-bg shadow-lg">
                        Resume
                    </a>
                </div>
                <div className="md:hidden flex items-center">
                    <ThemeToggle />
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="ml-4 primary-text text-3xl">
                        {isMenuOpen ? <CgClose /> : <CgMenuRight />}
                    </button>
                </div>
            </div>
            {isMenuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full" style={{backgroundColor: 'var(--bg-color)'}}>
                    <ul className="flex flex-col items-center p-4">
                        {navLinks.map(link => (
                            <li key={link.href} className="w-full text-center py-2">
                                <a href={link.href} className="nav-link text-lg" onClick={() => setIsMenuOpen(false)}>{link.title}</a>
                            </li>
                        ))}
                        <li className="mt-4">
                            <a href="resume.pdf" download="Mehedi-Resume.pdf" className="inline-flex items-center justify-center px-6 py-3 rounded-md text-sm font-semibold text-white gradient-bg shadow-lg">
                                Resume
                            </a>
                        </li>
                    </ul>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
