/* Site data: categories, brands, swaps, guides and page text.
   Text fields are objects by language code. Missing languages fall back to English. */
window.VD = window.VD || {};

VD.categories = [
  { id: "food", icon: "food", tone: "t-food",
    name: { en: "Food & Drinks", hi: "खाना और पेय", mr: "अन्न आणि पेये", bn: "খাবার ও পানীয়", ta: "உணவு & பானங்கள்", te: "ఆహారం & పానీయాలు", kn: "ಆಹಾರ ಮತ್ತು ಪಾನೀಯ", gu: "ખોરાક અને પીણાં", ml: "ഭക്ഷണവും പാനീയവും", pa: "ਖਾਣਾ ਅਤੇ ਪੀਣ" },
    intro: { en: "Plant milk, curd, butter, ice cream and protein swaps for your everyday Indian meals.",
      hi: "रोज़ के भारतीय खाने के लिए पौधों से बना दूध, दही, मक्खन, आइसक्रीम और प्रोटीन।",
      mr: "रोजच्या भारतीय जेवणासाठी वनस्पतीजन्य दूध, दही, बटर, आइसक्रीम आणि प्रथिने.",
      bn: "রোজকার ভারতীয় খাবারের জন্য উদ্ভিজ্জ দুধ, দই, মাখন, আইসক্রিম ও প্রোটিন।",
      ta: "தினசரி இந்திய உணவுக்கு தாவரப் பால், தயிர், வெண்ணெய், ஐஸ்கிரீம் மற்றும் புரத மாற்றுகள்.",
      te: "రోజువారీ భారతీయ భోజనానికి మొక్కల పాలు, పెరుగు, వెన్న, ఐస్‌క్రీమ్, ప్రోటీన్ ప్రత్యామ్నాయాలు.",
      kn: "ದಿನನಿತ್ಯದ ಭಾರತೀಯ ಊಟಕ್ಕೆ ಸಸ್ಯ ಹಾಲು, ಮೊಸರು, ಬೆಣ್ಣೆ, ಐಸ್‌ಕ್ರೀಮ್ ಮತ್ತು ಪ್ರೋಟೀನ್.",
      gu: "રોજના ભારતીય ભોજન માટે વનસ્પતિ દૂધ, દહીં, માખણ, આઇસક્રીમ અને પ્રોટીન.",
      ml: "ദിവസേനയുള്ള ഇന്ത്യൻ ഭക്ഷണത്തിന് സസ്യ പാൽ, തൈര്, വെണ്ണ, ഐസ്ക്രീം, പ്രോട്ടീൻ.",
      pa: "ਰੋਜ਼ਾਨਾ ਭਾਰਤੀ ਖਾਣੇ ਲਈ ਪੌਦਿਆਂ ਦਾ ਦੁੱਧ, ਦਹੀਂ, ਮੱਖਣ, ਆਈਸਕ੍ਰੀਮ ਅਤੇ ਪ੍ਰੋਟੀਨ।" },
    subs: ["milk", "curd", "butter", "icecream", "protein"] },
  { id: "cosmetics", icon: "cosmetics", tone: "t-cosmetics",
    name: { en: "Cosmetics & Personal Care", hi: "कॉस्मेटिक्स और निजी देखभाल", mr: "सौंदर्य आणि वैयक्तिक काळजी", bn: "প্রসাধনী ও ব্যক্তিগত যত্ন", ta: "அழகு & தனிப்பட்ட பராமரிப்பு", te: "సౌందర్యం & వ్యక్తిగత సంరక్షణ", kn: "ಸೌಂದರ್ಯ ಮತ್ತು ವೈಯಕ್ತಿಕ ಆರೈಕೆ", gu: "કોસ્મેટિક્સ અને વ્યક્તિગત સંભાળ", ml: "സൗന്ദര്യവും വ്യക്തിഗത പരിചരണവും", pa: "ਕਾਸਮੈਟਿਕਸ ਅਤੇ ਨਿੱਜੀ ਦੇਖਭਾਲ" },
    intro: { en: "Skin care, hair care and makeup with no animal ingredients and no animal testing.",
      hi: "बिना पशु सामग्री और बिना पशु परीक्षण वाली त्वचा, बाल और मेकअप देखभाल।",
      mr: "प्राणिजन्य घटक आणि प्राण्यांवरील चाचणी नसलेली त्वचा, केस आणि मेकअप उत्पादने.",
      bn: "প্রাণিজ উপাদান ও প্রাণীর উপর পরীক্ষা ছাড়া ত্বক, চুল ও মেকআপের যত্ন।",
      ta: "விலங்குப் பொருட்களும் விலங்குச் சோதனையும் இல்லாத சருமம், முடி மற்றும் மேக்கப் பொருட்கள்.",
      te: "జంతు పదార్థాలు, జంతు పరీక్షలు లేని చర్మ, జుట్టు, మేకప్ ఉత్పత్తులు.",
      kn: "ಪ್ರಾಣಿ ಪದಾರ್ಥ ಮತ್ತು ಪ್ರಾಣಿ ಪರೀಕ್ಷೆ ಇಲ್ಲದ ಚರ್ಮ, ಕೂದಲು ಮತ್ತು ಮೇಕಪ್ ಉತ್ಪನ್ನಗಳು.",
      gu: "પ્રાણીજ ઘટકો અને પ્રાણી પરીક્ષણ વિનાની ત્વચા, વાળ અને મેકઅપની વસ્તુઓ.",
      ml: "മൃഗ ഘടകങ്ങളും മൃഗ പരീക്ഷണവും ഇല്ലാത്ത ചർമ്മ, മുടി, മേക്കപ്പ് ഉൽപ്പന്നങ്ങൾ.",
      pa: "ਬਿਨਾਂ ਜਾਨਵਰੀ ਤੱਤਾਂ ਅਤੇ ਬਿਨਾਂ ਜਾਨਵਰਾਂ 'ਤੇ ਟੈਸਟ ਵਾਲੀ ਚਮੜੀ, ਵਾਲ ਅਤੇ ਮੇਕਅੱਪ ਦੇਖਭਾਲ।" },
    subs: ["skincare", "haircare", "makeup"] },
  { id: "fashion", icon: "fashion", tone: "t-fashion",
    name: { en: "Fashion & Accessories", hi: "फ़ैशन और एक्सेसरीज़", mr: "फॅशन आणि ॲक्सेसरीज", bn: "ফ্যাশন ও অ্যাকসেসরিজ", ta: "ஃபேஷன் & அணிகலன்கள்", te: "ఫ్యాషన్ & యాక్సెసరీలు", kn: "ಫ್ಯಾಷನ್ ಮತ್ತು ಆಕ್ಸೆಸರೀಸ್", gu: "ફેશન અને એક્સેસરીઝ", ml: "ഫാഷനും ആക്സസറികളും", pa: "ਫੈਸ਼ਨ ਅਤੇ ਐਕਸੈਸਰੀਜ਼" },
    intro: { en: "Shoes, bags and wallets made from cork, canvas, recycled plastic and plant leather, not animal skin.",
      hi: "कॉर्क, कैनवास, रीसायकल प्लास्टिक और पौधों के चमड़े से बने जूते, बैग और वॉलेट, जानवरों की खाल से नहीं।",
      mr: "कॉर्क, कॅनव्हास, पुनर्वापर प्लास्टिक आणि वनस्पती चामड्यापासून बनलेले बूट, बॅग आणि पाकीट, प्राण्यांच्या कातडीपासून नाही.",
      bn: "কর্ক, ক্যানভাস, রিসাইকেল প্লাস্টিক ও উদ্ভিজ্জ চামড়ার জুতো, ব্যাগ ও ওয়ালেট, পশুর চামড়া নয়।",
      ta: "கார்க், கேன்வாஸ், மறுசுழற்சி பிளாஸ்டிக் மற்றும் தாவரத் தோலால் ஆன காலணிகள், பைகள், பணப்பைகள்.",
      te: "కార్క్, కాన్వాస్, రీసైకిల్ ప్లాస్టిక్, మొక్కల తోలుతో చేసిన చెప్పులు, బ్యాగులు, వాలెట్లు.",
      kn: "ಕಾರ್ಕ್, ಕ್ಯಾನ್ವಾಸ್, ಮರುಬಳಕೆ ಪ್ಲಾಸ್ಟಿಕ್ ಮತ್ತು ಸಸ್ಯ ಚರ್ಮದಿಂದ ಮಾಡಿದ ಚಪ್ಪಲಿ, ಬ್ಯಾಗ್, ವಾಲೆಟ್.",
      gu: "કૉર્ક, કેનવાસ, રિસાયકલ પ્લાસ્ટિક અને વનસ્પતિ ચામડાનાં જૂતાં, બેગ અને પાકીટ.",
      ml: "കോർക്ക്, കാൻവാസ്, പുനരുപയോഗ പ്ലാസ്റ്റിക്, സസ്യ തുകൽ എന്നിവകൊണ്ടുള്ള ചെരിപ്പ്, ബാഗ്, വാലറ്റ്.",
      pa: "ਕਾਰਕ, ਕੈਨਵਸ, ਰੀਸਾਈਕਲ ਪਲਾਸਟਿਕ ਅਤੇ ਪੌਦਿਆਂ ਦੇ ਚਮੜੇ ਤੋਂ ਬਣੇ ਜੁੱਤੇ, ਬੈਗ ਅਤੇ ਬਟੂਏ।" },
    subs: ["footwear", "bags"] },
  { id: "household", icon: "household", tone: "t-household",
    name: { en: "Household & Cleaning", hi: "घरेलू और सफ़ाई", mr: "घरगुती आणि स्वच्छता", bn: "গৃহস্থালি ও পরিষ্কার", ta: "வீடு & சுத்தம்", te: "ఇల్లు & శుభ్రత", kn: "ಮನೆ ಮತ್ತು ಸ್ವಚ್ಛತೆ", gu: "ઘરવપરાશ અને સફાઈ", ml: "വീടും ശുചീകരണവും", pa: "ਘਰੇਲੂ ਅਤੇ ਸਫ਼ਾਈ" },
    intro: { en: "Plant-based cleaners for floors, dishes and laundry that are gentle on your home.",
      hi: "फ़र्श, बर्तन और कपड़ों के लिए पौधों से बने, घर के लिए सौम्य क्लीनर।",
      mr: "फरशी, भांडी आणि कपड्यांसाठी वनस्पतीजन्य, घरासाठी सौम्य क्लीनर.",
      bn: "মেঝে, বাসন ও কাপড়ের জন্য উদ্ভিজ্জ, ঘরের জন্য কোমল ক্লিনার।",
      ta: "தரை, பாத்திரம், துணிகளுக்கு தாவர அடிப்படையிலான மென்மையான சுத்தப் பொருட்கள்.",
      te: "నేల, గిన్నెలు, బట్టల కోసం మొక్కల ఆధారిత సున్నితమైన క్లీనర్లు.",
      kn: "ನೆಲ, ಪಾತ್ರೆ ಮತ್ತು ಬಟ್ಟೆಗಳಿಗೆ ಸಸ್ಯ ಆಧಾರಿತ ಮೃದು ಕ್ಲೀನರ್‌ಗಳು.",
      gu: "ફ્લોર, વાસણ અને કપડાં માટે વનસ્પતિ આધારિત સૌમ્ય ક્લીનર.",
      ml: "തറ, പാത്രം, വസ്ത്രം എന്നിവയ്ക്ക് സസ്യാധിഷ്ഠിത മൃദുവായ ക്ലീനറുകൾ.",
      pa: "ਫ਼ਰਸ਼, ਭਾਂਡਿਆਂ ਅਤੇ ਕੱਪੜਿਆਂ ਲਈ ਪੌਦਿਆਂ ਤੋਂ ਬਣੇ ਨਰਮ ਕਲੀਨਰ।" },
    subs: ["cleaning", "dishwash", "laundry"] }
];

