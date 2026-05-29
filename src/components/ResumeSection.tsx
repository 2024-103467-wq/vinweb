import React from 'react';
import { Briefcase, GraduationCap, Award, FileText } from 'lucide-react';
import { experiences, educationList, skillsList } from '../data';

export const ResumeSection: React.FC = () => {
  return (
    <section id="resume" className="animate-fade-in py-10">
      
      {/* Resume Section Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b-4 border-blue-600 pb-2 mb-10">
        <h2 className="text-3xl font-bold text-slate-900 inline-block">Resume</h2>
        
        {/* CV / Resume Download Mock Files buttons */}
        <div className="flex flex-wrap gap-2.5">
          <a 
            href="#contact" 
            className="cursor-pointer bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-semibold py-2 px-4 rounded-lg inline-flex items-center gap-2 transition-all shadow-sm"
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById('contact');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <FileText className="w-4.5 h-4.5" />
            <span>Request Full Resume (PDF)</span>
          </a>
          <a 
            href="#contact" 
            className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold py-2 px-4 rounded-lg inline-flex items-center gap-2 transition-all shadow-sm"
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById('contact');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <FileText className="w-4.5 h-4.5" />
            <span>Request CV (Curriculum Vitae)</span>
          </a>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* Left Column: Work History & Education */}
        <div className="space-y-10">
          
          {/* Work History Timeline */}
          <div>
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
              <span className="bg-blue-100 text-blue-600 p-2 rounded-lg mr-3">
                <Briefcase className="w-5 h-5" />
              </span>
              Professional Experience
            </h3>
            
            <div className="relative border-l-2 border-slate-200 ml-3 md:ml-4 space-y-8 pb-4">
              {experiences.map((exp, idx) => (
                <div key={idx} className="relative pl-6">
                  {/* Glowing dot for current active job, mute dot for past ones */}
                  <div className={`absolute w-4 h-4 rounded-full -left-[9px] top-1.5 border-4 border-white ${
                    exp.active ? 'bg-blue-600 shadow-[0_0_8px_rgba(37,99,235,0.6)]' : 'bg-slate-300'
                  }`} />
                  
                  <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                    <span className="text-xs font-bold text-blue-600 mb-1 block uppercase tracking-wider">
                      {exp.period}
                    </span>
                    <h4 className="text-lg font-bold text-slate-900 leading-tight">
                      {exp.title}
                    </h4>
                    <p className="text-xs text-slate-500 font-medium my-1.5">
                      {exp.location}
                    </p>
                    <ul className="list-disc list-outside text-slate-600 text-sm space-y-1.5 ml-4 mt-2">
                      {exp.points.map((pt, pIdx) => (
                        <li key={pIdx}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education Timeline */}
          <div>
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
              <span className="bg-blue-100 text-blue-600 p-2 rounded-lg mr-3">
                <GraduationCap className="w-5 h-5" />
              </span>
              Education
            </h3>
            
            <div className="relative border-l-2 border-slate-200 ml-3 md:ml-4 space-y-8 pb-4">
              {educationList.map((edu, idx) => (
                <div key={idx} className="relative pl-6">
                  <div className="absolute w-4 h-4 bg-slate-400 rounded-full -left-[9px] top-1.5 border-4 border-white" />
                  
                  <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                    <span className="text-xs font-bold text-slate-500 mb-1 block uppercase tracking-wider">
                      {edu.period}
                    </span>
                    <h4 className="text-lg font-bold text-slate-900 leading-tight">
                      {edu.title}
                    </h4>
                    <p className="text-xs text-slate-500 font-medium my-1.5">
                      {edu.school}
                    </p>
                    <p className="text-sm text-slate-600">
                      {edu.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Skills Progress Panel */}
        <div>
          <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
            <span className="bg-blue-100 text-blue-600 p-2 rounded-lg mr-3">
              <Award className="w-5 h-5" />
            </span>
            Core Competency Metrics
          </h3>
          
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
            
            {/* Progress Bars for critical technical domains */}
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-4 text-slate-400">
                Core Domains & Skill Levels
              </h4>
              <div className="space-y-4">
                {skillsList.map((skill, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between text-sm mb-1 font-medium">
                      <span className="text-slate-700">{skill.name}</span>
                      <span className="text-blue-600 font-semibold">{skill.percentage}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-1000 ease-out" 
                        style={{ width: `${skill.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Other Tag clouds representing other secondary packages */}
            <div className="pt-6 border-t border-slate-100">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-3 text-slate-400">
                Other Administrative Skillsets
              </h4>
              <div className="flex flex-wrap gap-2">
                <span className="bg-slate-50 text-slate-600 border border-slate-200 px-3 py-1 rounded-md text-xs font-medium">Calendar Scheduling</span>
                <span className="bg-slate-50 text-slate-600 border border-slate-200 px-3 py-1 rounded-md text-xs font-medium">BPO Support</span>
                <span className="bg-slate-50 text-slate-600 border border-slate-200 px-3 py-1 rounded-md text-xs font-medium">Amazon Seller Central</span>
                <span className="bg-slate-50 text-slate-600 border border-slate-200 px-3 py-1 rounded-md text-xs font-medium">Lead Generation</span>
                <span className="bg-slate-50 text-slate-600 border border-slate-200 px-3 py-1 rounded-md text-xs font-medium">Email Dispatching</span>
                <span className="bg-slate-50 text-slate-600 border border-slate-200 px-3 py-1 rounded-md text-xs font-medium">FBA Virtual Assistance</span>
                <span className="bg-slate-50 text-slate-600 border border-slate-200 px-3 py-1 rounded-md text-xs font-medium">Appointment Setting</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
