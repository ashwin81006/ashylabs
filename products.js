const BLOB_BASE_URL = 'https://hoz8vfre6fhpaigq.public.blob.vercel-storage.com';

// Shared product catalog for AshyLabs.
const PRODUCTS = [
  {
    id: 'ctrlx',
    name: 'CTRLX',
    type: 'download',
    version: 'v1.0.0 · Open Source',
    platform: 'Windows & Android (Java / Win32)',
    tagline:
      'Mobile-to-PC remote control suite turning an Android smartphone into an ultra-low-latency wireless trackpad, keyboard, and power manager.',
    description:
      'A mobile-to-PC remote control suite that turns an Android smartphone into an ultra-low-latency wireless trackpad, soft keyboard (IME) with voice-to-text, media controller, and PC power manager, routing JSON commands over TCP sockets to a Java/Win32 desktop receiver.',
    features: [
      'Ultra-low-latency wireless trackpad & soft keyboard (IME) with voice-to-text',
      'Media playback controller and remote PC power management (sleep, restart, shutdown)',
      'Lightweight JSON command routing over TCP sockets to a Java/Win32 desktop receiver',
      'Zero cloud dependency — works directly over your local Wi-Fi network',
    ],
    image: 'assets/ctrlx.png',
    tags: ['Android', 'Java', 'Win32', 'TCP Sockets'],
    downloads: {
      pc: {
        label: 'Download PC Receiver',
        file: `${BLOB_BASE_URL}/ctrlx-pc.zip`,
        meta: 'Windows · Java / Win32',
      },
      apk: {
        label: 'Download APK',
        file: `${BLOB_BASE_URL}/ctrlx.apk`,
        meta: 'Android · .apk',
      },
    },
    githubUrl: 'https://github.com/ashwin81006/ctrlx',
  },
  {
    id: 'forge',
    name: 'FORGE',
    type: 'download',
    version: 'v1.0.0 · Open Source',
    platform: 'Windows Desktop (C++17 / Qt 6)',
    tagline:
      'High-performance lossless compression and archive management desktop app using Canonical Huffman, LZW, and a custom .forge container.',
    description:
      'A high-performance lossless compression and archive management desktop application built in C++17 and Qt 6. Combines Canonical Huffman, LZW dictionary coding, and adaptive block-level selection inside a custom .forge binary container with SHA-256 and CRC-32 integrity verification.',
    features: [
      'Canonical Huffman + LZW dictionary coding with adaptive block-level selection',
      'Custom .forge binary container format engineered in modern C++17 and Qt 6',
      'Built-in SHA-256 and CRC-32 archive integrity verification',
      'Fast native desktop UI for inspecting, compressing, and extracting archives',
    ],
    image: 'assets/forge.png',
    tags: ['C++17', 'Qt 6', 'Huffman', 'LZW', 'SHA-256'],
    downloads: {
      pc: {
        label: 'Download PC',
        file: `${BLOB_BASE_URL}/forge-win64.zip`,
        meta: 'Windows x64 · Qt 6',
      },
    },
    githubUrl: 'https://github.com/ashwin81006/forge',
  },
  {
    id: 'duel-arena',
    name: 'Duel Arena',
    type: 'download',
    version: 'v1.0.0 · Open Source',
    platform: 'PC & Android (Unity URP / Node.js)',
    tagline:
      'Online 2D turn-based multiplayer fighting game with 4-digit room-code 1v1 duels, simultaneous move selection, and knockout tournaments.',
    description:
      'An online 2D turn-based multiplayer fighting game built with Unity (URP), Node.js (Express), and MySQL. Features 4-digit room-code 1v1 duels, secret simultaneous move selection, heartbeat disconnect/forfeit detection, 4/8/16-player knockout tournaments, and persistent player stats across PC and Android.',
    features: [
      '4-digit room-code 1v1 duels with secret simultaneous move selection',
      '4/8/16-player knockout tournaments & heartbeat disconnect/forfeit detection',
      'Persistent player stats and match history powered by Node.js (Express) and MySQL',
      'Cross-platform play between Windows PC and Android devices',
    ],
    image: 'assets/dual-arena.jpg',
    tags: ['Unity URP', 'Node.js', 'Express', 'MySQL'],
    downloads: {
      pc: {
        label: 'Download PC',
        file: `${BLOB_BASE_URL}/duel-arena-pc.zip`,
        meta: 'Windows · Unity Build',
      },
      apk: {
        label: 'Download APK',
        file: `${BLOB_BASE_URL}/duel-arena.apk`,
        meta: 'Android · .apk',
      },
    },
    githubUrl: 'https://github.com/ashwin81006/dual-arena-game',
  },
  {
    id: 'mafiacorp',
    name: 'MafiaCorp',
    type: 'download',
    version: 'v1.0.0 · Open Source',
    platform: 'Windows & Android (.NET MAUI / Java Netty)',
    tagline:
      'Real-time, cross-platform multiplayer social deduction game with a Java Netty WebSocket engine and .NET MAUI client.',
    description:
      'A real-time, cross-platform multiplayer social deduction game inspired by Discord MafiaBot. Features a high-performance Java Netty WebSocket game engine, an ASP.NET Core Web API with PostgreSQL and JWT auth, a .NET MAUI client (Android, Windows, iOS), and Dockerized deployment.',
    features: [
      'High-performance Java Netty WebSocket real-time game engine',
      'ASP.NET Core Web API with PostgreSQL persistence and JWT authentication',
      'Cross-platform .NET MAUI client for Windows, Android, and iOS',
      'Dockerized backend architecture built for low-latency multiplayer lobbies',
    ],
    image: 'assets/mafiacorp.svg',
    tags: ['.NET MAUI', 'Java Netty', 'ASP.NET Core', 'PostgreSQL'],
    downloads: {
      pc: {
        label: 'Download PC',
        file: `${BLOB_BASE_URL}/mafiacorp-pc.zip`,
        meta: 'Windows · .NET MAUI',
      },
      apk: {
        label: 'Download APK',
        file: `${BLOB_BASE_URL}/mafiacorp.apk`,
        meta: 'Android · .apk',
      },
    },
    githubUrl: 'https://github.com/ashwin81006/mafia-corp',
  },
  {
    id: 'zync',
    name: 'Zync',
    type: 'download',
    version: 'v1.0.0 · Open Source',
    platform: 'Windows & Android (.NET 10 / MAUI)',
    tagline:
      'Cross-platform, QR-based peer-to-peer content sharing app for instant local Wi-Fi transfers with SHA-256 verification.',
    description:
      'Zync is a cross-platform, QR-based peer-to-peer content sharing app built with .NET 10 and .NET MAUI for Windows and Android. Display a one-time QR code on the receiving device, scan it from the sender, approve the incoming batch, and transfer files, images, links, or text over local Wi-Fi with SHA-256 integrity verification.',
    features: [
      'Zero-config same-Wi-Fi P2P transfers via embedded TCP peer server',
      'Single-use QR pairing with live camera scanning on Android & Windows',
      'Streaming 256 KB chunked transfer with per-item SHA-256 verification & MB/s readout',
      'Explicit receiver approval (Accept / Decline) and automatic session cleanup',
    ],
    image: 'assets/zync-hero.jpg',
    tags: ['.NET 10', '.NET MAUI', 'QR P2P', 'SHA-256'],
    downloads: {
      pc: {
        label: 'Download PC',
        file: `${BLOB_BASE_URL}/zync-pc.zip`,
        meta: 'Windows x64 · .NET 10',
      },
      apk: {
        label: 'Download APK',
        file: `${BLOB_BASE_URL}/zync.apk`,
        meta: 'Android · .apk',
      },
    },
    githubUrl: 'https://github.com/ashwin81006/zync',
  },
  {
    id: 'mind-arena',
    name: 'Mind Arena',
    type: 'web',
    version: 'Live Web App',
    platform: 'Web Browser (React 18 / Java TCP)',
    tagline:
      'Real-time multiplayer cognitive benchmarking and tournament platform with 5 synchronized mini-games.',
    description:
      'Mind Arena turns classic cognitive and neuropsychological benchmarks—reflex latency, sequential recall, spatial working memory, digit span, and motor precision—into a synchronized, competitive multiplayer tournament orchestrated by an authoritative Java TCP server and React web client over WebSockets.',
    features: [
      '5 cognitive mini-games: Reaction Rush, Sequence Memory, Aim Trainer, Number Recall & Visual Memory',
      '6-character shared room codes, customizable playlists, and cumulative leaderboards',
      'Authoritative Java ServerSocket backend bridged to React 18 over WebSockets',
      'Per-player randomized challenge seeds to keep head-to-head rounds fair',
    ],
    image: 'assets/mind-arena-hero.svg',
    tags: ['React 18', 'Java TCP', 'WebSockets', 'Vite'],
    webUrl: 'https://mind-arena.onrender.com',
    githubUrl: 'https://github.com/ashwin81006/mind-arena',
  },
];

const PRODUCT_ICONS = {
  ctrlx: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`,
  forge: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
  'duel-arena': `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" y1="19" x2="19" y2="13"/><line x1="16" y1="16" x2="20" y2="20"/><line x1="19" y1="21" x2="21" y2="19"/></svg>`,
  mafiacorp: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  zync: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3z"/><path d="M20 14v7h-7"/></svg>`,
  'mind-arena': `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
};

const GITHUB_ICON = `
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
  </svg>
`;
