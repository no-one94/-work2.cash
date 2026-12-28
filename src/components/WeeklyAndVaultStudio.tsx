import React, { useEffect, useState } from "react";
import {
  CalendarCheck,
  CheckCircle2,
  Circle,
  Copy,
  Check,
  Download,
  FolderTree,
  Plus,
  ShieldAlert,
  Trash2,
} from "lucide-react";

const WEEKLY_BATCH_KEY = "saedni_weekly_batch_v1";
const WEEKLY_RETRO_KEY = "saedni_weekly_retro_v1";
const VAULT_CARDS_KEY = "saedni_vault_cards_v1";
const VAULT_CHECKS_KEY = "saedni_vault_checks_v1";

interface WeeklyPostDraft {
  dayIndex: number;
  angle: string;
  hook: string;
  body: string;
  cta: string;
  visualReady: boolean;
  published: boolean;
}

interface WeeklyRetro {
  topPost: string;
  topQuestion: string;
}

interface VaultQuickCard {
  id: string;
  name: string;
  location: string;
  whenToUse: string;
  caution: string;
}

const DEFAULT_WEEKLY_POSTS: WeeklyPostDraft[] = [
  {
    dayIndex: 1,
    angle: "مشكلة وحل (1/2)",
    hook: "",
    body: "",
    cta: "",
    visualReady: false,
    published: false,
  },
  {
    dayIndex: 2,
    angle: "مشكلة وحل (2/2)",
    hook: "",
    body: "",
    cta: "",
    visualReady: false,
    published: false,
  },
  {
    dayIndex: 3,
    angle: "آلية عمل / مقارنة (1/2)",
    hook: "",
    body: "",
    cta: "",
    visualReady: false,
    published: false,
  },
  {
    dayIndex: 4,
    angle: "مثال تطبيقي عملي (2/2)",
    hook: "",
    body: "",
    cta: "",
    visualReady: false,
    published: false,
  },
  {
    dayIndex: 5,
    angle: "سؤال شائع / إزالة مخاوف (1/2)",
    hook: "",
    body: "",
    cta: "",
    visualReady: false,
    published: false,
  },
  {
    dayIndex: 6,
    angle: "توضيح مهم / شفافية (2/2)",
    hook: "",
    body: "",
    cta: "",
    visualReady: false,
    published: false,
  },
  {
    dayIndex: 7,
    angle: "عرض خدمة / منتج مباشر",
    hook: "",
    body: "",
    cta: "",
    visualReady: false,
    published: false,
  },
];

const DEFAULT_VAULT_CARDS: VaultQuickCard[] = [
  {
    id: "vc_1",
    name: "خادم التخزين والـ API المستقل (SQLite)",
    location: "C:\\WorkVault\\04_Scripts_And_APIs\\self_hosted_storage_api",
    whenToUse: "عند الحاجة لرفع وإدارة ملفات مشروع جديد دون قيود فوترة خارجية",
    caution: "لا ترفعي ملف .env إلى مستودع عام، وخذي نسخة من storage.db قبل التعديل",
  },
];

const WORKSPACE_MKDIR_PS = `mkdir C:\\WorkVault\\01_Notes_And_Ideas
mkdir C:\\WorkVault\\02_Active_Projects
mkdir C:\\WorkVault\\03_Templates_And_Design\\source_psd_xcf
mkdir C:\\WorkVault\\03_Templates_And_Design\\source_svg
mkdir C:\\WorkVault\\03_Templates_And_Design\\exports_ready
mkdir C:\\WorkVault\\04_Scripts_And_APIs
mkdir C:\\WorkVault\\05_Backups_Archive`;

