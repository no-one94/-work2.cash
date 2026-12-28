import React, { useMemo, useState } from "react";
import {
  Check,
  Code2,
  Copy,
  ExternalLink,
  Globe,
  MapPin,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

type MapsTab = "gbp" | "websiteEmbed" | "generator" | "pricing";

export const GoogleMapsWebAndBusinessStudio: React.FC = () => {
  const { lang, t } = useLanguage();
  const isEn = lang === "en";

  const [tab, setTab] = useState<MapsTab>("gbp");
  const [bizName, setBizName] = useState("عيادة النور التخصصية");
  const [bizAddress, setBizAddress] = useState("شارع المدينة المنورة، عمان، الأردن");
  const [bizPhone, setBizPhone] = useState("+962 79 000 0000");
  const [bizUrl, setBizUrl] = useState("https://example-clinic.com");
  const [bizType, setBizType] = useState("LocalBusiness");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const iframeCode = useMemo(() => {
    const query = encodeURIComponent(`${bizName} ${bizAddress}`.trim());
    return `<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:12px;">
  <iframe
    title="${bizName.replace(/"/g, "")}"
    src="https://maps.google.com/maps?q=${query}&t=&z=15&ie=UTF8&iwloc=&output=embed"
    style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;"
    loading="lazy"
    referrerpolicy="no-referrer-when-downgrade"
    allowfullscreen>
  </iframe>
</div>`;
  }, [bizName, bizAddress]);

  const schemaCode = useMemo(() => {
    const payload = {
      "@context": "https://schema.org",
      "@type": bizType,
      name: bizName,
      url: bizUrl,
      telephone: bizPhone,
      address: {
        "@type": "PostalAddress",
        streetAddress: bizAddress,
      },
    };
    return `<script type="application/ld+json">\n${JSON.stringify(payload, null, 2)}\n</script>`;
  }, [bizName, bizAddress, bizPhone, bizUrl, bizType]);

  const pitchScript = useMemo(() => {
    if (isEn) {
      return `Hi [Owner Name],\n\nI checked your business on Google Maps and your website. I can deliver a complete Google Maps & Local Web Setup for a one-time fee of $45:\n1. Verify/optimize your Google Business Profile under YOUR own Gmail account.\n2. Embed a fast, responsive Google Map + Multi-branch pin view directly on your website.\n3. Add LocalBusiness SEO Schema code + a printable QR code for customer Google reviews.\n\nNo monthly fees. Can I send a quick 2-minute preview?`;
    }
    return `مرحباً [اسم صاحب النشاط]،\n\nاطلعت على حضور شركتكم على خرائط جوجل والموقع الإلكتروني، وأقدّم لكم باقة تأسيس متكاملة (دفعة واحدة بـ $45) تشمل:\n1. إنشاء وتوثيق بطاقة الشركة على خرائط جوجل بحساب Gmail الخاص بكم لضمان ملكيتكم 100%.\n2. تصميم وتركيب خريطة جوجل تفاعلية متجاوبة داخل موقعكم الإلكتروني (أو خريطة فروع Google My Maps).\n3. إضافة كود LocalBusiness Schema لمحرك بحث جوجل + كود QR جاهز لجمع تقييمات العملاء الحقيقية.\n\nالخدمة بدون أي اشتراكات شهرية؛ هل تودّ أن أجهّز لك معاينة أولية؟`;
  }, [isEn]);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <section className="card p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-teal-700 dark:text-teal-400">
              <MapPin className="w-4 h-4" />
              <span>
                {t(
                  "خدمة خرائط جوجل للشركات والمواقع · $0 رأس مال",
                  "Google Maps for Businesses & Websites · $0 Capital"
                )}
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100">
              {t(
                "الربح من عمل خرائط جوجل للمواقع الإلكترونية والشركات",
                "Earn Money Building Google Maps for Businesses & Websites"
              )}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
              {t(
                "اجمع بين توثيق نشاط الشركة على خرائط جوجل (GBP) وتركيب خريطة تفاعلية متجاوبة + كود Schema داخل موقع الشركة الإلكتروني كباقة واحدة بقيمة $30–$120.",
                "Combine Google Business Profile verification with responsive website map embeds + LocalBusiness SEO Schema to earn $30–$120 per company."
              )}
            </p>
          </div>
          <a
            href="https://business.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-teal-700 text-white text-xs font-bold hover:bg-teal-800 shrink-0"
          >
            <span>{t("فتح خرائط الأعمال", "Open Google Business")}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Sub-Tabs */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          {[
            { id: "gbp" as const, ar: "1. خرائط الشركات (GBP)", en: "1. Business Listing (GBP)" },
            { id: "websiteEmbed" as const, ar: "2. خرائط المواقع والفروع", en: "2. Website & Branch Maps" },
            { id: "generator" as const, ar: "3. مولد كود الخريطة وSchema", en: "3. Live Map & Schema Generator" },
            { id: "pricing" as const, ar: "4. التسعير ونص الإقناع", en: "4. Packages & Pitch" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                tab === item.id
                  ? "bg-slate-900 dark:bg-teal-600 text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              {t(item.ar, item.en)}
            </button>
          ))}
        </div>
      </section>

      <section className="card p-6 space-y-5">
        {tab === "gbp" && (
          <div className="space-y-4 text-xs md:text-sm">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {t(
                "كيف تبيع خدمة إضافة وتوثيق الشركات على خرائط جوجل خطوة بخطوة؟",
                "Step-by-Step Local Business Google Maps Setup"
              )}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  titleAr: "الخطوة 1: الفحص واكتشاف العملاء القريبين",
                  titleEn: "Step 1: Spot Unclaimed / Incomplete Listings",
                  bodyAr:
                    "افتح خرائط جوجل في مدينتك وابحث عن عيادات، مطاعم، مكاتب محاماة، أو ورش صيانة ملفها بلا صور أو بلا ساعات عمل أو غير موثق (يظهر رابط Claim this business).",
                  bodyEn:
                    "Search local clinics, restaurants, and contractors missing photos, hours, or showing 'Claim this business'.",
                },
                {
                  titleAr: "الخطوة 2: التنفيذ بحساب صاحب الشركة نفسه",
                  titleEn: "Step 2: Create Under Owner's Gmail",
                  bodyAr:
                    "أنشئ الملف من business.google.com داخل حساب Gmail صاحب الشركة، اضبط الدبوس (Pin) فوق باب المحل بدقة، واختر التصنيف الدقيق بدون حشو كلمات.",
                  bodyEn:
                    "Always verify under the business owner's Gmail, place the Pin accurately on the entrance, and pick the exact primary category.",
                },
                {
                  titleAr: "الخطوة 3: اجتياز توثيق الفيديو بسهولة",
                  titleEn: "Step 3: Video Verification Guide",
                  bodyAr:
                    "درّب صاحب المحل على تصوير فيديو 40 ثانية متصل (بدون مونتاج) يُظهر اسم الشارع واللافتة ثم فتح الباب ومعدات العمل أو الفواتير.",
                  bodyEn:
                    "Coach the owner on one uncut 40s video showing street sign, storefront signage, unlocking door, and workspace.",
                },
                {
                  titleAr: "الخطوة 4: تسليم كود QR للتقييمات",
                  titleEn: "Step 4: Deliver Review QR Poster",
                  bodyAr:
                    "بعد القبول، استخرج رابط التقييم المباشر وحوّله إلى QR Code أنيق في Canva ليضعه العميل على مكتب الاستقبال.",
                  bodyEn:
                    "Generate the direct Google Review link and convert it into a printable Canva QR poster for the counter.",
                },
              ].map((step, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 space-y-1.5"
                >
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    {t(step.titleAr, step.titleEn)}
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {t(step.bodyAr, step.bodyEn)}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/70 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <p className="text-xs text-rose-900 dark:text-rose-200 leading-relaxed">
                {t(
                  "قاعدة ذهبية: لا تحتفظ بملكية ملف العميل على إيميلك الشخصي، ولا تبع تقييمات وهمية أبداً لأن جوجل يوقف البطاقة نهائياً.",
                  "Strict safety rule: never retain ownership on your personal email and never sell fake reviews."
                )}
              </p>
            </div>
          </div>
        )}

        {tab === "websiteEmbed" && (
          <div className="space-y-4 text-xs md:text-sm">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {t(
                "3 طرق لعمل ودمج خرائط جوجل داخل مواقع الشركات (مجاناً $0)",
                "3 Ways to Build & Embed Maps on Client Websites ($0)"
              )}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                <Globe className="w-5 h-5 text-teal-600" />
                <div className="font-bold text-slate-900 dark:text-slate-100">
                  {t("1. خريطة الموقع الواحد (Google Embed)", "1. Single Location Embed ($0)")}
                </div>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {t(
                    "مناسبة لعيادة أو مطعم أو مكتب واحد. مجانية 100% ولا تحتاج مفتاح API ولا بطاقة ائتمان، وتعمل على WordPress وHTML وWix وShopify.",
                    "Best for a single clinic/shop. 100% free iframe with zero API key or billing surprises."
                  )}
                </p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                <MapPin className="w-5 h-5 text-teal-600" />
                <div className="font-bold text-slate-900 dark:text-slate-100">
                  {t("2. خريطة الفروع ونطاق التوصيل (Google My Maps)", "2. Multi-Branch Map (Google My Maps)")}
                </div>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {t(
                    "ارسم فروع الشركة بأيقونات مخصصة وحدد مناطق التوصيل بألوان واضحة عبر google.com/maps/d ثم ضمّن الخريطة في صفحة «فروعنا» مجاناً.",
                    "Plot multiple store pins and delivery zones on Google My Maps, then embed directly on the company's Locations page."
                  )}
                </p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                <Code2 className="w-5 h-5 text-teal-600" />
                <div className="font-bold text-slate-900 dark:text-slate-100">
                  {t("3. كود LocalBusiness Schema + خريطة مخصصة", "3. LocalBusiness Schema + Store Locator")}
                </div>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {t(
                    "إضافة وسم JSON-LD داخل <head> الموقع يخبر جوجل بعنوان الشركة ورقمها وإحداثياتها لترتيبها محلياً، وللتخصيص البرمجي استخدم Maps Platform أو Leaflet المجاني.",
                    "Add JSON-LD Schema so Google links the website to the physical branch for higher local rankings."
                  )}
                </p>
              </div>
            </div>
          </div>
        )}

        {tab === "generator" && (
          <div className="space-y-5">
            <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100">
              <Sparkles className="w-5 h-5 text-teal-600" />
              <span>
                {t(
                  "مولّد كود الخريطة التفاعلية + كود SEO Schema الجاهز لموقع العميل",
                  "Live Responsive Map Embed & LocalBusiness Schema Generator"
                )}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              <label className="block space-y-1">
                <span className="font-semibold text-slate-600 dark:text-slate-400">
                  {t("اسم الشركة / النشاط", "Business Name")}
                </span>
                <input
                  type="text"
                  value={bizName}
                  onChange={(e) => setBizName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                />
              </label>

              <label className="block space-y-1">
                <span className="font-semibold text-slate-600 dark:text-slate-400">
                  {t("العنوان أو الإحداثيات", "Full Address or Lat,Lng")}
                </span>
                <input
                  type="text"
                  value={bizAddress}
                  onChange={(e) => setBizAddress(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                />
              </label>

              <label className="block space-y-1">
                <span className="font-semibold text-slate-600 dark:text-slate-400">
                  {t("تصنيف Schema", "Schema Type")}
                </span>
                <select
                  value={bizType}
                  onChange={(e) => setBizType(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                >
                  <option value="LocalBusiness">LocalBusiness (عام)</option>
                  <option value="MedicalClinic">MedicalClinic (عيادة)</option>
                  <option value="Restaurant">Restaurant (مطعم)</option>
                  <option value="Store">Store (متجر)</option>
                  <option value="RealEstateAgent">RealEstateAgent (عقارات)</option>
                </select>
              </label>

              <label className="block space-y-1">
                <span className="font-semibold text-slate-600 dark:text-slate-400">
                  {t("هاتف العمل", "Business Phone")}
                </span>
                <input
                  type="text"
                  value={bizPhone}
                  onChange={(e) => setBizPhone(e.target.value)}
                  dir="ltr"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                />
              </label>

              <label className="block space-y-1 md:col-span-2">
                <span className="font-semibold text-slate-600 dark:text-slate-400">
                  {t("رابط موقع الشركة", "Company Website URL")}
                </span>
                <input
                  type="text"
                  value={bizUrl}
                  onChange={(e) => setBizUrl(e.target.value)}
                  dir="ltr"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {t("1. كود الخريطة المتجاوبة (HTML iframe)", "1. Responsive Map HTML Embed")}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy("iframe", iframeCode)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-teal-600 text-white text-xs font-bold cursor-pointer"
                  >
                    {copiedKey === "iframe" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === "iframe" ? t("تم النسخ", "Copied") : t("نسخ الكود", "Copy")}</span>
                  </button>
                </div>
                <pre
                  dir="ltr"
                  className="p-3.5 rounded-xl bg-slate-900 text-slate-100 text-[11px] overflow-x-auto leading-relaxed"
                >
                  {iframeCode}
                </pre>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {t("2. كود SEO المحلي (JSON-LD Schema)", "2. LocalBusiness SEO Schema")}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy("schema", schemaCode)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-teal-600 text-white text-xs font-bold cursor-pointer"
                  >
                    {copiedKey === "schema" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === "schema" ? t("تم النسخ", "Copied") : t("نسخ الكود", "Copy")}</span>
                  </button>
                </div>
                <pre
                  dir="ltr"
                  className="p-3.5 rounded-xl bg-slate-900 text-emerald-300 text-[11px] overflow-x-auto leading-relaxed"
                >
                  {schemaCode}
                </pre>
              </div>
            </div>
          </div>
        )}

        {tab === "pricing" && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs md:text-sm">
              {[
                {
                  tierAr: "باقة الموقع فقط",
                  tierEn: "Website Map Pack",
                  price: "$20 – $35",
                  itemsAr: ["تركيب خريطة تفاعلية متجاوبة في صفحة اتصل بنا", "إضافة كود LocalBusiness Schema", "خريطة فروع مخصصة في Google My Maps"],
                  itemsEn: ["Responsive Contact-Page Map", "LocalBusiness JSON-LD Schema", "Multi-branch Google My Maps embed"],
                },
                {
                  tierAr: "باقة التوثيق على الخرائط (GBP)",
                  tierEn: "Google Business Verification",
                  price: "$30 – $60",
                  itemsAr: ["إعداد وتوثيق بطاقة الشركة بحساب المالك", "ضبط التصنيف والدبوس والصور وساعات العمل", "ملصق QR للتقييمات جاهز للطباعة"],
                  itemsEn: ["Verify GBP under Owner Gmail", "Optimize categories, pin & 10 real photos", "Printable Review QR poster"],
                },
                {
                  tierAr: "الباقة الشاملة للشركات",
                  tierEn: "Complete Local Presence Bundle",
                  price: "$70 – $120",
                  itemsAr: ["توثيق خرائط جوجل + ربطها بالموقع الإلكتروني", "تركيب الخريطة التفاعلية وSchema في الموقع", "تجهيز رابط الحجز/واتساب المباشر + دليل إدارة"],
                  itemsEn: ["Verified GBP + Website integration", "Responsive Embed + JSON-LD Schema", "Direct WhatsApp/Booking setup + handoff guide"],
                },
              ].map((pkg, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 space-y-2.5"
                >
                  <div className="font-bold text-slate-900 dark:text-slate-100">{t(pkg.tierAr, pkg.tierEn)}</div>
                  <div className="text-lg font-extrabold text-teal-700 dark:text-teal-400 font-mono">{pkg.price}</div>
                  <ul className="list-disc ps-5 space-y-1 text-slate-600 dark:text-slate-400 text-xs">
                    {(isEn ? pkg.itemsEn : pkg.itemsAr).map((li, j) => (
                      <li key={j}>{li}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  {t("رسالة عرض احترافية للشركات (جاهزة للنسخ)", "Ready Company Outreach Pitch")}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy("gbp_pitch", pitchScript)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-teal-600 text-white text-xs font-bold cursor-pointer"
                >
                  {copiedKey === "gbp_pitch" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === "gbp_pitch" ? t("تم النسخ", "Copied") : t("نسخ الرسالة", "Copy")}</span>
                </button>
              </div>
              <pre className="whitespace-pre-wrap font-sans text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/70 p-3.5 rounded-lg border border-slate-200 dark:border-slate-700 leading-relaxed">
                {pitchScript}
              </pre>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
