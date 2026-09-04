import { ContentTranslationRecord } from "@/i18n/types";

/**
 * Seed content translations for Sprint 0.
 * In production, these map directly to the `content_translations` table in Supabase.
 * Format: [tenant_id, content_key, language_code, value]
 */
export const SEED_CONTENT_TRANSLATIONS: ContentTranslationRecord[] = [
  // Swarna - English (Indian & Handloom Focus • Simple English)
  {
    tenantId: "tenant-swarna-001",
    contentKey: "hero.eyebrow",
    languageCode: "en",
    value: "100% Silk Mark Certified • Direct from Master Weavers",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "hero.title",
    languageCode: "en",
    value: "Pure Indian & Handloom Sarees",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "hero.subtitle",
    languageCode: "en",
    value: "Handcrafted Kanjeevaram, Gadwal, Pochampally, Uppada & bridal silk sarees at direct weaver prices. 100% pure silk with worldwide doorstep delivery.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "hero.ctaPrimary",
    languageCode: "en",
    value: "Explore Saree Collections",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "hero.ctaSecondary",
    languageCode: "en",
    value: "Book Video Call",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "brandStory.title",
    languageCode: "en",
    value: "Pure Silk & Handloom Sarees Direct from Master Weavers",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "brandStory.description",
    languageCode: "en",
    value: "Discover authentic handcrafted sarees woven with certified pure silk and real zari. Sourced directly from traditional handloom weavers across India with zero middlemen.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "introLegacy.title",
    languageCode: "en",
    value: "Pure Silk & Handloom Sarees Direct from Master Weavers",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "introLegacy.description",
    languageCode: "en",
    value: "Discover authentic handcrafted sarees woven with certified pure silk and real zari. Sourced directly from traditional handloom weavers across India with zero middlemen.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "introLegacy.slogan",
    languageCode: "en",
    value: "~ Authentic Weaves • Fair Weaver Prices • Worldwide Delivery ~",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "brandStory.highlight",
    languageCode: "en",
    value: "100% Silk Mark Certified • Direct Weaver Prices",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.title",
    languageCode: "en",
    value: "Trust of Generations",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.handloom.title",
    languageCode: "en",
    value: "100% Handloom Certified",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.handloom.description",
    languageCode: "en",
    value: "Woven by skilled generational master weavers on traditional handlooms.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.weaves.title",
    languageCode: "en",
    value: "Authentic Handloom Weaves",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.weaves.description",
    languageCode: "en",
    value: "Authentic Kanjeevaram Korvai, Gadwal Zari borders, Pochampally Ikkat, and Uppada Jamdani.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.quality.title",
    languageCode: "en",
    value: "Silk Mark & Quality Assured",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.quality.description",
    languageCode: "en",
    value: "Official Silk Mark certification and rigorous quality inspection on every drape.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.title",
    languageCode: "en",
    value: "Shop by Saree Category",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.subtitle",
    languageCode: "en",
    value: "Explore authentic Indian and handloom sarees direct from master weavers.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece1.title",
    languageCode: "en",
    value: "Kanjeevaram Silk",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece1.category",
    languageCode: "en",
    value: "Pure Silk Saree",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece1.weave",
    languageCode: "en",
    value: "Pure Silk • Traditional Korvai Zari Border",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece2.title",
    languageCode: "en",
    value: "Gadwal Sarees",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece2.category",
    languageCode: "en",
    value: "Handloom Saree",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece2.weave",
    languageCode: "en",
    value: "Pure Cotton & Silk • Handwoven Zari Border",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece3.title",
    languageCode: "en",
    value: "Pochampally Ikkat",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece3.category",
    languageCode: "en",
    value: "Handloom Saree",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece3.weave",
    languageCode: "en",
    value: "Geometric Tie & Dye • Pure Silk & Cotton",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece4.title",
    languageCode: "en",
    value: "Uppada Silk",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece4.category",
    languageCode: "en",
    value: "Jamdani Silk Saree",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece4.weave",
    languageCode: "en",
    value: "Lightweight Jamdani Weave • Pure Gold Zari",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "store.title",
    languageCode: "en",
    value: "Visit Our Hyderabad Store in Chaitanyapuri",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "store.description",
    languageCode: "en",
    value: "Visit our store to touch and feel our pure Indian & handloom sarees or book a personalized 1-on-1 video call.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "instagram.title",
    languageCode: "en",
    value: "Follow Us on Instagram",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "instagram.description",
    languageCode: "en",
    value: "See our latest saree arrivals, customer styling, and wedding bride stories.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "contactCta.title",
    languageCode: "en",
    value: "Need Help Choosing Your Saree?",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "contactCta.description",
    languageCode: "en",
    value: "Chat with our saree experts directly on WhatsApp for 1-on-1 video calls, custom colors, and worldwide doorstep delivery.",
  },

  // Swarna - Hindi
  {
    tenantId: "tenant-swarna-001",
    contentKey: "hero.eyebrow",
    languageCode: "hi",
    value: "100% सिल्क मार्क प्रमाणित • सीधे मास्टर बुनकरों से",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "hero.title",
    languageCode: "hi",
    value: "शुद्ध भारतीय एवं हथकरघा साड़ियाँ",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "hero.subtitle",
    languageCode: "hi",
    value: "कांजीवरम, गड़वाल, पोचमपल्ली, उप्पड़ा और ब्राइडल सिल्क साड़ियाँ सीधे बुनकर दामों पर। 100% शुद्ध सिल्क और वर्ल्डवाइड डिलीवरी।",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "hero.ctaPrimary",
    languageCode: "hi",
    value: "साड़ी संग्रह देखें",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "hero.ctaSecondary",
    languageCode: "hi",
    value: "वीडियो कॉल बुक करें",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "brandStory.title",
    languageCode: "hi",
    value: "सीधे मास्टर बुनकरों से शुद्ध रेशम और हथकरघा साड़ियाँ",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "brandStory.description",
    languageCode: "hi",
    value: "शुद्ध सिल्क और असली ज़री से हस्तनिर्मित प्रामाणिक साड़ियाँ, सीधे भारत के पारंपरिक बुनकरों से आपके घर तक।",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "introLegacy.title",
    languageCode: "hi",
    value: "सीधे मास्टर बुनकरों से शुद्ध रेशम और हथकरघा साड़ियाँ",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "introLegacy.description",
    languageCode: "hi",
    value: "शुद्ध सिल्क और असली ज़री से हस्तनिर्मित प्रामाणिक साड़ियाँ, सीधे भारत के पारंपरिक बुनकरों से आपके घर तक।",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "introLegacy.slogan",
    languageCode: "hi",
    value: "~ प्रामाणिक बुनाई • उचित बुनकर दाम • वर्ल्डवाइड डिलीवरी ~",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "brandStory.highlight",
    languageCode: "hi",
    value: "100% सिल्क मार्क प्रमाणित • सीधे बुनकरों की कीमत",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.title",
    languageCode: "hi",
    value: "पीढ़ियों का विश्वास",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.handloom.title",
    languageCode: "hi",
    value: "100% हथकरघा प्रमाणित",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.handloom.description",
    languageCode: "hi",
    value: "कुशल कारीगरों द्वारा पारंपरिक करघों पर हस्तनिर्मित साड़ियाँ।",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.weaves.title",
    languageCode: "hi",
    value: "प्रामाणिक हथकरघा बुनाई",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.weaves.description",
    languageCode: "hi",
    value: "कांजीवरम कोरवई, गड़वाल ज़री बॉर्डर, पोचमपल्ली इकत और उप्पड़ा जामदानी।",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.quality.title",
    languageCode: "hi",
    value: "सिल्क मार्क एवं शुद्ध गुणवत्ता",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.quality.description",
    languageCode: "hi",
    value: "पूर्ण विश्वसनीयता के लिए आधिकारिक सिल्क मार्क और सख्त गुणवत्ता परीक्षण।",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.title",
    languageCode: "hi",
    value: "श्रेणी अनुसार साड़ियाँ",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.subtitle",
    languageCode: "hi",
    value: "भारतीय और हथकरघा साड़ियों का प्रामाणिक संग्रह देखें।",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece1.title",
    languageCode: "hi",
    value: "कांजीवरम सिल्क",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece1.category",
    languageCode: "hi",
    value: "प्योर सिल्क साड़ी",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece1.weave",
    languageCode: "hi",
    value: "शुद्ध सिल्क • पारंपरिक कोरवई ज़री बॉर्डर",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece2.title",
    languageCode: "hi",
    value: "गड़वाल साड़ियाँ",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece2.category",
    languageCode: "hi",
    value: "हथकरघा साड़ी",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece2.weave",
    languageCode: "hi",
    value: "शुद्ध कॉटन एवं सिल्क • हाथ से बुनी ज़री",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece3.title",
    languageCode: "hi",
    value: "पोचमपल्ली इकत",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece3.category",
    languageCode: "hi",
    value: "हथकरघा साड़ी",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece3.weave",
    languageCode: "hi",
    value: "जियोमेट्रिक टाई एंड डाई • शुद्ध रेशम व कॉटन",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece4.title",
    languageCode: "hi",
    value: "उप्पड़ा सिल्क",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece4.category",
    languageCode: "hi",
    value: "जामदानी सिल्क साड़ी",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece4.weave",
    languageCode: "hi",
    value: "हल्की जामदानी बुनाई • शुद्ध सोने की ज़री",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "store.title",
    languageCode: "hi",
    value: "हैदराबाद चैतन्यपुरी स्टोर पर पधारें",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "store.description",
    languageCode: "hi",
    value: "साड़ियों को स्वयं देखने के लिए हमारे स्टोर पर आएं या 1-ऑन-1 वीडियो कॉल बुक करें।",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "instagram.title",
    languageCode: "hi",
    value: "इंस्टाग्राम पर हमसे जुड़ें",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "instagram.description",
    languageCode: "hi",
    value: "हमारी नवीनतम साड़ियाँ और संतुष्ट ग्राहकों की तस्वीरें देखें।",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "contactCta.title",
    languageCode: "hi",
    value: "साड़ी चुनने में सहायता चाहिए?",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "contactCta.description",
    languageCode: "hi",
    value: "वीडियो कॉल, कीमत और वर्ल्डवाइड डिलीवरी के लिए व्हाट्सएप पर सीधे हमसे संपर्क करें।",
  },

  // Swarna - Telugu
  {
    tenantId: "tenant-swarna-001",
    contentKey: "hero.eyebrow",
    languageCode: "te",
    value: "100% సిల్క్ మార్క్ సర్టిఫైడ్ • నేరుగా నేతన్నల నుండి",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "hero.title",
    languageCode: "te",
    value: "అసలైన భారతీయ & చేనేత పట్టు చీరలు",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "hero.subtitle",
    languageCode: "te",
    value: "కాంజీవరం, గద్వాల్, పోచంపల్లి, ఉప్పాడ మరియు పెళ్లి పట్టు చీరలు నేరుగా నేతన్నల ధరలకే. 100% స్వచ్ఛమైన పట్టుతో ప్రపంచవ్యాప్త డెలివరీ.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "hero.ctaPrimary",
    languageCode: "te",
    value: "చీరల కలెక్షన్ చూడండి",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "hero.ctaSecondary",
    languageCode: "te",
    value: "వీడియో కాల్ బుక్ చేసుకోండి",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "brandStory.title",
    languageCode: "te",
    value: "నేరుగా చేనేత నేతన్నల నుండి స్వచ్ఛమైన పట్టు చీరలు",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "brandStory.description",
    languageCode: "te",
    value: "సర్టిఫైడ్ ప్యూర్ సిల్క్ మరియు అసలైన జరీతో రూపొందించిన చేనేత చీరలు. ఎటువంటి మధ్యవర్తులు లేకుండా నేరుగా చేనేతకారుల నుండి మీ ఇంటికే.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "introLegacy.title",
    languageCode: "te",
    value: "నేరుగా చేనేత నేతన్నల నుండి స్వచ్ఛమైన పట్టు చీరలు",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "introLegacy.description",
    languageCode: "te",
    value: "సర్టిఫైడ్ ప్యూర్ సిల్క్ మరియు అసలైన జరీతో రూపొందించిన చేనేత చీరలు. ఎటువంటి మధ్యవర్తులు లేకుండా నేరుగా చేనేతకారుల నుండి మీ ఇంటికే.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "introLegacy.slogan",
    languageCode: "te",
    value: "~ అసలైన చేనేత • సరసమైన ధరలు • ప్రపంచవ్యాప్త డెలివరీ ~",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "brandStory.highlight",
    languageCode: "te",
    value: "100% సిల్క్ మార్క్ సర్టిఫైడ్ • డైరెక్ట్ వీవర్ ధరలు",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.title",
    languageCode: "te",
    value: "తరతరాల నమ్మకం",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.handloom.title",
    languageCode: "te",
    value: "100% చేనేత సర్టిఫైడ్",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.handloom.description",
    languageCode: "te",
    value: "సాంప్రదాయ మగ్గాలపై నైపుణ్యం గల చేనేత కళాకారులచే స్వయంగా రూపొందించబడింది.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.weaves.title",
    languageCode: "te",
    value: "అసలైన చేనేత చీరలు",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.weaves.description",
    languageCode: "te",
    value: "అసలైన కాంజీవరం కోర్వై, గద్వాల్ జరీ బోర్డర్, పోచంపల్లి ఇక్కత్ మరియు ఉప్పాడ జామ్‌దానీ చీరలు.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.quality.title",
    languageCode: "te",
    value: "సిల్క్ మార్క్ సర్టిఫైడ్",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.quality.description",
    languageCode: "te",
    value: "పూర్తి విశ్వసనీయత కోసం అధికారిక సిల్క్ మార్క్ మరియు నాణ్యమైన పరిశీలన.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.title",
    languageCode: "te",
    value: "చీరల కేటగిరీల వారీగా షాపింగ్ చేయండి",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.subtitle",
    languageCode: "te",
    value: "భారతదేశపు ప్రముఖ చేనేత చీరలను నేరుగా నేతన్నల నుండి పొందండి.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece1.title",
    languageCode: "te",
    value: "కాంజీవరం పట్టు",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece1.category",
    languageCode: "te",
    value: "ప్యూర్ సిల్క్ చీర",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece1.weave",
    languageCode: "te",
    value: "ప్యూర్ పట్టు • సంప్రదాయ కోర్వై జరీ బోర్డర్",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece2.title",
    languageCode: "te",
    value: "గద్వాల్ చీరలు",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece2.category",
    languageCode: "te",
    value: "చేనేత చీర",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece2.weave",
    languageCode: "te",
    value: "ప్యూర్ కాటన్ & పట్టు • హ్యాండ్‌వోవెన్ జరీ బోర్డర్",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece3.title",
    languageCode: "te",
    value: "పోచంపల్లి ఇక్కత్",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece3.category",
    languageCode: "te",
    value: "చేనేత చీర",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece3.weave",
    languageCode: "te",
    value: "జియోమెట్రిక్ టై & డై • ప్యూర్ సిల్క్ & కాటన్",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece4.title",
    languageCode: "te",
    value: "ఉప్పాడ పట్టు",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece4.category",
    languageCode: "te",
    value: "జామ్‌దానీ పట్టు చీర",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece4.weave",
    languageCode: "te",
    value: "లైట్‌వెయిట్ జామ్‌దానీ వీవ్ • ప్యూర్ గోల్డ్ జరీ",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "store.title",
    languageCode: "te",
    value: "మా హైదరాబాద్ చైతన్యపురి స్టోర్‌ను సందర్శించండి",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "store.description",
    languageCode: "te",
    value: "పట్టు చీరలను ప్రత్యక్షంగా చూసేందుకు మా స్టోర్‌కు రండి లేదా 1-ఆన్-1 వీడియో కాల్ బుక్ చేసుకోండి.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "instagram.title",
    languageCode: "te",
    value: "ఇన్‌స్టాగ్రామ్‌లో మమ్మల్ని ఫాలో అవ్వండి",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "instagram.description",
    languageCode: "te",
    value: "మా సరికొత్త చేనేత చీరలు మరియు వివాహ వధువుల చిత్రాలు చూడండి.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "contactCta.title",
    languageCode: "te",
    value: "చీర ఎంపికలో సహాయం కావాలా?",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "contactCta.description",
    languageCode: "te",
    value: "వీడియో కాల్స్, ధరల వివరాలు మరియు ప్రపంచవ్యాప్త డెలివరీ కొరకు నేరుగా వాట్సాప్‌లో సంప్రదించండి.",
  },
];

