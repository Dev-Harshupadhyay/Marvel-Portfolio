export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'fullstack' | 'media' | 'utility';
  categoryLabel: string;
  year: string;
  featured: boolean;
  image: string;
  summary: string;
  description: string;
  tags: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  features: string[];
  challenges: string[];
  metrics: { value: string; label: string; description?: string }[];
  architecture: string;
  implementation: {
    approach: string;
    technologies: { name: string; reason: string }[];
  };
  docs: { setup: string; usage: string };
}

export const PROFILE = {
  name: 'Harsh Upadhyay',
  firstName: 'HARSH',
  brandMark: 'harsh.dev',
  role: 'Full Stack Web Developer',
  tagline: 'Web apps, music platforms & automation bots — built in Faridabad.',
  location: 'Faridabad, Haryana, India',
  email: 'harsh48227@gmail.com',
  education: 'BCA 1st Semester',
  status: 'Available for work · Open to internships & collabs',
  signature: '|| ॐ नमः शिवाय ||',
  resumeUrl: 'https://drive.google.com/file/d/1M47X-gCa-cjSFUMKYzSWb88e1cY5xAkn/view?usp=drivesdk',
  tallyUrl: 'https://tally.so/r/QKpNqX',
  githubUrl: 'https://github.com/Dev-Harshupadhyay',
  linkedinUrl: 'https://www.linkedin.com/in/harsh-upadhyay-a014783b4',
  telegramBotUrl: 'https://t.me/TIMEPASSQ_BOT',
  bioParagraphs: [
    "I'm Harsh Upadhyay — a BCA (Bachelor of Computer Applications) 1st semester student and self-taught full-stack web developer from Faridabad, India. I started coding out of pure curiosity, and instead of waiting to finish a course, I jumped straight into building and shipping real products people can open in a tab and actually use.",
    "Since creating my GitHub in January 2025, it's been my workshop: 38+ public repositories and 1,076 contributions in 2026 alone. From devotional and nostalgic music players to movie discovery platforms, an Indian Railways API toolkit, weather dashboards, and Python Telegram bots — I learn by building, breaking, and rebuilding properly.",
    "Most of my recent builds live in React, Next.js 15, TypeScript, Node.js, Express, and MongoDB. I care about fast loading, crisp UI craft, clean backend APIs, and making every shipped URL feel intentional."
  ]
};

export const GITHUB_STATS = [
  { value: '1,076', label: 'Contributions (2026)', sub: 'Public GitHub calendar' },
  { value: '38+', label: 'Public Repositories', sub: 'Web apps, tools & bots' },
  { value: '64', label: 'Active Build Days', sub: 'Consistent shipping' },
  { value: '141', label: 'Peak Day Commits', sub: 'Deep-work sprints' },
  { value: '7+', label: 'Live Deployments', sub: 'Vercel, Netlify & Render' }
];

