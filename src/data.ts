import { ExperienceItem, EducationItem, SkillItem, ToolItem, PortfolioItem } from './types';

export const biographicalInfo = {
  name: "Alvin Manahan Lepardo",
  titles: [
    "Virtual Assistant",
    "AutoCAD Electrical Designer",
    "Freelancer",
    "Website Developer",
    "Technical Planner"
  ],
  welcomePitchText: "Versatile professional combining AutoCAD electrical design, project planning, BPO customer service, and Amazon FBA Virtual Assistance. Backed by an engineering foundation and strong student leadership, delivering expertise in technical planning, Admin support, Data entry, Photo editing, Video editing, Website Developer, and Digital marketing to drive efficiency in technical and remote operations.",
  aboutDetailed: "I specialize in managing complex business tasks, organizing administrative systems, and delivering detailed project planning. Whether you need an executive companion to coordinate critical schedules as an Executive Assistant VA, handle complex operations through Administrative Support, or manage timelines as an Appointment Setter/Lead Generation VA, this profile delivers a unique combination of office administration and robust technical expertise.",
  aboutSecondary: "Armed with an engineering foundation, this profile handles your daily operations seamlessly, operating with high speed and zero oversight as a comprehensive General Virtual Assistant. This includes expert execution in Calendar Management, or working as a dedicated Data Entry Specialist, Customer Service Representative VA, and Social Media Manager to keep your business running efficiently.",
  email: "lepardoalvinmanahan01@gmail.com",
  location: "Taguig City, Philippines",
  freelanceStatus: "Available (Full/Part Time)",
  socials: {
    facebook: "https://www.facebook.com/EngrVinn/",
    instagram: "https://www.instagram.com/eengr_vin/",
    linkedin: "https://www.linkedin.com/in/alvin-lepardo-65536738a",
    upwork: "https://www.upwork.com/freelancers/~0117a0eedf12e8b677?mp_source=share"
  }
};

export const experiences: ExperienceItem[] = [
  {
    period: "Jan 2021 - Present",
    title: "Data Entry Virtual Assistant",
    location: "Remote",
    points: [
      "Assisted global executives with scheduling, research, and client messaging.",
      "Optimized and designed responsive client landing pages to boost engagement by 40%.",
      "Created internal spreadsheet formulas, macros, and workflow automations."
    ],
    active: true
  },
  {
    period: "Jun 2018 - Dec 2020",
    title: "Technical Support Specialist",
    location: "Creative Support Partners Inc. | Manila",
    points: [
      "Maintained backend content databases and designed intuitive landing components.",
      "Addressed tier-2 integration requests while supporting CRM setup issues."
    ],
    active: false
  }
];

export const educationList: EducationItem[] = [
  {
    period: "2014 - 2018",
    title: "B.S. Information Technology",
    school: "Technological Institute of the Philippines",
    desc: "Specialized in Web Development & Systems Administration"
  }
];

export const skillsList: SkillItem[] = [
  { name: "Calendar & Inbox Management", percentage: 95 },
  { name: "Data Entry & CRM Systems", percentage: 90 },
  { name: "HTML / CSS / Tailwind", percentage: 90 },
  { name: "JavaScript / React.js", percentage: 80 },
  { name: "No-Code & Automations (Zapier/Make)", percentage: 85 }
];

export const skillCategories = {
  admin: [
    "Calendar & Inbox",
    "Data Entry",
    "Technical Support",
    "Excel Sheets",
    "Zapier Integration",
    "HubSpot & CRM"
  ],
  design: [
    "AutoCAD Electrical",
    "Cad Drafting",
    "Canva Publishing",
    "Photoshop Editing",
    "Premiere Pro",
    "After Effects",
    "Logo Design",
    "Blender Modeling"
  ]
};

export const toolsList: ToolItem[] = [
  // Creative
  { name: "AutoCAD", category: "creative", borderHoverClass: "hover:border-red-400", iconName: "autocad" },
  { name: "AutoCAD Electrical", category: "creative", borderHoverClass: "hover:border-orange-400", iconName: "autocad_elec" },
  { name: "Canva", category: "creative", borderHoverClass: "hover:border-cyan-400", iconName: "canva" },
  { name: "Pinterest", category: "creative", borderHoverClass: "hover:border-red-400", iconName: "pinterest" },
  { name: "Adobe Photoshop", category: "creative", borderHoverClass: "hover:border-blue-400", iconName: "photoshop" },
  { name: "Adobe Premiere", category: "creative", borderHoverClass: "hover:border-purple-400", iconName: "premiere" },
  { name: "After Effects", category: "creative", borderHoverClass: "hover:border-indigo-400", iconName: "ae" },
  { name: "Blender", category: "creative", borderHoverClass: "hover:border-orange-400", iconName: "blender" },

  // Office Suite
  { name: "Google Docs", category: "office", borderHoverClass: "hover:border-blue-400", iconName: "gdocs" },
  { name: "Google Forms", category: "office", borderHoverClass: "hover:border-purple-400", iconName: "gforms" },
  { name: "Google Spreadsheet", category: "office", borderHoverClass: "hover:border-green-400", iconName: "gsheets" },
  { name: "Google Workspace", category: "office", borderHoverClass: "hover:border-red-400", iconName: "gworkspace" },
  { name: "Microsoft Word", category: "office", borderHoverClass: "hover:border-blue-400", iconName: "msword" },
  { name: "Microsoft Excel", category: "office", borderHoverClass: "hover:border-green-400", iconName: "msexcel" },
  { name: "Microsoft Power Point", category: "office", borderHoverClass: "hover:border-orange-400", iconName: "mshive" },
  { name: "Microsoft Office", category: "office", borderHoverClass: "hover:border-red-400", iconName: "msoffice" },

  // Comm & Collab
  { name: "Gmail", category: "collab", borderHoverClass: "hover:border-red-400", iconName: "gmail" },
  { name: "Drive", category: "collab", borderHoverClass: "hover:border-emerald-400", iconName: "gdrive" },
  { name: "Google Meet", category: "collab", borderHoverClass: "hover:border-green-400", iconName: "gmeet" },
  { name: "Zoom", category: "collab", borderHoverClass: "hover:border-blue-400", iconName: "zoom" },
  { name: "Discord", category: "collab", borderHoverClass: "hover:border-indigo-400", iconName: "discord" },
  { name: "Slack", category: "collab", borderHoverClass: "hover:border-purple-400", iconName: "slack" },
  { name: "Teams", category: "collab", borderHoverClass: "hover:border-indigo-400", iconName: "teams" }
];

export const portfolioItems: PortfolioItem[] = [
  {
    title: "Designs & Publications",
    desc: "A wide compilation of custom digital layouts, visual marketing campaigns, assets, and presentation graphics crafted in Canva and Adobe Photoshop.",
    tags: ["Design", "Canva", "Social Media"],
    image: "designs_publications", // We can use elegant decorative overlays/fallbacks
    link: "#"
  },
  {
    title: "Video Production & Editing",
    desc: "Dynamic motion clips, introductory branding materials, social edits, and corporate trailers customized in Adobe Premiere Pro and After Effects.",
    tags: ["Video Editing", "Premiere Pro", "After Effects"],
    image: "videos",
    link: "#"
  },
  {
    title: "AutoCAD Electrical Works",
    desc: "Precise panel wirings, circuit designs, industrial automation schematics, and blueprint layouts adhering to electrical specification standards.",
    tags: ["AutoCAD", "Schematics", "Engineering"],
    image: "autocad_works",
    link: "#"
  }
];
