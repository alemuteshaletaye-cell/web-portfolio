const assetUrl = (relativePath: string): string =>
  `${import.meta.env.BASE_URL}${relativePath.replace(/^\/+/, '')}`;

export const BRAND = {
  legalName: 'Teshale Taye Alemu',
  displayName: 'Teshale Taye',
  studioName: 'Kavod Tech Solution',
  designLabel: 'wisdom graphics',
  phoneLocal: '0902324297',
  phoneIntl: '+251 902 324 297',
  phoneTel: 'tel:+251902324297',
  email: 'teshaletayealemu@gmail.com',
  location: 'Addis Ababa, Ethiopia',
  locationAm: 'አዲስ አበባ፣ ኢትዮጵያ',
  defaultPortrait: assetUrl('assets/aistudio/Gemini_Generated_Image_1c304a01ecbbcd33_fbe95139.png'),
  portfolioUrl: 'https://alemuteshaletaye-cell.github.io/web-portfolio/',
  portfolioDisplayUrl: 'alemuteshaletaye-cell.github.io/web-portfolio',
  ecommerceDemoUrl: 'https://alemuteshaletaye-cell.github.io/new/',
  ecommerceDemoLabel: 'alemuteshaletaye-cell.github.io/new',
  deploymentNote:
    'Static, zero-watermark, GitHub Pages & Firebase Realtime Database / Auth compatible architecture.',
} as const;

// Cleanly cropped showcase media from your real apps (status bar, hotspot badge & Chrome bar removed).
// Alternating ultra-light looping clips (.mp4) and crisp app stills (.jpg) for fast mobile scrolling.
export const MARQUEE_IMAGES: string[] = [
  assetUrl('videos/clean/reel-moments-1.mp4'),
  assetUrl('videos/clean/poster-luka.jpg'),
  assetUrl('videos/clean/reel-darik-1.mp4'),
  assetUrl('videos/clean/still-moments-pos.jpg'),
  assetUrl('videos/clean/reel-luka-1.mp4'),
  assetUrl('videos/clean/still-darik-splash.jpg'),
  assetUrl('videos/clean/reel-moments-2.mp4'),
  assetUrl('videos/clean/still-luka-hero.jpg'),
  assetUrl('videos/clean/reel-darik-2.mp4'),
  assetUrl('videos/clean/still-moments-report.jpg'),
  assetUrl('videos/clean/reel-luka-2.mp4'),
  assetUrl('videos/clean/poster-darik.jpg'),
  assetUrl('videos/clean/reel-luka-1.mp4'),
  assetUrl('videos/clean/poster-moments.jpg'),
  assetUrl('videos/clean/reel-moments-1.mp4'),
  assetUrl('videos/clean/still-darik-menu.jpg'),
  assetUrl('videos/clean/reel-darik-1.mp4'),
  assetUrl('videos/clean/still-luka-menu.jpg'),
  assetUrl('videos/clean/reel-moments-2.mp4'),
  assetUrl('videos/clean/still-darik-splash.jpg'),
  assetUrl('videos/clean/reel-luka-2.mp4'),
];

export const ABOUT_DECORATIONS = {
  moon: {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
    alt: '3D moon sculpture',
  },
  object: {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
    alt: '3D geometric form',
  },
  lego: {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
    alt: '3D modular block sculpture',
  },
  group: {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
    alt: '3D visual composition group',
  },
} as const;

