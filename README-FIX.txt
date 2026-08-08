AYORA — Mobile Availability Overlay Fix

Replace ONLY these two files in your current AYORA project:

src/components/BookingBar.jsx
src/styles/global.css

This patch does not touch Layout.jsx, NatureMotion, wrangler.jsonc, package.json, favicons, or any page content.

After replacing:
1. npm run dev
2. Test on mobile: scroll a little, tap Check Availability, close it, repeat.
3. npm run build
4. git add .
5. git commit -m "Fix mobile availability overlay"
6. git push

Cloudflare should redeploy automatically from GitHub.
