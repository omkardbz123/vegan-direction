# Vegan Direction India: Demo Website Plan

Last updated: 9 December 2026

## 1. What this is

A demo website for **Vegan Direction India** (instagram.com/vegandirection.india), an animal-rights community. It is an India-focused vegan directory. It shows vegan alternatives for food, cosmetics, fashion and household items, reviews brands, and gives buy links to Amazon and to each brand's own website, with a short note recommending Amazon.

This is a **demo** to show the client. Prices are approximate, and reviews and ratings are sample data, marked "Demo review" on the site.

## 2. Goals

- Look professional and trustworthy.
- Work on every device: old and new Android phones, iPhones, tablets, laptops and PCs.
- Simple UI, easy navigation, short and clear text.
- 10 Indian languages, chosen from a dropdown. The language is part of the link, so a shared link opens in that language. Example: `index.html?lang=mr` opens in Marathi.
- Ready to host for free on Cloudflare Pages.

## 3. Look and feel

- **Theme:** "Neon Pulse" (neon yellow), chosen by Omkar on 17 Dec 2026. It replaced the earlier "Earthy Desi" theme.
- **Colours:** neon yellow #E4FF1A (main), jet black #0B0B0B (text, hero and footer), off-white #FAFAF4 (page background), electric magenta #B0148F (links and accents), green #13763A (vegan badges). All text meets WCAG AA contrast.
- **Logo:** the yellow flamingo logo from their Instagram.
- **Fonts:** Google Noto fonts, loaded for each language's script.
- **Tone:** calm and helpful in the directory; a stronger activist voice on the "Why vegan" campaign page.

## 4. Pages

| Page | File | What it shows |
|---|---|---|
| Home | index.html | Hero banner with search, 4 categories, quick swaps (dahi to peanut curd and more), top-rated products, "new to vegan" steps, featured brands, guides, Instagram strip, "Join the movement" |
| Category | category.html?cat=food | Products in a category, with filters (type, rating, price, badge) and sorting. Filters are kept in the link. |
| Product | product.html?id=... | Real product photo, price, size, rating, "Buy on Amazon" (main button), "Official website", Amazon note, "Is it really vegan?" box, pros and cons, 3 demo reviews, similar products, share on WhatsApp |
| Brands | brands.html | All brands |
| Brand | brand.html?id=... | Brand details, website link and its products |
| Learn | learn.html | All guides |
| Guide | guide.html?id=... | One guide article with a header photo |
| Why vegan | why-vegan.html | Ahimsa message, reasons, campaign boxes with photos (dairy, leather and fur, animal rides, animal testing) |
| Search | search.html?q=... | Searches products, brands and guides in English and the chosen language |
| About | about.html | About the client, "What the flamingo stands for" values (Compassion, Ahimsa, Equality, Freedom, Coexistence, Unity, Harmony, Individuality), photo strip, photo credits |
| Suggest a brand | suggest.html | Form to suggest a brand (demo only, nothing is sent) |
| Near me (map) | map.html?city=pune | Live map of vegan restaurants, cafes and local vegan communities. "Use my location" shows the nearest places with distance; the search box finds any area in India. Filters for city and type are kept in the link. |
| Not found | 404.html | Friendly "page not found" |

Every page has the same header (logo, menu, language dropdown) and footer (links, social icons, language links, Amazon note, photo credits).

## 5. Images

- **Product photos:** real photos loaded from each brand's own website. If a photo fails to load, the card shows a simple icon instead of an empty box.
- **Other photos:** free Unsplash photos for the home banner, category cards, guides, Instagram tiles, "Join the movement", campaign boxes and About page. Photographers are credited on the About page.
- All photos are loaded from the internet, so the site needs a connection to show them.
- Before going live, ask the client for permission to use brand photos, or replace them with the client's own photos.

## 6. Buy links

- **Amazon:** an Amazon.in search link for each product (always works, even if a listing changes).
- **Official website:** opens the exact product page on the brand's site.
- Note shown under the buttons: "We recommend Amazon for easy returns, cash on delivery and delivery across India."
- Later: Amazon affiliate tag can be added to earn commission.

## 7. Content rules