export interface ServiceItem {
  number: string;
  name: string;
  nameAm: string;
  description: string;
  descriptionAm: string;
  highlight?: string;
  highlightAm?: string;
  bestFor: string;
  bestForAm: string;
  timeline: string;
  timelineAm: string;
  included: string[];
  includedAm: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    name: '3D Modeling',
    nameAm: '3D ሞዴሊንግ',
    description:
      'Custom 3D objects, apparel silhouettes, product mockups, packaging, and architectural spaces crafted for e-commerce stores, hospitality showcases, print, and social storytelling.',
    descriptionAm:
      'ለኢኮመርስ ሱቆች፣ ለልብስ ቤቶች፣ ለምግብና መጠጥ ፓኬጂንግ እና የውስጥ ዲዛይኖች ዝርዝር 3D ሞዴሎችን መስራት።',
    bestFor: 'E-commerce brands, clothing stores, packaging & product launches',
    bestForAm: 'የኢኮመርስ ብራንዶች፣ የልብስ ቤቶች፣ ምርት አስተዋዋቂዎች እና ካፌዎች',
    timeline: '3–7 days',
    timelineAm: 'ከ3–7 ቀናት',
    included: [
      'Custom geometry tailored to your exact product, apparel, or emblem dimensions',
      'Apparel, footwear, bottle, packaging, or cafe cup 3D mockups',
      'Multiple angles optimized for websites, online catalogs, and print banners',
      'Clean revision rounds until proportions and details match your brand',
    ],
    includedAm: [
      'ለምርትዎ ወይም ለልብስ/እቃዎ ትክክለኛ ልኬት የተሰራ 3D ሞዴል',
      'ልብስ፣ ጫማ፣ ፓኬጂንግ ወይም የካፌ ስኒ 3D ሞክአፕ',
      'ለዌብሳይት፣ ለኦንላይን ካታሎግ እና ለፕሪንት ባነር የሚሆኑ የተለያዩ ማዕዘኖች',
      'ዝርዝሮቹ ከብራንድዎ ጋር እስኪስማሙ ድረስ የማስተካከያ እድል',
    ],
  },
  {
    number: '02',
    name: 'Rendering',
    nameAm: 'ፎቶሪሊስቲክ ሬንደሪንግ',
    description:
      'Photorealistic renders with studio lighting, real fabric textures, and crisp material reflections — making your e-commerce products, clothing lines, menus, and interiors look ready for commercial launch.',
    descriptionAm:
      'የኢኮመርስ ምርቶችዎን፣ የልብስ መስመሮችን፣ የካፌ ሜኑ ምግቦችንና የውስጥ ዲዛይኖችን በእውነተኛ ብርሃንና ቁስ ስሜት (photorealistic) አሳምሮ ማውጣት።',
    bestFor: 'E-commerce storefronts, clothing lookbooks, menu banners & ads',
    bestForAm: 'የኢኮመርስ ድረ-ገጾች፣ የልብስ ካታሎጎች፣ የሜኑ ባነሮች እና ማስታወቂያዎች',
    timeline: '2–5 days',
    timelineAm: 'ከ2–5 ቀናት',
    included: [
      'High-resolution PNG/WebP stills for web hero sliders and e-commerce catalogs',
      'Custom studio, daylight, or moody dark-theme lighting setups',
      'Fabric grain, metallic foil, glass, condensation & wood texture realism',
      'Print-ready CMYK exports for posters, roll-up banners, and table cards',
    ],
    includedAm: [
      'ለዌብሳይት እና ኦንላይን ካታሎግ ጥራታቸውን የጠበቁ PNG/WebP ምስሎች',
      'የስቱዲዮ፣ የፀሐይ ብርሃን ወይም ጨለማ ፕሪሚየም ብርሃን አቀማመጥ',
      'የጨርቅ፣ ብረት፣ መስታወት እና እንጨት እውነተኛ ቴክስቸር',
      'ለፖስተር፣ ሮል-አፕ ባነር እና የጠረጴዛ QR ካርድ ዝግጁ የፕሪንት ፋይሎች',
    ],
  },
  {
    number: '03',
    name: 'Motion Design',
    nameAm: 'ሞሽን ዲዛይን',
    description:
      'Scroll-stopping animations, 3D crown emblem reveals (like Kabnesh), clothing drop reels, promo hero sliders, and short looping product clips built to load fast on Ethiopian mobile networks.',
    descriptionAm:
      'ለTikTok፣ Reels፣ ቴሌግራም እና ዌብሳይት ሂሮ ስላይደሮች የሚሆኑ ፈጣን አኒሜሽኖች፣ የአርማ/ዘውድ መግለጫዎች እና የምርት ማስታወቂያ ቪዲዮዎች።',
    bestFor: 'Social campaigns, seasonal promos, app launches & hero banners',
    bestForAm: 'የማህበራዊ ሚዲያ ዘመቻዎች፣ የበዓል ፕሮሞሽኖች እና የአዲስ ምርት ምርቃት',
    timeline: '3–7 days',
    timelineAm: 'ከ3–7 ቀናት',
    included: [
      'Short vertical (9:16) & landscape (16:9) promo reels for TikTok/Instagram',
      'Seamless muted looping MP4/WebM clips optimized for web hero headers',
      'Animated logos, crown emblems, menu specials & festive offer overlays',
      'Clean motion pacing paired with crisp kinetic typography',
    ],
    includedAm: [
      'ለTikTok/Instagram 9:16 እና ለዌብሳይት 16:9 አጫጭር ማስታወቂያ ቪዲዮዎች',
      'በድረ-ገጽ ላይ ሳይከብዱ የሚጫወቱ ድምፅ የሌላቸው MP4/WebM ሉፕ ክሊፖች',
      'አኒሜትድ አርማዎች፣ ዘውድ ኤምብሌሞች እና የበዓል ቅናሽ ባነሮች',
      'ማራኪ እንቅስቃሴና ግልጽ ፊደላት (kinetic typography)',
    ],
  },
  {
    number: '04',
    name: 'Branding',
    nameAm: 'ብራንዲንግ እና ግራፊክ ዲዛይን',
    description:
      'Complete visual identities created under Kavod Tech Solution & wisdom graphics — logos, crown emblems, e-commerce product catalogs, clothing store lookbooks, book covers, and printable QR cards.',
    descriptionAm:
      'በKavod Tech Solution እና wisdom graphics የሚሰራ ሙሉ የብራንድ መታወቂያ — አርማዎች፣ ዘውድ ምልክቶች፣ የኢኮመርስና የልብስ ቤት ካታሎጎች፣ የመጽሐፍ ሽፋኖች እና የጠረጴዛ QR ካርዶች።',
    bestFor: 'New businesses, cafes, e-commerce stores & authors',
    bestForAm: 'አዲስ ንግዶች፣ ካፌዎች፣ የኢኮመርስ ሱቆች እና ደራሲያን',
    timeline: '5–10 days',
    timelineAm: 'ከ5–10 ቀናት',
    included: [
      'Primary logo, monogram/emblem & light/dark background variants',
      'Color palette, typography pairing & consistent brand guideline sheet',
      'Retail & apparel catalogs, boutique lookbooks & price lists',
      'Editorial book cover artwork, packaging labels & printable table QR stands',
    ],
    includedAm: [
      'ዋና አርማ፣ ምልክት (emblem) እና ለነጭ/ጥቁር ጀርባ የሚሆኑ ቅጂዎች',
      'የቀለም ምርጫ፣ ፊደላት እና ወጥ የብራንድ መመሪያ',
      'የችርቻሮና የልብስ ቤት ካታሎጎች፣ ሉክቡኮች እና የዋጋ ዝርዝሮች',
      'የመጽሐፍ ሽፋን ዲዛይን፣ የፓኬጂንግ ሌብሎች እና ለፕሪንት ዝግጁ የQR ካርዶች',
    ],
  },
  {
    number: '05',
    name: 'Web Design',
    nameAm: 'ዌብ ዲዛይን፣ ኢኮመርስ እና ወረቀት አልባ ሲስተሞች',
    description:
      'High-converting e-commerce websites, retail storefronts, and full paperless cafe/restaurant systems — including QR Digital Menus, Firebase Live POS, Kitchen Display, Cashier Queue, Stock Inventory, 30/90-day reports, and Telebirr/CBE manual verification.',
    descriptionAm:
      'ለኦንላይን ሱቆች፣ የልብስ ቤቶች እና ካፌ/ሬስቶራንቶች ዘመናዊ የኢኮመርስ (E-Commerce) ድረ-ገጾች እና ሙሉ ወረቀት አልባ ሲስተሞች — QR ሜኑ፣ Firebase Live POS፣ የኪችን ስክሪን፣ ካሸር፣ የእቃ ክምችት፣ የ30/90 ቀን ሪፖርት እና Telebirr/CBE ማረጋገጫ።',
    highlight: 'E-Commerce Websites · Paperless QR & POS · Telebirr/CBE Verification',
    highlightAm: 'የኢኮመርስ ድረ-ገጾች · ወረቀት አልባ QR & POS · Telebirr/CBE ማረጋገጫ',
    bestFor: 'E-commerce stores, boutiques, cafes, restaurants & retail brands',
    bestForAm: 'የኢኮመርስ ሱቆች፣ ቡቲኮች፣ ካፌዎች፣ ሬስቶራንቶች እና የንግድ ድርጅቶች',
    timeline: '5–21 days',
    timelineAm: 'ከ5–21 ቀናት',
    included: [
      'Bilingual Amharic & English mobile-first UI (fast on 3G/4G phones)',
      'Custom E-Commerce storefront with cart, filtering & order inquiry flow',
      'Paperless QR Digital Menu & separate Role URLs (Kitchen, Delivery, POS)',
      'Live Firebase inventory tracking, low-stock alerts & 30/90-day revenue summary',
      'One-tap copy Telebirr / CBE accounts with manual receipt verification flow',
      'Waiter call alert, Word/CSV export, staff training & zero-watermark hosting',
    ],
    includedAm: [
      'በአማርኛ እና እንግሊዝኛ የሚሰራ፣ በሞባይል 3G/4G ላይ ፈጣን ዲዛይን',
      'ካርት፣ ፍለጋ እና ቀጥታ ማዘዣ ያለው የኢኮመርስ (E-Commerce) ድረ-ገጽ',
      'ወረቀት አልባ QR ሜኑ እና የስራ ሚና ሊንኮች (ኪችን፣ ዴሊቨሪ እና POS)',
      'የቀጥታ Firebase የእቃ ክምችት ቁጥጥር እና የ30/90 ቀን የገቢ ሪፖርት',
      'በአንድ ንኪ የሚኮፒ Telebirr/CBE ሂሳብ እና የክፍያ ማረጋገጫ ፍሰት',
      'አስተናጋጅ መጥሪያ፣ Word/CSV ሪፖርት፣ የሰራተኛ ስልጠና እና ነፃ ሆስቲንግ',
    ],
  },
];

