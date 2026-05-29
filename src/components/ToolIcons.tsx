import React from 'react';

interface ToolIconProps {
  name: string;
  className?: string;
}

export const ToolIcon: React.FC<ToolIconProps> = ({ name, className = 'w-12 h-12 mb-3' }) => {
  switch (name) {
    case 'autocad':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="9.5" y="23.5" width="29" height="18" rx="4.5" fill="#690022"/>
          <text x="24" y="36" fill="#FFF" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="9" textAnchor="middle" letterSpacing="0.5">CAD</text>
          <path d="M 5.5 12 L 9.5 8 L 9.5 31.5 L 5.5 34 Z" fill="#F45B7F"/>
          <rect x="9.5" y="8" width="29" height="23.5" rx="3" fill="#DE1851"/>
          <text x="24" y="24.5" fill="#FFF" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="18" textAnchor="middle">A</text>
        </svg>
      );
    case 'autocad_elec':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="9.5" y="23.5" width="29" height="18" rx="4.5" fill="#690022"/>
          <text x="24" y="36" fill="#FFF" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="9" textAnchor="middle" letterSpacing="0.5">ELC</text>
          <path d="M 5.5 12 L 9.5 8 L 9.5 31.5 L 5.5 34 Z" fill="#F45B7F"/>
          <rect x="9.5" y="8" width="29" height="23.5" rx="3" fill="#DE1851"/>
          <text x="24" y="24.5" fill="#FFF" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="18" textAnchor="middle">A</text>
        </svg>
      );
    case 'canva':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="canva-gradient-final" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00C4CC"/>
              <stop offset="100%" stopColor="#7D2AE8"/>
            </linearGradient>
          </defs>
          <rect width="42" height="42" x="3" y="3" rx="10.5" fill="url(#canva-gradient-final)"/>
          <text x="24" y="27" fill="white" fontFamily="Brush Script MT, Comic Sans MS, Cursive, sans-serif" fontWeight="900" fontSize="13" textAnchor="middle" letterSpacing="-0.3">Canva</text>
        </svg>
      );
    case 'pinterest':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="11" fill="#BD081C"/>
          <path d="M12.24 4.5c-4.14 0-6.84 2.84-6.84 6.2 0 2.25.86 4.26 2.69 5.01.25.1.48.01.55-.27.06-.23.2-.8.26-1.04.09-.34.04-.46-.21-.76-.58-.7-1.01-2.02-1.01-3.23 0-3.41 2.57-6.79 6.96-6.79 3.79 0 6.64 2.56 6.64 6.13 0 4.02-2.03 7.08-5.1 7.08-1.57 0-2.75-1.3-2.38-2.9.45-1.9 1.31-3.95 1.31-5.32 0-1.23-.66-2.25-2.02-2.25-1.6 0-2.89 1.66-2.89 3.88 0 1.42.48 2.38.48 2.38l-1.64 6.94c-.48 2.05-.07 4.58-.04 4.8.02.13.1.16.19.06.13-.15 1.79-2.21 2.35-4.26.16-.58.91-3.56.91-3.56.52.99 2.04 1.86 3.66 1.86 4.81 0 8.08-4.38 8.08-9.42C20.4 7.23 16.92 4.5 12.24 4.5z" fill="white"/>
        </svg>
      );
    case 'photoshop':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="24" height="24" rx="4" fill="#001E36"/>
          <rect width="23" height="23" x="0.5" y="0.5" rx="3.5" stroke="#00C8FF" strokeWidth="1"/>
          <text x="12" y="15.5" fill="#00C8FF" fontFamily="Inter, sans-serif" fontWeight="950" fontSize="10" textAnchor="middle">Ps</text>
        </svg>
      );
    case 'premiere':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="24" height="24" rx="4" fill="#1B002C"/>
          <rect width="23" height="23" x="0.5" y="0.5" rx="3.5" stroke="#EA77FF" strokeWidth="1"/>
          <text x="12" y="15.5" fill="#EA77FF" fontFamily="Inter, sans-serif" fontWeight="950" fontSize="10" textAnchor="middle">Pr</text>
        </svg>
      );
    case 'ae':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="24" height="24" rx="4" fill="#180030"/>
          <rect width="23" height="23" x="0.5" y="0.5" rx="3.5" stroke="#D199FF" strokeWidth="1"/>
          <text x="12" y="15.5" fill="#D199FF" fontFamily="Inter, sans-serif" fontWeight="950" fontSize="10" textAnchor="middle">Ae</text>
        </svg>
      );
    case 'blender':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M43.7 20.3C40.6 15 34.6 11 27.5 10.2L24.8 6.4C24.3 5.7 23.3 5.5 22.6 6C21.9 6.5 21.7 7.5 22.2 8.2L24.3 11.2C22.6 11.2 21 11.5 19.4 12 L10.3 7.8c-.8-.4-1.8 0-2.2.8s0 1.8.8 2.2l8.8 4.1C14.7 17.5 12.8 21.1 12.8 25.1c0 8.3 6.7 15 15 15c8 0 14.6-6.3 15-14.2c2.1-1.3 4.2-3.1 5.3-5.6H48.1c-.8 0-1.8 0-2.2-.8c-.3-.7-.2-1.7.4-2.2c.8-.5 1.8-.3 2.2.4L43.7 20.3Z" fill="#EA761B"/>
          <circle cx="27.8" cy="25.1" r="9" fill="white"/>
          <circle cx="27.8" cy="25.1" r="5.5" fill="#005580"/>
        </svg>
      );
    case 'gdocs':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="30" height="38" x="9" y="5" rx="3.5" fill="#4285F4"/>
          <path d="M29 5L39 15H32.5C30.5 15 29 13.5 29 11.5V5Z" fill="#A0C2F9"/>
          <rect x="15" y="20" width="18" height="3.5" rx="1" fill="white"/>
          <rect x="15" y="27" width="18" height="3.5" rx="1" fill="white"/>
          <rect x="15" y="34" width="11" height="3.5" rx="1" fill="white"/>
        </svg>
      );
    case 'gforms':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="30" height="38" x="9" y="5" rx="3.5" fill="#7248B9"/>
          <rect width="20" height="28" x="14" y="10" rx="1.5" fill="white"/>
          <circle cx="19" cy="16" r="2.2" fill="#7248B9"/>
          <circle cx="19" cy="23" r="2.2" fill="#7248B9"/>
          <circle cx="19" cy="30" r="2.2" fill="#7248B9"/>
          <line x1="24" y1="16" x2="31" y2="16" stroke="#7248B9" strokeWidth="2.5" strokeLinecap="round"/>
          <line x1="24" y1="23" x2="31" y2="23" stroke="#7248B9" strokeWidth="2.5" strokeLinecap="round"/>
          <line x1="24" y1="30" x2="31" y2="30" stroke="#7248B9" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
      );
    case 'gsheets':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="30" height="38" x="9" y="5" rx="3.5" fill="#0F9D58"/>
          <path d="M29 5L39 15H32.5C30.5 15 29 13.5 29 11.5V5Z" fill="#A1DBB5"/>
          <rect x="15" y="19" width="18" height="15" rx="1.5" fill="white"/>
          <line x1="21" y1="19" x2="21" y2="34" stroke="#0F9D58" strokeWidth="1.8"/>
          <line x1="27" y1="19" x2="27" y2="34" stroke="#0F9D58" strokeWidth="1.8"/>
          <line x1="15" y1="24" x2="33" y2="24" stroke="#0F9D58" strokeWidth="1.8"/>
          <line x1="15" y1="29" x2="33" y2="29" stroke="#0F9D58" strokeWidth="1.8"/>
        </svg>
      );
    case 'gworkspace':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12.5 14.5 L21.5 23.5 L16.5 28.5 L7.5 19.5 C6 18 6 15.5 7.5 14 C9 12.5 11.5 12.5 12.5 14.5 Z" fill="#EA4335" stroke="#111" strokeWidth="1.5" strokeLinejoin="round"/>
          <path d="M12.5 33.5 L21.5 24.5 L16.5 19.5 L7.5 28.5 C6 30 6 32.5 7.5 34C9 35.5 11.5 35.5 12.5 33.5 Z" fill="#4285F4" stroke="#111" strokeWidth="1.5" strokeLinejoin="round"/>
          <path d="M16.5 19.5 L21.5 24.5 L16.5 28.5 L11.5 23.5 Z" fill="#222" opacity="0.1"/>
          <path d="M35.5 14.5 L26.5 23.5 L31.5 28.5 L40.5 19.5 C42 18 42 15.5 40.5 14 C39 12.5 36.5 12.5 35.5 14.5 Z" fill="#34A853" stroke="#111" strokeWidth="1.5" strokeLinejoin="round"/>
          <path d="M35.5 33.5 L26.5 24.5 L31.5 19.5 L40.5 28.5 C42 30 42 32.5 40.5 34C39 35.5 36.5 35.5 35.5 33.5 Z" fill="#FBBC05" stroke="#111" strokeWidth="1.5" strokeLinejoin="round"/>
          <path d="M31.5 19.5 L26.5 24.5 L31.5 28.5 L36.5 23.5 Z" fill="#222" opacity="0.1"/>
        </svg>
      );
    case 'msword':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="26" height="34" x="14" y="7" rx="3" fill="#185ABD"/>
          <rect width="22" height="22" x="6" y="13" rx="3.5" fill="#2B579A"/>
          <text x="17" y="29.5" fill="white" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="19" textAnchor="middle">W</text>
          <line x1="26" y1="15" x2="34" y2="15" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
          <line x1="26" y1="22" x2="34" y2="22" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
          <line x1="26" y1="29" x2="32" y2="29" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
      );
    case 'msexcel':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="26" height="34" x="14" y="7" rx="3" fill="#107C41"/>
          <rect width="22" height="22" x="6" y="13" rx="3.5" fill="#107C41"/>
          <text x="17" y="29.5" fill="white" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="19" textAnchor="middle">X</text>
          <line x1="26" y1="15" x2="34" y2="15" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
          <line x1="26" y1="22" x2="34" y2="22" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
          <line x1="26" y1="29" x2="32" y2="29" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
      );
    case 'mshive':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="26" height="34" x="14" y="7" rx="3" fill="#C43E1C"/>
          <rect width="22" height="22" x="6" y="13" rx="3.5" fill="#D24726"/>
          <text x="17" y="29.5" fill="white" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="19" textAnchor="middle">P</text>
          <line x1="26" y1="15" x2="34" y2="15" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
          <line x1="26" y1="22" x2="34" y2="22" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
          <line x1="26" y1="29" x2="32" y2="29" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
      );
    case 'msoffice':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="office-left" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#951B80"/>
              <stop offset="50%" stopColor="#E2231A"/>
              <stop offset="100%" stopColor="#F15A24"/>
            </linearGradient>
            <linearGradient id="office-right" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F15A24"/>
              <stop offset="50%" stopColor="#F9A01B"/>
              <stop offset="100%" stopColor="#FFD100"/>
            </linearGradient>
          </defs>
          <path d="M10.5 34.5 C8.5 31.5 7.5 27 7.5 22.5 C7.5 15.5 11.5 10 17 7.5 L24 16.5 L10.5 34.5 Z" fill="#951B80" opacity="0.3" />
          <path d="M10.5 34.5 C7.5 30 6.5 23.5 8 17.5 C9 13.5 11.5 10 16 8 L24 18.5 L10.5 34.5 Z" fill="url(#office-left)" />
          <path d="M16 8 C20.5 6 26.5 5 31.5 6.5 C36 7.5 39 10 40 14 L24 18.5 L16 8 Z" fill="#F15A24" />
          <path d="M40 14 C41.5 19 41 25.5 39 31 C37 36 33.5 39.5 28.5 41 L24 18.5 L40 14 Z" fill="url(#office-right)" />
          <path d="M28.5 41 C24 42 17 41.5 13 38.5 C10.5 36.5 10.5 34.5 10.5 34.5 L24 18.5 L28.5 41 Z" fill="#DE1851" />
        </svg>
      );
    case 'gmail':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="12" width="8" height="24" rx="4" fill="#4285F4" />
          <rect x="36" y="12" width="8" height="24" rx="4" fill="#34A853" />
          <path d="M4 16 L24 31 L44 16 L38 12 L24 22.5 L10 12 L4 16Z" fill="#EA4335"/>
          <path d="M36 12 L44 18 L44 12 Z" fill="#FBBC05" />
        </svg>
      );
    case 'gdrive':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M17 35L10 23L23 3H37L30 15H17V35Z" fill="#FFCC00" />
          <path d="M30 15H44L30 35L23 23L30 15Z" fill="#119955" />
          <path d="M30 15H17 L10 23L17 35H44L37 23L30 15Z" fill="#1A73E8" />
        </svg>
      );
    case 'gmeet':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="22" height="22" x="4" y="13" rx="4" fill="#00897B"/>
          <path d="M26 24L38 16V32L26 24Z" fill="#00ACC1"/>
          <path d="M4 24C4 18 9 13 15 13H26V28C26 30.6 23.8 32.8 21.2 32.8H9.8C6.6 32.8 4 28.8 4 24Z" fill="#00A0B2" opacity="0.15"/>
          <circle cx="20" cy="24" r="3" fill="#FFB300" />
        </svg>
      );
    case 'zoom':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="44" height="44" x="2" y="2" rx="12" fill="#2D8CFF"/>
          <path d="M12 19C12 17.4 13.4 16 15 16H27C28.6 16 30 17.4 30 19V29C30 30.6 28.6 32 27 32H15C13.4 32 12 30.6 12 29V19Z" fill="white"/>
          <path d="M32 22L39 17V31L32 26V22Z" fill="white"/>
        </svg>
      );
    case 'discord':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="44" height="44" x="2" y="2" rx="10" fill="#5865F2"/>
          <g transform="translate(10, 13)">
            <path d="M107.7 8.07A105.15 105.15 0 0 0 77.26 0a77.19 77.19 0 0 0-3.3 6.83A96.67 96.67 0 0 0 53.22 6.83 77.19 77.19 0 0 0 49.88 0 105.15 105.15 0 0 0 19.44 8.07C3.66 31.58 1.86 54.65 2.63 77.53a105.15 105.15 0 0 0 32.32 16.36 77.7 77.7 0 0 0 6.77-11.08 68.43 68.43 0 0 1-10.23-4.9c.86-.63 1.72-1.31 2.53-2a75.14 75.14 0 0 0 72 0c.81.71 1.67 1.4 2.53 2a68.43 68.43 0 0 1-10.23 4.9 77.7 77.7 0 0 0 6.77 11.08 105.15 105.15 0 0 0 32.32-16.36C125.28 54.65 123.48 31.58 107.7 8.07ZM42.45 65.69C36.18 65.69,31 60,31 53S36.18,40.36,42.45,40.36,53.84,46,53.84,53,48.72,65.69,42.45,65.69Zm42.24 0C78.41,65.69,73.24,60,73.24,53S78.41,40.36,84.69,40.36,96.08,46,96.08,53,91,65.69,84.69,65.69Z" fill="white" transform="scale(0.218 0.218)" />
          </g>
        </svg>
      );
    case 'slack':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10.08 30.24a5.04 5.04 0 1 1-5.04-5.04h5.04v5.04zm2.52 0a5.04 5.04 0 0 1 5.04-5.04h10.08a5.04 5.04 0 0 1 5.04 5.04v10.08a5.04 5.04 0 0 1-5.04 5.04H17.64a5.04 5.04 0 0 1-5.04-5.04v-10.08z" fill="#36C5F0"/>
          <path d="M17.64 10.08a5.04 5.04 0 1 1 5.04-5.04v5.04h-5.04zm0 2.52a5.04 5.04 0 0 1 5.04 5.04v10.08a5.04 5.04 0 0 1-5.04 5.04H7.56A5.04 5.04 0 0 1 2.52 27.64V17.64A5.04 5.04 0 0 1 7.56 12.6h10.08z" fill="#2EB67D"/>
          <path d="M37.92 17.64a5.04 5.04 0 1 1 5.04-5.04h-5.04v5.04zm-2.52 0a5.04 5.04 0 0 1-5.04 5.04h-10.08a5.04 5.04 0 0 1-5.04-5.04V7.56A5.04 5.04 0 0 1 20.28 2.52h10.08a5.04 5.04 0 0 1 5.04 5.04v10.08z" fill="#ECB22E"/>
          <path d="M30.24 37.92a5.04 5.04 0 1 1-5.04 5.04v-5.04h5.04zm0-2.52a5.04 5.04 0 1 1-5.04-5.04v-10.08a5.04 5.04 0 0 1 5.04-5.04h10.08a5.04 5.04 0 0 1 5.04 5.04v10.08a5.04 5.04 0 0 1-5.04 5.04h-10.08z" fill="#E01E5A"/>
        </svg>
      );
    case 'teams':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="18" r="6" fill="#4B53BC"/>
          <path d="M22 28H42C44.2 28 46 29.8 46 32V36H18V32C18 29.8 19.8 28 22 28Z" fill="#4B53BC" opacity="0.6"/>
          <rect width="22" height="22" x="4" y="14" rx="3" fill="#4B53BC" />
          <text x="15" y="31" fill="white" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="18" textAnchor="middle">T</text>
        </svg>
      );
    default:
      return (
        <div className="w-12 h-12 mb-3 bg-blue-100 rounded-lg flex items-center justify-center font-bold text-blue-600">
          {name.substring(0, 2).toUpperCase()}
        </div>
      );
  }
};
