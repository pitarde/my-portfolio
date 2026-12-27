# Ken Pitarde, portfolio

My personal website: my projects, tech stack, certificates and résumé.
Built with React, JavaScript, HTML and CSS, and bundled with Vite.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or newer.

```
npm install
npm run dev
```

Then open the address it shows, usually http://localhost:5173.

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the site while you work on it |
| `npm run build` | Makes the finished site in `dist/` |
| `npm run preview` | Shows the finished site before you publish it |
| `npm run lint` | Checks the code for mistakes |

## Change the content

The text is separate from the design, so most updates need only one file:

| To change | Edit |
| --- | --- |
| Name, quote, About me, education, process, email | `src/data/profile.js` |
| Projects and their stories | `src/data/projects.js` |
| Tech stack | `src/data/techStack.js`, with logos in `src/assets/tech/` |
| Certificates | `src/data/certificates.js`, with pictures in `src/assets/certificates/` |
| Résumé | Replace `public/ken-pitarde-resume.pdf` and keep the same file name |

This repository and website are public. Do not add a phone number, home address or password to any file.

## How the code is organised

```
src/
  data/                    all the text
  components/              one file for each section of the page
    FlipDialog.jsx         the pop-up for certificates and project stories
    flipAnimation.js       how a card flies out and flips over
    backgrounds/           the six animated backgrounds
  styles/
    base.css               colours, fonts, buttons, glass panels
    sections.css           each section, then tablet and phone sizes
    dialog.css             the pop-ups
    motion.css             all animations
```

## Publish it

Every push to `main` builds the site and puts it on GitHub Pages (`.github/workflows/pages.yml`).
Turn it on once: in the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.

## Credits

- Tech logos from [Iconify](https://iconify.design). Each logo is a trademark of its owner.
- Fonts: Anton, Archivo and Overpass, under the SIL Open Font License.
