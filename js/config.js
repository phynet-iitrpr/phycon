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
  dateText: "March 2027 (dates TBA)",            // TODO
  // Countdown target (ISO 8601, IST). Set dateConfirmed: true once fixed.
  startDate: "2027-03-19T09:00:00+05:30",         // TODO tentative
  endDate: "2027-03-20T19:00:00+05:30",           // TODO tentative
  dateConfirmed: false,

  venue: "Department of Physics, IIT Ropar",
  venueLong: "Indian Institute of Technology Ropar, Rupnagar, Punjab 140001",
  halls: { talks: "Senate Hall, IIT Ropar", posters: "Auditorium Foyer" },

  links: {
    registrationForm: null,   // TODO Google Form URL
    abstractForm: null,       // TODO Google Form URL
    feedbackForm: null,       // TODO Google Form URL (after the conference)
    abstractTemplate: "assets/docs/abstract-template.doc", // TODO replace with 2027 template
    poster: "assets/img/poster.png", // PHYCON-27 poster (source: Poster27/poster.html)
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

  // Schedule skeleton (based on the PHYCON-25 format)
  // kind: "plenary" | "oral" | "poster" | "break" | "event"
  schedule: [
    { day: "Day 1", date: "TBA", sessions: [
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
    { day: "Day 2", date: "TBA", sessions: [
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

  // Glimpses of PHYCON-26 (shown on phycon26.html).
  // Put photos in assets/img/phycon26/ and list them here, e.g.
  //   { src: "assets/img/phycon26/inauguration.jpg", caption: "Inauguration ceremony" },
  // While this list is empty the page shows "Photos coming soon".
  // The first photo is shown large, so make it your best one.
  glimpses26: [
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
