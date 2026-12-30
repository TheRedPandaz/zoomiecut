# ZoomieCut — Smart Pet Tech Ad Lab

Zero-build static studio landing page ready for GitHub Pages (`https://theredpandaz.github.io/zoomiecut/`) or Cloudflare Pages.

## Local Preview

```bash
python3 -m http.server 8765
# Open http://localhost:8765
```

## Replacing Spec Videos (No Code Changes Needed)

Drop compressed 9:16 H.264 MP4 files (recommended 3–6 MB each, `faststart` enabled) into `assets/videos/`:

- `assets/videos/litter-box.mp4`
- `assets/videos/water-fountain.mp4`
- `assets/videos/smart-feeder.mp4`

The page automatically detects these files on load and switches each spec monitor from interactive storyboard mode to native video playback.

## Updating Contact Links

Edit `STUDIO_CONFIG` at the top of `app.js` with your active email and Cal.com link before deploying.
