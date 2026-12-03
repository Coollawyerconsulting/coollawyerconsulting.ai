# coollawyerconsulting.ai website (static, GitHub Pages)

Plain HTML and CSS. No build step, no third-party scripts, no cookies.

## Publish on GitHub Pages
1. Create a free GitHub account and a new **public** repository (for example `coollawyerconsulting`).
2. Upload everything in this folder to the repository root (the `index.html` file must be at the top level).
3. In the repository go to **Settings > Pages**. Under Source choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. Under **Custom domain** enter `coollawyerconsulting.ai` and save. The `CNAME` file in this folder already says the same.

## DNS at Hover (leave MX and your existing TXT records untouched)
Add the records GitHub lists on the Pages settings screen. As of this writing:
- Four **A** records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- One **CNAME** for `www` pointing to `<your-github-username>.github.io`

Confirm those values on GitHub's own Pages documentation before saving. Then tick **Enforce HTTPS** in Settings > Pages once the certificate is issued (it can take up to an hour or so).

## Before you submit anything to the USPTO
- Replace or confirm every statement about services. Only list services you can accept clients for today.
- The mark on the page must match the mark in the application.
- Capture each page with its URL and the date shown, using a real screenshot. Do not edit the image.
- Do not add audit services to this site. Keep them for the separate entity.
- Check each licensing state's lawyer-advertising rules for the About and home pages.

## After launch
1. Set up Google Search Console for `https://coollawyerconsulting.ai` (verify with a TXT record at Hover) and submit `/sitemap.xml`.
2. Do the same in Bing Webmaster Tools.
3. Put your scheduling embed in `contact.html` where the comment says to.

## Adding content
Copy a page, edit the title, description, canonical link and text. Add the new URL to `sitemap.xml`. Use descriptive image filenames and alt text.