export const PROJECTS: Project[] = [
  {
    id: 'chhath-geet',
    title: 'Chhath Geet',
    subtitle: 'Devotional Music Streaming Platform',
    category: 'media',
    categoryLabel: 'Audio & Media',
    year: '2026',
    featured: true,
    image: '/assets/projects/chhath-geet.webp',
    summary:
      'A dedicated Chhath Puja folk music platform with 106 verified songs, 37 artists, 12 curated playlists, and lock-screen controls.',
    description:
      'Chhath Geet is a purpose-built devotional music platform celebrating traditional Chhath Puja folk songs. Featuring 106 verified tracks from 37 legendary artists across 12 playlists, it delivers an ad-free listening experience with continuous background playback, interactive queue management, and system lock-screen metadata via the Media Session API.',
    tags: ['React', 'Vite', 'Media Session API'],
    techStack: ['React', 'Vite', 'TypeScript', 'Media Session API', 'HTML5 Audio'],
    githubUrl: 'https://github.com/Dev-Harshupadhyay/Chhath-puja',
    liveUrl: 'https://chhath-puja-ebon.vercel.app',
    features: [
      '106 verified Chhath Puja folk songs across 12 ritual playlists',
      '37 curated folk artist discographies with instant search',
      'Persistent playback queue with shuffle, repeat, and scrubbing',
      'System notification & lock-screen controls via Media Session API'
    ],
    challenges: [
      'Keeping audio playback rock-solid across background tab switches on mobile',
      'Normalizing Media Session API metadata behavior on Android Chrome and iOS Safari',
      'Designing a serene, fast-loading UI without ad-heavy clutter'
    ],
    metrics: [
      { value: '106', label: 'Verified Songs', description: 'Curated by ceremony & mood' },
      { value: '37', label: 'Folk Artists', description: 'Dedicated artist views' },
      { value: '12', label: 'Playlists', description: 'Morning & evening arghya' }
    ],
    architecture: 'Lightweight Vite + React SPA backed by a custom HTML5 audio controller hook and CDN-optimized streaming.',
    implementation: {
      approach: 'Engineered as a zero-bloat single-page audio app focused on sub-second first load and native-feeling media controls.',
      technologies: [
        { name: 'React & Vite', reason: 'Sub-second bundling and responsive state updates' },
        { name: 'Media Session API', reason: 'Hardware media key and lock-screen integration' },
        { name: 'Custom Audio Engine', reason: 'Reliable preloading, queueing, and repeat state' }
      ]
    },
    docs: {
      setup: 'Clone the repository, run npm install, then npm run dev to start locally.',
      usage: 'Pick a playlist or search any artist to stream continuously with lock-screen controls.'
    }
  },
  {
    id: 'nostalgic',
    title: 'Nostalgic Music Player',
    subtitle: '90s & 2000s Hindi Classics + Live Search',
    category: 'media',
    categoryLabel: 'Audio & Media',
    year: '2026',
    featured: true,
    image: '/assets/projects/nostalgic.webp',
    summary:
      'Retro-modern Indian music platform streaming 90s, 2000s, evergreen classics, and trending live YouTube search in one persistent player.',
    description:
      'Nostalgic Music Player blends classic Indian cinema melodies (90s, 2000s, evergreen, retro) with Bhojpuri favorites and live New & Trending YouTube search. Every title, artist, and duration is pulled live — nothing invented — with a single persistent player featuring queue, shuffle, repeat, favorites, and lock-screen controls.',
    tags: ['Next.js 15', 'React 19', 'TypeScript'],
    techStack: ['Next.js 15', 'React 19', 'TypeScript', 'YouTube API', 'Media Session API'],
    githubUrl: 'https://github.com/Dev-Harshupadhyay/Nostalgic-',
    liveUrl: 'https://nostalgic-eight.vercel.app',
    features: [
      'Era-curated libraries: 90s, 2000s, evergreen, retro & Bhojpuri',
      'Live YouTube search for New & Trending songs with zero fake metadata',
      'One persistent cross-route player with queue, shuffle & favorites',
      'Lock-screen & keyboard media controls for seamless listening'
    ],
    challenges: [
      'Synchronizing persistent playback state seamlessly across Next.js App Router transitions',
      'Handling live third-party search latency cleanly with crisp loading states',
      'Keeping audio metadata truthful and strictly mapped from live responses'
    ],
    metrics: [
      { value: 'Next 15', label: 'Framework', description: 'App Router + React 19' },
      { value: 'Live', label: 'YouTube Feed', description: 'Real titles & durations' },
      { value: '100%', label: 'TypeScript', description: 'Fully typed player engine' }
    ],
    architecture: 'Next.js 15 + React 19 frontend with global player context and live API search routes deployed on Vercel & Render.',
    implementation: {
      approach: 'Structured around a single persistent audio shell so music never interrupts while browsing categories or searching.',
      technologies: [
        { name: 'Next.js 15 & React 19', reason: 'Fast routing and modern server/client split' },
        { name: 'TypeScript', reason: 'Type-safe playback queue and API contracts' },
        { name: 'YouTube Search Integration', reason: 'Authentic, constantly fresh track catalog' }
      ]
    },
    docs: {
      setup: 'Clone Nostalgic-, install packages with npm install, add environment keys, and run npm run dev.',
      usage: 'Explore curated decades or search live tracks; favorite songs persist in your session.'
    }
  },
  {
    id: 'cinevood',
    title: 'Cinevood',
    subtitle: 'Full-Stack Film Review & Discovery Platform',
    category: 'fullstack',
    categoryLabel: 'Full-Stack',
    year: '2026',
    featured: true,
    image: '/assets/projects/cinevood.webp',
    summary:
      'MERN-powered movie discovery and review platform with dynamic filtering, user ratings, and a full administrative CMS panel.',
    description:
      'Cinevood is an end-to-end full-stack movie discovery and review application where film fans explore titles, filter by vibe or genre, read and submit ratings, and browse trending releases. It ships with a protected admin panel to ingest, edit, and moderate film metadata.',
    tags: ['React', 'Node.js', 'MongoDB'],
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'REST API', 'JWT'],
    githubUrl: 'https://github.com/Dev-Harshupadhyay/Cinenvood',
    liveUrl: 'https://cinenvood.vercel.app',
    features: [
      'Dynamic film catalog with instant search and genre/mood filters',
      'Full-stack MERN backend serving structured movie and review APIs',
      'Dedicated Admin CMS panel for creating, updating & moderating listings',
      'Mobile-responsive cinema interface designed for fast browsing'
    ],
    challenges: [
      'Designing a clean REST API schema for scalable movie and review relations',
      'Optimizing initial load speed and API response latency on free-tier hosting',
      'Balancing a dense catalog with a bold, distraction-free dark UI'
    ],
    metrics: [
      { value: 'MERN', label: 'Architecture', description: 'MongoDB · Express · React · Node' },
      { value: 'CMS', label: 'Admin Panel', description: 'Full CRUD film management' },
      { value: 'Live', label: 'Production', description: 'Publicly deployed on Vercel' }
    ],
    architecture: 'React SPA communicating with a modular Node.js + Express REST API and MongoDB database.',
    implementation: {
      approach: 'Separated public discovery routes from protected admin CRUD endpoints with strict validation and fast indexing.',
      technologies: [
        { name: 'React', reason: 'Fluid, responsive movie browsing and search UI' },
        { name: 'Node.js & Express', reason: 'Clean REST API layer for films and reviews' },
        { name: 'MongoDB', reason: 'Flexible schema for rich film metadata and ratings' }
      ]
    },
    docs: {
      setup: 'Clone Cinenvood, install client & server deps with npm install, configure Mongo URI, and run dev.',
      usage: 'Browse trending films, filter by genre/mood, or sign into the admin portal to manage entries.'
    }
  },
  {
    id: 'railkit',
    title: 'RailKit',
    subtitle: 'Indian Railways Live API Toolkit',
    category: 'fullstack',
    categoryLabel: 'Full-Stack',
    year: '2026',
    featured: true,
    image: '/assets/projects/railkit.webp',
    summary:
      'One clean playground for Indian Railways PNR status, live train running status, seat availability, and fare lookups via IRCTC endpoints.',
    description:
      'RailKit streamlines everyday Indian Railways queries into one fast, uncluttered interface. Powered by live RapidAPI IRCTC endpoints, travelers can verify PNR status, track trains in real time, inspect seat availability across classes, and estimate fares instantly.',
    tags: ['React', 'IRCTC API', 'TypeScript'],
    techStack: ['React', 'Next.js', 'RapidAPI IRCTC', 'REST API', 'TypeScript'],
    githubUrl: 'https://github.com/Dev-Harshupadhyay/Rail',
    liveUrl: 'https://rail-weld.vercel.app',
    features: [
      'Instant 10-digit PNR status checking with coach/berth breakdown',
      'Live train running status with delays, halts & platform indicators',
      'Seat availability matrix across 1A, 2A, 3A & Sleeper classes',
      'Route-based fare lookup inside a single unified playground'
    ],
    challenges: [
      'Normalizing inconsistent nested JSON responses across IRCTC API endpoints',
      'Gracefully handling rate limits and timeout states for slow live queries',
      'Presenting dense rail telemetry in a calm, scannable mobile-first layout'
    ],
    metrics: [
      { value: '4-in-1', label: 'Rail Tools', description: 'PNR · Live · Seats · Fares' },
      { value: 'Live', label: 'IRCTC Feed', description: 'Real-time RapidAPI data' },
      { value: 'Vercel', label: 'Hosted', description: 'Global edge delivery' }
    ],
    architecture: 'Client interface paired with typed API adapters communicating with live RapidAPI IRCTC rail endpoints.',
    implementation: {
      approach: 'Unified four separate railway utility flows behind shared search components and clear status badges.',
      technologies: [
        { name: 'React / TypeScript', reason: 'Reliable validation for train numbers and PNR codes' },
        { name: 'RapidAPI IRCTC', reason: 'Live Indian Railways schedule, seat & PNR feeds' },
        { name: 'Vercel Edge', reason: 'Fast response times for travelers on mobile networks' }
      ]
    },
    docs: {
      setup: 'Clone the Rail repo, configure your RapidAPI key, run npm install && npm run dev.',
      usage: 'Select PNR, Live Train, Seat Availability, or Fare tab and enter your train or PNR number.'
    }
  },
  {
    id: 'climatek',
    title: 'ClimaTek',
    subtitle: 'Real-Time Weather Intelligence Dashboard',
    category: 'utility',
    categoryLabel: 'Utilities',
    year: '2026',
    featured: false,
    image: '/assets/projects/climatek.webp',
    summary:
      'Atmospheric weather intelligence dashboard with live forecasts, UV index, air quality telemetry, and instant geolocation.',
    description:
      'ClimaTek (Atmosphera) transforms raw weather API feeds into a clean, readable dashboard — surfacing current conditions, 24-hour forecasts, humidity, wind speed, visibility, UV index, pressure, and air quality metrics for any city worldwide.',
    tags: ['React', 'Weather API', 'JavaScript'],
    techStack: ['React', 'JavaScript', 'Weather API', 'Geolocation API'],
    githubUrl: 'https://github.com/Dev-Harshupadhyay',
    liveUrl: 'https://climatek.netlify.app',
    features: [
      'Real-time weather stats with automatic city geolocation detection',
      '24-hour forecast strip, UV index, pressure, wind & visibility cards',
      'Instant °C / °F unit toggle and global city search',
      'Responsive dashboard UI engineered for quick daily checks'
    ],
    challenges: [
      'Presenting multiple real-time metrics clearly without visual clutter',
      'Managing public weather API rate limits and graceful fallback states'
    ],
    metrics: [
      { value: '24h', label: 'Forecast', description: 'Hourly live condition feed' },
      { value: 'Global', label: 'Coverage', description: 'Search or auto-locate' },
      { value: 'Live', label: 'Netlify', description: 'Publicly deployed' }
    ],
    architecture: 'Static React dashboard fetching live weather intelligence client-side, deployed on Netlify.',
    implementation: {
      approach: 'Focused on high-contrast data hierarchy so key conditions are readable within a single glance.',
      technologies: [
        { name: 'React', reason: 'Reactive state updates across city searches and units' },
        { name: 'Weather API', reason: 'Live forecast, UV index & atmospheric telemetry' },
        { name: 'Geolocation API', reason: 'One-tap local weather detection' }
      ]
    },
    docs: {
      setup: 'Clone the repository, install dependencies with npm install, and run npm run dev.',
      usage: 'Allow location access or search any city to inspect live weather and 24-hour forecasts.'
    }
  },
  {
    id: 'tarazu',
    title: 'Tarazu',
    subtitle: 'Smart Calculator & Merchant Utility Suite',
    category: 'utility',
    categoryLabel: 'Utilities',
    year: '2026',
    featured: false,
    image: '/assets/projects/tarazu.webp',
    summary:
      'Price-to-weight calculator, EMI planner, SIP tracker & offline-ready tools built for Indian shopkeepers and everyday calculations.',
    description:
      'Named after the Hindi word for a weighing scale, Tarazu packs 5+ everyday utility calculators — instant price-to-weight conversion, EMI planning, SIP tracking, and more — into a zero-signup, distraction-free, offline-friendly web app.',
    tags: ['React', 'JavaScript', 'PWA Ready'],
    techStack: ['React', 'JavaScript', 'CSS', 'Local Storage'],
    githubUrl: 'https://github.com/Dev-Harshupadhyay/Tarzau-',
    liveUrl: 'https://tarzau.netlify.app',
    features: [
      'Instant price-to-weight calculator tailored for Indian shopkeepers',
      'Built-in EMI planner and SIP growth calculator',
      '5+ fast utility tools with zero login or signup required',
      'Works smoothly on mobile & low-connectivity environments'
    ],
    challenges: [
      'Keeping the tool suite ultra-simple while handling decimal & unit edge cases',
      'Making buttons and numeric inputs effortless to tap one-handed on mobile'
    ],
    metrics: [
      { value: '5+', label: 'Smart Tools', description: 'Weight · EMI · SIP & more' },
      { value: '0', label: 'Signups Needed', description: 'Instant free utility' },
      { value: 'Live', label: 'Netlify', description: 'Offline-friendly build' }
    ],
    architecture: 'Fast client-side React utility app with pure calculation modules, deployed on Netlify.',
    implementation: {
      approach: 'Kept all computation local and instant so merchants get answers with zero server delay.',
      technologies: [
        { name: 'React & JavaScript', reason: 'Zero-latency interactive calculators' },
        { name: 'Offline-First UX', reason: 'Reliable anywhere, even on slow mobile connections' }
      ]
    },
    docs: {
      setup: 'Clone Tarzau-, run npm install, then npm run dev.',
      usage: 'Open any tool directly from the home grid — no account required.'
    }
  },
  {
    id: 'pdf-unlocker',
    title: 'PDF Unlocker',
    subtitle: 'Instant Password-Protected PDF Utility',
    category: 'utility',
    categoryLabel: 'Utilities',
    year: '2026',
    featured: false,
    image: '/assets/projects/pdf-unlocker.webp',
    summary:
      'Clean, fast web utility to unlock password-protected PDF documents effortlessly with a minimal, privacy-minded workflow.',
    description:
      'PDF Unlocker eliminates clunky, ad-packed PDF websites with one focused tool. Drop in a protected PDF (such as a bank statement or utility bill), enter its password, and download the unlocked copy cleanly within seconds.',
    tags: ['React', 'Next.js', 'Utility Tool'],
    techStack: ['Next.js', 'TypeScript', 'PDF Processing', 'Vercel'],
    githubUrl: 'https://github.com/Dev-Harshupadhyay/Pdf-unlocker-',
    liveUrl: 'https://pdf-unlocker-eta.vercel.app',
    features: [
      'Clean drag-and-drop workflow with instant unlock feedback',
      'No spammy popups, account walls, or cluttered menus',
      'Fast responsive UI optimized for both mobile and desktop',
      'Clear error states for incorrect passwords or unsupported PDFs'
    ],
    challenges: [
      'Handling binary PDF buffers safely with helpful user error messages',
      'Keeping the entire upload → unlock → download flow frictionless in under 10 seconds'
    ],
    metrics: [
      { value: '<10s', label: 'Workflow', description: 'Drop · Unlock · Download' },
      { value: 'Clean', label: 'Zero Clutter', description: 'Ad-free minimal utility' },
      { value: 'Live', label: 'Vercel', description: 'Publicly deployed' }
    ],
    architecture: 'Streamlined web utility hosted on Vercel for fast, direct PDF unlocking.',
    implementation: {
      approach: 'Focused on radical simplicity — one job done fast, reliably, and cleanly.',
      technologies: [
        { name: 'Next.js / TypeScript', reason: 'Fast rendering and clean file-handling validation' },
        { name: 'Vercel', reason: 'Reliable zero-config deployment' }
      ]
    },
    docs: {
      setup: 'Clone Pdf-unlocker-, install dependencies with npm install, and run npm run dev.',
      usage: 'Select a protected PDF, enter the valid password, and download the unlocked document.'
    }
  }
];

