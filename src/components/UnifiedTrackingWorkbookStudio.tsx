import React, { useState } from "react";
import {
  BookMarked,
  Check,
  CheckCircle2,
  ClipboardList,
  Copy,
  Download,
  Plus,
  Trash2,
  Users,
  Wallet,
} from "lucide-react";
import { useDebouncedLocalStorage } from "../utils/debouncedStorage";

const WORKBOOK_WEEKLY_KEY = "saedni_wb_weekly_v1";
const WORKBOOK_FINANCE_KEY = "saedni_wb_finance_v1";
const WORKBOOK_CLIENTS_KEY = "saedni_wb_clients_v1";
const WORKBOOK_VAULT_KEY = "saedni_wb_vault_v1";

type WorkbookTab = "weekly" | "finance" | "clients" | "vault";

export interface WeeklyTaskRow {
  id: string;
  weekDate: string;
  axis: "بناء/تطوير" | "محتوى/تسويق" | "عملاء/بيع" | "تعلّم/مهارة" | "أرشفة/نسخ احتياطي";
  task: string;
  estimatedMinutes: number;
  priority: "عالية" | "متوسطة" | "منخفضة";
  status: "لم تبدأ" | "قيد التنفيذ" | "مكتملة" | "مؤجلة";
  note: string;
}

export interface FinanceLogRow {
  id: string;
  date: string;
  type: "إيراد/دخل" | "مصروف/تكلفة";
  project: string;
  description: string;
  amount: number;
  currency: "USD" | "JOD" | "EUR" | "SAR";
  status: "مقبوض/مدفوع" | "مستحق بانتظار التحصيل" | "مؤجل";
  notes: string;
}

export interface ClientPipelineRow {
  id: string;
  contactDate: string;
  clientName: string;
  requestedService: string;
  agreedValue: number;
  upfrontStatus: string;
  stage:
    | "استفسار جديد"
    | "تم إرسال العرض"
    | "قيد التنفيذ"
    | "معاينة وتعديلات"
    | "مُسلّم ومُغلق";
  deliveryDate: string;
  notes: string;
}

export interface VaultLearningRow {
  id: string;
  date: string;
  type: "نسخ احتياطي" | "كورس أو مهارة" | "أداة جديدة";
  item: string;
  locationOrUrl: string;
  appliedSummary: string;
  nextStep: string;
}

const DEFAULT_WEEKLY_ROWS: WeeklyTaskRow[] = [
  {
    id: "wt_1",
    weekDate: "W1 (2026-12-14)",
    axis: "محتوى/تسويق",
    task: "تجهيز 3 قوالب منشورات في Photopea وحفظها بصيغة PSD + PNG",
    estimatedMinutes: 90,
    priority: "عالية",
    status: "قيد التنفيذ",
    note: "تم تجهيز القالب الأول وتبقى قالبان",
  },
  {
    id: "wt_2",
    weekDate: "W1 (2026-12-14)",
    axis: "عملاء/بيع",
    task: "مراجعة رسائل الاستفسار وإرسال ملخص الاتفاق المختصر (6 بنود)",
    estimatedMinutes: 45,
    priority: "عالية",
    status: "لم تبدأ",
    note: "",
  },
  {
    id: "wt_3",
    weekDate: "W1 (2026-12-14)",
    axis: "أرشفة/نسخ احتياطي",
    task: "نسخ احتياطي لمجلد المشاريع وقواعد SQLite إلى Google Drive",
    estimatedMinutes: 20,
    priority: "متوسطة",
    status: "لم تبدأ",
    note: "",
  },
];

const DEFAULT_FINANCE_ROWS: FinanceLogRow[] = [
  {
    id: "fn_1",
    date: "2026-12-14",
    type: "إيراد/دخل",
    project: "باقة بطاقة رقمية + منشورات",
    description: "الدفعة الأولى (50%) لتجهيز صفحة العرض والبطاقة",
    amount: 30,
    currency: "USD",
    status: "مقبوض/مدفوع",
    notes: "تحويل مباشر — مرجع #104",
  },
  {
    id: "fn_2",
    date: "2026-12-15",
    type: "مصروف/تكلفة",
    project: "بنية الاستضافة",
    description: "شراء أو تجديد نطاق سنوي لمشروع العرض",
    amount: 10,
    currency: "USD",
    status: "مقبوض/مدفوع",
    notes: "تكلفة تشغيلية أساسية",
  },
];

const DEFAULT_CLIENTS_ROWS: ClientPipelineRow[] = [
  {
    id: "cp_1",
    contactDate: "2026-12-13",
    clientName: "مكتب الاستشارات الهندسية",
    requestedService: "صفحة عرض خدمات + نموذج تواصل",
    agreedValue: 60,
    upfrontStatus: "تم استلام $30 (50%)",
    stage: "قيد التنفيذ",
    deliveryDate: "2026-12-18",
    notes: "تم اعتماد الألوان؛ بانتظار إرسال الشعار النهائي",
  },
];

const DEFAULT_VAULT_ROWS: VaultLearningRow[] = [
  {
    id: "vl_1",
    date: "2026-12-13",
    type: "نسخ احتياطي",
    item: "نسخة WorkVault الأسبوعية + storage.db",
    locationOrUrl: "C:\\WorkVault\\06_Backups\\2026-12-13",
    appliedSummary: "تشغيل سكربت backup.js وضغط المجلد وحفظ نسخة ثانية سحابياً",
    nextStep: "مراجعة تاريخ النسخة القادمة يوم الجمعة",
  },
  {
    id: "vl_2",
    date: "2026-12-14",
    type: "كورس أو مهارة",
    item: "MIT 6.100L + DeepWiki",
    locationOrUrl: "https://ocw.mit.edu",
    appliedSummary: "قراءة هيكل مستودع مفتوح وتطبيق سكربت فحص الروابط",
    nextStep: "تعميم الفحص على صفحة العرض الحالية",
  },
];