VD.subs = {
  milk: { en: "Milk", hi: "दूध", mr: "दूध", bn: "দুধ", ta: "பால்", te: "పాలు", kn: "ಹಾಲು", gu: "દૂધ", ml: "പാൽ", pa: "ਦੁੱਧ" },
  curd: { en: "Curd", hi: "दही", mr: "दही", bn: "দই", ta: "தயிர்", te: "పెరుగు", kn: "ಮೊಸರು", gu: "દહીં", ml: "തൈര്", pa: "ਦਹੀਂ" },
  butter: { en: "Butter & ghee", hi: "मक्खन और घी", mr: "बटर आणि तूप", bn: "মাখন ও ঘি", ta: "வெண்ணெய் & நெய்", te: "వెన్న & నెయ్యి", kn: "ಬೆಣ್ಣೆ ಮತ್ತು ತುಪ್ಪ", gu: "માખણ અને ઘી", ml: "വെണ്ണയും നെയ്യും", pa: "ਮੱਖਣ ਅਤੇ ਘਿਓ" },
  icecream: { en: "Ice cream", hi: "आइसक्रीम", mr: "आइसक्रीम", bn: "আইসক্রিম", ta: "ஐஸ்கிரீம்", te: "ఐస్‌క్రీమ్", kn: "ಐಸ್‌ಕ್ರೀಮ್", gu: "આઇસક્રીમ", ml: "ഐസ്ക്രീം", pa: "ਆਈਸਕ੍ਰੀਮ" },
  protein: { en: "Paneer & meat swaps", hi: "पनीर और मांस के विकल्प", mr: "पनीर आणि मांसाचे पर्याय", bn: "পনির ও মাংসের বিকল্প", ta: "பனீர் & இறைச்சி மாற்று", te: "పనీర్ & మాంసం ప్రత్యామ్నాయం", kn: "ಪನೀರ್ ಮತ್ತು ಮಾಂಸದ ಪರ್ಯಾಯ", gu: "પનીર અને માંસના વિકલ્પ", ml: "പനീർ & മാംസ പകരം", pa: "ਪਨੀਰ ਅਤੇ ਮੀਟ ਦੇ ਬਦਲ" },
  skincare: { en: "Skin care", hi: "त्वचा देखभाल", mr: "त्वचेची काळजी", bn: "ত্বকের যত্ন", ta: "சரும பராமரிப்பு", te: "చర్మ సంరక్షణ", kn: "ಚರ್ಮದ ಆರೈಕೆ", gu: "ત્વચા સંભાળ", ml: "ചർമ്മ സംരക്ഷണം", pa: "ਚਮੜੀ ਦੀ ਦੇਖਭਾਲ" },
  haircare: { en: "Hair care", hi: "बालों की देखभाल", mr: "केसांची काळजी", bn: "চুলের যত্ন", ta: "முடி பராமரிப்பு", te: "జుట్టు సంరక్షణ", kn: "ಕೂದಲ ಆರೈಕೆ", gu: "વાળની સંભાળ", ml: "മുടി സംരക്ഷണം", pa: "ਵਾਲਾਂ ਦੀ ਦੇਖਭਾਲ" },
  makeup: { en: "Lip care", hi: "होंठों की देखभाल", mr: "ओठांची काळजी", bn: "ঠোঁটের যত্ন", ta: "உதடு பராமரிப்பு", te: "పెదవుల సంరక్షణ", kn: "ತುಟಿ ಆರೈಕೆ", gu: "હોઠની સંભાળ", ml: "ചുണ്ട് പരിചരണം", pa: "ਬੁੱਲ੍ਹਾਂ ਦੀ ਦੇਖਭਾਲ" },
  footwear: { en: "Footwear", hi: "जूते", mr: "पादत्राणे", bn: "জুতো", ta: "காலணிகள்", te: "చెప్పులు", kn: "ಪಾದರಕ್ಷೆ", gu: "જૂતાં", ml: "പാദരക്ഷ", pa: "ਜੁੱਤੀਆਂ" },
  bags: { en: "Bags & wallets", hi: "बैग और वॉलेट", mr: "बॅग आणि पाकीट", bn: "ব্যাগ ও ওয়ালেট", ta: "பைகள் & பணப்பைகள்", te: "బ్యాగులు & వాలెట్లు", kn: "ಬ್ಯಾಗ್ ಮತ್ತು ವಾಲೆಟ್", gu: "બેગ અને પાકીટ", ml: "ബാഗും വാലറ്റും", pa: "ਬੈਗ ਅਤੇ ਬਟੂਏ" },
  cleaning: { en: "Floor & surface", hi: "फ़र्श और सतह", mr: "फरशी आणि पृष्ठभाग", bn: "মেঝে ও তল", ta: "தரை & மேற்பரப்பு", te: "నేల & ఉపరితలం", kn: "ನೆಲ ಮತ್ತು ಮೇಲ್ಮೈ", gu: "ફ્લોર અને સપાટી", ml: "തറയും പ്രതലവും", pa: "ਫ਼ਰਸ਼ ਅਤੇ ਸਤ੍ਹਾ" },
  dishwash: { en: "Dishwash", hi: "बर्तन धोना", mr: "भांडी धुणे", bn: "বাসন ধোয়া", ta: "பாத்திரம் கழுவுதல்", te: "గిన్నెలు కడగడం", kn: "ಪಾತ್ರೆ ತೊಳೆಯುವುದು", gu: "વાસણ ધોવા", ml: "പാത്രം കഴുകൽ", pa: "ਭਾਂਡੇ ਧੋਣਾ" },
  laundry: { en: "Laundry", hi: "कपड़े धोना", mr: "कपडे धुणे", bn: "কাপড় কাচা", ta: "துணி துவைத்தல்", te: "బట్టలు ఉతకడం", kn: "ಬಟ್ಟೆ ಒಗೆಯುವುದು", gu: "કપડાં ધોવા", ml: "അലക്ക്", pa: "ਕੱਪੜੇ ਧੋਣਾ" }
};

