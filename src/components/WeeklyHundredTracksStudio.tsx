import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  CalendarCheck,
  Check,
  CheckCircle2,
  Circle,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Globe,
  Palette,
  Terminal,
} from "lucide-react";

const WEEKLY_100_CHECKS_KEY = "saedni_weekly100_checks_v1";
const TRACK1_CUSTOMIZER_KEY = "saedni_track1_customizer_v1";

type TrackTab = "web" | "python" | "design" | "roadmap";

interface Track1Customizer {
  businessName: string;
  tagline: string;
  primaryColor: string;
  basicPrice: string;
  proPrice: string;
  whatsappPhone: string;
}

const DEFAULT_TRACK1: Track1Customizer = {
  businessName: "عيادة الابتسامة الحديثة",
  tagline: "حجز سريع ومباشر، استشارة واضحة، وخدمات رعاية متكاملة في مكان واحد.",
  primaryColor: "#0f766e",
  basicPrice: "25$",
  proPrice: "50$",
  whatsappPhone: "962700000000",
};

const PYTHON_SOLUTION_TEST_CODE = `import csv
from pathlib import Path


def clean_and_summarize_sales(input_csv: str, output_csv: str) -> dict:
    """قراءة ملف مبيعات CSV، إزالة الصفوف الفارغة/التالفة، وحساب الإجمالي."""
    valid_rows = []
    total_revenue = 0.0

    with open(input_csv, mode="r", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        for row in reader:
            item = (row.get("item") or "").strip()
            try:
                qty = int(row.get("qty", 0))
                price = float(row.get("price", 0.0))
            except ValueError:
                continue

            if not item or qty <= 0 or price < 0:
                continue

            line_total = round(qty * price, 2)
            total_revenue += line_total
            valid_rows.append(
                {"item": item, "qty": qty, "price": price, "total": line_total}
            )

    with open(output_csv, mode="w", newline="", encoding="utf-8") as out:
        writer = csv.DictWriter(out, fieldnames=["item", "qty", "price", "total"])
        writer.writeheader()
        writer.writerows(valid_rows)

    return {"valid_count": len(valid_rows), "total_revenue": round(total_revenue, 2)}


# اختبار عملي للتأكد من دقة الكود قبل التسليم
if __name__ == "__main__":
    sample_in = Path("test_input.csv")
    sample_out = Path("test_output.csv")
    sample_in.write_text(
        "item,qty,price\\nLaptop,2,500\\nInvalidRow,-1,100\\nMouse,5,15.5\\n",
        encoding="utf-8",
    )
    summary = clean_and_summarize_sales(str(sample_in), str(sample_out))
    assert summary["valid_count"] == 2
    assert summary["total_revenue"] == 1077.5
    print("الاختبار نجح بدقة:", summary)`;

const TRACK1_SERVICE_AD = `العنوان: تصميم وتخصيص موقع تعريفي أو صفحة هبوط جاهزة ومربوطة بالواتساب خلال 48 ساعة

هل تحتاج صفحة أو موقعاً واضحاً يعرض خدماتك أو باقاتك ويستقبل طلبات العملاء مباشرة عبر واتساب دون تعقيد أو تكاليف اشتراكات شهرية معقدة؟

أقدّم لك صفحة هبوط / موقعاً تعريفياً متجاوباً يعمل بسلاسة على الهاتف والكمبيوتر، ومصمماً ليكون واضحاً وسريع التصفح.

ماذا يشمل هذا العرض؟
- تخصيص الهوية الأساسية: اسم النشاط أو العيادة أو الشركة، الألوان، الشعار إن وُجد، والنبذة التعريفية.
- ترتيب أقسام الخدمات أو الباقات بوضوح مع الأسعار أو التفاصيل المطلوبة.
- ربط نموذج طلب أو زر تواصل مباشر برقم الواتساب برسالة جاهزة ومرتبة.
- فحص الصفحة على شاشة الهاتف والكمبيوتر للتأكد من عمل الأزرار والروابط وسهولة القراءة.
- تسليم ملفات الموقع كاملة مع شرح مبسط لكيفية تحديث النصوص أو الأسعار مستقبلاً.

ملاحظات مهمة للوضوح:
- السعر يشمل التصميم والتخصيص والربط الأساسي المذكور أعلاه (ولمدة تصل إلى 48 ساعة بعد استلام البيانات).
- رسوم شراء/تجديد النطاق الخاص (Domain) أو الاستضافة المدفوعة إن رغبت في ربط نطاق خاص تكون على العميل أو تُحدد بشكل مستقل.
- التعديلات الجذرية أو إضافة صفحات/أنظمة إضافية بعد الاعتماد تُحسب باتفاق منفصل.

المدة: حتى 48 ساعة من استلام البيانات الأساسية (الاسم، الألوان، الخدمات/الباقات، ورقم الواتساب).
السعر: 35$ (أو حسب الباقة المتفق عليها).`;