export interface ProjectItem {
  id: string;
  number: string;
  category: string;
  categoryAm: string;
  title: string;
  titleAm: string;
  subtitle: string;
  subtitleAm: string;
  summary: string;
  summaryAm: string;
  deliverables: string[];
  deliverablesAm: string[];
  stack: string[];
  externalUrl: string;
  externalLabel: string;
  year: string;
  location: string;
  col1Image1: string;
  col1Image2: string;
  col2Image: string;
  col1Video1?: string;
  col1Video2?: string;
  col2Video?: string;
  highlights: {
    label: string;
    labelAm: string;
    detail: string;
    detailAm: string;
  }[];
  previewType: 'pos-qr' | 'delivery-menu' | 'role-pos';
}

// Live screen recordings attached directly from /public/assets/aistudio/
export const PROJECTS: ProjectItem[] = [
  {
    id: 'moments-cafe',
    number: '01',
    category: 'Live Web App & POS',
    categoryAm: 'ቀጥታ ዌብ አፕ እና POS',
    title: 'Moments Cafe & Restaurant',
    titleAm: 'ሞመንትስ ካፌ እና ሬስቶራንት',
    subtitle: 'Full Paperless POS, Kitchen Display, Inventory & 30/90-Day Reports',
    subtitleAm: 'ሙሉ ወረቀት አልባ POS፣ የኪችን ስክሪን፣ የእቃ ክምችት እና የ30/90 ቀን ሪፖርት',
    summary:
      'Complete production hospitality platform for Moments Cafe & Restaurant in Addis Ababa. Guests enter through a branded splash screen, toggle Amharic/English instantly, browse categorized Breakfast, Pasta, Salads, Smoothies & Coffee, call waiters, and pay via one-tap Telebirr/CBE copy accounts. Behind the scenes, staff operate Kitchen Display, Cashier POS, QR vs POS revenue split, 20-table grid, live Firebase stock inventory, and 30/90-day reports.',
    summaryAm:
      'ለሞመንትስ ካፌ እና ሬስቶራንት የተሰራ ሙሉ ወረቀት አልባ ስርዓት። ደንበኞች በአማርኛ/እንግሊዝኛ ሜኑውን ያያሉ፣ አስተናጋጅ ይጠራሉ፣ በTelebirr/CBE ሂሳብ በአንድ ንኪ ይከፍላሉ። ሰራተኞች ደግሞ የኪችን ስክሪን፣ የካሸር POS፣ የ20 ጠረጴዛ መቆጣጠሪያ፣ የእቃ ክምችት (Inventory) እና የ30/90 ቀን የገቢ ሪፖርትን በቀጥታ ይቆጣጠራሉ።',
    deliverables: [
      'Branded Splash Screen & Seasonal Hero Animations',
      'Bilingual Amharic / English Paperless QR Menu',
      'Kitchen Order Display & 20-Table Live Status Grid',
      'Cashier POS, One-Tap Telebirr/CBE Accounts & QR vs POS Split',
      'Stock Inventory Alerts & 30/90-Day Revenue Forecast',
      'Waiter Call Alert & Exportable Word / Report Summaries',
    ],
    deliverablesAm: [
      'የብራንድ መግቢያ ገጽ እና የበዓል አኒሜሽን ባነሮች',
      'በአማርኛ እና እንግሊዝኛ የሚሰራ ወረቀት አልባ QR ሜኑ',
      'የኪችን ትዕዛዝ መቆያ እና የ20 ጠረጴዛ የቀጥታ መከታተያ',
      'ካሸር POS፣ የTelebirr/CBE አንድ-ንኪ ኮፒ እና የQR vs POS ገቢ ክፍፍል',
      'የዕለት ተዕለት የእቃ ክምችት ቁጥጥር እና የ30/90 ቀን ሪፖርት',
      'አስተናጋጅ መጥሪያ እና የWord/ሪፖርት ማውረጃ',
    ],
    stack: ['React', 'TypeScript', 'Firebase Live RTDB', 'Tailwind CSS', 'GitHub Pages'],
    externalUrl: 'https://alemuteshaletaye-cell.github.io/momentscafeET/',
    externalLabel: 'momentscafeET',
    year: '2025–2026',
    location: 'Addis Ababa, Ethiopia',
    col1Image1: assetUrl('videos/clean/still-moments-pos.jpg'),
    col1Image2: assetUrl('videos/clean/still-moments-report.jpg'),
    col2Image: assetUrl('videos/clean/poster-moments.jpg'),
    col2Video: assetUrl('videos/clean/moments-full.mp4'),
    highlights: [
      {
        label: 'Kitchen & Table Grid',
        labelAm: 'ኪችን እና ጠረጴዛዎች',
        detail: 'Live order queue plus 20-table color-coded tracking across the floor.',
        detailAm: 'የቀጥታ የኪችን ትዕዛዝ መቆያ እና የ20 ጠረጴዛዎች ሁኔታ መከታተያ።',
      },
      {
        label: 'Inventory & Reports',
        labelAm: 'እቃ ክምችት እና ሪፖርት',
        detail: 'Tracks stock levels, low-stock warnings, and 30/90-day revenue totals.',
        detailAm: 'የእቃ ክምችት መጠን፣ ማስጠንቀቂያዎች እና የ30/90 ቀን ገቢ ድምር።',
      },
      {
        label: 'Paperless Payments',
        labelAm: 'ወረቀት አልባ ክፍያ',
        detail: 'One-tap Telebirr/CBE account copy and QR vs Walk-in POS tracking.',
        detailAm: 'በአንድ ንኪ Telebirr/CBE ኮፒ እና የQR vs POS ገቢ ክፍፍል።',
      },
    ],
    previewType: 'pos-qr',
  },
  {
    id: 'luka-coffee',
    number: '02',
    category: 'Specialty Coffee App',
    categoryAm: 'ስፔሻሊቲ ቡና ዌብ አፕ',
    title: 'Luka Coffee',
    titleAm: 'ሉካ ቡና (Luka Coffee)',
    subtitle: 'Hero Slider, Bilingual QR Menu, Takeaway & Delivery App Hub',
    subtitleAm: 'አኒሜትድ ሂሮ ስላይደር፣ የሁለት ቋንቋ QR ሜኑ እና የዴሊቨሪ አፕ ማገናኛ',
    summary:
      'High-speed specialty coffee web application featuring an animated cold-brew & iced-latte hero slider (Nocturne Cold Brew, Caramel Dusk, Special Avocado Juice), bilingual Amharic/English switching, instant search & category filtering, Dine-in / Takeaway switcher, Firebase Live order sync, and direct Android & iPhone Luka Delivery download integration.',
    summaryAm:
      'ለሉካ ስፔሻሊቲ ቡና የተሰራ ፈጣን ዌብ አፕሊኬሽን። የቀዘቀዘ ቡናና ጁስ አኒሜትድ ሂሮ ስላይደር፣ የአማርኛ/እንግሊዝኛ ቋንቋ መቀየሪያ፣ ፈጣን ፍለጋ፣ የTakeaway/Dine-in ምርጫ፣ Firebase Live ትዕዛዝ ማስተላለፊያ እና የAndroid/iPhone Luka Delivery አፕ ማውረጃ አካቷል።',
    deliverables: [
      'Animated Specialty Drink Hero Slider',
      'Instant Search, Category Tabs & ETB Pricing',
      'Firebase Live Sync & Takeaway/Dine-in Cart',
      'Android & iPhone Delivery App Download Strip',
      'Bilingual Amharic / English Toggle & Waiter Call',
    ],
    deliverablesAm: [
      'አኒሜትድ የስፔሻሊቲ መጠጦች ሂሮ ስላይደር',
      'ፈጣን የምግብ ፍለጋ፣ ምድቦች እና የETB ዋጋ ዝርዝር',
      'Firebase Live ትዕዛዝ እና Takeaway/Dine-in ካርት',
      'የAndroid እና iPhone ዴሊቨሪ አፕ ማገናኛ',
      'የአማርኛ/እንግሊዝኛ መቀየሪያ እና አስተናጋጅ መጥሪያ',
    ],
    stack: ['React', 'Firebase Live', 'Bilingual UI', 'Motion Sliders', 'GitHub Pages'],
    externalUrl: 'https://alemuteshaletaye-cell.github.io/lukacoffee/',
    externalLabel: 'lukacoffee',
    year: '2025–2026',
    location: 'Addis Ababa, Ethiopia',
    col1Image1: assetUrl('videos/clean/still-luka-menu.jpg'),
    col1Image2: assetUrl('videos/clean/still-luka-hero.jpg'),
    col2Image: assetUrl('videos/clean/poster-luka.jpg'),
    col2Video: assetUrl('videos/clean/luka-full.mp4'),
    highlights: [
      {
        label: 'Hero Promotions',
        labelAm: 'ሂሮ ፕሮሞሽኖች',
        detail: 'Dynamic slides spotlighting seasonal cold brews, lattes, and fresh juices.',
        detailAm: 'ወቅታዊ መጠጦችንና ስፔሻሎችን የሚያስተዋውቅ አኒሜትድ ስላይደር።',
      },
      {
        label: 'Delivery Hub',
        labelAm: 'ዴሊቨሪ ማገናኛ',
        detail: 'One-tap Android & iPhone app strip built directly into the menu flow.',
        detailAm: 'ለAndroid እና iPhone ደንበኞች ቀጥታ የዴሊቨሪ አፕ ማውረጃ።',
      },
      {
        label: 'Mobile Speed',
        labelAm: 'የሞባይል ፍጥነት',
        detail: 'Zero-watermark static build running fast on everyday Ethiopian mobile data.',
        detailAm: 'በኢትዮጵያ ሞባይል ኢንተርኔት ላይ በፍጥነት የሚከፈት ቀላል ሲስተም።',
      },
    ],
    previewType: 'delivery-menu',
  },
  {
    id: 'darik-coffee',
    number: '03',
    category: 'Multi-Role Cafe System',
    categoryAm: 'ባለ ብዙ ሚና ካፌ ሲስተም',
    title: 'Darik Coffee',
    titleAm: 'ዳሪክ ቡና (Darik Coffee)',
    subtitle: 'Lion Brand Splash, Role URLs (QR, Kitchen, Delivery & POS) & Full Menu',
    subtitleAm: 'የአንበሳ አርማ መግቢያ፣ የስራ ሚና ሊንኮች (QR፣ ኪችን፣ ዴሊቨሪ እና POS)',
    summary:
      'Complete cloud-synced digital cafe & restaurant platform for Darik Coffee (est. 2011 E.C.). Opens with a regal animated lion emblem splash screen, dynamic burger & iced coffee promo slider, and dedicated Role URLs separating QR Menu, Kitchen (Role 1), Delivery (Role 2), and Cashier POS & Manager (Role 3) — alongside Ethiopian breakfast classics like Chechebsa, Firfir & Tegabino.',
    summaryAm:
      'ለዳሪክ ቡና (ከ2011 ዓ.ም.) የተሰራ ሙሉ በክላውድ የሚመሳሰል ሲስተም። በአንበሳ አርማ መግቢያ ይጀምራል፣ የበርገርና አይስድ ኮፊ ስላይደር አለው፣ እንዲሁም QR ሜኑ፣ ኪችን (ሮል 1)፣ ዴሊቨሪ (ሮል 2) እና ካሸር POS/ማኔጀር (ሮል 3) የሚለያዩ ሊንኮችን ከጨጨብሳ፣ ፍርፍርና ተጋቢኖ ሙሉ ሜኑ ጋር አጣምሮ ይዟል።',
    deliverables: [
      'Animated Lion Emblem Splash Screen (Est. 2011 E.C.)',
      'Dedicated Role URLs (QR, Kitchen 1, Delivery 2, POS 3)',
      'Promo Banner Slider & Live Cloud Sync Indicator',
      'Full Ethiopian & Western Menu with Category Icons & Search',
      'Waiter Call, Delivery Ordering & Amharic/English Switcher',
    ],
    deliverablesAm: [
      'የዳሪክ ቡና አንበሳ አርማ አኒሜትድ መግቢያ (ከ2011 ዓ.ም.)',
      'የተለያዩ የስራ ሚና ሊንኮች (QR፣ ኪችን 1፣ ዴሊቨሪ 2 እና POS 3)',
      'የምግብና መጠጥ ፕሮሞ ስላይደር እና የቀጥታ ክላውድ ማመሳሰል',
      'የኢትዮጵያ ባህላዊ እና ዘመናዊ ምግቦች ሙሉ ሜኑ ከፍለጋ ጋር',
      'አስተናጋጅ መጥሪያ፣ ዴሊቨሪ እና አማርኛ/እንግሊዝኛ መቀየሪያ',
    ],
    stack: ['React', 'Role-Based Routing', 'Live Cloud Sync', 'Bilingual UI', 'GitHub Pages'],
    externalUrl: 'https://alemuteshaletaye-cell.github.io/DAROK-FULL/',
    externalLabel: 'DAROK-FULL',
    year: '2025–2026',
    location: 'Addis Ababa, Ethiopia',
    col1Image1: assetUrl('videos/clean/still-darik-splash.jpg'),
    col1Image2: assetUrl('videos/clean/still-darik-menu.jpg'),
    col2Image: assetUrl('videos/clean/poster-darik.jpg'),
    col2Video: assetUrl('videos/clean/darik-full.mp4'),
    highlights: [
      {
        label: 'Role-Based Access',
        labelAm: 'በሚና የተከፋፈሉ ሊንኮች',
        detail: 'Separate URLs keep Kitchen, Delivery, Cashier POS & Manager focused.',
        detailAm: 'ኪችን፣ ዴሊቨሪ፣ ካሸር እና ማኔጀር እያንዳንዳቸው የራሳቸው ገጽ አላቸው።',
      },
      {
        label: 'Cloud Sync',
        labelAm: 'የቀጥታ ክላውድ ማመሳሰል',
        detail: 'Every table order updates staff screens instantaneously without paper tickets.',
        detailAm: 'ያለ ወረቀት እያንዳንዱ ትዕዛዝ ወዲያውኑ በሁሉም ሰራተኞች ስክሪን ይታያል።',
      },
      {
        label: 'Rich Local Menu',
        labelAm: 'ሀገርኛና ዘመናዊ ሜኑ',
        detail: 'Chechebsa, Firfir, Egg Sandwich, Tegabino & drinks beautifully photographed.',
        detailAm: 'ጨጨብሳ፣ ፍርፍር፣ ሳንድዊች፣ ተጋቢኖ እና መጠጦች በጥራት ፎቶ ተቀርበዋል።',
      },
    ],
    previewType: 'role-pos',
  },
];

