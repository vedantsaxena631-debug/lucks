# for Lucks 🌧️

A private, interactive birthday site. Pure HTML/CSS/JS — no build step, no framework, works straight on GitHub Pages.

## Before you publish — read this

This site has a lot of real, identifying detail about a real person: her name, physical description, personality, school history, friends' names, and a couple of personal memories. `index.html` already ships with `<meta name="robots" content="noindex, nofollow">` so search engines won't index it, and a name-gate on the landing screen so a stumbled-upon link doesn't immediately open. Neither of those is real security — anyone with the exact URL can still open it. If you want it properly private, pick one:

- **Best:** keep the GitHub repo **private**, and deploy via a host that supports private previews (e.g. Vercel/Netlify with a private/team project), or just send her the files directly / open it locally on your phone instead of publishing at all.
- **Good enough for most people:** publish the repo as **public** (GitHub Pages requires this on free personal accounts) but keep the repo name and page path something no one would guess, and don't link it from anywhere public. It's technically reachable, not discoverable.
- Either way, consider removing the timeline/school section or the black-dress memory if you'd rather those never touch the open internet at all — they're both easy to delete or comment out in `index.html`.

Your call — just flagging it so it's a choice, not an accident.

## Add her photos

Drop images into `assets/photos/` and swap them into `index.html`. Every photo slot is a `<div class="photo-slot" data-hint="...">` inside `#museum` — replace it with:

```html
<div class="photo-slot" style="background-image:url('assets/photos/zoo.jpg'); background-size:cover; background-position:center;"></div>
```

## Add music

Drop mp3 files into `assets/audio/` and edit the `TRACKS` array near the top of `script.js`:

```js
const TRACKS = [
  { title:'Ishq Vala Love', src:'assets/audio/ishq-vala-love.mp3' },
];
```

Nothing plays until you add a real file — the player UI works fine either way.

## Change the gate word

In `script.js`, search for `ACCEPTED` and edit the list of words that unlock the site.

## Deploy to GitHub Pages (manual — 5 minutes)

I can't push to your GitHub account directly from here, but this is quick:

1. Create a new repository on GitHub (e.g. `for-lucks`). Public if you're using free GitHub Pages, private if you're hosting elsewhere.
2. Upload these four items — `index.html`, `style.css`, `script.js`, and the `assets/` folder — to the repo (drag-and-drop on the GitHub web UI works, or `git add . && git commit -m "for lucks" && git push` if you're using the command line).
3. In the repo, go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to `Deploy from a branch`, branch `main`, folder `/ (root)`. Save.
5. GitHub gives you a URL like `https://<your-username>.github.io/for-lucks/` within a minute or two.

If you'd rather I do the actual push for you, connect a GitHub tool in this chat and I'll take it from there.

## Structure

```
index.html      structure + all copy
style.css       the whole visual identity (see the color/type variables at the top)
script.js       all interactivity + the content arrays (edit these directly to personalize further)
assets/photos/  drop images here
assets/audio/   drop mp3s here
```