VD.brands = [
  { id: "goodmylk", name: "Goodmylk", color: "#2F6B3A", url: "https://goodmylk.in", cats: ["food"], badges: ["vegan", "india"],
    about: { en: "A Bengaluru-born brand making plant-based curd, butter, milk and more from cashews, oats and peanuts.", hi: "बेंगलुरु का ब्रांड, जो काजू, ओट्स और मूंगफली से पौधों पर आधारित दही, मक्खन, दूध और बहुत कुछ बनाता है।", mr: "बेंगळुरूचा ब्रँड, जो काजू, ओट्स आणि शेंगदाण्यांपासून वनस्पतीजन्य दही, बटर, दूध बनवतो." } },
  { id: "raw-pressery", name: "Raw Pressery", color: "#3B7A57", url: "https://www.rawpressery.com", cats: ["food"], badges: ["india"],
    about: { en: "Indian drinks brand known for cold-pressed juices. Also makes almond and other plant milks.", hi: "कोल्ड-प्रेस्ड जूस के लिए जाना जाने वाला भारतीय ब्रांड। बादाम और दूसरे पौधों के दूध भी बनाता है।", mr: "कोल्ड-प्रेस्ड ज्यूससाठी ओळखला जाणारा भारतीय ब्रँड. बदाम आणि इतर वनस्पती दूधही बनवतो." } },
  { id: "hello-tempayy", name: "Hello Tempayy", color: "#8A5A00", url: "https://hellotempayy.com", cats: ["food"], badges: ["vegan", "india"],
    about: { en: "Makes tempeh, a high-protein block of fermented soybeans, in India. A good swap for paneer.", hi: "भारत में टेम्पे बनाता है, जो खमीर उठी सोयाबीन का प्रोटीन से भरपूर टुकड़ा है। पनीर का अच्छा विकल्प।", mr: "भारतात टेम्पे बनवतो, आंबवलेल्या सोयाबीनचा प्रथिनयुक्त तुकडा. पनीरचा चांगला पर्याय." } },
  { id: "blue-tribe", name: "Blue Tribe", color: "#1E5B8C", url: "https://www.bluetribefoods.com", cats: ["food"], badges: ["vegan", "india"],
    about: { en: "Plant-based meat brand making keema, nuggets and sausages from peas and soy.", hi: "मटर और सोया से कीमा, नगेट्स और सॉसेज बनाने वाला प्लांट-बेस्ड मीट ब्रांड।", mr: "वाटाणा आणि सोयापासून खिमा, नगेट्स आणि सॉसेज बनवणारा वनस्पतीजन्य मांस ब्रँड." } },
  { id: "wakao", name: "Wakao Foods", color: "#5E7A1F", url: "https://wakaofoods.com", cats: ["food"], badges: ["vegan", "india"],
    about: { en: "Turns jackfruit into ready-to-cook meals that feel like meat. Grown and made in India.", hi: "कटहल से रेडी-टू-कुक खाना बनाता है जो मांस जैसा लगता है। भारत में उगाया और बनाया गया।", mr: "फणसापासून मांसासारखे वाटणारे रेडी-टू-कुक पदार्थ बनवतो. भारतात पिकवलेले आणि बनवलेले." } },
  { id: "papacream", name: "Papacream", color: "#6B3E26", url: "https://www.papacream.com", cats: ["food"], badges: ["india"],
    about: { en: "Gourmet ice cream brand with a separate dairy-free vegan range.", hi: "गॉरमेट आइसक्रीम ब्रांड, जिसकी अलग डेयरी-मुक्त वीगन रेंज है।", mr: "गॉरमेट आइसक्रीम ब्रँड, ज्याची वेगळी दुग्धमुक्त वीगन श्रेणी आहे." } },
  { id: "plum", name: "Plum", color: "#5B2A6E", url: "https://plumgoodness.com", cats: ["cosmetics"], badges: ["vegan", "cf", "india"],
    about: { en: "Skin, hair and body care brand that says all its products are 100% vegan and cruelty-free.", hi: "त्वचा, बाल और शरीर की देखभाल का ब्रांड, जो कहता है कि उसके सभी उत्पाद 100% वीगन और क्रूरता-मुक्त हैं।", mr: "त्वचा, केस आणि शरीर काळजीचा ब्रँड, जो सांगतो की त्याची सर्व उत्पादने 100% वीगन आणि क्रूरता-मुक्त आहेत." } },
  { id: "minimalist", name: "Minimalist", color: "#222222", url: "https://beminimalist.co", cats: ["cosmetics"], badges: ["vegan", "cf", "india"],
    about: { en: "Skin care with clear ingredient labels. The brand says its range is vegan and not tested on animals.", hi: "साफ़ सामग्री सूची वाली त्वचा देखभाल। ब्रांड कहता है कि उसकी रेंज वीगन है और जानवरों पर परीक्षण नहीं होता।", mr: "स्पष्ट घटक यादी असलेली त्वचा काळजी. ब्रँड सांगतो की उत्पादने वीगन आहेत आणि प्राण्यांवर चाचणी होत नाही." } },
  { id: "earth-rhythm", name: "Earth Rhythm", color: "#3F6E68", url: "https://earthrhythm.com", cats: ["cosmetics"], badges: ["vegan", "cf", "india"],
    about: { en: "Skin care and sun care brand with low-waste packaging. Vegan as per the brand.", hi: "कम कचरे वाली पैकेजिंग के साथ त्वचा और धूप से सुरक्षा का ब्रांड। ब्रांड के अनुसार वीगन।", mr: "कमी कचऱ्याच्या पॅकेजिंगसह त्वचा आणि सूर्य संरक्षणाचा ब्रँड. ब्रँडनुसार वीगन." } },
  { id: "thaely", name: "Thaely", color: "#0F6E6E", url: "https://thaely.com", cats: ["fashion"], badges: ["vegan", "india"],
    about: { en: "Makes sneakers from recycled plastic bags and bottles. Vegan as per the brand.", hi: "रीसायकल प्लास्टिक थैलियों और बोतलों से स्नीकर्स बनाता है। ब्रांड के अनुसार वीगन।", mr: "पुनर्वापर केलेल्या प्लास्टिक पिशव्या आणि बाटल्यांपासून स्नीकर्स बनवतो. ब्रँडनुसार वीगन." } },
  { id: "aulive", name: "Aulive", color: "#7A4B2A", url: "https://www.aulive.in", cats: ["fashion"], badges: ["vegan", "india"],
    about: { en: "Bags, backpacks and laptop sleeves made from animal-free faux leather.", hi: "बिना पशु के बने नकली चमड़े से बैग, बैकपैक और लैपटॉप स्लीव।", mr: "प्राणिमुक्त कृत्रिम चामड्यापासून बॅग, बॅकपॅक आणि लॅपटॉप स्लीव्ह." } },
  { id: "beco", name: "Beco", color: "#4C8C4A", url: "https://www.letsbeco.com", cats: ["household"], badges: ["india"],
    about: { en: "Plant-based home cleaning products and bamboo-based daily-use items.", hi: "पौधों पर आधारित घर की सफ़ाई के उत्पाद और बांस से बनी रोज़ की चीज़ें।", mr: "वनस्पतीजन्य घर स्वच्छता उत्पादने आणि बांबूपासून बनलेल्या रोजच्या वस्तू." } },
  { id: "born-good", name: "Born Good", color: "#C06A2B", url: "https://www.borngood.in", cats: ["household"], badges: ["india"],
    about: { en: "Plant-based home and laundry products for Indian homes.", hi: "भारतीय घरों के लिए पौधों पर आधारित घर और कपड़े धोने के उत्पाद।", mr: "भारतीय घरांसाठी वनस्पतीजन्य घर आणि कपडे धुण्याची उत्पादने." } },
  { id: "koparo", name: "Koparo", color: "#2B6C9E", url: "https://koparoclean.com", cats: ["household"], badges: ["india"],
    about: { en: "Cleaning products formulated with plant-based ingredients.", hi: "पौधों पर आधारित सामग्री से बने सफ़ाई उत्पाद।", mr: "वनस्पतीजन्य घटकांपासून बनलेली स्वच्छता उत्पादने." } }
];

