# Winter Photo Booth

Pick a winter scene, turn on the camera, and your face (or two faces, for the mittens) appears in the picture. Take a photo with a 3-2-1 countdown, then Save or Share it.

**Privacy:** everything happens in the visitor's browser. Nothing is uploaded or stored. The camera turns off as soon as the photo is taken.

## Put it online (GitHub Pages)
1. Make a new GitHub repository and upload everything in this folder (keep `images/` as a folder).
2. Settings → Pages → Branch `main`, folder `/ (root)` → Save.
3. In a minute or two it's live at `https://USERNAME.github.io/REPO/`. The camera only works over https, so opening `index.html` straight from your computer won't turn the camera on.

## Photo credits
See `CREDITS.md`.

## Change things
- All the text, colors and scenes are in `settings.js`.
- **Add a scene:** put a picture in `images/`, open `face-finder.html` on the live site, load your picture, drag a box over each face spot, and paste the lines it gives you into a new block in `settings.js`.
- For two-person scenes, use `camera: "left"` and `camera: "right"`: the person on the left of the screen goes in the left oval.