export const SKILLS = {
  fullstack: [
    'JavaScript',
    'TypeScript',
    'React',
    'Next.js 15',
    'Node.js',
    'Express.js',
    'MongoDB',
    'MySQL',
    'SQLite',
    'REST API Design'
  ],
  learning: ['C++', 'Python', 'Data Structures', 'Algorithms', 'Three.js', 'AI Automation'],
  tools: ['Git', 'GitHub Actions', 'Postman', 'VS Code', 'Vercel', 'Netlify', 'Render']
};

export const SERVICES = [
  {
    number: '01',
    title: 'Frontend & Interactive UI',
    desc: 'Fast, responsive React & Next.js interfaces with crisp motion, keyboard ergonomics, and cinema-grade polish.'
  },
  {
    number: '02',
    title: 'Full-Stack Web Apps',
    desc: 'End-to-end MERN & Next.js products — database modeling, authentication, admin CMS panels, and clean CRUD flows.'
  },
  {
    number: '03',
    title: 'Backend & REST APIs',
    desc: 'Modular Node.js & Express endpoints, third-party API integrations (IRCTC, YouTube, Weather), and clean error handling.'
  },
  {
    number: '04',
    title: 'Automation & Telegram Bots',
    desc: 'Custom Python automation scripts, asynchronous Telegram bots, webhooks, and scheduled cloud workflows.'
  },
  {
    number: '05',
    title: 'Performance & SEO Audits',
    desc: 'Core Web Vitals tuning, fast initial loads, rich Open Graph previews, sitemaps, and JSON-LD structured schemas.'
  }
];

