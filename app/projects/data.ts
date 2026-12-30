// Single source of truth for the published Marabunta Labs projects.
// Copy is written from each project's README.

export type ProjectKind = 'web' | 'extension' | 'cli' | 'bot';
export type ProjectPlatform = 'web' | 'mobile' | 'vscode' | 'browser-extension' | 'cli' | 'bot';
export type ProjectTopic = 'development' | 'cloud' | 'productivity' | 'utilities' | 'film' | 'creativity' | 'ai' | 'legal' | 'security' | 'games' | 'food' | 'maps' | 'community' | 'education' | 'languages' | 'data';

export interface ProjectLink {
  label: string;
  url: string;
}

/** Project video served from /public/media (H.264, ≤720 px). */
export interface ProjectMedia {
  src: string;
  poster: string;
  width: number;
  height: number;
  /** true = it was a GIF: plays muted in a loop; false = video with controls. */
  loop: boolean;
  /** Original post on X. */
  x?: string;
  caption?: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  name: string;
  /** Short descriptor used in the page title and under the H1. */
  headline: string;
  /** Position in the 12-month challenge (0 = January). Absent for extra projects. */
  month?: number;
  /** Date used to order the catalogue, newest first (YYYY-MM-DD). */
  sortDate: string;
  kind: ProjectKind;
  platforms: ProjectPlatform[];
  topics: ProjectTopic[];
  /** Short card description for the home page. */
  card: { en: string; es: string };
  /** One-line value proposition (meta description base and page subtitle). */
  summary: string;
  /** Optional meta description when the summary is too short for a good snippet (120-160 chars). */
  metaDescription?: string;
  /** Paragraphs shown on the detail page. */
  body: string[];
  highlights: string[];
  /** Main place to use the project. */
  live?: ProjectLink;
  /** Extra links (demo, package registry...). */
  extra?: ProjectLink[];
  github?: string;
  media?: ProjectMedia;
  screenshot?: ProjectScreenshot;
  schema: {
    type: 'WebApplication' | 'SoftwareApplication';
    category: string;
    operatingSystem: string;
    inLanguage?: string[];
  };
}

export const SITE_URL = 'https://marabunta-labs.vercel.app';
export const BRAND = 'Marabunta Labs';

