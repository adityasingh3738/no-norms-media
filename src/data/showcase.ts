export type ShowcaseStatus = "done" | "live" | "upcoming";

export type ShowcaseCity = {
  name: string;
  status: ShowcaseStatus;
  /** Pixel coordinates within the INDIA_MAP_VIEWBOX (612x696), derived from real lat/long
   * proportionally mapped inside each state's bounding box in the @svg-maps/india outline. */
  x: number;
  y: number;
};

export const showcaseCities: ShowcaseCity[] = [
  { name: "Mumbai", status: "done", x: 98.6, y: 429.3 },
  { name: "Bengaluru", status: "live", x: 196.9, y: 563.4 },
  { name: "New Delhi", status: "upcoming", x: 186.3, y: 210.4 },
  { name: "Jaipur", status: "upcoming", x: 158.6, y: 249.6 },
  { name: "Indore", status: "upcoming", x: 161.2, y: 348.4 },
  { name: "Dehradun", status: "upcoming", x: 205.4, y: 170.0 },
  { name: "Chandigarh", status: "upcoming", x: 179.5, y: 159.9 },
  { name: "Pune", status: "upcoming", x: 119.7, y: 441.5 },
];

export const mumbaiGalleryCount = 6;

export const bengaluruShow = {
  poster: "/showcase/bengaluru/poster.jpg",
  ticketUrl: "https://www.skillboxes.com/events/no-norms-showcase-bangalore-sbvxizsr",
  date: "Friday, 8 January 2027",
  time: "6 PM onwards",
  venue: "The Beer Café",
  area: "Koramangala, Bengaluru",
  lineup: ["Dhadkan", "Parv", "Dflacko", "Yuvrxj", "SickLot", "ft.\u00a0AMR8"],
};
