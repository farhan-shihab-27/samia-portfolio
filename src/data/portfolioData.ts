import type {
  Artwork, Certificate, DesignCategory, ImageAsset, PortfolioData, Publication, PublicationCategory,
} from "@/types/portfolio";

const gallery = (folder: string, label: string, files: string[]): ImageAsset[] =>
  files.map((file, i) => ({ src: `/images/${folder}/${file}`, alt: `${label} ${i + 1}` }));

const posts = (category: PublicationCategory, titles: string[]): Publication[] =>
  titles.map((title) => ({ title, category }));

const certificate = (title: string, issuer: string, file: string): Certificate => ({
  title,
  issuer,
  image: { src: `/images/certificates/${file}`, alt: `${title} certificate` },
});

const art = (file: string, caption: string, category?: DesignCategory): Artwork => ({
  src: `/images/designs/${file}`, alt: caption, caption, category,
});

const nakshikaGallery = gallery("nakshika", "Nakshika campaign design", [
  "FB_IMG_1794051981426.jpg", "FB_IMG_1794051990462.jpg", "FB_IMG_1794051999670.jpg",
  "FB_IMG_1794052004241.jpg", "FB_IMG_1794052007184.jpg", "FB_IMG_1794052024930.jpg",
  "FB_IMG_1794052029401.jpg", "FB_IMG_1794052034812.jpg", "FB_IMG_1794052042938.jpg",
  "FB_IMG_1794052051934.jpg", "FB_IMG_1794052056968.jpg",
  "Giveaway - Nakshika _20261107_174527_0000.png",
]);

const rivalinGallery = gallery("rivalin", "Rivalin creative", [
  "3_20261107_174444_0000.png", "4_20261107_174444_0001.png",
]);

