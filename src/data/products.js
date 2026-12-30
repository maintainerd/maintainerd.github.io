// Every product of the platform. The status is what a visitor may rely on:
//   ready     released, tested and documented
//   building  the code is public and changes
//   planned   nothing to install yet; the page says what we are going to build
//
// `features` are [icon, title, text]. A planned product describes the plan, so keep to
// what the product is for and promise no detail that nobody has decided.

export const statusLabels = {
  ready: "Ready to use",
  building: "In development",
  planned: "Planned"
};

export const groups = [
  { slug: "build", audience: "developers", title: "Build and run", text: "Bring code, a container or a whole server." },
  { slug: "data", audience: "developers", title: "Data", text: "Keep it, find it, back it up." },
  { slug: "security", audience: "developers", title: "Security", text: "Who gets in, and what stays hidden." },
  { slug: "network", audience: "developers", title: "Network", text: "From your server to the world." },
  { slug: "operate", audience: "developers", title: "Operate", text: "See what runs, and keep it running." },
  { slug: "talk", audience: "organization", title: "Talk", text: "Reach each other, and the people outside." },
  { slug: "create", audience: "organization", title: "Create", text: "Files and documents, made together." },
  { slug: "business", audience: "organization", title: "Run the business", text: "From the first contact to the last request." }
];

const planned = (product) => ({ status: "planned", ...product });