export interface PackageGroup {
  heading: string;
  headingAm: string;
  points: string[];
  pointsAm: string[];
}

export interface PricingPackage {
  id: string;
  tier: string;
  tierAm: string;
  title: string;
  titleAm: string;
  priceLabel: string;
  priceLabelAm: string;
  cadence: string;
  cadenceAm: string;
  bestFor: string;
  bestForAm: string;
  summary: string;
  summaryAm: string;
  groups: PackageGroup[];
  handover: string;
  handoverAm: string;
  featured?: boolean;
}

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'paperless-starter',
    tier: 'Starter',
    tierAm: 'መነሻ (Starter)',
    title: 'Paperless QR Menu & Digital Catalog',
    titleAm: 'ወረቀት አልባ QR ሜኑ እና ዲጂታል ካታሎግ',
    priceLabel: 'Custom ETB Quote',
    priceLabelAm: 'በስምምነት (ETB)',
    cadence: 'One-time setup · 5–7 days',
    cadenceAm: 'አንድ ጊዜ ክፍያ · 5–7 ቀናት',
    bestFor: 'Cafeterias, coffee bars, bakeries, small clothing shops & boutiques',
    bestForAm: 'ካፍቴሪያዎች፣ ካፌዎች፣ ዳቦ ቤቶች እና አነስተኛ የልብስ ቤቶች',
    summary:
      'Replace printed paper menus and booklets with a fast, mobile-first bilingual web experience customers scan instantly at the table or counter.',
    summaryAm:
      'የተታተሙ የወረቀት ሜኑዎችንና ካታሎጎችን በፈጣን፣ በአማርኛ እና እንግሊዝኛ በሚሰራ ዲጂታል ዌብሳይት ይተኩ።',
    groups: [
      {
        heading: 'Core Digital Experience',
        headingAm: 'ዋናው ዲጂታል ስርዓት',
        points: [
          'Mobile-first QR menu or catalog organized by clear categories & search',
          'Full bilingual Amharic & English toggle with crisp typography',
          'Product photos, ETB pricing, specials badge & instant contact/call bar',
        ],
        pointsAm: [
          'በምድብና በፍለጋ የተደራጀ የሞባይል QR ሜኑ ወይም ካታሎግ',
          'በአማርኛ እና እንግሊዝኛ ወዲያውኑ የሚቀየር ጽሁፍ',
          'የምርት ፎቶዎች፣ የETB ዋጋ፣ ስፔሻል ምልክት እና ቀጥታ መደወያ',
        ],
      },
      {
        heading: 'Print & Brand Assets',
        headingAm: 'ፕሪንት እና ብራንዲንግ',
        points: [
          'Print-ready table/counter QR card designs by wisdom graphics',
          'Free, zero-watermark GitHub Pages hosting configuration',
        ],
        pointsAm: [
          'በ wisdom graphics የተዘጋጁ የጠረጴዛ/ካውንተር QR ካርድ ዲዛይኖች',
          'ነፃ እና ምልክት የሌለበት GitHub Pages ሆስቲንግ ማስተካከያ',
        ],
      },
    ],
    handover: 'Delivered live URL + print-ready QR files + quick update guide.',
    handoverAm: 'ቀጥታ የሚሰራ ሊንክ + የፕሪንት QR ፋይሎች + ቀላል የአጠቃቀም መመሪያ።',
  },
  {
    id: 'smart-cafe-pos',
    tier: 'Flagship',
    tierAm: 'ዋናው (Flagship)',
    title: 'Kavod Smart Cafe & Restaurant POS Suite',
    titleAm: 'Kavod ስማርት ካፌና ሬስቶራንት POS ሙሉ ስርዓት',
    priceLabel: 'Custom ETB Quote',
    priceLabelAm: 'በስምምነት (ETB)',
    cadence: 'Complete system · 2–3 weeks',
    cadenceAm: 'ሙሉ ስርዓት · 2–3 ሳምንታት',
    bestFor: 'Full-service cafes, restaurants & multi-branch coffee houses',
    bestForAm: 'ሙሉ አገልግሎት ለሚሰጡ ካፌዎች፣ ሬስቶራንቶች እና ባለ ቅርንጫፍ ቡና ቤቶች',
    summary:
      'Modeled directly on Moments Cafe, Luka Coffee & Darik Coffee — unify ordering, kitchen, delivery, cashier POS, inventory, payments, and reporting in one paperless system.',
    summaryAm:
      'ልክ እንደ Moments Cafe፣ Luka Coffee እና Darik Coffee — ትዕዛዝን፣ ኪችንን፣ ዴሊቨሪን፣ ካሸር POSን፣ የእቃ ክምችትን፣ ክፍያን እና ሪፖርትን በአንድ ወረቀት አልባ ስርዓት ያገናኙ።',
    groups: [
      {
        heading: 'Guest Ordering & Engagement',
        headingAm: 'የደንበኞች ትዕዛዝ እና አገልግሎት',
        points: [
          'Animated splash screen, seasonal hero slider & festive promos',
          'Bilingual QR Menu, Takeaway / Dine-in / Delivery cart & waiter call alert',
          'Spin & Win guest loyalty wheel & Android/iPhone delivery app links',
        ],
        pointsAm: [
          'የብራንድ መግቢያ ገጽ፣ አኒሜትድ ሂሮ ስላይደር እና የበዓል ቅናሾች',
          'የሁለት ቋንቋ QR ሜኑ፣ Takeaway/Dine-in/Delivery እና አስተናጋጅ መጥሪያ',
          'Spin & Win ሽልማት እና የAndroid/iPhone ዴሊቨሪ አፕ ማገናኛ',
        ],
      },
      {
        heading: 'Role URLs & Staff Operations',
        headingAm: 'የሰራተኞች እና የስራ ሚና ገጾች',
        points: [
          'Dedicated Role URLs: Guest QR, Kitchen Display (Role 1), Delivery (Role 2), POS & Manager (Role 3)',
          'Live Firebase Realtime Sync, 20+ table grid & paperless order tickets',
          'Stock inventory tracker with automatic low-stock warnings',
        ],
        pointsAm: [
          'የተለያዩ ሊንኮች፡ QR ሜኑ፣ ኪችን (1)፣ ዴሊቨሪ (2) እና ካሸር POS/ማኔጀር (3)',
          'የቀጥታ Firebase ማመሳሰል፣ የ20+ ጠረጴዛ መከታተያ እና ወረቀት አልባ ትዕዛዞች',
          'የእቃ ክምችት (Inventory) መቆጣጠሪያ እና የማለቅ ማስጠንቀቂያ',
        ],
      },
      {
        heading: 'Payments & Reporting',
        headingAm: 'ክፍያ እና ሪፖርቶች',
        points: [
          'One-tap copy Telebirr & CBE accounts + manual reference verification workflow',
          'QR vs Walk-in POS split, 30/90-day revenue forecast & Word/CSV exports',
        ],
        pointsAm: [
          'በአንድ ንኪ የሚኮፒ Telebirr/CBE ሂሳብ እና የክፍያ ማረጋገጫ ፍሰት',
          'የQR vs POS ገቢ ክፍፍል፣ የ30/90 ቀን ሪፖርት እና Word/CSV ማውረጃ',
        ],
      },
    ],
    handover: 'Firebase setup + live deployment + QR table cards + hands-on staff training.',
    handoverAm: 'Firebase ማስተካከያ + ቀጥታ ማስነሻ + የጠረጴዛ QR ካርዶች + የሰራተኞች ስልጠና።',
    featured: true,
  },
  {
    id: 'ecommerce-retail',
    tier: 'E-Commerce',
    tierAm: 'ኢኮመርስ (E-Commerce)',
    title: 'E-Commerce & Clothing Store Website',
    titleAm: 'የኢኮመርስ እና የልብስ ቤት ድረ-ገጽ',
    priceLabel: 'Custom ETB Quote',
    priceLabelAm: 'በስምምነት (ETB)',
    cadence: 'Full storefront · 1–2 weeks',
    cadenceAm: 'ሙሉ ኦንላይን ሱቅ · 1–2 ሳምንታት',
    bestFor: 'Retailers, clothing brands, boutiques & online sellers',
    bestForAm: 'የኦንላይን ሻጮች፣ የልብስ ብራንዶች፣ ቡቲኮች እና የንግድ ድርጅቶች',
    summary:
      'Turn browsers into buyers with a crisp paperless e-commerce storefront featuring fast category filtering, shopping cart, product detail views, and instant Telebirr/CBE or phone order flows.',
    summaryAm:
      'ምርቶችዎን በፈጣን ፍለጋ፣ ካርት እና ቀጥታ የTelebirr/CBE ወይም የስልክ ማዘዣ ስርዓት በማቅረብ ሽያጭዎን የሚያሳድግ ዘመናዊ የኢኮመርስ ድረ-ገጽ።',
    groups: [
      {
        heading: 'Storefront & Checkout Flow',
        headingAm: 'ኦንላይን ሱቅ እና ማዘዣ',
        points: [
          'Category filtering, search, product cards & quick-view details',
          'Size, colorway & pricing options with smooth mobile cart experience',
          'Direct Telebirr/CBE order instructions & one-tap call/inquiry links',
        ],
        pointsAm: [
          'በምድብ መፈለጊያ፣ የምርት ካርዶች እና ፈጣን ዝርዝር እይታ',
          'የመጠን፣ ቀለም እና ዋጋ ምርጫ ከቀላል የሞባይል ካርት ጋር',
          'የTelebirr/CBE ማዘዣ መመሪያ እና ቀጥታ ስልክ/መልዕክት ማገናኛ',
        ],
      },
      {
        heading: 'Visual Production Option',
        headingAm: 'ተጨማሪ የምስል አገልግሎት',
        points: [
          'Optional 3D product mockups, promo reels & printable PDF catalog',
          'Amharic & English product copy + zero-fee static hosting',
        ],
        pointsAm: [
          'ተጨማሪ 3D የምርት ሞክአፕ፣ ፕሮሞ ቪዲዮ እና PDF ካታሎግ',
          'በአማርኛ እና እንግሊዝኛ ዝግጅት + ነፃ ሆስቲንግ',
        ],
      },
    ],
    handover: 'Published storefront URL + editable product catalog + launch social graphics.',
    handoverAm: 'ቀጥታ የሚሰራ ድረ-ገጽ + በቀላሉ የሚቀየር የምርት ዝርዝር + የማስተዋወቂያ ግራፊክስ።',
  },
  {
    id: 'creative-studio',
    tier: 'Creative Studio',
    tierAm: 'ክሬቲቭ ስቱዲዮ (Studio)',
    title: '3D Visuals, Motion Design & Branding Pack',
    titleAm: '3D ምስሎች፣ ሞሽን ዲዛይን እና ብራንዲንግ',
    priceLabel: 'Project-based',
    priceLabelAm: 'በፕሮጀክት መጠን',
    cadence: 'Flexible sprint · 3–10 days',
    cadenceAm: 'በፍጥነት · 3–10 ቀናት',
    bestFor: 'Startups, apparel brands, authors, events & restaurants upgrading visuals',
    bestForAm: 'አዲስ ድርጅቶች፣ የልብስ ብራንዶች፣ ደራሲያን እና ሬስቶራንቶች',
    summary:
      'Standout visual craft under wisdom graphics & Kavod Tech Solution — combining 3D modeling, realistic rendering, motion reels, crown emblems (Kabnesh), and editorial book covers (Bekuma Sura).',
    summaryAm:
      'በ wisdom graphics እና Kavod Tech Solution የሚሰራ የላቀ የቪዥዋል ስራ — 3D ሞዴሊንግ፣ ሬንደሪንግ፣ ሞሽን ቪዲዮዎች፣ ዘውድ ኤምብሌሞች (Kabnesh) እና የመጽሐፍ ሽፋኖች (Bekuma Sura)።',
    groups: [
      {
        heading: 'Identity & Print Craft',
        headingAm: 'መታወቂያ እና ፕሪንት ስራዎች',
        points: [
          'Logo, metallic emblem or crest design with full brand color sheet',
          'Book covers, product & retail catalogs, flyers, banners & packaging labels',
        ],
        pointsAm: [
          'አርማ፣ ብረታማ ዘውድ/ኤምብሌም እና የቀለም መመሪያ',
          'የመጽሐፍ ሽፋን፣ የምርትና ችርቻሮ ካታሎግ፣ ፍላየር፣ ባነር እና ሌብል',
        ],
      },
      {
        heading: '3D & Motion Output',
        headingAm: '3D እና ሞሽን ውጤቶች',
        points: [
          'High-res 3D product renders tailored for web, billboards & Instagram',
          'Short 9:16 & 16:9 looping animations & logo reveal videos',
        ],
        pointsAm: [
          'ለዌብ፣ ለቢልቦርድ እና ማህበራዊ ሚዲያ ጥራት ያላቸው 3D ሬንደሮች',
          'አጫጭር 9:16 እና 16:9 አኒሜሽን እና የአርማ መግለጫ ቪዲዮዎች',
        ],
      },
    ],
    handover: 'Source & export files in PNG, PDF (CMYK), WebP, and MP4/WebM.',
    handoverAm: 'ሁሉም ፋይሎች በPNG፣ PDF (CMYK)፣ WebP እና MP4/WebM ይሰጣሉ።',
  },
];

