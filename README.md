# Trellisgate website

The public website for Trellisgate Ltd. Edit `services.js` (service wording) or `build.js` (layout and home page), run `node build.js`, then push to `main`. GitHub Pages updates the site.

## Change a price

Open `prices.json` on GitHub, click the pencil, change the number (no £ sign or comma) and commit. The website shows the new price within a few minutes, and so does the internal dashboard. No rebuild needed.

## Use the company domain

Once trellisgate.co.uk points to GitHub Pages, add a file called `CNAME` containing `trellisgate.co.uk`, run `node build.js` and push.

This repository is public. Keep prospects, margins, scripts and client information out of it.

## Credits

Headings use Butler by Fabian De Smet (Creative Commons Attribution-ShareAlike 4.0). Its numbers come from Bodoni Moda (OFL-BodoniModa.txt). Text uses Red Hat Text (OFL-RedHat.txt). The large words in the portrait use Red Hat Display (OFL-RedHat.txt).

Photographs come from Unsplash under the Unsplash licence, which allows free commercial use. They are stock pictures, so don't describe the people in them as Trellisgate staff or clients. Sources, as unsplash.com/photos/ followed by the code:

| File | Code |
|---|---|
| westminster, trails | dXA0_iWubTM |
| cables | PSpf_XgOM5w |
| clipboard | S-YM-CY8X8A |
| papers | ZH4FUYiaczY |
| signing | doplSDELX7E |
| rack (tinted blue) | OnI_TNcIv9U |
| bench | sMKUYIasyDM |
| meeting | VBLHICVh-lI |
| evening | QN1Sz74hVjg |
| workshop | 9majps0fBCM |
| worker | WzVW1jgvPpQ |

The London skyline came from the earlier Trellisgate page.

## Change a picture

Replace the file in `photos/` with one of the same name and shape, change `?v=4` to the next number in `build.js`, run `node build.js` and push.
