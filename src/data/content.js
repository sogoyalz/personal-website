// Portfolio copy. GitHub-backed project details checked 2027-01-01.
// Public repository metadata and contribution sources live in github.json.

export const socials = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/sogoyalz' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/sogoyalz/' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/sogoyal_/' },
  { id: 'twitter', label: 'X', href: 'https://x.com/souravbhagat_4' },
]

export const email = 'sourav00goyal@gmail.com'
export const location = 'Lubbock, TX'
export const availability = 'Open to Summer 2027 software engineering internships.'

export const hero = {
  titleAccent: 'Sourav Goyal',
  titleRest: 'Software Engineer & Builder',
}

// Three facts along the bottom edge of the hero.
export const heroFacts = [
  { label: 'Studying', value: 'CS, Texas Tech' },
  { label: 'Building', value: 'Web, data & dev tools' },
  { label: 'Open to', value: 'Summer 2027 SWE internships' },
]

// Homepage statement. Words wrapped in *asterisks* are set in serif italic.
export const statement =
  'I’m a computer science student building *reliable* software: trading *systems*, developer *tools*, and full-stack web *applications*.'

// The row of facts under the homepage statement.
export const statementFacts = [
  { label: 'Studying', value: 'CS, Texas Tech' },
  { label: 'Minors', value: 'AI and Mathematics' },
  { label: 'Open source', value: 'Hacktoberfest 2025' },
  { label: 'Outside work', value: 'Film and poetry' },
]

// Counted up under the homepage experience list.
export const experienceStats = [
  { value: '55', label: 'Students supported (approx.)' },
  { value: '6', label: 'Merged open-source PRs' },
  { value: '2', label: 'Mentor programs' },
  { value: '1', label: 'Startup co-founded' },
]

// The degree, week by week. Each chapter runs until the next one starts.
export const degree = {
  start: '2024-08-26',
  end: '2028-05-15',
  chapters: [
    { from: '2024-08-26', text: 'Started computer science at Texas Tech' },
    { from: '2025-05-05', text: 'Tech support in the computing labs' },
    { from: '2025-09-01', text: 'Co-founding Probe, supervising lab staff' },
    { from: '2026-03-02', text: 'Leading the computing lab team' },
    { from: '2026-08-31', text: 'Grading Data Structures' },
    { from: '2026-12-28', text: 'Seeking a Summer 2027 internship' },
    { from: '2027-08-23', text: 'Senior year' },
  ],
}

// Interactive cards. Each id has a scene in hobbyScenes.js.
export const hobbies = [
  { id: 'movies', title: 'Film', hint: 'Click to restart the reel' },
  { id: 'poetry', title: 'Poetry', hint: 'Draw across the page' },
  { id: 'editing', title: 'Editing', hint: 'Move sideways to scrub' },
]

// Stops along the homepage road. Each id has a picture in RoadPictures.jsx.
export const road = [
  { id: 'probe', when: 'Sep 2025', big: 'Zero to one', line: 'co-founding a browser for developers.', body: 'Shipped the site and docs for Probe and opened early access. I left in February 2026, and it is now called Trace.' },
  { id: 'merges', when: 'Oct 2025', big: '6', line: 'pull requests merged.', body: 'One Hacktoberfest, five open-source projects, and a Supercontributor badge.' },
  { id: 'stamps', when: '2025 to 2026', big: 'Honors', line: 'and hackathons.', body: 'HackRice, Hack Hydra, Hacktoberfest, the Dean’s List and the Honors College.' },
  { id: 'tree', when: 'Since Sep 2026', big: '55', line: 'students, approximately.', body: 'Grading and office hours for CS 2413, Data Structures. Each node in the tree stands for one student.' },
  { id: 'open', when: 'Summer 2027', big: 'What’s next', line: 'a software engineering internship.', body: 'I’m open to Summer 2027 roles and happy to talk.' },
]

export const stamps = [
  { top: 'Hackathon', name: 'HackRice', bottom: 'NeuroSole' },
  { top: 'Track 2A', name: 'Hack Hydra', bottom: '2026' },
  { top: 'Supercontributor', name: 'Hacktoberfest', bottom: '2025' },
  { top: 'Texas Tech', name: 'Dean’s List', bottom: '3.70 GPA' },
  { top: 'Texas Tech', name: 'Honors', bottom: 'College' },
]

