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

/* Travel photos for the About page (and a strip on the home page).
   Put image files in assets/photos/. Until a file exists, its tile shows a
   navy placeholder with the place name.
   size is optional: 'wide' (two columns), 'tall' (two rows) or leave it out.
   The eight entries below, with sizes in this order (wide, tall, plain, plain, plain, plain,
   wide, wide), fill the grid with no gaps. If you use a different number of photos, leave
   size out of all of them for an even grid.
   Add country to every photo and the page shows a "places across countries" count. */
window.PHOTOS = [
  { src: 'assets/photos/travel-1.jpg', place: '[Place, Country]', year: 2025, caption: '[One line about this photo]', size: 'wide' },
  { src: 'assets/photos/travel-2.jpg', place: '[Place, Country]', year: 2025, caption: '[One line about this photo]', size: 'tall' },
  { src: 'assets/photos/travel-3.jpg', place: '[Place, Country]', year: 2024, caption: '[One line about this photo]' },
  { src: 'assets/photos/travel-4.jpg', place: '[Place, Country]', year: 2024, caption: '[One line about this photo]' },
  { src: 'assets/photos/travel-5.jpg', place: '[Place, Country]', year: 2023, caption: '[One line about this photo]' },
  { src: 'assets/photos/travel-6.jpg', place: '[Place, Country]', year: 2023, caption: '[One line about this photo]' },
  { src: 'assets/photos/travel-7.jpg', place: '[Place, Country]', year: 2022, caption: '[One line about this photo]', size: 'wide' },
  { src: 'assets/photos/travel-8.jpg', place: '[Place, Country]', year: 2022, caption: '[One line about this photo]', size: 'wide' }
];
