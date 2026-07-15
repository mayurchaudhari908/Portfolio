import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

// Font styles
const BebasNeue = 'Bebas Neue, sans-serif';
const SpaceGrotesk = 'Space Grotesk, sans-serif';

// Data
const skillsData = {
  frontend: ['HTML', 'CSS', 'JavaScript', 'React'],
  backend: ['Node.js', 'Express', 'MongoDB', 'REST APIs'],
  programming: ['Python', 'Java', 'C++', 'Data Structures & Algorithms'],
  tools: ['Git', 'GitHub', 'VS Code', 'Google Apps Script']
};

const QUIZFORGE_IMAGE = '/images/screenshot1.jpg';
const EVENTHUB_IMAGE = '/images/kce-eventhub.jpg';

const projectsData = [
  {
    id: 1,
    name: 'QuizForge',
    description: 'An AI-powered learning platform that extracts and converts study material into adaptive multiple-choice quizzes with smart retest logic.',
    liveUrl: 'https://quizesforge.netlify.app/',
    githubUrl: 'https://github.com/mayurchaudhari908/quizesforge',
    features: ['AI-Powered Quizzes', 'Adaptive Learning', 'Real-time Analytics'],
    color: 'from-violet-600 to-indigo-600',
    image: QUIZFORGE_IMAGE
  },
  {
    id: 2,
    name: 'KCE Event Hub',
    description: 'A comprehensive campus event management platform with live search, dark mode, and seamless registration via Google Apps Script.',
    liveUrl: 'https://mayurchaudhari908.github.io/eventmanager/',
    githubUrl: 'https://github.com/mayurchaudhari908/eventmanager',
    features: ['Live Search', 'Dark Mode', 'Event Management', 'Google Sheets Backend'],
    color: 'from-purple-600 to-pink-600',
    image: EVENTHUB_IMAGE
  }
];

const certificationsData = [
  {
    id: 1,
    title: 'C Programming Language - Structured Programming Approach',
    provider: 'IIT Bombay',
    period: '2025 – Present',
    description: 'Certification in C Programming covering structured programming concepts, memory management, pointers, and advanced programming techniques.',
    url: 'https://drive.google.com/file/d/1vWQ5uWG6Pb2lcEYIXDIxjO2c8ghDeD6K/view'
  },
  {
    id: 3,
    title: 'Generative AI Mastermind',
    provider: 'Outskill',
    period: 'Jun 2026 – Present',
    description: 'Advanced training in generative AI models, prompt engineering, and AI application development.',
    url: 'https://drive.google.com/file/d/1KVPjsXehPazSbOhAeP3RhuO--oPY90BF/view'
  },
  {
    id: 4,
    title: 'Effective Speaking and Listening Skills',
    provider: 'Wadhwani Foundation',
    period: 'Aug 2025 – Present',
    description: 'Comprehensive communication skills training focusing on professional speaking and active listening.',
    url: 'https://web.certificate.wfglobal.org/en/certificate?certificateId=68a59886db911cfdbb706e84'
  },
  {
    id: 5,
    title: 'Python Programming',
    provider: 'Kaggle',
    period: 'Aug 2025 – Present',
    description: 'Hands-on Python programming with focus on data analysis, machine learning, and automation.',
    url: 'https://drive.google.com/file/d/163-Yzsaxj4TAeqcoA8-wyasjT8wsT-cs/view?usp=sharing'
  },
  {
    id: 6,
    title: 'Hackathon Certificate',
    provider: 'Uxxcelerate.ai',
    period: 'Jul 2025 – Present',
    description: 'Recognized for innovative problem-solving and rapid prototyping in competitive hackathon environment.'
  }
];

