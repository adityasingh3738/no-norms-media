export type Artist = {
  id: number;
  name: string;
  role: string;
  bio: string;
  image: string;
  spotify: string;
  instagram: string;
  stat: string;
};

export const artists: Artist[] = [
  {
    id: 1,
    name: "Parv",
    role: "Rapper · Moradabad, UP",
    bio: "One of the earliest members of the No Norms roster. Has worked with Karma, Badshah, and Fotty Seven, and was a top contestant on MTV Hustle Season 5.",
    image: "/parv.jpg",
    spotify: "https://open.spotify.com/artist/350WWIB7gR7evrXTWmc1pj",
    instagram: "https://www.instagram.com/parv_music/",
    stat: "500K+ monthly listeners",
  },
  {
    id: 2,
    name: "SickLot",
    role: "Rapper · Noida, UP",
    bio: "Broke out with 'Dhaaga' — the No. 2 viral song in India in 2023 — then linked with Badshah on 'Gustakhi'. The first-ever wildcard contestant in MTV Hustle history.",
    image: "/sicklot.jpg",
    spotify: "https://open.spotify.com/artist/2NYWuAn8LPsebNkudbSLA6",
    instagram: "https://www.instagram.com/sicklotmusic/",
    stat: "500K+ monthly listeners",
  },
  {
    id: 3,
    name: "Dflacko",
    role: "Rapper · Dwarka, Delhi",
    bio: "Bhaskar Mishra, one half of rap duo 2Raw. Top contestant on MTV Hustle 5, known for 'Dwarka Mor' and 'No Replay Value'.",
    image: "/dflacko.jpg",
    spotify: "#",
    instagram: "#",
    stat: "500K+ monthly listeners",
  },
  {
    id: 4,
    name: "Dhadkan",
    role: "Rapper · Haryana",
    bio: "Winner of SpitDope Standout Season 1 and a top contestant on MTV Hustle 5. Hits include 'Fan Ho Gayi' and 'Culture'.",
    image: "/dhadkan.jpg",
    spotify: "#",
    instagram: "#",
    stat: "500K+ monthly listeners",
  },
  {
    id: 5,
    name: "SarpDansh",
    role: "Melo-Rapper",
    bio: "Known for melo-rap and melody records — 'Metamorphosis.', 'Sabr', 'Pills On My Mind'. Has worked with Ikka, Fotty Seven, and shares a credit with A.R. Rahman.",
    image: "/sarpdansh.jpg",
    spotify: "https://open.spotify.com/artist/2EnfibPipqcjvyRiNrbHTN",
    instagram: "https://www.instagram.com/sarpdansh/",
    stat: "200K+ monthly listeners",
  },
  {
    id: 6,
    name: "2Raw",
    role: "Duo · Dwarka, Delhi",
    bio: "Street-style rap across HipHop's different lanes. The duo is Bhaskar Mishra (Dflacko) and Yuvraj Dharia (Yuvrxj).",
    image: "/2raw.jpg",
    spotify: "https://open.spotify.com/artist/5oUQFkXemNEsbIdmZmwWmW",
    instagram: "https://www.instagram.com/2rraaww/",
    stat: "100K+ monthly listeners",
  },
  {
    id: 7,
    name: "Big Scratch",
    role: "Rapper · Kolkata, WB",
    bio: "Popular for 'Pills On My Mind', 'Chalte Raho', 'Khaad', and 'Akela'. Built a following as a Desi HipHop creator before leaving content for music full-time.",
    image: "/bigscratch.jpg",
    spotify: "#",
    instagram: "#",
    stat: "150K+ monthly listeners",
  },
  {
    id: 8,
    name: "Y2G",
    role: "Rapper · Ludhiana, Punjab",
    bio: "Yahan Do Gham — making music since 2021, most recently behind the viral hit 'Barsati'.",
    image: "/y2g.jpg",
    spotify: "#",
    instagram: "#",
    stat: "100K+ monthly listeners",
  },
  {
    id: 9,
    name: "Navyug",
    role: "Producer & DJ",
    bio: "Multi-genre record producer and DJ with credits alongside MC Square and Ikka.",
    image: "/navyug.jpg",
    spotify: "https://open.spotify.com/artist/4adwj9Z1zcgF7Os33tzs4Q",
    instagram: "https://www.instagram.com/navyugmusic/",
    stat: "100K+ monthly listeners",
  },
  {
    id: 10,
    name: "HighBorn",
    role: "Melo-Rapper · Jammu",
    bio: "Melo-rapper and singer from Jammu. Worked with King on 'Tera Hua Na Mai Kabhi'.",
    image: "/highborn.jpg",
    spotify: "#",
    instagram: "#",
    stat: "100K+ monthly listeners",
  },
];

export const takeoverTapeCollaborators = [
  "Badshah",
  "Ikka",
  "Karma",
  "Panther",
  "Yungsta",
  "Bella",
  "Frappe Ash",
  "Bharg",
  "MC Square",
];

export const services = [
  {
    title: "Talent Management",
    desc: "Full-service career roadmap, strategy, and daily operations for artists and creators.",
  },
  {
    title: "Brand Partnerships",
    desc: "Securing and negotiating high-impact collaborations with brands.",
  },
  {
    title: "Tour & Event Booking",
    desc: "Touring strategy, festival routing, and custom live event production.",
  },
  {
    title: "PR & Media",
    desc: "Narrative building, press campaigns, and media relationships.",
  },
  {
    title: "Song Marketing",
    desc: "Strategic release campaigns, digital ad strategy, playlisting, and algorithmic growth.",
  },
  {
    title: "Creative Direction",
    desc: "Visual identity, content strategy, and artistic vision alignment.",
  },
];
