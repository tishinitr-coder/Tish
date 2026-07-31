# Evolution of Agricultural Machinery — Website

This branch contains a simple responsive single-page site about the Evolution of Agricultural Machinery.

Files added:
- `index.html` — main page
- `styles.css` — styling
- `script.js` — small interactions
- `assets/Evolution_Agricultural_Machinery.pptx` — placeholder path for a PPT (not included in this PR). Replace or upload your PPT to this path if you want the download button to work.

How to preview
1. In GitHub: open the `index.html` file and click "View raw" or clone the branch and open `index.html` locally.
2. To test locally quickly: run a simple static server, e.g. `python -m http.server` from the repo root and open `http://localhost:8000/index.html`.

Deploying with GitHub Pages (after this PR is merged to `main`)
1. Merge this PR into `main`.
2. In the repository, go to Settings → Pages.
3. Under "Build and deployment", choose the main branch and the root folder (`/`) then Save.
4. GitHub will publish the site at `https://<your-username>.github.io/Tish/` within a few minutes.

Linking from PowerPoint
- Upload your PPT to the repository (`assets/Evolution_Agricultural_Machinery.pptx`) or a cloud location.
- In PowerPoint, insert a link on a shape or text: Insert → Link and paste the GitHub Pages URL (or the direct raw file URL for the PPT) so viewers can open/download the slide deck during your presentation.

Notes
- This PR intentionally does not include images or the PPT file. Add images to an `assets/` directory and update the HTML `img` references.
- If you want, I can upload your PPT to `assets/` (you can paste it here or provide a fetchable URL), or help enable GitHub Pages after you merge.
