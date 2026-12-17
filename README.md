# Flowers That Never Wilt

A self-contained digital bouquet made with procedural 3D point-cloud geometry. The animation forms rose-colored wrapping, an ivory ribbon, pink stargazer-inspired lilies, layered roses and foliage out of stardust. Blue butterflies flutter around the flowers. Once the bouquet is assembled, a personal note appears.

## Preview

Open `index.html` in Chrome, Edge, Firefox or Safari. The page requires JavaScript, but has no package dependencies, external image assets, fonts, video files or network requests. The WebGL renderer is preferred; a software Canvas 2D renderer is included for browsers where WebGL is unavailable.

For VS Code, open this folder. You can use the Live Server extension, or start the included local server (Node.js 18+):

```sh
npm start
```

Open http://localhost:4173 in your browser. No `npm install` is required. A localhost URL only works on your own computer.

## Make it personal

Open `index.html` in VS Code and search for `const GIFT =`. Update the dedication, title, subtitle, message and signature. You can also switch the music button off by setting `music: false`. Save and reload to see your changes.

Alternatively, after publishing, personalize each gift URL without editing the code:

```text
https://YOUR-SITE.example/?to=Sarah&from=Amielio&message=These%20flowers%20are%20yours%20forever.
```

URL parameters: `to`, `from`, `message`. Use URL encoding for spaces and punctuation. Message length is limited to 300 characters. Names and messages in a public URL may be visible in browser history and to anyone you share the link with; don't include private information or secrets.

## Publish and send the link

### Option A: Netlify Drop

1. Extract the ZIP so you have the `flowers-that-never-wilt` folder with `index.html` at its top level.
2. Go to https://app.netlify.com/drop and sign in if prompted.
3. Drag the extracted folder onto the deployment area. You do not need a build command.
4. Once the site has deployed, open its HTTPS address, check the animation and share the resulting URL by WhatsApp or any other messaging app.
5. For later changes, redeploy the edited folder to the same site using the hosting dashboard.

### Option B: GitHub Pages

1. Create a new repository in your own GitHub account, e.g. `flowers-that-never-wilt` (a public repository is the simplest option on GitHub Free).
2. Upload `index.html` and the other project files to the root of the `main` branch.
3. Go to Settings -> Pages. Select Deploy from a branch, then `main` and `/ (root)`, and save.
4. After the deployment completes, GitHub will display the site's public URL. Verify it in an incognito window before sending it.

The recipient does not need an account, VS Code, Node.js or any app. They simply open the deployed website in a modern browser. The host must be online and the site must be publicly accessible. Some messaging apps' embedded browsers may have reduced WebGL support; opening the link in the device's normal browser can help.

## Controls

- The animation begins automatically. It takes roughly eight seconds on a responsive device; slower hardware may take longer.
- Drag the bouquet left or right to view it from another angle. On a keyboard, focus the canvas and use the arrow keys.
- Replay restarts the assembly; Pause freezes the animation.
- The music button plays an original, gentle synthesized melody. It is off by default because browsers normally require a user gesture before playing audio.
- Share flowers opens the device's native share sheet where available or copies the current online URL. The control explains when a local file or local server has not yet been published.
- Reduced-motion preferences display the completed bouquet without the initial assembly and automatic rotation.

## Technical notes

All of the original geometry, particle choreography, UI, butterfly vector drawing and generative sound are in `index.html`. The source is deliberately self-contained for simple deployment. `serve.mjs` is optional development tooling and is not used by the published site. No credentials, analytics or recipient information are collected by the page. This is an independent recreation of the reference concept, not the original creator's source code or exact artwork.

## Project checks

The project was rendered and checked in Chromium at desktop and mobile viewport sizes using its Canvas fallback; message reveal, replay, pause, local share handling and source syntax were checked. WebGL availability and real-device Safari/Android behavior should be checked after publishing; the test browser did not provide a WebGL context.