// Homepage recognition list.
export const recognition = [
  { title: 'Supercontributor', note: 'Six merged pull requests during Hacktoberfest', org: 'Hacktoberfest 2025' },
  { title: 'HydraDB Docs winner', note: 'One of ten winners, for a migration guide and code fixes', org: 'Hack into HydraDB Docs, 2026' },
  { title: 'President’s Honor List', note: 'Spring 2025', org: 'Texas Tech University' },
  { title: 'Dean’s Honor List', note: 'Honors College, with minors in AI and Mathematics', org: 'Texas Tech University' },
  { title: 'Co-founder', note: 'Shipped the site and opened early access', org: 'Probe (now Trace)' },
  { title: 'Hack Hydra', note: 'Built Hydra Blast Radius for Track 2A', org: 'Hackathon, 2026' },
]

// "Works perfectly with" marquee.
export const techMarquee = [
  'C++', 'TypeScript', 'Python', 'React', 'Next.js', 'Node.js', 'Express', 'FastAPI',
  'SQLAlchemy', 'PostgreSQL', 'MongoDB', 'JavaScript', 'Tailwind', 'Git', 'Docker', 'HTML5', 'CSS3',
]

export const about = {
  bio: [
    "I'm Sourav Goyal, a junior Computer Science student at Texas Tech University's Whitacre College of Engineering, with minors in Artificial Intelligence and Mathematics. I'm a first-generation and Honors College student, and I'm an undergraduate grader for CS 2413 — Data Structures.",
    "My recent projects include TickTangle, which replays an order book to explain late quotes; BlueChip, a trading platform on a sandbox exchange; ThinkTrace, a place to practice technical interviews out loud; and Faultline, which tests trading bots against exchange failures. I work across TypeScript, React, Python, FastAPI, and C++, with an interest in the details that make a tool trustworthy.",
    "I also contribute to open source, from Juno’s frontend to Python utilities and community websites. Outside of work, I enjoy film and writing poetry.",
    "I'm currently seeking a Summer 2027 software engineering internship where I can contribute to a real development team while continuing to grow as an engineer.",
  ],
  facts: [
    { title: 'Texas Tech University', sub: 'B.S. Computer Science · Junior' },
    { title: 'AI & Math Minors', sub: 'Whitacre College of Engineering' },
    { title: "Dean's Honor List", sub: '3.70 GPA · Honors College' },
    { title: 'Open Source', sub: 'Hacktoberfest 2025 Supercontributor' },
  ],
  // Headline metrics rendered as a stats bar.
  stats: [
    { value: '3.70', label: 'GPA · Dean’s List' },
    { value: '6', label: 'Merged Open-Source PRs' },
    { value: '1', label: 'Startup Co-Founded' },
    { value: '2028', label: 'Expected Graduation' },
  ],
  devTools: ['C++', 'TypeScript', 'JavaScript', 'Python', 'React', 'Next.js', 'Node.js', 'Express', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'MongoDB', 'Docker', 'Git', 'Three.js', 'PyTorch'],
  creativeTools: ['Figma', 'Premiere Pro', 'Photoshop', 'After Effects', 'Writing', 'Video'],
}

