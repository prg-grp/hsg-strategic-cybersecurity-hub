// ============================================================
//  Site content. Edit this file to update the website.
//  No other file needs to change. Keep valid JavaScript syntax
//  (commas between entries, quotes around text).
// ============================================================
window.SITE_DATA = {
  // Section switches: set to true to show a section again.
  show: {
    event: true,           // flagship event card, event section, programme and registration banner
    eventsTracker: false,  // upcoming/past events calendar
    participate: false,    // "Participate in Hub activities" section
    partners: false,       // "Partners and supporters" logo strip in the team section
    study: true            // Master specialisation in Strategic Cybersecurity (hero card + section)
  },

  hub: {
    eyebrow: "The Hub Initiative",
    name: "HSG Strategic Cybersecurity Hub",
    shortName: "Strategic Cybersecurity Hub",
    abbreviation: "SCH",
    tagline: "Connecting Cybersecurity Research, Leadership, and Practice",
    verbs: ["Research", "Education", "Practice", "Network"],
    intro: "Effective cybersecurity requires the combination of technical expertise with leadership, governance, communication, decision-making, and crisis management.",
    about: [
      "The HSG Strategic Cybersecurity Hub at the University of St.Gallen connects cybersecurity research, education, and practice across Switzerland. We believe that effective cybersecurity requires the combination of technical expertise with leadership, governance, communication, decision-making, and crisis management.",
      "The Hub fosters a network across the Swiss cybersecurity community, bringing together practitioners and researchers to address the pressing challenges of cybersecurity practice, and create opportunities for joint projects and collaborations.",
      "Our focus areas range from cybersecurity strategy, governance, crisis management, security awareness, human factors, privacy and trust, AI security, and post-quantum security."
    ],
    // Horizontal process flow (left to right)
    flow: ["Technical expertise", "Leadership and governance", "Communication", "Decision-making", "Crisis management"]
  },

  // Master specialisation: shown as a call-out card in the hero and as its own section.
  study: {
    badge: "New",
    eyebrow: "Study with us",
    title: "Specialisation in Strategic Cybersecurity",
    programme: "Master in Computer Science (MCS), University of St.Gallen",
    intro: "A new specialisation that prepares graduates to design, evaluate and manage secure systems while taking into account the strategic, organisational and societal dimension of cybersecurity. It builds on HSG's strength in combining computer science with business and leadership topics.",
    pillars: [
      { title: "Theoretical foundations", text: "Mathematical foundations of security, cryptography, and software and system verification." },
      { title: "Technological skills", text: "Designing and implementing secure software and systems: operating-system, network and database security, secure coding, usable security, SecDevOps." },
      { title: "Organisational skills", text: "Management, policy, regulation, privacy, incident response and governance: cybersecurity as a strategic responsibility." }
    ],
    careers: [
      "Security engineer, security analyst, cryptographer, penetration tester",
      "Security architect, cybersecurity consultant, security risk manager, on the path to CISO",
      "Data protection specialist, cybersecurity policy analyst, incident response coordinator",
      "Cybersecurity researcher, PhD and academic career"
    ],
    facts: [
      { label: "Programme", value: "Master in Computer Science" },
      { label: "Language", value: "English" },
      { label: "Duration", value: "4 semesters, 120 ECTS" },
      { label: "Application deadline", value: "30 April" }
    ],
    cta: { label: "Learn more about the specialisation", url: "https://www.unisg.ch/de/studium/programme/master/mcs/specialisations/strategic-cybersecurity/" },
    cta2: { label: "Master in Computer Science", url: "https://www.unisg.ch/en/studium/programme/master/mcs/" }
  },

  event: {
    label: "Flagship event · 5 March 2027",
    title: "HSG Strategic Cybersecurity Day",
    theme: "Strategic Cybersecurity in the Age of AI and Quantum",
    subtitle: "Hosted by the HSG Strategic Cybersecurity Hub, University of St.Gallen.",
    description: [
      "The St.Gallen Strategic Cybersecurity Day brings together academia, industry, and the public sector for a day of keynotes, panel discussions, and networking.",
      "The inaugural edition explores how AI and quantum computing are reshaping cybersecurity strategy, from AI-driven attacks and defences to privacy-preserving AI, digital identity, and the transition to post-quantum cryptography.",
      "The day is designed for cybersecurity leaders, practitioners, decision-makers, and researchers. It aims to build a lasting network across the Swiss cybersecurity community and to open up opportunities for collaboration."
    ],
    // ISO date-times with time zone; used for the countdown and the calendar file.
    start: "2027-03-05T14:00:00+01:00",
    end: "2027-03-05T19:00:00+01:00",
    dateLabel: "Friday, 5 March 2027",
    timeLabel: "14:00 – 19:00",
    location: "SQUARE, University of St.Gallen, Guisanstrasse 20, 9010 St.Gallen",
    audience: [
      "Cybersecurity leaders and practitioners",
      "Decision makers and executives",
      "CISOs and security architects",
      "Researchers",
      "Public sector and administration"
    ],
    registration: {
      open: false,              // set to true once the registration link is live
      url: "#",                 // registration link (HSG event tool, Eventbrite, ...)
      label: "Register",
      note: "Participation is free of charge. Seats are limited.",
      deadline: "Registration opens soon."
    },
    keyFacts: [
      { label: "Date", value: "Friday, 5 March 2027" },
      { label: "Time", value: "14:00 – 19:00" },
      { label: "Location", value: "SQUARE, University of St.Gallen" },
      { label: "Participation", value: "Free, registration required" }
    ]
  },

  // Preliminary programme. type: keynote | talk | panel | break.
  // Only confirmed speakers are listed; "to be announced" for the others. Edit freely.
  programme: [
    { time: "14:00", title: "Welcome coffee", type: "break" },
    { time: "14:30", title: "Welcome and introduction", type: "talk", speakers: ["HSG Strategic Cybersecurity Hub"],
      abstract: "Opening, objectives of the day and a short overview of the Hub." },
    { time: "14:40", title: "Keynote: the public sector perspective", type: "keynote",
      speakers: ["Speaker to be announced"] },
    { time: "15:00", title: "Keynote", type: "keynote",
      speakers: ["Florian Schütz, Director, National Cyber Security Centre (NCSC), Swiss Confederation"],
      abstract: "Political and institutional perspective on strategic cybersecurity." },
    { time: "15:20", title: "Expert talk", type: "talk",
      speakers: ["Bart Preneel, Professor and Head of COSIC, KU Leuven"],
      abstract: "Academic perspective." },
    { time: "15:40", title: "Panel: Back to the basics", type: "panel",
      speakers: ["Nicolas Capitoni, Cybersecurity Leader, Cisco Switzerland", "Proton (speaker to be announced)", "further panelists to be announced"] },
    { time: "16:05", title: "Coffee break and networking", type: "break" },
    { time: "16:30", title: "Expert talk", type: "talk", speakers: ["Silvan Schellenberg, CISO Switzerland, UBS"] },
    { time: "16:45", title: "Expert talk", type: "talk", speakers: ["Ragnar Schierholz, Global Cyber Security Portfolio Manager, ABB Process Automation"] },
    { time: "17:00", title: "Panel: Bringing different perspectives together", type: "panel",
      speakers: ["Elçin Biren, CEO, Swiss CyberSmart", "further panelists to be announced"],
      abstract: "Industry case studies and perspectives from different sectors." },
    { time: "17:25", title: "Closing and key takeaways", type: "talk", speakers: ["HSG Strategic Cybersecurity Hub"],
      abstract: "Main insights and outlook." },
    { time: "17:35", title: "Apéro", type: "break" }
  ],

  // Numbered focus areas with an expandable "More" text and optional links.
  focusAreas: [
    { title: "Cybersecurity strategy and governance", summary: "Aligning security with business and public-sector strategy.",
      more: "How organisations set priorities, govern cyber risk and connect security investments to their strategic goals.", links: [] },
    { title: "Crisis management", summary: "Leading through cyber incidents.",
      more: "Preparation, decision-making and communication before, during and after security incidents.", links: [] },
    { title: "Security awareness and human factors", summary: "People as a central part of security.",
      more: "Understanding how people perceive and act on security, and designing awareness and processes that work in practice.", links: [] },
    { title: "Privacy and trust", summary: "Protecting data and earning trust.",
      more: "Privacy-preserving systems, data governance and the trust relationships between organisations, users and the state.", links: [] },
    { title: "AI security", summary: "Securing AI systems and using AI for defence.",
      more: "Adversarial attacks and defences, LLM and AI agent security, and the governance of AI in critical settings.", links: [] },
    { title: "Post-quantum security", summary: "Preparing for the quantum era.",
      more: "Migration to post-quantum cryptography and its organisational and strategic implications.", links: [] }
  ],

  // Events tracker: entries are sorted automatically into upcoming and past by date.
  events: [
    { date: "2027-03-05", time: "14:00 – 19:00", title: "HSG Strategic Cybersecurity Day",
      location: "SQUARE, University of St.Gallen", url: "#event", type: "Conference" },
    { date: "2026-11-04", time: "", title: "Launch of the Strategic Cybersecurity Hub St.Gallen",
      location: "St.Gallen", url: "", type: "Announcement" }
  ],

  participate: [
    { audience: "Executives and CISOs", text: "Take part in roundtables and events, and help shape the Hub's agenda.", cta: "Get in touch", url: "#contact" },
    { audience: "Public sector", text: "Partner with us on resilience assessments, policy-oriented research and training for public administration.", cta: "Get in touch", url: "#contact" },
    { audience: "Researchers", text: "Collaborate on projects at the intersection of security, software and strategy, or present your work at our events.", cta: "Get in touch", url: "#contact" },
    { audience: "Students", text: "Take our courses on AI security and secure software, or write your thesis with the Hub.", cta: "Explore courses", url: "https://ics.unisg.ch" }
  ],

  // Team: name, role, affiliation, optional photo (path relative to index.html).
  // Team: put the photos in an img/ folder next to index.html with these file names.
  team: [
    { title: "Prof. Dr.", name: "Anna-Lena Horlemann", role: "Full Professor of Quantum Computing and Information Theory; Director, Institute of Computer Science",
      affiliation: "University of St.Gallen", photo: "img/anna-lena-horlemann.jpg", url: "https://www.unisg.ch/en/university/about-us/organisation/detail/person-id/7b90e8d6-6df7-4032-821b-15cb2eff320a/"},
    { title: "Prof. Dr.", name: "Katerina Mitrokotsa", role: "Full Professor in Cyber Security; Director, Institute of Computer Science",
      affiliation: "University of St.Gallen", photo: "img/katerina-mitrokotsa.jpg", url: "https://www.unisg.ch/en/university/about-us/organisation/detail/person-id/dcd1ccda-0c2f-453d-b990-514e04a7aa6a/" },
    { title: "Prof. Dr.", name: "Guido Salvaneschi", role: "Full Professor of Software and Systems Security; Director, Institute of Computer Science",
      affiliation: "University of St.Gallen", photo: "img/guido-salvaneschi.jpg", url: "https://www.unisg.ch/en/university/about-us/organisation/detail/person-id/98878da9-6fff-4cad-bf4c-7d66669ebc4f/"}
  ],

  // Coordination team, shown below the professors.
  coordination: [
    { name: "Angelina Makri", role: "Project Coordinator", affiliation: "Institute of Computer Science, University of St.Gallen",
      photo: "img/angelina-makri.jpg", url: "" }
  ],

  partners: [
    { name: "Institute of Computer Science, University of St.Gallen", url: "https://ics.unisg.ch", logo: "" }
    // Add partners/sponsors here: { name: "...", url: "...", logo: "img/partner.png" }
  ],

  contact: {
    organiser: "Institute of Computer Science (ICS-HSG), University of St.Gallen",
    address: "Rosenbergstrasse 30, 9000 St.Gallen, Switzerland",
    email: "",   // leave empty to hide; e.g. "cybersecurity-hub@unisg.ch"
    links: [
      { label: "LinkedIn", url: "https://www.linkedin.com/company/116053363/" },
      { label: "University of St.Gallen", url: "https://www.unisg.ch" },
      { label: "Institute of Computer Science", url: "https://ics.unisg.ch" }
    ]
  },

  footer: {
    legal: "© University of St.Gallen (HSG). All rights reserved.",
    links: [
      { label: "Imprint", url: "https://www.unisg.ch/en/imprint/" },
      { label: "Privacy", url: "https://www.unisg.ch/en/privacy-policy/" }
    ]
  }
};
