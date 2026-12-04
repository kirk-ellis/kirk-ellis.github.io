# Personal portfolio site

Four pages: Home, About, Resume, Projects. No build step, just open `index.html`.

## Make it yours
1. **assets/data.js**: email, LinkedIn, portrait, project list and travel photo list. Most of the site updates from this one file.
2. **Adding a project**: copy an entry in `PROJECTS`, then list its files like `files: [{ label: 'Report', path: 'files/name.pdf' }]`. Add `open: true` to a file to open it in a new tab instead of downloading. Leave `files: []` to show "Files coming soon".
3. **files/**: put the project files here, matching the paths in `data.js`.
4. **assets/resume.pdf**: the public version of your resume (no phone or street address). Replace it with your final PDF export when ready, and update `resume.html` to match.
5. Case competition descriptions in `data.js` are drafts. Rewrite them in your own words.

## Add photos
- Travel photos: put images in `assets/photos/` (JPG, about 1600 pixels wide, under 400 KB each loads fast). In `data.js`, set each entry's `src`, `place`, `year` and `caption`. Add `country` to every entry and the About page shows a "places across countries" count.
- Portrait: put the image in `assets/` and set `photo: 'assets/me.jpg'` in `data.js`.
- Project thumbnails (optional): add `image: 'assets/thumbs/name.jpg'` and `imageAlt: '...'` to a project.

## Publish on GitHub Pages
1. Create a public repository named `yourusername.github.io`.
2. Upload everything in this folder (keep the `assets` and `files` folders).
3. In the repository, go to Settings, then Pages, and deploy from the main branch.
4. Your site will be live at `https://yourusername.github.io` in a minute or two.