export const products = [
  // Build and run
  planned({
    slug: "app-platform", group: "build", name: "App platform", icon: "rocket",
    short: "From a repository to a live app",
    home: "Connect a repository and get a live app with its own address.",
    headline: "Push your code. We do the rest.",
    lede: "The comfort of a hosted app platform, on servers that belong to you. No infrastructure to learn, and no platform fee.",
    related: ["docker", "domains", "database"]
  }),
  planned({
    slug: "docker", group: "build", name: "Docker", icon: "container",
    short: "Any container on your own hosts",
    home: "Run any container image on your own hosts.",
    headline: "Your containers, one place to run them.",
    lede: "Start, stop and update containers on your own hosts, from the same console as everything else.",
    features: [
      ["container", "Any image", "From Docker Hub, from a private registry, or built by the app platform."],
      ["server", "Your hosts", "Use the built-in engine, or connect a Docker host you already run."],
      ["refresh", "Everyday work", "Start, stop, restart, look inside and update."],
      ["activity", "Health at a glance", "Ports, images and state of every container."]
    ],
    related: ["app-platform", "registry", "kubernetes"]
  }),
  planned({
    slug: "kubernetes", group: "build", name: "Kubernetes", icon: "wheel",
    short: "Clusters, new or existing",
    home: "A cluster to manage here, or the one you already run.",
    headline: "Kubernetes, without living in it.",
    lede: "Create a cluster or connect your own, and manage it beside your other products.",
    features: [
      ["wheel", "New or existing", "Start with a built-in cluster, or bring the one you have."],
      ["layers", "Kept apart", "Every company and environment gets its own space."],
      ["route", "Ready for traffic", "Services, addresses, settings and secrets belong together."],
      ["activity", "What happened", "See if a deployment worked, and why it did not."]
    ],
    related: ["docker", "gateway", "observability"]
  }),
  planned({
    slug: "virtual-machines", group: "build", name: "Virtual machines", icon: "server",
    short: "Full servers with full control",
    home: "Full servers when you need complete control.",
    headline: "A whole server, when only that will do.",
    lede: "Create virtual machines on your own hardware or in your cloud account, and keep every setting to yourself.",
    features: [
      ["server", "Yours from the start", "Choose the system and the size, then sign in."],
      ["building", "On your hardware", "Or in the cloud account that you already have."],
      ["key", "Your keys", "Access with your own keys, given and taken back in one place."],
      ["layers", "Beside everything else", "The same console, the same people, the same rules."]
    ],
    related: ["docker", "kubernetes", "secret"]
  }),
  planned({
    slug: "registry", group: "build", name: "Registry", icon: "package",
    short: "A private home for your images",
    headline: "Keep your images at home.",
    lede: "A private registry for the container images your apps run, or a connection to the one you already use.",
    features: [
      ["package", "Private by default", "Push, tag and promote images without a third party."],
      ["plug", "Or connect yours", "Any registry that follows the OCI standard."],
      ["shield", "Known problems found", "Images are scanned before they run."],
      ["users", "The right people", "Access follows the roles in Auth."]
    ],
    related: ["app-platform", "docker", "auth"]
  }),

  // Data
  planned({
    slug: "database", group: "data", name: "Databases", icon: "database",
    short: "PostgreSQL, MySQL, MongoDB",
    home: "PostgreSQL, MySQL, MongoDB and Redis, with backups.",
    headline: "The databases you know, looked after.",
    lede: "Create a database, connect it to an app and back it up. The engines stay the ones you already trust.",
    features: [
      ["database", "Well-known engines", "PostgreSQL, MySQL, MariaDB and MongoDB."],
      ["plug", "Built in or connected", "Run it here, or add a managed database you already have."],
      ["key", "Passwords out of sight", "The app gets its credentials through Secret."],
      ["refresh", "Backups", "When they are made, and how long they stay."]
    ],
    related: ["cache", "secret", "app-platform"]
  }),
  planned({
    slug: "cache", group: "data", name: "Cache", icon: "zap",
    short: "Redis for fast, short-lived data",
    headline: "Fast answers for busy apps.",
    lede: "A Redis-compatible store for sessions, limits and everything your app asks for again and again.",
    features: [
      ["zap", "Redis-compatible", "The tools and libraries you use today keep working."],
      ["plug", "Built in or connected", "Run it here, or add the one you already have."],
      ["layers", "Your size", "How much memory, and what to forget first."],
      ["key", "Connected for you", "Your app gets the address and the password."]
    ],
    related: ["database", "app-platform", "secret"]
  }),
  planned({
    slug: "storage", group: "data", name: "Object storage", icon: "archive",
    short: "Buckets and signed links",
    home: "Buckets for uploads, backups and static files.",
    headline: "A place for every file your apps make.",
    lede: "Buckets for uploads, backups and static files, on your own disks. It is also the base for Drive.",
    features: [
      ["archive", "Buckets", "With rules, limits and an owner."],
      ["key", "Signed links", "Share one file for a short time."],
      ["plug", "Built in or connected", "Your own disks, or storage you already pay for."],
      ["folder", "The base for Drive", "The same files, with a face for people."]
    ],
    related: ["drive", "app-platform", "database"]
  }),

  // Security
  {
    slug: "auth", group: "security", name: "Auth", icon: "shield", mark: "shield", status: "ready", version: "0.2.3",
    short: "Sign-in, users and permissions",
    headline: "Secure sign-in, on your own servers.",
    lede: "Maintainerd Auth gives your apps one place for users, sign-in and permissions. Free, open source, and running in minutes.",
    github: "https://github.com/maintainerd/maintainerd-auth"
  },
  {
    slug: "secret", group: "security", name: "Secret", icon: "lock", mark: "lock", status: "building",
    short: "A vault for keys and passwords",
    headline: "Your passwords and keys, locked and logged.",
    lede: "Maintainerd Secret is a vault for the things your apps must know and nobody should see. Encrypted, versioned, and running on your own server.",
    github: "https://github.com/maintainerd/maintainerd-secret"
  },

  // Network
  planned({
    slug: "domains", group: "network", name: "Domains", icon: "globe",
    short: "Addresses, DNS and certificates",
    headline: "A good address, with a valid certificate.",
    lede: "Connect a domain to an app once. DNS and certificates are taken care of after that.",
    features: [
      ["globe", "Your domains", "See which address leads to which app."],
      ["route", "DNS, done for you", "Records are set at your DNS provider."],
      ["lock", "Certificates", "Issued and renewed before they run out."],
      ["building", "One owner", "It is clear which company an address belongs to."]
    ],
    related: ["gateway", "app-platform", "mail"]
  }),
  planned({
    slug: "gateway", group: "network", name: "Gateway", icon: "route",
    short: "Routing and limits in front of your apps",
    headline: "One front door for all your apps.",
    lede: "Decide what is public, what is private, and how much traffic is too much.",
    features: [
      ["route", "Routing", "From an address to the right app."],
      ["shield", "Sign-in at the door", "Protect an app with Auth, without changing it."],
      ["zap", "Limits", "Slow down whoever asks too often."],
      ["plug", "Built in or connected", "Or keep the load balancer you already run."]
    ],
    related: ["domains", "auth", "observability"]
  }),

  // Operate
  {
    slug: "core", group: "operate", name: "Core", icon: "layers", status: "building",
    short: "One console for all products",
    headline: "One place to run all of it.",
    lede: "Core connects the products. It knows what runs where, who it belongs to, and if it is healthy.",
    github: "https://github.com/maintainerd/maintainerd",
    features: [
      ["layers", "Everything in one list", "Companies, environments, and the products they use."],
      ["activity", "Healthy or not", "What depends on what, and what needs a look."],
      ["container", "Runs it where you say", "On Docker, on Kubernetes, or on a server."],
      ["plug", "Only if you want it", "Every product also works without Core."]
    ],
    related: ["auth", "secret", "docker"]
  },
  planned({
    slug: "observability", group: "operate", name: "Observability", icon: "activity",
    short: "Logs, metrics and alerts",
    headline: "Know before your users do.",
    lede: "Logs, numbers and alerts of your products and your own apps, in one view.",
    features: [
      ["activity", "Metrics", "Dashboards for what matters to you."],
      ["document", "Logs and traces", "Follow one request through all your apps."],
      ["send", "Alerts", "By email, by chat, or to the tool you use."],
      ["plug", "Built in or connected", "Works with Prometheus, Grafana and Loki."]
    ],
    related: ["core", "gateway", "messaging"]
  }),
  planned({
    slug: "jobs", group: "operate", name: "Jobs", icon: "clock",
    short: "Queues, workers and schedules",
    headline: "Work that happens on its own.",
    lede: "Queues, workers and schedules for everything your app should not do while somebody waits.",
    features: [
      ["clock", "Schedules", "Every night, every hour, or once next week."],
      ["layers", "Queues and workers", "Work through a pile at your own speed."],
      ["refresh", "Another try", "Failed work runs again, and stays visible when it cannot."],
      ["document", "History", "What ran, when, and how it ended."]
    ],
    related: ["app-platform", "cache", "observability"]
  }),
  planned({
    slug: "messaging", group: "operate", name: "Messaging", icon: "send",
    short: "Email, SMS and push from your apps",
    headline: "Messages from your app, delivered.",
    lede: "One way to send email, text messages and push notifications from the apps you build.",
    features: [
      ["send", "Three channels", "Email, SMS and push, through one connection."],
      ["document", "Templates", "Write it once, with your look and your words."],
      ["check", "Delivered or not", "See what arrived and what did not."],
      ["plug", "Your provider", "Your own mail server, or a service you already use."]
    ],
    related: ["mail", "jobs", "auth"]
  }),
  planned({
    slug: "billing", group: "operate", name: "Billing", icon: "receipt",
    short: "Plans, usage and invoices",
    headline: "Charge for what you built.",
    lede: "Plans, usage and invoices for your own product, so you do not have to write them again.",
    features: [
      ["layers", "Plans", "Trials, subscriptions and changes in between."],
      ["activity", "Usage", "Count it, and charge for it."],
      ["receipt", "Invoices", "Made and sent on time."],
      ["plug", "Your payment provider", "Connected, not replaced."]
    ],
    related: ["customers", "auth", "messaging"]
  }),

  // Talk
  planned({
    slug: "mail", group: "talk", name: "Mail", icon: "mail",
    short: "Your own address, on your own domain",
    home: "Your own address, on your own domain.",
    headline: "Email that belongs to your company.",
    lede: "Mailboxes on your own domain and your own server, for everybody in the team.",
    features: [
      ["mail", "Your domain", "Addresses that look like your company."],
      ["users", "Shared mailboxes", "Answer support or sales together."],
      ["shield", "Less junk", "Spam and dangerous mail stay out."],
      ["calendar", "With your calendar", "An invitation turns into a meeting."]
    ],
    related: ["calendar", "contacts", "domains"]
  }),
  planned({
    slug: "calendar", group: "talk", name: "Calendar", icon: "calendar",
    short: "Meetings, rooms and shared plans",
    home: "Meetings, rooms and shared plans.",
    headline: "One calendar for the whole team.",
    lede: "Find a time that suits everybody, book the room and start the call.",
    features: [
      ["calendar", "Shared calendars", "For a person, a team or a project."],
      ["users", "A time that fits", "See who is free before you ask."],
      ["building", "Rooms and things", "Book what you need along with the meeting."],
      ["video", "A call in one click", "Every meeting has its link."]
    ],
    related: ["video-calls", "mail", "tasks"]
  }),
  planned({
    slug: "chat", group: "talk", name: "Chat", icon: "chat",
    short: "Channels and direct messages",
    home: "Channels and direct messages.",
    headline: "Quick questions, quick answers.",
    lede: "Channels for teams and projects, and messages between two people. Your history stays on your server.",
    features: [
      ["chat", "Channels", "One for each team, project or topic."],
      ["users", "Direct messages", "Between two people, or a few."],
      ["folder", "Files in place", "Share from Drive without sending copies."],
      ["search", "Find it again", "Search everything that was said."]
    ],
    related: ["video-calls", "drive", "tasks"]
  }),
  planned({
    slug: "video-calls", group: "talk", name: "Video calls", icon: "video",
    short: "Meetings in the browser",
    home: "Meet in the browser.",
    headline: "Meet face to face, on your own server.",
    lede: "Calls for the team and for guests, in the browser and with nothing to install.",
    features: [
      ["video", "In the browser", "Open the link and you are in."],
      ["slides", "Share your screen", "Show a presentation, or an app."],
      ["users", "Guests welcome", "They need no account to join."],
      ["lock", "Private", "The call runs through your own server."]
    ],
    related: ["calendar", "chat", "presentations"]
  }),
  planned({
    slug: "contacts", group: "talk", name: "Contacts", icon: "contact",
    short: "One address book for the team",
    headline: "Everybody's number, in one place.",
    lede: "One address book for colleagues, customers and suppliers, used by every other app.",
    features: [
      ["contact", "One address book", "Change it once and it is right everywhere."],
      ["users", "Shared or private", "Keep some to yourself."],
      ["building", "People and companies", "See who works where."],
      ["plug", "Used by the other apps", "Mail, calls and customers know the same people."]
    ],
    related: ["mail", "customers", "calendar"]
  }),

  // Create
  planned({
    slug: "drive", group: "create", name: "Drive", icon: "folder",
    short: "Files to store and share",
    home: "Store files and share them.",
    headline: "Your team's files, on your own disks.",
    lede: "Store, find and share files with your team and with people outside of it.",
    features: [
      ["folder", "Team folders", "Files stay when somebody leaves."],
      ["users", "Share with care", "With a person, a team, or anyone with the link."],
      ["refresh", "Older versions", "Go back to how it was yesterday."],
      ["document", "Open it here", "Documents, spreadsheets and slides open in place."]
    ],
    related: ["documents", "storage", "chat"]
  }),
  planned({
    slug: "documents", group: "create", name: "Documents", icon: "document",
    short: "Write together, at the same time",
    home: "Write together, at the same time.",
    headline: "Write it together.",
    lede: "Letters, reports and plans that several people can write at the same time.",
    features: [
      ["document", "At the same time", "See what the others are writing."],
      ["chat", "Comments", "Talk about a sentence where it stands."],
      ["refresh", "Older versions", "See who changed what, and undo it."],
      ["folder", "Lives in Drive", "Shared like any other file."]
    ],
    related: ["spreadsheets", "presentations", "drive"]
  }),
  planned({
    slug: "spreadsheets", group: "create", name: "Spreadsheets", icon: "sheet",
    short: "Tables, sums and charts",
    home: "Tables, sums and charts.",
    headline: "Numbers that everybody can follow.",
    lede: "Budgets, lists and calculations, worked on together in the browser.",
    features: [
      ["sheet", "Formulas you know", "The usual functions, written the usual way."],
      ["activity", "Charts", "Turn a table into a picture."],
      ["users", "Together", "Several people in the same table."],
      ["folder", "Lives in Drive", "Shared like any other file."]
    ],
    related: ["documents", "forms", "drive"]
  }),
  planned({
    slug: "presentations", group: "create", name: "Presentations", icon: "slides",
    short: "Slides to show and share",
    home: "Slides to show and share.",
    headline: "Say it with slides.",
    lede: "Make a presentation together and show it in a call, without sending a file around.",
    features: [
      ["slides", "Your templates", "Your colors and logo on every slide."],
      ["users", "Together", "Everybody works on their own slides."],
      ["video", "Straight into the call", "Present without sharing your whole screen."],
      ["folder", "Lives in Drive", "Shared like any other file."]
    ],
    related: ["video-calls", "documents", "drive"]
  }),
  planned({
    slug: "notes", group: "create", name: "Notes", icon: "notes",
    short: "Quick notes and a team wiki",
    headline: "Write it down before it is gone.",
    lede: "Quick notes for yourself, and a place where the team keeps what it knows.",
    features: [
      ["notes", "Quick notes", "Open, write, done."],
      ["book", "A team wiki", "How we do things, in one place."],
      ["search", "Easy to find", "Search all pages at once."],
      ["users", "Yours or shared", "You decide who can read it."]
    ],
    related: ["documents", "tasks", "drive"]
  }),
  planned({
    slug: "forms", group: "create", name: "Forms", icon: "forms",
    short: "Questions and their answers",
    home: "Ask, and collect the answers.",
    headline: "Ask once, get all the answers.",
    lede: "Surveys, sign-ups and requests, with the answers in a table.",
    features: [
      ["forms", "Any question", "Choices, text, dates and files."],
      ["sheet", "Answers in a table", "Open them as a spreadsheet."],
      ["globe", "Inside or outside", "For the team, or for anyone with the link."],
      ["shield", "Your data", "The answers stay on your server."]
    ],
    related: ["spreadsheets", "tasks", "customers"]
  }),

  // Run the business
  planned({
    slug: "tasks", group: "business", name: "Tasks", icon: "tasks",
    short: "Projects, owners and due dates",
    home: "Projects, owners and due dates.",
    headline: "Who does what, by when.",
    lede: "Projects and tasks with an owner and a date, so nothing depends on memory.",
    features: [
      ["tasks", "Tasks", "With an owner, a date and the talk about it."],
      ["layers", "Projects", "As a list, a board or a calendar."],
      ["users", "Everybody's work", "See who has too much on the table."],
      ["chat", "From a message", "Turn a chat or a mail into a task."]
    ],
    related: ["calendar", "chat", "notes"]
  }),
  planned({
    slug: "customers", group: "business", name: "Customers", icon: "customers",
    short: "Contacts, deals and follow-ups",
    home: "Contacts, deals and follow-ups.",
    headline: "Remember every customer.",
    lede: "Who they are, what you talked about, and what should happen next.",
    features: [
      ["customers", "Deals", "From the first call to the signature."],
      ["contact", "The whole history", "Mails, calls and notes beside the name."],
      ["clock", "Follow-ups", "A reminder before it is too late."],
      ["activity", "The numbers", "What is open, and what was won."]
    ],
    related: ["contacts", "help-desk", "billing"]
  }),
  planned({
    slug: "help-desk", group: "business", name: "Help desk", icon: "help",
    short: "Requests and answers in one place",
    home: "Answer the people you serve.",
    headline: "Answer every question once.",
    lede: "Requests from mail, chat and forms in one list, so nobody is forgotten.",
    features: [
      ["help", "One list", "Every request, wherever it came from."],
      ["users", "Shared work", "See who is on it, and hand it over."],
      ["book", "Answers to reuse", "Write a good answer once."],
      ["clock", "In time", "See what has been waiting too long."]
    ],
    related: ["customers", "mail", "forms"]
  })
];