export const FAQS = [
  {
    question: 'What do you do and what are you currently working on?',
    answer:
      "I'm a BCA (Bachelor of Computer Applications) 1st semester student and self-taught full-stack developer. Right now I spend most of my time building full-stack web apps with React, Next.js 15, TypeScript, Node.js, and MongoDB — plus growing music platforms like Chhath Geet and Nostalgic Music Player."
  },
  {
    question: 'What kind of projects excite you the most?',
    answer:
      "Projects that solve real, everyday problems at a public URL — a music player people listen to for hours, a railway PNR checker travelers trust, a movie platform, or a handy shopkeeper calculator. Seeing something I built live on the internet is what drives me."
  },
  {
    question: 'What tools and technologies do you feel most comfortable with?',
    answer:
      "On the web side: React, Next.js, TypeScript, JavaScript, Node.js, Express, MongoDB, MySQL, and Vite. I ship everything with Git, GitHub Actions, Vercel, Netlify, and Render, and I'm sharpening my fundamentals in Python, C++, and DSA alongside my degree."
  },
  {
    question: 'How do you usually approach a new problem or project?',
    answer:
      'I start by defining the simplest version that actually works end to end, build it fast, find what feels rough, and rebuild it properly. Every shipped project doubles as a chance to learn a better pattern or architecture.'
  }
];

export const CORRIDOR_IMAGES = [
  '/assets/projects/chhath-geet.webp',
  '/assets/projects/nostalgic.webp',
  '/assets/projects/cinevood.webp',
  '/assets/projects/railkit.webp',
  '/assets/projects/climatek.webp',
  '/assets/projects/tarazu.webp',
  '/assets/projects/pdf-unlocker.webp',
  '/assets/comic-me.webp',
  '/assets/profile.webp'
];
