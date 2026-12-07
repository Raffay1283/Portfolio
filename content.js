/* =========================================================================
   PORTFOLIO CONTENT
   This is the only file you need to edit to add or change your work.

   Images live in:
     assets/graphics/          full-size graphic design pieces (.webp)
     assets/graphics/thumbs/   smaller copies used in the page (same file names)
     assets/websites/          full-page website designs (tall images)
     assets/videos/            .mp4 videos (+ optional poster image)
   ========================================================================= */

/* helper: builds a list like ["krew-01", "krew-02", ...] */
const seq = (prefix, count) => Array.from({ length: count }, (_, i) => `${prefix}-${String(i + 1).padStart(2, "0")}`);

window.PORTFOLIO = {

  /* ---------- GRAPHIC DESIGN ----------
     One entry per brand/client. "pieces" are file names in assets/graphics (without .webp).
     "format" is shown as a label: "portrait" (4:5), "square" (1:1) or "landscape" (16:9). */
  graphics: [
    {
      brand: "Krew Club",
      category: "Social media · Event branding",
      description: "Trip announcements, itinerary carousels, brand collabs and boarding-pass style tickets for a travel and experiences community.",
      tags: ["Instagram", "Collabs", "Tickets"],
      // tickets first (stacked in one slot), then the two discount collabs, then the rest of the posts.
      // Wrap names in [ ] to stack them on top of each other in a single slot.
      pieces: [["krew-09", "krew-10"], "krew-07", "krew-08", "krew-01", "krew-02", "krew-03", "krew-04", "krew-05", "krew-06"],
    },
    {
      brand: "Triqua",
      category: "Product · Social ads",
      description: "Campaign creatives for custom-branded bottled water, built to sell the idea of putting your brand in more hands.",
      tags: ["Instagram", "Product ads", "Packaging"],
      pieces: seq("triqua", 4),
    },
    {
      brand: "Scoutz",
      category: "Pitch deck · Presentation",
      description: "Investor and product deck for a sports recruiting platform: story, product overview, market size and business model.",
      tags: ["Pitch deck", "16:9", "Data visuals"],
      pieces: seq("scoutz", 14),
    },
    {
      brand: "Werover",
      category: "B2B · LinkedIn content",
      description: "Content explaining acoustic monitoring for wind turbine blades, turning technical data into posts anyone can follow.",
      tags: ["LinkedIn", "Carousels", "B2B tech"],
      pieces: seq("werover", 11),
    },
    {
      brand: "The Elephant",
      category: "Fintech · Social campaign",
      description: "A social series for a private-market liquidity platform, pairing a bold elephant character with clear, confident messaging.",
      tags: ["Instagram", "Character art", "Finance"],
      pieces: ["elephant-01", "elephant-03", "elephant-04", "elephant-05", "elephant-06", "elephant-07", "elephant-08", "elephant-09", "elephant-10", "elephant-11", "elephant-12"],
    },
  ],

  /* ---------- WEBSITE DESIGN ----------
     src: a tall, full-page export of the design. device: "desktop" or "mobile".
     link: optional live/Figma prototype URL ("" to hide). */
  websites: [
    {
      src: "assets/websites/hawt.webp", title: "Hawt", device: "desktop",
      description: "A punchy, menu-first website for a burger restaurant: big type, big food photos and ordering straight to WhatsApp.",
      tags: ["Restaurant", "Live site", "Food"], link: "https://hawt.vercel.app/"
    },
    {
      src: "assets/websites/agl.webp", title: "AGL", device: "desktop",
      description: "An insurance website focused on families and generational wealth, with clear plan comparisons.",
      tags: ["Insurance", "Finance", "Website"], link: ""
    },
    {
      src: "assets/websites/wellth.webp", title: "Wellth", device: "desktop",
      description: "Landing page for a lifestyle medicine company: calm imagery, clear steps and a warm, trustworthy tone.",
      tags: ["Health", "Landing page", "UI design"], link: ""
    },
    {
      src: "assets/websites/krew.webp", title: "Krew Club", device: "desktop",
      description: "A loud, collage-style site for a travel community, matching the energy of their social content.",
      tags: ["Community", "Travel", "Brand site"], link: ""
    },
    {
      src: "assets/websites/matchguy.webp", title: "The Match Guy", device: "desktop",
      description: "Marketing site for an exam-prep platform, showing the product dashboard, AI tutor and study tools.",
      tags: ["EdTech", "SaaS", "Product marketing"], link: ""
    },
  ],

  /* ---------- VIDEO EDITING ----------
     src: the web version in assets/videos (720p, compressed), poster: its cover image.
     ratio: the video shape, e.g. "16/9", "4/3" or "9/16" for vertical reels.
     Leave src empty ("") to hide a slot; the whole section hides if no video has a src. */
  videos: [
    { src: "assets/videos/zo-promo.mp4", poster: "assets/videos/zo-promo-poster.jpg", ratio: "16/9", title: "Zo", type: "Product promo · Motion" },
    { src: "assets/videos/luggage-hub-promo.mp4", poster: "assets/videos/luggage-hub-promo-poster.jpg", ratio: "16/9", title: "Luggage Hub", type: "Product promo · Motion" },
    { src: "assets/videos/krew-club-kidnap.mp4", poster: "assets/videos/krew-club-kidnap-poster.jpg", ratio: "4/3", title: "Krew Club: Kidnap", type: "Short film · Event promo" },
    { src: "assets/videos/atif-salon.mp4", poster: "assets/videos/atif-salon-poster.jpg", ratio: "5/4", title: "Atif Salon", type: "Brand ad" },
    { src: "assets/videos/sara-aena.mp4", poster: "assets/videos/sara-aena-poster.jpg", ratio: "4/3", title: "Sara & Aena", type: "Travel story" },
    { src: "assets/videos/tedx-pafiast.mp4", poster: "assets/videos/tedx-pafiast-poster.jpg", ratio: "16/9", title: "TEDx PAF-IAST", type: "Event recap" },
    { src: "assets/videos/edversity-premiere.mp4", poster: "assets/videos/edversity-premiere-poster.jpg", ratio: "16/9", title: "Edversity Innovate", type: "Event highlight" },
    { src: "assets/videos/podcast.mp4", poster: "assets/videos/podcast-poster.jpg", ratio: "16/9", title: "Podcast", type: "Podcast edit" },
    { src: "assets/videos/el-paso-3.mp4", poster: "assets/videos/el-paso-3-poster.jpg", ratio: "16/9", title: "El Paso, part 3", type: "Service ad series" },
    { src: "assets/videos/el-paso-2.mp4", poster: "assets/videos/el-paso-2-poster.jpg", ratio: "16/9", title: "El Paso, part 2", type: "Service ad series" },
    { src: "assets/videos/el-paso-1.mp4", poster: "assets/videos/el-paso-1-poster.jpg", ratio: "16/9", title: "El Paso, part 1", type: "Service ad series" },
  ],
};