export type LeadStatus = 'New' | 'Drafted' | 'Contacted' | 'Replied' | 'Won';

export interface CafeLead {
  id: string;
  name: string;
  district: string;
  category: 'Cafe' | 'Restaurant' | 'Bakery' | 'Lounge' | 'Roastery';
  phone?: string;
  email?: string;
  hasWebsite: boolean;
  hasQrMenu: boolean;
  acceptsTelebirrCbe: boolean;
  notes?: string;
  status: LeadStatus;
  createdAt: string;
  updatedAt: string;
}

export const DEFAULT_LEADS: CafeLead[] = [
  {
    id: 'lead-bole-roast',
    name: 'Addis Corner Roasters',
    district: 'Bole Medhanialem',
    category: 'Roastery',
    phone: '',
    email: '',
    hasWebsite: false,
    hasQrMenu: false,
    acceptsTelebirrCbe: true,
    notes: 'Busy morning espresso crowd; still uses laminated paper menus.',
    status: 'New',
    createdAt: '2026-12-10T09:00:00.000Z',
    updatedAt: '2026-12-10T09:00:00.000Z',
  },
  {
    id: 'lead-kazanchis-bistro',
    name: 'Kazanchis Garden Bistro',
    district: 'Kazanchis',
    category: 'Restaurant',
    phone: '',
    email: '',
    hasWebsite: false,
    hasQrMenu: false,
    acceptsTelebirrCbe: true,
    notes: 'Corporate lunch rush benefits from fast QR ordering and CBE verification.',
    status: 'Drafted',
    createdAt: '2026-12-11T10:30:00.000Z',
    updatedAt: '2026-12-11T10:30:00.000Z',
  },
  {
    id: 'lead-piassa-pastry',
    name: 'Piassa Artisan Pastry',
    district: 'Piassa',
    category: 'Bakery',
    phone: '',
    email: '',
    hasWebsite: true,
    hasQrMenu: false,
    acceptsTelebirrCbe: true,
    notes: 'Has social page link only; strong fit for QR menu + Spin & Win promo.',
    status: 'New',
    createdAt: '2026-12-12T14:15:00.000Z',
    updatedAt: '2026-12-12T14:15:00.000Z',
  },
];

