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
  photo: '',                                         // EDIT: a portrait for the About page, e.g. 'assets/me.jpg'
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
    tags: ['Finance', 'Analytics'],
    desc: 'Python and SQL model built on 10 years of returns for 697 S&P 500 stocks and 30 global ETFs. A 130/30 long-short strategy improved risk-adjusted returns by 25.5% at market-level risk, and beat the S&P 500 by 9.5 percentage points (30.7% vs. 21.2%) in a 16-month out-of-sample backtest.',
    files: []
  },
  {
    title: 'AB InBev Acquisition of SABMiller: M&A Analysis & Event Study',
    year: 2026,
    team: 'Team of four',
    tags: ['M&A', 'Finance'],
    desc: 'Analysis of the 2016 deal under IFRS 3, with a Python event study of the market reaction through the Brexit vote. The $1.4B synergy target was met, but heavy debt (5.8x net debt/EBITDA at its peak) cut ROIC from 14.1% to 6.9% and halved the dividend.',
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
    desc: 'A 32-tab Excel model that rebuilds six years of General Mills financials and forecasts three statements through fiscal 2030. A comparable-company EBITDA multiple values the stock at $49.59 against a $45.64 market price, supporting a Buy recommendation.',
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
    desc: 'Team pitch for Verdantt Fresh, a startup pairing a produce vending machine with a food-tracking app to cut household food waste. The deck sizes the market, walks through risks and mitigations and profitability, and asks for $5 million.',
    files: [
      { label: 'Pitch deck', path: 'files/verdantt-pitch-deck.pdf' }
    ]
  },
  {
    title: 'Regional Used Car Market Pricing Analysis',
    year: 2024,
    team: 'Team of four',
    tags: ['Analytics', 'Strategy'],
    desc: 'Analysis of 426,880 Craigslist used car listings, cleaned to 239,026 and grouped into eight regions, with state income data added. New England is the best region to buy in (lowest average price, $19,170) and the Pacific the best to sell in (53,768 listings).',
    files: [
      { label: 'Presentation', path: 'files/used-car-pricing-presentation.pdf' },
      { label: 'Analysis notebook', path: 'files/used-car-pricing-analysis.html', open: true }
    ]
  },
  {
    title: 'EnVista Supply Chain Case Competition',
    year: 2023,
    tags: ['Competition', 'Operations'],
    desc: 'Case competition entry on a supply chain operations challenge presented by EnVista.',
    files: []
  },
  {
    title: 'IU Real Estate Case Competition',
    year: 2023,
    tags: ['Competition', 'Valuation'],
    desc: 'Case competition entry applying valuation to a real estate investment decision.',
    files: []
  },
  {
    title: 'EY x SuitShop Case Competition',
    year: 2023,
    tags: ['Competition', 'Strategy'],
    desc: 'Case competition entry with EY and SuitShop, developing strategy recommendations for SuitShop.',
    files: []
  },
  {
    title: 'IU Health Hospice Database Case Competition',
    year: 2023,
    tags: ['Competition', 'Analytics'],
    desc: 'Case competition entry using data analysis on a hospice database for IU Health.',
    files: []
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