VD.swaps = [
  { from: "milk", to: "milk", fromIcon: "milk", toIcon: "milk", sub: "milk", cat: "food",
    f: { en: "Dairy milk", hi: "डेयरी दूध", mr: "डेअरी दूध", bn: "গরুর দুধ", ta: "பசும்பால்", te: "పాడి పాలు", kn: "ಹೈನು ಹಾಲು", gu: "ડેરી દૂધ", ml: "പശുവിൻ പാൽ", pa: "ਡੇਅਰੀ ਦੁੱਧ" },
    t: { en: "Almond or oat milk", hi: "बादाम या ओट्स दूध", mr: "बदाम किंवा ओट्स दूध", bn: "আমন্ড বা ওট দুধ", ta: "பாதாம் அல்லது ஓட்ஸ் பால்", te: "బాదం లేదా ఓట్స్ పాలు", kn: "ಬಾದಾಮಿ ಅಥವಾ ಓಟ್ಸ್ ಹಾಲು", gu: "બદામ કે ઓટ્સ દૂધ", ml: "ബദാം അല്ലെങ്കിൽ ഓട്സ് പാൽ", pa: "ਬਦਾਮ ਜਾਂ ਓਟਸ ਦੁੱਧ" } },
  { fromIcon: "curd", toIcon: "curd", sub: "curd", cat: "food",
    f: { en: "Dahi", hi: "दही", mr: "दही", bn: "দই", ta: "தயிர்", te: "పెరుగు", kn: "ಮೊಸರು", gu: "દહીં", ml: "തൈര്", pa: "ਦਹੀਂ" },
    t: { en: "Cashew or peanut curd", hi: "काजू या मूंगफली दही", mr: "काजू किंवा शेंगदाणा दही", bn: "কাজু বা বাদাম দই", ta: "முந்திரி அல்லது வேர்க்கடலை தயிர்", te: "జీడిపప్పు లేదా వేరుశనగ పెరుగు", kn: "ಗೋಡಂಬಿ ಅಥವಾ ಕಡಲೆಕಾಯಿ ಮೊಸರು", gu: "કાજુ કે મગફળી દહીં", ml: "കശുവണ്ടി അല്ലെങ്കിൽ നിലക്കടല തൈര്", pa: "ਕਾਜੂ ਜਾਂ ਮੂੰਗਫਲੀ ਦਹੀਂ" } },
  { fromIcon: "block", toIcon: "block", sub: "protein", cat: "food",
    f: { en: "Paneer", hi: "पनीर", mr: "पनीर", bn: "পনির", ta: "பனீர்", te: "పనీర్", kn: "ಪನೀರ್", gu: "પનીર", ml: "പനീർ", pa: "ਪਨੀਰ" },
    t: { en: "Tofu or tempeh", hi: "टोफ़ू या टेम्पे", mr: "टोफू किंवा टेम्पे", bn: "টোফু বা টেম্পে", ta: "டோஃபு அல்லது டெம்பே", te: "టోఫు లేదా టెంపే", kn: "ಟೋಫು ಅಥವಾ ಟೆಂಪೆ", gu: "ટોફુ કે ટેમ્પે", ml: "ടോഫു അല്ലെങ്കിൽ ടെമ്പേ", pa: "ਟੋਫੂ ਜਾਂ ਟੈਂਪੇ" } },
  { fromIcon: "butter", toIcon: "butter", sub: "butter", cat: "food",
    f: { en: "Ghee & butter", hi: "घी और मक्खन", mr: "तूप आणि लोणी", bn: "ঘি ও মাখন", ta: "நெய் & வெண்ணெய்", te: "నెయ్యి & వెన్న", kn: "ತುಪ್ಪ ಮತ್ತು ಬೆಣ್ಣೆ", gu: "ઘી અને માખણ", ml: "നെയ്യും വെണ്ണയും", pa: "ਘਿਓ ਅਤੇ ਮੱਖਣ" },
    t: { en: "Vegan butter or cold-pressed oil", hi: "वीगन मक्खन या कोल्ड-प्रेस्ड तेल", mr: "वीगन बटर किंवा कोल्ड-प्रेस्ड तेल", bn: "ভিগান মাখন বা কোল্ড-প্রেসড তেল", ta: "வீகன் வெண்ணெய் அல்லது செக்கு எண்ணெய்", te: "వీగన్ వెన్న లేదా గానుగ నూనె", kn: "ವೀಗನ್ ಬೆಣ್ಣೆ ಅಥವಾ ಗಾಣದ ಎಣ್ಣೆ", gu: "વીગન માખણ કે ઘાણીનું તેલ", ml: "വീഗൻ വെണ്ണ അല്ലെങ്കിൽ ചക്കിലാട്ടിയ എണ്ണ", pa: "ਵੀਗਨ ਮੱਖਣ ਜਾਂ ਕੋਲਡ-ਪ੍ਰੈੱਸਡ ਤੇਲ" } },
  { fromIcon: "icecream", toIcon: "icecream", sub: "icecream", cat: "food",
    f: { en: "Dairy ice cream", hi: "डेयरी आइसक्रीम", mr: "डेअरी आइसक्रीम", bn: "দুধের আইসক্রিম", ta: "பால் ஐஸ்கிரீம்", te: "పాల ఐస్‌క్రీమ్", kn: "ಹಾಲಿನ ಐಸ್‌ಕ್ರೀಮ್", gu: "ડેરી આઇસક્રીમ", ml: "പാൽ ഐസ്ക്രീം", pa: "ਡੇਅਰੀ ਆਈਸਕ੍ਰੀਮ" },
    t: { en: "Vegan ice cream", hi: "वीगन आइसक्रीम", mr: "वीगन आइसक्रीम", bn: "ভিগান আইসক্রিম", ta: "வீகன் ஐஸ்கிரீம்", te: "వీగన్ ఐస్‌క్రీమ్", kn: "ವೀಗನ್ ಐಸ್‌ಕ್ರೀಮ್", gu: "વીગન આઇસક્રીમ", ml: "വീഗൻ ഐസ്ക്രീം", pa: "ਵੀਗਨ ਆਈਸਕ੍ਰੀਮ" } },
  { fromIcon: "wallet", toIcon: "wallet", sub: "bags", cat: "fashion",
    f: { en: "Leather wallet", hi: "चमड़े का वॉलेट", mr: "चामड्याचे पाकीट", bn: "চামড়ার ওয়ালেট", ta: "தோல் பணப்பை", te: "తోలు వాలెట్", kn: "ಚರ್ಮದ ವಾಲೆಟ್", gu: "ચામડાનું પાકીટ", ml: "തുകൽ വാലറ്റ്", pa: "ਚਮੜੇ ਦਾ ਬਟੂਆ" },
    t: { en: "Plant leather wallet", hi: "पौधों के चमड़े का वॉलेट", mr: "वनस्पती चामड्याचे पाकीट", bn: "উদ্ভিজ্জ চামড়ার ওয়ালেট", ta: "தாவரத் தோல் பணப்பை", te: "మొక్కల తోలు వాలెట్", kn: "ಸಸ್ಯ ಚರ್ಮದ ವಾಲೆಟ್", gu: "વનસ્પતિ ચામડાનું પાકીટ", ml: "സസ്യ തുകൽ വാലറ്റ്", pa: "ਪੌਦਿਆਂ ਦੇ ਚਮੜੇ ਦਾ ਬਟੂਆ" } },
  { fromIcon: "shoe", toIcon: "shoe", sub: "footwear", cat: "fashion",
    f: { en: "Leather shoes", hi: "चमड़े के जूते", mr: "चामड्याचे बूट", bn: "চামড়ার জুতো", ta: "தோல் காலணி", te: "తోలు బూట్లు", kn: "ಚರ್ಮದ ಶೂ", gu: "ચામડાનાં જૂતાં", ml: "തുകൽ ഷൂസ്", pa: "ਚਮੜੇ ਦੇ ਜੁੱਤੇ" },
    t: { en: "Canvas or recycled sneakers", hi: "कैनवास या रीसायकल स्नीकर्स", mr: "कॅनव्हास किंवा पुनर्वापर स्नीकर्स", bn: "ক্যানভাস বা রিসাইকেল স্নিকার", ta: "கேன்வாஸ் அல்லது மறுசுழற்சி ஸ்னீக்கர்", te: "కాన్వాస్ లేదా రీసైకిల్ స్నీకర్లు", kn: "ಕ್ಯಾನ್ವಾಸ್ ಅಥವಾ ಮರುಬಳಕೆ ಸ್ನೀಕರ್", gu: "કેનવાસ કે રિસાયકલ સ્નીકર્સ", ml: "കാൻവാസ് അല്ലെങ്കിൽ പുനരുപയോഗ സ്നീക്കർ", pa: "ਕੈਨਵਸ ਜਾਂ ਰੀਸਾਈਕਲ ਸਨੀਕਰ" } }
];

