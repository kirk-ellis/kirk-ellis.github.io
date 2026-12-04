/* ------------------------------------------------------------------
   Your details live here. Edit this one file and most of the site updates.
   Keep the quotes, commas and curly braces exactly as they are.
   ------------------------------------------------------------------ */
window.SITE = {
  name: 'Kirk Ellis',
  initials: 'KE',
  email: 'kirktellis@icloud.com',
  linkedin: 'https://www.linkedin.com/in/kirk-ellis',
  resumePdf: 'assets/resume.pdf',
  photo: 'assets/me.jpg',
  photoAlt: 'Portrait of Kirk Ellis'
};

/* Projects.
   Each project has: title, year, tags, desc (1-2 sentences), and files.
   files is a list; each file has a label, a path (put the file in /files),
   and optionally open: true to open in a new tab instead of downloading.
   Leave files out (or empty) and the project shows "Files coming soon".
   team is optional (shown next to the year).
   To add a file later, add one more line inside that project's files list.
   Optional: image: 'assets/thumbs/name.jpg', imageAlt: 'What the image shows'   */
window.PROJECTS = [
  {
    title: 'Quantitative Portfolio Optimization & 130/30 Backtest',
    year: 2026,
    team: 'Team of four',
    tags: ['Finance', 'Analytics'],
    desc: 'Built a Python and SQL pipeline analyzing 10 years of returns across 697 S&P 500 stocks and 30 global ETFs, using volatility-matched optimization to lift risk-adjusted returns by 25.5% through a 130/30 long/short strategy. Out-of-sample backtesting (2025-2026) beat the S&P 500 by 9.5 percentage points (30.7% vs. 21.2% total return) while testing 2%-5% position caps to manage concentration risk.',
    files: [
      { label: 'Analysis notebook', path: 'files/quant-portfolio-optimization-notebook.html', open: true }
    ]
  },
  {
    title: 'AB InBev Acquisition of SABMiller: M&A Analysis & Event Study',
    year: 2026,
    team: 'Team of four',
    tags: ['M&A', 'Finance'],
    desc: 'Evaluated the $107B cross-border merger under IFRS 3 reverse-acquisition accounting and built a Python FX-adjusted event study tracking UK share reactions through Brexit volatility. Benchmarking 2013-2019 performance against Heineken and Carlsberg showed that despite $1.4B in early cost synergies, heavy leverage (5.8x Net Debt/EBITDA) cut ROIC in half (14.1% to 6.9%) and forced a 50% dividend cut.',
    files: [
      { label: 'Report', path: 'files/abinbev-sabmiller-ma-report.pdf' },
      { label: 'Presentation', path: 'files/abinbev-sabmiller-ma-presentation.pdf' }
    ]
  },
  {
    title: 'General Mills 3-Statement Forecast & Valuation Model',
    year: 2025,
    team: 'Team of four',
    tags: ['Valuation', 'Finance'],
    desc: 'Constructed a 32-tab dynamic Excel model projecting General Mills through 2030 by blending Wall Street consensus with industry growth forecasts across 8 product segments. Diagnosed a negative-beta (-0.08) WACC distortion in the perpetuity DCF, recalibrated peer benchmarks, and issued a Buy recommendation backed by comparable EBITDA multiples ($49.59 target vs. $45.64 market price).',
    files: [
      { label: 'Report', path: 'files/general-mills-final-report.pdf' },
      { label: 'Excel model', path: 'files/general-mills-valuation-model.xlsx' }
    ]
  },
  {
    title: 'Verdantt Fresh Venture Capital Pitch & Term Sheet',
    year: 2025,
    team: 'Team of six',
    tags: ['Venture Capital', 'Valuation'],
    desc: 'Built an investor deck, 3-round VC dilution waterfall ($5M Series A to a modeled $640M Year-5 exit), unit economics, and full Series A Preferred term sheet for a food-tech produce vending startup.',
    files: [
      { label: 'Pitch deck', path: 'files/verdantt-pitch-deck.pdf' }
    ]
  },
  {
    title: 'Regional Used Car Market Pricing Analysis',
    year: 2024,
    team: 'Team of four',
    tags: ['Analytics', 'Strategy'],
    desc: 'Cleaned 426,880 Craigslist vehicle listings down to 239,026 valid records in Python and merged BEA regional income data to uncover pricing arbitrage, identifying New England as the best market to buy and the Pacific region as the best to sell.',
    files: [
      { label: 'Presentation', path: 'files/used-car-pricing-presentation.pdf' },
      { label: 'Analysis notebook', path: 'files/used-car-pricing-analysis.html', open: true }
    ]
  },
  {
    title: 'EnVista Supply Chain Case Competition',
    year: 2023,
    team: 'Team of three',
    tags: ['Competition', 'Operations'],
    desc: 'Designed a logistics expansion plan to absorb a $500M forward buy, recommending a 787,000 sq. ft. Memphis distribution center ($39.9M) and modeling $8.05M in freight transfers alongside rail-vs.-truck savings.',
    files: [
      { label: 'Business plan', path: 'files/envista-supply-chain-business-plan.pdf' }
    ]
  },
  {
    title: 'IU Real Estate Case Competition',
    year: 2023,
    team: 'Team of four',
    tags: ['Competition', 'Valuation'],
    desc: 'Underwrote a $1.6M value-add acquisition of an 8-unit Bloomington student housing property with a $55.8K renovation plan, building a 10-year pro forma projecting a 13.01% levered IRR (2.79x equity multiple).',
    files: [
      { label: 'Presentation', path: 'files/iu-real-estate-case-presentation.pdf' }
    ]
  },
  {
    title: 'EY x SuitShop Case Competition',
    year: 2023,
    team: 'Team of six',
    tags: ['Competition', 'Strategy'],
    desc: 'Delivered a winning consulting pitch recommending sustainable wedding-planner partnerships across California, South Carolina, and Ohio to expand SuitShop\u2019s reach beyond its physical showrooms.',
    files: [
      { label: 'Report', path: 'files/suitshop-sustainability-report.pdf' },
      { label: 'Presentation', path: 'files/suitshop-case-presentation.pdf' }
    ]
  },
  {
    title: 'IU Health Hospice Database Case Competition',
    year: 2023,
    tags: ['Competition', 'Analytics'],
    desc: 'Placed 2nd out of 50 honors teams by building a relational Microsoft Access and Excel volunteer management database with automated MS Forms imports, union queries for hours tracking, and searchable reporting.',
    files: [
      { label: 'Screenshots', path: 'files/iu-health-hospice-database-screenshots.pdf' }
    ]
  }
];

