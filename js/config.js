/* =========================================================
   PHYCON-27 — SITE CONFIGURATION
   ---------------------------------------------------------
   Edit THIS file to update the website. Every page reads
   dates, fees, links, speakers, committee and schedule from here.
   Values marked  // TODO  are placeholders for 2027.
   Use null for anything not yet decided — the site shows "TBA".
   ========================================================= */
window.PHYCON = {
  name: "PHYCON-27",
  fullName: "The National Physics Conference",
  year: 2027,

  // Displayed date text, e.g. "18–19 March, 2027"
  dateText: "19–20 March, 2027",
  // Countdown target (ISO 8601, IST). Set dateConfirmed: true once fixed.
  startDate: "2027-03-19T09:00:00+05:30",
  endDate: "2027-03-20T19:00:00+05:30",
  dateConfirmed: true,

  venue: "Department of Physics, IIT Ropar",
  venueLong: "Indian Institute of Technology Ropar, Rupnagar, Punjab 140001",
  halls: { talks: "Senate Hall, IIT Ropar", posters: "Auditorium Foyer" },

  links: {
    registrationForm: null,   // TODO Google Form URL
    abstractForm: "https://forms.gle/DVoM2MgyfNMiEMTS7",
    feedbackForm: null,       // TODO Google Form URL (after the conference)
    abstractTemplate: "assets/docs/abstract-template.doc", // TODO replace with 2027 template
    poster: "assets/img/poster-27.jpg", // PHYCON-27 poster (source: Poster27/poster-classic-v2.html)
    schedulePdf: null,        // TODO
    mapShare: "https://maps.app.goo.gl/mXnUQvEdcf2x9Ado9",
    mapEmbed: "https://www.google.com/maps?q=IIT+Ropar+Rupnagar+Punjab&output=embed",
    institute: "https://www.iitrpr.ac.in",
    department: "https://www.iitrpr.ac.in/physics",
    contactPage: "https://www.iitrpr.ac.in/physics/p/contact-2"
  },

  email: "phycon@iitrpr.ac.in",
  phones: [                                        // TODO confirm 2027 contacts
    { name: "Faculty Coordinator (TBA)", phone: null },
    { name: "Faculty Coordinator (TBA)", phone: null },
    { name: "Student Coordinator (TBA)", phone: null }
  ],

  // Important dates — date: "YYYY-MM-DD" or null (shows TBA)
  deadlines: [
    { label: "Abstract submission closes", date: null },          // TODO
    { label: "Notification of acceptance", date: null },          // TODO
    { label: "Registration closes", date: null },                 // TODO
    { label: "Accommodation request closes", date: null }         // TODO
  ],

  stats: [
    { value: 2, label: "Days of science" },
    { value: 5, label: "Plenary talks", suffix: "+" },
    { value: 4, label: "Research themes" },
    { value: 100, label: "Participants", suffix: "+" }
  ],

  themes: [
    { title: "Light-Matter Interactions & Quantum Information Technology", icon: "atom",
      text: "Quantum optics, photonics, ultrafast phenomena, quantum communication and computation." },
    { title: "Condensed Matter Physics & Material Science", icon: "lattice",
      text: "Novel materials, nanoscience, spectroscopy, energy and functional devices." },
    { title: "Nuclear & Particle Physics", icon: "particle",
      text: "Heavy-ion collisions, high-energy phenomenology, detectors and accelerators." },
    { title: "Gravity & Strings", icon: "wave",
      text: "General relativity, cosmology, string theory, holography and quantum fields." }
  ],

  // Registration fees — amount: number (₹) or null (TBA)
  fees: [
    { category: "Student", amount: null, featured: false,                               // TODO
      includes: ["Conference kit", "Gala dinner", "Shared hostel accommodation"] },
    { category: "Postdoc / RA / INSPIRE Faculty", amount: null, featured: true,           // TODO
      includes: ["Conference kit", "Gala dinner", "Hostel accommodation on request"] },
    { category: "Faculty", amount: null, featured: false,                                 // TODO
      includes: ["Conference kit", "Gala dinner", "Guest-house accommodation on request"] }
  ],

  // Plenary speakers — photo: "assets/img/xyz.jpg" or null
  speakers: [                                      // TODO announce speakers
    { name: "To be announced", affiliation: "Plenary Speaker", photo: null, talk: null },
    { name: "To be announced", affiliation: "Plenary Speaker", photo: null, talk: null },
    { name: "To be announced", affiliation: "Plenary Speaker", photo: null, talk: null },
    { name: "To be announced", affiliation: "Plenary Speaker", photo: null, talk: null },
    { name: "To be announced", affiliation: "Plenary Speaker", photo: null, talk: null },
    { name: "To be announced", affiliation: "Plenary Speaker", photo: null, talk: null }
  ],

  committee: {
    patron: { name: "Prof. Rajeev Ahuja", role: "Director, IIT Ropar", photo: "assets/img/patron.jpg" }, // TODO confirm
    faculty: [                                     // TODO update 2027 roles
      { role: "Convener", names: ["To be announced"] },
      { role: "Co-Conveners", names: ["To be announced"] },
      { role: "Secretaries", names: ["To be announced"] },
      { role: "Treasury", names: ["To be announced"] },
      { role: "Publication", names: ["To be announced"] }
    ],
    studentClub: "Aayam Physics Research Club, IIT Ropar",
    students: []                                   // TODO list student volunteers
  },

  // false = the Schedule page shows "To be announced" instead of the timetable below.
  // Set to true once the timetable below is final.
  schedulePublished: false,

  // Schedule skeleton (based on the PHYCON-25 format)
  // kind: "plenary" | "oral" | "poster" | "break" | "event"
  schedule: [
    { day: "Day 1", date: "19 March 2027", sessions: [
      { title: "Session 1 · Inauguration", slots: [
        { time: "08:30 – 09:20", title: "Registration", kind: "break" },
        { time: "09:20 – 10:00", title: "Lamp lighting, welcome & addresses", detail: "Introduction to PHYCON-27 · HoD's address · Director's address", kind: "event" },
        { time: "10:00 – 10:50", title: "Plenary Talk 1", detail: "Speaker to be announced", kind: "plenary" },
        { time: "10:50 – 11:20", title: "High tea", kind: "break" }
      ]},
      { title: "Session 2 · Contributed talks", slots: [
        { time: "11:20 – 12:50", title: "Oral presentations", detail: "Selected student talks", kind: "oral" },
        { time: "12:50 – 13:10", title: "Physics quiz", kind: "event" },
        { time: "13:10 – 14:00", title: "Lunch", kind: "break" }
      ]},
      { title: "Session 3 · Posters", slots: [
        { time: "14:00 – 16:00", title: "Poster session & tea", detail: "Auditorium Foyer", kind: "poster" }
      ]},
      { title: "Session 4", slots: [
        { time: "16:00 – 16:50", title: "Plenary Talk 2", detail: "Speaker to be announced", kind: "plenary" },
        { time: "16:50 – 18:00", title: "Oral presentations", kind: "oral" },
        { time: "18:00 – 19:00", title: "Cultural evening", kind: "event" },
        { time: "19:30 onwards", title: "Gala dinner", kind: "break" }
      ]}
    ]},
    { day: "Day 2", date: "20 March 2027", sessions: [
      { title: "Session 1 · Plenary", slots: [
        { time: "09:30 – 10:20", title: "Plenary Talk 3", detail: "Speaker to be announced", kind: "plenary" },
        { time: "10:20 – 11:10", title: "Plenary Talk 4", detail: "Speaker to be announced", kind: "plenary" },
        { time: "11:10 – 11:30", title: "High tea", kind: "break" }
      ]},
      { title: "Session 2 · Contributed talks", slots: [
        { time: "11:30 – 12:45", title: "Oral presentations", kind: "oral" },
        { time: "12:45 – 13:15", title: "Technical presentations", detail: "Industry partners", kind: "event" },
        { time: "13:15 – 14:00", title: "Lunch", kind: "break" }
      ]},
      { title: "Session 3 · Posters", slots: [
        { time: "14:00 – 16:00", title: "Poster session & tea", detail: "Auditorium Foyer", kind: "poster" }
      ]},
      { title: "Session 4 · Closing", slots: [
        { time: "16:00 – 16:50", title: "Plenary Talk 5", detail: "Speaker to be announced", kind: "plenary" },
        { time: "16:50 – 18:00", title: "Oral presentations", kind: "oral" },
        { time: "18:00 onwards", title: "Awards & vote of thanks", kind: "event" }
      ]}
    ]}
  ],

  // Glimpses of PHYCON-26 (shown on phycon26.html), in sections.
  // Originals stay in assets/img/phycon26/ (not uploaded); the site uses the
  // web-sized copies in assets/img/phycon26/web/thumb (grid) and /full (viewer).
  // featured: true shows that section's photos larger (2 per row).
  glimpses26: [
    { title: "The PHYCON-26 family", text: "Participants, speakers and organisers together on the final day.", featured: true, photos: [
      { src: "assets/img/phycon26/web/thumb/dsc9922.jpg", full: "assets/img/phycon26/web/full/dsc9922.jpg", w: 800, h: 533, caption: "Group photo of PHYCON-26 participants" },
      { src: "assets/img/phycon26/web/thumb/dsc9927.jpg", full: "assets/img/phycon26/web/full/dsc9927.jpg", w: 800, h: 533, caption: "The PHYCON-26 family, all smiles" }
    ]},
    { title: "Inauguration", text: "Day 1 opened with the traditional lamp lighting and welcome addresses.", photos: [
      { src: "assets/img/phycon26/web/thumb/dsc0113.jpg", full: "assets/img/phycon26/web/full/dsc0113.jpg", w: 800, h: 533, caption: "Lamp lighting at the inauguration" },
      { src: "assets/img/phycon26/web/thumb/dsc0133.jpg", full: "assets/img/phycon26/web/full/dsc0133.jpg", w: 800, h: 533, caption: "Felicitation of a guest" },
      { src: "assets/img/phycon26/web/thumb/dsc0229.jpg", full: "assets/img/phycon26/web/full/dsc0229.jpg", w: 800, h: 533, caption: "Opening address" }
    ]},
    { title: "Lectures & discussions", text: "Plenary lectures and contributed talks, with lively questions from the audience.", photos: [
      { src: "assets/img/phycon26/web/thumb/dsc0355.jpg", full: "assets/img/phycon26/web/full/dsc0355.jpg", w: 800, h: 533, caption: "A talk in the lecture hall" },
      { src: "assets/img/phycon26/web/thumb/dsc0453.jpg", full: "assets/img/phycon26/web/full/dsc0453.jpg", w: 533, h: 800, caption: "Speaker at the podium" },
      { src: "assets/img/phycon26/web/thumb/tnd0030.jpg", full: "assets/img/phycon26/web/full/tnd0030.jpg", w: 800, h: 533, caption: "Engaging the audience" },
      { src: "assets/img/phycon26/web/thumb/dsc09435.jpg", full: "assets/img/phycon26/web/full/dsc09435.jpg", w: 533, h: 800, caption: "A chalkboard talk" },
      { src: "assets/img/phycon26/web/thumb/dsc0388.jpg", full: "assets/img/phycon26/web/full/dsc0388.jpg", w: 800, h: 533, caption: "Audience during a session" },
      { src: "assets/img/phycon26/web/thumb/dsc0630.jpg", full: "assets/img/phycon26/web/full/dsc0630.jpg", w: 800, h: 533, caption: "A full lecture hall" },
      { src: "assets/img/phycon26/web/thumb/dsc09413.jpg", full: "assets/img/phycon26/web/full/dsc09413.jpg", w: 800, h: 533, caption: "Questions from the floor" }
    ]},
    { title: "Poster session", text: "Researchers presenting their work and discussing ideas one-on-one.", photos: [
      { src: "assets/img/phycon26/web/thumb/dsc09477.jpg", full: "assets/img/phycon26/web/full/dsc09477.jpg", w: 800, h: 533, caption: "Discussion at a poster" },
      { src: "assets/img/phycon26/web/thumb/dsc09488.jpg", full: "assets/img/phycon26/web/full/dsc09488.jpg", w: 800, h: 533, caption: "Explaining a poster" },
      { src: "assets/img/phycon26/web/thumb/dsc09503.jpg", full: "assets/img/phycon26/web/full/dsc09503.jpg", w: 800, h: 533, caption: "Busy poster session" }
    ]},
    { title: "Between sessions", text: "Conversations over tea and photos with the PHYCON-26 banner.", photos: [
      { src: "assets/img/phycon26/web/thumb/dsc0611.jpg", full: "assets/img/phycon26/web/full/dsc0611.jpg", w: 800, h: 533, caption: "Discussions over tea" },
      { src: "assets/img/phycon26/web/thumb/dsc0532.jpg", full: "assets/img/phycon26/web/full/dsc0532.jpg", w: 800, h: 533, caption: "In front of the PHYCON-26 banner" },
      { src: "assets/img/phycon26/web/thumb/dsc09527.jpg", full: "assets/img/phycon26/web/full/dsc09527.jpg", w: 800, h: 533, caption: "Team photo with the PHYCON-26 banner" }
    ]},
    { title: "Cultural evening", text: "Music, dance and performances to close Day 2.", photos: [
      { src: "assets/img/phycon26/web/thumb/dsc0872.jpg", full: "assets/img/phycon26/web/full/dsc0872.jpg", w: 533, h: 800, caption: "Acoustic performance" },
      { src: "assets/img/phycon26/web/thumb/dsc0907.jpg", full: "assets/img/phycon26/web/full/dsc0907.jpg", w: 800, h: 533, caption: "Live music on stage" },
      { src: "assets/img/phycon26/web/thumb/dsc0914.jpg", full: "assets/img/phycon26/web/full/dsc0914.jpg", w: 800, h: 533, caption: "Performance at the cultural evening" },
      { src: "assets/img/phycon26/web/thumb/dsc0935.jpg", full: "assets/img/phycon26/web/full/dsc0935.jpg", w: 800, h: 533, caption: "Classical dance" },
      { src: "assets/img/phycon26/web/thumb/dsc0991.jpg", full: "assets/img/phycon26/web/full/dsc0991.jpg", w: 800, h: 533, caption: "Kathak performance" },
      { src: "assets/img/phycon26/web/thumb/dsc1013.jpg", full: "assets/img/phycon26/web/full/dsc1013.jpg", w: 800, h: 533, caption: "Dance performance" },
      { src: "assets/img/phycon26/web/thumb/dsc1029.jpg", full: "assets/img/phycon26/web/full/dsc1029.jpg", w: 800, h: 533, caption: "Duet dance" }
    ]}
  ],

  gallery: [
    { src: "assets/img/main-campus.jpg", caption: "IIT Ropar main campus" },
    { src: "assets/img/admin-block.jpg", caption: "Administrative block" },
    { src: "assets/img/spiral.jpg", caption: "Campus architecture" },
    { src: "assets/img/campus-rain.jpg", caption: "Campus after the rain" },
    { src: "assets/img/v-block.jpg", caption: "Academic blocks" },
    { src: "assets/img/path.jpg", caption: "Campus pathways" },
    { src: "assets/img/moon.jpg", caption: "Moonrise over campus" },
    { src: "assets/img/campus-1.jpg", caption: "Panoramic view" }
  ]
};
