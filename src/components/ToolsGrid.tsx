import React from 'react';
import { toolsList } from '../data';
import { ToolIcon } from './ToolIcons';
import { BadgeCheck } from 'lucide-react';

export const ToolsGrid: React.FC = () => {
  const creativeTools = toolsList.filter(t => t.category === 'creative');
  const officeTools = toolsList.filter(t => t.category === 'office');
  const collabTools = toolsList.filter(t => t.category === 'collab');

  const ToolCard = ({ name, iconName, borderClass }: { name: string, iconName: string, borderClass: string, key?: any }) => {
    return (
      <div className={`p-4 bg-white rounded-xl border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center group hover:scale-[1.04] hover:shadow-md transition-all duration-300 ${borderClass}`}>
        <ToolIcon name={iconName} className="w-12 h-12 mb-3 group-hover:scale-105 transition-transform" />
        <span className="text-xs sm:text-sm font-semibold text-slate-700 leading-tight">
          {name}
        </span>
      </div>
    );
  };

  return (
    <section id="tools" className="animate-fade-in py-10">
      {/* Title */}
      <h2 className="text-3xl font-bold text-slate-900 mb-2 border-b-4 border-blue-600 pb-2 inline-block">
        My Tool Stack
      </h2>
      <p className="text-sm sm:text-base text-slate-500 mb-8 max-w-2xl leading-relaxed">
        A comprehensive suite of engineering, administrative, creative, and collaboration tools I use to optimize business workflows.
      </p>

      <div className="space-y-12">
        {/* Category 1: Engineering & Design */}
        <div>
          <h3 className="text-lg font-bold text-slate-800 mb-5 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 shadow-[0_0_8px_rgba(37,99,235,0.8)]" />
            Engineering & Creative Design
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
            {creativeTools.map((tool, idx) => (
              <ToolCard 
                key={idx} 
                name={tool.name} 
                iconName={tool.iconName} 
                borderClass={tool.borderHoverClass} 
              />
            ))}
          </div>
        </div>

        {/* Category 2: Productivity & Office Suite */}
        <div>
          <h3 className="text-lg font-bold text-slate-800 mb-5 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-green-600 shadow-[0_0_8px_rgba(22,163,74,0.8)]" />
            Productivity & Office Suite
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
            {officeTools.map((tool, idx) => (
              <ToolCard 
                key={idx} 
                name={tool.name} 
                iconName={tool.iconName} 
                borderClass={tool.borderHoverClass} 
              />
            ))}
          </div>
        </div>

        {/* Category 3: Communication & Collaboration */}
        <div>
          <h3 className="text-lg font-bold text-slate-800 mb-5 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-600 shadow-[0_0_8px_rgba(147,51,234,0.8)]" />
            Communication & Collaboration
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
            {collabTools.map((tool, idx) => (
              <ToolCard 
                key={idx} 
                name={tool.name} 
                iconName={tool.iconName} 
                borderClass={tool.borderHoverClass} 
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
