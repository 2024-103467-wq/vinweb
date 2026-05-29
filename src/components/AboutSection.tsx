import React, { useState, useRef } from 'react';
import { Volume2, VolumeX, User, Heart, Sparkles, Loader2 } from 'lucide-react';
import { biographicalInfo } from '../data';

interface AboutSectionProps {
  toastMsg: (msg: string) => void;
  onNavigateToAIDesk: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ toastMsg, onNavigateToAIDesk }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const speakBio = async () => {
    if (isPlaying) {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }

    setIsLoading(true);

    try {
      // Fetch TTS from our Express server Proxy
      const currentOverrideKey = localStorage.getItem('GEMINI_API_KEY') || '';
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: `Hi, I am Alvin. I am a versatile virtual assistant, technical operations specialist, and electrical designer. It is structured to deliver extreme support and efficiency to your business. Let's work together!`,
          apiKeyOverride: currentOverrideKey
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.audio) {
          // Play the Gemini-generated audio
          const audioUrl = `data:audio/wav;base64,${data.audio}`;
          const audio = new Audio(audioUrl);
          audioRef.current = audio;
          audio.onended = () => {
            setIsPlaying(false);
          };
          await audio.play();
          setIsPlaying(true);
          toastMsg("Playing Alvin's AI Generated Welcome Audio");
          setIsLoading(false);
          return;
        }
      }
      
      // Fallback: if server error or key missing, use browser's built-in SpeechSynthesis
      const utterance = new SpeechSynthesisUtterance(biographicalInfo.welcomePitchText);
      utterance.onend = () => {
        setIsPlaying(false);
      };
      
      // Find a premium English voice
      const voices = window.speechSynthesis.getVoices();
      const naturalVoice = voices.find(voice => voice.lang.startsWith('en') && voice.name.includes('Natural')) 
                         || voices.find(voice => voice.lang.startsWith('en'));
      if (naturalVoice) {
        utterance.voice = naturalVoice;
      }
      utterance.rate = 1.0;
      
      window.speechSynthesis.speak(utterance);
      setIsPlaying(true);
      toastMsg("Synthesizing welcome narration with local browser voice");
    } catch (err) {
      console.error("Audio playback error, falling back:", err);
      // Fallback fallback
      const utterance = new SpeechSynthesisUtterance(biographicalInfo.welcomePitchText);
      utterance.onend = () => setIsPlaying(false);
      window.speechSynthesis.speak(utterance);
      setIsPlaying(true);
    } finally {
      setIsLoading(false);
    }
  };

  const categories = [
    "Virtual Assistant",
    "AutoCAD Electrical Design",
    "Project Planning",
    "Data Entry",
    "E-commerce (Amazon FBA)",
    "Executive Assistance",
    "Calendar Management",
    "Customer Service",
    "Website Developer",
    "Database Support"
  ];

  return (
    <section id="about" className="animate-fade-in py-10 max-w-4xl mx-auto">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b-4 border-blue-600 pb-2 mb-8">
        <h2 className="text-3xl font-bold text-slate-900 inline-block">About Me</h2>
        
        {/* Dynamic TTS pitch player button */}
        <button 
          onClick={speakBio}
          disabled={isLoading}
          className={`cursor-pointer border text-sm font-semibold py-2 px-5 rounded-full flex items-center gap-2.5 transition-all shadow-sm ${
            isPlaying 
              ? 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100' 
              : 'bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100'
          }`}
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
          ) : isPlaying ? (
            <VolumeX className="w-4 h-4" />
          ) : (
            <Volume2 className="w-4 h-4 animate-pulse" />
          )}
          
          <span>{isLoading ? "Generating audio..." : isPlaying ? "Stop Welcome Pitch" : "Hear Alvin's Welcome Pitch"}</span>

          {/* Sound wave visualizer animation */}
          {isPlaying && (
            <div className="flex items-end gap-[2px] h-4.5 ml-1">
              <span className="w-[3px] bg-red-600 animate-[bounce_0.8s_infinite] h-1" />
              <span className="w-[3px] bg-red-600 animate-[bounce_0.8s_infinite_0.15s] h-1" />
              <span className="w-[3px] bg-red-600 animate-[bounce_0.8s_infinite_0.3s] h-1" />
              <span className="w-[3px] bg-red-600 animate-[bounce_0.8s_infinite_0.45s] h-1" />
            </div>
          )}
        </button>
      </div>
      
      {/* Bio Cards Details */}
      <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 border border-slate-100 space-y-6">
        <div>
          <h3 className="text-xl font-bold text-slate-800 mb-3 md:text-2xl leading-snug">
            A versatile General Virtual Assistant and Technical Operations Specialist.
          </h3>
          <p className="text-slate-600 leading-relaxed mb-4 text-sm sm:text-base">
            {biographicalInfo.aboutDetailed}
          </p>
          <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
            {biographicalInfo.aboutSecondary}
          </p>
        </div>

        {/* Detailed Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-slate-100 pt-8 mt-4">
          <div>
            <h4 className="font-bold text-slate-900 mb-4 flex items-center text-sm uppercase tracking-wider text-slate-500">
              <User className="w-4.5 h-4.5 text-blue-600 mr-2" />
              Personal details
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex sm:block xl:flex">
                <span className="font-medium text-slate-500 w-24 flex-shrink-0 block sm:inline">Email:</span>
                <span className="text-slate-700 font-mono break-all">{biographicalInfo.email}</span>
              </li>
              <li className="flex sm:block xl:flex">
                <span className="font-medium text-slate-500 w-24 flex-shrink-0 block sm:inline">Location:</span>
                <span className="text-slate-700 font-medium">{biographicalInfo.location}</span>
              </li>
              <li className="flex sm:block xl:flex">
                <span className="font-medium text-slate-500 w-24 flex-shrink-0 block sm:inline">Availability:</span>
                <span className="text-slate-700 bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-xs font-semibold">{biographicalInfo.freelanceStatus}</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-4 flex items-center text-sm uppercase tracking-wider text-slate-500">
              <Heart className="w-4.5 h-4.5 text-red-500 mr-2" />
              Primary Competencies
            </h4>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat, i) => (
                <span 
                  key={i} 
                  className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-medium border border-slate-200/50 hover:bg-slate-200 hover:text-slate-900 transition-colors"
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100 flex justify-center">
          <button 
            onClick={onNavigateToAIDesk}
            className="text-xs sm:text-sm bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-2.5 px-6 rounded-full shadow hover:shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 animate-pulse" />
            <span>Consult Alvin's AI Clone for Hiring Matches</span>
          </button>
        </div>
      </div>
    </section>
  );
};