VD.campaigns = [
  { id: "dairy", icon: "milk", cat: "food",
    title: { en: "The truth about dairy", hi: "डेयरी का सच", mr: "दुग्ध व्यवसायाचे सत्य" },
    text: { en: "To keep giving milk, cows are made pregnant again and again. Male calves are often separated early. Plant milks and curds let you enjoy chai and raita without this.",
      hi: "दूध देते रहने के लिए गायों को बार-बार गर्भवती किया जाता है। नर बछड़ों को अक्सर जल्दी अलग कर दिया जाता है। पौधों के दूध और दही से आप इसके बिना चाय और रायते का आनंद ले सकते हैं।",
      mr: "दूध देत राहण्यासाठी गायींना पुन्हा पुन्हा गर्भवती केले जाते. नर वासरांना अनेकदा लवकर वेगळे केले जाते. वनस्पती दूध आणि दह्यामुळे तुम्ही याशिवाय चहा आणि रायत्याचा आनंद घेऊ शकता." } },
  { id: "leather", icon: "wallet", cat: "fashion",
    title: { en: "Leather and fur", hi: "चमड़ा और फ़र", mr: "चामडे आणि फर" },
    text: { en: "Leather and fur come from the skins of animals. Cork, canvas, recycled plastic and plant leathers look good and last long.",
      hi: "चमड़ा और फ़र जानवरों की खाल से आते हैं। कॉर्क, कैनवास, रीसायकल प्लास्टिक और पौधों का चमड़ा अच्छे दिखते हैं और लंबे चलते हैं।",
      mr: "चामडे आणि फर प्राण्यांच्या कातडीपासून येतात. कॉर्क, कॅनव्हास, पुनर्वापर प्लास्टिक आणि वनस्पती चामडे छान दिसतात आणि टिकतात." } },
  { id: "rides", icon: "heart", cat: null,
    title: { en: "Animal rides", hi: "जानवरों की सवारी", mr: "प्राण्यांवरील सवारी" },
    text: { en: "Horses, camels and elephants used for rides at tourist spots often work long hours in heat. Choose walks, cycles or e-carts instead.",
      hi: "पर्यटन स्थलों पर सवारी के लिए इस्तेमाल होने वाले घोड़े, ऊँट और हाथी अक्सर गर्मी में लंबे समय तक काम करते हैं। इसके बजाय पैदल, साइकिल या ई-कार्ट चुनें।",
      mr: "पर्यटनस्थळी सवारीसाठी वापरले जाणारे घोडे, उंट आणि हत्ती अनेकदा उन्हात तासन्तास काम करतात. त्याऐवजी चालणे, सायकल किंवा ई-कार्ट निवडा." } },
  { id: "testing", icon: "cosmetics", cat: "cosmetics",
    title: { en: "Animal testing", hi: "जानवरों पर परीक्षण", mr: "प्राण्यांवरील चाचणी" },
    text: { en: "India banned animal testing for cosmetics in 2014. Look for brands that say vegan and cruelty-free, so no animal ingredient or test is used.",
      hi: "भारत ने 2014 में कॉस्मेटिक्स के लिए जानवरों पर परीक्षण पर रोक लगाई। ऐसे ब्रांड चुनें जो वीगन और क्रूरता-मुक्त हों।",
      mr: "भारताने 2014 मध्ये सौंदर्य प्रसाधनांसाठी प्राण्यांवरील चाचणीवर बंदी घातली. वीगन आणि क्रूरता-मुक्त असलेले ब्रँड निवडा." } }
];