/* Travel photos, shown in this order on the About page (the first three also appear on Home).
   size: 'wide' (two columns), 'tall' (two rows) or leave out for a standard tile.
   pos: which part of the photo stays visible when a tile crops it (CSS object-position).
   The 12 sizes below (N W N T N W T W N T W T) fill the 4-column grid with no gaps.
   If you add or remove photos, the grid may leave a gap at the end: reorder, or change a size. */
window.PHOTOS = [
  { src: 'assets/photos/singapore-2025.jpg', place: 'Chinatown, Singapore', country: 'Singapore', year: 2025, caption: 'Cross Street at dusk', alt: 'Buses and cars on a Singapore street at dusk between shophouses and apartment towers' },
  { src: 'assets/photos/angkor-wat-2025.jpg', place: 'Angkor Wat', country: 'Cambodia', year: 2025, caption: 'Towers against the evening sky', alt: 'Silhouette of Angkor Wat at dusk with visitors walking along the path', size: 'wide', pos: '50% 35%' },
  { src: 'assets/photos/prague-2026.jpg', place: 'Malá Strana, Prague', country: 'Czechia', year: 2026, caption: 'St. Nicholas Church', alt: 'Green copper dome and clock tower of a baroque church in Prague', pos: '50% 35%' },
  { src: 'assets/photos/vienna-votivkirche-2026.jpg', place: 'Votivkirche, Vienna', country: 'Austria', year: 2026, caption: 'Twin spires at dusk', alt: 'Gothic church with two lit spires joined by a glowing ring against a deep blue sky', size: 'tall' },
  { src: 'assets/photos/grand-teton-2022.jpg', place: 'Grand Teton National Park', country: 'United States', year: 2022, caption: 'The Teton Range', alt: 'Snow-dusted Teton peaks above a green valley and lake under a clear blue sky', pos: '50% 62%' },
  { src: 'assets/photos/philippines-2025.jpg', place: 'Philippines', country: 'Philippines', year: 2025, caption: 'Boats on clear turquoise water', alt: 'Outrigger boats anchored in turquoise water beside a white sand beach and limestone cliff', size: 'wide' },
  { src: 'assets/photos/keeneland-2025.jpg', place: 'Keeneland, Kentucky', country: 'United States', year: 2025, caption: 'The paddock before a race', alt: 'A jockey on a horse led along a brick path past a large sycamore tree at the paddock', size: 'tall', pos: '35% 50%' },
  { src: 'assets/photos/bloomington-2025.jpg', place: 'Memorial Stadium, Bloomington', country: 'United States', year: 2025, caption: 'Game day', alt: 'A packed red football stadium seen from the upper deck with the field below', size: 'wide', pos: '50% 55%' },
  { src: 'assets/photos/vienna-schonbrunn-2026.jpg', place: 'Schönbrunn, Vienna', country: 'Austria', year: 2026, caption: 'Rose trellis at the palace', alt: 'Red roses climbing a black trellis in front of a yellow palace with a clock', pos: '50% 60%' },
  { src: 'assets/photos/koh-samui-2025.jpg', place: 'Koh Samui', country: 'Thailand', year: 2025, caption: 'A naga guardian with a giant Buddha behind', alt: 'Green and gold naga dragon statue in the foreground with a large white Buddha statue blurred behind', size: 'tall', pos: '70% 50%' },
  { src: 'assets/photos/tanjung-piai-2025.jpg', place: 'Tanjung Piai', country: 'Malaysia', year: 2025, caption: 'The southernmost tip of mainland Asia', alt: 'A metal globe sculpture at the end of a pier over brown water under a cloudy sky', size: 'wide', pos: '50% 40%' },
  { src: 'assets/photos/angkor-monkey-2025.jpg', place: 'Angkor, Cambodia', country: 'Cambodia', year: 2025, caption: 'A macaque stops for a drink', alt: 'A macaque drinking from a plastic water bottle beside stone ruins', size: 'tall', pos: '60% 50%' }
];
