import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Mail, Phone, MapPin, Github, Linkedin, ExternalLink, Code, Database, Smartphone, ChevronDown } from 'lucide-react';
import * as THREE from 'three';

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, alpha: true, antialias: true });
    
    const updateSize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      renderer.setSize(width, height, false);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };
    
    updateSize();
    camera.position.z = 5;

    const geometry = new THREE.TorusKnotGeometry(1, 0.3, 100, 16);
    const material = new THREE.MeshPhongMaterial({
      color: 0x3b82f6,
      shininess: 100,
      wireframe: false
    });
    const torusKnot = new THREE.Mesh(geometry, material);
    scene.add(torusKnot);

    const light1 = new THREE.PointLight(0xffffff, 1);
    light1.position.set(5, 5, 5);
    scene.add(light1);

    const light2 = new THREE.PointLight(0x60a5fa, 0.5);
    light2.position.set(-5, -5, 5);
    scene.add(light2);

    const ambientLight = new THREE.AmbientLight(0x404040);
    scene.add(ambientLight);

    let mouseX = 0;
    let mouseY = 0;

    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('resize', onResize);

    const animate = () => {
      requestAnimationFrame(animate);
      
      torusKnot.rotation.x += 0.005;
      torusKnot.rotation.y += 0.005;
      torusKnot.rotation.x += mouseY * 0.001;
      torusKnot.rotation.y += mouseX * 0.001;
      
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
      setIsMenuOpen(false);
    }
  };

  const projects = [
    {
      title: "Net Shop",
      description: "MERN-based e-commerce-style web application with responsive layout, product filtering, cart flow, seller dashboard, and smooth UI animations.",
      tags: ["MongoDB", "Express.js", "React.js", "Node.js"]
    },
    {
      title: "PDF Editor",
      description: "Advanced browser-based PDF editor with text insertion, image placement, freehand drawing, erasing, undo/redo, watermarking, and multi-page editing.",
      tags: ["React.js", "Canvas API", "JavaScript"]
    },
    {
      title: "AI Wallpaper Generator",
      description: "Web application generating mobile wallpapers from text prompts with AI image generation, custom text overlays, fonts, emojis, stickers, and multiple resolutions.",
      tags: ["Node.js", "Express.js", "AI Integration"]
    },
    {
      title: "QR Code Generator",
      description: "Custom QR code generator supporting SVG and PNG formats with size control, error correction levels, and clean UI with dark/light mode.",
      tags: ["React.js", "SVG", "JavaScript"]
    },
    {
      title: "Bread Factory Website",
      description: "Interactive business website with 3D visuals and animations using Three.js-based 3D elements and Firebase backend.",
      tags: ["Three.js", "Firebase", "React.js"]
    },
    {
      title: "One Touch Mobile App",
      description: "Flutter-based mobile app centralizing essential services with Firebase authentication and real-time data handling.",
      tags: ["Flutter", "Dart", "Firebase"]
    }
  ];

  const skills = {
    "Front-End": ["HTML5", "CSS3", "JavaScript", "React.js", "jQuery", "Bootstrap", "Three.js"],
    "Back-End": ["Node.js", "Express.js", "Django"],
    "Databases": ["MongoDB", "SQL", "PostgreSQL", "Firebase"],
    "Mobile": ["Flutter", "Dart"],
    "Tools": ["Git", "GitHub", "VS Code", "Android Studio"],
    "Other": ["REST APIs", "CRUD Operations", "Authentication", "Responsive Design"]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white overflow-x-hidden w-full">
      <canvas ref={canvasRef} className="fixed top-0 left-0 w-screen h-screen -z-10 opacity-30 pointer-events-none" style={{ display: 'block', width: '100%', height: '100%' }} />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-gray-900/80 backdrop-blur-md z-50 border-b border-blue-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              NAVANEETH KV
            </div>
            
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'skills', 'projects', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize transition-colors ${
                    activeSection === section ? 'text-blue-400' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>

            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-gray-900/95 backdrop-blur-md">
            <div className="px-4 py-4 space-y-3">
              {['home', 'about', 'skills', 'projects', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="block w-full text-left capitalize py-2 hover:text-blue-400 transition-colors"
                >
                  {section}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16">
        <div className="text-center max-w-4xl mx-auto w-full">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent animate-pulse leading-tight">
            Full Stack MERN Developer
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-6 sm:mb-8 px-4">
            Building scalable web applications with 3+ years of experience
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 px-4">
            <button
              onClick={() => scrollToSection('projects')}
              className="w-full sm:w-auto px-6 sm:px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-full font-semibold transition-all transform hover:scale-105"
            >
              View Projects
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full sm:w-auto px-6 sm:px-8 py-3 border-2 border-blue-400 hover:bg-blue-400/10 rounded-full font-semibold transition-all"
            >
              Get in Touch
            </button>
          </div>
          <button
            onClick={() => scrollToSection('about')}
            className="mt-8 sm:mt-12 animate-bounce hidden sm:block mx-auto"
          >
            <ChevronDown size={32} className="mx-auto text-blue-400" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-blue-500/20 hover:border-blue-500/40 transition-all">
              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-blue-400">Background</h3>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-3 sm:mb-4">
                Full Stack MERN Developer with 3+ years of hands-on experience building scalable web applications using MongoDB, Express.js, React.js, and Node.js.
              </p>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                Strong in designing REST APIs, responsive user interfaces, and complete end-to-end products. Experienced in freelancing, rapid learning, and delivering production-ready solutions.
              </p>
            </div>
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-blue-500/20 hover:border-blue-500/40 transition-all">
              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-blue-400">Education & Experience</h3>
              <div className="space-y-3 sm:space-y-4">
                <div>
                  <h4 className="font-semibold text-base sm:text-lg text-cyan-400">BSc Computer Science</h4>
                  <p className="text-sm sm:text-base text-gray-400">College of Applied Science, Neruvambram</p>
                  <p className="text-xs sm:text-sm text-gray-500">2019 – 2022</p>
                </div>
                <div>
                  <h4 className="font-semibold text-base sm:text-lg text-cyan-400">Freelance Full Stack Developer</h4>
                  <p className="text-sm sm:text-base text-gray-400">2021 – Present</p>
                  <ul className="text-sm sm:text-base text-gray-300 mt-2 space-y-1">
                    <li>• Developed responsive MERN stack applications</li>
                    <li>• Built RESTful APIs with Node.js & Express.js</li>
                    <li>• Optimized MongoDB schemas and queries</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen flex items-center px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Skills & Technologies
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {Object.entries(skills).map(([category, items]) => (
              <div
                key={category}
                className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all hover:transform hover:scale-105"
              >
                <div className="flex items-center mb-3 sm:mb-4">
                  {category.includes('Front') && <Code className="text-blue-400 mr-2 flex-shrink-0" size={20} />}
                  {category.includes('Back') && <Database className="text-cyan-400 mr-2 flex-shrink-0" size={20} />}
                  {category.includes('Mobile') && <Smartphone className="text-green-400 mr-2 flex-shrink-0" size={20} />}
                  <h3 className="text-lg sm:text-xl font-bold text-blue-400">{category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 sm:px-3 py-1 bg-blue-500/20 rounded-full text-xs sm:text-sm text-gray-300 border border-blue-500/30"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen flex items-center px-4 py-20">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all hover:transform hover:scale-105 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-blue-400 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <ExternalLink className="text-gray-400 group-hover:text-blue-400 transition-colors" size={20} />
                </div>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-cyan-500/20 rounded-full text-xs text-cyan-300 border border-cyan-500/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center px-4 py-20">
        <div className="max-w-4xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-blue-500/20">
            <div className="space-y-6">
              <div className="flex items-center space-x-4 p-4 bg-gray-700/30 rounded-lg hover:bg-gray-700/50 transition-colors">
                <Phone className="text-blue-400" size={24} />
                <div>
                  <p className="text-gray-400 text-sm">Phone</p>
                  <p className="text-white font-semibold">+91 80781 64791</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 p-4 bg-gray-700/30 rounded-lg hover:bg-gray-700/50 transition-colors">
                <Mail className="text-cyan-400" size={24} />
                <div>
                  <p className="text-gray-400 text-sm">Email</p>
                  <p className="text-white font-semibold">navaneethkv1002@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 p-4 bg-gray-700/30 rounded-lg hover:bg-gray-700/50 transition-colors">
                <MapPin className="text-green-400" size={24} />
                <div>
                  <p className="text-gray-400 text-sm">Location</p>
                  <p className="text-white font-semibold">Taliparamba, Kannur, India</p>
                </div>
              </div>
            </div>
            <div className="mt-8 flex justify-center space-x-6">
              <button className="p-3 bg-blue-600 hover:bg-blue-700 rounded-full transition-all transform hover:scale-110">
                <Github size={24} />
              </button>
              <button className="p-3 bg-cyan-600 hover:bg-cyan-700 rounded-full transition-all transform hover:scale-110">
                <Linkedin size={24} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-blue-500/20 py-8 text-center text-gray-400">
        <p>&copy; 2026 Navaneeth KV. All rights reserved.</p>
      </footer> 
    </div>
  );
};

export default Portfolio;