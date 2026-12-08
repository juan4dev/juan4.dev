[juan4dev 🥑 - Full Stack Developer | Especialista en .NET y Angular | Código Limpio y Buenas Prácticas de Desarrollo ](https://juan4.dev/)

**También puedes seguirme en... 👇**

* YouTube 📹 : https://www.youtube.com/@juan4dev
* Twitter 🐦 : https://twitter.com/juan4dev
* Instagram 📸 : https://www.instagram.com/juan4dev/
* Github 🐙: https://github.com/juan4dev

## Development

```sh
nvm use
npm ci
npm run dev
```

Run `npm run build` to check types and build the site. To run the mobile smoke test locally, install Chromium with `npx playwright install chromium`, then run `npm run test:smoke`.

Merges to `main` deploy to GitHub Pages. To roll back a bad change, revert its commit in a pull request and merge it after the checks pass. See [maintenance notes](docs/maintenance.md) for dependency updates.

## Images

Import images displayed on the site from `src/assets` and use Astro's `<Image>` to generate WebP sizes. Keep files that need a stable public URL, such as favicons and verification files, in `public`.

- **Projects:** put a 4:3 screenshot in `src/assets/projects`, preferably at least 720 px wide. Keep important UI inside the frame and use a descriptive alt. The Projects component sets the display sizes and shows the full screenshot without cropping it.
- **Portraits:** use a square crop for the avatar and a vertical source for About. Keep below-the-fold images lazy unless measurements show they are the LCP. Reserve `priority` for the one measured LCP image.

Use the shared `image-frame` class for portfolio images. Keep each image's aspect ratio and original colors; the frame provides the same paper tone and border in both themes.
