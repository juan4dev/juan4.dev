# Images

Import images displayed on the site from `src/assets` and use Astro's `<Image>` to generate WebP sizes. Keep files that need a stable public URL, such as favicons and verification files, in `public`.

- **Projects:** put a 4:3 screenshot in `src/assets/projects`, preferably at least 720 px wide. Keep important UI inside the frame and use a descriptive alt. The Projects component sets the display sizes and shows the full screenshot without cropping it.
- **Portraits:** use a square crop for the avatar and a vertical source for About. Keep below-the-fold images lazy unless measurements show they are the LCP. Reserve `priority` for the one measured LCP image.

Use the shared `image-frame` class for portfolio images. Keep each image's aspect ratio and original colors; the frame provides the same paper tone and border in both themes.
