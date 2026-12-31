# Reza Tanaki

A static personal site for an independent AI engineering studio. The homepage and nine case studies are built as separate HTML documents. All artwork, fonts and browser code ship with the site. There is no server runtime, tracking script, contact form or API key.

The [live studio site](https://mertz1999.github.io/mertz1999/) uses this directory. The repository root README and profile media stay separate from the published files.

## Local preview

Use Node.js 22 or newer and npm. Run these commands in the `studio/` directory.

```sh
npm ci
npm start
```

Open [the local preview](http://127.0.0.1:4173/). Stop it with Ctrl+C. The preview server binds to loopback. It serves files already written to disk. Run `npm run build` in a second terminal after editing, then refresh the browser.

| Command | Purpose |
| --- | --- |
| `npm run check` | Check source syntax, project fields, file names, artwork and section counts. |
| `npm run build` | Recreate the static output in `dist/`. |
| `npm run verify` | Inspect the existing build for missing assets, broken internal links and anchors, metadata problems and unexpected contact destinations. |
| `npm test` | Run checks, rebuild and verify the result. |
| `npm run preview` | Serve an existing build without changing it. |

The build and checks use Node's standard library. There are no package dependencies to download. The lockfile keeps the install step reproducible if dependencies are introduced later.

## Edit the site

- **Project copy** lives in [src/data/projects.mjs](src/data/projects.mjs). Each entry supplies its work tile, dedicated page, URL, search description and next-project link. The `country` field selects a flag and accessible country name. To add a country, update the `countries` map and put the matching lowercase SVG in `src/assets/flags/`. The [Australian flag](https://commons.wikimedia.org/wiki/File:Flag_of_Australia.svg) is stored locally. Keep published slugs stable. Changes to the number of projects require updating the expected count in [scripts/check.mjs](scripts/check.mjs).
- **Studio content** lives in [src/data/studio.mjs](src/data/studio.mjs), including navigation, LinkedIn destination, partnerships, collaboration process and FAQ. The check script intentionally verifies the approved contact URL.
- **Page structure** lives in [src/components](src/components). Edit `home.mjs` for hero and section copy, `case.mjs` for the project layout, and `layout.mjs` for shared navigation, metadata and footer. These are trusted, version-controlled templates. Review new content before publishing.
- **Appearance and motion** live in [src/assets](src/assets). The top of `site.css` defines color, spacing and typography tokens. `site.js` enhances the mobile menu. `field.js` samples the blue sculpture to position an interactive particle layer. It only loads on wide, fine-pointer displays when motion is allowed. It stops offscreen, in hidden tabs and when paused.
- **Sharing artwork** is a 1200 × 630 JPEG in `src/assets/social.jpg`. Update the image description in `layout.mjs` if the composition changes. Font license files are included beside the local font files.

### Replace a project illustration

The current visuals are original concepts with synthetic content. They do not show production screens or client records.

1. Add a web-ready WebP, JPG or PNG to `src/assets/projects/`. Use a lowercase, hyphenated filename. Remove confidential data, embedded metadata and any identifying information. Use only imagery you have permission to publish.
2. Update `art` and `alt` in the matching project. The filename is relative to the projects folder. Wide case-study images and thumbnails use different crops. Set `artPosition` to a CSS `object-position` value to adjust the crop, or omit it to center the image.
3. The default captions are “Concept” on the homepage and “Concept visualization” on the case study. For an authentic screenshot, set the matching entry's `caption` to an accurate description such as “Application screenshot”. Both page types use that value.
4. Run `npm test`, then check the tile, full case study and phone layout. For screenshots that need every edge visible, change the image fit to `contain` in `site.css` and review the surrounding space.

## Publish changes

The [Pages workflow](../.github/workflows/pages.yml) runs when a push to `main` changes the studio or the workflow. You can also run **Publish studio on GitHub Pages** from the Actions tab. Keep the Pages source set to **GitHub Actions**. The workflow builds with the Pages URL, verifies the result and publishes only `studio/dist/`.

To check canonical links, the sitemap and social metadata locally, run the following from `studio/`.

```sh
SITE_URL=https://mertz1999.github.io/mertz1999/ npm test
```

## Release checks

The repository checks inspect files. Also test the rendered pages on desktop and mobile, including keyboard focus, the Escape key on the mobile menu, all disclosures, the artwork pause button, reduced motion, all nine case studies and their next links. Check the browser console, inspect the sharing image, and audit the public deployment again since lab results on a local server do not measure production visitor experience.