const TRACK2_SERVICE_AD = `العنوان: كتابة وتطوير سكربتات Python وتنظيف ملفات CSV/JSON وحل المسائل البرمجية بدقة

هل تعاني من ترتيب ملفات البيانات (CSV أو JSON أو نصوص خام)، أو تحتاج سكربت Python يختصر ساعات من العمل اليدوي المتكرر، أو شرحاً واضحاً لمنطق وحل مسألة برمجية؟

أكتب لك سكربتات Python نظيفة ومُختبرة عملياً على حالات إدخال مختلفة لضمان دقة النتائج وخلوّها من الأخطاء الشائعة.

ماذا يشمل التسليم؟
- كتابة الكود بلغة Python بشكل منظم ومقروء مع تعليقات توضيحية.
- اختبار الكود فعلياً على بيانات تجريبية وحالات حدية (مثل القيم الفارغة أو غير الصالحة) قبل التسليم.
- تسليم ملف الكود (.py) مع شرح خطوة بخطوة لكيفية تشغيله على جهازك.
- مراجعة وتعديل سريع ضمن النطاق المتفق عليه عند التسليم.

ملاحظات مهمة:
- يُرجى إرسال وصف واضح للمدخلات والمخرجات المطلوبة (وعينة بيانات إن وُجدت) قبل البدء لتحديد السعر والمدة بدقة.
- المشاريع الكبيرة أو الأنظمة متعددة المراحل تُقسّم وتُقدّر حسب حجم العمل.

المدة: من 24 إلى 72 ساعة حسب حجم المهمة.
السعر: يبدأ من 15$ للمهام البسيطة، و30$ للسكربتات ومعالجة البيانات، و50$ للأدوات المتكاملة.`;

const TRACK3_SERVICE_AD = `العنوان: تصميم باقة 10 منشورات سوشيال ميديا متناسقة الهوية وبطاقة تعريفية جاهزة للنشر

إذا كنت صاحب مشروع أو متجر أو عيادة أو خدمة وتحتاج منشورات مرتبة بصرياً وواضحة القراءة تعبّر عن هويتك وتساعدك على عرض خدماتك باحتراف، فهذه الباقة مصممة لتمنح حسابك مظهراً موحداً وجاهزاً للنشر.

ماذا يشمل العرض؟
- تصميم 10 منشورات بمقاسات مناسبة للنشر الرقمي بألوان وخطوط متناسقة مع هوية نشاطك.
- إبراز العناوين والنقاط الأساسية بوضوح وسهولة قراءة على شاشة الهاتف.
- تجهيز بطاقة تعريفية/تواصل مبسطة ضمن الباقة إن رغبت.
- تسليم الصور النهائية بجودة عالية (PNG/JPG) جاهزة للنشر المباشر، بالإضافة إلى الملفات المصدرية القابلة للتعديل عند الطلب.

ملاحظات مهمة:
- يزوّد العميل بنصوص المنشورات أو النقاط الأساسية، وشعاره/ألوانه إن وُجدت (ويمكن ترتيب الصياغة المختصرة للنقاط ضمن النطاق المتفق عليه).
- يشمل العرض جولة تعديلات خفيفة على التصاميم بعد المعاينة الأولى.

المدة: من 48 إلى 72 ساعة من استلام البيانات والموافقة على الفكرة الأولى.
السعر: 20$ للباقة الكاملة.`;

const TRACK3_OUTREACH_MSG = `مرحباً، أعجبني نشاطكم وصممت لكم هذه العينة المجانية كنموذج؛ إذا أعجبتكم يمكنني تجهيز 10 منشورات كاملة بنفس الهوية خلال 48 ساعة مقابل 20$.`;

const SEVEN_DAY_TASKS = [
  {
    id: "d12_web",
    day: "الأيام 1–2",
    text: "رفع صفحة index.html على GitHub Pages للمعاينة الحية وتجهيز صور عرض 1280×720 في Photopea",
  },
  {
    id: "d12_py",
    day: "الأيام 1–2",
    text: "حفظ وتشغيل solution_and_test.py و3 نماذج Python مختبرة مع ملفات assert، ورفع خدمة Fiverr/خمسات",
  },
  {
    id: "d12_design",
    day: "الأيام 1–2",
    text: "تصدير 3 نماذج منشورات 1080×1350 في Photopea + حفظ template_base.psd ونشر العرض على المنصات",
  },
  {
    id: "d35_reply",
    day: "الأيام 3–5",
    text: "الرد السريع بصيغة الـ 3 أسطر في Upwork/مستقل أو إرسال عينة مجانية لـ 5 صفحات محلية",
  },
  {
    id: "d35_exec",
    day: "الأيام 3–5",
    text: "تنفيذ أول الطلبات وفحص الكود على الحالات الحدية أو اختبار الموقع على الهاتف (F12) قبل التسليم",
  },
  {
    id: "d67_close",
    day: "الأيام 6–7",
    text: "إغلاق الطلبات وتسليم الملفات + الشرح، وتسجيل المبالغ في سجل الأرباح، وتحديث العرض حسب الأسئلة المتكررة",
  },
];