// Bento grid — maps InsForge's "Everything You Need for Production".
export const skillsBento = [
  {
    title: 'Systems & Performance',
    desc: 'TickTangle decodes Nasdaq ITCH 5.0 messages, rebuilds order books, and replays them across threads in C++20.',
    chips: ['C++20', 'Multithreading', 'Order Books'],
  },
  {
    title: 'Full-Stack Development',
    desc: 'BlueChip streams live market data to the browser and places orders on a sandbox exchange, with a React frontend and an Express API.',
    chips: ['React', 'TypeScript', 'Express', 'MongoDB'],
  },
  {
    title: 'APIs & Data',
    desc: 'The Python APIs behind ThinkTrace and Movie Night, with typed models, database migrations, and automated tests.',
    chips: ['FastAPI', 'SQLAlchemy', 'PostgreSQL'],
  },
  {
    title: 'Testing & Reliability',
    desc: 'Faultline injects repeatable exchange failures into trading bots and points to the exact events behind each failed check.',
    chips: ['Fault Injection', 'Vitest', 'GitHub Actions'],
  },
  {
    title: 'Graphs & Supply Chains',
    desc: 'Hydra Blast Radius models npm dependencies and shared publish rights to explore package exposure through graph traversal.',
    chips: ['HydraDB', 'JavaScript', 'Graphs'],
  },
  {
    title: 'Open Source',
    desc: 'Merged contributions to Juno, Python mini projects, a YouTube download manager, and Hacktoberfest community websites.',
    chips: ['Juno', 'Python', 'Hacktoberfest'],
  },
  {
    title: 'Browser Extensions',
    desc: 'Doomscroll counts Reels, guesses topics on your device, and reminds you at your own limit, with IndexedDB storage and no server.',
    chips: ['Chrome MV3', 'React', 'IndexedDB'],
  },
  {
    title: 'Hackathons',
    desc: 'Contributed the NeuroSole landing page at HackRice and built Hydra Blast Radius for Hack Hydra 2026, Track 2A.',
    chips: ['HackRice', 'Hack Hydra'],
  },
  {
    title: 'Leadership & Mentoring',
    desc: 'Support roughly 55 Data Structures students as an undergraduate grader, and mentor students through LYFE and Career Advancement programs.',
    chips: ['CS 2413 Grader', 'LYFE Mentor', 'Career Mentor'],
  },
  {
    title: 'Design & Content',
    desc: 'A creative background in design, video, and writing that sharpens my sense for user experience.',
    chips: ['Figma', 'Premiere'],
  },
]

// Selected work. Each id also has a scene in scenes.js and a cover in ProjectCover.jsx.
export const projects = [
  {
    id: 'ticktangle',
    title: 'TickTangle',
    tag: 'Trading Systems',
    short: 'Replays an exchange order book and traces a late quote back to the work that delayed it.',
    result: 'In one example, sharing a queue makes a quote 2 ns late. With its own queue, it is 2 ns early.',
    desc: 'An order book replay engine for Nasdaq ITCH 5.0 messages. It compares shared and separate processing queues to show when one instrument’s updates made another’s quote late. The C++ engine takes a median of 28–41 ns per book update on an Apple M5 with small synthetic books. The browser demo runs on synthetic sessions.',
    tech: ['C++20', 'Multithreading', 'Python', 'JavaScript'],
    link: 'https://ticktangle.vercel.app/',
    linkLabel: 'Live demo',
    github: 'https://github.com/sogoyalz/TickTangle',
  },
  {
    id: 'bluechip',
    title: 'BlueChip',
    tag: 'Full Stack',
    short: 'Live crypto market data and real order handling on a sandbox exchange, with test funds only.',
    result: 'Prices stream live from Gemini to the browser, and switch to polling if the stream drops.',
    desc: 'A crypto trading platform with live market data, order book depth, and orders placed on Gemini’s sandbox exchange. Test funds only, never real money. The free host sleeps, so the first load can take a minute.',
    tech: ['React', 'TypeScript', 'Express', 'MongoDB'],
    link: 'https://bluechip-hn6y.onrender.com/',
    linkLabel: 'Live demo',
    linkNote: 'First load can take a minute',
    github: 'https://github.com/sogoyalz/BlueChip',
  },
  {
    id: 'thinktrace',
    title: 'ThinkTrace',
    tag: 'Full Stack',
    short: 'Interview practice that replays what you said, wrote, and tested on a single timeline.',
    result: 'You see what a good answer covers only after you have given your own.',
    desc: 'Technical interview practice that trains the part most coding sites skip: explaining your thinking out loud. Solve in the browser, then replay what you said, wrote, and tested on one timeline. Includes a course, mock interviews, and a weekly plan. Version 0.9.0. The free host sleeps, so the first load can take a minute.',
    tech: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL'],
    link: 'https://thinktrace-x34g.onrender.com/',
    linkLabel: 'Live demo',
    linkNote: 'First load can take a minute',
    github: 'https://github.com/sogoyalz/thinktrace',
  },
  {
    id: 'faultline',
    title: 'Faultline',
    tag: 'Developer Tool',
    short: 'Breaks a fake exchange on purpose to prove whether a trading bot can cope.',
    result: 'In the lost-reply test, the naive sample bot places duplicate orders. The careful one passes every check.',
    desc: 'Correctness testing for trading bots. Runs a bot against a local fake exchange, injects repeatable failures such as lost acknowledgements and frozen prices, and points to the exact events behind each failed check.',
    tech: ['TypeScript', 'Node.js', 'WebSockets', 'Fault Injection'],
    link: null,
    github: 'https://github.com/sogoyalz/faultline',
  },
  {
    id: 'doomscroll',
    title: 'Doomscroll',
    tag: 'Browser Extension',
    short: 'Counts the Reels you watch and steps in at a limit you choose. Nothing leaves your device.',
    result: 'A Reel counts after 250 ms of focused time, and the clock stops when you walk away.',
    desc: 'A Chrome extension that counts the Instagram Reels you watch and reminds you at a limit you choose. It also guesses topics from captions and hashtags. Everything stays on your device, with no server or telemetry.',
    tech: ['TypeScript', 'React', 'Chrome MV3', 'IndexedDB'],
    link: 'https://chromewebstore.google.com/detail/doomscroll/oohcmgfhnjpehplpanogbchkohhpjdmn',
    linkLabel: 'Chrome Web Store',
    github: 'https://github.com/sogoyalz/Doomscroll',
  },
  {
    id: 'hydra-blast-radius',
    title: 'Hydra Blast Radius',
    tag: 'Hackathon',
    short: 'Shows which npm packages an attacker could reach after compromising just one of them.',
    result: 'In the demo data, body-parser exposes 1 package through dependencies, but 36 once shared publish rights are counted.',
    desc: 'Maps npm dependencies and shared maintainer publish rights in HydraDB to show which packages a compromise could reach. Built for Hack Hydra 2026, Track 2A. The browser demo explores a recorded graph snapshot.',
    tech: ['JavaScript', 'HydraDB', 'Graph Traversal', 'npm'],
    link: 'https://sogoyalz.github.io/hydra-blast-radius/',
    linkLabel: 'Snapshot demo',
    github: 'https://github.com/sogoyalz/hydra-blast-radius',
  },
]