- Vegan claims are "as per the brand". If no certificate was found, the product is marked "plant-based", not "vegan".
- No health or medical claims.
- Each product has a "checked on" date (currently 1 Dec 2026).
- Text in all 10 languages for menus, buttons, categories, product summaries and swaps. Full product details, guides and About text are in English, Hindi and Marathi; other languages show English for those parts, with a "translation coming soon" note.
- Two Claude skills help keep this right: **vegan-content-review** (checks text length, tone and claims) and **vegan-site-maintenance-check** (checks links, translations and data after every change).

## 8. Near me: vegan map (Pune and Delhi first)

- **Map:** OpenStreetMap through Leaflet. It is free and needs no Google API key, account or billing. It works on phones, tablets and PCs.
- **Live location:** when the map opens, it asks for the visitor's location and shows a blue "You are here" dot. It then lists places within 60 km, nearest first, with distance in km. If the visitor says no, the map shows Pune. The locate button on the map and the "Use my location" button do the same again. A shared link with a city (for example ?city=delhi) opens that city instead. This works on localhost and on the hosted https site.
- **Search:** type a place or area name (for example "Koregaon Park" or "Vasant Vihar"). It matches our places first, then any area in India through OpenStreetMap search.
- **Pin colours:** green means a 100% vegan menu, yellow means clear vegan options, and magenta means a community or group.
- **Each place shows:** name, badge, address, hours, a short description in English, Hindi and Marathi, and buttons for Directions (opens Google Maps), Call, WhatsApp group, Instagram or website.
- **Pins marked ≈** show the area, not the exact door. Directions always search the full name and address, so they still lead to the right place.
- **Data file:** `site/assets/js/places.js`. To add a place, copy one entry and change the details. Coordinates can be copied from Google Maps by right-clicking the spot.
- **Current places (checked Dec 2026):**
  - **Pune food:** Countryside Kitchen (100% vegan, Bhawani Peth), Crossways Plant Based Cafe (Koregaon Park), The Vegan Life (Sangamwadi), Santé Spa Cuisine (Koregaon Park and Baner), Chafa Cafe and Studio (Koregaon Park).
  - **Pune communities:** Vegans of Pune (WhatsApp groups), Pune Animal Liberation, Marathi Vegan, Vegan Direction India.
  - **Delhi food:** Agama Cafe (100% vegan, GK II), V Are Vegan (vegan ice cream, Vasant Kunj), People of Tomorrow (Vasant Vihar, listed as temporarily closed), Greenr Cafe (GK I and Vasant Vihar), Soul Pantry (Aerocity).
  - **Delhi communities:** Voiceless India, Vegan Direction India.
- **To do:**
  - Get the exact pins for the ≈ places.
  - Confirm "Chetran's factory" in Pune, which we could not find online under that name.
  - Add brand shops and offices once their addresses are confirmed.
  - Add more cities.
  - Before a big launch, switch the map tiles to a paid or free-tier tile provider, because OpenStreetMap's own servers are only for light use.

## 9. Products (20)

### Food & Drinks

| Product | Brand | Type | Price (approx.) | Size | Product page |
|---|---|---|---|---|---|
| Goodmylk Peanut Kurd | Goodmylk | Curd | ₹180 | 450 g | https://goodmylk.in/products/vegan-curd-450g |
| Goodmylk Vegan Butter | Goodmylk | Butter & ghee | ₹250 | 200 g | https://goodmylk.in/products/vegan-butter-200-gm |
| Raw Pressery Almond Beverage Cacao | Raw Pressery | Milk | ₹250 | 1 L | https://www.rawpressery.com/products/almond-milk-cacao-1l |
| Hello Tempayy Natural Tempeh Cubes | Hello Tempayy | Paneer & meat swaps | ₹199 | 200 g | https://hellotempayy.com/products/natural-tempeh-cubes |
| Blue Tribe Plant-Based Nuggets | Blue Tribe | Paneer & meat swaps | ₹299 | 250 g | https://www.bluetribefoods.com/products/nuggets |
| Wakao Foods Raw Jack (Tender Jackfruit) | Wakao Foods | Paneer & meat swaps | ₹599 | Pack of 4 | https://wakaofoods.com/products/raw-jack-tender-soft-jackfruit-nutrient-rich-superfood-copy |
| Papacream Vegan Chocofudgy Ice Cream | Papacream | Ice cream | ₹150 | 100 ml | https://www.papacream.com/products/copy-of-papacream-vegan-chocofudgy-ice-cream-500-ml |
| Papacream Sugarfree Vegan Espresso Cookie | Papacream | Ice cream | ₹170 | 100 ml | https://www.papacream.com/products/sugarfree-vegan-espresso-cookie |

