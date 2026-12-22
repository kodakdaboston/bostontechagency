# Boston Tech Agency website

Static HTML rebuild for https://bostontechagency.netlify.app/

## Deploy on Netlify (free subdomain)
Option A, drag and drop:
1. Unzip `boston-tech-agency-website.zip`.
2. In Netlify, open the existing `bostontechagency` site.
3. Go to Deploys and drag the unzipped folder onto the deploy area.
4. Confirm the production deploy, then open https://bostontechagency.netlify.app/

Option B, Git repo:
1. Replace the files in the root of the existing repo with `index.html`, `assets/`, `netlify.toml`, `robots.txt`, and `sitemap.xml`.
2. Commit and push to `main`.
3. Netlify will publish from the root with no build command.

## Notes
- No platform badge or "created by" credit is included.
- The audit form uses Netlify Forms (`data-netlify="true"`). After the first deploy, check Netlify > Forms and set an email notification to bostontechagency@gmail.com.
- Add Kodak's headshot later by replacing the AK avatar block in the founder section.
- Add verified portfolio numbers and testimonials only when they can be documented.
- When a custom domain is bought, add it in Netlify > Domain management. No rebuild is needed.


Note: In this GitHub version, the logo, favicon and social cover are SVG files with the original PNG artwork embedded, so the repository can be updated as text files. The deployed zip version uses PNG files directly.