export const projects: Project[] = [
  {
    slug: 'cdk-stackmap',
    platforms: ['vscode'],
    topics: ['development', 'cloud'],
    sortDate: '2026-01-31',
    name: 'CDK Stack Map',
    headline: 'Visualize AWS CDK in VS Code',
    month: 0,
    kind: 'extension',
    card: {
      en: 'VS Code extension to visualize AWS CDK infrastructure.',
      es: 'Extensión VS Code para visualizar infraestructura AWS CDK.',
    },
    summary:
      'A VS Code extension that turns CloudFormation templates and CDK assemblies into interactive, force-directed graphs.',
    body: [
      'CDK Stack Map turns your CloudFormation templates and CDK assemblies into interactive graphs inside VS Code. It helps developers understand complex infrastructure relationships, debug connections and generate documentation assets without leaving the editor.',
      'Resources are grouped inside their parent stacks, which resize to fit their content. Nodes repel each other while connections pull related resources together, so the infrastructure untangles itself. You can drag nodes to reorganize the view, hover a resource for its key properties, or click it to open a panel with all its properties, logical ID and dependencies.',
      'To use it, open a folder with an AWS CDK project, run cdk synth, then launch CDK Stack Map: Visualize from the Command Palette or from the sidebar. The extension reads the cdk.out directory or synthesized templates, so a valid CDK project is required.',
    ],
    highlights: [
      'AWS service icons, with shapes that depend on the resource category',
      'Category filters and a minimap for large infrastructures',
      'Export to PNG, SVG, Mermaid or JSON',
      'Settings for canvas size, minimap and node colour mode',
    ],
    live: {
      label: 'Install from the VS Code Marketplace',
      url: 'https://marketplace.visualstudio.com/items?itemName=Marabunta.cdk-stackmap&ssr=false#overview',
    },
    github: 'https://github.com/marabunta-labs/cdk-stackmap',
    media: { src: '/media/cdk-stackmap.mp4', poster: '/media/cdk-stackmap.jpg', width: 720, height: 364, loop: true, x: 'https://x.com/marabunta_labs/status/2017617979777638726' },
    schema: {
      type: 'SoftwareApplication',
      category: 'DeveloperApplication',
      operatingSystem: 'Windows, macOS, Linux',
      inLanguage: ['en'],
    },
  },
  {
    slug: 'file-scout',
    platforms: ['vscode'],
    topics: ['development', 'productivity'],
    sortDate: '2026-03-01',
    name: 'File Scout',
    headline: 'Smart File Search for VS Code',
    month: 1,
    kind: 'extension',
    card: {
      en: 'VS Code extension to intelligently search for files.',
      es: 'Extensión VS Code para buscar archivos de manera inteligente.',
    },
    summary:
      'A VS Code extension for advanced search and filtering of files and folders right in the Explorer sidebar.',
    body: [
      'File Scout adds advanced file and folder search to the VS Code Explorer sidebar. It offers filtering similar to the native search, but built specifically for finding files and folders rather than text.',
      'You can search by filename or folder name with Match Case, Match Whole Word or Regular Expression options. Whole Word and Regex are mutually exclusive, while Match Case combines with either. Include and exclude fields accept comma-separated globs, and checkboxes skip common folders such as node_modules, dist, build or .git.',
      'Results can be shown as a tree or as a flat list, with a counter of matching files and folders. Matching files get a badge in the Explorer, and you can open any result with a click or reveal a folder. A single button exports all results to a markdown document.',
    ],
    highlights: [
      'Keyboard shortcuts for every search option',
      'File type icons with colour-coded badges',
      'Folder matching that shows only the matching files inside matching folders',
      'A maxFiles setting that caps how many files are scanned',
    ],
    live: {
      label: 'Install from the VS Code Marketplace',
      url: 'https://marketplace.visualstudio.com/items?itemName=Marabunta.file-scout&ssr=false#overview',
    },
    github: 'https://github.com/marabunta-labs/file-scout',
    media: { src: '/media/file-scout.mp4', poster: '/media/file-scout.jpg', width: 706, height: 720, loop: true, x: 'https://x.com/marabunta_labs/status/2028238025856028912' },
    schema: {
      type: 'SoftwareApplication',
      category: 'DeveloperApplication',
      operatingSystem: 'Windows, macOS, Linux',
      inLanguage: ['en'],
    },
  },
  {
    slug: 'movie-ascii',
    platforms: ['cli'],
    topics: ['film', 'development', 'creativity'],
    sortDate: '2026-03-28',
    name: 'Movie to ASCII',
    headline: 'Play Videos as ASCII Art',
    month: 2,
    kind: 'cli',
    card: {
      en: 'Convert videos, GIFs, and images to ASCII art.',
      es: 'Convierte videos, GIFs e imágenes en arte ASCII.',
    },
    summary:
      'A Python command-line tool that plays videos, GIFs and images as ASCII art in your terminal, with colour, audio and export.',
    body: [
      'movie-ascii plays videos, GIFs and images as ASCII art directly in your terminal, with colour, audio, subtitles and export support. It is published on PyPI and installs with pip install movie-ascii. It needs Python 3.9 or newer and a terminal with UTF-8 and truecolor support.',
      'There are three render modes: black and white, 16 ANSI colours and full RGB truecolor. Audio plays in sync with the frames, and subtitles for YouTube videos are fetched automatically. You can pass a YouTube URL directly without downloading anything, or use one of the built-in character sets, or define your own inline.',
      'Playback has pause, seek and quit controls. The ASCII render can be saved as PNG, JPG, GIF, MP4 with audio, or a self-contained HTML file. A resolution wizard recommends a width based on the size of your terminal.',
      'A Streamlit demo lets you try the idea in the browser before installing anything.',
    ],
    highlights: [
      'Modes: bw, ascii-color and truecolor',
      'Export to .png, .jpg, .gif, .mp4 and .html',
      'YouTube streaming with subtitles',
      'MIT licensed',
    ],
    live: { label: 'Install from PyPI', url: 'https://pypi.org/project/movie-ascii/' },
    extra: [{ label: 'Try the live demo', url: 'https://movie-ascii.vercel.app' }],
    github: 'https://github.com/marabunta-labs/movie-ascii',
    media: { src: '/media/movie-ascii.mp4', poster: '/media/movie-ascii.jpg', width: 400, height: 204, loop: true, x: 'https://x.com/marabunta_labs/status/2037995393808535598' },
    schema: {
      type: 'SoftwareApplication',
      category: 'MultimediaApplication',
      operatingSystem: 'Windows, macOS, Linux',
      inLanguage: ['en'],
    },
  },
  {
    slug: 'tc-ninja',
    platforms: ['web'],
    topics: ['ai', 'legal'],
    sortDate: '2026-04-26',
    name: 'T&C Ninja',
    headline: 'Terms and Conditions Chatbot',
    month: 3,
    kind: 'web',
    card: {
      en: 'AI ChatBot to assist with terms and conditions.',
      es: 'ChatBot IA, tu asistente para entender términos y condiciones.',
    },
    summary:
      'A multilingual chatbot that answers questions about social media terms and conditions using only the official documents.',
    body: [
      'T&C Ninja translates the legal jargon of social media platforms into plain language. You ask what a company does with your data, and it answers using only fragments of the official terms and conditions, with clickable references back to the source.',
      'It covers Instagram, TikTok, X-Twitter, Facebook, YouTube, LinkedIn, Snapchat, WhatsApp, Telegram and BeReal. An AI classifier detects which platforms you are talking about, so mentioning TikTok switches the context without any manual selection.',
      'Answers come from a retrieval pipeline: follow-up questions are rewritten into standalone queries, hybrid search combines vector similarity with Postgres full-text, and the model reranks the best candidates. Two response modes are available: an everyday explanation, or strict legal terminology for professionals.',
      'The interface and the indexed documents exist in English and Spanish, and questions about changes compare the current version of the terms with the one it replaced.',
    ],
    highlights: [
      'Strict retrieval-augmented answers, no invented legal information',
      'Explanation and Legal response modes',
      'Version-aware comparison of current and superseded terms',
      'Built with Next.js, FastAPI, Supabase pgvector and Gemini',
    ],
    live: { label: 'Open T&C Ninja', url: 'https://tc-ninja.vercel.app/' },
    github: 'https://github.com/marabunta-labs/tc-ninja',
    media: { src: '/media/tc-ninja.mp4', poster: '/media/tc-ninja.jpg', width: 654, height: 720, loop: false, x: 'https://x.com/marabunta_labs/status/2048501028132139434' },
    schema: {
      type: 'WebApplication',
      category: 'UtilitiesApplication',
      operatingSystem: 'Web',
      inLanguage: ['en', 'es'],
    },
  },
  {
    slug: 'teaserflix',
    platforms: ['web'],
    topics: ['film'],
    sortDate: '2026-05-29',
    name: 'TeaserFlix',
    headline: 'Discover Movies by Trailer',
    month: 4,
    kind: 'web',
    card: {
      en: 'Scrolling platform with trailers',
      es: 'Plataforma de scrolling con trailers',
    },
    summary:
      'An infinite, personalised movie trailer feed that works like TikTok, but for cinema.',
    metaDescription:
      'TeaserFlix is an infinite, personalised movie trailer feed that works like TikTok, but for cinema. Swipe, like and save films to a watchlist.',
    body: [
      'TeaserFlix lets you scroll through movie trailers one at a time and decide instantly whether a film interests you. It remembers your reactions to surface more of what you like, and lets you save anything to a watchlist you can revisit later.',
      'The feed is an infinite scroll with snapping and no pagination, mixing trending, popular and genre-targeted content. You can filter by streaming platform or genre, search with a poster grid, and open an info panel with cast, runtime, rating, overview and similar movies. Movies without trailers are silently removed from the feed.',
      'Gestures make it fast on mobile: double tap to like, swipe right to save, tap the sides to seek, long press for double speed. On desktop, the arrow keys and space bar do the same. Any trailer can be shared with a single tap.',
      'You can sign in with email or Google, or use guest mode, where preferences and seen movies stay in localStorage. The interface switches between Spanish and English. Movie data comes from The Movie Database (TMDB).',
    ],
    highlights: [
      'On-device recommendation engine',
      'Watchlist and personalised onboarding',
      'Deep links to a movie with /?play={id}',
      'Next.js, React and Supabase, MIT licensed',
    ],
    live: { label: 'Open TeaserFlix', url: 'https://teaserflix.vercel.app/' },
    github: 'https://github.com/marabunta-labs/teaserflix',
    media: { src: '/media/teaserflix.mp4', poster: '/media/teaserflix.jpg', width: 472, height: 720, loop: false, x: 'https://x.com/marabunta_labs/status/2060425917533430195' },
    schema: {
      type: 'WebApplication',
      category: 'EntertainmentApplication',
      operatingSystem: 'Web',
      inLanguage: ['es', 'en'],
    },
  },
  {
    slug: 'safe-qr-scanner',
    platforms: ['web'],
    topics: ['security', 'utilities'],
    sortDate: '2026-06-25',
    name: 'Safe QR Scanner',
    headline: 'Scan QR Codes Safely',
    month: 5,
    kind: 'web',
    card: { en: 'QR Manager', es: 'Gestor de QR' },
    summary:
      'A fast, privacy-first QR code scanner that checks the decoded URL against VirusTotal for phishing and malware.',
    body: [
      'Safe QR Scanner reads a QR code and tells you whether the link inside is safe before you open it. The decoded URL is checked against the VirusTotal database to flag phishing and malware.',
      'You can scan with your device camera, optimised for the rear camera on mobile, or load an image by dragging it in, clicking to upload, or pasting it with Ctrl+V. The image is processed locally in your browser and is never uploaded to a server. Only the extracted URL is sent for the VirusTotal check, through a serverless API route.',
      'The interface works in English and Spanish. It is built with Next.js, React, Tailwind CSS and TypeScript, using the html5-qrcode and qr-scanner libraries for decoding.',
      'The project has end-to-end tests with Playwright. They sample images from a Kaggle dataset of benign and malicious QR codes and mock the VirusTotal responses, so the test suite does not use up the API quota.',
    ],
    highlights: [
      'Live camera scanning, drag and drop, or paste',
      'Real-time VirusTotal URL check',
      'Images stay in your browser',
      'Bilingual: English and Spanish',
    ],
    live: { label: 'Open Safe QR Scanner', url: 'https://secure-qr-scanner.vercel.app/' },
    github: 'https://github.com/marabunta-labs/safe-qr-scanner',
    media: { src: '/media/safe-qr-scanner.mp4', poster: '/media/safe-qr-scanner.jpg', width: 400, height: 708, loop: true, x: 'https://x.com/marabunta_labs/status/2070033329735270805' },
    schema: {
      type: 'WebApplication',
      category: 'SecurityApplication',
      operatingSystem: 'Web',
      inLanguage: ['en', 'es'],
    },
  },
  {
    slug: 'typotris',
    platforms: ['web'],
    topics: ['games', 'creativity'],
    sortDate: '2026-08-04',
    name: 'Typotris',
    headline: 'Tetris That Spells Your Text',
    month: 6,
    kind: 'web',
    card: {
      en: 'Tetris board whose gaps spell your message.',
      es: 'Juego tipo Tetris: los huecos forman tu mensaje.',
    },
    summary: 'A Tetris board where the gaps left by the pieces spell your message.',
    metaDescription:
      'Typotris is a Tetris board where the gaps left by the pieces spell your message. Type a text, watch it build and export it as a PNG or GIF.',
    body: [
      'Typotris is a Tetris board where the gaps left by the pieces spell your message. Type a text and watch the pieces fall until the holes between them draw it.',
      'Every character is precomputed as a self-contained unit: a fixed list of drops that stands on a whole divider row and leaves one behind. A message is assembled by stacking these units, so nothing is searched at runtime and typing HI WORLD renders in under 10 ms.',
      'There are two modes. In Line Clears mode, each letter is built one row at a time inside a four-row band, and a vertical I piece clears the filler rows. In Stencil mode, pure gravity applies and no lines are cleared.',
      'You can choose between five themes (Arcade, White, Neon, Amber and Paper), a vertical or horizontal layout, and loop or replay. Spinning pieces, a next-piece queue and a simulated score add to the Tetris feel. The result can be exported as a PNG of the board or as an animated GIF of the whole build.',
    ],
    highlights: [
      'Recipes solved offline and stored in a 21 kB table',
      'Ornamental glyphs such as arrows, a checkerboard and a heart',
      'PNG and GIF export',
      'A demo that cycles through messages on load',
    ],
    live: { label: 'Play Typotris', url: 'https://typotris.vercel.app' },
    github: 'https://github.com/marabunta-labs/typotris',
    media: { src: '/media/typotris.mp4', poster: '/media/typotris.jpg', width: 350, height: 100, loop: true, x: 'https://x.com/marabunta_labs/status/2084657652534055389' },
    schema: {
      type: 'WebApplication',
      category: 'GameApplication',
      operatingSystem: 'Web',
      inLanguage: ['en'],
    },
  },
  {
    slug: 'platoplan',
    platforms: ['web', 'mobile'],
    topics: ['food', 'productivity'],
    sortDate: '2026-09-09',
    name: 'PlatoPlan',
    headline: 'Meal Planner & Shopping Lists',
    month: 7,
    kind: 'web',
    card: {
      en: 'Meal planner with smart shopping lists.',
      es: 'Planificador de comidas con listas de compra inteligentes.',
    },
    summary:
      'A meal-planning app that organises your weekly menu, tracks your pantry and builds shopping lists by supermarket aisle.',
    body: [
      'PlatoPlan is a meal-planning app. Organise your weekly menu, keep track of what is in your pantry, and generate a shopping list grouped by supermarket aisle. It runs on the web with a mobile-first layout and is built with Expo and React Native, so the same code can also target iOS and Android.',
      'You create recipes with meal type, prep time, servings and ingredients with quantities. A plan wizard asks for dates, diners, days off and elaborate days, then fills an editable calendar. A placement algorithm spreads recipes across the plan, respects the days you set for elaborate dishes, and avoids repeating the same recipe, ingredient or category on back-to-back meals.',
      'The shopping list shows, per ingredient, how much you need and how many packages to buy, and updates as you adjust your pantry stock. The pantry can also suggest what you can cook with what you have.',
      'Plans and lists can be exported as PDF or text. The app has light and dark themes, Spanish and English, and works offline first with local SQLite. Sign in with email or Google, or use guest mode to keep data on your device.',
    ],
    highlights: [
      'Drag and drop calendar editing with notes',
      'Pantry-based recipe suggestions',
      'PDF export of the plan and the shopping list',
      'Email, Google or guest access',
    ],
    live: { label: 'Open PlatoPlan', url: 'https://plato-plan.vercel.app/' },
    github: 'https://github.com/marabunta-labs/platoplan',
    media: { src: '/media/platoplan.mp4', poster: '/media/platoplan.jpg', width: 400, height: 866, loop: true, x: 'https://x.com/marabunta_labs/status/2097812659307434426' },
    schema: {
      type: 'WebApplication',
      category: 'LifestyleApplication',
      operatingSystem: 'Web',
      inLanguage: ['es', 'en'],
    },
  },
  {
    slug: 'cumpleping',
    platforms: ['bot'],
    topics: ['productivity'],
    sortDate: '2026-09-30',
    name: 'CumplePing',
    headline: 'Telegram Birthday Reminder Bot',
    month: 8,
    kind: 'bot',
    card: {
      en: 'Telegram bot for birthday reminders.',
      es: 'Bot de Telegram para recordatorios de cumpleaños.',
    },
    summary:
      'A Telegram bot that remembers your people\u2019s birthdays and prepares the greeting for you.',
    metaDescription:
      'CumplePing is a Telegram bot that remembers your people\u2019s birthdays and prepares the greeting for you, with their name and age when known.',
    body: [
      'CumplePing is a Telegram bot that remembers the birthdays of the people you care about and prepares the greeting for you. Messages include the person\u2019s name and, if you know their birth year, the age they turn, ready to copy or send through WhatsApp or Telegram.',
      'You add a birthday with /new, browse the next 30 days, the month or everything with /list, and edit or delete entries from there. Settings let you choose the reminder hour, from 00:00 to 23:00, the time zone and the language. The reminder arrives at your chosen hour in your local time. You can export your data as CSV.',
      'Contacts are grouped in eight categories: family, friends, partner, work, school, sports, neighbours and none. Each category has its own tone and several greetings. When the birth year is known, a message can also include a fun fact about that age or a calculated fact, such as the days lived or your age on Mars.',
      'The bot speaks Spanish and English. It is written in Python with Flask, python-telegram-bot and SQLite.',
    ],
    highlights: [
      'Reminders at your chosen hour in your own time zone',
      '29 February birthdays are greeted on 28 February in non-leap years',
      'Spanish and English commands',
      'CSV backup with /export',
    ],
    live: { label: 'Open in Telegram', url: 'https://t.me/OfficialCumplepingbot' },
    github: 'https://github.com/marabunta-labs/cumpleping',
    media: { src: '/media/cumpleping.mp4', poster: '/media/cumpleping.jpg', width: 406, height: 720, loop: false, x: 'https://x.com/marabunta_labs/status/2105385704683651361' },
    schema: {
      type: 'SoftwareApplication',
      category: 'LifestyleApplication',
      operatingSystem: 'Telegram',
      inLanguage: ['es', 'en'],
    },
  },
  {
    slug: 'face-brawl',
    platforms: ['web'],
    topics: ['games'],
    sortDate: '2026-10-22',
    name: 'Face Brawl',
    headline: 'Pixel-Art Fighting Game',
    month: 9,
    kind: 'web',
    card: {
      en: 'Browser fighting game where your photo becomes a pixel-art fighter.',
      es: 'Juego de lucha en el navegador: convierte tu cara en pixel art y pelea.',
    },
    summary:
      'A browser fighting game where your own photo becomes a pixel-art boxer and every hit damages your face.',
    body: [
      'Face Brawl is a browser fighting game where you are the fighter. Give it a photo, or take one with your webcam or phone, and your face is detected, cut out, turned into pixel art and attached to a boxer\u2019s body. Every hit you take then damages the picture, with bruises, swollen eyes and cuts.',
      'Face detection uses MediaPipe Face Landmarker, and you can fine-tune the result in an editor. There are two sprite bodies, a boxer and a female boxer, and the skin tone follows your face or can be changed by hand.',
      'You can play one player against the CPU on easy, normal or hard, two players, or an Arcade ladder. Moves include a jab, cross and uppercut chain, kicks, sweeps, grabs, dashes, parries and a Super rush. Six stages are included, and you can turn your own photo into a stage.',
      'A phone can work as a controller or as a camera by scanning a QR code. Everything runs in the browser with no server, so your photos never leave your device. The game is in English and Spanish.',
    ],
    highlights: [
      'Five stages of visible damage on the photo',
      'Phone as gamepad or camera over a direct WebRTC link',
      'Replay recording and remappable keys',
      'Plain ES modules, no build step',
    ],
    live: { label: 'Play Face Brawl', url: 'https://face-brawl.vercel.app/' },
    github: 'https://github.com/marabunta-labs/face-brawl',
    media: { src: '/media/face-brawl.mp4', poster: '/media/face-brawl.jpg', width: 720, height: 406, loop: false, x: 'https://x.com/marabunta_labs/status/2113348910492295571' },
    schema: {
      type: 'WebApplication',
      category: 'GameApplication',
      operatingSystem: 'Web',
      inLanguage: ['en', 'es'],
    },
  },
  {
    slug: 'poyo',
    platforms: ['web'],
    topics: ['maps', 'community'],
    sortDate: '2026-11-26',
    name: 'Poyo',
    headline: 'Map of Benches and Seats',
    month: 10,
    kind: 'web',
    card: {
      en: 'A map of benches and places to sit, with reviews and photos.',
      es: 'Un mapa de bancos y sitios donde sentarse, con opiniones y fotos.',
    },
    summary:
      'A map of benches and places to sit, with notes, reviews, photos and friends, plus walking routes with stops.',
    body: [
      'Poyo is a map of benches and places to sit, with notes, reviews, photos and friends. It starts from OpenStreetMap benches, fountains and shops, and adds places, reviews and photos contributed by the community. Place search is powered by Nominatim.',
      'Poyo serves the OpenStreetMap places from a local dump of Spain, refreshed automatically on the first day of every month, because the public Overpass service is often overloaded. Areas without a dump fall back to Overpass.',
      'The Route button plans a walking route between an origin and a destination, with stops at benches, picnic tables or fountains. You set the maximum distance between stops for each type, from 100 to 600 metres. Poyo asks the OpenStreetMap walking service for the route and, while any leg is too long, reroutes it through the farthest bench or fountain it can reach without a detour of more than 150 metres. Legs that cannot be fixed are marked in red.',
      'There is also an optional game mode with groups of two to five people, check-ins at benches and rankings. Accounts use Supabase Auth, and you can delete your Poyo data without affecting other Marabunta apps. Poyo runs on Render\u2019s free plan, so the first visit after a period of inactivity can take about a minute to load.',
    ],
    highlights: [
      'Routes with stops at benches or fountains',
      'Game mode with groups, rankings and badges, switched off by default',
      'Node.js with a single dependency, pg',
      'MIT licensed',
    ],
    live: { label: 'Open Poyo', url: 'https://poyo-megc.onrender.com/' },
    github: 'https://github.com/marabunta-labs/poyo',
    media: { src: '/media/poyo.mp4', poster: '/media/poyo.jpg', width: 406, height: 720, loop: false, x: 'https://x.com/marabunta_labs/status/2126006880690675723' },
    schema: {
      type: 'WebApplication',
      category: 'MapApplication',
      operatingSystem: 'Web',
    },
  },
  {
    slug: 'control-panel',
    platforms: ['web'],
    topics: ['development', 'productivity'],
    sortDate: '2026-12-07',
    name: 'Control Panel',
    headline: 'Mission Control for Marabunta Labs',
    month: 11,
    kind: 'web',
    card: {
      en: 'A private dashboard for Marabunta Labs projects.',
      es: 'Un panel privado para los proyectos de Marabunta Labs.',
    },
    summary: 'A private dashboard bringing together the status, analytics and history of Marabunta Labs projects.',
    body: [
      'Control Panel brings project health, development activity and analytics together in one private dashboard.',
      'It was the December project and completed the 2026 challenge.',
    ],
    highlights: ['Project health and alerts', 'Development activity and analytics', 'Private access'],
    media: { src: '/media/control-panel.mp4', poster: '/media/control-panel.jpg', width: 720, height: 406, loop: false, caption: 'This demonstration uses fictional data.' },
    schema: { type: 'WebApplication', category: 'DeveloperApplication', operatingSystem: 'Web' },
  },
  {
    slug: 'lavatype',
    platforms: ['web'],
    topics: ['creativity'],
    sortDate: '2026-11-30',
    name: 'Lavatype',
    headline: 'Messages in Lava Lamps',
    kind: 'web',
    card: {
      en: 'Write messages with letters made of animated lava lamp wax.',
      es: 'Escribe mensajes con letras de cera animada en lámparas de lava.',
    },
    summary: 'Create messages with animated letters made from simulated lava lamp wax.',
    body: [
      'Lavatype turns a message into animated letters of simulated wax rising and falling inside lava lamps.',
      'Choose lamp shapes, typefaces and colours, then export the animation as a looping GIF.',
    ],
    highlights: ['Simulated wax', 'Custom lamp shapes and colours', 'GIF export'],
    media: { src: '/media/lavatype-hello.mp4', poster: '/media/lavatype-hello.jpg', width: 682, height: 188, loop: true, caption: 'HELLO! in lava lamps, generated with Lavatype.' },
    live: { label: 'Open Lavatype', url: 'https://lavalamp-typo.vercel.app' },
    github: 'https://github.com/marabunta-labs/lavalamp-typo',
    schema: { type: 'WebApplication', category: 'MultimediaApplication', operatingSystem: 'Web', inLanguage: ['en', 'es'] },
  },
  {
    slug: 'only1',
    platforms: ['web'],
    topics: ['games', 'creativity'],
    sortDate: '2026-12-29',
    name: 'Only1',
    headline: 'Make Your Own Find-the-Match Card Game',
    kind: 'web',
    card: {
      en: 'Turn your pictures into a find-the-match card game.',
      es: 'Crea con tus imágenes un juego de cartas de encontrar la pareja.',
    },
    summary: 'Turn your own pictures into a card game where any two cards share exactly one, to print or play online.',
    body: [
      'Only1 builds a deck from your pictures, emojis or words so that any two cards have exactly one in common. Spot it first to win the card.',
      'Customise the cards, print them as a PDF, or play in the browser alone or with friends through an invite link.',
    ],
    highlights: ['3 to 10 pictures per card', 'Printable PDF with card backs', 'Online matches for up to 8 players'],
    screenshot: { src: '/media/only1-screenshot.jpg', alt: 'Only1 editor showing a round card with emoji pictures and the full deck below', caption: 'Customising the cards of a deck.' },
    live: { label: 'Open Only1', url: 'https://only1-seven.vercel.app' },
    github: 'https://github.com/marabunta-labs/only1',
    schema: { type: 'WebApplication', category: 'GameApplication', operatingSystem: 'Web', inLanguage: ['en', 'es', 'fr', 'de', 'pt'] },
  },
  {
    slug: 'rana-simulator',
    platforms: ['web'],
    topics: ['games'],
    sortDate: '2026-12-30',
    name: 'Rana Simulator',
    headline: 'The Spanish Frog Toss Game in 3D',
    kind: 'web',
    card: {
      en: 'Toss discs into an iron frog\u2019s mouth, as in Spanish village fairs.',
      es: 'El juego de la rana de las fiestas de pueblo, en 3D.',
    },
    summary: 'The juego de la rana from Spanish village fairs, in 3D: toss metal discs from 3.5 metres and land them in the iron frog\u2019s mouth.',
    body: [
      'Rana Simulator recreates a traditional Spanish bar and fair game with the measurements of a real cast-iron set: the frog, the windmill, the bridges and the discs all behave as physical objects.',
      'Play alone for the record or hold a tournament for up to four, with friends on the same device and computer rivals. Choose the village square, the bar or your garden, one of five tables and your character. The crowd cheers, laughs and ducks. The game is in Spanish.',
    ],
    highlights: ['Physics with real measurements', 'Three places, five tables and 27 characters', 'Tournaments with tie-breaks and a podium'],
    screenshot: { src: '/media/rana-simulator-screenshot.jpg', alt: 'Rana Simulator title screen: a green iron frog with its mouth open on a table at a village fair, next to the marquee-light lettering', caption: 'The title screen.' },
    live: { label: 'Play Rana Simulator', url: 'https://rana-simulator.vercel.app' },
    github: 'https://github.com/marabunta-labs/rana-simulator',
    schema: { type: 'WebApplication', category: 'GameApplication', operatingSystem: 'Web', inLanguage: ['es'] },
  },
  {
    slug: 'poke-arena',
    platforms: ['web'],
    topics: ['games'],
    sortDate: '2026-12-29',
    name: 'Poké Arena',
    headline: 'Pokémon Battles in Your Browser',
    kind: 'web',
    card: {
      en: 'Build any team and battle the computer or your friends. Fan project.',
      es: 'Monta cualquier equipo y combate contra la máquina o tus amigos. Proyecto de fans.',
    },
    summary: 'An unofficial Pokémon battle sandbox: build any team, pick trainers and arena, and battle the computer or your friends.',
    body: [
      'Poké Arena lets you configure any Pokémon, choose your trainer, your rival and the scenario, or jump into a random battle, in singles or doubles.',
      'Play on one computer, use a phone as the controller or battle from two devices with a link. It is a fan project, not affiliated with Nintendo or The Pokémon Company.',
    ],
    highlights: ['Any Pokémon, fully configurable', 'Singles and doubles with move animations', 'Phone as controller or remote matches'],
    screenshot: { src: '/media/poke-arena-screenshot.jpg', alt: 'Poké Arena battle screen with two Pokémon and the Fight, Bag, Pokémon and Run menu', caption: 'A battle against the computer.' },
    live: { label: 'Open Poké Arena', url: 'https://poke-arena-battles.vercel.app' },
    github: 'https://github.com/marabunta-labs/poke-arena',
    schema: { type: 'WebApplication', category: 'GameApplication', operatingSystem: 'Web', inLanguage: ['es', 'en'] },
  },
  {
    slug: 'mazelets',
    platforms: ['web'],
    topics: ['creativity', 'education'],
    sortDate: '2026-12-30',
    name: 'Mazelets',
    headline: 'Printable Maze Maker',
    kind: 'web',
    card: {
      en: 'Turn any drawing into a printable maze.',
      es: 'Convierte cualquier dibujo en un laberinto para imprimir.',
    },
    summary: 'Turn any drawing into a printable maze, with your own characters, monsters to avoid and things to collect.',
    body: [
      'Mazelets fills the silhouette of your drawing with a maze that has exactly one solution. Upload a picture, paint the shape by hand or start from a ready-made one.',
      'Set the difficulty, build the walls of bricks, mountains, cracks or plants, and export a PDF, PNG or SVG with its solution. Images stay in your browser.',
    ],
    highlights: ['Any shape, five wall styles', 'Characters, monsters and things to collect', 'PDF, PNG and SVG with the solution'],
    screenshot: { src: '/media/mazelets-screenshot.jpg', alt: 'Mazelets editor showing a dinosaur-shaped maze with walls made of plants', caption: 'Choosing the difficulty and the walls of a maze.' },
    live: { label: 'Open Mazelets', url: 'https://mazelets.vercel.app' },
    github: 'https://github.com/marabunta-labs/mazelets',
    schema: { type: 'WebApplication', category: 'DesignApplication', operatingSystem: 'Web', inLanguage: ['en', 'es', 'fr', 'de', 'pt'] },
  },
  {
    slug: 'tanglets',
    platforms: ['web'],
    topics: ['creativity', 'education'],
    sortDate: '2026-12-30',
    name: 'Tanglets',
    headline: 'Follow-the-Rope Puzzle Maker',
    kind: 'web',
    card: {
      en: 'Make printable follow-the-rope puzzles.',
      es: 'Haz juegos de seguir la cuerda para imprimir.',
    },
    summary: 'Make printable puzzles of tangled ropes, hoses, pipes or snakes: follow each one to see where it ends.',
    body: [
      'Tanglets twists from 2 to 10 ropes over and under each other, with corkscrews, and checks every tangle so that each one can be followed to its end.',
      'Join characters with their pair, hide one prize or use numbers and letters. Add emojis, names or your own pictures, and export a PDF, PNG or SVG with its solution. Images stay in your browser.',
    ],
    highlights: ['Ropes, hoses, pipes, snakes, cables and ribbons', 'Three challenges, from easy to expert', 'PDF, PNG and SVG with the solution'],
    screenshot: { src: '/media/tanglets-screenshot.jpg', alt: 'Tanglets editor showing five tangled ropes of different colours between animals and food', caption: 'Choosing what to follow and its colours.' },
    live: { label: 'Open Tanglets', url: 'https://tanglets.vercel.app' },
    github: 'https://github.com/marabunta-labs/tanglets',
    schema: { type: 'WebApplication', category: 'DesignApplication', operatingSystem: 'Web', inLanguage: ['en', 'es', 'fr', 'de', 'pt'] },
  },
  {
    slug: 'printlets',
    platforms: ['web'],
    topics: ['creativity', 'education'],
    sortDate: '2026-12-30',
    name: 'Printlets',
    headline: 'Printable Games to Make or Download',
    kind: 'web',
    card: {
      en: 'Make printable games, or print a ready-made one.',
      es: 'Crea juegos para imprimir, o imprime uno ya hecho.',
    },
    summary: 'Make mazes, dot-to-dots, card games and paint by numbers to print, or download a ready-made sheet.',
    body: [
      'Printlets brings together five tools to make printable games: Mazelets, Tanglets, Puntitos, Only1 and Paintlets. Pick what you feel like and make it with your drawing, your photo or your names.',
      'There are also 36 ready-made A4 sheets to filter by age and theme: mazes, tangled ropes, dot-to-dots, matching cards and paint by numbers, with the solution or the finished picture.',
    ],
    highlights: ['Five tools to make your own', '36 ready-made PDFs by age and theme', 'In English, Spanish, French, German and Portuguese'],
    screenshot: { src: '/media/printlets-screenshot.jpg', alt: 'Printlets home page with five cards to make mazes, tangled ropes, dot-to-dots, matching cards and paint by numbers', caption: 'Choosing what to make.' },
    live: { label: 'Open Printlets', url: 'https://printlets.vercel.app' },
    github: 'https://github.com/marabunta-labs/printlets',
    schema: { type: 'WebApplication', category: 'EducationalApplication', operatingSystem: 'Web', inLanguage: ['en', 'es', 'fr', 'de', 'pt'] },
  },
  {
    slug: 'paintlets',
    platforms: ['web'],
    topics: ['creativity', 'education'],
    sortDate: '2026-12-30',
    name: 'Paintlets',
    headline: 'Photo to Paint by Numbers',
    kind: 'web',
    card: {
      en: 'Turn a photo into paint by numbers.',
      es: 'Convierte una foto en un cuadro para pintar por números.',
    },
    summary: 'Turn a photo into a paint-by-numbers picture to print on one sheet or as a poster.',
    body: [
      'Paintlets splits any photo into numbered zones with 4 to 40 colours. Faces are found and get finer zones, and a brush marks anything else that matters, such as the eyes of a pet.',
      'Print it on A4, A3 or Letter, or as a poster on several sheets, with the number of each colour and the finished picture as a guide. Export a PDF, PNG or SVG. Photos stay in your browser.',
    ],
    highlights: ['From 4 to 40 colours, from easy to expert', 'More detail in faces and wherever you mark', 'A4, A3 or poster, in PDF, PNG and SVG'],
    screenshot: { src: '/media/paintlets-screenshot.jpg', alt: 'Paintlets editor showing a photo of a black puppy turned into flat zones of colour', caption: 'Choosing the difficulty and seeing the finished picture.' },
    live: { label: 'Open Paintlets', url: 'https://paintlets.vercel.app' },
    github: 'https://github.com/marabunta-labs/paintlets',
    schema: { type: 'WebApplication', category: 'DesignApplication', operatingSystem: 'Web', inLanguage: ['en', 'es', 'fr', 'de', 'pt'] },
  },
  {
    slug: 'puntitos',
    platforms: ['web'],
    topics: ['creativity', 'education'],
    sortDate: '2026-11-26',
    name: 'Puntitos',
    headline: 'Connect-the-Dots Puzzle Creator',
    kind: 'web',
    card: {
      en: 'Turn drawings into printable connect-the-dots puzzles.',
      es: 'Convierte dibujos en pasatiempos de unir puntos para imprimir.',
    },
    summary: 'Turn drawings and photos into editable, printable connect-the-dots puzzles in your browser.',
    body: [
      'Puntitos converts an image into a connect-the-dots puzzle. Choose which parts become dots, which remain drawn and which to ignore.',
      'Edit the points and labels, then export a printable PDF, PNG or SVG. Images stay in your browser.',
    ],
    highlights: ['Adjustable difficulty', 'Point and label editor', 'PDF, PNG and SVG export'],
    screenshot: { src: '/media/puntitos-screenshot.jpg', alt: 'Puntitos editor showing a cat drawing converted to numbered dots', caption: 'Editing the dots and labels of a printable puzzle.' },
    live: { label: 'Open Puntitos', url: 'https://puntitos-puce.vercel.app' },
    github: 'https://github.com/marabunta-labs/puntitos',
    schema: { type: 'WebApplication', category: 'EducationalApplication', operatingSystem: 'Web' },
  },
  {
    slug: 'json-lens',
    platforms: ['vscode'],
    topics: ['development', 'utilities'],
    sortDate: '2026-11-23',
    name: 'JSON Lens',
    headline: 'Validate and Compare JSON in VS Code',
    kind: 'extension',
    card: {
      en: 'Validate, format and compare JSON with clear errors.',
      es: 'Valida, formatea y compara JSON con errores claros.',
    },
    summary: 'A VS Code extension to validate, format, sort and compare JSON with detailed error messages.',
    body: [
      'JSON Lens validates and formats JSON in the editor and offers a panel to compare two documents by value.',
      'It also sorts keys, flags duplicate keys and reports errors with their line and column.',
    ],
    highlights: ['Validation and formatting', 'Value-based comparison', 'Duplicate key warnings'],
    screenshot: { src: '/media/json-lens-screenshot.jpg', alt: 'JSON Lens comparing two documents and highlighting a changed value', caption: 'Comparing two JSON documents with example data.' },
    live: { label: 'Install from the VS Code Marketplace', url: 'https://marketplace.visualstudio.com/items?itemName=Marabunta.json-lens' },
    github: 'https://github.com/marabunta-labs/json-lens',
    schema: { type: 'SoftwareApplication', category: 'DeveloperApplication', operatingSystem: 'Windows, macOS, Linux' },
  },
  {
    slug: 'sql-dbmap',
    platforms: ['vscode'],
    topics: ['development', 'data'],
    sortDate: '2026-11-23',
    name: 'SQL DBMap',
    headline: 'Database Diagrams in VS Code',
    kind: 'extension',
    card: {
      en: 'Generate interactive database diagrams from SQL files.',
      es: 'Genera diagramas interactivos de bases de datos a partir de archivos SQL.',
    },
    summary: 'A VS Code extension that generates interactive entity-relationship diagrams from SQL files.',
    body: [
      'SQL DBMap reads SQL table definitions and displays their columns and relationships in an interactive diagram.',
      'It supports PostgreSQL, MySQL and MariaDB, SQL Server and Oracle, with filters and export options.',
    ],
    highlights: ['Interactive ER diagrams', 'Schema filters and search', 'PNG, SVG, Mermaid and JSON export'],
    screenshot: { src: '/media/sql-dbmap-screenshot.jpg', alt: 'SQL DBMap showing related customer, order and product tables', caption: 'An entity-relationship diagram from an example schema.' },
    live: { label: 'Install from the VS Code Marketplace', url: 'https://marketplace.visualstudio.com/items?itemName=Marabunta.sql-dbmap' },
    github: 'https://github.com/marabunta-labs/sql-dbmap',
    schema: { type: 'SoftwareApplication', category: 'DeveloperApplication', operatingSystem: 'Windows, macOS, Linux' },
  },
  {
    slug: 'poke-runner',
    platforms: ['web', 'browser-extension'],
    topics: ['games'],
    sortDate: '2026-11-30',
    name: 'Poké Runner',
    headline: 'An Offline Runner Game',
    kind: 'web',
    card: {
      en: 'An unofficial runner game for the browser and offline Chrome extension.',
      es: 'Un juego de carreras no oficial para el navegador y como extensión sin conexión.',
    },
    summary: 'An unofficial fan-made runner game playable in the browser or as an offline Chromium extension.',
    body: [
      'Poké Runner is an unofficial fan-made runner game inspired by the offline dinosaur game. Play online or install the extension to play when your connection is lost.',
      'The game includes free and story modes, character choices and several backgrounds.',
    ],
    highlights: ['Play online or offline', 'Free and story modes', 'Unofficial fan project'],
    media: { src: '/media/poke-runner.mp4', poster: '/media/poke-runner.jpg', width: 720, height: 406, loop: false },
    live: { label: 'Play Poké Runner', url: 'https://marabunta-labs.github.io/poke-runner/' },
    extra: [{ label: 'Download extension', url: 'https://github.com/marabunta-labs/poke-runner/releases/latest' }],
    github: 'https://github.com/marabunta-labs/poke-runner',
    schema: { type: 'WebApplication', category: 'GameApplication', operatingSystem: 'Web' },
  },
  {
    slug: 'destinos-docentes',
    platforms: ['web'],
    topics: ['maps', 'education'],
    sortDate: '2026-11-25',
    name: 'Destinos Docentes',
    headline: 'Find Schools Across Spain',
    kind: 'web',
    card: {
      en: 'Explore schools in Spain, compare routes and save a list.',
      es: 'Explora centros educativos de España, compara rutas y guarda tu lista.',
    },
    summary: 'A free tool for teachers to explore schools in Spain, compare routes and save lists.',
    body: [
      'Destinos Docentes helps teachers explore schools across Spain on a map and compare distances and journey times.',
      'Save a list of schools and read anonymous reviews from other teachers.',
    ],
    highlights: ['School map and filters', 'Driving and walking routes', 'Saved lists and reviews'],
    screenshot: { src: '/media/destinos-docentes-screenshot.jpg', alt: 'Destinos Docentes map showing groups of schools across Spain', caption: 'Explore schools on the map. Map data © OpenStreetMap contributors.' },
    live: { label: 'Open Destinos Docentes', url: 'https://destinos-docentes.vercel.app' },
    schema: { type: 'WebApplication', category: 'EducationalApplication', operatingSystem: 'Web', inLanguage: ['es'] },
  },
];

export const projectsNewestFirst = [...projects].sort((a, b) =>
  b.sortDate.localeCompare(a.sortDate) || a.name.localeCompare(b.name),
);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function projectDescription(p: Project): string {
  if (p.metaDescription) return p.metaDescription;
  return p.summary.length >= 120 ? p.summary : `${p.summary} A Marabunta Labs project.`;
}
