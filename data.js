/**
 * ADELA ROCKS: 65 YEARS STRONG
 * Official program flow, event configuration, and page content.
 * Single source of truth for every section rendered by script.js.
 */

window.ADELA_EVENT_DATA = {
  event: {
    organization: "Adela Serra Ty Memorial Medical Center",
    shortOrg: "ASTMMC",
    title: "ADELA ROCKS",
    tagline: "65 Years Strong",
    subtitle: "65th Anniversary & 2026 Year-End Celebration",
    // ISO strings in Philippine time (+08:00) power the countdown and calendar.
    targetDateISO: "2026-12-17T18:00:00+08:00",
    endDateISO: "2026-12-17T21:30:00+08:00",
    encoreEndISO: "2026-12-17T23:00:00+08:00",
    partOneStartISO: "2026-12-17T08:00:00+08:00",
    partOneEndISO: "2026-12-17T15:00:00+08:00",
    displayDate: "December 17, 2026 | Thursday",
    shortDate: "Thu · Dec 17, 2026",
    gatesOpen: "6:00 PM",
    showTime: "6:00 PM onwards",
    daytimeReviewTime: "8:00 AM – 3:00 PM",
    hosts: "Francis Jade S. Medija & Frederick A. Pradas",
    venueName: "VTP Multipurpose Hall & Evacuation Center (Social Hall)",
    venueShort: "VTP Multipurpose Hall",
    venueAddress: "Capitol Hills, Telaje, Tandag City, Surigao del Sur",
    dressCode: "Rockstar Attire",
    dressNote: "Classic rock, rock chic, metal, glam, punk or alternative rock.",
    hashtag: "#AdelaRocks65",
    bannerImage: "./assets/official-poster.jpg",
    calendarFileName: "adela-rocks-65.ics"
  },

  // Grouping metadata used by the program timeline.
  parts: {
    part1: {
      label: "Part I",
      title: "Performance Review",
      meta: "8:00 AM – 3:00 PM · Daytime session"
    },
    act1: {
      label: "Part II · Act I",
      title: "Opening Act",
      meta: "6:00 PM – 6:42 PM"
    },
    act2: {
      label: "Part II · Act II",
      title: "65 Years of Legacy",
      meta: "6:42 PM – 7:17 PM"
    },
    act3: {
      label: "Part II · Act III",
      title: "The Main Stage",
      meta: "7:17 PM – 9:25 PM"
    },
    act4: {
      label: "Part II · Act IV",
      title: "The Encore",
      meta: "9:25 PM onwards"
    }
  },

  program: [
    {
      id: "part-1",
      actNumber: "PART I",
      time: "8:00 AM – 3:00 PM",
      duration: "7 hrs",
      start: "08:00",
      end: "15:00",
      part: "part1",
      partLabel: "Part I — Performance Review",
      title: "Performance Review",
      performers: "Program Flow c/o Office of Strategy Management",
      stage: "Daytime Session",
      description:
        "Institutional performance review and year-end assessment led by Program Flow c/o the Office of Strategy Management (OSM)."
    },
    {
      id: "act1-1",
      actNumber: "ACT I · 01",
      time: "6:00–6:02 PM",
      duration: "2 mins",
      start: "18:00",
      end: "18:02",
      part: "act1",
      partLabel: "Act I — Opening Act",
      title: "Opening Prayer",
      performers: "",
      stage: "Main Stage",
      description:
        "Opening invocation marking the start of the 65th Anniversary & 2026 Year-End Celebration."
    },
    {
      id: "act1-2",
      actNumber: "ACT I · 02",
      time: "6:02–6:22 PM",
      duration: "20 mins",
      start: "18:02",
      end: "18:22",
      part: "act1",
      partLabel: "Act I — Opening Act",
      title: "Grand Parade of Rockstars",
      performers: "ASTMMC Employees",
      stage: "Main Stage",
      description:
        "ASTMMC employees enter in full rockstar style."
    },
    {
      id: "act1-3",
      actNumber: "ACT I · 03",
      time: "6:22–6:24 PM",
      duration: "2 mins",
      start: "18:22",
      end: "18:24",
      part: "act1",
      partLabel: "Act I — Opening Act",
      title: "ADELA ROCKS Opening Billboard",
      performers: "",
      stage: "Main Screen",
      description:
        "Official audiovisual opening billboard launching ADELA ROCKS: 65 Years Strong."
    },
    {
      id: "act1-4",
      actNumber: "ACT I · 04",
      time: "6:24–6:32 PM",
      duration: "8 mins",
      start: "18:24",
      end: "18:32",
      part: "act1",
      partLabel: "Act I — Opening Act",
      title: "Grand Opening Performance",
      performers: "ASTMMC Dance Troupe c/o Metchelle E. Palma-Acosta and Marlon L. Salcedo",
      stage: "Main Stage",
      description:
        "High-energy opening production number by the ASTMMC Dance Troupe."
    },
    {
      id: "act1-5",
      actNumber: "ACT I · 05",
      time: "6:32–6:35 PM",
      duration: "3 mins",
      start: "18:32",
      end: "18:35",
      part: "act1",
      partLabel: "Act I — Opening Act",
      title: "Welcome Remarks",
      performers: [
        { name: "Dr. Joy Rey S. Pama", role: "Chief of Medical Professionals - II" }
      ],
      stage: "Main Stage",
      description:
        "Opening welcome to the ASTMMC community and honored guests."
    },
    {
      id: "act1-6",
      actNumber: "ACT I · 06",
      time: "6:35–6:42 PM",
      duration: "7 mins",
      start: "18:35",
      end: "18:42",
      part: "act1",
      partLabel: "Act I — Opening Act",
      title: "Anniversary and Year-End Message",
      performers: [
        { name: "Dr. Janice V. Pagaran-Alcordo", role: "Medical Center Chief II" }
      ],
      stage: "Main Stage",
      description:
        "65th Anniversary & 2026 Year-End message celebrating six and a half decades of service."
    },
    {
      id: "act2-1",
      actNumber: "ACT II · 01",
      time: "6:42–6:49 PM",
      duration: "7 mins",
      start: "18:42",
      end: "18:49",
      part: "act2",
      partLabel: "Act II — 65 Years of Legacy",
      title: "The Adela Story: 65th Anniversary Tribute Video",
      performers: "",
      stage: "Main Screen",
      description:
        "Commemorative tribute film honoring 65 years of healing, resilience, and dedication at ASTMMC."
    },
    {
      id: "act2-2",
      actNumber: "ACT II · 02",
      time: "6:49–7:04 PM",
      duration: "15 mins",
      start: "18:49",
      end: "19:04",
      part: "act2",
      partLabel: "Act II — 65 Years of Legacy",
      title: "2026 Greatest Hits: Institutional Milestones",
      performers: [
        { name: "Dr. Voltaire S. Egnora", role: "Medical Specialist IV - OSM Chairman" }
      ],
      stage: "Main Stage",
      description:
        "Presenting ASTMMC's landmark institutional milestones and achievements for 2026."
    },
    {
      id: "act2-3",
      actNumber: "ACT II · 03",
      time: "7:04–7:12 PM",
      duration: "8 mins",
      start: "19:04",
      end: "19:12",
      part: "act2",
      partLabel: "Act II — 65 Years of Legacy",
      title: "Ceremonial Anniversary Cake Cutting",
      performers: "Representatives Across Organizational Levels and Generations of Service",
      stage: "Main Stage",
      description:
        "Uniting representatives across every organizational level and generation of service at ASTMMC:",
      setlist: [
        "MCC",
        "Division Chiefs (Medical, Finance, Allied, Nursing, HOPSS)",
        "Middle Management",
        "First-Line Management / Supervisory Level",
        "Rank-and-File",
        "Job-Order / Contract of Service",
        "Newly Hired",
        "Retired Employee"
      ],
      setlistOrdered: false
    },
    {
      id: "act2-4",
      actNumber: "ACT II · 04",
      time: "7:12–7:17 PM",
      duration: "5 mins",
      start: "19:12",
      end: "19:17",
      part: "act2",
      partLabel: "Act II — 65 Years of Legacy",
      title: "Anniversary Toast",
      performers: [
        { name: "Mr. Nelle Karl P. Roz", role: "Chief Health Program Officer" },
        { name: "Ms. Alma T. Trinidad", role: "Nurse VI - OIC Chief Nurse" }
      ],
      stage: "Main Stage",
      description:
        "Ceremonial toast celebrating 65 years strong and welcoming the year ahead."
    },
    {
      id: "act3-1",
      actNumber: "ACT III · 01",
      time: "7:17–7:20 PM",
      duration: "3 mins",
      start: "19:17",
      end: "19:20",
      part: "act3",
      partLabel: "Act III — The Main Stage",
      title: "Prayer for Meals",
      performers: [
        { name: "Mr. Rupert Guadalupe G. Perez", role: "Chief Administrative Officer" }
      ],
      stage: "Main Stage",
      description:
        "Thanksgiving prayer prior to the anniversary banquet and evening showcase."
    },
    {
      id: "act3-2",
      actNumber: "ACT III · 02",
      time: "7:20–8:00 PM",
      duration: "40 mins",
      start: "19:20",
      end: "20:00",
      part: "act3",
      partLabel: "Act III — The Main Stage",
      title: "Live Musical Entertainment",
      performers: "Guest Band",
      stage: "Concert Stage",
      description:
        "Live band dinner sets warming up the main stage."
    },
    {
      id: "act3-3",
      actNumber: "ACT III · 03",
      time: "8:00–9:00 PM",
      duration: "60 mins",
      start: "20:00",
      end: "21:00",
      part: "act3",
      partLabel: "Act III — The Main Stage",
      title: "Battle of the Rockstars (Best Dress Contest)",
      performers: "Participating Units · Host: Rolie Francis M. Espada, RN, MAN",
      stage: "Concert Stage",
      description:
        "One full hour of fierce rockstar fashion and stage presence as participating units vie for Best Dress."
    },
    {
      id: "act3-4",
      actNumber: "ACT III · 04",
      time: "9:00–9:15 PM",
      duration: "15 mins",
      start: "21:00",
      end: "21:15",
      part: "act3",
      partLabel: "Act III — The Main Stage",
      title: "The Christmas Sessions: A Special Vocal Showcase",
      performers: "Featured ASTMMC Artists",
      stage: "Concert Stage",
      description:
        "Featured ASTMMC vocalists perform a five-song holiday showcase live on stage:",
      setlist: [
        "Underneath The Tree",
        "Kumukutitap",
        "Sana Ngayong Pasko",
        "O Holy Night",
        "All I Want for Christmas Is You"
      ],
      setlistOrdered: true
    },
    {
      id: "act3-5",
      actNumber: "ACT III · 05",
      time: "9:15–9:25 PM",
      duration: "10 mins",
      start: "21:15",
      end: "21:25",
      part: "act3",
      partLabel: "Act III — The Main Stage",
      title: "Awarding of Winners",
      performers: "",
      stage: "Concert Stage",
      description:
        "Official announcement and awarding of Battle of the Rockstars winners."
    },
    {
      id: "act4-1",
      actNumber: "ACT IV · 01",
      time: "9:25–9:30 PM",
      duration: "5 mins",
      start: "21:25",
      end: "21:30",
      part: "act4",
      partLabel: "Act IV — The Encore",
      title: "Closing Message",
      performers: [
        { name: "Atty. Melanie Junes L. Grumo", role: "Chief Administrative Officer - Finance" }
      ],
      stage: "Main Stage",
      description:
        "Closing remarks honoring everyone behind ASTMMC's 65th anniversary celebration."
    },
    {
      id: "act4-2",
      actNumber: "ACT IV · 02",
      time: "9:30 PM onwards",
      duration: "Encore Set",
      start: "21:30",
      end: "23:00",
      part: "act4",
      partLabel: "Act IV — The Encore",
      title: "Live Band and Fellowship",
      performers: "Guest Band",
      stage: "Concert Stage",
      description:
        "Full-band encore sets, celebration, and fellowship into the night. Program Hosts: Francis Jade S. Medija & Frederick A. Pradas."
    }
  ],

  history: [
    {
      era: "1961 – 1997",
      title: "Old ASTMMC Building",
      paragraphs: [
        "The Adela Serra Ty Memorial Medical Center started as an emergency hospital on April 6, 1961 with a 25-bed capacity. This was established when Surigao del Sur was divided into two provinces: Surigao del Norte and Surigao del Sur. In 1967, the hospital’s accommodations increased to 50 beds and became Surigao del Sur Provincial Hospital. It moved up to a 75-bed capacity in 1970 with the construction of the left wing of the building, and new items were created and filled up. In 1992, Adela Serra Ty Memorial Hospital had a 100-bed capacity.",
        "The advent and implementation of the Local Government Code of 1992 or RA 7160 caused the devolution of the Surigao del Sur Provincial Hospital to the Provincial government of Surigao del Sur. Similarly, the Rural Health Units were devolved to the municipal governments.",
        "Meanwhile in 1997, the present name Adela Serra Ty Memorial Medical Center was obtained under Republic Act No. 8343, which came from the name Doña Adela Serra Ty, a former governor of Surigao del Sur."
      ]
    },
    {
      era: "2019 – 2026",
      title: "New ASTMMC Building",
      paragraphs: [
        "On March 29, 2019, President Rodrigo Roa Duterte approved Republic Act No. 11250, increasing the hospital’s authorized bed capacity from 100 to 500 beds. This milestone signified the institution’s transformation into a modern healthcare facility serving the people of Surigao del Sur and neighboring provinces.",
        "Over the years, it has undergone numerous expansions and renovations, embracing advancements in medical technology and healthcare practices. From its modest beginnings, the hospital has transformed into a state-of-the-art facility.",
        "This medical center has achieved several milestones that have solidified its reputation in healthcare and paved its way to becoming \"A Smart, Resilient, APEX Hospital\" in the region. As we continue to evolve and embrace the future of healthcare, our commitment to providing exceptional care remains steadfast."
      ]
    }
  ],

  milestones: [
    {
      era: "APRIL 6, 1961",
      title: "25-Bed Emergency Hospital",
      summary:
        "Started as a 25-bed emergency hospital upon the division of Surigao del Norte and Surigao del Sur, growing to 50 beds in 1967 and 75 beds in 1970."
    },
    {
      era: "1992 – 1997",
      title: "100 Beds · RA 7160 & RA 8343",
      summary:
        "Reached 100-bed capacity in 1992, devolved under RA 7160, and earned its present name under RA 8343 in 1997 after Doña Adela Serra Ty."
    },
    {
      era: "MARCH 29, 2019",
      title: "RA 11250 · 500-Bed Capacity",
      summary:
        "President Rodrigo Roa Duterte approved Republic Act No. 11250, expanding authorized capacity from 100 to 500 beds."
    },
    {
      era: "2026 · 65 YEARS",
      title: "A Smart, Resilient, APEX Hospital",
      summary:
        "Transformed through modern expansions and medical technology into a state-of-the-art regional APEX Hospital."
    }
  ],

  highlights: [
    {
      badge: "ACT I · 6:02 PM",
      title: "Grand Parade & Opening Number",
      description:
        "ASTMMC employees kick off the evening with the Grand Parade of Rockstars and ASTMMC Dance Troupe c/o Metchelle E. Palma-Acosta and Marlon L. Salcedo."
    },
    {
      badge: "ACT II · 7:04 PM",
      title: "All-Generation Cake Cutting",
      description:
        "Representatives from MCC, Division Chiefs, Management, Rank-and-File, Job-Order/COS, Newly Hired & Retired staff cut the 65th cake."
    },
    {
      badge: "ACT III · 8:00 PM",
      title: "Battle of the Rockstars",
      description:
        "Best Dress Contest hosted by Rolie Francis M. Espada, RN, MAN, with winners crowned at 9:15 PM alongside evening hosts Francis Jade S. Medija & Frederick A. Pradas."
    },
    {
      badge: "ACT III · 9:00 PM",
      title: "The Christmas Sessions",
      description:
        "Featured ASTMMC Artists perform Underneath The Tree, Kumukutitap, Sana Ngayong Pasko, O Holy Night & All I Want for Christmas Is You."
    }
  ],

  faqs: [
    {
      question: "Where is the celebration and when should I arrive?",
      answer:
        "Part II is at the VTP Multipurpose Hall & Evacuation Center (Social Hall), Capitol Hills, Telaje, Tandag City, Surigao del Sur. The evening program begins promptly at 6:00 PM, so guests are encouraged to be seated a few minutes early."
    },
    {
      question: "What are the exact times for Part I and Part II?",
      answer:
        "Part I (Performance Review with Program Flow c/o Office of Strategy Management) runs 8:00 AM – 3:00 PM. Part II (65th Anniversary & 2026 Year-End Celebration) starts promptly at 6:00 PM with the Opening Prayer and runs through 9:30 PM onwards for Live Band and Fellowship."
    },
    {
      question: "Who are the hosts for the celebration?",
      answer:
        "The evening program is hosted by Francis Jade S. Medija & Frederick A. Pradas, with Rolie Francis M. Espada, RN, MAN hosting the Battle of the Rockstars (Best Dress Contest) from 8:00–9:00 PM."
    },
    {
      question: "Who participates in the Ceremonial Anniversary Cake Cutting?",
      answer:
        "At 7:04–7:12 PM, representatives across all organizational levels and generations of service take part: MCC, Division Chiefs (Medical, Finance, Allied, Nursing, HOPSS), Middle Management, First-Line Management / Supervisory Level, Rank-and-File, Job-Order / Contract of Service, Newly Hired, and Retired Employees."
    },
    {
      question: "What is the attire theme for the evening?",
      answer:
        "Rockstar Attire — come as your favorite rock icon or invent your own look. Classic rock, rock chic, metal/hard rock, glam rock, punk, and alternative rock are all encouraged. The Grand Parade of Rockstars is at 6:02 PM, and the Battle of the Rockstars (Best Dress Contest) runs 8:00–9:00 PM."
    }
  ]
};