// Smaller finished projects, listed under the selected work on /projects.
export const moreProjects = [
  {
    id: 'movie-night',
    title: 'Movie Night',
    desc: 'Find a film, keep a private watchlist, and vote with friends on what to watch. Built with Next.js, TypeScript, and FastAPI.',
    link: 'https://movie-night-sogoyalz.vercel.app/',
    linkLabel: 'Live site',
    github: 'https://github.com/sogoyalz/movie-night',
  },
  {
    id: 'chapter-desk',
    title: 'Chapter Desk',
    desc: 'A Chrome extension that drafts searchable, editable chapters from a timed transcript, using a small language model that runs on your device.',
    link: null,
    github: 'https://github.com/sogoyalz/chapter-desk',
  },
]

export const timeline = [
  {
    featured: true,
    date: 'Sep 2026 — Present',
    title: 'Undergraduate Grader — CS 2413 Data Structures',
    org: 'Texas Tech University · Department of Computer Science',
    desc: 'Support approximately 55 students across lecture and lab sections. Grade coursework, hold office hours, help students with course material, prepare assessment questions, and assist with Canvas course materials.',
    summary: 'Grade coursework and support approximately 55 CS 2413 students across lecture and lab sections.',
    tags: ['Data Structures', 'Grading', 'Student Support', 'Canvas'],
  },
  {
    date: 'May 2025 — Aug 30, 2026',
    title: 'Advanced Technology Learning Center',
    org: 'Texas Tech University',
    roles: [
      {
        title: 'Student Assistant II · Student Supervisor',
        date: 'Sep 2025 — Aug 30, 2026',
        desc: 'Led front-line technical and customer support across the computing labs. Supervised and mentored student assistants through training, scheduling, and day-to-day guidance, and worked with IT management on process improvements.',
        tags: ['Team Lead', 'IT Operations', 'Mentoring'],
      },
      {
        title: 'Student Assistant I',
        date: 'May 2025 — Sep 2025',
        desc: 'Provided front-line technical support for students, faculty, and staff across computing labs and printing services. Troubleshot equipment and software and helped onboard new student workers.',
        tags: ['Technical Support', 'Troubleshooting', 'Training'],
      },
    ],
  },
  {
    date: 'Sep 2025 — Feb 2026',
    title: 'Co-Founder',
    org: 'Probe (now Trace)',
    desc: 'Co-founded Probe, a developer-first browser with native dev tools, AI-assisted debugging, and deep workflow integrations. Shipped its marketing site and documentation, and launched the early-access program. Left in February 2026; the company has since been renamed Trace.',
    tags: ['Startup', 'Product', 'AI', 'Web'],
  },
  {
    featured: true,
    date: '2025 — Present',
    title: 'Mentorship Programs',
    org: 'Texas Tech University · Mentor Collective',
    summary: 'Mentoring students through the LYFE and Career Advancement programs.',
    roles: [
      {
        title: 'ConocoPhillips LYFE Mentor',
        date: '2025–26 and 2026–27',
        desc: 'Mentor underclassmen in engineering through academic support, tailored action plans, and regular one-on-one guidance. Coordinated college visits with campus tours and presentations.',
        tags: ['Mentoring', 'Engineering', 'Student Success'],
      },
      {
        title: 'Career Advancement Mentor',
        date: 'Sep 2026 — Present',
        desc: 'Serve as a mentor in the Career Advancement Mentor Program, supporting students as they develop career goals and professional skills.',
        tags: ['Career Development', 'Mentoring', 'Professional Growth'],
      },
    ],
  },
  {
    category: 'education',
    date: 'Aug 2024 — May 2028',
    title: 'B.S., Computer Science',
    org: 'Texas Tech University — Whitacre College of Engineering',
    desc: "Bachelor of Science in Computer Science with minors in Artificial Intelligence and Mathematics. Junior in good standing on the Dean's Honor List (3.70 GPA), President's Honor List in Spring 2025, Honors College, and a first-generation student active in ACM, the Google Developer Student Club, and TrUE Scholars.",
    tags: ['Computer Science', 'AI & Math Minors', "Dean's List"],
  },
]

