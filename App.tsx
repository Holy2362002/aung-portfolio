
import React, { useState, useEffect, useRef } from 'react';
import { portfolioData } from './data';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  Code, 
  Database, 
  Terminal, 
  User, 
  Briefcase, 
  GraduationCap, 
  Award,
  ChevronRight,
  Menu,
  X,
  MessageSquare,
  Upload
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load saved image from localStorage or fallback to data.ts image
  useEffect(() => {
    const savedImage = localStorage.getItem('portfolio_profile_image');
    if (savedImage) {
      setProfileImage(savedImage);
    } else if (portfolioData.profileImage) {
      setProfileImage(portfolioData.profileImage);
    }
  }, []);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setProfileImage(base64String);
        localStorage.setItem('portfolio_profile_image', base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const getFirstLetter = (name: string) => {
    return name.charAt(0).toUpperCase();
  };

  // Intersection Observer for active section tracking
  useEffect(() => {
    const sections = ['home', 'skills', 'projects', 'experience'];
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px', 
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleAskAI = async () => {
    setIsAiLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const prompt = `Based on the following CV data for ${portfolioData.name}, write a 3-sentence high-impact elevator pitch for a Senior Recruiter focusing on his strengths in Full Stack development: ${JSON.stringify(portfolioData)}`;
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });
      
      setAiResponse(response.text || "I'm a passionate developer ready to build great things!");
    } catch (error) {
      console.error("AI Error:", error);
      setAiResponse("I'm a versatile Full Stack Developer specialized in React and Node.js ecosystems, committed to delivering high-performance, user-centric web applications.");
    } finally {
      setIsAiLoading(false);
    }
  };

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'Skills', id: 'skills' },
    { name: 'Projects', id: 'projects' },
    { name: 'Experience', id: 'experience' }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        accept="image/*" 
        onChange={handleImageUpload} 
      />

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-2">
              <a href="#" className="flex items-center space-x-3 group">
                {profileImage ? (
                  <img 
                    src={profileImage} 
                    alt={portfolioData.name} 
                    className="w-10 h-10 rounded-lg object-cover ring-2 ring-indigo-500/20"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                      // Note: Initials will show if image fails to load
                    }}
                  />
                ) : (
                  <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold shadow-md shadow-indigo-200">
                    {getFirstLetter(portfolioData.name)}
                  </div>
                )}
                <span className="text-xl font-bold tracking-tight text-slate-800 hidden sm:block">
                  {portfolioData.name}
                </span>
              </a>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              
              <a 
                href={`mailto:${portfolioData.email}`}
                className="bg-indigo-600 text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 active:scale-95"
              >
                Hire Me
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button 
                onClick={toggleMenu} 
                className="text-slate-600 p-2 focus:outline-none hover:bg-slate-100 rounded-lg transition-colors"
                aria-label="Toggle Menu"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 shadow-xl animate-in slide-in-from-top duration-300 overflow-hidden">
            <div className="px-4 pt-2 pb-6 space-y-2">
              
              <div className="pt-4 border-t border-slate-100">
                <a
                  href={`mailto:${portfolioData.email}`}
                  className="flex items-center justify-center w-full px-4 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-md"
                >
                  Contact Now
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      <main>
        {/* Hero Section */}
        <section id="home" className="scroll-mt-20 pt-20 pb-16 lg:pt-32 lg:pb-24 px-4 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-semibold mb-6 animate-bounce">
                  Available for new opportunities
                </div>
                <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-tight mb-6">
                  Building the <span className="gradient-text">Future</span> of the Web
                </h1>
                <p className="text-lg lg:text-xl text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0">
                  Hi, I'm <span className="font-bold text-slate-900">{portfolioData.name}</span>. 
                  A Full Stack Web Developer based in {portfolioData.location}, specializing in high-performance digital experiences.
                </p>
                <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-12">
                  <a href="#projects" className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 flex items-center group active:scale-95">
                    View My Work
                    <ChevronRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <button 
                    onClick={handleAskAI}
                    className="bg-white text-slate-800 border-2 border-slate-200 px-8 py-4 rounded-xl font-bold hover:border-indigo-600 hover:text-indigo-600 transition-all flex items-center active:scale-95"
                  >
                    <MessageSquare size={20} className="mr-2" />
                    {isAiLoading ? 'Thinking...' : 'AI Pitch'}
                  </button>
                </div>

                {aiResponse && (
                  <div className="mb-12 p-6 bg-white border border-indigo-100 rounded-2xl shadow-sm relative animate-in fade-in zoom-in duration-500">
                    <div className="absolute -top-3 left-6 px-3 py-1 bg-indigo-600 text-white text-xs font-bold rounded-full uppercase tracking-wider">
                      AI Recruiter Pitch
                    </div>
                    <p className="italic text-slate-700 leading-relaxed text-lg">
                      "{aiResponse}"
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-center lg:justify-start space-x-6">
                  <a href={portfolioData.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-900 transition-colors"><Github size={28} /></a>
                  <a href={portfolioData.linkedIn} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-indigo-600 transition-colors"><Linkedin size={28} /></a>
                  <a href={`mailto:${portfolioData.email}`} className="text-slate-400 hover:text-red-500 transition-colors"><Mail size={28} /></a>
                </div>
              </div>
              <div className="hidden lg:block relative">
                <div className="absolute -top-12 -right-12 w-64 h-64 bg-indigo-200 rounded-full blur-3xl opacity-30 animate-pulse"></div>
                <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-purple-200 rounded-full blur-3xl opacity-30"></div>
                
                <div className="relative rounded-3xl overflow-hidden border-8 border-white shadow-2xl group cursor-pointer" onClick={triggerUpload}>
                  {profileImage ? (
                    <img 
                      src={profileImage} 
                      alt={portfolioData.name} 
                      className="w-full aspect-[4/5] object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).parentElement!.classList.add('bg-indigo-600');
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  ) : (
                    <div className="w-full aspect-[4/5] bg-indigo-600 flex flex-col items-center justify-center text-white p-12 text-center">
                      <span className="text-9xl font-black mb-4 drop-shadow-xl">{getInitials(portfolioData.name)}</span>
                      <p className="text-indigo-100 font-medium">Full Stack Developer</p>
                    </div>
                  )}
                  
                  {/* Overlay for image upload */}
                  <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white backdrop-blur-sm">
                    <Upload size={48} className="mb-4 animate-bounce" />
                    <span className="text-xl font-bold">Update Profile Photo</span>
                    <p className="text-sm text-slate-300 mt-2">Click to choose image</p>
                  </div>

                  <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-lg border border-white/50">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-full bg-indigo-500 flex items-center justify-center text-white">
                        <Terminal size={24} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">Tech Stack</p>
                        <p className="text-xs text-slate-500">React • Node.js • TypeScript</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="scroll-mt-20 py-24 bg-white px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 mb-4">Technical <span className="text-indigo-600">Arsenal</span></h2>
              <div className="w-24 h-1 bg-indigo-600 mx-auto rounded-full"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {portfolioData.skills.map((cat, idx) => (
                <div key={idx} className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-50 transition-all group">
                  <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-6 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                    {cat.category === "Frontend" && <Code size={28} />}
                    {cat.category === "Backend & APIs" && <Terminal size={28} />}
                    {cat.category === "Databases" && <Database size={28} />}
                    {cat.category === "Tools" && <Briefcase size={28} />}
                    {cat.category === "Soft Skills" && <User size={28} />}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">{cat.category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill, sIdx) => (
                      <span key={sIdx} className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:border-indigo-400 hover:text-indigo-600 transition-colors cursor-default">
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
        <section id="projects" className="scroll-mt-20 py-24 px-4 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div className="text-left">
                <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 mb-4">Featured <span className="text-indigo-600">Projects</span></h2>
                <p className="text-slate-600 text-lg max-w-xl">A selection of my recent works ranging from social platforms to enterprise-grade management systems.</p>
              </div>
              <a href={portfolioData.github} target="_blank" rel="noopener noreferrer" className="flex items-center text-indigo-600 font-bold hover:underline">
                Explore All on GitHub <ChevronRight size={20} />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {portfolioData.projects.map((project, idx) => (
                <div key={idx} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200 flex flex-col hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                  <div className="h-48 overflow-hidden relative group">
                    <img 
                      src={`https://picsum.photos/seed/${project.title.replace(/\s+/g, '')}/600/400`} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex items-end p-6">
                      <span className="px-3 py-1 bg-indigo-600 text-white text-xs font-bold rounded-full uppercase tracking-tighter">
                        {project.role}
                      </span>
                    </div>
                  </div>
                  <div className="p-8 flex-1 flex flex-col">
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">{project.title}</h3>
                    <ul className="space-y-2 mb-8 flex-1">
                      {project.description.slice(0, 3).map((desc, dIdx) => (
                        <li key={dIdx} className="flex items-start text-slate-600 text-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 mr-3 shrink-0"></span>
                          {desc}
                        </li>
                      ))}
                    </ul>
                    <div className="mb-6">
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.slice(0, 4).map((tech, tIdx) => (
                          <span key={tIdx} className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded text-xs font-semibold">
                            {tech}
                          </span>
                        ))}
                        {project.techStack.length > 4 && (
                          <span className="px-2 py-0.5 bg-slate-50 text-slate-400 rounded text-xs font-semibold">
                            +{project.techStack.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>
                    {project.link && project.link !== "#" && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-indigo-600 font-bold hover:text-indigo-800 transition-colors group/link">
                        View Project <ExternalLink size={16} className="ml-2 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience / Education / Certs */}
        <section id="experience" className="scroll-mt-20 py-24 bg-white px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Left Side: About & Education */}
              <div>
                <div className="mb-12">
                  <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center">
                    <User className="mr-3 text-indigo-600" /> Professional Summary
                  </h2>
                  <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 shadow-sm relative">
                    <div className="text-6xl absolute top-4 right-8 text-slate-200 font-serif opacity-50">"</div>
                    <p className="text-lg text-slate-600 leading-relaxed italic z-10 relative">
                      {portfolioData.summary}
                    </p>
                  </div>
                </div>

                <div className="mb-12">
                  <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center">
                    <GraduationCap className="mr-3 text-indigo-600" /> Education
                  </h2>
                  <div className="flex items-center p-6 bg-indigo-50 rounded-2xl border border-indigo-100">
                    <div className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center text-white mr-4 shrink-0">
                      <Award size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg">{portfolioData.education}</h4>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center">
                    <Award className="mr-3 text-indigo-600" /> Certifications
                  </h2>
                  <div className="space-y-4">
                    {portfolioData.certifications.map((cert, idx) => (
                      <div key={idx} className="flex justify-between items-center p-6 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-indigo-200 transition-colors">
                        <span className="font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">{cert.name}</span>
                        <span className="text-sm font-bold bg-white px-3 py-1 rounded-full text-indigo-600 border border-indigo-100">{cert.year}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Side: Contact Card & Quick Info */}
              <div className="lg:pl-8">
                <div className="sticky top-24">
                  <div className="bg-indigo-900 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-xl"></div>
                    <h2 className="text-4xl font-extrabold mb-8 tracking-tight">Let's <span className="text-indigo-400">Connect</span></h2>
                    
                    <div className="space-y-8 mb-12">
                      <div className="flex items-center group cursor-pointer" onClick={() => window.open(`mailto:${portfolioData.email}`)}>
                        <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mr-4 group-hover:bg-indigo-500 transition-all">
                          <Mail size={24} />
                        </div>
                        <div>
                          <p className="text-xs text-indigo-300 uppercase font-bold tracking-widest">Email</p>
                          <span className="text-lg font-medium group-hover:text-indigo-300 transition-colors">
                            {portfolioData.email}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center group">
                        <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mr-4 group-hover:bg-indigo-500 transition-all">
                          <Phone size={24} />
                        </div>
                        <div>
                          <p className="text-xs text-indigo-300 uppercase font-bold tracking-widest">Phone</p>
                          <p className="text-lg font-medium">{portfolioData.phone}</p>
                        </div>
                      </div>

                      <div className="flex items-center group">
                        <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mr-4 group-hover:bg-indigo-500 transition-all">
                          <MapPin size={24} />
                        </div>
                        <div>
                          <p className="text-xs text-indigo-300 uppercase font-bold tracking-widest">Location</p>
                          <p className="text-lg font-medium">{portfolioData.location}</p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <a href={portfolioData.linkedIn} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center p-4 bg-white/10 rounded-2xl hover:bg-white/20 transition-all font-bold">
                        <Linkedin size={20} className="mr-2" /> LinkedIn
                      </a>
                      <a href={portfolioData.github} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center p-4 bg-white/10 rounded-2xl hover:bg-white/20 transition-all font-bold">
                        <Github size={20} className="mr-2" /> GitHub
                      </a>
                    </div>
                  </div>

                  <div className="mt-8 p-8 bg-indigo-50 rounded-[2.5rem] border-2 border-dashed border-indigo-200">
                    <h3 className="text-xl font-bold text-slate-900 mb-4">Interests & Languages</h3>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {portfolioData.interests.map((interest, idx) => (
                        <span key={idx} className="px-3 py-1 bg-white rounded-full text-xs font-bold text-indigo-600 border border-indigo-100">
                          {interest}
                        </span>
                      ))}
                    </div>
                    <div className="flex space-x-6">
                      {portfolioData.languages.map((lang, idx) => (
                        <div key={idx} className="flex items-center">
                          <span className="w-2.5 h-2.5 rounded-full bg-green-500 mr-2 shadow-sm shadow-green-200"></span>
                          <span className="font-bold text-slate-700 tracking-tight">{lang}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="mb-8 md:mb-0">
            <div className="flex items-center space-x-2 mb-4 justify-center md:justify-start">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
                {getFirstLetter(portfolioData.name)}
              </div>
              <span className="text-xl font-bold tracking-tight">Aung Phyo Paing</span>
            </div>
            <p className="text-slate-400 text-sm max-w-xs text-center md:text-left">Building high-quality web experiences with modern tech stacks.</p>
            <p className="text-slate-500 text-xs mt-4 text-center md:text-left">© 2025. All Rights Reserved. Crafted with passion.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="text-slate-400 hover:text-white transition-colors text-sm font-semibold uppercase tracking-wider">{item.name}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
