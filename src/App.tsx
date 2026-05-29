import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { AboutSection } from './components/AboutSection';
import { ResumeSection } from './components/ResumeSection';
import { ToolsGrid } from './components/ToolsGrid';
import { AIDesk } from './components/AIDesk';
import { ContactSection } from './components/ContactSection';
import { Sparkles, ArrowRight, Github, Facebook, Instagram, Linkedin, Briefcase, Video, Cpu, FileText } from 'lucide-react';
import { biographicalInfo, portfolioItems } from './data';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [toast, setToast] = useState<{ visible: boolean; message: string }>({ visible: false, message: '' });

  const triggerToast = (msg: string) => {
    setToast({ visible: true, message: msg });
    setTimeout(() => {
      setToast(prev => ({ ...prev, visible: false }));
    }, 3500);
  };

  const handlePortfolioClick = (url: string) => {
    if (url && url !== '#') {
      window.open(url, '_blank', 'noreferrer');
    } else {
      setActiveSection('contact');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      triggerToast("Forwarding to contact list to order a custom job inquiry!");
    }
  };

  return (
    <div className="text-slate-800 antialiased min-h-screen flex flex-col relative bg-slate-50/50">
      
      {/* Interactive Sticky Top Navigation */}
      <Navigation 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
        toastMsg={triggerToast} 
      />

      {/* Main Container Area */}
      <main className="flex-grow max-w-6xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        
        {/* VIEW 1: HOME/HERO VIEW */}
        {activeSection === 'home' && (
          <div className="animate-fade-in flex flex-col lg:flex-row items-center justify-center min-h-[75vh] gap-10 py-8 lg:py-16">
            <div className="lg:w-1/2 text-center lg:text-left space-y-6">
              
              <div className="flex flex-col sm:flex-row items-center gap-3 justify-center lg:justify-start">
                <p className="text-blue-600 font-bold tracking-wider uppercase text-sm">Hello, I'm</p>
                <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5 border border-blue-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse"></span>
                  AI representative Enabled
                </span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-none">
                {biographicalInfo.name}
              </h1>
              
              <h2 className="text-xl sm:text-2xl text-slate-600 font-light tracking-wide">
                Virtual Assistant | AutoCAD Electrical Designer | Developer | Designer
              </h2>
              
              <p className="text-slate-500 leading-relaxed max-w-lg mx-auto lg:mx-0 text-sm sm:text-base">
                {biographicalInfo.welcomePitchText}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start pt-4">
                <button 
                  onClick={() => {
                    setActiveSection('aidesk');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full transition-all shadow hover:shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4.5 h-4.5 animate-pulse" />
                  <span>Try AI Desk</span>
                </button>
                <button 
                  onClick={() => {
                    setActiveSection('portfolio');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-white border border-slate-200 hover:border-slate-300 text-slate-700 font-semibold py-3 px-8 rounded-full transition-all cursor-pointer"
                >
                  View My Work
                </button>
              </div>

              {/* Verified Direct Social redirection links matching description */}
              <div className="flex gap-5 justify-center lg:justify-start pt-6 text-slate-400 items-center">
                <a 
                  href={biographicalInfo.socials.facebook} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-blue-600 transition-colors p-1" 
                  title="Facebook Profile"
                >
                  <Facebook className="w-6 h-6" />
                </a>
                <a 
                  href={biographicalInfo.socials.instagram} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-pink-600 transition-colors p-1" 
                  title="Instagram Page"
                >
                  <Instagram className="w-6 h-6" />
                </a>
                <a 
                  href={biographicalInfo.socials.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-blue-700 transition-colors p-1" 
                  title="LinkedIn Network"
                >
                  <Linkedin className="w-6 h-6" />
                </a>
                <a 
                  href={biographicalInfo.socials.upwork} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-green-600 transition-colors p-1" 
                  title="Upwork Profile"
                >
                  <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                    <path d="M18.56 3.28a4.93 4.93 0 0 0-4.88 4.03c-.96-1.48-1.68-3.12-2.13-4.64H7.59v6.17c0 1.63-.66 3.16-1.87 4.3A6.16 6.16 0 0 1 1.2 14.3v3.82c3.1 0 6.01-1.2 8.21-3.38 1.4-1.39 2.36-3.13 2.77-5.01 1.05 1.57 2.45 2.87 4.14 3.73v5.12h4.15v-6.17c0-1.63.66-3.16 1.87-4.3a6.16 6.16 0 0 1 4.39-1.65V3.28h-4.13z"/>
                  </svg>
                </a>
              </div>
            </div>

            <div className="lg:w-1/2 flex justify-center">
              {/* Beautiful, Glowing Avatar Card which fallbacks safely */}
              <div className="relative group">
                <div className="absolute inset-0 bg-blue-500 rounded-2xl blur-3xl opacity-15 group-hover:opacity-25 transition-opacity duration-500"></div>
                <div className="w-64 h-80 sm:w-80 sm:h-96 bg-white border border-slate-100 rounded-2xl shadow-lg p-3 relative overflow-hidden transition-all group-hover:scale-[1.02] duration-300">
                  <div className="w-full h-full bg-gradient-to-tr from-blue-600 to-indigo-700 rounded-xl relative flex flex-col items-center justify-center p-6 text-white overflow-hidden">
                    
                    {/* Glowing background meshes */}
                    <div className="absolute -top-12 -left-12 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse" />
                    <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-blue-400/20 rounded-full blur-xl animate-pulse" />

                    {/* Initials Label */}
                    <span className="font-mono text-7xl font-extrabold tracking-tight opacity-20 absolute top-4 left-4">AL</span>
                    
                    {/* Visual Avatar symbol */}
                    <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-4xl font-black mb-4 z-10 shadow">
                      AL
                    </div>

                    <p className="font-bold tracking-wide text-sm mb-1 uppercase z-10 text-blue-200">Technical Companion</p>
                    <h3 className="font-extrabold text-xl text-center leading-tight mb-2 z-10">Alvin M. Lepardo</h3>
                    <p className="text-xs text-white/80 text-center uppercase tracking-widest font-mono bg-white/10 backdrop-blur px-3 py-1.5 rounded-full z-10 border border-white/5">
                      Available for Hire
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: ABOUT VIEW */}
        {activeSection === 'about' && (
          <AboutSection 
            toastMsg={triggerToast} 
            onNavigateToAIDesk={() => {
              setActiveSection('aidesk');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* VIEW 3: RESUME VIEW */}
        {activeSection === 'resume' && <ResumeSection />}

        {/* VIEW 4: PORTFOLIO VIEW */}
        {activeSection === 'portfolio' && (
          <div className="animate-fade-in py-10 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-2 border-b-4 border-blue-600 pb-2 inline-block">
              Portfolio
            </h2>
            <p className="text-sm sm:text-base text-slate-500 mb-8 max-w-xl">
              A meticulously organized collection of digital layouts, custom video assets, and AutoCAD wiring drafts.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {portfolioItems.map((item, idx) => (
                <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-slate-100/85 group flex flex-col">
                  {/* Decorative High-Contrast Gradient Visual Headers for Projects */}
                  <div className={`h-40 relative flex items-center justify-center p-4 overflow-hidden ${
                    item.image === 'designs_publications' ? 'bg-gradient-to-tr from-pink-500 to-rose-600' :
                    item.image === 'videos' ? 'bg-gradient-to-tr from-indigo-500 to-purple-600' :
                    'bg-gradient-to-tr from-blue-500 to-cyan-600'
                  }`}>
                    <div className="text-white text-center flex flex-col items-center">
                      {item.image === 'designs_publications' ? <Briefcase className="w-10 h-10 mb-1" /> :
                       item.image === 'videos' ? <Video className="w-10 h-10 mb-1" /> :
                       <Cpu className="w-10 h-10 mb-1" />}
                      <span className="text-[10px] uppercase font-bold tracking-widest opacity-80">{item.title}</span>
                    </div>
                  </div>

                  <div className="p-5 flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="text-base font-bold text-slate-900 mb-2 leading-snug">{item.title}</h3>
                      <p className="text-xs text-slate-500 leading-relaxed mb-4 h-16 overflow-hidden">
                        {item.desc}
                      </p>
                    </div>
                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {item.tags.map((tag, tIdx) => (
                          <span key={tIdx} className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <button 
                        onClick={() => handlePortfolioClick(item.link)}
                        className="w-full py-2 bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-blue-600 font-semibold rounded-lg text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer border border-slate-100"
                      >
                        <span>Request Access Portfolio</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 5: TOOLS VIEW */}
        {activeSection === 'tools' && <ToolsGrid />}

        {/* VIEW 6: AI ASSISTANT DESK VIEW */}
        {activeSection === 'aidesk' && <AIDesk toastMsg={triggerToast} />}

        {/* VIEW 7: CONTACT CHANNELS */}
        {activeSection === 'contact' && <ContactSection toastMsg={triggerToast} />}

      </main>

      {/* Dynamic tactile Toast block */}
      <div className={`fixed bottom-4 left-4 z-[99] bg-slate-900 text-white text-xs sm:text-sm px-4.5 py-3 rounded-xl shadow-xl flex items-center gap-2.5 transition-all duration-300 ${
        toast.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 pointer-events-none'
      }`}>
        <Sparkles className="w-4 h-4 text-blue-400" />
        <span className="font-semibold text-slate-100">{toast.message}</span>
      </div>

      {/* Simple elegant footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-500 text-xs sm:text-sm">
          <p>
            &copy; {new Date().getFullYear()} Alvin Manahan Lepardo. Powered securely by Antigravity and Gemini.
          </p>
          <div className="flex space-x-4 items-center">
            <a href={biographicalInfo.socials.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">Facebook</a>
            <a href={biographicalInfo.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-pink-600 transition-colors">Instagram</a>
            <a href={biographicalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-blue-700 transition-colors">LinkedIn</a>
            <a href={biographicalInfo.socials.upwork} target="_blank" rel="noopener noreferrer" className="hover:text-green-600 fill-current">Upwork</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
