# Personal portfolio site

Four pages: Home, About, Resume, Projects. No build step, just open `index.html`.

## Make it yours
1. **assets/data.js**: your email, LinkedIn address, portrait, project list and travel photo list. Edit this one file and most of the site updates.
2. **about.html**, **index.html**, **resume.html**: replace the text in [square brackets]. Comments marked EDIT show where.
3. **files/**: put your real project files here. Use the same file names as in `assets/data.js`, or change the paths there. The project descriptions in `data.js` are drafts, so rewrite them.
4. **assets/resume.pdf**: replace this placeholder. Easiest way: update `resume.html`, open it in your browser, click "Print this page" and choose "Save as PDF".
5. Search all files for `yourname`, `you@example.com` and `[` to catch leftover placeholders.

## Add photos
- Travel photos: put images in `assets/photos/` (JPG, about 1600 pixels wide, under 400 KB each loads fast). In `data.js`, set each entry's `src`, `place`, `year` and `caption`. Add `country` to every entry and the About page shows a "places across countries" count.
- Portrait: put the image in `assets/` and set `photo: 'assets/me.jpg'` in `data.js`.
- Project thumbnails (optional): add `image: 'assets/thumbs/name.jpg'` and `imageAlt: '...'` to a project.

## Publish on GitHub Pages
1. Create a public repository named `yourusername.github.io`.
2. Upload everything in this folder (keep the `assets` and `files` folders).
3. In the repository, go to Settings, then Pages, and deploy from the main branch.
4. Your site will be live at `https://yourusername.github.io` in a minute or two.
