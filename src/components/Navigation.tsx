import React, { useState } from 'react';
import { Settings, Menu, X, Sparkles, Brain, Check, RefreshCw } from 'lucide-react';
import { biographicalInfo } from '../data';

interface NavigationProps {
  activeSection: string;
  setActiveSection: (sec: string) => void;
  toastMsg: (msg: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeSection, setActiveSection, toastMsg }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState(() => localStorage.getItem('GEMINI_API_KEY') || '');

  const sections = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'resume', label: 'Resume' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'tools', label: 'Tools' },
    { id: 'aidesk', label: 'AI Desk', premium: true },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const saveSettings = () => {
    const trimmed = apiKeyInput.trim();
    if (trimmed) {
      localStorage.setItem('GEMINI_API_KEY', trimmed);
      toastMsg("Gemini API key updated successfully!");
    } else {
      localStorage.removeItem('GEMINI_API_KEY');
      toastMsg("Removed custom key. System defaults enabled.");
    }
    setSettingsOpen(false);
    // Dispatch a custom event so other components know the key updated
    window.dispatchEvent(new Event('api-key-changed'));
  };

  const clearSettings = () => {
    setApiKeyInput('');
    localStorage.removeItem('GEMINI_API_KEY');
    toastMsg("Restored default server API configuration.");
    setSettingsOpen(false);
    window.dispatchEvent(new Event('api-key-changed'));
  };

  return (
    <>
      {/* Navigation Header */}
      <nav className="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            
            {/* Logo and Branding */}
            <div className="flex items-center">
              <button 
                onClick={() => handleNavClick('home')} 
                className="text-xl font-bold text-blue-600 tracking-tight flex items-center cursor-pointer focus:outline-none"
              >
                Alvin<span className="text-slate-800">.</span>
                <span className="ml-2 text-[10px] sm:text-xs bg-blue-100 text-blue-700 font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse"></span>
                  AI Powered
                </span>
              </button>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-6">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => handleNavClick(section.id)}
                  className={`px-1 py-5 text-sm font-medium transition-colors border-b-2 cursor-pointer focus:outline-none flex items-center gap-1.5 ${
                    activeSection === section.id
                      ? 'text-blue-600 border-blue-600 font-semibold'
                      : 'text-slate-600 border-transparent hover:text-blue-600 hover:border-blue-600'
                  }`}
                >
                  {section.premium && <Sparkles className="w-3.5 h-3.5 text-blue-500 animate-pulse" />}
                  {section.label}
                </button>
              ))}
              
              {/* Settings Cog */}
              <button 
                onClick={() => setSettingsOpen(true)}
                className="text-slate-400 hover:text-slate-600 transition-colors p-2 focus:outline-none cursor-pointer"
                title="AI Settings"
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile menu triggers */}
            <div className="md:hidden flex items-center space-x-1">
              <button 
                onClick={() => setSettingsOpen(true)}
                className="text-slate-400 hover:text-slate-600 transition-colors p-2 focus:outline-none"
                title="AI Settings"
              >
                <Settings className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-slate-500 hover:text-slate-900 focus:outline-none p-2"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Nav Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => handleNavClick(section.id)}
                  className={`w-full text-left block px-3 py-2 rounded-md text-base font-medium focus:outline-none cursor-pointer flex items-center gap-2 ${
                    activeSection === section.id
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-slate-700 hover:text-blue-600 hover:bg-slate-50'
                  }`}
                >
                  {section.premium && <Sparkles className="w-4 h-4 text-blue-500" />}
                  {section.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Settings Side Drawer Backdrop overlay */}
      {settingsOpen && (
        <div 
          onClick={() => setSettingsOpen(false)}
          className="fixed inset-0 bg-black/20 z-[90] transition-opacity duration-300"
        />
      )}

      {/* Settings Side Drawer Panel */}
      <div className={`fixed inset-y-0 right-0 w-80 bg-white shadow-2xl z-[100] transform transition-transform duration-300 ease-in-out border-l border-slate-200 flex flex-col ${
        settingsOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="p-6 h-full flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 flex items-center gap-2 text-base">
                <Brain className="w-5 h-5 text-blue-600" />
                AI API Configuration
              </h3>
              <button 
                onClick={() => setSettingsOpen(false)} 
                className="text-slate-400 hover:text-slate-600 text-xl cursor-pointer p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="py-6 space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Gemini API Override Key
                </label>
                <input 
                  type="password" 
                  value={apiKeyInput}
                  onChange={(e) => setApiKeyInput(e.target.value)}
                  placeholder="Enter custom API Key..." 
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Leave empty to let the background AI Studio platform handle the key securely via server environments.
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <h4 className="text-xs font-semibold text-slate-700 uppercase mb-2">Systems Active</h4>
                <ul className="space-y-2 text-xs text-slate-600">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> 
                    <strong>AI Desk Chat:</strong> gemini-3.5-flash
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> 
                    <strong>Speech synthesis:</strong> gemini-3.1-flash-tts-preview
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex gap-2">
            <button 
              onClick={saveSettings} 
              className="flex-grow bg-blue-600 text-white text-sm font-medium py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
            >
              Save Configuration
            </button>
            <button 
              onClick={clearSettings} 
              className="bg-slate-100 text-slate-600 text-sm font-medium py-2 px-3 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer flex items-center justify-center" 
              title="Reset configuration"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