### Cosmetics & Personal Care

| Product | Brand | Type | Price (approx.) | Size | Product page |
|---|---|---|---|---|---|
| Plum Green Tea Pore Cleansing Face Wash | Plum | Skin care | ₹399 | 150 ml | https://plumgoodness.com/products/green-tea-pore-cleansing-face-wash |
| Plum Candy Melts Vegan Lip Balm (Red Velvet) | Plum | Lip care | ₹295 | 12 g | https://plumgoodness.com/products/candy-melts-vegan-lip-balm-red-velvet-love |
| Minimalist 10% Niacinamide Face Serum | Minimalist | Skin care | ₹599 | 30 ml | https://beminimalist.co/products/niacinamide-10-with-matmarine |
| Minimalist Hair Growth Actives 18% Serum | Minimalist | Hair care | ₹799 | 30 ml | https://beminimalist.co/products/hair-growth-actives-18 |
| Earth Rhythm Ultra Defence Sunscreen Fluid SPF 50 | Earth Rhythm | Skin care | ₹499 | 50 ml | https://earthrhythm.com/products/ultra-defence-hybrid-sunscreen-fluid-spf-50 |

### Fashion & Accessories

| Product | Brand | Type | Price (approx.) | Size | Product page |
|---|---|---|---|---|---|
| Thaely Tech Tabi (Obsidian Black) | Thaely | Footwear | ₹5,999 | 1 pair | https://thaely.com/products/tech-tabi-obsidian-black-barefoot-running-shoes |
| Thaely Tech Tabi (Ruby Red) | Thaely | Footwear | ₹5,999 | 1 pair | https://thaely.com/products/tech-tabi-ruby-red-barefoot-running-shoes |
| Aulive June Piña Wallet | Aulive | Bags & wallets | ₹1,999 | 1 piece | https://www.aulive.in/products/june-pina-wallet |

### Household & Cleaning

| Product | Brand | Type | Price (approx.) | Size | Product page |
|---|---|---|---|---|---|
| Born Good Disinfectant Floor Cleaner | Born Good | Floor & surface | ₹299 | 1 L | https://www.borngood.in/products/disinfecting-floor-cleaner-born-good |
| Born Good Concentrated Laundry Liquid | Born Good | Laundry | ₹399 | 1 L | https://www.borngood.in/products/plant-based-concentrated-liquid-laundry-detergent |
| Beco Natural Dishwash Liquid | Beco | Dishwash | ₹249 | 750 ml | https://www.letsbeco.com/products/natural-dishwashing-liquid-750-ml |
| Koparo All-Purpose Surface Cleaner (Orange) | Koparo | Floor & surface | ₹299 | 500 ml | https://koparoclean.com/products/all-purpose-cleaner-500ml-orange |

## 10. Brands (14)