function downloadTextFile(filename: string, content: string, mime = "text/plain;charset=utf-8") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const WeeklyHundredTracksStudio: React.FC = () => {
  const [activeTrack, setActiveTrack] = useState<TrackTab>("web");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [t1, setT1] = useState<Track1Customizer>(() =>
    loadJson<Track1Customizer>(TRACK1_CUSTOMIZER_KEY, DEFAULT_TRACK1)
  );
  const [checks, setChecks] = useState<string[]>(() =>
    loadJson<string[]>(WEEKLY_100_CHECKS_KEY, [])
  );

  // Calculator state for hitting $100/week
  const [calcTrack, setCalcTrack] = useState<"web_direct" | "web_tpl" | "python" | "design">(
    "web_direct"
  );
  const [calcOrders, setCalcOrders] = useState<number>(3);
  const [calcPrice, setCalcPrice] = useState<number>(35);

  useEffect(() => {
    try {
      localStorage.setItem(TRACK1_CUSTOMIZER_KEY, JSON.stringify(t1));
    } catch {
      // ignore
    }
  }, [t1]);

  useEffect(() => {
    try {
      localStorage.setItem(WEEKLY_100_CHECKS_KEY, JSON.stringify(checks));
    } catch {
      // ignore
    }
  }, [checks]);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore
    }
  };

  const toggleCheck = (id: string) => {
    setChecks((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const generatedIndexHtml = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${t1.businessName} — خدمات احترافية</title>
  <style>
    :root { --primary: ${t1.primaryColor}; --dark: #0f172a; --bg: #f8fafc; --card: #ffffff; }
    * { box-sizing: border-box; font-family: system-ui, -apple-system, sans-serif; }
    body { margin: 0; background: var(--bg); color: var(--dark); line-height: 1.6; }
    header { background: var(--dark); color: #fff; padding: 3.5rem 1.2rem; text-align: center; }
    header h1 { margin: 0 0 0.8rem; font-size: 2rem; }
    header p { max-width: 620px; margin: 0 auto 1.5rem; color: #cbd5e1; }
    .btn { display: inline-block; background: var(--primary); color: #fff; padding: 0.85rem 1.6rem; border-radius: 8px; text-decoration: none; font-weight: 700; border: none; cursor: pointer; }
    .container { max-width: 1000px; margin: 2.5rem auto; padding: 0 1.2rem; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.2rem; }
    .card { background: var(--card); padding: 1.5rem; border-radius: 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.05); }
    .price { font-size: 1.5rem; font-weight: 800; color: var(--primary); margin: 0.5rem 0; }
    form { display: grid; gap: 0.9rem; max-width: 520px; margin: 0 auto; }
    input, select, textarea { width: 100%; padding: 0.75rem; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 1rem; }
    footer { text-align: center; padding: 2rem; color: #64748b; font-size: 0.9rem; }
  </style>
</head>
<body>
  <header>
    <h1>${t1.businessName}</h1>
    <p>${t1.tagline}</p>
    <a href="#booking" class="btn">احجز موعدك أو اطلب الخدمة الآن</a>
  </header>

  <main class="container">
    <h2>الخدمات والباقات</h2>
    <div class="grid">
      <div class="card">
        <h3>الباقة الأساسية</h3>
        <div class="price">${t1.basicPrice}</div>
        <p>إعداد وتنسيق الخدمة الأساسية مع ربط التواصل المباشر.</p>
      </div>
      <div class="card">
        <h3>الباقة المتكاملة</h3>
        <div class="price">${t1.proPrice}</div>
        <p>باقة متكاملة مع تخصيص الهوية وفحص التوافق الكامل.</p>
      </div>
      <div class="card">
        <h3>الباقة المخصصة</h3>
        <div class="price">حسب الطلب</div>
        <p>حلول مخصصة لاحتياجات المشاريع والأعمال.</p>
      </div>
    </div>

    <section id="booking" class="card" style="margin-top: 2.5rem;">
      <h2 style="text-align:center;">إرسال طلب مباشر عبر واتساب</h2>
      <form onsubmit="sendToWhatsApp(event)">
        <input type="text" id="clientName" placeholder="الاسم الكامل" required />
        <select id="serviceType">
          <option value="الباقة الأساسية">الباقة الأساسية</option>
          <option value="الباقة المتكاملة">الباقة المتكاملة</option>
          <option value="طلب مخصص">طلب مخصص</option>
        </select>
        <textarea id="notes" rows="3" placeholder="تفاصيل إضافية (اختياري)"></textarea>
        <button type="submit" class="btn">إرسال الطلب الآن</button>
      </form>
    </section>
  </main>

  <footer>© 2026 ${t1.businessName} — جميع الحقوق محفوظة</footer>

  <script>
    function sendToWhatsApp(e) {
      e.preventDefault();
      const phone = "${t1.whatsappPhone.replace(/\D/g, "") || "962700000000"}";
      const name = document.getElementById("clientName").value;
      const service = document.getElementById("serviceType").value;
      const notes = document.getElementById("notes").value;
      const msg = encodeURIComponent(\`مرحباً، أنا \${name}.\\nأرغب في طلب: \${service}\\nملاحظات: \${notes}\`);
      window.location.href = \`https://wa.me/\${phone}?text=\${msg}\`;
    }
  </script>
</body>
</html>`;

  const generatedReadmeTxt = `دليل تخصيص القالب (${t1.businessName})
===================================
1. افتح ملف index.html بأي محرر نصوص (مثل Notepad أو VS Code).
2. لتغيير اللون الأساسي: عدّل قيمة --primary في قسم <style> أعلى الملف (الحالية: ${t1.primaryColor}).
3. لتغيير اسم النشاط والوصف: عدّل النص داخل <h1> و<p> في قسم <header>.
4. لتغيير الأسعار: عدّل الأرقام داخل <div class="price">.
5. لربط رقم واتساب الخاص بك: استبدل الرقم في السطر const phone = "..." برقمك الدولي بدون علامة +.
6. للنشر مجاناً: ارفع index.html على GitHub Pages أو Cloudflare Pages.`;

  const aiVariationPrompt = `أنشئ لي نسخة من قالب index.html مخصصة لـ [عيادة أسنان / متجر عطور / مكتب هندسي] بألوان [حددي اللونين] وأضف قسماً للأسئلة الشائعة مع الحفاظ على التجاوب على الهاتف وربط نموذج واتساب.`;

  const pythonProposalTemplate = `مرحباً، قرأتُ تفاصيل المطلوب بوضوح وهو [تلخيص المطلوب في سطر].
سأقوم بتنفيذه بلغة Python باستخدام مكتبة [csv / json / pytest] مع معالجة الحالات الحدية (القيم الفارغة والأرقام غير الصالحة).
أستطيع تسليم الكود النظيف مع ملف اختبار يثبت صحة النتائج وشرح مبسط للتشغيل خلال [24] ساعة.`;

  const calcTotal = Math.round(calcOrders * calcPrice * 100) / 100;

  return (
    <div className="space-y-6">
      {/* Header + 3 Tracks + Roadmap Switcher */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="space-y-1">
            <span className="text-xs font-bold text-teal-700 block">
              مسارات التنفيذ السريع · تكلفة $0 إلى $5 · هدف $100 أسبوعياً
            </span>
            <h3 className="text-base md:text-lg font-bold text-slate-900">
              المسارات الثلاثة العملية الجاهزة بالكود والنصوص وخطة الـ 7 أيام
            </h3>
            <p className="text-xs text-slate-600">
              كل مسار يضم الأداة والرابط، الكود أو خطوات الإنتاج الفعلي، المنصات، ونص العرض الجاهز للنسخ والنشر.
            </p>
          </div>
          <div className="font-mono-num text-xs font-bold text-teal-700 bg-teal-50 border border-teal-200 rounded-lg px-3.5 py-2 shrink-0">
            إنجاز خطة الأسبوع: {checks.length}/{SEVEN_DAY_TASKS.length}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setActiveTrack("web")}
            className={`p-3 rounded-lg border text-right transition-colors cursor-pointer ${
              activeTrack === "web"
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100"
            }`}
          >
            <div className="flex items-center justify-between gap-2 text-xs font-bold">
              <span className="flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" />
                1. مواقع وصفحات هبوط
              </span>
              <span className="font-mono-num opacity-80">$0–$5</span>
            </div>
            <div className="text-[11px] opacity-75 mt-0.5">
              3 عملاء × $35 أو 5 نسخ × $19
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveTrack("python")}
            className={`p-3 rounded-lg border text-right transition-colors cursor-pointer ${
              activeTrack === "python"
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100"
            }`}
          >
            <div className="flex items-center justify-between gap-2 text-xs font-bold">
              <span className="flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5" />
                2. سكربتات Python وبيانات
              </span>
              <span className="font-mono-num opacity-80">$0</span>
            </div>
            <div className="text-[11px] opacity-75 mt-0.5">
              4–5 طلبات × $20–$25 (CSV/JSON)
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveTrack("design")}
            className={`p-3 rounded-lg border text-right transition-colors cursor-pointer ${
              activeTrack === "design"
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100"
            }`}
          >
            <div className="flex items-center justify-between gap-2 text-xs font-bold">
              <span className="flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5" />
                3. حزم منشورات وبطاقات
              </span>
              <span className="font-mono-num opacity-80">$0</span>
            </div>
            <div className="text-[11px] opacity-75 mt-0.5">
              5 باقات × $20 (Photopea + Inkscape)
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveTrack("roadmap")}
            className={`p-3 rounded-lg border text-right transition-colors cursor-pointer ${
              activeTrack === "roadmap"
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100"
            }`}
          >
            <div className="flex items-center justify-between gap-2 text-xs font-bold">
              <span className="flex items-center gap-1.5">
                <CalendarCheck className="w-3.5 h-3.5" />
                خطة 7 أيام + التعلم للربح
              </span>
              <span className="font-mono-num opacity-80">$100</span>
            </div>
            <div className="text-[11px] opacity-75 mt-0.5">
              جدول التنفيذ + الأسابيع 1–4
            </div>
          </button>
        </div>
      </div>

      {/* TRACK 1: Landing Page / Website Template & Customization */}
      {activeTrack === "web" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Customizer + Download index.html & README.txt */}
            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-teal-700 block">
                  المسار 1 · تكلفة $0–$5 · هدف $100+ أسبوعياً
                </span>
                <h4 className="text-base font-bold text-slate-900">
                  تخصيص وتحميل قالب صفحة الهبوط الجاهز (index.html + README)
                </h4>
                <p className="text-xs text-slate-500">
                  عدّلي البيانات أدناه لتوليد ملف <span className="font-mono">index.html</span> عربي متجاوب مربوط بالواتساب مباشرة أو ارفعي نسخه على Payhip / Gumroad.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="sm:col-span-2 space-y-1">
                  <label className="font-semibold text-slate-700 block">اسم النشاط أو العيادة</label>
                  <input
                    type="text"
                    value={t1.businessName}
                    onChange={(e) => setT1({ ...t1, businessName: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
                  />
                </div>
                <div className="sm:col-span-2 space-y-1">
                  <label className="font-semibold text-slate-700 block">الوصف المختصر (سطران)</label>
                  <input
                    type="text"
                    value={t1.tagline}
                    onChange={(e) => setT1({ ...t1, tagline: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">رقم الواتساب (دولي بدون +)</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={t1.whatsappPhone}
                    onChange={(e) => setT1({ ...t1, whatsappPhone: e.target.value })}
                    className="w-full px-3 py-2 font-mono-num bg-slate-50 border border-slate-300 rounded-lg text-left"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">اللون الأساسي</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={t1.primaryColor}
                      onChange={(e) => setT1({ ...t1, primaryColor: e.target.value })}
                      className="h-9 w-12 p-0.5 bg-white border border-slate-300 rounded cursor-pointer"
                    />
                    <input
                      type="text"
                      dir="ltr"
                      value={t1.primaryColor}
                      onChange={(e) => setT1({ ...t1, primaryColor: e.target.value })}
                      className="flex-1 px-2.5 py-2 font-mono text-xs bg-slate-50 border border-slate-300 rounded-lg text-left"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">سعر الباقة الأساسية</label>
                  <input
                    type="text"
                    value={t1.basicPrice}
                    onChange={(e) => setT1({ ...t1, basicPrice: e.target.value })}
                    className="w-full px-3 py-2 font-mono-num bg-slate-50 border border-slate-300 rounded-lg"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">سعر الباقة المتكاملة</label>
                  <input
                    type="text"
                    value={t1.proPrice}
                    onChange={(e) => setT1({ ...t1, proPrice: e.target.value })}
                    className="w-full px-3 py-2 font-mono-num bg-slate-50 border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => downloadTextFile("index.html", generatedIndexHtml, "text/html;charset=utf-8")}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  تحميل index.html
                </button>
                <button
                  type="button"
                  onClick={() => downloadTextFile("README.txt", "\uFEFF" + generatedReadmeTxt)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  تحميل README.txt
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy("t1_html", generatedIndexHtml)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 rounded-lg cursor-pointer"
                >
                  {copiedKey === "t1_html" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedKey === "t1_html" ? "تم نسخ الكود" : "نسخ الكود"}
                </button>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg space-y-2 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-900">أمر توليد نسخ جديدة بالذكاء الاصطناعي:</span>
                  <button
                    type="button"
                    onClick={() => handleCopy("t1_prompt", aiVariationPrompt)}
                    className="text-teal-700 font-semibold hover:underline cursor-pointer"
                  >
                    {copiedKey === "t1_prompt" ? "تم النسخ" : "نسخ الأمر"}
                  </button>
                </div>
                <p className="text-slate-700 leading-relaxed">{aiVariationPrompt}</p>
              </div>
            </div>

            {/* Channels + Service Ad Copy */}
            <div className="lg:col-span-6 space-y-5">
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
                <h4 className="text-sm font-bold text-slate-900">
                  خطوات النشر والبيع (القناة أ: قالب رقمي $19 · القناة ب: تخصيص مباشر $35)
                </h4>
                <ol className="space-y-2 text-xs text-slate-700 list-decimal pr-4 leading-relaxed">
                  <li>
                    <strong>المعاينة الحية المجانية:</strong> ارفعي <span className="font-mono">index.html</span> على مستودع GitHub وفعّلي <span className="font-mono">Settings &gt; Pages &gt; main</span> (أو Cloudflare Pages) واختبريه عبر <span className="font-mono">F12</span> على مقاس الهاتف.
                  </li>
                  <li>
                    <strong>صور العرض (Photopea):</strong> التقطي صورة للكمبيوتر والهاتف (<span className="font-mono">Win+Shift+S</span>) ورتّبيهما بمقاس <span className="font-mono">1280×720</span> PNG.
                  </li>
                  <li>
                    <strong>البيع الجاهز:</strong> اضغطي <span className="font-mono">index.html + README.txt</span> في <span className="font-mono">template.zip</span> وارفعيه على Payhip أو Gumroad بسعر 19$.
                  </li>
                  <li>
                    <strong>التخصيص السريع (أسرع للـ 100$):</strong> اعرضيه على خمسات / Fiverr / فيسبوك وإنستغرام بـ 35$ خلال 48 ساعة (3 عملاء × 35$ = 105$).
                  </li>
                </ol>

                <div className="flex flex-wrap gap-3 pt-1 text-xs">
                  {[
                    { label: "GitHub", url: "https://github.com" },
                    { label: "Cloudflare Pages", url: "https://pages.cloudflare.com" },
                    { label: "Payhip", url: "https://payhip.com" },
                    { label: "Gumroad", url: "https://gumroad.com" },
                    { label: "Photopea", url: "https://www.photopea.com" },
                    { label: "خمسات", url: "https://khamsat.com" },
                  ].map((lnk) => (
                    <a
                      key={lnk.url}
                      href={lnk.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-teal-700 hover:underline"
                    >
                      {lnk.label}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-bold text-slate-900">
                    نص عرض خدمة التخصيص السريع (جاهز للنسخ في خمسات / فيسبوك)
                  </h4>
                  <button
                    type="button"
                    onClick={() => handleCopy("t1_ad", TRACK1_SERVICE_AD)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg cursor-pointer shrink-0"
                  >
                    {copiedKey === "t1_ad" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedKey === "t1_ad" ? "تم النسخ" : "نسخ النص"}
                  </button>
                </div>
                <pre className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 whitespace-pre-wrap font-sans leading-relaxed max-h-72 overflow-y-auto">
                  {TRACK1_SERVICE_AD}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TRACK 2: Python Scripts, CSV/JSON Cleanup & Logic */}
      {activeTrack === "python" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6 space-y-5">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 flex items-start gap-3 text-xs text-amber-950 leading-relaxed">
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="font-bold">تنبيه حاسم حول دقة الكود والواجبات التعليمية:</div>
                <p>
                  لا تعتمدي على الذكاء الاصطناعي بشكل أعمى لحل واجب أو مسألة دون فهم أو تشغيل فعلي؛ لأن أخطاء المنطق أو الأرقام تسبب إخفاق التسليم أو مخالفة أكاديمية. الأداة الحاسمة هي مفسّر Python الحقيقي على جهازكِ (<span className="font-mono">python / pytest / assert</span>) لاختبار الحالات العادية والحدية (الأصفار، القيم الفارغة، والملفات التالفة).
                </p>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <Code2 className="w-4 h-4 text-teal-700" />
                  <span>solution_and_test.py (هيكل تنظيف CSV + اختبار assert)</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => downloadTextFile("solution_and_test.py", PYTHON_SOLUTION_TEST_CODE)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    تحميل .py
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopy("t2_py", PYTHON_SOLUTION_TEST_CODE)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 rounded-lg cursor-pointer"
                  >
                    {copiedKey === "t2_py" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedKey === "t2_py" ? "تم النسخ" : "نسخ"}
                  </button>
                </div>
              </div>
              <pre
                dir="ltr"
                className="p-4 bg-slate-900 text-slate-100 text-xs font-mono overflow-x-auto leading-relaxed max-h-96 overflow-y-auto"
              >
                <code>{PYTHON_SOLUTION_TEST_CODE}</code>
              </pre>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <h4 className="text-sm font-bold text-slate-900">
                باقات Fiverr ومنصات العمل الحر (Upwork / مستقل / خمسات)
              </h4>
              <div className="grid grid-cols-3 gap-2.5 text-xs">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                  <div className="font-bold text-slate-900">Basic · <span className="font-mono-num text-teal-700">$15</span></div>
                  <p className="text-slate-600 mt-1">سكربت قصير أو إصلاح خطأ + شرح مبسط</p>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                  <div className="font-bold text-slate-900">Standard · <span className="font-mono-num text-teal-700">$30</span></div>
                  <p className="text-slate-600 mt-1">تنظيف CSV/JSON/Excel + حسابات + اختبار</p>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                  <div className="font-bold text-slate-900">Premium · <span className="font-mono-num text-teal-700">$50</span></div>
                  <p className="text-slate-600 mt-1">أداة متكاملة + ملفات اختبار وتوثيق</p>
                </div>
              </div>

              <div className="p-3.5 bg-teal-50/70 border border-teal-200 rounded-lg space-y-2 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-teal-900">صيغة التقديم من 3 أسطر (Upwork / مستقل):</span>
                  <button
                    type="button"
                    onClick={() => handleCopy("t2_prop", pythonProposalTemplate)}
                    className="text-teal-800 font-semibold hover:underline cursor-pointer"
                  >
                    {copiedKey === "t2_prop" ? "تم النسخ" : "نسخ العرض"}
                  </button>
                </div>
                <pre className="text-slate-800 whitespace-pre-wrap font-sans leading-relaxed">
                  {pythonProposalTemplate}
                </pre>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-slate-900">نص الخدمة الجاهز للنسخ</h4>
                <button
                  type="button"
                  onClick={() => handleCopy("t2_ad", TRACK2_SERVICE_AD)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg cursor-pointer shrink-0"
                >
                  {copiedKey === "t2_ad" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedKey === "t2_ad" ? "تم النسخ" : "نسخ النص"}
                </button>
              </div>
              <pre className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 whitespace-pre-wrap font-sans leading-relaxed max-h-64 overflow-y-auto">
                {TRACK2_SERVICE_AD}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* TRACK 3: Social Media Post Packs & Digital Business Cards */}
      {activeTrack === "design" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6 space-y-5">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-teal-700 block">
                  المسار 3 · Photopea + Inkscape · هدف 5 باقات × $20 = $100
                </span>
                <h4 className="text-base font-bold text-slate-900">
                  خطوات إنتاج 10 تصاميم متناسقة في 60 دقيقة داخل Photopea
                </h4>
              </div>
              <ol className="space-y-2 text-xs text-slate-700 list-decimal pr-4 leading-relaxed">
                <li>
                  افتحي <span className="font-mono">photopea.com</span> ← <span className="font-mono">New Project</span> ← مقاس <span className="font-mono">1080 × 1350</span> بيكسل (Instagram Post).
                </li>
                <li>
                  بأداة المستطيل (<span className="font-mono">U</span>) ارسمي خلفية هادئة (مثلاً <span className="font-mono">#0F172A</span> أو <span className="font-mono">#F8FAFC</span>).
                </li>
                <li>
                  بأداة النص (<span className="font-mono">T</span>): عنوان رئيسي بالأعلى (<span className="font-mono">64px–72px</span>)، 3 نقاط مختصرة بالوسط (<span className="font-mono">36px</span>)، وشريط سفلي باسم المشروع ورقم التواصل.
                </li>
                <li>
                  احفظي الملف الأصلي <span className="font-mono">File &gt; Save as PSD</span> باسم <span className="font-mono">template_base.psd</span>.
                </li>
                <li>
                  لإنتاج 9 منشورات إضافية: افتحي <span className="font-mono">template_base.psd</span>، عدّلي طبقة النص، وصدّري <span className="font-mono">File &gt; Export as &gt; PNG</span> (<span className="font-mono">post_01.png .. post_10.png</span>).
                </li>
              </ol>

              <div className="flex flex-wrap gap-3 pt-1 text-xs">
                <a
                  href="https://www.photopea.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-teal-700 hover:underline"
                >
                  Photopea
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href="https://inkscape.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-teal-700 hover:underline"
                >
                  Inkscape (شعارات SVG)
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href="https://leonardo.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-teal-700 hover:underline"
                >
                  Leonardo AI
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-slate-900">
                  رسالة التواصل المباشر مع الصفحات المحلية (بعد تصميم عينة في 10 دقائق)
                </h4>
                <button
                  type="button"
                  onClick={() => handleCopy("t3_outreach", TRACK3_OUTREACH_MSG)}
                  className="text-xs font-semibold text-teal-700 hover:underline cursor-pointer"
                >
                  {copiedKey === "t3_outreach" ? "تم النسخ" : "نسخ الرسالة"}
                </button>
              </div>
              <pre className="p-3.5 bg-teal-50/70 border border-teal-200 rounded-lg text-xs text-slate-800 whitespace-pre-wrap font-sans leading-relaxed">
                {TRACK3_OUTREACH_MSG}
              </pre>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-sm font-bold text-slate-900">
                نص إعلان باقة الـ 10 منشورات ($20) على خمسات / Fiverr
              </h4>
              <button
                type="button"
                onClick={() => handleCopy("t3_ad", TRACK3_SERVICE_AD)}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg cursor-pointer shrink-0"
              >
                {copiedKey === "t3_ad" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedKey === "t3_ad" ? "تم النسخ" : "نسخ الإعلان"}
              </button>
            </div>
            <pre className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 whitespace-pre-wrap font-sans leading-relaxed">
              {TRACK3_SERVICE_AD}
            </pre>
          </div>
        </div>
      )}

      {/* 7-Day $100 Action Plan + 4-Week Learning-to-Profit Alignment */}
      {activeTrack === "roadmap" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Interactive $100 Weekly Target Calculator */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <h4 className="text-sm font-bold text-slate-900">
                حاسبة الوصول إلى هدف 100$ أسبوعياً (تكلفة ≤ 5$)
              </h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  { id: "web_direct" as const, label: "تخصيص موقع ($35)", orders: 3, price: 35 },
                  { id: "web_tpl" as const, label: "بيع قالب موقع ($19)", orders: 6, price: 19 },
                  { id: "python" as const, label: "سكربتات Python ($25)", orders: 4, price: 25 },
                  { id: "design" as const, label: "باقة 10 منشورات ($20)", orders: 5, price: 20 },
                ].map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setCalcTrack(preset.id);
                      setCalcOrders(preset.orders);
                      setCalcPrice(preset.price);
                    }}
                    className={`p-2.5 rounded-lg border text-right font-semibold cursor-pointer ${
                      calcTrack === preset.id
                        ? "bg-teal-50 border-teal-700 text-teal-900"
                        : "bg-slate-50 border-slate-200 text-slate-700"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-2.5 text-xs">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">عدد الطلبات</label>
                  <input
                    type="number"
                    min={1}
                    value={calcOrders}
                    onChange={(e) => setCalcOrders(Math.max(1, Number(e.target.value)))}
                    className="w-full px-2.5 py-2 font-mono-num bg-slate-50 border border-slate-300 rounded-lg"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 block">سعر الطلب ($)</label>
                  <input
                    type="number"
                    min={5}
                    value={calcPrice}
                    onChange={(e) => setCalcPrice(Math.max(1, Number(e.target.value)))}
                    className="w-full px-2.5 py-2 font-mono-num bg-slate-50 border border-slate-300 rounded-lg"
                  />
                </div>
                <div className="p-2.5 bg-teal-50 border border-teal-200 rounded-lg">
                  <div className="text-[11px] text-teal-800">الإجمالي الأسبوعي</div>
                  <div className="text-lg font-bold font-mono-num text-teal-900">${calcTotal}</div>
                </div>
              </div>
            </div>

            {/* 7-Day Execution Checklist */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-slate-900">
                  جدول التنفيذ خلال 7 أيام (الأيام 1–2 / 3–5 / 6–7)
                </h4>
                <span className="font-mono-num text-xs font-bold text-teal-700">
                  {checks.length}/{SEVEN_DAY_TASKS.length}
                </span>
              </div>

              <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
                {SEVEN_DAY_TASKS.map((task) => {
                  const done = checks.includes(task.id);
                  return (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() => toggleCheck(task.id)}
                      className={`w-full text-right p-3.5 flex items-start gap-2.5 text-xs cursor-pointer ${
                        done ? "bg-teal-50/50" : "hover:bg-slate-50"
                      }`}
                    >
                      {done ? (
                        <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <span className="font-bold text-teal-700 ml-1.5">{task.day}:</span>
                        <span className={done ? "text-slate-500 line-through" : "text-slate-800"}>
                          {task.text}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 4-Week Learning Linked Directly to Earning */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-slate-900">
                خطة التعلّم العملية الأسبوعية (ساعة واحدة يومياً مرتبطة مباشرة بالربح)
              </h4>
              <p className="text-xs text-slate-500">
                اربطي كل ساعة تعلّم بتطبيق يصب مباشرة في أحد المسارات الثلاثة أعلاه:
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              {[
                {
                  wk: "الأسبوع 1",
                  title: "Python العملي (MIT 6.0001)",
                  desc: "Lists, Dicts, Functions وقراءة csv/json + اختبارات assert لبيعها في المسار الثاني.",
                },
                {
                  wk: "الأسبوع 2",
                  title: "HTML / CSS / JS مع AI Studio",
                  desc: "تعديل CSS Variables والنماذج وربط الأزرار وبناء 3 قوالب (طبي، متجر، خدمات) للمسار الأول.",
                },
                {
                  wk: "الأسبوع 3",
                  title: "Photopea وInkscape",
                  desc: "إتقان Clipping Masks والطبقات والتصدير المتعدد لبناء مكتبة قوالب سريعة للمسار الثالث.",
                },
                {
                  wk: "الأسبوع 4",
                  title: "GitHub + Cloudflare + DeepWiki",
                  desc: "رفع المشاريع، فهم أي كود جاهز عبر deepwiki.com واختصار T و.patch والنشر السحابي السريع.",
                },
              ].map((item) => (
                <div key={item.wk} className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5">
                  <div className="font-bold text-teal-700">{item.wk}</div>
                  <div className="font-bold text-slate-900">{item.title}</div>
                  <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
