# NAVBHUMI INFOTECH — Developer website

A static responsive website for a mobile app developer, ready to customize and deploy on GitHub Pages. No server, database, package installation, or subscription is required.

## Before publishing

1. Developer identity and email are already configured. Review `config.js` and HTML content if your public details change.
2. The four Android applications and their Google Play links were taken from the supplied developer profile (checked 1 January 2027). Maintain these listings and the matching options in `support.html` as your portfolio changes. The illustrative phone is a design mockup, not a screenshot of a real published app.
3. Edit `privacy.html` carefully. It is a checklist-style privacy policy template, NOT a finished compliant policy. Fill every placeholder based on actual data collection, retention, SDKs, user audience, consent choices, and applicable obligations. Remove the template notice only once finalized. For different apps with different practices, create separate app-specific policy pages. Confirm store data-safety/privacy disclosures match the policy.
4. Your supplied AdMob publisher entry is already configured in `app-ads.txt`. Confirm it matches your AdMob account before publishing.
5. The support/contact forms create email drafts through the user's email client. They do not submit to a server. Your public support email is configured; no email client is required to read other pages.

## Preview on your computer

Open `index.html` in a browser, or in the source folder run:

    python3 -m http.server 8000

Then open http://localhost:8000/ . Stop with Ctrl+C.

## Free GitHub Pages deployment

1. Create or sign in to a GitHub account at https://github.com/ .
2. Create a public repository named **YOUR-GITHUB-USERNAME.github.io** (for example, `mydeveloper.github.io`). Use your actual GitHub login.
3. Extract this ZIP into a folder. Upload all the extracted files directly to the repository root (not the enclosing folder). Include the CSS, both JavaScript files, HTML files, text files, README and `.nojekyll` (hidden file; create it manually if your upload omits it). All files are in the same directory; no assets folder is needed.
4. Commit your files to the main branch.
5. In the repository, choose Settings > Pages. Under Build and deployment, select Deploy from a branch, then main and /(root), and Save.
6. Wait until deployment succeeds. Open https://YOUR-GITHUB-USERNAME.github.io/ in an incognito browser. Verify all pages and your configured support email.

Official GitHub documentation:
- https://docs.github.com/en/pages/quickstart
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## AdMob verification

- Your developer website: https://YOUR-GITHUB-USERNAME.github.io/
- Your root ads file: https://YOUR-GITHUB-USERNAME.github.io/app-ads.txt
- Your privacy resources: https://YOUR-GITHUB-USERNAME.github.io/privacy.html (finalize first)
- Your app support URL: https://YOUR-GITHUB-USERNAME.github.io/support.html

Do not deploy the ads file only at a path such as /my-project/app-ads.txt. The file must be accessible at the website host's root. Open the exact URL and verify it returns the real personalized text publicly, without login or a 404. Never upload private keys, API secrets or personal data to this public repository.

For Google Play, update the developer website URL associated with your app's public listing (Play Console > Store settings / store listing contact details, or the Developer page where applicable).
For iOS, set the Marketing URL in App Store Connect and publish the updated app information. Confirm the public listing displays the Developer Website link.

In AdMob, open Apps > app-ads.txt, expand the app entry and select Check for updates (or use the Verify app page). Allow at least 24 hours for crawling and listing changes. If it's still not verified, inspect the crawler URL and status in AdMob, verify your publisher ID and check that the store listings actually point to your website.

Official AdMob setup guide:
https://support.google.com/admob/answer/9363762

No change to your YouTube AdSense account is needed merely to set up an app-ads.txt file.

The privacy page links to the existing store-listed privacy URLs, but their policy content was not audited. Finalize the separate template before using it as your official app privacy policy.

## Files

- index.html — Home, portfolio and developer profile
- privacy.html — Privacy policy template
- support.html — App support and FAQ
- contact.html — Contact page
- style.css — Responsive styling
- config.js — Developer identity configuration
- script.js — Mobile menu, app filters and email-draft forms
- app-ads.txt — Configured with your supplied AdMob publisher entry
- robots.txt — Allows crawlers
- .nojekyll — GitHub Pages static publishing marker
