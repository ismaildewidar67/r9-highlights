# R9 — Ronaldo Nazário Highlights

A free, installable web app with one featured Ronaldo Nazário highlight for every year from 1993 to 2011, plus quick-clip, goals, skills, and saved-pick views.

## Use

Open the public app in a mobile browser and choose **Install** or **Add to Home Screen**. R9 has no sign-in, email, or Google account requirement. The app shell can be cached on the device; video searches require an internet connection.

The branded one-button download page is `download.html`; it downloads the included R9 package.

Highlight buttons search YouTube for publicly available clips. R9 does not host or redistribute video footage.

## Run locally

Serve this folder over HTTP or HTTPS (service workers do not work from `file://`):

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.
