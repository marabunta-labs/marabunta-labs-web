// Single source of truth for the published Marabunta Labs projects.
// Copy is written from each project's README. Only public GitHub repos are linked
// (llavero, destinos-docentes and frances-voz are private, so they have no `github`).

export type ProjectKind = 'web' | 'extension' | 'cli' | 'bot';

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  slug: string;
  name: string;
  /** Short descriptor used in the page title and under the H1. */
  headline: string;
  /** Position in the 12-month challenge (0 = January). Absent for extra projects. */
  month?: number;
  kind: ProjectKind;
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
  live: ProjectLink;
  /** Extra links (demo, package registry...). */
  extra?: ProjectLink[];
  github?: string;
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
    schema: {
      type: 'SoftwareApplication',
      category: 'DeveloperApplication',
      operatingSystem: 'Windows, macOS, Linux',
      inLanguage: ['en'],
    },
  },
  {
    slug: 'file-scout',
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
    schema: {
      type: 'SoftwareApplication',
      category: 'DeveloperApplication',
      operatingSystem: 'Windows, macOS, Linux',
      inLanguage: ['en'],
    },
  },
  {
    slug: 'movie-ascii',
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
    extra: [{ label: 'Try the Streamlit demo', url: 'https://movie-ascii.streamlit.app' }],
    github: 'https://github.com/marabunta-labs/movie-ascii',
    schema: {
      type: 'SoftwareApplication',
      category: 'MultimediaApplication',
      operatingSystem: 'Windows, macOS, Linux',
      inLanguage: ['en'],
    },
  },
  {
    slug: 'tc-ninja',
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
    schema: {
      type: 'WebApplication',
      category: 'UtilitiesApplication',
      operatingSystem: 'Web',
      inLanguage: ['en', 'es'],
    },
  },
  {
    slug: 'teaserflix',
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
    schema: {
      type: 'WebApplication',
      category: 'EntertainmentApplication',
      operatingSystem: 'Web',
      inLanguage: ['es', 'en'],
    },
  },
  {
    slug: 'safe-qr-scanner',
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
    schema: {
      type: 'WebApplication',
      category: 'SecurityApplication',
      operatingSystem: 'Web',
      inLanguage: ['en', 'es'],
    },
  },
  {
    slug: 'typotris',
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
    schema: {
      type: 'WebApplication',
      category: 'GameApplication',
      operatingSystem: 'Web',
      inLanguage: ['en'],
    },
  },
  {
    slug: 'platoplan',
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
    schema: {
      type: 'WebApplication',
      category: 'LifestyleApplication',
      operatingSystem: 'Web',
      inLanguage: ['es', 'en'],
    },
  },
  {
    slug: 'cumpleping',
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
    schema: {
      type: 'SoftwareApplication',
      category: 'LifestyleApplication',
      operatingSystem: 'Telegram',
      inLanguage: ['es', 'en'],
    },
  },
  {
    slug: 'face-brawl',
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
    schema: {
      type: 'WebApplication',
      category: 'GameApplication',
      operatingSystem: 'Web',
      inLanguage: ['en', 'es'],
    },
  },
  {
    slug: 'lavatype',
    name: 'Lavatype',
    headline: 'Write Text in Lava Lamps',
    kind: 'web',
    card: {
      en: 'Messages written in lava lamps.',
      es: 'Mensajes escritos con lámparas de lava.',
    },
    summary:
      'Messages written in lava lamps: every letter is a blob of simulated wax that takes the shape of the glyph.',
    body: [
      'Lavatype writes messages in lava lamps. Every letter is a blob of wax that leaves the pool, takes the shape of the letter on its way up and runs into the wax at the top, and then the next one comes back down.',
      'The wax is simulated, not keyframed. A few hundred particles of a sticky, viscous fluid each carry a temperature: warm wax rises, cold wax sinks, and two blobs that touch press against each other before they merge. While a letter travels, its wax is held to points that fill the glyph. The timing was tuned against measurements of videos of a real lamp.',
      'You can use one lamp per letter or a single lamp that carries the letters one after another. There are six lamp shapes (Classic, Cylinder, Capsule, Globe, Rocket and Goblet) or a mix, and three typefaces: Bubble, Balloon and Rounded. Colours come from five presets, or you can pick your own wax, liquid and metal.',
      'The whole cycle can be exported as a looping GIF rendered offscreen. The interface is in Spanish and English, taken from the browser or picked in the header.',
    ],
    highlights: [
      'Particle-based fluid simulation with temperature',
      'Six lamp shapes and three typefaces',
      'Custom wax, liquid and metal colours',
      'Looping GIF export',
    ],
    live: { label: 'Open Lavatype', url: 'https://lavalamp-typo.vercel.app' },
    github: 'https://github.com/marabunta-labs/lavalamp-typo',
    schema: {
      type: 'WebApplication',
      category: 'MultimediaApplication',
      operatingSystem: 'Web',
      inLanguage: ['es', 'en'],
    },
  },
  {
    slug: 'llavero',
    name: 'Llavero',
    headline: 'Tenant Reviews of Landlords',
    kind: 'web',
    card: {
      en: 'Tenant reviews of landlords and rental agencies (in Spanish).',
      es: 'Opiniones de inquilinos sobre caseros y agencias.',
    },
    summary:
      'A Spanish-language site with tenant reviews of landlords and rental agencies: look at the keychain before you sign.',
    body: [
      'Llavero collects tenant opinions about landlords and rental agencies, under the motto \u201cMira el llavero antes de firmar\u201d (look at the keychain before you sign). The site is in Spanish.',
      'Every review and every reply enters a pending state and is moderated before it appears. A tenant can optionally attach proof of rental, stored in a private bucket, to earn an \u201cAlquiler verificado\u201d (verified rental) seal. Reviews, replies and reports are handled as server actions, and an admin panel supports moderation.',
      'The project includes anti-spam measures: submission limits per IP for reviews, replies, reports and login, and an optional Cloudflare Turnstile captcha. Emails sent through Resend notify administrators of new submissions and tell authors when their review is published or rejected.',
      'Sign-in uses a Supabase magic link. The app is built with Next.js and can run in a demo mode with in-memory sample data. The source code is private, so there is no public repository to link.',
    ],
    highlights: [
      'Moderation of every review and reply',
      '\u201cAlquiler verificado\u201d seal with optional proof of rental',
      'Rate limits per IP and optional captcha',
      'Pages for landlords and for community rules',
    ],
    live: { label: 'Open Llavero', url: 'https://llavero-two.vercel.app' },
    schema: {
      type: 'WebApplication',
      category: 'LifestyleApplication',
      operatingSystem: 'Web',
      inLanguage: ['es'],
    },
  },
  {
    slug: 'destinos-docentes',
    name: 'Destinos Docentes',
    headline: 'Map of Schools in Spain',
    kind: 'web',
    card: {
      en: 'Map of every school in Spain for teachers choosing a destination.',
      es: 'Mapa de todos los centros educativos de España para docentes que eligen destino.',
    },
    summary:
      'A free tool for teachers choosing a post: every school in Spain on a map, with road distances and anonymous reviews.',
    body: [
      'Destinos Docentes is a free tool for teachers who have to choose a destination. It shows all the schools in Spain on a map, with their official code, the real road distance from where you live and anonymous opinions from other teachers. The interface is in Spanish.',
      'It has three tabs. Explore shows the map with filters for public or private, stage, region and province, plus a search by name, town, province or code. Search near me lists the closest schools to a location you set, with driving time and walking time. My list keeps your chosen schools in the browser, sorted by dragging or by distance, and exports a table or CSV.',
      'The dataset has 33,080 schools from the 17 autonomous communities plus Ceuta and Melilla, built from the open data of each regional government. Where a source does not publish the stages taught, they are deduced from the type of school, so they are approximate.',
      'Only teachers with an educational email can write reviews. They rate aspects such as management, students, atmosphere, resources and work-life balance. Reviews do not store the user ID but a keyed hash, so each person can edit their own. Accounts use an email link, with no password.',
    ],
    highlights: [
      'Routes on foot and by car in the map',
      'Named lists for signed-in users',
      'Reviews with moderation of reported content',
      'Free to use',
    ],
    live: { label: 'Open Destinos Docentes', url: 'https://destinos-docentes.vercel.app' },
    schema: {
      type: 'WebApplication',
      category: 'EducationalApplication',
      operatingSystem: 'Web',
      inLanguage: ['es'],
    },
  },
  {
    slug: 'puntitos',
    name: 'Puntitos',
    headline: 'Connect-the-Dots Maker',
    kind: 'web',
    card: {
      en: 'Turn any drawing into a connect-the-dots puzzle.',
      es: 'Convierte cualquier dibujo en un juego de unir puntos.',
    },
    summary:
      'Turn any drawing into a connect-the-dots puzzle: upload a picture, edit the dots and print a ready-to-use sheet.',
    body: [
      'Puntitos turns any drawing into a connect-the-dots puzzle. Upload a picture, decide which parts become numbered dots and which stay drawn, tweak everything in an editor, and print a ready-to-use sheet. Everything runs in the browser: there is no backend, no accounts, and your images are never uploaded.',
      'The input can be line art, solid shapes converted to their outline, or photos processed with edge detection, with an adjustable threshold, inversion and smoothing. You paint each part as dots, fixed drawing or ignored. Four difficulty presets, from very easy to hard, plus a free slider, set how many dots you get.',
      'Separate pieces get their own colour and numbering, using numbers, letters or custom prefixes. The editor lets you move, add and delete dots, drag the numbers, reverse a stroke and undo or redo.',
      'Print in A4 or Letter, portrait or landscape, in colour or black and white. Export a PDF, optionally with a solution page, or a PNG or SVG. You can save your work as a single .puntitos.json file, try eight built-in examples, and use the interface in English, Spanish, French, German or Portuguese.',
    ],
    highlights: [
      'Skeleton thinning and stroke simplification to place the dots',
      'Labels placed to avoid overlapping lines and other labels',
      'Built with Vite, React, TypeScript and jsPDF',
      'MIT licensed',
    ],
    live: { label: 'Open Puntitos', url: 'https://puntitos-puce.vercel.app' },
    github: 'https://github.com/marabunta-labs/puntitos',
    schema: {
      type: 'WebApplication',
      category: 'EntertainmentApplication',
      operatingSystem: 'Web',
      inLanguage: ['en', 'es', 'fr', 'de', 'pt'],
    },
  },
  {
    slug: 'poyo',
    name: 'Poyo',
    headline: 'Map of Benches and Seats',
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
    schema: {
      type: 'WebApplication',
      category: 'MapApplication',
      operatingSystem: 'Web',
    },
  },
  {
    slug: 'parle-et-joue',
    name: 'Parle et joue',
    headline: 'French Voice Game for Class',
    kind: 'web',
    card: {
      en: 'Voice game for French classes: students speak and the game reacts.',
      es: 'Juego de voz para clases de francés: hablas y el juego reacciona.',
    },
    summary:
      'A voice game for French classes: students speak, the screen transcribes it and the game reacts.',
    body: [
      'Parle et joue is a voice game for French classes. Students speak, the screen transcribes what they say, and the game reacts to it. It is designed so that the teacher can project it from a computer, with a Projecteur button or the P key.',
      'The game is organised in themes. In the character theme, students describe hair, eyes and clothes. In directions, they use imperatives and a map. In clothes, they complete weather-based missions. Each theme is made of a vocabulary module, a view and a test, which keeps the interpretation of what students say easy to check.',
      'Speech recognition uses the Web Speech API of the browser, so Chrome or Edge is recommended for the microphone. The site is static, with no dependencies and no build step.',
      'The project has a privacy page in French and Spanish. According to the project\u2019s documentation it covers the browser voice feature, a correction step with Gemini, localStorage and cookies. The source code is private, so there is no public repository to link.',
    ],
    highlights: [
      'Projection mode for the classroom',
      'Three themes: the character, directions and clothes',
      'Vocabulary tests for how speech is interpreted',
      'Works in Chrome or Edge',
    ],
    live: { label: 'Open Parle et joue', url: 'https://frances-voz.vercel.app' },
    schema: {
      type: 'WebApplication',
      category: 'EducationalApplication',
      operatingSystem: 'Web',
      inLanguage: ['fr', 'es'],
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function projectDescription(p: Project): string {
  if (p.metaDescription) return p.metaDescription;
  return p.summary.length >= 120 ? p.summary : `${p.summary} A Marabunta Labs project.`;
}
