/* ------------------------------------------------------------------
   Your details live here. Edit this one file and every page updates.
   Keep the quotes, commas and curly braces exactly as they are.
   ------------------------------------------------------------------ */
window.SITE = {
  name: 'Kirk Ellis',
  initials: 'KE',
  email: 'you@example.com',                          // EDIT: your email
  linkedin: 'https://www.linkedin.com/in/yourname',  // EDIT: your LinkedIn address
  resumePdf: 'assets/resume.pdf',
  photo: '',                                         // EDIT: a portrait for the About page, e.g. 'assets/me.jpg'
  photoAlt: 'Portrait of Kirk Ellis'
};

/* Projects. The descriptions are drafts written from the project titles:
   please rewrite them in your own words. Put each project file in /files
   and make sure the file path below matches its name.
   Optional extras for any project:
     image: 'assets/thumbs/name.jpg',  imageAlt: 'What the image shows'      */
window.PROJECTS = [
  {
    title: 'Quantitative Portfolio Optimization & 130/30 Backtest',
    year: 2026,
    tags: ['Finance', 'Analytics'],
    desc: 'Builds optimized portfolios and backtests a 130/30 long-short strategy against a long-only benchmark.',
    file: 'files/portfolio-optimization-backtest.pdf'
  },
  {
    title: 'AB InBev Acquisition of SABMiller: M&A Analysis & Event Study',
    year: 2026,
    tags: ['M&A', 'Finance'],
    desc: 'Examines the strategic rationale behind the deal and uses an event study to measure the market reaction around the announcement.',
    file: 'files/abinbev-sabmiller-event-study.pdf'
  },
  {
    title: 'General Mills 3-Statement Forecast & Valuation Model',
    year: 2025,
    tags: ['Valuation', 'Finance'],
    desc: 'An integrated income statement, balance sheet and cash flow forecast that feeds a valuation of General Mills.',
    file: 'files/general-mills-valuation-model.pdf'
  },
  {
    title: 'Verdantt Fresh Venture Capital Pitch & Term Sheet',
    year: 2025,
    tags: ['Venture Capital', 'Valuation'],
    desc: 'A venture capital pitch for Verdantt Fresh, with a valuation and a term sheet laying out the proposed deal.',
    file: 'files/verdantt-fresh-term-sheet.pdf'
  },
  {
    title: 'Regional Used Car Market Pricing Analysis',
    year: 2024,
    tags: ['Analytics', 'Strategy'],
    desc: 'Analyzes pricing patterns in a regional used car market and draws out the strategic takeaways.',
    file: 'files/used-car-pricing-analysis.pdf'
  },
  {
    title: 'EnVista Supply Chain Case Competition',
    year: 2023,
    tags: ['Competition', 'Operations'],
    desc: 'Case competition entry on a supply chain operations challenge presented by EnVista.',
    file: 'files/envista-case-competition.pdf'
  },
  {
    title: 'IU Real Estate Case Competition',
    year: 2023,
    tags: ['Competition', 'Valuation'],
    desc: 'Case competition entry that applies valuation to build the investment case for a real estate opportunity.',
    file: 'files/iu-real-estate-case-competition.pdf'
  },
  {
    title: 'EY x SuitShop Case Competition',
    year: 2023,
    tags: ['Competition', 'Strategy'],
    desc: 'Case competition entry with EY and SuitShop, developing strategic recommendations for the business.',
    file: 'files/ey-suitshop-case-competition.pdf'
  },
  {
    title: 'IU Health Hospice Database Case Competition',
    year: 2023,
    tags: ['Competition', 'Analytics'],
    desc: 'Case competition entry that uses data analysis on a hospice database for IU Health.',
    file: 'files/iu-health-hospice-case-competition.pdf'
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