// Drafts. Not shown on the site.
export const posts = [
  {
    id: 1,
    emoji: '🦶',
    tag: 'Hackathon',
    title: 'Building NeuroSole in 36 Hours at HackRice',
    excerpt:
      'A behind-the-scenes look at building an AI-driven system for custom orthopedic insoles — from foot scan to 3D-printed product. How our team designed a pipeline that is faster, more affordable, and more accessible than the current clinical process.',
    readTime: '6 min read',
    date: 'Oct 2025',
    featured: true,
  },
  {
    id: 2,
    emoji: '💻',
    tag: 'Engineering',
    title: 'What No One Tells You About Learning to Code',
    excerpt:
      'Learning a language is only the beginning. Real progress depends on libraries, frameworks, version control, deployment, and the ability to keep building when things break. Reflections on the gap between tutorials and shipping software.',
    readTime: '4 min read',
    date: 'Sep 2025',
    featured: false,
  },
  {
    id: 3,
    emoji: '🎯',
    tag: 'CS Life',
    title: 'Choosing Depth Over Breadth in Your First Year of CS',
    excerpt:
      'Computer science is a vast field, and trying to learn everything at once leads nowhere. A case for focus: pick one area, go deep, build real projects, and let expertise compound over time.',
    readTime: '5 min read',
    date: 'Aug 2025',
    featured: false,
  },
]

