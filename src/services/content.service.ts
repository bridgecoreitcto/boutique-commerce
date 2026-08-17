import { ContentTranslationRecord } from "@/i18n/types";

/**
 * Seed content translations for Sprint 0.
 * In production, these map directly to the `content_translations` table in Supabase.
 * Format: [tenant_id, content_key, language_code, value]
 */
export const SEED_CONTENT_TRANSLATIONS: ContentTranslationRecord[] = [
  // Swarna - English
  {
    tenantId: "tenant-swarna-001",
    contentKey: "hero.eyebrow",
    languageCode: "en",
    value: "Swarna • Haute Couture Handloom Edition",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "hero.title",
    languageCode: "en",
    value: "The Royal Symphony of Indian Silk & Handloom Couture",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "hero.subtitle",
    languageCode: "en",
    value: "Handcrafted masterworks woven by master artisans with authentic gold zari, celebrating heritage and timeless elegance for generations.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "hero.ctaPrimary",
    languageCode: "en",
    value: "Explore Bridal Collection",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "hero.ctaSecondary",
    languageCode: "en",
    value: "Private Boutique Visit",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "brandStory.title",
    languageCode: "en",
    value: "A Reverence for the Loom, A Legacy of Pure Grace",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "brandStory.description",
    languageCode: "en",
    value: "At Swarna, each saree is born from an uncompromising devotion to authentic handloom traditions. From Kanjeevaram pure mulberry silk to exquisite Banarasi gold brocades, our pieces honor centuries of weaver artistry while embracing modern royal aesthetics.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "brandStory.highlight",
    languageCode: "en",
    value: "Every drape tells a story of 180 hours of meticulous hand-weaving.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.title",
    languageCode: "en",
    value: "The Pillars of Swarna Craftsmanship",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.handloom.title",
    languageCode: "en",
    value: "Exclusive Handloom",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.handloom.description",
    languageCode: "en",
    value: "Individually hand-crafted by master weavers on generational wooden pitlooms, preserving authentic weaving heritage.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.weaves.title",
    languageCode: "en",
    value: "Traditional Weaves",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.weaves.description",
    languageCode: "en",
    value: "Centuries-old Kanjeevaram Korvai, Banarasi Kadwa, and Paithani techniques woven with genuine zari threads.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.quality.title",
    languageCode: "en",
    value: "Premium Quality",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.quality.description",
    languageCode: "en",
    value: "100% pure certified mulberry silk and heirloom-grade craftsmanship backed by rigorous quality appraisal.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.title",
    languageCode: "en",
    value: "Signature Bridal & Festive Drapes",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.subtitle",
    languageCode: "en",
    value: "Curated heirloom creations available exclusively for viewing at our boutique atelier.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece1.title",
    languageCode: "en",
    value: "Silk Sarees",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece1.category",
    languageCode: "en",
    value: "Royal Kanjeevaram",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece1.weave",
    languageCode: "en",
    value: "Pure Mulberry Silk • Real Gold Zari Korvai Border",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece2.title",
    languageCode: "en",
    value: "Handloom Sarees",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece2.category",
    languageCode: "en",
    value: "Varanasi Heritage",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece2.weave",
    languageCode: "en",
    value: "Jangla Floral Motifs • Pure Katan Silk",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece3.title",
    languageCode: "en",
    value: "Festive Collection",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece3.category",
    languageCode: "en",
    value: "Paithani Royal Weave",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece3.weave",
    languageCode: "en",
    value: "Asawali Border • Hand-interlocked Zari Pallu",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece4.title",
    languageCode: "en",
    value: "Bridal Trousseau",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece4.category",
    languageCode: "en",
    value: "Haute Couture",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece4.weave",
    languageCode: "en",
    value: "Handcrafted Zardozi • Heirloom Gold Tissue",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "store.title",
    languageCode: "en",
    value: "Experience the Sanctuary of Silk",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "store.description",
    languageCode: "en",
    value: "Step into our Jubilee Hills boutique for a private, champagne-assisted styling session with our master sari draper.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "instagram.title",
    languageCode: "en",
    value: "Follow Our Atelier Journey",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "instagram.description",
    languageCode: "en",
    value: "Daily glimpses of loom artistry, bride diaries, and exclusive boutique releases.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "contactCta.title",
    languageCode: "en",
    value: "Discover the Timeless Beauty of Handloom",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "contactCta.description",
    languageCode: "en",
    value: "Connect with our senior bridal consultants directly on WhatsApp for custom weaves, private consultations, and global boutique shipping.",
  },

  // Swarna - Hindi
  {
    tenantId: "tenant-swarna-001",
    contentKey: "hero.eyebrow",
    languageCode: "hi",
    value: "स्वर्णा • परिष्कृत हथकरघा संस्करण",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "hero.title",
    languageCode: "hi",
    value: "भारतीय रेशम और हथकरघा कला की अनुपम भव्यता",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "hero.subtitle",
    languageCode: "hi",
    value: "प्रामाणिक सोने की ज़री से बुनी गई उत्कृष्ट साड़ियाँ, जो पीढ़ियों की शाही विरासत और शाश्वत सुंदरता का उत्सव मनाती हैं।",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "hero.ctaPrimary",
    languageCode: "hi",
    value: "दुल्हन संग्रह देखें",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "hero.ctaSecondary",
    languageCode: "hi",
    value: "बुटीक पर आएं",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "brandStory.title",
    languageCode: "hi",
    value: "हथकरघे के प्रति समर्पण, शुद्ध लालित्य की विरासत",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "brandStory.description",
    languageCode: "hi",
    value: "स्वर्णा में हर साड़ी हथकरघा की परंपरा के प्रति असीम निष्ठा से बनाई जाती है। कांजीवरम शुद्ध रेशम से लेकर बनारसी सोने की ब्रोकेड तक, हमारी साड़ियाँ सदियों की कारीगरी का सम्मान करती हैं।",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "brandStory.highlight",
    languageCode: "hi",
    value: "प्रत्येक साड़ी 180 घंटे की सूक्ष्म बुनाई की कहानी कहती है।",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.title",
    languageCode: "hi",
    value: "स्वर्णा कारीगरी के स्तंभ",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.handloom.title",
    languageCode: "hi",
    value: "विशिष्ट हथकरघा",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.handloom.description",
    languageCode: "hi",
    value: "पारंपरिक लकड़ी के करघों पर कुशल बुनकरों द्वारा हस्तनिर्मित उत्कृष्ट कृतियाँ।",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.weaves.title",
    languageCode: "hi",
    value: "पारंपरिक बुनाई",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.weaves.description",
    languageCode: "hi",
    value: "असली ज़री के धागों से बुनी गई सदियों पुरानी कांजीवरम कोरवई और बनारसी कड़वा तकनीकें।",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.quality.title",
    languageCode: "hi",
    value: "सर्वोच्च गुणवत्ता",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.quality.description",
    languageCode: "hi",
    value: "100% प्रमाणित शुद्ध रेशम और सख्त गुणवत्ता परीक्षण से प्रमाणित शिल्पकला।",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.title",
    languageCode: "hi",
    value: "विशिष्ट दुल्हन एवं उत्सवी साड़ियाँ",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.subtitle",
    languageCode: "hi",
    value: "हमारी बुटीक पर विशेष रूप से उपलब्ध पारंपरिक धरोहर कृतियाँ।",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece1.title",
    languageCode: "hi",
    value: "सिल्क साड़ियाँ",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece1.category",
    languageCode: "hi",
    value: "शाही कांजीवरम",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece1.weave",
    languageCode: "hi",
    value: "शुद्ध रेशम • असली सोने की ज़री कोरवई बॉर्डर",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece2.title",
    languageCode: "hi",
    value: "हथकरघा साड़ियाँ",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece2.category",
    languageCode: "hi",
    value: "वाराणसी विरासत",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece2.weave",
    languageCode: "hi",
    value: "जंगला फ्लोरल मोटिफ्स • शुद्ध कटान सिल्क",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece3.title",
    languageCode: "hi",
    value: "उत्सवी संग्रह",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece3.category",
    languageCode: "hi",
    value: "पैठणी रॉयल वीव",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece3.weave",
    languageCode: "hi",
    value: "असावली बॉर्डर • हाथ से जुड़ा हुआ ज़री पल्लू",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece4.title",
    languageCode: "hi",
    value: "दुल्हन परिधान",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece4.category",
    languageCode: "hi",
    value: "हॉट कुटूर",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece4.weave",
    languageCode: "hi",
    value: "हस्तनिर्मित ज़रदोज़ी • हेरिटेज गोल्ड टिशू",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "store.title",
    languageCode: "hi",
    value: "रेशम के दिव्य संसार का अनुभव करें",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "store.description",
    languageCode: "hi",
    value: "व्यक्तिगत स्टाइलिंग सत्र के लिए हमारे जुबली हिल्स बुटीक में पधारें।",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "instagram.title",
    languageCode: "hi",
    value: "हमारी कला यात्रा से जुड़ें",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "instagram.description",
    languageCode: "hi",
    value: "हथकरघा कला, दुल्हन डायरी और बुटीक के नए संग्रह की दैनिक झलकियाँ।",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "contactCta.title",
    languageCode: "hi",
    value: "हथकरघा के शाश्वत सौंदर्य की खोज करें",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "contactCta.description",
    languageCode: "hi",
    value: "कस्टम बुनाई और निजी परामर्श के लिए व्हाट्सएप पर सीधे हमारे सलाहकारों से संपर्क करें।",
  },

  // Swarna - Telugu
  {
    tenantId: "tenant-swarna-001",
    contentKey: "hero.eyebrow",
    languageCode: "te",
    value: "స్వర్ణ • రాజరిక చేనేత ఎడిషన్",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "hero.title",
    languageCode: "te",
    value: "భారతీయ పట్టు మరియు చేనేత నైపుణ్యాల రాజరిక వైభవం",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "hero.subtitle",
    languageCode: "te",
    value: "స్వచ్ఛమైన జరీతో నిపుణులైన నేతకారులు రూపొందించిన అపురూపమైన పట్టు చీరలు, తరతరాల సాంప్రదాయ సౌందర్యం.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "hero.ctaPrimary",
    languageCode: "te",
    value: "పెళ్లి పట్టు చీరల కలెక్షన్",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "hero.ctaSecondary",
    languageCode: "te",
    value: "బుటీక్ దర్శనం",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "brandStory.title",
    languageCode: "te",
    value: "మగ్గం పట్ల అంకితభావం, స్వచ్ఛమైన రాజసపు వారసత్వం",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "brandStory.description",
    languageCode: "te",
    value: "స్వర్ణ లో ప్రతి చీర ప్రాచీన చేనేత కళపై అచంచలమైన గౌరవంతో రూపొందించబడుతుంది. కాంచీపురం పట్టు నుండి బనారసి జరీ వరకు, శతాబ్దాల కళాత్మకతకు ఇది ప్రతీక.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "brandStory.highlight",
    languageCode: "te",
    value: "ప్రతి చీర 180 గంటల నైపుణ్యమైన చేనేతకు నిదర్శనం.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.title",
    languageCode: "te",
    value: "స్వర్ణ కళా నైపుణ్య ప్రమాణాలు",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.handloom.title",
    languageCode: "te",
    value: "ప్రత్యేకమైన చేనేత",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.handloom.description",
    languageCode: "te",
    value: "సాంప్రదాయ చెక్క మగ్గాలపై అనుభవజ్ఞులైన నేత కళాకారులు స్వయంగా రూపొందించిన కళాఖండాలు.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.weaves.title",
    languageCode: "te",
    value: "సాంప్రదాయ నేతలు",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.weaves.description",
    languageCode: "te",
    value: "స్వచ్ఛమైన జరీతో నేయబడిన ప్రాచీన కాంచీపురం కోర్వాయి, బనారసి కడ్వా మరియు పైథాని శైలులు.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.quality.title",
    languageCode: "te",
    value: "అత్యున్నత నాణ్యత",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "values.quality.description",
    languageCode: "te",
    value: "100% సర్టిఫైడ్ ప్యూర్ మల్బరీ పట్టు మరియు తరతరాలు నిలిచే పవిత్రమైన నాణ్యత.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.title",
    languageCode: "te",
    value: "ప్రత్యేకమైన వివాహ & వేడుకల పట్టు చీరలు",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.subtitle",
    languageCode: "te",
    value: "మా జూబ్లీహిల్స్ బుటీక్‌లో మాత్రమే లభించే అరుదైన చేనేత కలెక్షన్స్.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece1.title",
    languageCode: "te",
    value: "పట్టు చీరలు",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece1.category",
    languageCode: "te",
    value: "రాజరిక కాంచీపురం",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece1.weave",
    languageCode: "te",
    value: "స్వచ్ఛమైన మల్బరీ పట్టు • నిజమైన బంగారు జరీ కోర్వాయి బోర్డర్",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece2.title",
    languageCode: "te",
    value: "చేనేత చీరలు",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece2.category",
    languageCode: "te",
    value: "వారణాసి హెరిటేజ్",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece2.weave",
    languageCode: "te",
    value: "జంగ్లా ఫ్లోరల్ మోటిఫ్స్ • ప్యూర్ కటాన్ సిల్క్",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece3.title",
    languageCode: "te",
    value: "వేడుకల కలెక్షన్",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece3.category",
    languageCode: "te",
    value: "పైథాని రాయల్ వీవ్",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece3.weave",
    languageCode: "te",
    value: "అసవాలి బోర్డర్ • చేతితో అనుసంధానించబడిన జరీ పల్లు",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece4.title",
    languageCode: "te",
    value: "పెళ్లి చీరల కలెక్షన్",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece4.category",
    languageCode: "te",
    value: "హాట్ కుటూర్",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "collection.piece4.weave",
    languageCode: "te",
    value: "హస్తకళా జర్దోజీ • హెరిటేజ్ గోల్డ్ టిష్యూ",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "store.title",
    languageCode: "te",
    value: "సాంప్రదాయ పట్టు అనుభూతిని పొందండి",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "store.description",
    languageCode: "te",
    value: "ప్రత్యేకమైన వ్యక్తిగత స్టైలింగ్ కోసం మా జూబ్లీహిల్స్ ఫ్లాగ్‌షిప్ బుటీక్‌ను సందర్శించండి.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "instagram.title",
    languageCode: "te",
    value: "మా చేనేత ప్రయాణాన్ని వీక్షించండి",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "instagram.description",
    languageCode: "te",
    value: "మగ్గం విశేషాలు, నూతన వధువుల అనుభవాలు మరియు ప్రత్యేక కలెక్షన్స్ రోజువారీ వీక్షణ.",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "contactCta.title",
    languageCode: "te",
    value: "చేనేత శాశ్వత సౌందర్యాన్ని ఆస్వాదించండి",
  },
  {
    tenantId: "tenant-swarna-001",
    contentKey: "contactCta.description",
    languageCode: "te",
    value: "కస్టమ్ వీవింగ్ మరియు సంప్రదింపుల కొరకు మా నిపుణులను వాట్సాప్‌లో నేరుగా సంప్రదించండి.",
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
