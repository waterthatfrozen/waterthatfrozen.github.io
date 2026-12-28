// Set icon to a Bootstrap Icons class (for example, "bi-camera") to customize
// an album card. Albums without one use the default image icon.
const galleryLandingItems = [
  {
    id: "graduation",
    name: "Thammasat University Graduation Ceremony and Rehearsals 2022-2023",
    href: "graduation.html",
    count: null,
    date: "2025",
    icon: "bi-mortarboard-fill",
    pinned: true,
  },
];

// Set googleMapsUrl to a Google Maps URL to make that location a link.
// Leave it null to render the location as plain text.
const albums = [
  {
    id: 1,
    name: "My Playtime",
    icon: "bi-camera-fill",
    pinned: true,
    description:
      "I took these photos during my free time. It was a random picture I took from the street, or maybe just a moment I wanted to capture. I hope you enjoy them. I will update this album with more photos in the future.",
    date: null,
    locations: [],
    basePath: "playtime",
    first: 1,
    last: 27,
    excluded: [1, 5, 6, 10, 11, 12],
  },
  {
    id: 2,
    name: "74th Chula-Thammasat Traditional Football Match 2020",
    icon: "bi-trophy-fill",
    description: `During my freshmen year, I was a staff in the Photo and PR department in this event. 
        It was a fun experience to work on an event in this scale. I learned a lot from this event, and I hope you do enjoy these photos. 
        Fun fact, this is the last event before the COVID-19 pandemic started and never held `,
    date: "February 8, 2020",
    locations: [
      {
        name: "National Stadium, Bangkok, Thailand",
        googleMapsUrl: "https://maps.app.goo.gl/1nEhpDEnMQvChqD87",
      },
    ],
    basePath: "cutuball74",
    first: 1,
    last: 10,
    excluded: [],
  },
  {
    id: 3,
    name: "SIIT Byenior 2022",
    icon: "bi-stars",
    description:
      "A selected collection from my photos during SIIT Byenior 2022.",
    date: "January 8, 2022",
    locations: [
      {
        name: "Marriott Hotel Sukhumvit, Bangkok, Thailand",
        googleMapsUrl:
          "https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29faf2cea6133:0x890a2f910270fc8f",
      },
    ],
    basePath: "byenior2022",
    first: 1,
    last: 7,
    excluded: [],
  },
  {
    id: 4,
    name: "SIIT'30 First Meet Activity 2022",
    icon: "bi-people-fill",
    description:
      "A selected collection from my photos during SIIT'30 First Meet Activity 2022. This is an activity for freshmen students to get to know each other and the seniors. I was a head staff in the photography team of 8 people for this event.",
    date: "March 27, 2022",
    locations: [
      {
        name: "Gymnasium 5, Thammasat University Rangsit Campus, Pathum Thani, Thailand",
        googleMapsUrl:
          "https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e27f31dc517517:0x63399ac6306be5b1",
      },
    ],
    basePath: "firstmeet2022-1",
    first: 1,
    last: 10,
    excluded: [],
  },
  {
    id: 5,
    name: "SIIT Insight Camp 2022",
    icon: "bi-lightbulb-fill",
    description:
      "A selected collection from my photos during SIIT Insight Camp 2022. This is an open house event for high school students who are interested in studying at SIIT and engineering field. This edition was held for the first time after the COVID-19 pandemic, and it was a great success. I also helped design the key visual and graphics for this event, as well as a head staff in the photography team.",
    date: "March 13, 2022",
    locations: [
      {
        name: "Sirindhorn International Institute of Technology, Thammasat University Rangsit Campus, Pathum Thani, Thailand",
        googleMapsUrl:
          "https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e27f8adde458f3:0x536c67b40b52eabe",
      },
    ],
    basePath: "insightcamp2022",
    first: 1,
    last: 14,
    excluded: [],
  },
  {
    id: 6,
    name: "SIIT Leadership 2022",
    icon: "bi-person-badge-fill",
    description:
      "A selected collection from my photos during SIIT Leadership 2022. This is an activity for freshmen students to learn about leadership skills and teamwork.",
    date: "April 9-10, 2022",
    locations: [
      {
        name: "ECO Hotel by Thammasat, Thammasat University Pattaya Campus, Chonburi, Thailand",
        googleMapsUrl:
          "https://www.google.com/maps/place//data=!4m2!3m1!1s0x3102c007ef7f1be9:0x14042f784f63e495",
      },
    ],
    basePath: "leadership2022",
    first: 1,
    last: 12,
    excluded: [],
  },
  {
    id: 7,
    name: "SIIT'31 First Meet Activity 2022",
    icon: "bi-people-fill",
    description:
      "A selected collection from my photos during SIIT'31 First Meet Activity 2022. This is an activity for freshmen students to get to know each other and the seniors.",
    date: "August 14, 2022",
    locations: [
      {
        name: "Gymnasium 5, Thammasat University Rangsit Campus, Pathum Thani, Thailand",
        googleMapsUrl:
          "https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e27f31dc517517:0x63399ac6306be5b1",
      },
    ],
    basePath: "firstmeet2022-2",
    first: 1,
    last: 10,
    excluded: [],
  },
  {
    id: 8,
    name: "SIIT Insight Camp 2023",
    icon: "bi-lightbulb-fill",
    description:
      "A selected collection from my photos during SIIT Insight Camp 2023. This is an open house event for high school students who are interested in studying at SIIT and engineering field.",
    date: "April 8-9, 2023",
    locations: [
      {
        name: "Sirindhorn International Institute of Technology, Thammasat University Rangsit Campus, Pathum Thani, Thailand",
        googleMapsUrl:
          "https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e27f8adde458f3:0x536c67b40b52eabe",
      },
    ],
    basePath: "insightcamp2023",
    first: 1,
    last: 12,
    excluded: [],
  },
  {
    id: 9,
    name: "Singapore Trip 2024 - Full trip",
    icon: "bi-buildings",
    description:
      "A collection of photos from my trip to Singapore. This is a first solo trip for me.",
    date: "May 2-4, 2024",
    locations: [
      {
        name: "Merlion",
        googleMapsUrl:
          "https://www.google.com/maps/place//data=!4m2!3m1!1s0x31da19085926dadb:0x9f427391c9f64c38",
      },
      {
        name: "Garden by the Bay",
        googleMapsUrl:
          "https://www.google.com/maps/place//data=!4m2!3m1!1s0x31da1904937e1633:0x62099677b59fca76",
      },
      {
        name: "Sentosa",
        googleMapsUrl:
          "https://www.google.com/maps/place//data=!4m2!3m1!1s0x31da1eac78128345:0xf8f637555d901d01",
      },
      { name: "Other locations in Singapore", googleMapsUrl: null },
    ],
    basePath: "singapore2024",
    first: 1,
    last: 66,
    excluded: [],
  },
  {
    id: 10,
    name: "Japan Trip 2025 - Airport",
    description:
      "Just a random photo taken at the airport while waiting for the flight to Osaka, Japan.",
    date: "May 2-8, 2025",
    locations: [
      {
        name: "Hong Kong International Airport (HKIA)",
        googleMapsUrl:
          "https://www.google.com/maps/place//data=!4m2!3m1!1s0x3403e2f3cc46c69d:0xf9f590821892369e",
      },
    ],
    basePath: "osaka2025-airport",
    icon: "bi-airplane-fill",
    first: 1,
    last: 12,
    excluded: [],
  },
  {
    id: 11,
    name: "Japan Trip 2025 - Osaka World Expo 2025",
    description:
      "A collection of photos from my trip to Osaka World Expo 2025, Osaka, Japan. World Expo is not held very often and it was a great experience to attend it in person. I love architectures and designs of the pavilions, as well as the exhibitions and cultural performances. I learned a lot about different countries and cultures from this event. I hope I can attend another World Expo in the future.",
    date: "May 3, 2025",
    locations: [
      {
        name: "Osaka World Exposition 2025, Yumeshima Island, Osaka, Japan",
        googleMapsUrl:
          "https://www.google.com/maps/place//data=!4m2!3m1!1s0x6000e95bd4e0ef3f:0x1ff3011883a812dd",
      },
    ],
    basePath: "osaka2025-expo",
    icon: "bi-globe",
    first: 1,
    last: 30,
    excluded: [],
  },
  {
    id: 12,
    name: "Japan Trip 2025 - Osaka Castle",
    icon: "bi-building",
    description:
      "A collection of photos from my trip to Osaka Castle, Osaka, Japan.",
    date: "May 4, 2025",
    locations: [
      {
        name: "Osaka Castle, Osaka, Japan",
        googleMapsUrl:
          "https://www.google.com/maps/place//data=!4m2!3m1!1s0x6000e0cd5c283afd:0xf01d07d5ca11e41",
      },
    ],
    basePath: "osaka2025-castle",
    first: 1,
    last: 21,
    excluded: [],
  },
  {
    id: 13,
    name: "Japan Trip 2025 - Osaka Kaiyukan Aquarium",
    icon: "bi-water",
    description:
      "A collection of photos from my trip to Osaka Kaiyukan Aquarium, Osaka, Japan. I love whale sharks, and this aquarium has one of the largest ones in the world. It was a great experience to see it up close.",
    date: "May 4, 2025",
    locations: [
      {
        name: "Osaka Kaiyukan Aquarium, Osaka, Japan",
        googleMapsUrl:
          "https://www.google.com/maps/place//data=!4m2!3m1!1s0x6000e8f48c0da9cd:0x6f83c520ae082ccc",
      },
    ],
    basePath: "osaka2025-kaiyukan",
    first: 1,
    last: 27,
    excluded: [],
  },
  {
    id: 14,
    name: "Japan Trip 2025 - Universal Studio Japan",
    icon: "bi-camera-reels-fill",
    description:
      "A collection of photos from my trip to Universal Studio Japan, Osaka, Japan.",
    date: "May 5, 2025",
    locations: [
      {
        name: "Universal Studio Japan, Osaka, Japan",
        googleMapsUrl:
          "https://www.google.com/maps/place//data=!4m2!3m1!1s0x6000e0d083d5e25d:0x3605fe25303252aa",
      },
    ],
    basePath: "osaka2025-usj",
    first: 1,
    last: 45,
    excluded: [],
  },
  {
    id: 15,
    name: "Japan Trip 2025 - Tsurumi Ryokuchi Park",
    icon: "bi-tree-fill",
    description:
      "A collection of photos from my trip to Tsurumi Ryokuchi Park, Osaka, Japan.",
    date: "May 7, 2025",
    locations: [
      {
        name: "Tsurumi Ryokuchi Park (1990 International Garden and Greenery Exposition), Osaka, Japan",
        googleMapsUrl:
          "https://www.google.com/maps/place//data=!4m2!3m1!1s0x6000e04887e1384d:0x3f52690c59d14beb",
      },
    ],
    basePath: "osaka2025-garden",
    first: 1,
    last: 18,
    excluded: [],
  },
  {
    id: 16,
    name: "Japan Trip 2025 - Nara Park",
    icon: "bi-tree-fill",
    description: "A collection of photos from my trip to Nara, Japan.",
    date: "May 7, 2025",
    locations: [
      {
        name: "Nara Park, Nara, Japan",
        googleMapsUrl:
          "https://www.google.com/maps/place//data=!4m2!3m1!1s0x60013996bd8c6061:0xf96cacf357447456",
      },
    ],
    basePath: "osaka2025-nara",
    first: 1,
    last: 27,
    excluded: [],
  },
  {
    id: 17,
    name: "Japan Trip 2025 - Osaka City View",
    icon: "bi-buildings-fill",
    description: "A collection of photos from my trip to Osaka, Japan.",
    date: "May 2-8, 2025",
    locations: [
      {
        name: "Shinsaibashi",
        googleMapsUrl: "https://maps.app.goo.gl/H1Yb4Z4tLyNEyH547",
      },
      {
        name: "Kuromon Ichiba Market",
        googleMapsUrl:
          "https://www.google.com/maps/place//data=!4m2!3m1!1s0x6000e741e541225d:0xac1d2c78be23c141",
      },
      {
        name: "Shinsekai",
        googleMapsUrl:
          "https://www.google.com/maps/place//data=!4m2!3m1!1s0x6000e7607657a257:0x36b1d7d86ab8d6fb",
      },
      {
        name: "Harukas 300 Observatory",
        googleMapsUrl:
          "https://www.google.com/maps/place//data=!4m2!3m1!1s0x6000ddf0273be0dd:0xf2471a0513ff5e8a",
      },
      {
        name: "Tower of the Sun, Osaka, Japan",
        googleMapsUrl:
          "https://www.google.com/maps/place//data=!4m2!3m1!1s0x6000fcadcced4b71:0x6584af767b38661d",
      },
    ],
    basePath: "osaka2025-city",
    first: 1,
    last: 30,
    excluded: [],
  },
  {
    id: 18,
    name: "Aom's Graduation Picture - 2025",
    icon: "bi-person-bounding-box",
    description:
      "Congratulations Aom! She asked me to take her graduation pictures, and I was happy to do so.",
    date: "August 24, 2025",
    locations: [
      {
        name: "Benchakitti Park",
        googleMapsUrl:
          "https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29f1bbc1ff399:0x272f7997bda0bbf6",
      },
      {
        name: "Queen Sirikit National Convention Center",
        googleMapsUrl:
          "https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29f1a313429af:0x8e4a8b6860c32195",
      },
      {
        name: "Phra Phuttha Yodfa Memorial Bridge",
        googleMapsUrl:
          "https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29984d314c511:0x78cec59cd059237f",
      },
    ],
    basePath: "aom2025-graduation",
    first: 1,
    last: 30,
    excluded: [],
  },
  {
    id: 19,
    name: "Corgi in the Garden - Dog Cafe in Bangkok",
    icon: "bi-heart-fill",
    description: "Lots of cute corgis.",
    date: "May 26, 2024",
    locations: [
      {
        name: "Corgi in the Garden, Bangkok, Thailand",
        googleMapsUrl:
          "https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e2998ed1f35aed:0xf26554307a56ff94",
      },
    ],
    basePath: "corgithegarden",
    first: 1,
    last: 9,
    excluded: [],
  },
  {
    id: 20,
    name: "Graphics Design",
    icon: "bi-palette-fill",
    pinned: true,
    description:
      "Here are my graphics designed for some of university events and activities.",
    date: null,
    locations: [],
    basePath: "graphics",
    first: 1,
    last: 5,
    excluded: [],
  },
];