VD.guides = [
  { id: "going-vegan-india", icon: "leaf", tone: "t-food", mins: 4,
    title: { en: "Going vegan in India: a simple start", hi: "भारत में वीगन बनना: एक आसान शुरुआत", mr: "भारतात वीगन होणे: सोपी सुरुवात" },
    intro: { en: "Indian food is already full of vegan dishes. Dal, sabzi, roti, rice, idli, dosa and poha are vegan when cooked in oil, not ghee. Going vegan is mostly about a few easy swaps.",
      hi: "भारतीय खाने में पहले से बहुत सारे वीगन व्यंजन हैं। दाल, सब्ज़ी, रोटी, चावल, इडली, डोसा और पोहा तेल में बनें तो वीगन हैं, घी में नहीं। वीगन बनना ज़्यादातर कुछ आसान बदलावों की बात है।" },
    body: { en: [
      ["What vegan means", "Vegan means you avoid anything that comes from animals. That includes milk, curd, paneer, ghee, butter, honey, eggs and meat. It also covers leather, silk, wool and products tested on animals."],
      ["Start with what you drink", "Most Indians have milk in chai or coffee every day. Try almond, oat or soy milk. Soy milk works best in chai because it does not split easily."],
      ["Then swap curd and paneer", "Cashew or peanut curd works in raita and kadhi. Tofu and tempeh can go in any paneer recipe. Press tofu for 15 minutes so it holds its shape."],
      ["Cook with oil, not ghee", "Use groundnut, mustard, coconut or sesame oil, as your region already does. For a buttery taste, try vegan butter."],
      ["Eating out", "Ask for 'no ghee, no butter, no cream, no paneer'. South Indian and Punjabi dhabas are often easy, since many dishes are cooked in oil."]
    ], hi: [
      ["वीगन का मतलब", "वीगन का मतलब है जानवरों से आने वाली हर चीज़ से बचना। इसमें दूध, दही, पनीर, घी, मक्खन, शहद, अंडे और मांस शामिल हैं। इसमें चमड़ा, रेशम, ऊन और जानवरों पर जाँचे गए उत्पाद भी आते हैं।"],
      ["जो पीते हैं, वहाँ से शुरू करें", "ज़्यादातर भारतीय रोज़ चाय या कॉफ़ी में दूध लेते हैं। बादाम, ओट्स या सोया दूध आज़माएँ। चाय में सोया दूध सबसे अच्छा रहता है क्योंकि वह आसानी से नहीं फटता।"],
      ["फिर दही और पनीर बदलें", "काजू या मूंगफली का दही रायते और कढ़ी में चलता है। टोफ़ू और टेम्पे किसी भी पनीर रेसिपी में डाल सकते हैं।"],
      ["घी नहीं, तेल में पकाएँ", "मूंगफली, सरसों, नारियल या तिल का तेल इस्तेमाल करें, जैसा आपके क्षेत्र में होता है।"],
      ["बाहर खाना", "'घी नहीं, मक्खन नहीं, क्रीम नहीं, पनीर नहीं' कहें। दक्षिण भारतीय और पंजाबी ढाबों पर अक्सर आसान होता है।"]
    ] } },
  { id: "hidden-ingredients", icon: "search", tone: "t-cosmetics", mins: 3,
    title: { en: "Hidden animal ingredients to look for", hi: "छिपी हुई पशु सामग्री जिन्हें पहचानें", mr: "ओळखायला हवे असे लपलेले प्राणिजन्य घटक" },
    intro: { en: "Some animal ingredients have names that are hard to spot. Here are the common ones on Indian labels.",
      hi: "कुछ पशु सामग्रियों के नाम पहचानना मुश्किल होता है। भारतीय लेबल पर मिलने वाली आम सामग्री ये हैं।" },
    body: { en: [
      ["In food", "Casein and whey are milk proteins, found in some breads, biscuits and 'non-dairy' creamers. Gelatin comes from animal bones and skin, and is used in jellies and some sweets. Ghee and milk solids are common in namkeen and mithai."],
      ["In cosmetics", "Carmine is a red colour made from crushed insects, used in lipsticks. Lanolin comes from sheep wool. Beeswax is used in lip balms. Keratin and collagen often come from animals."],
      ["In clothes", "Silk comes from silkworms, which are boiled in their cocoons. Wool comes from sheep. Leather and suede come from animal skin."],
      ["A quick tip", "Look for a green dot on food, but remember it only means 'vegetarian'. Milk, ghee and honey can still be inside. Always read the ingredient list."]
    ], hi: [
      ["खाने में", "केसीन और व्हे दूध के प्रोटीन हैं, जो कुछ ब्रेड, बिस्कुट और 'नॉन-डेयरी' क्रीमर में होते हैं। जिलेटिन जानवरों की हड्डियों और खाल से बनता है।"],
      ["कॉस्मेटिक्स में", "कारमाइन कीड़ों से बना लाल रंग है, जो लिपस्टिक में होता है। लैनोलिन भेड़ की ऊन से आता है। मोम लिप बाम में होता है।"],
      ["कपड़ों में", "रेशम रेशम के कीड़ों से आता है। ऊन भेड़ों से आती है। चमड़ा और स्वेड जानवरों की खाल से आते हैं।"],
      ["एक आसान सलाह", "हरा निशान केवल 'शाकाहारी' बताता है। उसमें दूध, घी और शहद हो सकते हैं। हमेशा सामग्री सूची पढ़ें।"]
    ] } },
  { id: "festival-sweets", icon: "heart", tone: "t-food", mins: 3,
    title: { en: "Vegan sweets for every festival", hi: "हर त्योहार के लिए वीगन मिठाई", mr: "प्रत्येक सणासाठी वीगन गोड पदार्थ" },
    intro: { en: "Many Indian sweets can be made vegan with simple changes. Here are easy ideas for Diwali, Holi, Eid and Ganesh Chaturthi.",
      hi: "कई भारतीय मिठाइयाँ छोटे बदलावों से वीगन बन सकती हैं। दिवाली, होली, ईद और गणेश चतुर्थी के लिए आसान सुझाव।" },
    body: { en: [
      ["Already vegan (check the oil)", "Chikki, gud-til laddoo, coconut barfi made with coconut milk, and many puran polis are vegan when made with oil."],
      ["Easy swaps", "Make kheer with coconut or cashew milk. Make halwa with oil or vegan butter in place of ghee. Use dates or jaggery for sweetness."],
      ["For modak", "Ukadiche modak can be steamed with a coconut and jaggery filling and a little oil in the dough, with no ghee."],
      ["Buying sweets", "Many shops use ghee and khoya. Ask before you buy, or look for vegan sweet makers in your city."]
    ], hi: [
      ["पहले से वीगन (तेल जाँचें)", "चिक्की, गुड़-तिल के लड्डू, नारियल के दूध से बनी नारियल बर्फ़ी तेल में बनें तो वीगन हैं।"],
      ["आसान बदलाव", "खीर नारियल या काजू के दूध से बनाएँ। हलवा घी की जगह तेल या वीगन मक्खन से बनाएँ।"],
      ["मोदक के लिए", "उकडीचे मोदक नारियल-गुड़ भरावन और आटे में थोड़े तेल के साथ, बिना घी के बन सकते हैं।"],
      ["मिठाई खरीदते समय", "कई दुकानें घी और खोया इस्तेमाल करती हैं। खरीदने से पहले पूछें।"]
    ] } },
  { id: "read-a-label", icon: "book", tone: "t-household", mins: 2,
    title: { en: "How to read a label in 1 minute", hi: "1 मिनट में लेबल कैसे पढ़ें", mr: "1 मिनिटात लेबल कसे वाचावे" },
    intro: { en: "You do not need to be an expert. Check these four things on any pack before you buy.",
      hi: "आपको विशेषज्ञ होने की ज़रूरत नहीं। खरीदने से पहले किसी भी पैक पर ये चार बातें देखें।" },
    body: { en: [
      ["1. Look for a vegan mark", "A vegan logo or the words '100% vegan' are a good first sign. The brand should be able to explain how it checks this."],
      ["2. Read the 'contains' line", "Many packs list allergens: milk, egg, honey. If milk is listed, it is not vegan."],
      ["3. Scan the ingredients", "Look for casein, whey, gelatin, ghee, milk solids, carmine, lanolin and beeswax."],
      ["4. Check for animal testing", "For cosmetics and cleaners, look for 'cruelty-free' or 'not tested on animals'."]
    ], hi: [
      ["1. वीगन निशान देखें", "वीगन लोगो या '100% वीगन' शब्द अच्छा पहला संकेत है।"],
      ["2. 'शामिल है' पंक्ति पढ़ें", "कई पैक पर एलर्जी वाली चीज़ें लिखी होती हैं: दूध, अंडा, शहद। दूध लिखा है तो वह वीगन नहीं है।"],
      ["3. सामग्री देखें", "केसीन, व्हे, जिलेटिन, घी, मिल्क सॉलिड्स, कारमाइन, लैनोलिन और मोम देखें।"],
      ["4. पशु परीक्षण जाँचें", "कॉस्मेटिक्स और क्लीनर पर 'क्रूरता-मुक्त' या 'जानवरों पर परीक्षण नहीं' देखें।"]
    ] } }
];