export function scoreLeadPriority(
  lead: Pick<CafeLead, 'hasWebsite' | 'hasQrMenu' | 'acceptsTelebirrCbe' | 'district'>
): {
  score: number;
  label: 'High Priority' | 'Strong Fit' | 'Standard';
  reasons: string[];
} {
  let score = 20;
  const reasons: string[] = [];

  if (!lead.hasWebsite) {
    score += 35;
    reasons.push('No website');
  }
  if (!lead.hasQrMenu) {
    score += 30;
    reasons.push('Needs QR menu');
  }
  if (lead.acceptsTelebirrCbe) {
    score += 10;
    reasons.push('Telebirr/CBE ready');
  }
  const highTraffic = ['bole', 'kazanchis', 'sarbet', 'piassa', 'cmc', 'ayat', 'bisrate', 'atlas', 'megenagna'];
  if (highTraffic.some((zone) => lead.district.toLowerCase().includes(zone))) {
    score += 5;
    reasons.push('High-traffic zone');
  }

  const clamped = Math.min(100, score);
  if (clamped >= 80) {
    return { score: clamped, label: 'High Priority', reasons };
  }
  if (clamped >= 55) {
    return { score: clamped, label: 'Strong Fit', reasons };
  }
  return { score: clamped, label: 'Standard', reasons };
}