export class ContentService {
  /**
   * Fetch all content translations for a tenant and locale with fallback to defaultLocale
   */
  static async getContent(
    tenantId: string,
    locale: string,
    defaultLocale: string = "en"
  ): Promise<Record<string, string>> {
    const result: Record<string, string> = {};

    // 1. Load default locale content
    for (const record of SEED_CONTENT_TRANSLATIONS) {
      if (record.tenantId === tenantId && record.languageCode === defaultLocale) {
        result[record.contentKey] = record.value;
      }
    }

    // 2. Overlay requested locale content (if different)
    if (locale !== defaultLocale) {
      for (const record of SEED_CONTENT_TRANSLATIONS) {
        if (record.tenantId === tenantId && record.languageCode === locale) {
          result[record.contentKey] = record.value;
        }
      }
    }

    return result;
  }

  /**
   * Get a single content string by key with fallback
   */
  static async getContentByKey(
    tenantId: string,
    key: string,
    locale: string,
    defaultLocale: string = "en"
  ): Promise<string> {
    const target = SEED_CONTENT_TRANSLATIONS.find(
      (r) => r.tenantId === tenantId && r.contentKey === key && r.languageCode === locale
    );
    if (target) return target.value;

    const fallback = SEED_CONTENT_TRANSLATIONS.find(
      (r) => r.tenantId === tenantId && r.contentKey === key && r.languageCode === defaultLocale
    );
    return fallback?.value || key;
  }
}