function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const WeeklyProductionStudio: React.FC = () => {
  const [posts, setPosts] = useState<WeeklyPostDraft[]>(() =>
    loadStorage<WeeklyPostDraft[]>(WEEKLY_BATCH_KEY, DEFAULT_WEEKLY_POSTS)
  );
  const [retro, setRetro] = useState<WeeklyRetro>(() =>
    loadStorage<WeeklyRetro>(WEEKLY_RETRO_KEY, { topPost: "", topQuestion: "" })
  );
  const [sessionChecks, setSessionChecks] = useState<string[]>(() =>
    loadStorage<string[]>(`${WEEKLY_BATCH_KEY}_sessions`, [])
  );
  const [minimalMode, setMinimalMode] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(WEEKLY_BATCH_KEY, JSON.stringify(posts));
      localStorage.setItem(WEEKLY_RETRO_KEY, JSON.stringify(retro));
      localStorage.setItem(`${WEEKLY_BATCH_KEY}_sessions`, JSON.stringify(sessionChecks));
    } catch {
      // ignore
    }
  }, [posts, retro, sessionChecks]);

  const updatePost = (dayIndex: number, patch: Partial<WeeklyPostDraft>) => {
    setPosts((prev) => prev.map((p) => (p.dayIndex === dayIndex ? { ...p, ...patch } : p)));
  };

  const toggleSession = (id: string) => {
    setSessionChecks((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const visiblePosts = minimalMode
    ? posts.filter((p) => p.dayIndex === 1 || p.dayIndex === 4 || p.dayIndex === 7)
    : posts;

  const publishedCount = posts.filter((p) => p.published).length;

  return (
    <div className="space-y-6">
      {/* 4 Weekly Sessions Checklist */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-slate-900">
              الجلسات الأربع للإنتاج الأسبوعي المتكرر (الدفعات تهزم الارتجال)
            </h3>
            <p className="text-xs text-slate-500">
              أنجزي 7 مواد (أو 3 مواد في الأسابيع المزدحمة) عبر 4 جلسات محددة دون تفكير عشوائي يومي.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMinimalMode((v) => !v)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                minimalMode
                  ? "bg-amber-50 border-amber-300 text-amber-900"
                  : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
              }`}
            >
              {minimalMode ? "وضع الحد الأدنى (3 مواد) مفعّل" : "تبديل لوضع الانشغال (3 مواد)"}
            </button>
            <span className="font-mono-num text-xs font-bold text-teal-700">
              نُشر {publishedCount}/7
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            {
              id: "ws_1",
              title: "الجلسة 1 (45–60 د): زاوية الأسبوع والمسودات",
              desc: "اختاري 7 موضوعات (2 مشكلة، 2 آلية/مقارنة، 2 سؤال شائع، 1 عرض مباشر) واكتبي Hook + Body + CTA.",
            },
            {
              id: "ws_2",
              title: "الجلسة 2 (60–90 د): القوالب البصرية الجاهزة",
              desc: "افتحي source_psd_xcf أو source_svg، غيّري النصوص مع الحفاظ على الهوامش وصدّري لـ exports_ready/.",
            },
            {
              id: "ws_3",
              title: "الجلسة 3 (30–45 د): تجهيز النشر واختبار الروابط",
              desc: "اربطي كل تصميم بنص المنشور والرابط، واضغطي على كل رابط بنفسكِ للتأكد أنه يفتح دون أخطاء.",
            },
            {
              id: "ws_4",
              title: "الجلسة 4 (20–30 د): المتابعة وتحديث الأسبوع القادم",
              desc: "ردي على التعليقات ووجّهي المهتمين للخطوة التالية، وسجّلي أفضل منشور وأكثر سؤال تكرر.",
            },
          ].map((sess) => {
            const done = sessionChecks.includes(sess.id);
            return (
              <button
                key={sess.id}
                type="button"
                onClick={() => toggleSession(sess.id)}
                className={`text-right p-4 rounded-lg border flex items-start gap-2.5 transition-colors cursor-pointer ${
                  done ? "bg-teal-50/50 border-teal-200" : "bg-slate-50 border-slate-200 hover:bg-slate-100/70"
                }`}
              >
                {done ? (
                  <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                )}
                <div className="space-y-0.5">
                  <div className="text-xs font-bold text-slate-900">{sess.title}</div>
                  <p className="text-xs text-slate-600 leading-relaxed">{sess.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Weekly Batch Planner */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <CalendarCheck className="w-4 h-4 text-teal-700" />
            <span>مخطط دفعة الأسبوع ({minimalMode ? "3 مواد أساسية" : "7 مواد متوازنة"})</span>
          </div>
          <span className="text-xs text-slate-500">يُحفظ تلقائياً</span>
        </div>

        <div className="space-y-3">
          {visiblePosts.map((post) => (
            <div
              key={post.dayIndex}
              className="border border-slate-200 rounded-lg p-4 space-y-3 bg-slate-50/50"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-mono-num font-bold text-white bg-slate-900 px-2 py-0.5 rounded">
                    يوم {post.dayIndex}
                  </span>
                  <span className="font-bold text-teal-800">{post.angle}</span>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <label className="inline-flex items-center gap-1.5 cursor-pointer text-slate-700">
                    <input
                      type="checkbox"
                      checked={post.visualReady}
                      onChange={(e) =>
                        updatePost(post.dayIndex, { visualReady: e.target.checked })
                      }
                      className="accent-teal-700"
                    />
                    تصميم جاهز (exports_ready)
                  </label>
                  <label className="inline-flex items-center gap-1.5 cursor-pointer text-slate-700">
                    <input
                      type="checkbox"
                      checked={post.published}
                      onChange={(e) => updatePost(post.dayIndex, { published: e.target.checked })}
                      className="accent-teal-700"
                    />
                    نُشر وفُحص الرابط
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                <input
                  type="text"
                  value={post.hook}
                  onChange={(e) => updatePost(post.dayIndex, { hook: e.target.value })}
                  placeholder="Hook: سطر البداية الجاذب"
                  className="px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
                <input
                  type="text"
                  value={post.body}
                  onChange={(e) => updatePost(post.dayIndex, { body: e.target.value })}
                  placeholder="Body: ملخص الفكرة أو الخطوات (3–6 جمل)"
                  className="px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
                <input
                  type="text"
                  value={post.cta}
                  onChange={(e) => updatePost(post.dayIndex, { cta: e.target.value })}
                  placeholder="CTA: الخطوة التالية والرابط"
                  className="px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
              </div>
            </div>
          ))}
        </div>

        {/* End-of-week Retro */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-3 border-t border-slate-200 text-xs">
          <div className="space-y-1">
            <label className="font-bold text-slate-800 block">
              نهاية الأسبوع: أكثر منشور حقق حفظاً/رسائل/نقرات
            </label>
            <input
              type="text"
              value={retro.topPost}
              onChange={(e) => setRetro({ ...retro, topPost: e.target.value })}
              placeholder="اكتبيه ليكون نقطة البداية للأسبوع القادم..."
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>
          <div className="space-y-1">
            <label className="font-bold text-slate-800 block">
              أكثر سؤال تكرر من الجمهور هذا الأسبوع
            </label>
            <input
              type="text"
              value={retro.topQuestion}
              onChange={(e) => setRetro({ ...retro, topQuestion: e.target.value })}
              placeholder="حوّليه إلى منشور يوم 5 و6 في الأسبوع التالي..."
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export const KnowledgeVaultStudio: React.FC = () => {
  const [cards, setCards] = useState<VaultQuickCard[]>(() =>
    loadStorage<VaultQuickCard[]>(VAULT_CARDS_KEY, DEFAULT_VAULT_CARDS)
  );
  const [vaultChecks, setVaultChecks] = useState<string[]>(() =>
    loadStorage<string[]>(VAULT_CHECKS_KEY, [])
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [newName, setNewName] = useState("");
  const [newLocation, setNewLocation] = useState("");
  const [newWhen, setNewWhen] = useState("");
  const [newCaution, setNewCaution] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(VAULT_CARDS_KEY, JSON.stringify(cards));
      localStorage.setItem(VAULT_CHECKS_KEY, JSON.stringify(vaultChecks));
    } catch {
      // ignore
    }
  }, [cards, vaultChecks]);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore
    }
  };

  const handleAddCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newLocation.trim()) return;
    setCards((prev) => [
      {
        id: `vc_${Date.now()}`,
        name: newName.trim(),
        location: newLocation.trim(),
        whenToUse: newWhen.trim() || "عند الحاجة أثناء التنفيذ",
        caution: newCaution.trim() || "احفظي نسخة احتياطية قبل التعديل",
      },
      ...prev,
    ]);
    setNewName("");
    setNewLocation("");
    setNewWhen("");
    setNewCaution("");
  };

  const handleExportWorkspaceBackup = () => {
    const dump: Record<string, unknown> = {
      exportedAt: new Date().toISOString(),
      app: "saedni-workspace-backup",
      data: {},
    };
    const dataObj: Record<string, unknown> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith("saedni_")) {
        const raw = localStorage.getItem(k);
        try {
          dataObj[k] = raw ? JSON.parse(raw) : null;
        } catch {
          dataObj[k] = raw;
        }
      }
    }
    dump.data = dataObj;

    const blob = new Blob([JSON.stringify(dump, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const datePart = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `saedni_vault_backup_${datePart}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Phase 1 & 3 & 4: Folder Tree + 3-Step Backup Routine + Export Button */}
      <div className="lg:col-span-6 space-y-5">
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <FolderTree className="w-4 h-4 text-teal-700" />
              <span>المرحلة 1: شجرة المجلدات الموحدة (Master Workspace)</span>
            </div>
            <button
              type="button"
              onClick={() => handleCopy("mkdir_ps", WORKSPACE_MKDIR_PS)}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 rounded-lg cursor-pointer"
            >
              {copiedKey === "mkdir_ps" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedKey === "mkdir_ps" ? "تم النسخ" : "نسخ أوامر الإنشاء"}
            </button>
          </div>

          <pre dir="ltr" className="p-3.5 bg-slate-900 text-slate-100 rounded-lg text-xs font-mono overflow-x-auto leading-relaxed">
{`C:\\WorkVault
├── 01_Notes_And_Ideas        # أدوات، كورسات، عروض، مراجع
├── 02_Active_Projects        # لكل مشروع: docs / assets / code_or_data / backups
├── 03_Templates_And_Design   # source_psd_xcf / source_svg / exports_ready
├── 04_Scripts_And_APIs       # Python / Node.js / SQLite (بدون رفع الأسرار)
└── 05_Backups_Archive        # نسخ مؤرخة backup_YYYY-MM-DD`}
          </pre>
        </div>

        {/* Phase 3 & 4: 3-Step Backup Routine + Digital Hygiene */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-sm font-bold text-slate-900">
                المرحلة 3 و4: روتين النسخ الاحتياطي والنظافة الرقمية
              </h4>
              <p className="text-xs text-slate-500">
                صدّري نسخة احتياطية فورية لكل خططكِ وملاحظاتكِ في هذا التطبيق بنقرة واحدة.
              </p>
            </div>
            <button
              type="button"
              onClick={handleExportWorkspaceBackup}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-teal-700 text-white text-xs font-semibold rounded-lg hover:bg-teal-800 transition-colors cursor-pointer shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              تصدير نسخة JSON مؤرخة
            </button>
          </div>

          <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
            {[
              {
                id: "bk_1",
                text: "قبل أي تعديل كبير: حفظ نسخة من قاعدة البيانات (storage.db) أو المجلد قبل تشغيل أي سكربت",
              },
              {
                id: "bk_2",
                text: "نسخ احتياطي أسبوعي: تجميع المشاريع النشطة والقواعد في مجلد مؤرخ (backup_YYYY-MM-DD)",
              },
              {
                id: "bk_3",
                text: "تعدد أماكن الحفظ: نسخة على قرص الجهاز + نسخة على USB أو تخزين سحابي موثوق + اختبار استعادة شهري",
              },
              {
                id: "bk_4",
                text: "تسمية واضحة وفصل الأسرار: تجنب الأسماء المبهمة مثل «نهائي1» وعدم وضع API Keys أو .env في مستودع عام",
              },
            ].map((chk) => {
              const done = vaultChecks.includes(chk.id);
              return (
                <button
                  key={chk.id}
                  type="button"
                  onClick={() =>
                    setVaultChecks((prev) =>
                      prev.includes(chk.id) ? prev.filter((x) => x !== chk.id) : [...prev, chk.id]
                    )
                  }
                  className={`w-full text-right p-3.5 flex items-start gap-2.5 text-xs cursor-pointer ${
                    done ? "bg-teal-50/50" : "hover:bg-slate-50"
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  )}
                  <span className={done ? "text-slate-500 line-through" : "text-slate-800"}>
                    {chk.text}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Phase 2: 4-Field Quick Documentation Cards */}
      <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="space-y-1">
          <h3 className="text-base font-bold text-slate-900">
            المرحلة 2: بطاقات التوثيق السريع (4 حقول لكل أداة أو رابط أو كود)
          </h3>
          <p className="text-xs text-slate-500">
            بدلاً من حفظ الروابط والأكواد عشوائياً، احفظي كل عنصر بسياقه وقيوده هنا.
          </p>
        </div>

        <form
          onSubmit={handleAddCard}
          className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs"
        >
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="1. الاسم والعنوان"
            className="px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
          />
          <input
            type="text"
            value={newLocation}
            onChange={(e) => setNewLocation(e.target.value)}
            placeholder="2. الرابط أو المسار على الجهاز"
            className="px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
          />
          <input
            type="text"
            value={newWhen}
            onChange={(e) => setNewWhen(e.target.value)}
            placeholder="3. متى أستخدمه؟"
            className="px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
          />
          <input
            type="text"
            value={newCaution}
            onChange={(e) => setNewCaution(e.target.value)}
            placeholder="4. تنبيه أو قيد مهم"
            className="px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
          />
          <button
            type="submit"
            className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-slate-900 text-white font-semibold rounded-lg hover:bg-slate-800 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            حفظ بطاقة التوثيق في الأرشيف
          </button>
        </form>

        <div className="divide-y divide-slate-200">
          {cards.map((c) => (
            <div key={c.id} className="py-3.5 first:pt-0 last:pb-0 space-y-1.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-slate-900 text-sm">{c.name}</span>
                <button
                  type="button"
                  onClick={() => setCards((prev) => prev.filter((x) => x.id !== c.id))}
                  aria-label="حذف"
                  className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <div dir="ltr" className="text-right font-mono text-[11px] text-teal-800 break-all">
                {c.location}
              </div>
              <p className="text-slate-700">
                <span className="font-semibold">متى يُستخدم: </span>
                {c.whenToUse}
              </p>
              <div className="flex items-start gap-1.5 p-2 bg-amber-50 border border-amber-200 rounded text-[11px] text-amber-900">
                <ShieldAlert className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-700" />
                <span>{c.caution}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