function escapeCsvCell(val: string | number): string {
  const s = String(val ?? "").replace(/"/g, '""');
  return `"${s}"`;
}

export const UnifiedTrackingWorkbookStudio: React.FC = () => {
  const [activeTab, setActiveTab] = useState<WorkbookTab>("weekly");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [weeklyRows, setWeeklyRows] = useDebouncedLocalStorage<WeeklyTaskRow[]>(
    WORKBOOK_WEEKLY_KEY,
    DEFAULT_WEEKLY_ROWS
  );
  const [financeRows, setFinanceRows] = useDebouncedLocalStorage<FinanceLogRow[]>(
    WORKBOOK_FINANCE_KEY,
    DEFAULT_FINANCE_ROWS
  );
  const [clientRows, setClientRows] = useDebouncedLocalStorage<ClientPipelineRow[]>(
    WORKBOOK_CLIENTS_KEY,
    DEFAULT_CLIENTS_ROWS
  );
  const [vaultRows, setVaultRows] = useDebouncedLocalStorage<VaultLearningRow[]>(
    WORKBOOK_VAULT_KEY,
    DEFAULT_VAULT_ROWS
  );

  const [weeklyFilter, setWeeklyFilter] = useState<string>("الكل");

  // Weekly form
  const [wDate, setWDate] = useState("W1 (2026-12-14)");
  const [wAxis, setWAxis] = useState<WeeklyTaskRow["axis"]>("بناء/تطوير");
  const [wTask, setWTask] = useState("");
  const [wMinutes, setWMinutes] = useState("60");
  const [wPriority, setWPriority] = useState<WeeklyTaskRow["priority"]>("عالية");
  const [wNote, setWNote] = useState("");

  // Finance form
  const [fDate, setFDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [fType, setFType] = useState<FinanceLogRow["type"]>("إيراد/دخل");
  const [fProject, setFProject] = useState("");
  const [fDesc, setFDesc] = useState("");
  const [fAmount, setFAmount] = useState("25");
  const [fCurrency, setFCurrency] = useState<FinanceLogRow["currency"]>("USD");
  const [fStatus, setFStatus] = useState<FinanceLogRow["status"]>("مقبوض/مدفوع");
  const [fNotes, setFNotes] = useState("");

  // Clients form
  const [cContact, setCContact] = useState(() => new Date().toISOString().slice(0, 10));
  const [cName, setCName] = useState("");
  const [cService, setCService] = useState("");
  const [cValue, setCValue] = useState("55");
  const [cUpfront, setCUpfront] = useState("لم تُستلم بعد");
  const [cStage, setCStage] = useState<ClientPipelineRow["stage"]>("استفسار جديد");
  const [cDelivery, setCDelivery] = useState("");
  const [cNotes, setCNotes] = useState("");

  // Vault & Learning form
  const [vDate, setVDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [vType, setVType] = useState<VaultLearningRow["type"]>("نسخ احتياطي");
  const [vItem, setVItem] = useState("");
  const [vLoc, setVLoc] = useState("");
  const [vSummary, setVSummary] = useState("");
  const [vNext, setVNext] = useState("");

  const handleAddWeekly = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wTask.trim()) return;
    setWeeklyRows((prev) => [
      {
        id: `wt_${Date.now()}`,
        weekDate: wDate.trim() || "W1",
        axis: wAxis,
        task: wTask.trim(),
        estimatedMinutes: Math.max(5, Number(wMinutes) || 30),
        priority: wPriority,
        status: "لم تبدأ",
        note: wNote.trim(),
      },
      ...prev,
    ]);
    setWTask("");
    setWNote("");
  };

  const handleAddFinance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fProject.trim() || !fDesc.trim()) return;
    setFinanceRows((prev) => [
      {
        id: `fn_${Date.now()}`,
        date: fDate || new Date().toISOString().slice(0, 10),
        type: fType,
        project: fProject.trim(),
        description: fDesc.trim(),
        amount: Math.max(0, Number(fAmount) || 0),
        currency: fCurrency,
        status: fStatus,
        notes: fNotes.trim(),
      },
      ...prev,
    ]);
    setFProject("");
    setFDesc("");
    setFNotes("");
  };

  const handleAddClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cName.trim() || !cService.trim()) return;
    setClientRows((prev) => [
      {
        id: `cp_${Date.now()}`,
        contactDate: cContact || new Date().toISOString().slice(0, 10),
        clientName: cName.trim(),
        requestedService: cService.trim(),
        agreedValue: Math.max(0, Number(cValue) || 0),
        upfrontStatus: cUpfront.trim() || "لم تُستلم بعد",
        stage: cStage,
        deliveryDate: cDelivery.trim() || "يُحدد عند التأكيد",
        notes: cNotes.trim(),
      },
      ...prev,
    ]);
    setCName("");
    setCService("");
    setCNotes("");
  };

  const handleAddVault = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vItem.trim() || !vSummary.trim()) return;
    setVaultRows((prev) => [
      {
        id: `vl_${Date.now()}`,
        date: vDate || new Date().toISOString().slice(0, 10),
        type: vType,
        item: vItem.trim(),
        locationOrUrl: vLoc.trim() || "محلي",
        appliedSummary: vSummary.trim(),
        nextStep: vNext.trim() || "مراجعة قادمة",
      },
      ...prev,
    ]);
    setVItem("");
    setVLoc("");
    setVSummary("");
    setVNext("");
  };

  const buildCsvForActiveTab = (): { filename: string; content: string } => {
    if (activeTab === "weekly") {
      const headers = [
        "الأسبوع / التاريخ",
        "المحور",
        "المهمة المحددة",
        "المدة المقدرة (دقيقة)",
        "الأولوية",
        "الحالة",
        "ملاحظة الإنجاز / العائق",
      ];
      const lines = weeklyRows.map((r) =>
        [
          r.weekDate,
          r.axis,
          r.task,
          r.estimatedMinutes,
          r.priority,
          r.status,
          r.note,
        ]
          .map(escapeCsvCell)
          .join(",")
      );
      return {
        filename: "Weekly_Tasks.csv",
        content: "\uFEFF" + [headers.map(escapeCsvCell).join(","), ...lines].join("\n"),
      };
    }

    if (activeTab === "finance") {
      const headers = [
        "التاريخ",
        "النوع",
        "المسار أو المشروع",
        "البند / الوصف",
        "المبلغ",
        "العملة",
        "الحالة المالية",
        "ملاحظات",
      ];
      const lines = financeRows.map((r) =>
        [
          r.date,
          r.type,
          r.project,
          r.description,
          r.amount,
          r.currency,
          r.status,
          r.notes,
        ]
          .map(escapeCsvCell)
          .join(",")
      );
      return {
        filename: "Finance_Log.csv",
        content: "\uFEFF" + [headers.map(escapeCsvCell).join(","), ...lines].join("\n"),
      };
    }

    if (activeTab === "clients") {
      const headers = [
        "تاريخ التواصل",
        "اسم العميل / الحساب",
        "الخدمة أو المنتج المطلوب",
        "القيمة المتفق عليها ($)",
        "الدفعة الأولى",
        "مرحلة العمل",
        "موعد التسليم المتفق عليه",
        "ملاحظات وتعديلات",
      ];
      const lines = clientRows.map((r) =>
        [
          r.contactDate,
          r.clientName,
          r.requestedService,
          r.agreedValue,
          r.upfrontStatus,
          r.stage,
          r.deliveryDate,
          r.notes,
        ]
          .map(escapeCsvCell)
          .join(",")
      );
      return {
        filename: "Clients_Pipeline.csv",
        content: "\uFEFF" + [headers.map(escapeCsvCell).join(","), ...lines].join("\n"),
      };
    }

    const headers = [
      "التاريخ",
      "النوع",
      "العنصر",
      "المكان أو الرابط",
      "الملخص التطبيقي",
      "الخطوة التالية",
    ];
    const lines = vaultRows.map((r) =>
      [r.date, r.type, r.item, r.locationOrUrl, r.appliedSummary, r.nextStep]
        .map(escapeCsvCell)
        .join(",")
    );
    return {
      filename: "Vault_And_Learning.csv",
      content: "\uFEFF" + [headers.map(escapeCsvCell).join(","), ...lines].join("\n"),
    };
  };

  const handleDownloadCsv = () => {
    const { filename, content } = buildCsvForActiveTab();
    const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopyMarkdownWorkbook = async () => {
    const md = [
      "### 1. متابعة المهام الأسبوعية (Weekly_Tasks)",
      "| الأسبوع / التاريخ | المحور | المهمة | المدة (د) | الأولوية | الحالة | ملاحظة |",
      "| --- | --- | --- | --- | --- | --- | --- |",
      ...weeklyRows.map(
        (r) =>
          `| ${r.weekDate} | ${r.axis} | ${r.task} | ${r.estimatedMinutes} | ${r.priority} | ${r.status} | ${r.note || "-"} |`
      ),
      "",
      "### 2. السجل المالي (Finance_Log)",
      "| التاريخ | النوع | المشروع | البند | المبلغ | العملة | الحالة | ملاحظات |",
      "| --- | --- | --- | --- | --- | --- | --- | --- |",
      ...financeRows.map(
        (r) =>
          `| ${r.date} | ${r.type} | ${r.project} | ${r.description} | ${r.amount} | ${r.currency} | ${r.status} | ${r.notes || "-"} |`
      ),
      "",
      "### 3. سجل العملاء والطلبات (Clients_Pipeline)",
      "| التواصل | العميل | المطلوب | القيمة | الدفعة الأولى | المرحلة | التسليم | ملاحظات |",
      "| --- | --- | --- | --- | --- | --- | --- | --- |",
      ...clientRows.map(
        (r) =>
          `| ${r.contactDate} | ${r.clientName} | ${r.requestedService} | $${r.agreedValue} | ${r.upfrontStatus} | ${r.stage} | ${r.deliveryDate} | ${r.notes || "-"} |`
      ),
      "",
      "### 4. سجل النسخ الاحتياطي والتعلّم (Vault_And_Learning)",
      "| التاريخ | النوع | العنصر | المكان/الرابط | الملخص التطبيقي | الخطوة التالية |",
      "| --- | --- | --- | --- | --- | --- |",
      ...vaultRows.map(
        (r) =>
          `| ${r.date} | ${r.type} | ${r.item} | ${r.locationOrUrl} | ${r.appliedSummary} | ${r.nextStep} |`
      ),
    ].join("\n");

    try {
      await navigator.clipboard.writeText(md);
      setCopiedId("md_all");
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore
    }
  };

  // Finance summaries (grouped for USD primary + note for multi-currency)
  const usdIncome = Math.round(
    financeRows
      .filter((r) => r.type === "إيراد/دخل" && r.currency === "USD" && r.status === "مقبوض/مدفوع")
      .reduce((s, r) => s + r.amount, 0) * 100
  ) / 100;
  const usdExpenses = Math.round(
    financeRows
      .filter((r) => r.type === "مصروف/تكلفة" && r.currency === "USD" && r.status === "مقبوض/مدفوع")
      .reduce((s, r) => s + r.amount, 0) * 100
  ) / 100;
  const usdPending = Math.round(
    financeRows
      .filter((r) => r.type === "إيراد/دخل" && r.currency === "USD" && r.status === "مستحق بانتظار التحصيل")
      .reduce((s, r) => s + r.amount, 0) * 100
  ) / 100;
  const usdNet = Math.round((usdIncome - usdExpenses) * 100) / 100;

  const filteredWeekly = weeklyRows.filter(
    (r) => weeklyFilter === "الكل" || r.status === weeklyFilter
  );
  const completedWeeklyCount = weeklyRows.filter((r) => r.status === "مكتملة").length;

  return (
    <div className="space-y-6">
      {/* Header & 4-Tab Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-bold text-teal-700 block">
              سادساً · ورقة المتابعة الموحدة (4 ألسنة عملية)
            </span>
            <h3 className="text-base md:text-lg font-bold text-slate-900">
              دفتر المتابعة الأسبوعية والمالية والعملاء والنسخ الاحتياطي
            </h3>
            <p className="text-xs text-slate-600">
              يمكنكِ التشغيل المباشر هنا مع الحفظ التلقائي أو تصدير أي لسان كملف CSV لفتحه في Excel / Google Sheets أو نسخه كـ Markdown.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleDownloadCsv}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              تصدير اللسان CSV
            </button>
            <button
              type="button"
              onClick={handleCopyMarkdownWorkbook}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedId === "md_all" ? (
                <Check className="w-3.5 h-3.5 text-teal-700" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              {copiedId === "md_all" ? "تم نسخ الـ 4 ألسنة" : "نسخ الكل Markdown"}
            </button>
          </div>
        </div>

        {/* 4 Tabs Selector */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setActiveTab("weekly")}
            className={`p-3 rounded-lg border text-right transition-colors cursor-pointer ${
              activeTab === "weekly"
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100"
            }`}
          >
            <div className="flex items-center justify-between gap-2 text-xs font-bold">
              <span className="flex items-center gap-1.5">
                <ClipboardList className="w-3.5 h-3.5" />
                1. المهام الأسبوعية
              </span>
              <span className="font-mono-num opacity-80">
                {completedWeeklyCount}/{weeklyRows.length}
              </span>
            </div>
            <div className="text-[11px] opacity-75 mt-0.5 font-mono">Weekly_Tasks (7 أعمدة)</div>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("finance")}
            className={`p-3 rounded-lg border text-right transition-colors cursor-pointer ${
              activeTab === "finance"
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100"
            }`}
          >
            <div className="flex items-center justify-between gap-2 text-xs font-bold">
              <span className="flex items-center gap-1.5">
                <Wallet className="w-3.5 h-3.5" />
                2. السجل المالي
              </span>
              <span className="font-mono-num opacity-80">${usdNet}</span>
            </div>
            <div className="text-[11px] opacity-75 mt-0.5 font-mono">Finance_Log (8 أعمدة)</div>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("clients")}
            className={`p-3 rounded-lg border text-right transition-colors cursor-pointer ${
              activeTab === "clients"
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100"
            }`}
          >
            <div className="flex items-center justify-between gap-2 text-xs font-bold">
              <span className="flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" />
                3. سجل العملاء
              </span>
              <span className="font-mono-num opacity-80">{clientRows.length}</span>
            </div>
            <div className="text-[11px] opacity-75 mt-0.5 font-mono">Clients_Pipeline (8 أعمدة)</div>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("vault")}
            className={`p-3 rounded-lg border text-right transition-colors cursor-pointer ${
              activeTab === "vault"
                ? "bg-slate-900 text-white border-slate-900"
                : "bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100"
            }`}
          >
            <div className="flex items-center justify-between gap-2 text-xs font-bold">
              <span className="flex items-center gap-1.5">
                <BookMarked className="w-3.5 h-3.5" />
                4. النسخ والتعلّم
              </span>
              <span className="font-mono-num opacity-80">{vaultRows.length}</span>
            </div>
            <div className="text-[11px] opacity-75 mt-0.5 font-mono">
              Vault_And_Learning (6 أعمدة)
            </div>
          </button>
        </div>
      </div>

      {/* TAB 1: Weekly_Tasks */}
      {activeTab === "weekly" && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <h4 className="text-sm font-bold text-slate-900">
                اللسان 1: متابعة المهام الأسبوعية (Weekly_Tasks)
              </h4>
              <p className="text-xs text-slate-500">
                القاعدة العملية: أضيفي 6 إلى 10 مهام محددة فقط بداية الأسبوع، وحدّثي الحالة يومياً دون تكديس.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {["الكل", "لم تبدأ", "قيد التنفيذ", "مكتملة", "مؤجلة"].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setWeeklyFilter(st)}
                  className={`px-3 py-2 min-h-[38px] text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                    weeklyFilter === st
                      ? "bg-teal-700 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleAddWeekly} className="grid grid-cols-1 sm:grid-cols-6 gap-2 text-xs">
            <input
              type="text"
              value={wDate}
              onChange={(e) => setWDate(e.target.value)}
              placeholder="الأسبوع / التاريخ"
              className="px-2.5 py-2 font-mono-num bg-slate-50 border border-slate-300 rounded-lg"
            />
            <select
              value={wAxis}
              onChange={(e) => setWAxis(e.target.value as WeeklyTaskRow["axis"])}
              className="px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg"
            >
              <option value="بناء/تطوير">بناء/تطوير</option>
              <option value="محتوى/تسويق">محتوى/تسويق</option>
              <option value="عملاء/بيع">عملاء/بيع</option>
              <option value="تعلّم/مهارة">تعلّم/مهارة</option>
              <option value="أرشفة/نسخ احتياطي">أرشفة/نسخ احتياطي</option>
            </select>
            <input
              type="text"
              value={wTask}
              onChange={(e) => setWTask(e.target.value)}
              placeholder="المهمة المحددة (فعل واضح)"
              required
              className="sm:col-span-2 px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg"
            />
            <div className="grid grid-cols-2 gap-1.5">
              <input
                type="number"
                min={5}
                value={wMinutes}
                onChange={(e) => setWMinutes(e.target.value)}
                placeholder="دقائق"
                className="px-2 py-2 font-mono-num bg-slate-50 border border-slate-300 rounded-lg"
              />
              <select
                value={wPriority}
                onChange={(e) => setWPriority(e.target.value as WeeklyTaskRow["priority"])}
                className="px-2 py-2 bg-slate-50 border border-slate-300 rounded-lg"
              >
                <option value="عالية">عالية</option>
                <option value="متوسطة">متوسطة</option>
                <option value="منخفضة">منخفضة</option>
              </select>
            </div>
            <div className="flex gap-1.5">
              <input
                type="text"
                value={wNote}
                onChange={(e) => setWNote(e.target.value)}
                placeholder="ملاحظة"
                className="flex-1 min-w-0 px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg"
              />
              <button
                type="submit"
                aria-label="إضافة مهمة"
                className="px-3 py-2 bg-teal-700 text-white rounded-lg hover:bg-teal-800 cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Mobile Card View */}
          <div className="md:hidden space-y-2.5">
            {filteredWeekly.map((row) => (
              <div
                key={row.id}
                className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/70 space-y-2.5 text-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1 min-w-0">
                    <div className="text-[11px] text-slate-500 font-mono-num">
                      {row.weekDate} · {row.axis} · {row.estimatedMinutes} د
                    </div>
                    <p className="font-bold text-slate-900 leading-snug">{row.task}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setWeeklyRows((prev) => prev.filter((item) => item.id !== row.id))
                    }
                    aria-label="حذف المهمة"
                    className="p-2 text-slate-400 hover:text-rose-600 cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                {row.note && <p className="text-slate-600">{row.note}</p>}
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200">
                  <span
                    className={
                      row.priority === "عالية"
                        ? "font-semibold text-rose-700"
                        : row.priority === "متوسطة"
                        ? "font-semibold text-amber-700"
                        : "text-slate-600"
                    }
                  >
                    الأولوية: {row.priority}
                  </span>
                  <select
                    value={row.status}
                    onChange={(e) => {
                      const next = e.target.value as WeeklyTaskRow["status"];
                      setWeeklyRows((prev) =>
                        prev.map((item) => (item.id === row.id ? { ...item, status: next } : item))
                      );
                    }}
                    className={`px-2.5 py-2 min-h-[38px] rounded border text-xs font-semibold ${
                      row.status === "مكتملة"
                        ? "bg-teal-50 border-teal-200 text-teal-800"
                        : row.status === "قيد التنفيذ"
                        ? "bg-amber-50 border-amber-200 text-amber-800"
                        : "bg-white border-slate-200 text-slate-700"
                    }`}
                  >
                    <option value="لم تبدأ">لم تبدأ</option>
                    <option value="قيد التنفيذ">قيد التنفيذ</option>
                    <option value="مكتملة">مكتملة</option>
                    <option value="مؤجلة">مؤجلة</option>
                  </select>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-right text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <th className="py-2.5 px-3 font-semibold">الأسبوع / التاريخ</th>
                  <th className="py-2.5 px-3 font-semibold">المحور</th>
                  <th className="py-2.5 px-3 font-semibold">المهمة المحددة</th>
                  <th className="py-2.5 px-3 font-semibold">المدة</th>
                  <th className="py-2.5 px-3 font-semibold">الأولوية</th>
                  <th className="py-2.5 px-3 font-semibold">الحالة</th>
                  <th className="py-2.5 px-3 font-semibold">ملاحظة الإنجاز / العائق</th>
                  <th className="py-2.5 px-2" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredWeekly.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70">
                    <td className="py-2.5 px-3 font-mono-num text-slate-600 whitespace-nowrap">
                      {row.weekDate}
                    </td>
                    <td className="py-2.5 px-3 text-slate-700 whitespace-nowrap">{row.axis}</td>
                    <td className="py-2.5 px-3 font-semibold text-slate-900">{row.task}</td>
                    <td className="py-2.5 px-3 font-mono-num text-slate-600 whitespace-nowrap">
                      {row.estimatedMinutes} د
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      <span
                        className={
                          row.priority === "عالية"
                            ? "font-semibold text-rose-700"
                            : row.priority === "متوسطة"
                            ? "font-semibold text-amber-700"
                            : "text-slate-600"
                        }
                      >
                        {row.priority}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      <select
                        value={row.status}
                        onChange={(e) => {
                          const next = e.target.value as WeeklyTaskRow["status"];
                          setWeeklyRows((prev) =>
                            prev.map((item) => (item.id === row.id ? { ...item, status: next } : item))
                          );
                        }}
                        className={`px-2 py-1 rounded border text-xs font-semibold ${
                          row.status === "مكتملة"
                            ? "bg-teal-50 border-teal-200 text-teal-800"
                            : row.status === "قيد التنفيذ"
                            ? "bg-amber-50 border-amber-200 text-amber-800"
                            : "bg-slate-50 border-slate-200 text-slate-700"
                        }`}
                      >
                        <option value="لم تبدأ">لم تبدأ</option>
                        <option value="قيد التنفيذ">قيد التنفيذ</option>
                        <option value="مكتملة">مكتملة</option>
                        <option value="مؤجلة">مؤجلة</option>
                      </select>
                    </td>
                    <td className="py-2.5 px-3 text-slate-600">{row.note || "—"}</td>
                    <td className="py-2.5 px-2 text-left">
                      <button
                        type="button"
                        onClick={() =>
                          setWeeklyRows((prev) => prev.filter((item) => item.id !== row.id))
                        }
                        aria-label="حذف المهمة"
                        className="text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: Finance_Log */}
      {activeTab === "finance" && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-slate-900">
              اللسان 2: السجل المالي والدخل والمصاريف (Finance_Log)
            </h4>
            <p className="text-xs text-slate-500">
              سجّلي كل دخل أو مصروف في نفس اليوم، وافصلي الرصيد التشغيلي الأساسي عن أي تجارب عالية المخاطرة؛ ولا تحسبي ربحاً صافياً قبل خصم التكاليف المباشرة.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="text-slate-500">الدخل المقبوض (USD)</div>
              <div className="text-lg font-bold font-mono-num text-teal-700 mt-0.5">${usdIncome}</div>
            </div>
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="text-slate-500">المصاريف المدفوعة (USD)</div>
              <div className="text-lg font-bold font-mono-num text-rose-700 mt-0.5">
                ${usdExpenses}
              </div>
            </div>
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="text-slate-500">الصافي الفعلي (USD)</div>
              <div className="text-lg font-bold font-mono-num text-slate-900 mt-0.5">${usdNet}</div>
            </div>
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="text-slate-500">مستحق بانتظار التحصيل</div>
              <div className="text-lg font-bold font-mono-num text-amber-700 mt-0.5">
                ${usdPending}
              </div>
            </div>
          </div>

          <form onSubmit={handleAddFinance} className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
            <input
              type="date"
              value={fDate}
              onChange={(e) => setFDate(e.target.value)}
              className="px-2.5 py-2 font-mono-num bg-slate-50 border border-slate-300 rounded-lg"
            />
            <select
              value={fType}
              onChange={(e) => setFType(e.target.value as FinanceLogRow["type"])}
              className="px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg"
            >
              <option value="إيراد/دخل">إيراد/دخل</option>
              <option value="مصروف/تكلفة">مصروف/تكلفة</option>
            </select>
            <input
              type="text"
              value={fProject}
              onChange={(e) => setFProject(e.target.value)}
              placeholder="المسار أو المشروع"
              required
              className="px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg"
            />
            <input
              type="text"
              value={fDesc}
              onChange={(e) => setFDesc(e.target.value)}
              placeholder="البند / الوصف"
              required
              className="px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg"
            />
            <div className="flex gap-1.5">
              <input
                type="number"
                min={0}
                step="0.5"
                value={fAmount}
                onChange={(e) => setFAmount(e.target.value)}
                placeholder="المبلغ"
                className="flex-1 min-w-0 px-2.5 py-2 font-mono-num bg-slate-50 border border-slate-300 rounded-lg"
              />
              <select
                value={fCurrency}
                onChange={(e) => setFCurrency(e.target.value as FinanceLogRow["currency"])}
                className="px-2 py-2 font-mono-num bg-slate-50 border border-slate-300 rounded-lg"
              >
                <option value="USD">USD</option>
                <option value="JOD">JOD</option>
                <option value="SAR">SAR</option>
                <option value="EUR">EUR</option>
              </select>
            </div>
            <select
              value={fStatus}
              onChange={(e) => setFStatus(e.target.value as FinanceLogRow["status"])}
              className="px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg"
            >
              <option value="مقبوض/مدفوع">مقبوض/مدفوع</option>
              <option value="مستحق بانتظار التحصيل">مستحق بانتظار التحصيل</option>
              <option value="مؤجل">مؤجل</option>
            </select>
            <input
              type="text"
              value={fNotes}
              onChange={(e) => setFNotes(e.target.value)}
              placeholder="ملاحظات (مرجع / عمولة / تفاصيل)"
              className="px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-teal-700 text-white font-semibold rounded-lg hover:bg-teal-800 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              تسجيل الحركة
            </button>
          </form>

          {/* Mobile Card View */}
          <div className="md:hidden space-y-2.5">
            {financeRows.map((row) => (
              <div
                key={row.id}
                className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/70 space-y-2 text-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono-num text-slate-500">
                      {row.date} ·{" "}
                      <span className={row.type === "إيراد/دخل" ? "text-teal-700 font-semibold" : "text-rose-700 font-semibold"}>
                        {row.type}
                      </span>
                    </div>
                    <p className="font-bold text-slate-900 mt-0.5">{row.project}</p>
                    <p className="text-slate-700">{row.description}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <span className="font-mono-num font-bold text-sm text-slate-900">
                      {row.amount} {row.currency}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setFinanceRows((prev) => prev.filter((item) => item.id !== row.id))
                      }
                      aria-label="حذف السجل المالي"
                      className="p-2 text-slate-400 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                {row.notes && <p className="text-slate-500">{row.notes}</p>}
                <div className="pt-2 border-t border-slate-200">
                  <select
                    value={row.status}
                    onChange={(e) => {
                      const next = e.target.value as FinanceLogRow["status"];
                      setFinanceRows((prev) =>
                        prev.map((item) => (item.id === row.id ? { ...item, status: next } : item))
                      );
                    }}
                    className="w-full px-2.5 py-2 min-h-[38px] bg-white border border-slate-200 rounded text-xs font-medium"
                  >
                    <option value="مقبوض/مدفوع">مقبوض/مدفوع</option>
                    <option value="مستحق بانتظار التحصيل">مستحق بانتظار التحصيل</option>
                    <option value="مؤجل">مؤجل</option>
                  </select>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-right text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <th className="py-2.5 px-3 font-semibold">التاريخ</th>
                  <th className="py-2.5 px-3 font-semibold">النوع</th>
                  <th className="py-2.5 px-3 font-semibold">المشروع</th>
                  <th className="py-2.5 px-3 font-semibold">البند / الوصف</th>
                  <th className="py-2.5 px-3 font-semibold">المبلغ</th>
                  <th className="py-2.5 px-3 font-semibold">الحالة المالية</th>
                  <th className="py-2.5 px-3 font-semibold">ملاحظات</th>
                  <th className="py-2.5 px-2" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {financeRows.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70">
                    <td className="py-2.5 px-3 font-mono-num text-slate-600 whitespace-nowrap">
                      {row.date}
                    </td>
                    <td className="py-2.5 px-3 font-semibold whitespace-nowrap">
                      <span
                        className={
                          row.type === "إيراد/دخل" ? "text-teal-700" : "text-rose-700"
                        }
                      >
                        {row.type}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-slate-900">{row.project}</td>
                    <td className="py-2.5 px-3 text-slate-700">{row.description}</td>
                    <td className="py-2.5 px-3 font-mono-num font-bold text-slate-900 whitespace-nowrap">
                      {row.amount} {row.currency}
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      <select
                        value={row.status}
                        onChange={(e) => {
                          const next = e.target.value as FinanceLogRow["status"];
                          setFinanceRows((prev) =>
                            prev.map((item) => (item.id === row.id ? { ...item, status: next } : item))
                          );
                        }}
                        className="px-2 py-1 bg-slate-50 border border-slate-200 rounded text-xs"
                      >
                        <option value="مقبوض/مدفوع">مقبوض/مدفوع</option>
                        <option value="مستحق بانتظار التحصيل">مستحق بانتظار التحصيل</option>
                        <option value="مؤجل">مؤجل</option>
                      </select>
                    </td>
                    <td className="py-2.5 px-3 text-slate-600">{row.notes || "—"}</td>
                    <td className="py-2.5 px-2 text-left">
                      <button
                        type="button"
                        onClick={() =>
                          setFinanceRows((prev) => prev.filter((item) => item.id !== row.id))
                        }
                        aria-label="حذف السجل المالي"
                        className="text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: Clients_Pipeline */}
      {activeTab === "clients" && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-slate-900">
              اللسان 3: سجل العملاء والطلبات (Clients_Pipeline)
            </h4>
            <p className="text-xs text-slate-500">
              أضيفي أي استفسار جدي حول خدمة أو منتج، وتحققي من خانة «الدفعة الأولى» قبل بدء التنفيذ الكامل.
            </p>
          </div>

          <form onSubmit={handleAddClient} className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
            <input
              type="date"
              value={cContact}
              onChange={(e) => setCContact(e.target.value)}
              className="px-2.5 py-2 font-mono-num bg-slate-50 border border-slate-300 rounded-lg"
            />
            <input
              type="text"
              value={cName}
              onChange={(e) => setCName(e.target.value)}
              placeholder="اسم العميل / الحساب"
              required
              className="px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg"
            />
            <input
              type="text"
              value={cService}
              onChange={(e) => setCService(e.target.value)}
              placeholder="الخدمة أو المنتج المطلوب"
              required
              className="px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg"
            />
            <input
              type="number"
              min={0}
              value={cValue}
              onChange={(e) => setCValue(e.target.value)}
              placeholder="القيمة المتفق عليها ($)"
              className="px-2.5 py-2 font-mono-num bg-slate-50 border border-slate-300 rounded-lg"
            />
            <input
              type="text"
              value={cUpfront}
              onChange={(e) => setCUpfront(e.target.value)}
              placeholder="الدفعة الأولى (نعم/لا + المبلغ)"
              className="px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg"
            />
            <select
              value={cStage}
              onChange={(e) => setCStage(e.target.value as ClientPipelineRow["stage"])}
              className="px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg"
            >
              <option value="استفسار جديد">استفسار جديد</option>
              <option value="تم إرسال العرض">تم إرسال العرض</option>
              <option value="قيد التنفيذ">قيد التنفيذ</option>
              <option value="معاينة وتعديلات">معاينة وتعديلات</option>
              <option value="مُسلّم ومُغلق">مُسلّم ومُغلق</option>
            </select>
            <input
              type="text"
              value={cDelivery}
              onChange={(e) => setCDelivery(e.target.value)}
              placeholder="موعد التسليم المتفق عليه"
              className="px-2.5 py-2 font-mono-num bg-slate-50 border border-slate-300 rounded-lg"
            />
            <div className="flex gap-1.5">
              <input
                type="text"
                value={cNotes}
                onChange={(e) => setCNotes(e.target.value)}
                placeholder="ملاحظات وتعديلات"
                className="flex-1 min-w-0 px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg"
              />
              <button
                type="submit"
                aria-label="إضافة عميل"
                className="px-3 py-2 bg-teal-700 text-white rounded-lg hover:bg-teal-800 cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Mobile Card View */}
          <div className="md:hidden space-y-2.5">
            {clientRows.map((row) => (
              <div
                key={row.id}
                className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/70 space-y-2 text-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono-num text-slate-500">
                      تواصل: {row.contactDate} · تسليم: {row.deliveryDate}
                    </div>
                    <p className="font-bold text-slate-900 mt-0.5">{row.clientName}</p>
                    <p className="text-slate-700">{row.requestedService}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <span className="font-mono-num font-bold text-teal-700">${row.agreedValue}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setClientRows((prev) => prev.filter((item) => item.id !== row.id))
                      }
                      aria-label="حذف سجل العميل"
                      className="p-2 text-slate-400 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="text-slate-600">الدفعة الأولى: {row.upfrontStatus}</div>
                {row.notes && <p className="text-slate-500">{row.notes}</p>}
                <div className="pt-2 border-t border-slate-200">
                  <select
                    value={row.stage}
                    onChange={(e) => {
                      const next = e.target.value as ClientPipelineRow["stage"];
                      setClientRows((prev) =>
                        prev.map((item) => (item.id === row.id ? { ...item, stage: next } : item))
                      );
                    }}
                    className="w-full px-2.5 py-2 min-h-[38px] bg-white border border-slate-200 rounded text-xs font-semibold"
                  >
                    <option value="استفسار جديد">استفسار جديد</option>
                    <option value="تم إرسال العرض">تم إرسال العرض</option>
                    <option value="قيد التنفيذ">قيد التنفيذ</option>
                    <option value="معاينة وتعديلات">معاينة وتعديلات</option>
                    <option value="مُسلّم ومُغلق">مُسلّم ومُغلق</option>
                  </select>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-right text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <th className="py-2.5 px-3 font-semibold">التواصل</th>
                  <th className="py-2.5 px-3 font-semibold">العميل / الحساب</th>
                  <th className="py-2.5 px-3 font-semibold">الخدمة المطلوبة</th>
                  <th className="py-2.5 px-3 font-semibold">القيمة</th>
                  <th className="py-2.5 px-3 font-semibold">الدفعة الأولى</th>
                  <th className="py-2.5 px-3 font-semibold">مرحلة العمل</th>
                  <th className="py-2.5 px-3 font-semibold">موعد التسليم</th>
                  <th className="py-2.5 px-3 font-semibold">ملاحظات</th>
                  <th className="py-2.5 px-2" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {clientRows.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70">
                    <td className="py-2.5 px-3 font-mono-num text-slate-600 whitespace-nowrap">
                      {row.contactDate}
                    </td>
                    <td className="py-2.5 px-3 font-bold text-slate-900">{row.clientName}</td>
                    <td className="py-2.5 px-3 text-slate-700">{row.requestedService}</td>
                    <td className="py-2.5 px-3 font-mono-num font-bold text-teal-700 whitespace-nowrap">
                      ${row.agreedValue}
                    </td>
                    <td className="py-2.5 px-3 text-slate-700">{row.upfrontStatus}</td>
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      <select
                        value={row.stage}
                        onChange={(e) => {
                          const next = e.target.value as ClientPipelineRow["stage"];
                          setClientRows((prev) =>
                            prev.map((item) => (item.id === row.id ? { ...item, stage: next } : item))
                          );
                        }}
                        className="px-2 py-1 bg-slate-50 border border-slate-200 rounded text-xs font-semibold"
                      >
                        <option value="استفسار جديد">استفسار جديد</option>
                        <option value="تم إرسال العرض">تم إرسال العرض</option>
                        <option value="قيد التنفيذ">قيد التنفيذ</option>
                        <option value="معاينة وتعديلات">معاينة وتعديلات</option>
                        <option value="مُسلّم ومُغلق">مُسلّم ومُغلق</option>
                      </select>
                    </td>
                    <td className="py-2.5 px-3 font-mono-num text-slate-600 whitespace-nowrap">
                      {row.deliveryDate}
                    </td>
                    <td className="py-2.5 px-3 text-slate-600">{row.notes || "—"}</td>
                    <td className="py-2.5 px-2 text-left">
                      <button
                        type="button"
                        onClick={() =>
                          setClientRows((prev) => prev.filter((item) => item.id !== row.id))
                        }
                        aria-label="حذف سجل العميل"
                        className="text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: Vault_And_Learning */}
      {activeTab === "vault" && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-slate-900">
              اللسان 4: سجل النسخ الاحتياطي والتعلّم (Vault_And_Learning)
            </h4>
            <p className="text-xs text-slate-500">
              سجّلي تاريخ ومكان كل نسخة احتياطية وما نفّذتِه عملياً بعد كل درس أو أداة حتى لا يبقى التعلّم نظرياً.
            </p>
          </div>

          <form onSubmit={handleAddVault} className="grid grid-cols-1 sm:grid-cols-6 gap-2 text-xs">
            <input
              type="date"
              value={vDate}
              onChange={(e) => setVDate(e.target.value)}
              className="px-2.5 py-2 font-mono-num bg-slate-50 border border-slate-300 rounded-lg"
            />
            <select
              value={vType}
              onChange={(e) => setVType(e.target.value as VaultLearningRow["type"])}
              className="px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg"
            >
              <option value="نسخ احتياطي">نسخ احتياطي</option>
              <option value="كورس أو مهارة">كورس أو مهارة</option>
              <option value="أداة جديدة">أداة جديدة</option>
            </select>
            <input
              type="text"
              value={vItem}
              onChange={(e) => setVItem(e.target.value)}
              placeholder="العنصر (اسم النسخة أو المساق)"
              required
              className="px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg"
            />
            <input
              type="text"
              value={vLoc}
              onChange={(e) => setVLoc(e.target.value)}
              placeholder="المكان أو الرابط"
              className="px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg"
            />
            <input
              type="text"
              value={vSummary}
              onChange={(e) => setVSummary(e.target.value)}
              placeholder="الملخص التطبيقي (ماذا نفّذت؟)"
              required
              className="px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg"
            />
            <div className="flex gap-1.5">
              <input
                type="text"
                value={vNext}
                onChange={(e) => setVNext(e.target.value)}
                placeholder="الخطوة التالية"
                className="flex-1 min-w-0 px-2.5 py-2 bg-slate-50 border border-slate-300 rounded-lg"
              />
              <button
                type="submit"
                aria-label="إضافة سجل"
                className="px-3 py-2 bg-teal-700 text-white rounded-lg hover:bg-teal-800 cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Mobile Card View */}
          <div className="md:hidden space-y-2.5">
            {vaultRows.map((row) => (
              <div
                key={row.id}
                className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/70 space-y-1.5 text-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono-num text-slate-500">
                      {row.date} · <span className="font-semibold text-teal-700">{row.type}</span>
                    </div>
                    <p className="font-bold text-slate-900 mt-0.5">{row.item}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setVaultRows((prev) => prev.filter((item) => item.id !== row.id))
                    }
                    aria-label="حذف السجل"
                    className="p-2 text-slate-400 hover:text-rose-600 cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="font-mono text-[11px] text-slate-500 break-all" dir="ltr">
                  {row.locationOrUrl}
                </p>
                <p className="text-slate-700">{row.appliedSummary}</p>
                <p className="text-slate-600 pt-1 border-t border-slate-200">
                  الخطوة التالية: {row.nextStep}
                </p>
              </div>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-right text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <th className="py-2.5 px-3 font-semibold">التاريخ</th>
                  <th className="py-2.5 px-3 font-semibold">النوع</th>
                  <th className="py-2.5 px-3 font-semibold">العنصر</th>
                  <th className="py-2.5 px-3 font-semibold">المكان أو الرابط</th>
                  <th className="py-2.5 px-3 font-semibold">الملخص التطبيقي</th>
                  <th className="py-2.5 px-3 font-semibold">الخطوة التالية</th>
                  <th className="py-2.5 px-2" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {vaultRows.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70">
                    <td className="py-2.5 px-3 font-mono-num text-slate-600 whitespace-nowrap">
                      {row.date}
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-teal-700 whitespace-nowrap">
                      {row.type}
                    </td>
                    <td className="py-2.5 px-3 font-bold text-slate-900">{row.item}</td>
                    <td className="py-2.5 px-3 font-mono text-[11px] text-slate-600" dir="ltr">
                      {row.locationOrUrl}
                    </td>
                    <td className="py-2.5 px-3 text-slate-700">{row.appliedSummary}</td>
                    <td className="py-2.5 px-3 text-slate-600">{row.nextStep}</td>
                    <td className="py-2.5 px-2 text-left">
                      <button
                        type="button"
                        onClick={() =>
                          setVaultRows((prev) => prev.filter((item) => item.id !== row.id))
                        }
                        aria-label="حذف السجل"
                        className="text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 15-20 min Setup Guide Card */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-3 text-xs text-slate-700">
        <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <div className="font-bold text-slate-900">
            خطوات التشغيل الأسبوعية السريعة (15–20 دقيقة)
          </div>
          <p className="leading-relaxed">
            أضيفي 6–10 مهام فقط في بداية الأسبوع في <span className="font-mono">Weekly_Tasks</span>، وسجّلي أي دخل أو مصروف في <span className="font-mono">Finance_Log</span> في نفس اليوم، وتحققي من الدفعة الأولى في <span className="font-mono">Clients_Pipeline</span> قبل التنفيذ الكامل، ووثّقي كل نسخة احتياطية أو تطبيق عملي في <span className="font-mono">Vault_And_Learning</span>.
          </p>
        </div>
      </div>
    </div>
  );
};
