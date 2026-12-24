/* =====================================================================
   SITE CONFIGURATION — edit everything personal in this ONE file.
   Nothing here is invented: empty strings mean "not provided yet".
   ===================================================================== */
window.SITE_CONFIG = {

  /* ---------- WhatsApp (floating button + contact card) ----------
     International format, digits only, no "+" or spaces.
     Example format: "9617XXXXXXX"  (leave "" until the real number is ready) */
  whatsapp: {
    number: "96170585942",
    display: "+961 70 585 942",
    message: "Hello Asma'a! I came across your portfolio and would love to connect."
  },

  /* ---------- Contact & social links ---------- */
  contact: {
    email: "asmaakhnader@gmail.com",
    instagram: "https://www.instagram.com/by_asmaa_2/",
    instagramHandle: "@by_asmaa_2"
  },

  /* ---------- Background music ----------
     Only these two songs. Playback order of sources:
       1. "src"     — your own licensed audio file in /audio (e.g. "audio/young-and-beautiful.mp3")
       2. "youtube" — the official music video, played through YouTube's embedded player
       3. "link"    — a Spotify link, if neither of the above can play */
  music: {
    tracks: [
      {
        title: "Young and Beautiful",
        artist: "Lana Del Rey",
        src: "",
        youtube: "o_1aF54DO60",   // official video, LanaDelReyVEVO
        link: "https://open.spotify.com/search/Young%20and%20Beautiful%20Lana%20Del%20Rey"
      },
      {
        title: "Night Changes",
        artist: "One Direction",
        src: "",
        youtube: "syFZfO_wfMQ",   // official video, OneDirectionVEVO
        link: "https://open.spotify.com/search/Night%20Changes%20One%20Direction"
      }
    ]
  },

  /* ---------- Photographs ----------
     Put the photos in /images and write the file name, e.g. "images/hero.jpg".
     An empty slot shows an elegant floral placeholder.
     Set hideEmptyGalleryItems to true to remove empty gallery tiles instead. */
  hideEmptyGalleryItems: false,

  /* ---------- Gallery (visual journal) ----------
     Every photo for the dedicated Gallery section, in display order.
     "cat" groups them under the filter buttons. */
  gallery: [
    { src: "images/gallery/01.jpg", alt: "With the finished candy-shop celebration setup", cat: "Celebrations" },
    { src: "images/gallery/02.jpg", alt: "Floral backdrop with draped arches", cat: "Weddings & Bridal" },
    { src: "images/gallery/03.jpg", alt: "Fairy-garden birthday backdrop", cat: "Celebrations" },
    { src: "images/gallery/04.jpg", alt: "Rose-print sweets table", cat: "Tables & Treats" },
    { src: "images/gallery/05.jpg", alt: "Floral welcome sign", cat: "Weddings & Bridal" },
    { src: "images/gallery/06.jpg", alt: "Lavender personalized favors", cat: "Florals & Favors" },
    { src: "images/gallery/07.jpg", alt: "Long garden table setting", cat: "Tables & Treats" },
    { src: "images/gallery/08.jpg", alt: "Bridal shower backdrop with crimson drape", cat: "Weddings & Bridal" },
    { src: "images/gallery/09.jpg", alt: "Fairy-tale party set among the pines", cat: "Celebrations" },
    { src: "images/gallery/10.jpg", alt: "Rose-topped favors and treats", cat: "Florals & Favors" },
    { src: "images/gallery/11.jpg", alt: "Ceremony aisle lined with flowers", cat: "Weddings & Bridal" },
    { src: "images/gallery/12.jpg", alt: "Teddy-bear themed celebration", cat: "Celebrations" },
    { src: "images/gallery/13.jpg", alt: "Monogrammed drink bar with olive branches", cat: "Tables & Treats" },
    { src: "images/gallery/14.jpg", alt: "Bouquet beneath Arabic calligraphy", cat: "Florals & Favors" },
    { src: "images/gallery/15.jpg", alt: "White ceremony backdrop", cat: "Weddings & Bridal" },
    { src: "images/gallery/16.jpg", alt: "Personalized favors by candlelight", cat: "Florals & Favors" },
    { src: "images/gallery/17.jpg", alt: "Bridal shower corner, full view", cat: "Weddings & Bridal" },
    { src: "images/gallery/18.jpg", alt: "Capturing a finished setup on camera", cat: "Celebrations" },
    { src: "images/gallery/choc-01.jpg", alt: "Chocolates wrapped in sage with seashells and twine", cat: "Chocolate" },
    { src: "images/gallery/choc-02.jpg", alt: "Pink monogrammed chocolates for a baby welcome", cat: "Chocolate" },
    { src: "images/gallery/choc-03.jpg", alt: "Blue candy-wrapped chocolates with hot-air-balloon print", cat: "Chocolate" },
    { src: "images/gallery/choc-04.jpg", alt: "Yellow and pink personalized chocolate bars", cat: "Chocolate" },
    { src: "images/gallery/choc-05.jpg", alt: "Chocolates topped with dried berries beside garden roses", cat: "Chocolate" },
    { src: "images/gallery/choc-06.jpg", alt: "Blue chocolate truffles with illustrated wrappers", cat: "Chocolate" },
    { src: "images/gallery/choc-07.jpg", alt: "Golden chocolates with handwritten labels and flowers", cat: "Chocolate" },
    { src: "images/gallery/choc-08.jpg", alt: "Lilac chocolates with lace and a heartfelt message", cat: "Chocolate" },
    { src: "images/gallery/choc-09.jpg", alt: "Pyramid chocolate boxes with horse illustrations", cat: "Chocolate" },
    { src: "images/gallery/choc-10.jpg", alt: "Blossom-themed chocolates in pastel colours", cat: "Chocolate" },
    { src: "images/gallery/choc-11.jpg", alt: "Ocean-themed chocolate table with a whale backdrop", cat: "Chocolate" },
    { src: "images/gallery/choc-12.jpg", alt: "Gold chocolates in clear favor boxes", cat: "Chocolate" },
    { src: "images/gallery/choc-13.jpg", alt: "Pink chocolate table with roses", cat: "Chocolate" },
    { src: "images/gallery/choc-14.jpg", alt: "Hot-air-balloon chocolate corner in blue", cat: "Chocolate" },
    { src: "images/gallery/choc-15.jpg", alt: "Teal chocolates wrapped in pearl netting", cat: "Chocolate" },
    { src: "images/gallery/choc-16.jpg", alt: "Pink chocolate bars with monogram sleeves", cat: "Chocolate" },
    { src: "images/gallery/choc-17.jpg", alt: "Gingham goose-themed chocolate display", cat: "Chocolate" },
    { src: "images/gallery/choc-18.jpg", alt: "Personalized horse-themed chocolate favors", cat: "Chocolate" },
    { src: "images/gallery/choc-19.jpg", alt: "Plaid chocolates with green butterflies", cat: "Chocolate" },
    { src: "images/gallery/choc-20.jpg", alt: "Tray of blue monogrammed chocolates", cat: "Chocolate" },
    { src: "images/gallery/choc-21.jpg", alt: "Chocolates with seashells, pearls and teddy charms", cat: "Chocolate" },
    { src: "images/gallery/choc-22.jpg", alt: "Pink welcome-baby chocolates with lace sleeves", cat: "Chocolate" },
    { src: "images/gallery/choc-23.jpg", alt: "Blue truffles and winter-themed chocolate boxes", cat: "Chocolate" },
    { src: "images/gallery/choc-24.jpg", alt: "Castle-themed chocolate table with flowers", cat: "Chocolate" },
    { src: "images/gallery/choc-25.jpg", alt: "Blossom chocolates with silk flowers", cat: "Chocolate" },
    { src: "images/gallery/choc-26.jpg", alt: "Star and letter chocolate display with white roses", cat: "Chocolate" },
    { src: "images/gallery/choc-27.jpg", alt: "Yellow chocolates beside an orange floral arrangement", cat: "Chocolate" },
    { src: "images/gallery/choc-28.jpg", alt: "Blue and gold chocolate setup with balloons", cat: "Chocolate" },
    { src: "images/gallery/choc-29.jpg", alt: "Snowflake chocolate boxes with illustrated wrappers", cat: "Chocolate" },
    { src: "images/gallery/choc-30.jpg", alt: "Pyramid chocolate favors, side view", cat: "Chocolate" },
    { src: "images/gallery/choc-31.jpg", alt: "Lilac plaid chocolates with butterflies", cat: "Chocolate" },
    { src: "images/gallery/choc-32.jpg", alt: "Goose and daisy chocolate backdrop", cat: "Chocolate" },
    { src: "images/gallery/choc-33.jpg", alt: "Welcome chocolate corner with purple drape and flowers", cat: "Chocolate" }
  ],

  /* ---------- Section photos ----------
     "pos" = which part of the photo stays in view when it is cropped (CSS object-position). */
  images: {
    hero: { src: "images/hero.jpg", alt: "Portrait of Asma'a Nader", pos: "50% 30%" },
    aboutPortrait: { src: "images/about-portrait.jpg", alt: "Bouquet in hand, overlooking the valley", pos: "50% 30%" },
    aboutDetail: { src: "images/about-detail.jpg", alt: "Asma'a holding a bouquet in front of the By Asmaa calligraphy wall", pos: "62% 58%" },
    teaching: { src: "images/teaching.jpg", alt: "Art session with children", pos: "50% 40%" },
    biz1: { src: "images/biz-shop-bouquet.jpg", alt: "Bouquet in the shop window", pos: "50% 70%" },
    biz2: { src: "images/biz-wedding-car.jpg", alt: "Wedding car floral arrangement", pos: "50% 30%" },
    biz3: { src: "images/biz-candles.jpg", alt: "Handmade flower candles", pos: "50% 50%" },
    biz4: { src: "images/biz-chocolate.jpg", alt: "Chocolate decoration and styling", pos: "50% 60%" },
    biz5: { src: "images/biz-favors.jpg", alt: "Personalized favors with roses", pos: "50% 50%" },
    biz6: { src: "images/biz-noor-setup.jpg", alt: "Candy-shop themed celebration setup", pos: "50% 50%" },
    photo1: { src: "images/photo-roses-detail.jpg", alt: "Detail of roses and favors", pos: "50% 50%" },
    photo2: { src: "images/photo-drink-bar.jpg", alt: "Drink bar in golden light", pos: "50% 50%" },
    photo3: { src: "images/photo-garden-arch.jpg", alt: "Draped arch in a garden", pos: "50% 50%" },
    photo4: { src: "images/photo-candle-table.jpg", alt: "Candlelit table with red roses", pos: "50% 50%" },
    photo5: { src: "images/photo-petal-garden.jpg", alt: "Flower wall and petals in a garden", pos: "50% 60%" },
    photo6: { src: "images/photo-sweets-table.jpg", alt: "Outdoor sweets table with flowers", pos: "50% 50%" }
  }
};
