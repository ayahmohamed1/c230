// ============================================================
// 🎁 GIFT DATA — EDIT HERE to add or change customer content
// ============================================================
// Each key is the URL slug: /gift/aya → id = "aya"
// ============================================================

export interface GiftData {
  name: string;           // Shown in the intro "Make a wish, [name]!"
  senderName?: string;    // Signature at the bottom of the letter (e.g., "Aya ✨")
  envelopeImage: string;  // Path inside /public — the envelope image
  birthdayImage: string;  // Path inside /public — the main birthday card image
  message: string;        // The birthday message (supports \n for line breaks)
  musicUrl?: string;      // Optional: URL to a background music mp3
  accentColor?: string;   // Optional: custom accent color (default: #38bdf8)
}

// ============================================================
// CUSTOMER DATA
// ============================================================
const defaultGift: GiftData = {
  name: "Habiby",                                     // اسم مستلم الهدية
  senderName: "your love",                            // التوقيع في آخر الرسالة (اختياري)
  envelopeImage: "/images/envelope-aya.png",          // صورة الظرف
  birthdayImage: "/images/birthday-aya.png",          // صورة الهدية النهائية
  accentColor: "#38bdf8",                             // اللون الأزرق الفاتح المتوافق مع التصميم الجديد
  musicUrl: "",                                       // رابط الموسيقى هنا
  message: `إلي من جاء على هيئة طمأنينة 
وألطف ما جاءت به الأيام ..
كنت غريباً آلفه الحُب ❤️
لم يكن لقاؤنا مجرد صدفة ،
بل كان دعوة صادقة رُفعت في الخفاء
فاستجابها الله بأجمل عطاياه 
وساقك إليّ قدرًا جميلًا تكتمل به الحياة ..❤️


شكراً لكل مره كنت فيها هُنا 
شكراً لكل مره أبدلت فيها حزني فرحاً 
شكراً لكل مره بادرت فيها بالإعتذار 
شكراً لكل مره طمأنت فيها قلبي من الخوف 
شكراً لكل مره انتبهت فيها للتفاصيل الصغيره 
شكراً علي صبرك حين لا أحسن التعبير 
شكراً علي محاولاتك الدائمة لإسعادي 
وشكراً لوجودك في حياتي ❤️.


اول أعيادك ونحن معاً 🌎❤️..


كل سنه وانت طيب يا أحمد ..
ونتشارك الفرح والذكري في كل مره 
أعوامك كلها سعاده وأيامك كلها خير وفرح وضحك ونجاحات وتحقيق امنيات .. وأعوام كثيره واعياد كتيره ونحن مع بعض ❤️🌎.`,
};

const giftData: Record<string, GiftData> = {
  ahmed: defaultGift,
  aya: defaultGift,
};

export default giftData;