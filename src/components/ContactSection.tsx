import React, { useState } from 'react';
import { Send, CheckCircle, ExternalLink, Mail, User, BookOpen, MessageSquare, Loader2 } from 'lucide-react';
import { biographicalInfo } from '../data';

interface ContactSectionProps {
  toastMsg: (msg: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ toastMsg }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const mailtoUrl = `mailto:${biographicalInfo.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent("Name: " + formData.name + "\nEmail: " + formData.email + "\n\n" + formData.message)}`;

    try {
      const response = await fetch('https://formspree.io/f/xoqgkeev', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          _replyto: formData.email,
          _subject: formData.subject,
          message: formData.message
        })
      });

      if (response.ok) {
        setIsSuccess(true);
        toastMsg("Your inquiry was sent successfully via Formspree!");
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setIsSuccess(false), 6000);
      } else {
        throw new Error("API submission error, executing local mailto redirection fallback.");
      }
    } catch (err) {
      console.warn("API direct contact submission failed, loading browser mailto editor.", err);
      window.location.href = mailtoUrl;
      toastMsg("Inquiry submitted via your browser mail client!");
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="animate-fade-in py-10">
      
      {/* Centered Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-slate-900 mb-2 border-b-4 border-blue-600 pb-2 inline-block">
          Get In Touch
        </h2>
        <p className="text-sm sm:text-lg text-slate-600 mt-4 max-w-2xl mx-auto leading-relaxed">
          Ready to streamline your business operations, automate workflows, or build responsive digital experiences?{' '}
          <span className="font-semibold text-blue-600 block sm:inline">
            If you want to work with me, please reach out through my direct contacts!
          </span>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
        
        {/* Direct Channel Cards (Left Grid - Spans 5 columns) */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-1.5">
            <Mail className="w-4 h-4 text-blue-600" />
            Direct Contact Channels
          </h3>

          {/* Discord Card */}
          <div className="flex items-center gap-4 p-3 rounded-xl bg-indigo-50/50 border border-indigo-100/50 hover:bg-indigo-50 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-[#5865F2] text-white flex items-center justify-center text-xl shadow-sm">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 127.14 96.36">
                <path d="M107.7 8.07A105.15 105.15 0 0 0 77.26 0a77.19 77.19 0 0 0-3.3 6.83A96.67 96.67 0 0 0 53.22 6.83 77.19 77.19 0 0 0 49.88 0 105.15 105.15 0 0 0 19.44 8.07C3.66 31.58 1.86 54.65 2.63 77.53a105.15 105.15 0 0 0 32.32 16.36 77.7 77.7 0 0 0 6.77-11.08 68.43 68.43 0 0 1-10.23-4.9c.86-.63 1.72-1.31 2.53-2a75.14 75.14 0 0 0 72 0c.81.71 1.67 1.4 2.53 2a68.43 68.43 0 0 1-10.23 4.9 77.7 77.7 0 0 0 6.77 11.08 105.15 105.15 0 0 0 32.32-16.36C125.28 54.65 123.48 31.58 107.7 8.07ZM42.45 65.69C36.18 65.69,31 60,31 53S36.18,40.36,42.45,40.36,53.84,46,53.84,53,48.72,65.69,42.45,65.69Zm42.24 0C78.41,65.69,73.24,60,73.24,53S78.41,40.36,84.69,40.36,96.08,46,96.08,53,91,65.69,84.69,65.69Z" />
              </svg>
            </div>
            <div className="flex-grow min-w-0">
              <span className="block text-[10px] font-bold text-indigo-500 uppercase tracking-wide">Discord</span>
              <span className="block text-sm font-bold text-slate-800 truncate">Axevin</span>
              <span className="block text-[10px] text-slate-400 font-medium">ID: 728163083050156052</span>
            </div>
          </div>

          {/* Telegram Card */}
          <a 
            href="https://t.me/+639951086606" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-4 p-3 rounded-xl bg-sky-50/50 border border-sky-100/50 hover:bg-sky-50 transition-colors group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-[#0088cc] text-white flex items-center justify-center text-xl shadow-sm">
              <svg className="w-5.5 h-5.5 fill-current" viewBox="0 0 24 24">
                <path d="M11.94 4.5c-4.14 0-6.84 2.84-6.84 6.2 0 2.25.86 4.26 2.69 5.01L6 21l3.5-3.5h5.5l1.5 1.5 4.5-4.5V4.5H11.94zm0 2.5a5.5 5.5 0 0 1 5.5 5.5c0 3.03-2.5 5.5-5.5 5.5L7.5 18l1.5-1.5L6.5 14H11.94c3.03 0 5.5-2.47 5.5-5.5a5.5 5.5 0 0 0-5.5-5.5z" />
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.02-1.96 1.24-5.54 3.65-.52.36-.97.53-1.35.52-.42-.01-1.23-.24-1.83-.44-.74-.24-1.33-.37-1.28-.79.03-.22.33-.44.9-.67L15.42 8.4c1.38-.58 2.66-.66 3.56-.54.33.04 1.01.24 1.34.56.28.27.32.74.32 1.18z" />
              </svg>
            </div>
            <div className="flex-grow min-w-0">
              <span className="block text-[10px] font-bold text-sky-500 uppercase tracking-wide">Telegram</span>
              <span className="block text-sm font-bold text-slate-800 truncate group-hover:text-sky-500 transition-colors">09951086606</span>
            </div>
            <ExternalLink className="w-3.5 h-3.5 text-slate-300 group-hover:text-sky-500 transition-colors mr-1" />
          </a>

          {/* WhatsApp Card */}
          <a 
            href="https://wa.me/639951086606" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-4 p-3 rounded-xl bg-emerald-50/50 border border-emerald-100/50 hover:bg-emerald-50 transition-colors group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-[#25D366] text-white flex items-center justify-center text-xl shadow-sm">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.335 4.975L2 22l5.135-1.348a9.947 9.947 0 0 0 4.873 1.258c5.507 0 9.99-4.478 9.99-9.984S17.52 2 12.012 2zm5.72 14.156c-.25.7-.384 1.15-.812 1.636-.363.413-.836.75-1.52.883-.553.108-1.564.218-3.076-.407-1.543-.637-2.673-2.072-3.413-3.15-.75-.1-1.332-.78-1.748-1.32-.937-1.22-1.585-2.735-1.585-4.135 0-1.423.518-2.223 1.11-2.822.25-.25.568-.313.754-.313.18-.01.36-.01.52.01.17 0 .4.045.617.514.223.473.748 1.834.814 1.97.062.135.104.293.018.473-.083.18-.12.285-.248.435-.128.15-.262.338-.375.45-.128.127-.262.262-.113.518.15.255.66 1.09 1.417 1.763.975.87 1.793 1.14 2.05 1.27.255.127.4-.1$.495-.21.1-.11.413-.48.525-.65.112-.165.225-.135.383-.075.158.06 1.012.48 1.184.56.173.083.285.12.33.2.045.075.045.44-.2.115z" />
              </svg>
            </div>
            <div className="flex-grow min-w-0">
              <span className="block text-[10px] font-bold text-emerald-600 uppercase tracking-wide">WhatsApp</span>
              <span className="block text-sm font-bold text-slate-800 truncate group-hover:text-emerald-600 transition-colors">0995 108 6606</span>
            </div>
            <ExternalLink className="w-3.5 h-3.5 text-slate-300 group-hover:text-emerald-500 transition-colors mr-1" />
          </a>

          {/* Viber Card */}
          <a 
            href="https://viber.click/639951086606" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-4 p-3 rounded-xl bg-purple-50/50 border border-purple-100/50 hover:bg-purple-50 transition-colors group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-[#7360F2] text-white flex items-center justify-center text-xl shadow-sm">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M19.38 2.02A17.96 17.96 0 0 0 12 0a17.96 17.96 0 0 0-7.38 2.02l-.24.13A17.91 17.91 0 0 0 .15 9.3l-.01.26a17.91 17.91 0 0 0 .15 7.15l-.13.23a17.91 17.91 0 0 0 7.45 6.96l.16.03h.3a17.95 17.95 0 0 0 8.06-2.02h.16V17.5h.3a17.91 17.91 0 0 0 7.4-6.9l.01-.26a17.91 17.91 0 0 0-.15-7.15l.13-.23a17.95 17.95 0 0 0-4.6-1.94zM16.32 15s-.75-1.12-1-.38a3.1 3.1 0 0 1-1.13.75s-3-1.13-4.5-2.62-2.63-4.5-2.63-4.5a3.1 3.1 0 0 1 .75-1.13c.75-.24-.38-1-.38-1s-.75-1.87-1.12-1.87a1.5 1.5 0 0 0-1.13.75S4 6.75 5.5 10.5a18.2 18.2 0 0 0 8 8c3.75 1.5 5.12.38 5.12.38a1.5 1.5 0 0 0 .75-1.13c0-.38-1.88-1.13-1.88-1.13l-1.17-.12z" />
              </svg>
            </div>
            <div className="flex-grow min-w-0">
              <span className="block text-[10px] font-bold text-purple-600 uppercase tracking-wide">Viber</span>
              <span className="block text-sm font-bold text-slate-800 truncate group-hover:text-purple-600 transition-colors">0995 108 6606</span>
            </div>
            <ExternalLink className="w-3.5 h-3.5 text-slate-300 group-hover:text-purple-500 transition-colors mr-1" />
          </a>

          {/* Upwork Card */}
          <a 
            href={biographicalInfo.socials.upwork} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-4 p-3 rounded-xl bg-green-50/50 border border-green-100/50 hover:bg-green-50 transition-colors group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-[#14a800] text-white flex items-center justify-center text-lg shadow-sm">
              <svg className="w-5.5 h-5.5 fill-current" viewBox="0 0 24 24">
                <path d="M18.56 3.28a4.93 4.93 0 0 0-4.88 4.03c-.96-1.48-1.68-3.12-2.13-4.64H7.59v6.17c0 1.63-.66 3.16-1.87 4.3A6.16 6.16 0 0 1 1.2 14.3v3.82c3.1 0 6.01-1.2 8.21-3.38 1.4-1.39 2.36-3.13 2.77-5.01 1.05 1.57 2.45 2.87 4.14 3.73v5.12h4.15v-6.17c0-1.63.66-3.16 1.87-4.3a6.16 6.16 0 0 1 4.39-1.65V3.28h-4.13z"/>
              </svg>
            </div>
            <div className="flex-grow min-w-0">
              <span className="block text-[10px] font-bold text-green-600 uppercase tracking-wide">Upwork</span>
              <span className="block text-sm font-bold text-slate-800 truncate group-hover:text-green-600 transition-colors">Alvin Manahan Lepardo</span>
            </div>
            <ExternalLink className="w-3.5 h-3.5 text-slate-300 group-hover:text-green-500 transition-colors mr-1" />
          </a>

          {/* LinkedIn Card */}
          <a 
            href={biographicalInfo.socials.linkedin} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-4 p-3 rounded-xl bg-blue-50/50 border border-blue-100/50 hover:bg-blue-50 transition-colors group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-[#0077b5] text-white flex items-center justify-center text-xl shadow-sm">
              <svg className="w-5.5 h-5.5 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </div>
            <div className="flex-grow min-w-0">
              <span className="block text-[10px] font-bold text-blue-600 uppercase tracking-wide">LinkedIn</span>
              <span className="block text-sm font-bold text-slate-800 truncate group-hover:text-blue-600 transition-colors">Alvin Lepardo</span>
            </div>
            <ExternalLink className="w-3.5 h-3.5 text-slate-300 group-hover:text-blue-500 transition-colors mr-1" />
          </a>

          {/* Instagram Card */}
          <a 
            href={biographicalInfo.socials.instagram} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-4 p-3 rounded-xl bg-pink-50/50 border border-pink-100/50 hover:bg-pink-50 transition-colors group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-yellow-500 to-pink-500 text-white flex items-center justify-center text-xl shadow-sm">
              <svg className="w-5.5 h-5.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
              </svg>
            </div>
            <div className="flex-grow min-w-0">
              <span className="block text-[10px] font-bold text-pink-600 uppercase tracking-wide">Instagram</span>
              <span className="block text-sm font-bold text-slate-800 truncate group-hover:text-pink-600 transition-colors">eengr_vin</span>
            </div>
            <ExternalLink className="w-3.5 h-3.5 text-slate-300 group-hover:text-pink-500 transition-colors mr-1" />
          </a>
        </div>

        {/* Modern Contact Form (Right Grid - Spans 7 columns) */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-6 flex items-center gap-1.5">
            <Send className="w-4 h-4 text-blue-600" />
            Or Send an Instant Inquiry
          </h3>
          
          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Your Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-slate-50/50"
                    placeholder="John Doe"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="email" className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Your Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-slate-50/50"
                    placeholder="johndoe@example.com"
                    required
                  />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block text-xs font-semibold text-slate-600 mb-1.5">
                Message Subject
              </label>
              <div className="relative">
                <BookOpen className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-slate-50/50"
                  placeholder="Hiring Collaboration / Gig opportunity"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-semibold text-slate-600 mb-1.5">
                Message Body
              </label>
              <div className="relative">
                <MessageSquare className="absolute left-3 top-3 text-slate-400 w-4 h-4" />
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-slate-50/50 resize-y"
                  placeholder="Describe your requirements or job openings..."
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin text-white" />
                  <span>Transmitting...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Direct Email</span>
                </>
              )}
            </button>

            {/* Success Prompt Overlay banner inside form card */}
            {isSuccess && (
              <div className="p-3 bg-green-50 text-green-700 border border-green-200 rounded-lg text-center text-xs sm:text-sm font-medium flex items-center justify-center gap-2">
                <CheckCircle className="w-4.5 h-4.5 text-green-600" />
                <span>Message submitted successfully! I will reach out shortly.</span>
              </div>
            )}
          </form>
        </div>

      </div>
    </section>
  );
};