VD.pages = {
  why: {
    lead: { en: "Ahimsa, non-violence towards all living beings, is one of India's oldest values. Going vegan is a simple, everyday way to live it.",
      hi: "अहिंसा, यानी सभी जीवों के प्रति अहिंसा, भारत के सबसे पुराने मूल्यों में से एक है। वीगन बनना इसे रोज़ जीने का आसान तरीका है।",
      mr: "अहिंसा, म्हणजे सर्व सजीवांप्रती अहिंसा, हे भारतातील सर्वात जुन्या मूल्यांपैकी एक आहे. वीगन होणे हा ते रोज जगण्याचा सोपा मार्ग आहे." },
    reasons: [
      { icon: "heart", t: { en: "For animals", hi: "जानवरों के लिए", mr: "प्राण्यांसाठी" }, d: { en: "Every swap means less demand for milk, leather and animal testing.", hi: "हर बदलाव से दूध, चमड़े और पशु परीक्षण की माँग कम होती है।", mr: "प्रत्येक बदलामुळे दूध, चामडे आणि प्राणी चाचणीची मागणी कमी होते." } },
      { icon: "leaf", t: { en: "For the planet", hi: "धरती के लिए", mr: "पृथ्वीसाठी" }, d: { en: "Plant foods generally need less land and water than animal foods.", hi: "पौधों से बना खाना आमतौर पर कम ज़मीन और पानी लेता है।", mr: "वनस्पतीजन्य अन्नाला साधारणपणे कमी जमीन आणि पाणी लागते." } },
      { icon: "users", t: { en: "For our roots", hi: "हमारी जड़ों के लिए", mr: "आपल्या मुळांसाठी" }, d: { en: "Much of Indian cooking is already plant-based. Vegan living builds on what we know.", hi: "भारतीय खाने का बड़ा हिस्सा पहले से पौधों पर आधारित है।", mr: "भारतीय स्वयंपाकाचा मोठा भाग आधीच वनस्पतीजन्य आहे." } }
    ]
  },
  about: {
  values: {
    title: { en: "What the flamingo stands for", hi: "फ्लेमिंगो किस बात का प्रतीक है", mr: "फ्लेमिंगो कशाचे प्रतीक आहे" },
    intro: {
      en: "Our logo is a flamingo. Flamingos live and move together in large flocks, stand calmly in open water, and each one stands out with its own bright colour. For us the flamingo is a reminder of the values behind everything we do.",
      hi: "हमारा लोगो एक फ्लेमिंगो है। फ्लेमिंगो बड़े झुंडों में साथ रहते और चलते हैं, खुले पानी में शांति से खड़े रहते हैं, और हर एक अपने चमकीले रंग से अलग दिखता है। हमारे लिए फ्लेमिंगो उन मूल्यों की याद है जिन पर हमारा हर काम टिका है।",
      mr: "आमचा लोगो फ्लेमिंगो आहे. फ्लेमिंगो मोठ्या थव्यांमध्ये एकत्र राहतात आणि फिरतात, मोकळ्या पाण्यात शांतपणे उभे राहतात, आणि प्रत्येकजण आपल्या तेजस्वी रंगाने वेगळा दिसतो. आमच्यासाठी फ्लेमिंगो त्या मूल्यांची आठवण आहे ज्यांवर आमचे प्रत्येक काम उभे आहे." },
    items: [
      { icon: "heart", t: { en: "Compassion", hi: "करुणा", mr: "करुणा" }, d: { en: "Kindness, empathy and respect towards all living beings.", hi: "सभी जीवों के प्रति दया, सहानुभूति और सम्मान।", mr: "सर्व सजीवांप्रती दया, सहानुभूती आणि आदर." } },
      { icon: "hand", t: { en: "Ahimsa", hi: "अहिंसा", mr: "अहिंसा" }, d: { en: "A life free from violence, in what we eat, wear and use.", hi: "हिंसा से मुक्त जीवन, जो हम खाते, पहनते और इस्तेमाल करते हैं उसमें भी।", mr: "हिंसामुक्त जीवन, आपण जे खातो, घालतो आणि वापरतो त्यातही." } },
      { icon: "scale", t: { en: "Equality", hi: "समानता", mr: "समानता" }, d: { en: "Every living being matters and deserves respect.", hi: "हर जीव मायने रखता है और सम्मान का हक़दार है।", mr: "प्रत्येक सजीव महत्त्वाचा आहे आणि आदरास पात्र आहे." } },
      { icon: "bird", t: { en: "Freedom", hi: "स्वतंत्रता", mr: "स्वातंत्र्य" }, d: { en: "Every animal deserves to live naturally, without exploitation.", hi: "हर जानवर को बिना शोषण के, प्राकृतिक रूप से जीने का हक़ है।", mr: "प्रत्येक प्राण्याला शोषणाशिवाय, नैसर्गिकपणे जगण्याचा हक्क आहे." } },
      { icon: "globe", t: { en: "Coexistence", hi: "सह-अस्तित्व", mr: "सहअस्तित्व" }, d: { en: "Humans, animals and nature sharing the world in peace.", hi: "इंसान, जानवर और प्रकृति, सब शांति से एक दुनिया में।", mr: "माणसे, प्राणी आणि निसर्ग, सर्व शांतपणे एकाच जगात." } },
      { icon: "users", t: { en: "Unity", hi: "एकता", mr: "एकता" }, d: { en: "Like a flock, we are stronger together. We stand side by side for animal rights.", hi: "झुंड की तरह, हम साथ में ज़्यादा मज़बूत हैं। हम पशु अधिकारों के लिए साथ खड़े हैं।", mr: "थव्याप्रमाणे, आपण एकत्र अधिक बलवान आहोत. आपण प्राण्यांच्या हक्कांसाठी एकत्र उभे आहोत." } },
      { icon: "balance", t: { en: "Harmony", hi: "सामंजस्य", mr: "सुसंवाद" }, d: { en: "Calm, balanced living in step with the natural world.", hi: "प्रकृति के साथ तालमेल में शांत और संतुलित जीवन।", mr: "निसर्गाशी सुसंगत असे शांत आणि संतुलित जीवन." } },
      { icon: "star", t: { en: "Individuality", hi: "अपनी पहचान", mr: "स्वतःची ओळख" }, d: { en: "Be proud to stand out. Choosing kindness is something to wear with confidence.", hi: "अलग दिखने पर गर्व करें। करुणा चुनना आत्मविश्वास की बात है।", mr: "वेगळे दिसण्याचा अभिमान बाळगा. करुणा निवडणे ही आत्मविश्वासाची गोष्ट आहे." } }
    ],
    close: { en: "Every product, guide and campaign on this site comes back to these values.", hi: "इस साइट का हर उत्पाद, गाइड और अभियान इन्हीं मूल्यों से जुड़ा है।", mr: "या साइटवरील प्रत्येक उत्पादन, मार्गदर्शक आणि मोहीम याच मूल्यांशी जोडलेली आहे." }
  },
    body: { en: [
      "Vegan Direction India is a community organisation that promotes veganism and conscious living. We believe animal rights are human rights, and that kindness is part of India's roots.",
      "This site helps people find vegan products made or sold in India. For each product we show what the brand says, any doubts we found, and where to buy it.",
      "How we check: we read the ingredient list, look at the brand's own vegan and cruelty-free statements, and note the date we checked. If something is unclear, we say so.",
      "We are not paid to rank products. Some links go to Amazon because it offers easy returns and delivery across India."
    ], hi: [
      "Vegan Direction India एक सामुदायिक संगठन है जो वीगन जीवन और जागरूक जीवनशैली को बढ़ावा देता है। हम मानते हैं कि पशु अधिकार मानव अधिकार हैं, और करुणा भारत की जड़ों का हिस्सा है।",
      "यह साइट लोगों को भारत में बने या बिकने वाले वीगन उत्पाद खोजने में मदद करती है। हर उत्पाद के लिए हम बताते हैं कि ब्रांड क्या कहता है, हमें क्या शक मिला, और उसे कहाँ से खरीदें।",
      "हम कैसे जाँचते हैं: हम सामग्री सूची पढ़ते हैं, ब्रांड के अपने वीगन और क्रूरता-मुक्त दावे देखते हैं, और जाँच की तारीख लिखते हैं। कुछ साफ़ न हो तो हम बताते हैं।",
      "हमें उत्पादों की रैंकिंग के लिए पैसे नहीं मिलते। कुछ लिंक Amazon पर जाते हैं क्योंकि वहाँ आसान रिटर्न और पूरे भारत में डिलीवरी मिलती है।"
    ], mr: [
      "Vegan Direction India ही वीगन जीवन आणि जागरूक जीवनशैलीला प्रोत्साहन देणारी सामुदायिक संस्था आहे. आम्ही मानतो की प्राण्यांचे हक्क हे मानवी हक्क आहेत, आणि करुणा हा भारताच्या मुळांचा भाग आहे.",
      "ही साइट लोकांना भारतात बनलेली किंवा विकली जाणारी वीगन उत्पादने शोधायला मदत करते. प्रत्येक उत्पादनासाठी ब्रँड काय सांगतो, आम्हाला कोणती शंका आली आणि ते कुठे खरेदी करावे हे आम्ही दाखवतो.",
      "आम्ही कसे तपासतो: घटक यादी वाचतो, ब्रँडचे स्वतःचे वीगन आणि क्रूरता-मुक्त दावे पाहतो आणि तपासणीची तारीख नोंदवतो. काही अस्पष्ट असेल तर तसे सांगतो.",
      "उत्पादनांच्या क्रमवारीसाठी आम्हाला पैसे मिळत नाहीत. काही लिंक Amazon वर जातात कारण तिथे सोपी परतफेड आणि संपूर्ण भारतात डिलिव्हरी मिळते."
    ] }
  }
};