| Brand | Categories | Website | About |
|---|---|---|---|
| Goodmylk | food | https://goodmylk.in | A Bengaluru-born brand making plant-based curd, butter, milk and more from cashews, oats and peanuts. |
| Raw Pressery | food | https://www.rawpressery.com | Indian drinks brand known for cold-pressed juices. Also makes almond and other plant milks. |
| Hello Tempayy | food | https://hellotempayy.com | Makes tempeh, a high-protein block of fermented soybeans, in India. A good swap for paneer. |
| Blue Tribe | food | https://www.bluetribefoods.com | Plant-based meat brand making keema, nuggets and sausages from peas and soy. |
| Wakao Foods | food | https://wakaofoods.com | Turns jackfruit into ready-to-cook meals that feel like meat. Grown and made in India. |
| Papacream | food | https://www.papacream.com | Gourmet ice cream brand with a separate dairy-free vegan range. |
| Plum | cosmetics | https://plumgoodness.com | Skin, hair and body care brand that says all its products are 100% vegan and cruelty-free. |
| Minimalist | cosmetics | https://beminimalist.co | Skin care with clear ingredient labels. The brand says its range is vegan and not tested on animals. |
| Earth Rhythm | cosmetics | https://earthrhythm.com | Skin care and sun care brand with low-waste packaging. Vegan as per the brand. |
| Thaely | fashion | https://thaely.com | Makes sneakers from recycled plastic bags and bottles. Vegan as per the brand. |
| Aulive | fashion | https://www.aulive.in | Bags, backpacks and laptop sleeves made from animal-free faux leather. |
| Beco | household | https://www.letsbeco.com | Plant-based home cleaning products and bamboo-based daily-use items. |
| Born Good | household | https://www.borngood.in | Plant-based home and laundry products for Indian homes. |
| Koparo | household | https://koparoclean.com | Cleaning products formulated with plant-based ingredients. |

## 11. Guides

- Going vegan in India: a simple start (4 min read)
- Hidden animal ingredients to look for (3 min read)
- Vegan sweets for every festival (3 min read)
- How to read a label in 1 minute (2 min read)

## 12. Campaigns (Why vegan page)

- The truth about dairy
- Leather and fur
- Animal rides
- Animal testing

## 13. Languages

en = English, hi = हिन्दी, mr = मराठी, bn = বাংলা, ta = தமிழ், te = తెలుగు, kn = ಕನ್ನಡ, gu = ગુજરાતી, ml = മലയാളം, pa = ਪੰਜਾਬੀ

## 14. Files and folders

```
D:\vegan directions\
  start.bat        Double-click to run the demo
  server.ps1       Small local web server (used by start.bat)
  README.txt       How to run and host
  PLAN.md          This plan
  site\            The website (this folder is what you upload to host it)
    index.html ... 404.html, map.html 13 page files
    assets\css\style.css             All styling
    assets\js\icons.js               Simple line icons
    assets\js\i18n.js                Menu and button text in 10 languages
    assets\js\data.js                Categories, brands, swaps, campaigns, guides, pages, photos
    assets\js\products.js            All products and demo reviews
    assets\js\places.js              Map places and communities (Pune, Delhi)
    assets\img\                      Logo and favicon
```

Technical notes: plain HTML, CSS and JavaScript (ES5, for old phones). No build step, no database. Data is kept in JavaScript files so the site also works by opening index.html directly.

## 15. How to run locally

1. Open `D:\vegan directions`.
2. Double-click `start.bat`. It starts a local server on http://localhost:8080 (or the next free port up to 8090) and opens the browser.
3. If PowerShell is blocked, it opens `site\index.html` directly instead.
4. To see a language, add `?lang=` to the link, for example `http://localhost:8080/?lang=hi`.

## 16. How to add or change content

- **New product:** add an entry in `products.js` with id, name, brand, category, type, price, size, badges, img (photo link), url (product page), Amazon search words, summary in 10 languages, and details, note, pros and cons in English, Hindi and Marathi.
- **New brand:** add it to `VD.brands` in `data.js`.
- **New guide:** add it to `VD.guides` in `data.js` and its photo to `VD.photos`.
- **Menu or button text:** change it in `i18n.js` for all 10 languages.
- After any change, run the two skills (content review and maintenance check).

## 17. Hosting on Cloudflare Pages (after approval)

1. Sign in at dash.cloudflare.com, open Workers & Pages, and create a Pages project with "Direct upload".
2. Upload the `site` folder.
3. You get a free link like `vegan-direction.pages.dev`. A custom domain can be added later.
4. No server code is needed; the PowerShell server is only for local use.

## 18. Next steps

- Show the demo to the client and collect feedback.
- Get permission for brand photos, or use the client's own photos.
- Replace demo reviews with real ones, and confirm prices.
- Finish full translations for the remaining 7 languages.
- Make the "Suggest a brand" form send real messages (for example, to email or a Google Sheet).
- Add more products (target about 30+) and the Amazon affiliate tag.
- Host on Cloudflare Pages and connect a domain.