export function buildOutreachDraft(lead: CafeLead, language: 'en' | 'am'): { subject: string; body: string } {
  const needsList = [
    !lead.hasWebsite ? 'a modern website' : null,
    !lead.hasQrMenu ? 'an instant paperless QR Digital Menu' : null,
    lead.acceptsTelebirrCbe ? 'manual Telebirr & CBE verification POS' : null,
  ].filter(Boolean);

  if (language === 'am') {
    return {
      subject: `${lead.name} — ዘመናዊ ወረቀት አልባ QR ሜኑ እና ስማርት POS | Kavod Tech Solution`,
      body: `ሰላም ለ${lead.name} ቡድን፣\n\nስሜ ተሻለ ታዬ እባላለሁ (Kavod Tech Solution — wisdom graphics፣ አዲስ አበባ)።\n\nእንደ Moments Cafe (momentscafeET)፣ Luka Coffee (lukacoffee) እና Darik Coffee (DAROK-FULL) ላሉ ካፌዎች እና ሬስቶራንቶች፡\n• ፈጣን ወረቀት አልባ QR ዲጂታል ሜኑ (አማርኛ/እንግሊዝኛ)\n• የኪችን ስክሪን፣ ዴሊቨሪ እና ካሸር Firebase POS\n• የእቃ ክምችት (Inventory) እና የ30/90 ቀን ሪፖርት\n• Telebirr እና CBE ክፍያ ማረጋገጫ ስርዓት\nእናዘጋጃለን።\n\nለ${lead.name} (${lead.district}) አጭር ዲሞ (demo) በነፃ እንድናሳያችሁ ደስ ይለናል።\n\nበቀጥታ ያግኙኝ፡\nስልክ፡ ${BRAND.phoneLocal} (${BRAND.phoneIntl})\nኢሜይል፡ ${BRAND.email}\nKavod Tech Solution — Addis Ababa, Ethiopia`,
    };
  }

  return {
    subject: `Paperless QR Menu & Smart POS Demo for ${lead.name} | Kavod Tech Solution`,
    body: `Hello ${lead.name} team,\n\nI'm Teshale Taye, founder of Kavod Tech Solution (and wisdom graphics) here in Addis Ababa.\n\nI noticed ${lead.name} in ${lead.district} could benefit from ${
      needsList.length > 0 ? needsList.join(', ') : 'a refreshed paperless guest experience'
    }.\n\nWe build complete Smart Cafe & Restaurant systems — see live examples:\n• Moments Cafe: https://alemuteshaletaye-cell.github.io/momentscafeET/\n• Luka Coffee: https://alemuteshaletaye-cell.github.io/lukacoffee/\n• Darik Coffee: https://alemuteshaletaye-cell.github.io/DAROK-FULL/\n\nIncludes:\n• Instant bilingual QR Digital Menu & hero sliders\n• Kitchen Display, Delivery & Cashier Firebase POS\n• Inventory alerts, 30/90-day reports & manual Telebirr/CBE verification\n\nWould you like a quick live demo tailored to ${lead.name}?\n\nBest regards,\n${BRAND.displayName}\n${BRAND.studioName} | ${BRAND.location}\nPhone: ${BRAND.phoneLocal} (${BRAND.phoneIntl})\nEmail: ${BRAND.email}`,
  };
}

export function buildGmailComposeUrl(to: string, subject: string, body: string): string {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to,
    su: subject,
    body,
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export function buildMailtoUrl(to: string, subject: string, body: string): string {
  const params = new URLSearchParams({
    subject,
    body,
  });
  return `mailto:${encodeURIComponent(to)}?${params.toString().replace(/\+/g, '%20')}`;
}

export const FIREBASE_SCHEMA_SNIPPET = `{
  "rules": {
    "kavodLeads": {
      ".read": "auth != null",
      ".write": "auth != null",
      "$leadId": {
        ".validate": "newData.hasChildren(['name', 'district', 'category', 'status', 'createdAt'])"
      }
    }
  }
}

// Compatible Firebase RTDB path:
// /kavodLeads/{leadId}: {
//   id, name, district, category, phone, email,
//   hasWebsite, hasQrMenu, acceptsTelebirrCbe,
//   notes, status, createdAt, updatedAt
// }`;