VD.popular = ["paneer", "ghee", "milk", "ice cream", "shoes"];
VD.instagram = "https://www.instagram.com/vegandirection.india/";
VD.threads = "https://www.threads.net/@vegandirection.india";
VD.facebook = "https://www.facebook.com/search/top?q=Vegan%20Direction%20India";

/* Photos (Unsplash, free licence). Product photos come from each brand's own website. */
VD.photos = {
  hero: ["photo-1769598248757-44727aa4b96d", "Abdullah Azeez"],
  map: ["photo-1769598248757-44727aa4b96d", "Abdullah Azeez"],
  join: ["photo-1609252509229-364936a1d1a2", "amol sonar"],
  food: ["photo-1589778655375-3e622a9fc91c", "Barun Ghosh"],
  cosmetics: ["photo-1552046122-03184de85e08", "Toa Heftiba"],
  fashion: ["photo-1676379760823-ebf91f45de0b", "Maria Fernanda Pissioli"],
  household: ["photo-1624377225030-f0bb343eaa4d", "Spruce Refillable Cleaning"],
  "going-vegan-india": ["photo-1683533678059-63c6a0e9e3ef", "Ananthan Chithiraikani"],
  "hidden-ingredients": ["photo-1631936157459-9458969ca20b", "Erik Mclean"],
  "festival-sweets": ["photo-1758910536889-43ce7b3199fd", "Sadia Alam"],
  "read-a-label": ["photo-1657299156147-13f929a63ce4", "Wasa Crispbread"],
  dairy: ["photo-1527153857715-3908f2bae5e8", "Luke Stackpoole"],
  rides: ["photo-1599475504246-11c1217748c2", "Saj Shafique"],
  recipes: ["photo-1742281257687-092746ad6021", "Zoshua Colah"],
  finds: ["photo-1649073005971-37babef31983", "Sophie"],
  leather: ["photo-1562105962-2fbaaf107fe3", "Luis Mia polo"],
  horse: ["photo-1553913861-dc2ce76b856c", "Spencer Davis"]
};
VD.campaignPhoto = { dairy: "dairy", leather: "leather", rides: "horse", testing: "finds" };