export default function App() {
  const navRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const headerOpacity = useTransform(scrollY, [0, 100], [0, 0.95]);
  const headerScale = useTransform(scrollY, [0, 100], [1, 0.98]);

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden">
      {/* Navigation */}
      <motion.nav
        ref={navRef}
        style={{ opacity: headerOpacity, scale: headerScale }}
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center"
      >
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-bold tracking-wider"
          style={{ fontFamily: BebasNeue }}
        >
          MC.
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex gap-6 md:gap-8"
        >
          {['GitHub', 'LinkedIn', 'Instagram', 'Mail'].map((item) => (
            <a
              key={item}
              href={getLink(item)}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link text-sm md:text-base hover:text-violet-400 transition-colors duration-300 cursor-pointer"
              style={{ fontFamily: SpaceGrotesk }}
            >
              {item}
            </a>
          ))}
        </motion.div>
      </motion.nav>

{/* Hero Section - Full Screen Background on All Devices */}
<section 
        ref={heroRef}
        className="relative md:min-h-screen w-full bg-[#050505] md:overflow-hidden"
      >
        {/* Mobile Background - Portrait Ratio (Mobile Only) */}
        <div className="md:hidden absolute inset-0 w-full h-full">
          <img
            src="/images/hero-background-mobile.jpg"
            alt="Mayur Chaudhari"
            className="w-full h-full object-cover object-center"
            style={{ filter: 'brightness(0.7)' }}
          />
        </div>
        
        {/* Desktop Background - Landscape Ratio (Desktop Only) */}
        <div className="hidden md:block absolute inset-0 w-full h-full">
          <img
            src="/images/hero-background.jpg"
            alt="Mayur Chaudhari"
            className="w-full h-full object-cover object-right opacity-95"
          />
        </div>
        
        {/* Gradient Overlay - Works for Both */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
        
        {/* Vignette Effect */}
        <div className="absolute inset-0 vignette-overlay pointer-events-none" />
        
        {/* Parallax Animation - Works on All Devices */}
        <motion.div
          style={{
            x: mousePosition.x * 20,
            y: mousePosition.y * 20
          }}
          className="absolute inset-0 pointer-events-none"
        />
        
        {/* Hero Content - Centered on Full Background */}
        <div className="relative z-10 md:h-full flex flex-col md:flex-row items-start md:items-center justify-start md:justify-center px-6 md:px-12 lg:px-16">
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="w-full max-w-4xl"
            >
              {/* Desktop Content Layout - With Top Spacing */}
              <div className="hidden md:block pt-24 md:pt-24">
                <p className="text-lg md:text-xl font-light tracking-widest uppercase" style={{ fontFamily: SpaceGrotesk }}>Hi, I'm</p>
                <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold leading-none" style={{ fontFamily: BebasNeue }}>MAYUR<br />CHAUDHARI</h1>
                <div className="mt-4 space-y-2">
                  <p className="text-xl md:text-2xl font-medium" style={{ fontFamily: SpaceGrotesk }}>FULL STACK DEVELOPER</p>
                  <p className="text-xl md:text-2xl font-medium text-violet-400" style={{ fontFamily: SpaceGrotesk }}>AI ENTHUSIAST</p>
                </div>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="max-w-xl text-lg md:text-xl mt-6 leading-relaxed italic text-gray-300"
                  style={{ fontFamily: SpaceGrotesk }}
                >
                  "I build AI-powered web applications that solve real-world problems."
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="flex flex-wrap gap-4 mt-8"
                >
                  <motion.a href="#projects" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="magnetic-btn px-8 py-4 bg-gradient-to-r from-violet-600 to-purple-600 rounded-full font-semibold text-sm md:text-base hover:shadow-lg hover:shadow-violet-500/30 transition-all" style={{ fontFamily: SpaceGrotesk }}>View Projects →</motion.a>
                  <motion.a href="https://drive.google.com/file/d/13qwGp3AmBfR-fhZOMc0drn2pzf0YVx1n/view?usp=sharing" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="magnetic-btn px-8 py-4 border-2 border-white/30 rounded-full font-semibold text-sm md:text-base hover:border-white hover:bg-white/5 transition-all" style={{ fontFamily: SpaceGrotesk }}>Download Resume ↓</motion.a>
                </motion.div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 1 }} className="flex gap-4 md:gap-6 mt-12 pt-8 border-t border-white/20">
                  {[
                    { name: 'GitHub', icon: 'github' },
                    { name: 'LinkedIn', icon: 'linkedin' },
                    { name: 'Instagram', icon: 'instagram' },
                    { name: 'Email', icon: 'mail' }
                  ].map((item) => (
                    <motion.a
                      key={item.name}
                      href={getLink(item.name)}
                      target={item.icon === 'mail' ? undefined : '_blank'}
                      rel={item.icon === 'mail' ? undefined : 'noopener noreferrer'}
                      whileHover={{ scale: 1.15, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-violet-500/50 transition-all"
                      aria-label={item.name}
                    >
                      {item.icon === 'github' && (
                        <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                        </svg>
                      )}
                      {item.icon === 'linkedin' && (
                        <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 4.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z" />
                        </svg>
                      )}
                      {item.icon === 'instagram' && (
                        <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                        </svg>
                      )}
                      {item.icon === 'mail' && (
                        <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      )}
                    </motion.a>
                  ))}
                </motion.div>
              </div>
              
              {/* Mobile Content Layout - With Top Spacing */}
              <div className="md:hidden space-y-4 pt-8 md:pt-0 pb-8">
                <p className="text-lg font-light tracking-widest uppercase" style={{ fontFamily: SpaceGrotesk }}>Hi, I'm</p>
                <h1 className="text-5xl font-bold leading-none" style={{ fontFamily: BebasNeue }}>MAYUR<br />CHAUDHARI</h1>
                <div className="mt-3 space-y-1">
                  <p className="text-lg font-medium" style={{ fontFamily: SpaceGrotesk }}>FULL STACK DEVELOPER</p>
                  <p className="text-lg font-medium text-violet-400" style={{ fontFamily: SpaceGrotesk }}>AI ENTHUSIAST</p>
                </div>
                <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.5 }} className="text-sm leading-relaxed italic text-gray-300" style={{ fontFamily: SpaceGrotesk }}>"Building AI-powered solutions for real problems."</motion.p>
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.7 }} className="flex flex-wrap gap-3 mt-6">
                  <motion.a href="#projects" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-5 py-3 bg-gradient-to-r from-violet-600 to-purple-600 rounded-full font-semibold text-xs hover:shadow-lg hover:shadow-violet-500/30 transition-all" style={{ fontFamily: SpaceGrotesk }}>Projects →</motion.a>
                  <motion.a href="https://drive.google.com/file/d/13qwGp3AmBfR-fhZOMc0drn2pzf0YVx1n/view?usp=sharing" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-5 py-3 border-2 border-white/30 rounded-full font-semibold text-xs hover:border-white hover:bg-white/5 transition-all" style={{ fontFamily: SpaceGrotesk }}>Resume ↓</motion.a>
                </motion.div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.9 }} className="flex gap-3 pt-4">
                  {[
                    { name: 'GitHub', icon: 'github' },
                    { name: 'LinkedIn', icon: 'linkedin' },
                    { name: 'Instagram', icon: 'instagram' },
                    { name: 'Email', icon: 'mail' }
                  ].map((item) => (
                    <motion.a
                      key={item.name}
                      href={getLink(item.name)}
                      target={item.icon === 'mail' ? undefined : '_blank'}
                      rel={item.icon === 'mail' ? undefined : 'noopener noreferrer'}
                      whileHover={{ scale: 1.15, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 hover:border-violet-500/50 transition-all"
                      aria-label={item.name}
                    >
                      {item.icon === 'github' && (
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                        </svg>
                      )}
                      {item.icon === 'linkedin' && (
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 4.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z" />
                        </svg>
                      )}
                      {item.icon === 'instagram' && (
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                        </svg>
                      )}
                      {item.icon === 'mail' && (
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      )}
                    </motion.a>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* About Section */}
      <section className="py-6 md:py-16 relative overflow-hidden" id="about">
        {/* Mobile Background Image */}
        <div className="md:hidden absolute inset-0 w-full h-full">
          <img
            src="/images/hero-background-mobile.jpg"
            alt="Background"
            className="w-full h-full object-cover object-center opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/80 via-[#050505]/90 to-[#050505]" />
        </div>
        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }} className="max-w-5xl mx-auto px-6 md:px-12 lg:px-16 relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-12" style={{ fontFamily: BebasNeue }}>ABOUT ME</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-lg md:text-xl leading-relaxed" style={{ fontFamily: SpaceGrotesk }}>
              <p>Computer Engineering student at KCES College of Engineering and Management, Jalgaon, with expected graduation in May 2029. Self-taught developer passionate about building AI-integrated applications that make a real difference.</p>
              <p>My journey began with a curiosity about how technology could solve everyday problems. Today, I specialize in creating intelligent, user-centric web applications that leverage modern frameworks and AI technologies.</p>
            </div>
            <div className="space-y-8">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-8 card-hover">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-violet-600 to-purple-600 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold" style={{ fontFamily: BebasNeue }}>AI Integration</h3>
                </div>
                <p className="text-gray-300">Building smart applications with AI-powered features and machine learning capabilities.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Skills Section */}
      <section className="py-6 md:py-14 px-6 md:px-12 lg:px-16" id="skills">
        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }}>
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-8" style={{ fontFamily: BebasNeue }}>SKILLS & EXPERTISE</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              { title: 'FRONTEND', skills: skillsData.frontend, icon: 'code' },
              { title: 'BACKEND', skills: skillsData.backend, icon: 'server' },
              { title: 'PROGRAMMING', skills: skillsData.programming, icon: 'cpu' },
              { title: 'TOOLS', skills: skillsData.tools, icon: 'tools' }
            ].map((category, categoryIndex) => (
              <motion.div key={category.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: categoryIndex * 0.1 }} className="skill-card bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-violet-500/50">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-violet-600/20 to-purple-600/20 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold" style={{ fontFamily: BebasNeue }}>{category.title}</h3>
                </div>
                <div className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div key={skill} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: 0.1 * skillIndex }} className="flex items-center gap-3 p-3 bg-black/30 rounded-lg">
                      <div className="w-2 h-2 bg-violet-500 rounded-full" />
                      <span className="font-medium">{skill}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-6 md:py-16 px-6 md:px-12 lg:px-16" id="projects">
        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }}>
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-3" style={{ fontFamily: BebasNeue }}>FEATURED PROJECTS</h2>
          <p className="text-center text-base md:text-lg text-gray-400 max-w-2xl mx-auto mb-10" style={{ fontFamily: SpaceGrotesk }}>Hand-crafted solutions for real-world problems</p>
          <div className="space-y-12 max-w-6xl mx-auto">
            {projectsData.map((project, _index) => (
              <motion.div key={project.id} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8, delay: _index * 0.2 }} className="grid gap-8 lg:gap-12 lg:grid-cols-2 items-start">
                <div className={`order-2 ${_index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'} space-y-4`}>
                  <div className="inline-block px-3 py-1 bg-gradient-to-r from-violet-600/20 to-purple-600/20 rounded-full text-xs font-semibold" style={{ fontFamily: SpaceGrotesk }}>✨ LIVE PROJECT</div>
                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold" style={{ fontFamily: BebasNeue }}>{project.name}</h3>
                  <p className="text-sm md:text-base lg:text-lg text-gray-300 leading-relaxed" style={{ fontFamily: SpaceGrotesk }}>{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.features.slice(0, 3).map((feature) => (
                      <span key={feature} className="px-2.5 py-1 bg-white/5 border border-white/10 rounded text-xs font-medium" style={{ fontFamily: SpaceGrotesk }}>{feature}</span>
                    ))}
                    {project.features.length > 3 && (
                      <span className="px-2.5 py-1 bg-white/3 border border-white/20 rounded text-xs text-gray-400">+{project.features.length - 3} more</span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <motion.a href={project.liveUrl} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="px-4 py-2 bg-gradient-to-r from-violet-600 to-purple-600 rounded-full font-semibold text-xs hover:shadow-lg hover:shadow-violet-500/30 transition-all whitespace-nowrap" style={{ fontFamily: SpaceGrotesk }}>Try It Live ↗</motion.a>
                    <motion.a href={project.githubUrl} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="px-4 py-2 border-2 border-white/30 rounded-full font-semibold text-xs hover:border-white hover:bg-white/5 transition-all whitespace-nowrap" style={{ fontFamily: SpaceGrotesk }}>View Code ⌨️</motion.a>
                  </div>
                </div>
                <div className={`order-1 ${_index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'} relative`}>
                  <div className="relative w-full rounded-xl overflow-hidden group border border-white/10">
                    <img src={project.image || `/images/hero-background.jpg`} alt={`${project.name} showcase`} className="w-full min-h-[140px] md:min-h-[180px] lg:min-h-[200px] object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent opacity-70 group-hover:opacity-80 transition-opacity" />
                    <div className="absolute bottom-3 left-3">
                      <span className="inline-block px-2.5 py-1 bg-violet-600 text-white text-xs font-semibold rounded-full">{project.name}</span>
                    </div>
                    <div className="absolute bottom-3 right-3 flex gap-2">
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="w-8 h-8 flex items-center justify-center bg-white/90 hover:bg-white text-gray-900 rounded-lg transition-all hover:scale-110" aria-label="Live Demo"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg></a>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="w-8 h-8 flex items-center justify-center bg-black/70 backdrop-blur-sm hover:bg-black/90 text-white rounded-lg transition-all hover:scale-110" aria-label="View Code"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg></a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
            
            {/* More on GitHub Link - Inside Projects Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center pt-8"
            >
              <motion.a
                href="https://github.com/mayurchaudhari908?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-full text-violet-400 hover:text-violet-300 hover:border-violet-500/50 hover:bg-white/10 transition-all font-medium"
                style={{ fontFamily: SpaceGrotesk }}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                View More Projects on GitHub →
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Education Section */}
      <section className="py-6 md:py-14 px-6 md:px-12 lg:px-16 bg-gradient-to-b from-transparent via-violet-900/5 to-transparent" id="education">
        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }}>
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-10" style={{ fontFamily: BebasNeue }}>EDUCATION</h2>
          <div className="max-w-4xl mx-auto">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 card-hover">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-gradient-to-br from-violet-600 to-purple-600 rounded-2xl flex items-center justify-center">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                    </svg>
                  </div>
                </div>
                <div className="flex-1 space-y-4">
                  <div className="inline-block px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-full text-green-400 text-sm font-semibold">Currently Enrolled ✓</div>
                  <h3 className="text-2xl md:text-3xl font-bold" style={{ fontFamily: BebasNeue }}>Bachelor of Technology</h3>
                  <p className="text-xl text-violet-400" style={{ fontFamily: SpaceGrotesk }}>Computer Engineering</p>
                  <p className="text-lg text-gray-300" style={{ fontFamily: SpaceGrotesk }}>KCES College of Engineering and Management, Jalgaon</p>
                  <div className="flex items-center gap-2 text-gray-400" style={{ fontFamily: SpaceGrotesk }}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    Expected Graduation: May 2029
                  </div>
                  <div className="pt-4 grid grid-cols-2 gap-4 text-sm">
                    <div><p className="text-gray-500">Location</p><p>Jalgaon, Maharashtra</p></div>
                    <div><p className="text-gray-500">CGPA</p><p>8.2+</p></div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Certifications Section */}
      <section className="py-6 md:py-14 px-6 md:px-12 lg:px-16" id="certifications">
        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }}>
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-4" style={{ fontFamily: BebasNeue }}>CERTIFICATIONS</h2>
          <p className="text-center text-base md:text-lg text-gray-400 max-w-2xl mx-auto mb-10" style={{ fontFamily: SpaceGrotesk }}>Professional development & certifications</p>
          <div className="grid md:grid-cols-2 gap-4 max-w-5xl mx-auto">
            {certificationsData.map((cert, _index) => (
              <motion.div key={cert.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: _index * 0.1 }} className="bg-white/5 border border-white/10 rounded-2xl p-6 card-hover group">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-violet-600/20 to-purple-600/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <span className="px-3 py-1 bg-violet-500/20 border border-violet-500/30 rounded-full text-xs font-semibold text-violet-400">{cert.period}</span>
                </div>
                <h3 className="text-xl font-bold mb-2" style={{ fontFamily: BebasNeue }}>{cert.title}</h3>
                <p className="text-violet-400 text-sm mb-3" style={{ fontFamily: SpaceGrotesk }}>{cert.provider}</p>
                <p className="text-gray-400 text-sm leading-relaxed mb-4" style={{ fontFamily: SpaceGrotesk }}>{cert.description}</p>
                {cert.url && (
                  <motion.a href={cert.url} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="inline-flex items-center gap-2 text-sm text-violet-400 hover:text-violet-300 transition-colors font-medium group/link" style={{ fontFamily: SpaceGrotesk }}>
                    <span>View Certificate →</span>
                    <svg className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                  </motion.a>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Back to Top Button */}
      <BackToTop />

      {/* Contact Section */}
      <section className="py-6 md:py-14 px-6 md:px-12 lg:px-16 bg-gradient-to-t from-violet-900/10 via-transparent to-transparent" id="contact">
        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }}>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-4" style={{ fontFamily: BebasNeue }}>LET'S CONNECT</h2>
            <p className="text-lg md:text-xl text-gray-400 mb-8" style={{ fontFamily: SpaceGrotesk }}>Ready to build something amazing together?</p>
            <div className="space-y-4 mb-10">
              {[
                { label: 'Email', value: 'mayurnileshchaudhari@gmail.com', icon: 'mail' },
                { label: 'GitHub', value: 'https://github.com/mayurchaudhari908', icon: 'github' },
                { label: 'LinkedIn', value: 'https://www.linkedin.com/in/mayurchaudhari908/', icon: 'linkedin' },
                { label: 'Instagram', value: 'https://www.instagram.com/itx_mayurr/', icon: 'instagram' }
              ].map((item) => (
                <motion.a key={item.label} href={item.icon === 'mail' ? `mailto:${item.value}` : item.value} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex items-center justify-between gap-2 px-5 sm:px-8 py-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-violet-500/50 transition-all group w-full">
                  <div className="flex-shrink-0">
                    {item.icon === 'mail' && <svg className="w-5 h-5 sm:w-6 sm:h-6 text-violet-400 group-hover:text-violet-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}
                    {item.icon === 'github' && <svg className="w-5 h-5 sm:w-6 sm:h-6 text-violet-400 group-hover:text-violet-300" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>}
                    {item.icon === 'linkedin' && <svg className="w-5 h-5 sm:w-6 sm:h-6 text-violet-400 group-hover:text-violet-300" fill="currentColor" viewBox="0 0 24 24"><path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 4.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z" /></svg>}
                    {item.icon === 'instagram' && <svg className="w-5 h-5 sm:w-6 sm:h-6 text-violet-400 group-hover:text-violet-300" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>}
                  </div>
                  <div className="flex-1 text-sm font-medium text-gray-300 group-hover:text-violet-300 text-center" style={{ fontFamily: SpaceGrotesk }}>{item.label}</div>
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-violet-400 group-hover:translate-x-1 transition-transform flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </motion.a>
              ))}
            </div>
            <div className="flex justify-center">
              <motion.a 
                href="https://drive.google.com/file/d/13qwGp3AmBfR-fhZOMc0drn2pzf0YVx1n/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }} 
                className="inline-flex items-center gap-2 px-10 py-5 bg-gradient-to-r from-violet-600 to-purple-600 rounded-full font-semibold text-lg hover:shadow-lg hover:shadow-violet-500/40 transition-all cursor-pointer" 
                style={{ fontFamily: SpaceGrotesk }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download Resume
              </motion.a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 md:px-16 lg:px-24 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm" style={{ fontFamily: SpaceGrotesk }}>© {new Date().getFullYear()} Mayur Chaudhari. All rights reserved.</p>
          <p className="text-gray-600 text-sm" style={{ fontFamily: SpaceGrotesk }}>Built with passion and precision ✨</p>
        </div>
      </footer>
    </div>
  );
}

function getLink(social: string): string {
  const links: { [key: string]: string } = {
    'GitHub': 'https://github.com/mayurchaudhari908',
    'LinkedIn': 'https://www.linkedin.com/in/mayurchaudhari908/',
    'Instagram': 'https://www.instagram.com/itx_mayurr/',
    'Mail': 'mailto:mayurnileshchaudhari@gmail.com'
  };
  return links[social] || '#';
}

// Back to Top Button Component
function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.button
      onClick={scrollToTop}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ 
        opacity: isVisible ? 1 : 0, 
        scale: isVisible ? 1 : 0 
      }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 w-12 h-12 bg-violet-600 hover:bg-violet-700 text-white rounded-full shadow-lg shadow-violet-500/30 flex items-center justify-center z-40 cursor-pointer"
      aria-label="Back to top"
      style={{ pointerEvents: isVisible ? 'auto' : 'none' }}
    >
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
      </svg>
    </motion.button>
  );
}
