import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Sparkles, Send, Trash2, Copy, FileSignature, Check, Loader2, RefreshCw } from 'lucide-react';
import { Message } from '../types';

interface AIDeskProps {
  toastMsg: (msg: string) => void;
}

export const AIDesk: React.FC<AIDeskProps> = ({ toastMsg }) => {
  const [activeTab, setActiveTab] = useState<'chat' | 'proposal'>('chat');
  
  // Chat State
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "Hello! I'm Alvin's AI representative counselor. You can ask me anything about his professional experiences, administrative skills, developer tools, or general suitability for your open role. Direct me with one of these quick triggers or write your own custom question!"
    }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  // Proposal State
  const [jobDescription, setJobDescription] = useState('');
  const [pitchTone, setPitchTone] = useState('professional & confident');
  const [generatedPitch, setGeneratedPitch] = useState('');
  const [isPitchLoading, setIsPitchLoading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  // Auto Scroll Chat
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isChatLoading]);

  // Send Message handler
  const sendMessage = async (textToSend?: string) => {
    const textQuery = textToSend || userInput.trim();
    if (!textQuery) return;

    // Add user message
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textQuery
    };
    
    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setUserInput('');
    setIsChatLoading(true);

    try {
      const currentOverrideKey = localStorage.getItem('GEMINI_API_KEY') || '';
      
      // Structure the full chat flow context
      const chatContextHistory = messages.concat(userMsg).map(msg => ({
        role: msg.sender === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          history: chatContextHistory,
          apiKeyOverride: currentOverrideKey
        })
      });

      if (res.ok) {
        const data = await res.json();
        setMessages(prev => [...prev, {
          id: `assistant-${Date.now()}`,
          sender: 'assistant',
          text: data.reply
        }]);
      } else {
        throw new Error("API Connection Failed");
      }
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, {
        id: `err-${Date.now()}`,
        sender: 'assistant',
        text: "I experienced a connection interruption. Please confirm your API configuration in the settings gear at the top right of this page and try again."
      }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'welcome',
        sender: 'assistant',
        text: "Hello! I'm Alvin's AI representative counselor. You can ask me anything about his professional experiences, administrative skills, developer tools, or general suitability for your open role. Direct me with one of these quick triggers or write your own custom question!"
      }
    ]);
    toastMsg("Conversation reset.");
  };

  // Generate Bespoke Proposal Letter
  const generateProposal = async () => {
    if (!jobDescription.trim()) {
      toastMsg("Please enter a job description first.");
      return;
    }

    setIsPitchLoading(true);
    setGeneratedPitch('');

    try {
      const currentOverrideKey = localStorage.getItem('GEMINI_API_KEY') || '';
      const response = await fetch('/api/pitch', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          jobDescription: jobDescription,
          tone: pitchTone,
          apiKeyOverride: currentOverrideKey
        })
      });

      if (response.ok) {
        const data = await response.json();
        setGeneratedPitch(data.pitch);
        toastMsg("Custom application pitch generated successfully!");
      } else {
        throw new Error("Proposal creation failed");
      }
    } catch (err) {
      console.error(err);
      setGeneratedPitch("Could not compile custom application draft. Please check your network connection or provide a custom API key in the upper settings.");
    } finally {
      setIsPitchLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (!generatedPitch) return;
    navigator.clipboard.writeText(generatedPitch);
    setIsCopied(true);
    toastMsg("Copied pitch draft directly to clipboard!");
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <section id="aidesk" className="animate-fade-in py-10 max-w-4xl mx-auto">
      {/* Title */}
      <div className="mb-8 text-center md:text-left">
        <h2 className="text-3xl font-bold text-slate-900 border-b-4 border-blue-600 pb-2 inline-block flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-blue-600" />
          Alvin's AI Desk
        </h2>
        <p className="text-slate-500 mt-2 text-sm sm:text-base">
          Interact with Alvin's AI Representative to audit his skills, generate immediate tailored hiring pitches, and ask questions.
        </p>
      </div>

      {/* Tab Navigation selectors */}
      <div className="flex border border-slate-200/50 bg-slate-100 p-1.5 rounded-xl mb-6">
        <button 
          onClick={() => setActiveTab('chat')}
          className={`flex-grow md:flex-initial text-center py-2.5 px-6 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer focus:outline-none ${
            activeTab === 'chat'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <MessageSquare className="w-4.5 h-4.5" />
          <span>Ask Alvin's AI Representative</span>
        </button>
        <button 
          onClick={() => setActiveTab('proposal')}
          className={`flex-grow md:flex-initial text-center py-2.5 px-6 rounded-lg font-semibold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer focus:outline-none ${
            activeTab === 'proposal'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <FileSignature className="w-4.5 h-4.5" />
          <span>Bespoke Pitch Draft</span>
        </button>
      </div>

      {/* Panel 1: Chat interface */}
      {activeTab === 'chat' && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col h-[520px] overflow-hidden">
          {/* Header */}
          <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
            <div className="flex items-center gap-3">
              <div className="relative">
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
                  AL
                </div>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm leading-tight">Alvin Manahan Lepardo (AI Representative)</h4>
                <span className="text-[10px] text-slate-400 font-medium">Virtual Advisor Active | Powered by Gemini 3.5</span>
              </div>
            </div>
            
            <button 
              onClick={clearChat}
              className="text-xs text-slate-400 hover:text-red-500 transition-colors flex items-center gap-1.5 cursor-pointer focus:outline-none p-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Reset Chat</span>
            </button>
          </div>

          {/* Messages block */}
          <div 
            ref={scrollRef}
            className="flex-grow overflow-y-auto p-4 space-y-4 bg-slate-50/50"
          >
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex gap-3 max-w-[85%] ${
                  msg.sender === 'user' ? 'ml-auto justify-end' : ''
                }`}
              >
                {msg.sender !== 'user' && (
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold text-xs flex items-center justify-center shadow-sm">
                    AL
                  </div>
                )}
                
                <div className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  msg.sender === 'user' 
                    ? 'bg-blue-600 text-white shadow-sm' 
                    : 'bg-white text-slate-800 border border-slate-200/50 shadow-sm'
                }`}>
                  <p>{msg.text}</p>
                  
                  {/* Render Quick Action Triggers ONLY inside Assistant's welcome message */}
                  {msg.id === 'welcome' && (
                    <div className="mt-3.5 pt-3 border-t border-slate-100 space-y-2">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Quick triggers:</p>
                      <button 
                        onClick={() => sendMessage("What administrative or virtual assistant tasks can Alvin handle?")}
                        className="text-left w-full text-xs font-semibold text-blue-600 hover:text-blue-800 hover:bg-blue-50 py-1.5 px-3 border border-blue-200/60 rounded-full block transition-all"
                      >
                        "What administrative tasks can Alvin handle?"
                      </button>
                      <button 
                        onClick={() => sendMessage("Tell me about Alvin's technical design tools (AutoCAD / Photoshop)?")}
                        className="text-left w-full text-xs font-semibold text-blue-600 hover:text-blue-800 hover:bg-blue-50 py-1.5 px-3 border border-blue-200/60 rounded-full block transition-all"
                      >
                        "What design tools is Alvin proficient with?"
                      </button>
                      <button 
                        onClick={() => sendMessage("What is Alvin's professional experience and email contacts?")}
                        className="text-left w-full text-xs font-semibold text-blue-600 hover:text-blue-800 hover:bg-blue-50 py-1.5 px-3 border border-blue-200/60 rounded-full block transition-all"
                      >
                        "How can I contact Alvin or inspect his resume?"
                      </button>
                    </div>
                  )}
                </div>

                {msg.sender === 'user' && (
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center shadow-sm">
                    You
                  </div>
                )}
              </div>
            ))}

            {isChatLoading && (
              <div className="flex gap-3 max-w-[85%]">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold text-xs flex items-center justify-center animate-spin">
                  AL
                </div>
                <div className="bg-white text-slate-400 border border-slate-100 rounded-2xl px-4 py-2.5 text-sm italic flex items-center gap-1.5 shadow-sm">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-600" />
                  <span>Alvin's clone is digesting information...</span>
                </div>
              </div>
            )}
          </div>

          {/* Typing Control input */}
          <div className="p-4 border-t border-slate-100 flex gap-2 bg-white">
            <input 
              type="text" 
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask a custom question (e.g. Is Alvin available for a full-time contract?)..."
              className="flex-grow px-4 py-2.5 border border-slate-200 rounded-full text-sm outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 focus:bg-white"
            />
            <button 
              onClick={() => sendMessage()}
              disabled={!userInput.trim() || isChatLoading}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white w-10 h-10 rounded-full flex items-center justify-center transition-colors shadow-sm cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Panel 2: Tailored Proposal interface */}
      {activeTab === 'proposal' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <FileSignature className="w-5 h-5 text-blue-600" />
              Bespoke Proposal Writer
            </h3>
            <p className="text-sm text-slate-500 mb-6 leading-relaxed">
              Copy and paste any specific job description, project details, or upwork requirements below. Our underlying Gemini algorithm will synthesize Alvin's background and craft a custom tailored draft alignment specifically.
            </p>

            <div className="space-y-4">
              <div>
                <label htmlFor="job-description" className="block text-xs font-semibold text-slate-700 uppercase mb-2">
                  Paste Job Description / Project Requirements
                </label>
                <textarea 
                  id="job-description"
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  rows={5}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 focus:bg-white"
                  placeholder="e.g. Looking for an administrative VA who handles email follow-ups, lead capture spreadsheets, and can occasionally help us update our landing webpage built on HTML/CSS..."
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="pitch-tone" className="block text-xs font-semibold text-slate-700 uppercase mb-2">
                    Preferred Writing Tone
                  </label>
                  <select 
                    id="pitch-tone"
                    value={pitchTone}
                    onChange={(e) => setPitchTone(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="confident & technical">Confident & Technical</option>
                    <option value="enthusiastic & conversational">Enthusiastic & Conversational</option>
                    <option value="direct & metrics-driven">Direct & Metrics-driven</option>
                    <option value="creative & entrepreneurial">Creative & Entrepreneurial</option>
                  </select>
                </div>
                
                <div className="flex items-end">
                  <button 
                    onClick={generateProposal}
                    disabled={isPitchLoading || !jobDescription.trim()}
                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                  >
                    {isPitchLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-white" />
                        <span>Composing Pitch...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>Generate Aligned Pitch</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Generated Result Output Box */}
          {(generatedPitch || isPitchLoading) && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 relative animate-fade-in">
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-bold text-xs uppercase tracking-wider text-blue-600">
                  Custom Job Proposal Letter
                </h4>
                
                {generatedPitch && (
                  <button 
                    onClick={copyToClipboard}
                    className="text-xs bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-blue-600 font-semibold py-1.5 px-3 rounded-md transition-colors flex items-center gap-1 cursor-pointer focus:outline-none"
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{isCopied ? "Copied!" : "Copy Clipboard"}</span>
                  </button>
                )}
              </div>
              
              <div className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200/60 whitespace-pre-line min-h-[150px]">
                {isPitchLoading ? (
                  <div className="flex flex-col items-center justify-center py-6 text-slate-400 space-y-2">
                    <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
                    <span className="text-xs font-semibold">Gemini is aligning Alvin's experience to your description...</span>
                  </div>
                ) : (
                  generatedPitch
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