export const portfolioData: PortfolioData = {
  person: {
    name: "Samia Shakila",
    monogram: "SS",
    eyebrow: ["Management", "Content Strategy", "Social Entrepreneurship"],
    headline: { lead: "TURNING STRATEGIC IDEAS INTO", highlight: "MEASURABLE IMPACT." },
    subheadline:
      "Management undergraduate at the University of Chittagong crafting compelling brand stories, leading social ventures, and commanding flagship campus stages.",
    portrait: { src: "/images/hero/samia.png", alt: "Portrait of Samia Shakila" },
  },
  nav: [
    { label: "About", href: "#about" },
    { label: "Nakshika", href: "#nakshika" },
    { label: "Stage", href: "#stage" },
    { label: "Writing", href: "#writing" },
    { label: "Design", href: "#design" },
    { label: "Achievements", href: "#achievements" },
  ],
  cta: {
    work: { label: "View My Work", href: "#nakshika" },
    contact: { label: "Let's Connect", href: "#contact" },
    // cv: { label: "Download CV", href: "/docs/samia-cv.pdf" },
  },
  heroBadges: [
    { title: "Best Deputy Head", context: "CUCC" },
    { title: "Co-Lead", context: "Nakshika (BRAC ANN)" },
    { title: "Finalist", context: "CUBC Speak to Lead" },
  ],
  metrics: [
    { value: "6+", label: "Campus Ambassador Roles" },
    { value: "11+", label: "Published Campaigns & Blogs" },
    { value: "4+", label: "Flagship Events Hosted" },
    { value: "500+", label: "Nakshika Community Reach" },
  ],
  organizations: [
    "UNIVERSITY OF CHITTAGONG", "CUCC", "HULT PRIZE CU", "BRAC AMRA NOTUN NETWORK",
    "CUESS", "CUBC", "YSSE", "MARICO OVER THE WALL", "CAB",
  ],
  about: {
    narrative:
      "BBA in Management (37th Batch), Faculty of Business Administration, University of Chittagong. Blends analytical management fundamentals with creative execution, spanning social entrepreneurship, persuasive public speaking, digital content strategy, Canva brand design, and ground-level market research.",
    academic: {
      university: "University of Chittagong",
      faculty: "Faculty of Business Administration",
      degree: "BBA",
      department: "Management",
      batch: "37th Batch",
      // cgpa: "",
    },
  },
  honors: [
    { title: "Best Deputy Head", context: "Content Management Wing, Chittagong University Career Club (CUCC)" },
    { title: "Best LDP Team Leader", context: "Leadership Development Program, CUCC" },
    { title: "Finalist, “Speak to Lead”", context: "Chittagong University Business Club (CUBC) Public Speaking Competition" },
  ],
  nakshika: {
    name: "Nakshika",
    program: "Social Venture Initiative under BRAC Youth Platform, Amra Notun Network (Chittagong Cohort)",
    tagline: "Tradition Meets Trend: Empowering Local Women Artisans through Indo-Western Nakshi Fashion",
    story: [
      {
        heading: "The Vision & Design Thinking",
        body: "Bridging traditional Bangladeshi Nakshi craft with contemporary Indo-Western aesthetics while creating dignified income opportunities for community women artisans.",
      },
      {
        heading: "Human Impact Highlight",
        body: "Featured community artisan story (Shirin Akter), highlighting real grassroots empowerment.",
      },
    ],
    traction: [
      { value: "500+", label: "Facebook Followers" },
      { value: "100+", label: "Instagram Followers" },
      { value: "30+", label: "CU Campus Stall Visitors" },
      { value: "৳3,500", label: "Seed Funding & Real Sales Revenue" },
    ],
    video: {
      // url: "PITCH_DAY_VIDEO_URL",
      poster: nakshikaGallery[0],
    },
    deck: { label: "View 21-Page Pitch Deck", href: "/docs/nakshika-pitch-deck.pdf" },
    gallery: nakshikaGallery,
  },
  ventures: [
    {
      id: "rivalin",
      title: "Rivalin: Personal Jewelry Brand",
      summary: "End-to-end brand identity, aesthetic direction, and promotional creatives.",
      gallery: rivalinGallery,
    },
    {
      id: "handwash",
      title: "CU Market Survey: Eco-Friendly Handwash Project",
      summary: "Ground-level consumer behavior research and campus field survey execution.",
      gallery: gallery("research", "Field research photo", [
        "IMG_20261101_180939115.jpg", "IMG_20261101_182003190 (1).jpg", "IMG_20261101_184109231.jpg",
        "IMG_20261101_184130904.jpg", "IMG_20261101_184135898.jpg", "IMG_20261101_184146138.jpg",
        "IMG_20261102_153221628.jpg", "IMG_20261102_153444534.jpg",
      ]),
    },
  ],
  stage: {
    events: [
      {
        title: "CUESS General Members Orientation",
        date: "Nov 10, 2026",
        description: "Anchored flagship orientation attended by FBA Dean Prof. Dr. Mohammad Saleh Jahur and distinguished guests.",
        // video: { url: "STAGE_VIDEO_URL_1" },
      },
      {
        title: "CUCC General Member Recruitment 9.0",
        description: "Stage host driving energy and engagement for campus-wide recruitment.",
        // video: { url: "STAGE_VIDEO_URL_2" },
      },
      {
        title: "CUBC Flagship Hosting & “Speak to Lead” Finalist",
        description: "Recognized public speaker and event host for Chittagong University Business Club.",
      },
      {
        title: "Club 92-94 Get-Together",
        description: "Hosted formal alumni/community gathering with live stage presence.",
      },
    ],
    gallery: gallery("hosting", "Hosting moment", [
      "FB_IMG_1794052806987.jpg", "FB_IMG_1794056026544.jpg", "FB_IMG_1794056036243.jpg",
      "FB_IMG_1794056188190.jpg", "FB_IMG_1794056195282.jpg", "FB_IMG_1794056201832.jpg",
      "FB_IMG_1794056331095.jpg", "FB_IMG_1794056332929.jpg", "FB_IMG_1794056336763.jpg",
      "IMG_20260825_144300621_HDR~2.jpg", "IMG_20260825_144419141_HDR.jpg",
      "IMG_20260825_152006589_HDR.jpg", "IMG_20261107_192200_057.jpg",
      "IMG_20261107_193640_550.jpg", "IMG_20261107_193654_386.jpg", "IMG_20261110_113106537.jpg",
      "IMG_20261110_113643868_HDR.jpg", "IMG_20261110_130400686_HDR.jpg",
    ]),
  },
  writing: {
    publications: [
      ...posts("CUCC", [
        "Biz Phere 1.0", "Career Profile Session", "Research Methodology 101",
        "Marico Over The Wall Season 5 Roadshow", "Team Kachamorich Reel Script/Caption",
        "CUCC 9.0 Appointment Announcement",
      ]),
      ...posts("Hult Prize CU", [
        "486 OC Applications Milestone Press Release", "21st February Tribute Campaign",
        "Sponsor Highlights", "Mentor Spotlight Features", "Event Promotions",
      ]),
      ...posts("YSSE Blogs", [
        "Sunehra Tasnim: Slay in Style",
        "Bangladesh: The Hidden Strength Behind Global Fashion",
      ]),
    ],
    portfolioPdf: { label: "Content Writing Portfolio", href: "/docs/Content Writing Portfolio .pdf" },
  },
  design: {
    categories: ["Marico Over The Wall", "Management 37th", "Nakshika", "Rivalin", "George & Festivals"],
    highlights: [
      "Marico Over The Wall Season 5 Speaker Poster (Tanvir Haidar, MBL)",
      "Management 37th Batch Page (LDP 5.0, Best Executive, CUESS Entrepreneurs Expo 2.0)",
      "George (Brand Logo & Pohela Boishakh)",
      "1st National Research Festival (CUCSU)",
    ],
    artworks: [
      // TODO: open each file, then set its category and caption.
      art("FB_IMG_1794052449742.jpg", "Design work 1"),
      art("FB_IMG_1794052452087.jpg", "Design work 2"),
      art("FB_IMG_1794052458836.jpg", "Design work 3"),
      art("FB_IMG_1794052467795.jpg", "Design work 4"),
      art("FB_IMG_1794052480388.jpg", "Best Executive announcement", "Management 37th"),
      art("FB_IMG_1794052508914.jpg", "Design work 6"),
      art("FB_IMG_1794055219725.jpg", "Over The Wall speaker poster", "Marico Over The Wall"),
      art("FB_IMG_1794055221958.jpg", "Over The Wall speaker poster", "Marico Over The Wall"),
      art("Logo_20261107_182007_0000.png", "Logo design", "George & Festivals"), // verify: George logo?
      art("Pahela Boishakh_20261107_182218_0000.png", "Pohela Boishakh design", "George & Festivals"),
      art("Poster Presentation _20261004_221510_0000.jpg", "Poster presentation"),
      ...nakshikaGallery.map((image): Artwork => ({ ...image, category: "Nakshika" })),
      ...rivalinGallery.map((image): Artwork => ({ ...image, category: "Rivalin" })),
    ],
  },
  vault: {
    certificates: [
      certificate("Best Deputy Head (Content Management Wing)", "CUCC", "Best Deputy Head - CUCC.jpg"),
      certificate("Best LDP Team Leader", "CUCC", "Best LDP team Leader - CUCC.jpg"),
      certificate("VH Sales Mastery 101", "Vacancy Hunting", "Sales Mastery Training_.png"),
      certificate("Canva Design Fundamentals", "Certified", "Canva Design Fundamentals Certificate_.jpg"),
    ],
    ambassadorRoles: [
      "Powerpreneur 4.0 (DU EDC)",
      "BIZCASE 2025 (JKKNIU-SDC)",
      "Discussion with the Changemakers (Chapter 2)",
      // TODO: names of the other 3 roles
    ],
    ambassadorGallery: gallery("ambassador", "Campus ambassador poster", [
      "FB_IMG_1792520633791.jpg", "FB_IMG_1792520662471.jpg", "FB_IMG_1792520720012.jpg",
      "FB_IMG_1792521003052.jpg", "FB_IMG_1792521055147.jpg", "FB_IMG_1792521122702.jpg",
    ]),
    activations: [
      { title: "CAB (Consumer Association of Bangladesh) Seminar", date: "Nov 12" },
      { title: "CUBC × BRAC “মনের যত্ন, শরীরের নিরাপত্তা” NCDs & Mental Health Session (Team Hear to Heal)" },
      { title: "CUESS & National Research Festival Class Promotions" },
    ],
    activationGallery: gallery("events", "Campus event photo", [
      "FB_IMG_1794056250663.jpg", "FB_IMG_1794056269366.jpg", "FB_IMG_1794059081596.jpg",
      "FB_IMG_1794059086935.jpg", "FB_IMG_1794059093076.jpg", "IMG-20261116-WA0032.jpg",
      "IMG-20261116-WA0034.jpg", "IMG-20261116-WA0035.jpg", "IMG-20261116-WA0046.jpg",
      "IMG_20261005_105532443_HDR.jpg", "IMG_20261005_110935835_HDR.jpg",
      "IMG_20261005_133205866_HDR.jpg", "IMG_20261007_120926313~2.jpg",
      "IMG_20261007_120928686~3.jpg", "IMG_20261007_120957880.jpg", "IMG_20261007_121531566~3.jpg",
    ]),
  },
   contact: {
    heading: "Let's Collaborate & Create Impact",
    email: "samiashakila34@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/samia-shakila-8085a1440?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    facebookUrl: "https://www.facebook.com/share/1WzRJ2Mjbc/",
    web3formsAccessKey: "714e9eb4-3a44-449d-81ed-ed0ad5c59359", // Placeholder: paste the Web3Forms access key here
  },
};