// Poetry — a personal hobby section.
export const poetry = {
  heading: 'Poetry',
  intro:
    "Outside of code, I write poetry. It's how I slow down and make sense of things — a different kind of problem-solving, with no compiler to tell me when I'm wrong.",
  // TODO: replace these placeholders with your real poems.
  // Keep `body` as a template literal; line breaks are preserved on the page.
  poems: [
    {
      id: 1,
      title: 'Unki Har Baat', // TODO: finalize title
      date: '2026',
      tag: 'Longing',
      body: `Unki har baat mein humara hi zikr hota hai

Unki lafzon ko tarsun toh yun lagta hai jaise rago mein lahu hi nahi hai

Muddaton baad unhe dekh kar yun lagta hai jaise sukoon ka ghar yahin hai`,
    },
    {
      id: 2,
      title: 'Ye Joh Mohabbat', // TODO: finalize title
      date: '2026',
      tag: 'Heartbreak',
      body: `Ye joh mohabbat sirf khayalon mein basi hai

Mohabbat bhi unhi ki hai, nasha bhi unhi ke naam ka
Hum toh bas woh jaam hain jo peeche chhoot gaya

Dil maane ya na maane, ab ishq humse rootha hai
Tumne toh kabhi milne ki koshish bhi na ki
Jaane jaan, dil bhi kaisa dhokebaaz nikla hai`,
    },
    {
      id: 3,
      title: 'Woh Sajde Mein Thi', // TODO: finalize title
      date: '2026',
      tag: 'Faith',
      body: `Woh sajde mein thi, sar jhuka ke khamoshi se dua mein

Dekh kar use yun laga jaise hamari bhi dua qubool ho gayi ho`,
    },
    {
      id: 4,
      title: 'Unn Ankhon Ne', // TODO: finalize title
      date: '2026',
      tag: 'Longing',
      body: `Unn ankhon ne,
Unn lafzon ne,
Unn lubon ne,
Zehar ko bhi shehad ka darja de diya

Phir zara sochiye,
Humein kis mukaam pe la khada kiya`,
    },
    {
      id: 5,
      title: 'Aadat Na Thi Teri', // TODO: finalize title
      date: '2026',
      tag: 'Self-Love',
      body: `Aadat na thi teri, phir bhi tera hona sukoon lagta tha
Teri aankhon ke aaine mein jab khud ko paaya
Toh pehli baar khud se ishq hua`,
    },
    {
      id: 6,
      title: 'It’s Dark, Not Because I Chose It', // TODO: finalize title
      date: '2026',
      tag: 'Solitude',
      body: `It's dark, not because I chose it,
it was never my choice to make.

Everyone loves what's clean,
but some of us carry fear inside.
Accept everything, and people accept you too.

There's power in the mind
a quiet, beautiful moon inside it.
Yet you call yourself good,
even while you judge everyone around you.

Some find their light in books.
Why does everything we need
get taken from us, again and again?

Life is a chance we're given,
feelings are something we're supposed to carry
but I don't feel them anymore.

One heart holds so many things
attitude, rudeness, anger,
hardness that turns to love,
sweetness, a little flirtation, softness
but no words that fit for everyone.

Silence is the only real peace.
So why do I still reach for the moon?

Understanding only comes through words.

Even night holds a beautiful sunrise
yes, even night holds a beautiful sunrise.
Midnight carries its own thoughts.

We hate mornings, I hate them too.
The dark feels safer:
no name to carry, no wound to open.`,
    },
    {
      id: 7,
      title: 'His Part, Her Reply', // TODO: finalize title
      date: '2026',
      tag: 'Dialogue',
      body: `His part

Turn off the light, in the night...
baby, your every action kills my peace,
it gives me some misery.
Take a chance, let's dance...

Ohh yeah, I wanna see you every second,
sit near me, chit-chat with me.
Stay away from this dirty world...
everyone wants to use you.

You know I'm bad at expressing feelings.
Touch my heart, listen to the sound of love...
this only wants you.
Calling your name makes me lose myself,
I feel you in every second.
You are my perfect lady.

Her reply

Listen to my feelings, I don't have any expectations...
just go back, don't come back.
You used me... I have a heart,
I don't have control over my heart, or my feelings.

I fall for you... what do I do? I don't know...
everyone says you are perfect.`,
    },
    {
      id: 8,
      title: 'Jab Kisi Ki Aawaz', // TODO: finalize title
      date: '2026',
      tag: 'Longing',
      body: `Jab kisi ki aawaz rooh ki aadat ban jaaye,
Toh aadat khud us aawaz ki bheekh maangne lagti hai,
Aur yeh talab, nashe ki tarah rago mein utar jaati hai`,
    },
    {
      id: 9,
      title: 'Kuch Zakhm Waqt Ke Saath', // TODO: finalize title
      date: '2026',
      tag: 'Reflection',
      body: `Kuch zakhm waqt ke saath bhi mit'te nahi,
Kuch lafz hain jo saans ki tarah chalte rehte hain.
Kuch zakhm waqt ke saath bhi mit'te nahi,
Kuch lafz hain jo hont tak aa kar bhi ruk jaate hain.

Tum sabke ho, yeh tumhari fitrat hai,
Hum kisi ke nahi ho paate, yeh hamari taqdeer hai.`,
    },
    {
      id: 10,
      title: 'The Kind of Quiet', // TODO: finalize title
      date: '2026',
      tag: 'Longing',
      body: `Girl, I won't lie, you're the kind of quiet
I keep wanting to interrupt.
I'd stare too long if you let me,
but some voice in me says I'm just a season you're passing through,
so I swallow the words and let your gaze hold me instead.

Beauty like yours doesn't just turn heads
it makes a stranger want to hand you his whole life,
one story at a time.`,
    },
    {
      id: 11,
      title: 'This Chaotic Night', // TODO: finalize title
      date: '2026',
      tag: 'Heartbreak',
      body: `This chaotic night won't pass,
I try to sleep but the flashbacks won't let go
it feels like I'm falling back into that lost place again.

We had whole worlds of possibility, you and I,
but my imagination keeps breaking them apart,
like a mirror cracking piece by piece.

I can't fight this anymore, it feels like a disease.
A wheel keeps turning between your happiness and my sadness,
draining whatever joy I have left,
replacing it slowly with hate.

Wanting you this much has turned me into someone I don't recognize.
Some nights, I swear I hear things that aren't there.

Without me, maybe you'd be better.
I hope you are.
I can't, the night just keeps getting heavier.`,
    },
    {
      id: 12,
      title: 'The Pale Cloud Cover', // TODO: finalize title
      date: '2026',
      tag: 'Heartbreak',
      body: `The pale cloud cover lingers, silent, drained of everything it once held.
The bare dunes keep a pain too deep to name.
The quiet sky chokes the life out of the coastline.
Death has wrapped itself around love just to keep it still.
The waves lie flat and lifeless, and every living thing keeps its distance.

My heart's wound festers, alone.
Wind and trees hum a cry no one else can hear.
A desert of longing has claimed this dry ground, refusing even a single drop of rain.
Love's ghost still walks here, carrying a cold that cuts straight through.

The stars look faint only because they're so far away.
This broken heart has dissolved into nothing but emptiness since you left.
And from where I stand, your shadow is the one thing that will never leave.`,
    },
    {
      id: 13,
      title: 'Jinki Chaahat Dil Mein Basi Thi', // TODO: finalize title
      date: '2026',
      tag: 'Faith',
      body: `Jinki chaahat dil mein basi thi,
Rab ne har baar unhe hamse cheen liya, waqt ke ishare par.
Yeh tootna naya nahi... hum pehle bhi thehar chuke hain.

Taqdeer sirf ek khel hai, Rab ki likhi hui,
Uske faisle ke saamne sar jhukta hai, kadam nahi rukte.
Jinka jaana tha, woh chale gaye...
Par jo chale gaye, unhe bhi ek din Rab dobara bula lega.

Phir bhi... main thehrne wala nahi,
Jo karna tha woh karta rahoonga, chahe raah mein koi saath ho ya na ho.`,
    },
    {
      id: 14,
      title: 'Why Did I Fight So Hard', // TODO: finalize title
      date: '2026',
      tag: 'Heartbreak',
      body: `Why did I fight so hard for someone who was already letting go?
I broke the one thing I was trying to hold together.

I don't know how to translate what I feel anymore.
Maybe I loved too loudly, when all I wanted was to be emptied out.

Your memory turns into a mirror I can't stand looking into,
because I never actually knew you, I just thought I did.
The loneliness right now has a weight to it.

Every night, the clearest thing I own is the memory of us.

I wanted you because somewhere I stopped telling us apart.
I gave everything trying to become someone worth keeping.
I meant it. You didn't.
I still find myself searching for your face in the dark.

You used to be the first page of every story I told myself.
An ocean lived behind your eyes.
I don't understand why trust left the room before you did.

Even the smallest thing you do still undoes me.
I was foolish enough to love every flaw you tried to hide.
You were so far inside my life, some part of me is still asking you back in.`,
    },
  ],
}

export const navLinks = [
  { to: 'about', label: 'About' },
  { to: 'skills', label: 'Skills' },
  { to: 'projects', label: 'Projects' },
  { to: 'journey', label: 'Journey' },
  { to: 'contact', label: 'Contact' },
]
