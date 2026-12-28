# Trellisgate website

The public website for Trellisgate Ltd. Edit `services.js` (service wording) or `build.js` (layout and home page), run `node build.js`, then push to `main`. GitHub Pages updates the site.

## Change a price

Open `prices.json` on GitHub, click the pencil, change the number (no £ sign or comma) and commit. The website shows the new price within a few minutes, and so does the internal dashboard. No rebuild needed.

## Use the company domain

Once trellisgate.co.uk points to GitHub Pages, add a file called `CNAME` containing `trellisgate.co.uk`, run `node build.js` and push.

This repository is public. Keep prospects, margins, scripts and client information out of it.

Service photographs are used under the [Unsplash licence](https://unsplash.com/license): tender-search.jpg by Mediamodifier, bid-review.jpg by Olena Kholina, it-consulting.jpg and workshop.jpg by Vitaly Gariev. The 3D icons are Microsoft Fluent Emoji (MIT licence). The font licence is in OFL-RedHat.txt.
