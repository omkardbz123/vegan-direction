VEGAN DIRECTION INDIA - DEMO WEBSITE
====================================

HOW TO OPEN IT
1. Double-click start.bat
2. Your browser opens at http://localhost:8080/index.html
3. Keep the black window open while you use the site. Close it to stop.

If start.bat cannot start, you can also open site\index.html directly.

LANGUAGES
Use the language menu at the top, or add ?lang= to any link:
  en English, hi Hindi, mr Marathi, bn Bengali, ta Tamil,
  te Telugu, kn Kannada, gu Gujarati, ml Malayalam, pa Punjabi
Example: http://localhost:8080/product.html?id=goodmylk-cashew-curd&lang=mr
Every link on the site keeps the language, so shared links open in the same language.

WHERE THINGS ARE
  site\assets\js\products.js   products (prices, notes, pros and cons)
  site\assets\js\data.js       categories, brands, swaps, guides, About and Why vegan text
  site\assets\js\i18n.js       all buttons and menu text in 10 languages
  site\assets\css\style.css    colours and layout
  site\assets\img\logo.png     logo

DEMO NOTES
- Prices are approximate. Ratings and reviews are sample data, marked "Demo review".
- Translations are machine-assisted. A native speaker should check each language before launch.
- Product text is fully translated in English, Hindi and Marathi. Other languages show a short note
  where some text is still in English.
- The "Suggest a brand" form does not send anything yet.
- Fonts load from Google Fonts when online. Offline, the site uses the phone or computer's own fonts.

PUTTING IT ONLINE (CLOUDFLARE PAGES)
Upload the "site" folder as a Cloudflare Pages project (Direct Upload). No build step is needed.