export const findProduct = (slug) => products.find((product) => product.slug === slug);
export const productsIn = (group) => products.filter((product) => product.group === group);
export const productHref = (slug) => `/services/${slug}/`;
export const auth = findProduct("auth");

// Products shown on the home page, in this order.
export const homeDevelopers = ["app-platform", "virtual-machines", "docker", "kubernetes", "database", "storage"];
export const homeOrganization = [
  "mail", "calendar", "chat", "video-calls", "drive", "documents",
  "spreadsheets", "presentations", "forms", "tasks", "customers", "help-desk"
];

// Addresses of the old site that moved.
export const movedServices = { build: "app-platform" };

// Open source apps that the platform is going to start for you.
export const openSourceApps = [
  ["Databases", [["postgresql", "PostgreSQL"], ["mysql", "MySQL"], ["mariadb", "MariaDB"], ["mongodb", "MongoDB"]]],
  ["Cache", [["redis", "Redis"], ["valkey", "Valkey"]]],
  ["Web and proxy", [["nginx", "nginx"], ["caddy", "Caddy"], ["traefik", "Traefik"]]],
  ["Monitoring", [["grafana", "Grafana"], ["prometheus", "Prometheus"], ["loki", "Loki"]]],
  ["Queues", [["rabbitmq", "RabbitMQ"], ["nats", "NATS"], ["kafka", "Kafka"]]],
  ["Files", [["minio", "MinIO"], ["nextcloud", "Nextcloud"]]],
  ["Developer tools", [["gitea", "Gitea"], ["jenkins", "Jenkins"]]],
  ["Content and shops", [["wordpress", "WordPress"], ["strapi", "Strapi"], ["medusa", "Medusa"]]]
];

export const roadmap = [
  { status: "ready", label: "Ready to use", title: "You can use it now", text: "Released, tested and documented.",
    items: [["auth", `Sign-in, users and permissions for all your apps. Version 0.2.3.`]] },
  { status: "building", label: "In development", title: "We are building it", text: "The code is public. Expect changes.",
    items: [["secret", "A vault for keys and passwords, with its own console."], ["core", "One place to see and control all products."]] },
  { status: "planned", label: "Next", title: "Then this", text: "The base of the developer platform.",
    items: ["docker", "app-platform", "database", "storage", "domains", "kubernetes"].map((slug) => [slug]) },
  { status: "planned", label: "Later", title: "And after that", text: "The rest of the cloud.",
    items: ["virtual-machines", "observability", "gateway", "jobs", "messaging", "cache", "registry", "billing"].map((slug) => [slug]) },
  { status: "planned", label: "Future", title: "Apps for your organization", text: "A full office suite on your own server, built on the cloud above.",
    items: ["mail", "calendar", "chat", "video-calls", "contacts", "drive", "documents", "spreadsheets", "presentations", "notes", "forms", "tasks", "customers", "help-desk"].map((slug) => [slug]) }
];
