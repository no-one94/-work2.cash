export interface SkillArchiveItem {
  id: string;
  order: number;
  skillTitle: string;
  archiveSource: string;
  sourceUrl: string;
  sourceLabel: string;
  practicalValue: string;
  realityCheck: string;
  linkedTrack: "تقني وهندسي" | "محتوى وتصميم" | "إنتاجية ومصدر مفتوح";
  quickPromptOrFormula: string;
  appliedActions: Array<{
    id: string;
    label: string;
    estimatedTime: string;
  }>;
}

export interface WeekGuideResourceBlock {
  id: string;
  title: string;
  language: "powershell" | "python" | "javascript" | "plaintext" | "env";
  description: string;
  code: string;
}

export interface WeekPracticalSection {
  id: string;
  title: string;
  steps: string[];
  note?: string;
}

export interface FourWeekTrackItem {
  weekNumber: number;
  title: string;
  subtitle: string;
  sourceSummary: string;
  deliverable: string;
  checklist: Array<{
    id: string;
    label: string;
  }>;
  sections: WeekPracticalSection[];
  codeBlocks: WeekGuideResourceBlock[];
  securityAndExecutionTips: string[];
}

export const SKILLS_ARCHIVE_MAP: SkillArchiveItem[] = [
  {
    id: "python_cs",
    order: 1,
    skillTitle: "البرمجة ببايثون وتأسيس علوم الحاسوب",
    archiveSource: "مساقات MIT OpenCourseWare (6.0001 / 6.100L) وفهرس Class Central",
    sourceUrl: "https://ocw.mit.edu",
    sourceLabel: "MIT OpenCourseWare",
    practicalValue:
      "أتمتة المهام المكتبية، تنظيف وتحليل البيانات، وبناء أدوات حسابية وهندسية تقلل وقت العمل اليدوي وتفتح لكِ مشاريع برمجية بأجور أعلى.",
    realityCheck:
      "اختاري مساق 6.100L (الأحدث لبايثون 3) وتجنبي الاعتماد على 6.189 القديم؛ وتذكّري أن MIT OCW مجاني بدون تسجيل ولا يمنح شهادة رسمية.",
    linkedTrack: "تقني وهندسي",
    quickPromptOrFormula:
      "هدف التعلم اليومي: مشاهدة محاضرة واحدة من 6.100L + كتابة سكريبت عملي واحد (مثل فحص مجلد المشروع وإخراج تقرير JSON).",
    appliedActions: [
      {
        id: "py_1",
        label: "تثبيت Python 3 (مع تفعيل Add to PATH) وإكمال أول محاضرتين من 6.100L",
        estimatedTime: "60 دقيقة",
      },
      {
        id: "py_2",
        label: "تشغيل project_auditor.py وproject_auditor_v2.py لفحص ملفات JSON ومعاينة إعادة التسمية",
        estimatedTime: "45 دقيقة",
      },
      {
        id: "py_3",
        label: "رفع الأداة في مستودع عام نظيف على GitHub مع ملف README واضح كعينة أعمال",
        estimatedTime: "25 دقيقة",
      },
    ],
  },
  {
    id: "backend_api",
    order: 2,
    skillTitle: "بناء الخوادم الخلفية وواجهات الـ API المستقلة",
    archiveSource: "معمارية Node.js + Express + Multer + SQLite (وPocketBase / Appwrite)",
    sourceUrl: "https://pocketbase.io",
    sourceLabel: "PocketBase",
    practicalValue:
      "تخزين البيانات وإدارة الملفات والمصادقة لمشاريعكِ التقنية أو لعملاء العمل الحر بدون قيود فوترة سحابية أو اعتماد كلي على طرف ثالث.",
    realityCheck:
      "SQLite وPocketBase مثاليان لمشاريع الخادم المفرد (Single-server) والنسخ الاحتياطي السهل، لكن المشاريع الموزعة ضخمة الحركة تحتاج PostgreSQL وخوادم مستقلة.",
    linkedTrack: "تقني وهندسي",
    quickPromptOrFormula:
      "هيكل API مستقر: Express لـ Routes + Multer للتحقق من الامتداد والحجم + SQLite (استعلامات ممررة ؟) + x-api-key + backup.js.",
    appliedActions: [
      {
        id: "api_1",
        label: "تشغيل مشروع self_hosted_storage_api بـ Express + Multer + SQLite محلياً",
        estimatedTime: "50 دقيقة",
      },
      {
        id: "api_2",
        label: "اختبار رفع ملف عبر x-api-key وتقييد ALLOWED_ORIGINS وامتدادات الملفات المسموحة",
        estimatedTime: "35 دقيقة",
      },
      {
        id: "api_3",
        label: "تشغيل backup.js وأتمتة نسخ ملف storage.db ومجلد uploads دورياً",
        estimatedTime: "30 دقيقة",
      },
    ],
  },
  {
    id: "github_workflow",
    order: 3,
    skillTitle: "قراءة المستودعات وإدارة الكود باحترافية",
    archiveSource: "أداة DeepWiki + اختصارات GitHub (حرف T للبحث، .patch للتعديلات، .keys للتحقق)",
    sourceUrl: "https://deepwiki.com",
    sourceLabel: "DeepWiki",
    practicalValue:
      "فهم بنية أي مشروع برمجي مفتوح المصدر أو مشروع عميل خلال دقائق قبل تسعير العرض، وتتبع التعديلات والإصلاحات بدقة.",
    realityCheck:
      "DeepWiki مجاني للمستودعات العامة فقط؛ ورابط .keys يعرض مفاتيح SSH العامة فقط ولا تكشفي مفتاحكِ الخاص أبداً.",
    linkedTrack: "إنتاجية ومصدر مفتوح",
    quickPromptOrFormula:
      "سير عمل 5 دقائق لفهم مشروع عميل: استبدلي github.com بـ deepwiki.com -> اضغطي T للبحث السريع عن الملفات -> أضيفي .patch على أي commit.",
    appliedActions: [
      {
        id: "gh_1",
        label: "فتح مستودع مثل expressjs/express عبر deepwiki.com وقراءة Architecture وCore Modules",
        estimatedTime: "20 دقيقة",
      },
      {
        id: "gh_2",
        label: "تجربة اختصار T وإضافة .patch لنهاية رابط commit لمراجعة التغييرات (+ و -)",
        estimatedTime: "15 دقيقة",
      },
      {
        id: "gh_3",
        label: "فحص .keys على حسابكِ للتأكد من ظهور المفتاح العام فقط دون أي أسرار خاصة",
        estimatedTime: "10 دقيقة",
      },
    ],
  },
  {
    id: "prompt_content",
    order: 4,
    skillTitle: "هندسة الأوامر (Prompt Engineering) وصناعة المحتوى",
    archiveSource: "برومبت النظام لخطة 30 ريل على دفعات (Claude/النماذج النصية) + صيغة العرض الشفافة",
    sourceUrl: "https://leonardo.ai",
    sourceLabel: "Leonardo AI",
    practicalValue:
      "تسريع إنتاج خطط المحتوى الشهرية (Hook + Script + CTA) والنصوص التسويقية الواضحة لخدماتكِ ومنتجاتكِ الرقمية دون حشو.",
    realityCheck:
      "تجنبي Luma Dream Machine المجاني للأعمال التجارية (محظور بشروطهم مع علامة مائية)، ولا تستخدمي صور Leonardo المجانية لشعارات حصرية، ولا تحمّلي ملفات .zip مجهولة من الرسائل الخاصة.",
    linkedTrack: "محتوى وتصميم",
    quickPromptOrFormula:
      "قسّمي التوليد إلى 3 دفعات (الأيام 1–10 ثم 11–20 ثم 21–30) في نفس الجلسة حتى يحافظ النموذج على السياق وجودة السيناريوهات.",
    appliedActions: [
      {
        id: "pr_1",
        label: "تجهيز ملخص المشروع والجمهور و3 حسابات مرجعية قبل تشغيل البرومبت",
        estimatedTime: "25 دقيقة",
      },
      {
        id: "pr_2",
        label: "توليد الدفعة الأولى (الأيام 1–10) بالصيغة الثابتة Hook / Script / CTA وتنقيحها بشرياً",
        estimatedTime: "30 دقيقة",
      },
      {
        id: "pr_3",
        label: "دمج نصوص الأيام المختارة مع قوالب Photopea/Inkscape ونشرها",
        estimatedTime: "30 دقيقة",
      },
    ],
  },
  {
    id: "open_design",
    order: 5,
    skillTitle: "التصميم والمونتاج الرشيق بأدوات مفتوحة ومجانية ($0)",
    archiveSource: "Photopea + GIMP / Inkscape / Kdenlive / Blender (مع متابعة ArtCraft)",
    sourceUrl: "https://www.photopea.com",
    sourceLabel: "Photopea",
    practicalValue:
      "بناء مكتبة قوالب بصرية موحدة (بطاقة عرض خدمة، غلاف منشور، بانر تعريفي) بملكية تجارية 100% وتكلفة $0 دون اشتراكات Adobe.",
    realityCheck:
      "اعتمدي GIMP وInkscape وKdenlive وPhotopea في العمل اليومي المستقر؛ لأن ArtCraft لا يزال في مرحلة ألفا المبكرة، كما أن Photopea يعرض إعلانات جانبية في الخطة المجانية.",
    linkedTrack: "محتوى وتصميم",
    quickPromptOrFormula:
      "نظام القوالب: 3–4 ألوان ثابتة + خط عنوان وخط تفاصيل + هوامش أمان 6%–8% + حفظ المصدر (.psd / .svg) للتعديل السريع مستقبلاً.",
    appliedActions: [
      {
        id: "des_1",
        label: "إنشاء مجلدات visual_templates (source_psd_xcf / source_svg / exports_ready) وتثبيت الهوية",
        estimatedTime: "20 دقيقة",
      },
      {
        id: "des_2",
        label: "تصميم قالب بطاقة خدمة 1080×1350 في Photopea مع Clipping Mask وحفظه كـ PSD",
        estimatedTime: "45 دقيقة",
      },
      {
        id: "des_3",
        label: "رسم شعار متجهي في Inkscape وتحويل النص إلى مسار (Object to Path) وحفظه كـ SVG",
        estimatedTime: "40 دقيقة",
      },
    ],
  },
];

export const FOUR_WEEK_CURRICULUM: FourWeekTrackItem[] = [
  {
    weekNumber: 1,
    title: "الأسبوع الأول: تأسيس البرمجة وحيل GitHub",
    subtitle: "فحص المستودعات بسرعة + بناء أداة Python عملية لفحص ملفات المشاريع",
    sourceSummary: "MIT OCW (6.0001 / 6.100L) + DeepWiki + اختصارات GitHub + Python 3",
    deliverable: "إتقان قراءة أي مستودع برمجي وبناء سكربتي project_auditor.py وproject_auditor_v2.py",
    checklist: [
      { id: "w1_c1", label: "فحص معمارية مستودع مفتوح المصدر عبر استبدال github.com بـ deepwiki.com" },
      { id: "w1_c2", label: "تطبيق اختصار T للانتقال للملفات، و.patch لقراءة التغييرات، و.keys للتحقق العام" },
      { id: "w1_c3", label: "تثبيت Python 3 مع Add to PATH وتشغيل project_auditor.py لإنتاج audit_report.json" },
      { id: "w1_c4", label: "تشغيل project_auditor_v2.py لفحص ملفات JSON ومعاينة إعادة التسمية الآمنة (Dry-Run)" },
    ],
    sections: [
      {
        id: "w1_s1",
        title: "الجزء الأول: حيل GitHub العملية (4 خطوات)",
        steps: [
          "DeepWiki: افتحي مستودعاً مثل github.com/expressjs/express واستبدلي github.com بـ deepwiki.com لقراءة الفهرس الجانبي (Overview / Architecture / Core Modules) وتحديد نقطة الدخول خلال دقائق.",
          "زر T للبحث الفوري: تأكدي أن المؤشر خارج مربعات الكتابة واضغطي حرف T لفتح Go to file واكتبي جزءاً من اسم الملف ثم Enter.",
          "فحص أي تعديل عبر .patch: أضيفي .patch لنهاية رابط أي Commit لقراءة الترويسة والأسطر المضافة (+) والمحذوفة (-) أو نسخها للمراجعة.",
          "فحص المفاتيح العامة عبر .keys: أضيفي .keys لنهاية رابط حساب GitHub لعرض مفاتيح SSH العامة فقط.",
        ],
        note: "تنبيه أمني صارم: .keys تعرض المفاتيح العامة (Public Keys) فقط؛ أما المفتاح الخاص (مثل id_ed25519 بدون .pub) فيبقى على جهازكِ ولا يُرفع أبداً.",
      },
      {
        id: "w1_s2",
        title: "الجزء الثاني: تجهيز Python وبناء أداة الفحص (v1 و v2)",
        steps: [
          "تأكدي من إصدار بايثون بالأمر python --version، وفي حال عدم التثبيت حمّلي Python 3 من python.org مع تفعيل Add python.exe to PATH.",
          "ابدئي بتشغيل project_auditor.py لحساب أحجام الامتدادات ورصد الملفات الفارغة (0 بايت) والملفات الثقيلة (>= 10 MB).",
          "انتقلي إلى project_auditor_v2.py لفحص صحة صياغة ملفات JSON واستخراج الروابط منها، ثم معاينة خطة تنظيف أسماء الملفات (Dry-Run) قبل كتابة yes.",
        ],
      },
    ],
    codeBlocks: [
      {
        id: "w1_ps_setup",
        title: "تجهيز مجلد الأسبوع الأول والتحقق من Python",
        language: "powershell",
        description: "شغّلي الأوامر في PowerShell لتهيئة مجلد التدريب العملي.",
        code: `python --version
mkdir C:\\Projects\\week1_python_tools
cd C:\\Projects\\week1_python_tools`,
      },
      {
        id: "w1_auditor_v1",
        title: "project_auditor.py — فحص أحجام الامتدادات والملفات الفارغة والثقيلة",
        language: "python",
        description: "يُنشئ تقريراً منظماً في audit_report.json دون تعديل أي ملف.",
        code: `import json
import os
from pathlib import Path


def format_size(num_bytes: int) -> str:
    """تحويل الحجم من بايت إلى صيغة مقروءة (KB / MB / GB)."""
    units = ["B", "KB", "MB", "GB"]
    size = float(num_bytes)
    for unit in units:
        if size < 1024.0 or unit == units[-1]:
            return f"{size:.2f} {unit}"
        size /= 1024.0


def audit_directory(target_dir: str, large_file_mb: float = 10.0) -> dict:
    """فحص مجلد وتجميع إحصائيات الامتدادات والملفات الكبيرة والفارغة."""
    root_path = Path(target_dir).resolve()
    if not root_path.exists() or not root_path.is_dir():
        raise FileNotFoundError(f"المجلد غير موجود أو ليس مجلداً صالحاً: {root_path}")

    large_threshold_bytes = int(large_file_mb * 1024 * 1024)
    excluded_dirs = {".git", "node_modules", "__pycache__", ".venv", "venv"}

    extensions_summary: dict[str, dict] = {}
    empty_files: list[str] = []
    large_files: list[dict] = []
    total_files = 0
    total_bytes = 0

    for current_root, dirnames, filenames in os.walk(root_path):
        dirnames[:] = [d for d in dirnames if d not in excluded_dirs]

        for filename in filenames:
            file_path = Path(current_root) / filename
            try:
                file_size = file_path.stat().st_size
            except OSError:
                continue

            total_files += 1
            total_bytes += file_size

            ext = file_path.suffix.lower() if file_path.suffix else "[no_extension]"
            if ext not in extensions_summary:
                extensions_summary[ext] = {"count": 0, "total_bytes": 0}

            extensions_summary[ext]["count"] += 1
            extensions_summary[ext]["total_bytes"] += file_size

            rel_path = str(file_path.relative_to(root_path))

            if file_size == 0:
                empty_files.append(rel_path)

            if file_size >= large_threshold_bytes:
                large_files.append(
                    {
                        "file": rel_path,
                        "size_bytes": file_size,
                        "size_human": format_size(file_size),
                    }
                )

    sorted_extensions = dict(
        sorted(
            extensions_summary.items(),
            key=lambda item: item[1]["total_bytes"],
            reverse=True,
        )
    )
    for ext_info in sorted_extensions.values():
        ext_info["size_human"] = format_size(ext_info["total_bytes"])

    return {
        "target_directory": str(root_path),
        "total_files": total_files,
        "total_size_bytes": total_bytes,
        "total_size_human": format_size(total_bytes),
        "empty_files_count": len(empty_files),
        "empty_files": empty_files,
        "large_files_threshold_mb": large_file_mb,
        "large_files": large_files,
        "extensions": sorted_extensions,
    }


def main() -> None:
    target = input("أدخلي مسار المجلد المراد فحصه: ").strip().strip('"')
    threshold_raw = input("حد الملفات الكبيرة بالميجابايت (الافتراضي 10): ").strip()

    try:
        threshold_mb = float(threshold_raw) if threshold_raw else 10.0
    except ValueError:
        print("قيمة غير صالحة للحد، سيتم استخدام 10 MB.")
        threshold_mb = 10.0

    try:
        report = audit_directory(target, threshold_mb)
    except FileNotFoundError as exc:
        print(f"خطأ: {exc}")
        return

    print("\\n=== ملخص فحص المجلد ===")
    print(f"المسار: {report['target_directory']}")
    print(f"إجمالي الملفات: {report['total_files']}")
    print(f"الحجم الإجمالي: {report['total_size_human']}")
    print(f"عدد الملفات الفارغة (0 بايت): {report['empty_files_count']}")
    print(f"عدد الملفات الكبيرة (>= {threshold_mb} MB): {len(report['large_files'])}")

    output_file = Path(__file__).resolve().parent / "audit_report.json"
    with open(output_file, "w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=2)

    print(f"\\nتم حفظ التقرير الكامل في: {output_file}")


if __name__ == "__main__":
    main()`,
      },
      {
        id: "w1_auditor_v2",
        title: "project_auditor_v2.py — فحص JSON وإعادة التسمية بنظام Dry-Run",
        language: "python",
        description: "يفحص سلامة ملفات JSON ويستخرج الروابط ويعرض خطة تسمية آمنة قبل التأكيد بكتابة yes.",
        code: `import json
import os
import re
from pathlib import Path
from typing import Any


def extract_strings_from_json(data: Any) -> list[str]:
    found: list[str] = []
    if isinstance(data, dict):
        for value in data.values():
            found.extend(extract_strings_from_json(value))
    elif isinstance(data, list):
        for item in data:
            found.extend(extract_strings_from_json(item))
    elif isinstance(data, str):
        found.append(data)
    return found


def inspect_json_files(root_path: Path, excluded_dirs: set[str]) -> list[dict]:
    url_pattern = re.compile(r"https?://[^\\s\\"'<>]+", re.IGNORECASE)
    json_reports: list[dict] = []

    for current_root, dirnames, filenames in os.walk(root_path):
        dirnames[:] = [d for d in dirnames if d not in excluded_dirs]

        for filename in filenames:
            file_path = Path(current_root) / filename
            if file_path.suffix.lower() != ".json":
                continue

            rel_path = str(file_path.relative_to(root_path))
            try:
                raw_text = file_path.read_text(encoding="utf-8")
                parsed = json.loads(raw_text)
                strings = extract_strings_from_json(parsed)
                urls: list[str] = []
                for text in strings:
                    urls.extend(url_pattern.findall(text))

                json_reports.append(
                    {
                        "file": rel_path,
                        "valid_json": True,
                        "urls_found_count": len(urls),
                        "sample_urls": urls[:10],
                        "error": None,
                    }
                )
            except (UnicodeDecodeError, json.JSONDecodeError) as exc:
                json_reports.append(
                    {
                        "file": rel_path,
                        "valid_json": False,
                        "urls_found_count": 0,
                        "sample_urls": [],
                        "error": str(exc),
                    }
                )

    return json_reports


def sanitize_filename(name: str) -> str:
    p = Path(name)
    stem = p.stem.strip().lower()
    stem = re.sub(r"[^\\w\\-]+", "_", stem)
    stem = re.sub(r"_+", "_", stem).strip("_")
    if not stem:
        stem = "file"
    return f"{stem}{p.suffix.lower()}"


def plan_renames(root_path: Path, excluded_dirs: set[str]) -> list[dict]:
    rename_plan: list[dict] = []
    planned_targets: set[Path] = set()

    for current_root, dirnames, filenames in os.walk(root_path):
        dirnames[:] = [d for d in dirnames if d not in excluded_dirs]
        current_dir = Path(current_root)

        for filename in filenames:
            src_path = current_dir / filename
            clean_name = sanitize_filename(filename)
            if clean_name == filename:
                continue

            dst_path = current_dir / clean_name
            counter = 1
            while dst_path.exists() or dst_path in planned_targets:
                base = Path(clean_name).stem
                ext = Path(clean_name).suffix
                dst_path = current_dir / f"{base}_{counter}{ext}"
                counter += 1

            planned_targets.add(dst_path)
            rename_plan.append(
                {
                    "from": str(src_path.relative_to(root_path)),
                    "to": str(dst_path.relative_to(root_path)),
                    "src_abs": str(src_path),
                    "dst_abs": str(dst_path),
                }
            )

    return rename_plan


def apply_renames(rename_plan: list[dict]) -> int:
    applied = 0
    for item in rename_plan:
        os.rename(item["src_abs"], item["dst_abs"])
        applied += 1
    return applied


def main() -> None:
    target_raw = input("أدخلي مسار المجلد المراد فحصه: ").strip().strip('"')
    root_path = Path(target_raw).resolve()
    if not root_path.exists() or not root_path.is_dir():
        print("خطأ: المسار غير موجود أو ليس مجلداً.")
        return

    excluded_dirs = {".git", "node_modules", "__pycache__", ".venv", "venv"}

    print("\\n1) جاري فحص ملفات JSON...")
    json_results = inspect_json_files(root_path, excluded_dirs)
    invalid_jsons = [item for item in json_results if not item["valid_json"]]
    print(f"   - عدد ملفات JSON المفحوصة: {len(json_results)}")
    print(f"   - عدد الملفات التالفة/غير الصالحة: {len(invalid_jsons)}")

    print("\\n2) معاينة خطة تنظيف أسماء الملفات (Dry-Run):")
    plan = plan_renames(root_path, excluded_dirs)
    print(f"   - عدد الملفات المرشحة لإعادة التسمية: {len(plan)}")
    for item in plan[:15]:
        print(f"     {item['from']}  --->  {item['to']}")

    if plan:
        confirm = input("\\nهل تريدين تنفيذ إعادة التسمية فعلياً الآن؟ (اكتبي yes للتأكيد): ").strip().lower()
        if confirm == "yes":
            count = apply_renames(plan)
            print(f"تمت إعادة تسمية {count} ملفاً بنجاح.")
        else:
            print("تم الإلغاء ولم يتم تعديل أي ملف.")

    report_path = Path(__file__).resolve().parent / "audit_v2_report.json"
    full_report = {
        "target_directory": str(root_path),
        "json_files_checked": len(json_results),
        "invalid_json_count": len(invalid_jsons),
        "json_details": json_results,
        "rename_candidates_count": len(plan),
        "rename_plan": [{"from": x["from"], "to": x["to"]} for x in plan],
    }
    report_path.write_text(json.dumps(full_report, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"\\nتم حفظ التقرير التفصيلي في: {report_path}")


if __name__ == "__main__":
    main()`,
      },
    ],
    securityAndExecutionTips: [
      "جرّبي إعادة التسمية في project_auditor_v2.py على نسخة احتياطية من المجلد أولاً قبل تشغيلها على مشروع حي.",
      "استخدمي التقرير audit_report.json لمعرفة أكثر الامتدادات استهلاكاً للمساحة قبل رفع أي مشروع على GitHub Pages أو Cloudflare Pages.",
    ],
  },
  {
    weekNumber: 2,
    title: "الأسبوع الثاني: البنية الخلفية المستقلة (Node.js + SQLite)",
    subtitle: "بناء API رفع ملفات وحفظ بيانات مستقل مع API Key وCORS ونسخ احتياطي",
    sourceSummary: "Node.js + Express + Multer + sqlite3 + CORS + dotenv (ومقارنتها بـ PocketBase)",
    deliverable: "خادم تخزين وAPI مستقل قابل لإعادة الاستخدام في أي مشروع جديد",
    checklist: [
      { id: "w2_c1", label: "إنشاء مشروع self_hosted_storage_api وتثبيت express وmulter وsqlite3 وcors وdotenv" },
      { id: "w2_c2", label: "تهيئة ملف .env بمفتاح API_KEY قوي وقائمة ALLOWED_ORIGINS وإضافته إلى .gitignore" },
      { id: "w2_c3", label: "تشغيل server.js واختبار /api/health ورفع ملف عبر POST /api/upload مع x-api-key" },
      { id: "w2_c4", label: "تشغيل backup.js وأخذ نسخة متسقة من storage.db ومجلد uploads" },
    ],
    sections: [
      {
        id: "w2_s1",
        title: "خطوات الإعداد والتشغيل",
        steps: [
          "أنشئي مجلد المشروع وثبّتي الحزم: express, multer, sqlite3, cors, dotenv.",
          "أعدّي ملف .env خارج المستودع العام وحددي حد الحجم المسموح (MAX_FILE_SIZE_MB).",
          "أنشئي backup.js لنسخ قاعدة البيانات ومجلد الملفات إلى مجلد backups بطابع زمني.",
          "شغّلي server.js واختبري الرفع عبر curl.exe أو Thunder Client مع ترويسة x-api-key.",
        ],
      },
    ],
    codeBlocks: [
      {
        id: "w2_init_ps",
        title: "الخطوة 1: إنشاء المشروع وتثبيت الحزم",
        language: "powershell",
        description: "أوامر التهيئة الأولى في PowerShell.",
        code: `mkdir C:\\Projects\\self_hosted_storage_api
cd C:\\Projects\\self_hosted_storage_api
npm init -y
npm install express multer sqlite3 cors dotenv`,
      },
      {
        id: "w2_env",
        title: "الخطوة 2: ملف الإعدادات البيئية .env",
        language: "env",
        description: "غيّري API_KEY إلى مفتاح طويل عشوائي وأضيفي .env إلى .gitignore فوراً.",
        code: `PORT=3001
API_KEY=change_this_to_a_strong_secret_key_2026
ALLOWED_ORIGINS=https://yourdomain.com,http://localhost:3000
MAX_FILE_SIZE_MB=15`,
      },
      {
        id: "w2_backup",
        title: "الخطوة 3: ملف النسخ الاحتياطي الآمن (backup.js)",
        language: "javascript",
        description: "ينسخ storage.db ومجلد uploads إلى مجلد backups بطابع زمني.",
        code: `const fs = require("fs");
const path = require("path");

const baseDir = __dirname;
const dbPath = path.join(baseDir, "storage.db");
const uploadsDir = path.join(baseDir, "uploads");
const backupsRoot = path.join(baseDir, "backups");

function createBackup() {
  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const targetFolder = path.join(backupsRoot, \`backup_\${timestamp}\`);
  fs.mkdirSync(targetFolder, { recursive: true });

  if (fs.existsSync(dbPath)) {
    fs.copyFileSync(dbPath, path.join(targetFolder, "storage.db"));
  }

  if (fs.existsSync(uploadsDir)) {
    const destUploads = path.join(targetFolder, "uploads");
    fs.cpSync(uploadsDir, destUploads, { recursive: true });
  }

  console.log(\`Backup completed successfully at: \${targetFolder}\`);
}

createBackup();`,
      },
      {
        id: "w2_server",
        title: "الخطوة 4: السيرفر الكامل (server.js)",
        language: "javascript",
        description: "يتضمن التحقق من x-api-key وCORS وتقييد الامتدادات وحجم الملفات.",
        code: `require("dotenv").config();
const express = require("express");
const multer = require("multer");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = Number(process.env.PORT || 3001);
const API_KEY = process.env.API_KEY || "";
const MAX_FILE_SIZE_MB = Number(process.env.MAX_FILE_SIZE_MB || 15);
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

const allowedOrigins = (process.env.ALLOWED_ORIGINS || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

const uploadsDir = path.join(__dirname, "uploads");
fs.mkdirSync(uploadsDir, { recursive: true });

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Origin not allowed by CORS"), false);
    },
  })
);

app.use(express.json());

const dbPath = path.join(__dirname, "storage.db");
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Failed to open SQLite database:", err.message);
    process.exit(1);
  }
});

db.serialize(() => {
  db.run(\`
    CREATE TABLE IF NOT EXISTS files (
      id TEXT PRIMARY KEY,
      original_name TEXT NOT NULL,
      stored_name TEXT NOT NULL,
      mime_type TEXT NOT NULL,
      size_bytes INTEGER NOT NULL,
      project_tag TEXT DEFAULT 'general',
      created_at TEXT NOT NULL
    )
  \`);
});

function requireApiKey(req, res, next) {
  const providedKey = req.header("x-api-key");
  if (!API_KEY || !providedKey || providedKey !== API_KEY) {
    return res.status(401).json({ error: "Unauthorized: Invalid or missing API key" });
  }
  return next();
}

const allowedExtensions = new Set([
  ".png", ".jpg", ".jpeg", ".webp", ".gif",
  ".pdf", ".json", ".txt", ".csv", ".mp3", ".wav", ".mp4",
]);

const storage = multer.diskStorage({
  destination: function (_req, _file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (_req, file, cb) {
    const ext = path.extname(file.originalname).toLowerCase();
    const safeId = crypto.randomUUID();
    cb(null, \`\${safeId}\${ext}\`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: MAX_FILE_SIZE_BYTES },
  fileFilter: function (_req, file, cb) {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!allowedExtensions.has(ext)) {
      return cb(new Error(\`File extension not allowed: \${ext}\`));
    }
    return cb(null, true);
  },
});

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", maxFileSizeMB: MAX_FILE_SIZE_MB });
});

app.post("/api/upload", requireApiKey, upload.single("file"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No valid file provided under field 'file'" });
  }

  const fileId = path.parse(req.file.filename).name;
  const projectTag = (req.body.project || "general").toString().slice(0, 60);
  const createdAt = new Date().toISOString();

  db.run(
    \`INSERT INTO files (id, original_name, stored_name, mime_type, size_bytes, project_tag, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)\`,
    [
      fileId,
      req.file.originalname,
      req.file.filename,
      req.file.mimetype,
      req.file.size,
      projectTag,
      createdAt,
    ],
    function (err) {
      if (err) {
        return res.status(500).json({ error: "Database insert failed" });
      }
      const baseUrl = \`\${req.protocol}://\${req.get("host")}\`;
      return res.status(201).json({
        id: fileId,
        project: projectTag,
        originalName: req.file.originalname,
        sizeBytes: req.file.size,
        url: \`\${baseUrl}/api/files/\${fileId}\`,
        createdAt,
      });
    }
  );
});

app.get("/api/files/:id", (req, res) => {
  const fileId = req.params.id;
  db.get("SELECT * FROM files WHERE id = ?", [fileId], (err, row) => {
    if (err) return res.status(500).json({ error: "Database error" });
    if (!row) return res.status(404).json({ error: "File not found" });
    const fullPath = path.join(uploadsDir, row.stored_name);
    if (!fs.existsSync(fullPath)) {
      return res.status(404).json({ error: "Stored file missing on disk" });
    }
    return res.sendFile(fullPath);
  });
});

app.get("/api/files", requireApiKey, (req, res) => {
  const projectFilter = req.query.project;
  const sql = projectFilter
    ? "SELECT id, original_name, mime_type, size_bytes, project_tag, created_at FROM files WHERE project_tag = ? ORDER BY created_at DESC"
    : "SELECT id, original_name, mime_type, size_bytes, project_tag, created_at FROM files ORDER BY created_at DESC";
  const params = projectFilter ? [projectFilter] : [];

  db.all(sql, params, (err, rows) => {
    if (err) return res.status(500).json({ error: "Database query failed" });
    return res.json({ count: rows.length, files: rows });
  });
});

app.delete("/api/files/:id", requireApiKey, (req, res) => {
  const fileId = req.params.id;
  db.get("SELECT * FROM files WHERE id = ?", [fileId], (err, row) => {
    if (err) return res.status(500).json({ error: "Database error" });
    if (!row) return res.status(404).json({ error: "File not found" });

    const fullPath = path.join(uploadsDir, row.stored_name);
    if (fs.existsSync(fullPath)) fs.unlinkSync(fullPath);

    db.run("DELETE FROM files WHERE id = ?", [fileId], function (delErr) {
      if (delErr) return res.status(500).json({ error: "Failed to delete record" });
      return res.json({ deleted: true, id: fileId });
    });
  });
});

app.use((err, _req, res, _next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ error: \`Upload error: \${err.message}\` });
  }
  if (err) return res.status(400).json({ error: err.message });
  return res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(\`Storage API running on http://localhost:\${PORT}\`);
});`,
      },
      {
        id: "w2_curl_test",
        title: "الخطوة 5: اختبار الرفع والنسخ الاحتياطي عبر PowerShell",
        language: "powershell",
        description: "تشغيل السيرفر واختبار رفع ملف فعلي وتشغيل النسخة الاحتياطية.",
        code: `node server.js

# في نافذة طرفية ثانية لاختبار الرفع:
curl.exe -X POST "http://localhost:3001/api/upload" \`
  -H "x-api-key: change_this_to_a_strong_secret_key_2026" \`
  -F "project=shamsna" \`
  -F "file=@C:\\path\\to\\sample.png"

# لأخذ نسخة احتياطية:
node backup.js`,
      },
    ],
    securityAndExecutionTips: [
      "لا تضعي API_KEY أبداً داخل كود المتصفح (Frontend) في موقع عام؛ اجعلي الرفع والإدارة تمر عبر خادمكِ أو لوحة محمية.",
      "ملاحظة إضافية للملفات الحساسة: مسار GET /api/files/:id في المثال أعلاه عام لعرض الصور والوسائط، فإذا كان الملف خاصاً أضيفي له requireApiKey أو توقيعاً مؤقتاً.",
      "القائمة allowedExtensions تمنع رفع الملفات التنفيذية مثل .exe و.sh و.php لحماية السيرفر.",
    ],
  },
  {
    weekNumber: 3,
    title: "الأسبوع الثالث: التصميم السريع والهوية البصرية ($0)",
    subtitle: "مكتبة قوالب موحدة عبر Photopea وInkscape دون اشتراكات شهرية",
    sourceSummary: "Photopea (PSD عبر المتصفح) + Inkscape (شعارات SVG) + نظام الألوان والخطوط",
    deliverable: "3 قوالب بصرية مصدرية (بطاقة عرض خدمة، غلاف منشور، بانر تعريفي)",
    checklist: [
      { id: "w3_c1", label: "تثبيت لوحة من 3–4 ألوان وتدرج خط واضح وهوامش أمان 6%–8% لكل مشروع" },
      { id: "w3_c2", label: "بناء مجلد visual_templates (source_psd_xcf / source_svg / exports_ready)" },
      { id: "w3_c3", label: "تصميم قالب 1080×1350 في Photopea بطبقات BG وContent وBranding وحفظه كـ PSD" },
      { id: "w3_c4", label: "تصميم شعار/أيقونة في Inkscape وتحويل النصوص إلى مسارات وحفظها كـ SVG وPNG" },
    ],
    sections: [
      {
        id: "w3_s1",
        title: "1. تأسيس نظام الهوية البصرية قبل التصميم",
        steps: [
          "اختاري 3 إلى 4 ألوان فقط: لون أساسي (Primary)، لون تمييز للأزرار/الوسوم (Accent)، لون خلفية، ولون نص عالي التباين.",
          "ثبّتي خطين أو وزنين: وزن Bold/SemiBold للعناوين، وRegular للنصوص.",
          "التزمي بهوامش داخلية 6%–8% وتجنبي وضع نصوص مهمة أسفل منشورات Reels أو Stories.",
        ],
      },
      {
        id: "w3_s2",
        title: "2. خطوات بناء القوالب في Photopea (photopea.com)",
        steps: [
          "أنشئي مشروعاً جديداً بمقاس 1080×1350 (أو 1200×630 للغلاف الأفقي) بدقة 72 DPI.",
          "قسّمي الطبقات إلى 3 مجلدات: BG (الخلفية)، Content (العنوان + 3–5 نقاط + السعر/الفئة)، وBranding (الشعار والمعرف).",
          "لقص أي صورة داخل إطار دون تشويه: ضعي طبقة الصورة فوق الشكل ثم بالزر الأيمن Clipping Mask واستخدمي V للتحريك وCtrl+T للحجم.",
          "احفظي المصدر عبر File > Save as PSD في source_psd_xcf، وصدّري للنشر عبر Export as PNG/JPG (85%–90%) في exports_ready.",
        ],
      },
      {
        id: "w3_s3",
        title: "3. خطوات الشعارات والفيكتور في Inkscape (inkscape.org)",
        steps: [
          "افتحي مستنداً بمقاس 1000×1000 وفعّلي شبكة المحاذاة Snap، واضبطي الحدود من Fill and Stroke (Shift+Ctrl+F).",
          "قبل التصدير، حددي أي نص واضغطي Path > Object to Path (Shift+Ctrl+C) حتى لا يتغير الخط على أي جهاز آخر.",
          "احفظي النسخة الأصلية بصيغة SVG في source_svg، وصدّري نسخة شفافة PNG عبر Shift+Ctrl+E عند الحاجة.",
        ],
      },
    ],
    codeBlocks: [
      {
        id: "w3_folder_tree",
        title: "هيكل مجلد القوالب البصرية القابلة لإعادة الاستخدام",
        language: "plaintext",
        description: "احفظي ملفات المصدر منفصلة عن ملفات النشر لتسريع التعديل في المرات القادمة.",
        code: `C:\\Projects\\visual_templates
├── source_psd_xcf/   # ملفات Photopea (.psd) و GIMP (.xcf) القابلة للتعديل
├── source_svg/       # شعارات وأيقونات Inkscape (.svg)
└── exports_ready/    # صور PNG و JPG الجاهزة للنشر (85%-90%)`,
      },
    ],
    securityAndExecutionTips: [
      "لا تصممي منشوراً من الصفر كل مرة: افتحي ملف PSD أو SVG القابل للتعديل وغيّري النص فقط.",
      "إذا كان النص فوق صورة متداخلة، أضيفي طبقة داكنة أو فاتحة شبه شفافة (Opacity 40%–75%) خلف النص لرفع التباين.",
      "اجعلي الصورة تحمل فكرة واحدة مركّزة؛ والتفاصيل الطويلة توضع في وصف المنشور (Caption).",
    ],
  },
  {
    weekNumber: 4,
    title: "الأسبوع الرابع: هندسة الأوامر وخطة 30 يوماً",
    subtitle: "نظام إنتاج محتوى متكامل يربط البرومبت المنظم بقوالب الأسبوع الثالث",
    sourceSummary: "Master System Prompt (Hook + Script + CTA) على 3 دفعات × 10 أيام",
    deliverable: "خطة محتوى 30 يوماً جاهزة للنشر والتنفيذ مع قوالب بصرية موحدة",
    checklist: [
      { id: "w4_c1", label: "كتابة ملخص من 10–15 سطراً عن المشروع والجمهور و3 حسابات مرجعية" },
      { id: "w4_c2", label: "تشغيل برومبت النظام وتوليد الدفعة الأولى (الأيام 1–10) ومراجعتها بشرياً" },
      { id: "w4_c3", label: "إكمال الدفعتين (11–20) و(21–30) في نفس الجلسة للحفاظ على جودة السياق" },
      { id: "w4_c4", label: "إنتاج أول 3 منشورات/ريلز بدمج Script الجاهز مع قوالب Photopea/Inkscape" },
    ],
    sections: [
      {
        id: "w4_s1",
        title: "هيكل كل يوم في خطة الـ 30 يوماً",
        steps: [
          "اليوم والمحور: تعريفي، مشكلة وحل، مقارنة/آلية، عرض خدمة، أو مثال عملي.",
          "Hook: جملة افتتاحية مباشرة لأول 2–3 ثوانٍ تخاطب حاجة حقيقية.",
          "Script: تسلسل مختصر (المشكلة ← الحل ← الخطوة العملية) في 3 إلى 5 جمل دون مبالغة.",
          "CTA: خطوة تالية واضحة ومحددة (طلب عرض توضيحي، حفظ المنشور، أو زيارة الرابط).",
        ],
      },
    ],
    codeBlocks: [
      {
        id: "w4_master_prompt",
        title: "برومبت النظام المتكامل لخطة 30 يوماً (جاهز للنسخ والتعبئة)",
        language: "plaintext",
        description: "انسخي القالب واستبدلي النص بين [...] ببيانات مشروعكِ الفعلي.",
        code: `أنت خبير استراتيجي في المحتوى والتسويق الرقمي وصياغة العروض للخدمات والمنتجات التقنية والهندسية.
مهمتك هي بناء خطة محتوى كاملة لمدة 30 يوماً (ريلز / مقاطع قصيرة أو منشورات قصيرة قابلة للتحويل إلى ريلز) لمشروعي وفق المعطيات التالية:

1. معلومات المشروع / الخدمة / المنتج:
- اسم المشروع: [اكتبي الاسم هنا]
- ما الذي يقدمه بدقة؟ [اشرحي الخدمة أو المنتج وما يحله للعميل]
- ما الذي يميزه أو يجعل تنفيذه واقعياً وواضحاً؟ [مثال: سرعة التنفيذ، تخصيص كامل، شفافية في التكلفة]
- ما الذي لا يشمله العرض أو يجب توضيحه بشفافية؟ [مثال: رسوم المتاجر أو بوابات الدفع أو الشروط الخاصة]

2. الجمهور المستهدف:
- من هو العميل المثالي؟ [الفئة، المجال، مستوى الخبرة التقنية]
- ما أبرز مشاكله أو مخاوفه قبل الشراء أو الاستخدام؟ [مثال: ضياع الوقت، ارتفاع التكلفة، عدم وضوح النتائج]

3. تحليل المنافسين / الحسابات المرجعية (3 أنماط):
- [وصف أو أسلوب الحساب المرجعي الأول وما ينجح فيه أو ينقصه]
- [وصف أو أسلوب الحساب المرجعي الثاني]
- [وصف أو أسلوب الحساب المرجعي الثالث]

4. قواعد الصياغة والإخراج:
- اكتب باللغة العربية الفصحى الواضحة والعملية.
- تجنب العبارات التسويقية المبالغ فيها أو الوعود غير الواقعية.
- وزّع الـ 30 يوماً بتوازن بين: (توعية وحل مشكلة، شرح آلية/مقارنة، عرض مزايا الخدمة، إجابة عن اعتراضات، ودعوات مباشرة للتواصل).
- لكل يوم من (اليوم 1 إلى اليوم 30)، قدّم الناتج بالصيغة التالية تحديداً:
  * اليوم [X] — [النوع]:
  * Hook: [جملة افتتاحية قوية ومباشرة]
  * Script: [نص قصير مترابط في 3 إلى 5 جمل عملية]
  * CTA: [دعوة واضحة ومحددة للخطوة التالية]

ابدأ بتلخيص فهمك لهوية المشروع والجمهور في 4 أسطر، ثم قدّم خطة الأيام من 1 إلى 10 أولاً، وبعد تأكيدي أكمل الأيام من 11 إلى 20 ثم من 21 إلى 30 حتى تكون الجودة عالية ومفصلة.`,
      },
    ],
    securityAndExecutionTips: [
      "تقسيم التوليد إلى 3 دفعات (10 أيام في كل مرة) يمنع ضعف التفاصيل في الأيام الأخيرة.",
      "لا تحمّلي ملفات .zip أو سكربتات مجهولة من الرسائل الخاصة بدعوى «أدوات جاهزة»؛ البرومبت النصي المباشر آمن 100%.",
      "بعد نشر أول 7–10 مواد، راقبي أي Hook حقق استفسارات حقيقية وركّزي على نمطه.",
    ],
  },
];

export const GOLDEN_LEARNING_RULES = [
  {
    id: "rule_20_80",
    title: "قاعدة 20% نظري / 80% تطبيق",
    description:
      "لا تشاهدي أكثر من محاضرة أو درس واحد دون كتابة كود أو تنفيذ نموذج عملي مرتبط بمشروع حقيقي لديكِ.",
  },
  {
    id: "rule_5_lines",
    title: "التوثيق الشخصي المختصر (بطاقة 5 أسطر)",
    description:
      "لكل أداة أو مساق تتعلمينه، اكتبي بطاقة قصيرة: ماذا يفعل؟ متى أحتاجه؟ وأهم أمرين أو اختصارين فيه.",
  },
  {
    id: "rule_read_later",
    title: "تجنّب التشتت أثناء وقت التنفيذ",
    description:
      "إذا صادفتِ أداة جديدة بدافع الفضول أثناء العمل على مشروعكِ، ضعيها في قائمة «للقراءة لاحقاً» ولا تقطعي خطتكِ الحالية.",
  },
];

export interface SkillMonetizationItem {
  id: string;
  order: number;
  title: string;
  readinessStatus: "جاهز للبيع فوراً" | "مسرّع ربحية وتوفير" | "ضوابط ومخاطر مستبعدة";
  archiveOrigin: string;
  acquiredSkill: string;
  howToEarn: string[];
  whereToSell: string;
  stepByStep: string[];
  guidelines: string;
  referenceLinks: Array<{ label: string; url: string }>;
  readyOffer?: {
    packageBasic: string;
    packageStandard: string;
    packagePro: string;
    notIncluded: string;
    adCopy: string;
  };
}

export const SKILL_MONETIZATION_MATRIX: SkillMonetizationItem[] = [
  {
    id: "mon_web_apps",
    order: 1,
    title: "بناء تطبيقات الويب والمواقع السريعة والنشر السحابي",
    readinessStatus: "جاهز للبيع فوراً",
    archiveOrigin: "مواقع وتطبيقات عبر AI App Builders + GitHub + GitHub Pages / Cloudflare Pages + ربط النطاقات",
    acquiredSkill:
      "تحويل فكرة أو صفحة تعريفية أو أداة تفاعلية إلى موقع ويب حي متصل بنطاق مخصص واستضافة سريعة بتكلفة تشغيلية منخفضة.",
    howToEarn: [
      "بيع مواقع تعريفية أو صفحات هبوط لعيادات وأطباء ومتاجر ومهندسين بباقات متدرجة.",
      "تحقيق دخل من أدوات ويب تفاعلية عبر الإعلانات أو تحويل الزوار إلى عملاء خدمات واستشارات.",
    ],
    whereToSell: "محلياً عبر Instagram وWhatsApp Business والمجموعات المتخصصة، وعبر مستقل وخمسات وFiverr وUpwork.",
    stepByStep: [
      "جهّزي نموذجاً أولياً حياً (Prototype) لمجال محدد (موقع عيادة، متجر محلي، أو صفحة خدمات).",
      "حددي 3 باقات واضحة (أساسية، متكاملة بنطاق مخصص، مخصصة بحاسبة أو تقارير) مع ذكر ما لا يشمله السعر.",
      "اعرضي المشكلة التي يحلها الموقع للعميل (ثقة أعلى وسهولة حجز/تواصل).",
      "اختبري النسخة على رابط تجريبي وعلى الجوال قبل ربط النطاق والتسليم النهائي.",
    ],
    guidelines:
      "لا تسلّمي مشروعاً دون اختبار كل الروابط والنماذج على الهاتف والكمبيوتر والاتفاق المسبق على تكلفة تجديد النطاق.",
    referenceLinks: [
      { label: "Cloudflare Pages", url: "https://pages.cloudflare.com" },
      { label: "GitHub Pages", url: "https://pages.github.com" },
    ],
    readyOffer: {
      packageBasic: "باقة أساسية ($25–$40): صفحة هبوط تعريفية متجاوبة مع أزرار واتساب وخريطة الموقع.",
      packageStandard: "باقة متكاملة ($60–$90): موقع متعدد الأقسام + ربط نطاقك المخصص + تهيئة SEO أساسية.",
      packagePro: "باقة مخصصة ($120+): الموقع + حاسبة تفاعلية أو نموذج طلبات متصل بلوحة بيانات.",
      notIncluded: "لا يشمل السعر رسوم شراء/تجديد الدومين السنوية أو الاشتراكات المدفوعة لطرف ثالث.",
      adCopy:
        "هل يحتاج نشاطك (عيادة / متجر / مكتب هندسي) إلى موقع واضح يرفع ثقة العملاء ويسهّل التواصل عبر واتساب؟ أصمّم لك موقعاً سريعاً ومتجاوباً على الجوال مع نشره على رابط رسمي خلال أيام، بباقات واضحة تبدأ من باقة الانطلاق. راسلني الآن لمشاهدة نموذج حي.",
    },
  },
  {
    id: "mon_eng_calc",
    order: 2,
    title: "بناء الحاسبات الهندسية والأدوات التفاعلية وتصدير تقارير PDF",
    readinessStatus: "جاهز للبيع فوراً",
    archiveOrigin: "حاسبات الطاقة الشمسية والتعرفة، شجرة القرار EMV، قدرة العملية Cpk، وانبعاثات النقل CO2",
    acquiredSkill:
      "ترجمة المعادلات الهندسية والإحصائية والمالية إلى واجهة ويب تفاعلية سهلة الإدخال تُخرج نتائج دقيقة وتقريراً منظماً للطباعة أو PDF.",
    howToEarn: [
      "بيع حاسبات مخصصة لمكاتب هندسية أو شركات طاقة أو مقاولين كأداة داخلية أو لعملائهم.",
      "استخدام الحاسبة كأداة جذب مجانية تقود إلى دراسة أو استشارة هندسية مدفوعة أو تقرير تفصيلي.",
    ],
    whereToSell: "شركات ومكاتب الطاقة والهندسة والمقاولات والخدمات اللوجستية عبر LinkedIn والتواصل المباشر ومستقل وUpwork.",
    stepByStep: [
      "راجعي المعادلات والوحدات والحالات الحدية (مثل القيم الصفرية أو السالبة) بدقة هندسية.",
      "صمّمي واجهة إدخال واضحة بالعربية أو الإنجليزية مع إظهار الافتراضات المستخدمة.",
      "أضيفي زر تصدير تقرير منسق (PDF/طباعة) يتضمن المدخلات والنتائج والتنبيهات.",
      "صوّري مقطعاً قصيراً يوضح عمل الأداة خلال ثوانٍ لعرضه على الشركات المستهدفة.",
    ],
    guidelines:
      "أضيفي تنبيهاً صريحاً في التقرير بأن النتائج تعتمد على المدخلات والافتراضات المحددة ولا تغني عن المراجعة الميدانية المعتمدة.",
    referenceLinks: [{ label: "مستقل", url: "https://mostaql.com" }],
    readyOffer: {
      packageBasic: "أداة حساب فردية ($40–$60): واجهة إدخال لمعادلة واحدة + عرض النتائج الفوري.",
      packageStandard: "أداة مع تقرير PDF ($80–$120): الحساب + جدول افتراضات + زر تصدير تقرير احترافي بشعار الشركة.",
      packagePro: "حزمة حاسبات متكاملة ($180+): عدة حاسبات في لوحة واحدة مع تخصيص الهوية واللغة.",
      notIncluded: "لا يشمل الاعتماد الهندسي الميداني الموقع أو التراخيص الحكومية.",
      adCopy:
        "حوّل الجداول الهندسية أو المالية المعقدة في مكتبك إلى أداة ويب تفاعلية تحسب التكاليف والجدوى وتُصدر تقرير PDF جاهزاً لعملائك بضغطة زر. اطلب نموذج تجربة حي يناسب مجال عملك الآن.",
    },
  },
  {
    id: "mon_branding_cards",
    order: 3,
    title: "الهويات البصرية والمحتوى ثنائي اللغة والبطاقات الرقمية",
    readinessStatus: "جاهز للبيع فوراً",
    archiveOrigin: "تصميم الهويات، الشعارات، المحتوى العربي/الإنجليزي، وبطاقات الأعمال الرقمية",
    acquiredSkill:
      "بناء حزمة انطلاق متكاملة لمشروع أو مهني تجمع الشعار، لوحة الألوان، النصوص التسويقية، وبطاقة أعمال رقمية تفاعلية.",
    howToEarn: [
      "بيع باقة «انطلاقة سريعة لمشروع أو عيادة» (شعار + بطاقة رقمية + 3 قوالب منشورات) بسعر واضح.",
      "تقديم خدمة كتابة ومحتوى تسويقي ثنائي اللغة (عربي/إنجليزي) شهرياً.",
    ],
    whereToSell: "Instagram، TikTok، WhatsApp، وFiverr / Upwork / خمسات / كفيل.",
    stepByStep: [
      "أنشئي نموذجاً حياً لبطاقة أعمال رقمية تضم الاسم، التخصص، أزرار واتساب/اتصال، والخدمات.",
      "جهّزي 3 عينات هوية (طبي، تقني/هندسي، تجاري) لعرض التنوع في معرض الأعمال.",
      "حددي بوضوح ماذا يستلم العميل (صيغ SVG/PNG/PDF وعدد التعديلات المشمولة).",
    ],
    guidelines:
      "اتفقي مسبقاً على عدد جولات التعديل (مثلاً تعديلان مشمولان) حتى لا يستهلك التعديل المفتوح وقت المشروع.",
    referenceLinks: [
      { label: "Photopea", url: "https://www.photopea.com" },
      { label: "Inkscape", url: "https://inkscape.org" },
    ],
    readyOffer: {
      packageBasic: "بطاقة أعمال رقمية ($15–$25): صفحة تعريفية سريعة برمز QR وأزرار التواصل.",
      packageStandard: "باقة الانطلاق ($45–$70): شعار فيكتور SVG + لوحة ألوان + بطاقة رقمية + 3 قوالب سوشيال.",
      packagePro: "حزمة ثنائية اللغة ($95+): الباقة المتكاملة + صياغة النصوص بالعربية والإنجليزية.",
      notIncluded: "لا يشمل تكلفة الطباعة الورقية أو رسوم الإعلانات الممولة.",
      adCopy:
        "باقة الانطلاق السريع لمشروعك أو عيادتك: شعار نظيف + بطاقة أعمال رقمية تفاعلية + 3 قوالب منشورات جاهزة للتعديل خلال 3 أيام فقط، بتسليم احترافي بالعربية أو الإنجليزية.",
    },
  },
  {
    id: "mon_docs_structuring",
    order: 4,
    title: "التنظيم المعرفي، التحرير، الرقمنة، والتوثيق الفني",
    readinessStatus: "جاهز للبيع فوراً",
    archiveOrigin: "تفريغ ورقمنة الوثائق التنظيمية والأدلة وتنسيق الأوراق العلمية والبحثية",
    acquiredSkill:
      "تحويل الملفات المبعثرة والمصورة أو الوثائق الطويلة إلى مراجع رقمية منظمة، دقيقة، وسهلة البحث والأرشفة.",
    howToEarn: [
      "رقمنة وتنظيم أدلة العمل واللوائح للشركات والعيادات والمؤسسات.",
      "تنسيق المراجع والجداول وتلخيص المواد والأوراق العلمية والبحثية.",
    ],
    whereToSell: "مستقل، خمسات، كفيل، Upwork، Fiverr، والتواصل المباشر مع المكاتب الاستشارية والباحثين.",
    stepByStep: [
      "حددي تخصص الوثائق (أدلة إدارية، تقارير هندسية، أو أوراق بحثية).",
      "جهّزي عينة قبل/بعد مجهولة البيانات تظهر دقة التنسيق والجداول والفهرسة.",
      "سعّري بالصفحة أو بالمشروع بعد معاينة وضوح الملف الأصلي، وراجعي الأرقام مرتين قبل التسليم.",
    ],
    guidelines: "التزمي بالسرية التامة لملفات العملاء واحذفي النسخ المؤقتة فور انتهاء المشروع إلا بإذن صريح.",
    referenceLinks: [
      { label: "خمسات", url: "https://khamsat.com" },
      { label: "مستقل", url: "https://mostaql.com" },
    ],
    readyOffer: {
      packageBasic: "تنسيق ورقمنة 10 صفحات ($10–$15): تحويل PDF/صور إلى Word منسق بعناوين وجداول.",
      packageStandard: "تنظيم دليل عمل متكامل ($35–$60): حتى 40 صفحة مع فهرس آلي وتوحيد الهوية البصرية.",
      packagePro: "توثيق ومراجعة بحثية ($75+): هيكلة كاملة، مراجعة الجداول والرموز، وملخص تنفيذي.",
      notIncluded: "لا يشمل التأليف العلمي نيابةً عن الباحث أو الترجمة المحلفة المعتمدة.",
      adCopy:
        "هل لديكِ ملفات مصورة أو مستندات مبعثرة تحتاج إلى تحويلها لمرجع Word أو PDF منظم وسهل البحث؟ أقدّم خدمة الرقمنة والتنسيق الاحترافي بدقة مراجعة كاملة للأرقام والجداول وتسليم سريع.",
    },
  },
  {
    id: "mon_reels_claude",
    order: 5,
    title: "أتمتة خطط المحتوى الشهرية (30 ريل) بالذكاء الاصطناعي",
    readinessStatus: "جاهز للبيع فوراً",
    archiveOrigin: "منهجية تخطيط 30 ريل عبر Claude (هوية البراند + الجمهور + 3 منافسين)",
    acquiredSkill:
      "بناء برومبت نظام منظم يستخرج زوايا المحتوى ويحوّلها إلى تقويم 30 يوماً (Hook + Script + CTA).",
    howToEarn: [
      "بيع خدمة «خطة محتوى 30 يوماً جاهزة للتصوير والنشر» للمتاجر والعيادات وصناع المحتوى.",
      "تسويق خدماتكِ ومشاريعكِ الشخصية بانتظام دون توقف الأفكار.",
    ],
    whereToSell: "خمسات، كفيل، Fiverr، وصفحات الأعمال على Instagram وLinkedIn.",
    stepByStep: [
      "اجمعي بيانات العميل: المنتج، الجمهور، الاعتراضات الشائعة، و3 حسابات منافسة.",
      "شغّلي البرومبت على 3 دفعات (1–10، ثم 11–20، ثم 21–30) للحفاظ على عمق النصوص.",
      "نقّحي النصوص بشرياً ورتبيها في جدول واضح مع إرشادات التصميم أو التصوير.",
    ],
    guidelines:
      "وضّحي للعميل أن المسلّم هو نصوص وسيناريوهات وليس مونتاج فيديو ما لم يطلب باقة التصميم؛ ولا تحمّلي ملفات .zip مجهولة من الرسائل الخاصة.",
    referenceLinks: [{ label: "Claude", url: "https://claude.ai" }],
    readyOffer: {
      packageBasic: "خطة 10 أيام ($10–$15): 10 أفكار ريلز مع Hook وScript وCTA مخصصة لمجالك.",
      packageStandard: "خطة شهر كامل 30 يوماً ($25–$40): تقويم منظم في جدول مع تحليل 3 منافسين.",
      packagePro: "خطة شهر + 10 قوالب تصميم ($65+): السيناريوهات + 10 أغلفة/بطاقات مصممة عبر Photopea.",
      notIncluded: "لا يشمل التصوير الفعلي أو إدارة الحساب والنشر اليومي أو الإعلانات الممولة.",
      adCopy:
        "توقف عن الحيرة اليومية أمام الكاميرا: جهّز خطة محتوى كاملة لـ 30 يوماً مخصصة لهوية مشروعك وجمهورك (جملة جذب + سيناريو قصير + دعوة إجراء) في جدول منظم وجاهز للتنفيذ فوراً.",
    },
  },
  {
    id: "mon_backend_sqlite",
    order: 6,
    title: "بنية تخزين الملفات وواجهات API المستقلة ($0 رسوم سحابية إضافية)",
    readinessStatus: "جاهز للبيع فوراً",
    archiveOrigin: "معمارية Node.js + Express + Multer + SQLite + بدائل PocketBase وAppwrite",
    acquiredSkill:
      "تشغيل خادم ملفات وAPI مستقل مؤمّن بمفاتيح x-api-key وCORS وفحص الامتدادات مع نسخ احتياطي دوري.",
    howToEarn: [
      "خفض التكاليف التشغيلية لمشاريعكِ عند نمو الملفات والطلبات.",
      "تقديم خدمة إعداد أو ترحيل API خفيف ورفع ملفات للمشاريع الناشئة ومواقع الويب الصغيرة.",
    ],
    whereToSell: "مستقل، Upwork، Fiverr، أو مباشرةً لمطوري ومالكي المشاريع المستقلة.",
    stepByStep: [
      "شغّلي واختبري حزمة self_hosted_storage_api (أو PocketBase للمشاريع الفردية السريعة).",
      "جهّزي توثيقاً بسيطاً لنقاط النهاية ومثال رفع ملف وتجربة استعادة backup.js.",
      "اعرضي الخدمة كحل اقتصادي يغني أصحاب المواقع الصغيرة عن تعقيد الفوترة.",
    ],
    guidelines:
      "لا ترفعي ملف .env إلى مستودع عام، وتأكدي من ملاءمة SQLite/PocketBase للخادم المفرد، وحماية مسارات الملفات الخاصة.",
    referenceLinks: [
      { label: "PocketBase", url: "https://pocketbase.io" },
      { label: "Appwrite", url: "https://appwrite.io" },
    ],
    readyOffer: {
      packageBasic: "تنصيب PocketBase أو API مصغّر ($35–$50): رفع ملفات + قاعدة SQLite + مفتاح وصول.",
      packageStandard: "API مخصص + لوحة توثيق ($70–$110): قيود امتدادات وحجم + CORS + سكربت نسخ احتياطي.",
      packagePro: "ربط متكامل مع الواجهة ($140+): السيرفر + الربط الكامل مع موقع أو تطبيق العميل.",
      notIncluded: "لا يشمل رسوم استضافة السيرفر/VPS أو النطاق.",
      adCopy:
        "احصل على نظام رفع ملفات وواجهات API مستقل لموقعك أو تطبيقك بقاعدة SQLite خفيفة، مع حماية API Key وتقييد أنواع الملفات ونسخ احتياطي دوري — دون فواتير تخزين متصاعدة.",
    },
  },
  {
    id: "mon_open_design_products",
    order: 7,
    title: "بيع المنتجات الرقمية وخدمات التصميم بأدوات مجانية 100%",
    readinessStatus: "جاهز للبيع فوراً",
    archiveOrigin: "Photopea + Inkscape + GIMP + Kdenlive + Blender + Payhip + Gumroad + ArtCraft",
    acquiredSkill:
      "تصميم الشعارات والمنشورات والمونتاج والقوالب الرقمية بتكلفة $0 وبيعها بملكية تجارية كاملة دون حد أدنى مرتفع للسحب.",
    howToEarn: [
      "بيع حزم قوالب وجداول وأدلة رقمية على Payhip (سحب مباشر بلا حد أدنى) أو Gumroad.",
      "تقديم خدمات تعديل الصور والشعارات والمونتاج بدون علامة مائية على خمسات وكفيل وFiverr.",
    ],
    whereToSell: "Payhip، Gumroad، خمسات، كفيل، Fiverr، وحساباتكِ الاجتماعية.",
    stepByStep: [
      "صمّمي منتجاً يحل مشكلة واضحة (قوالب سيرة ذاتية، منظم ميزانية، أو بطاقات عرض).",
      "صدّري المخرجات النظيفة من Photopea/Inkscape/Kdenlive واحفظي الملفات المصدرية.",
      "ارفعيه على Payhip بسعر $5–$15 مع صور معاينة واضحة، وروّجي له في المجتمعات المهتمة.",
    ],
    guidelines:
      "يفضّل Payhip للمبالغ دون $100 لعدم وجود حد السحب الأسبوعي ($100 في Gumroad)، ولا تعتمدي على ArtCraft الألفا في التسليمات الحرجة دون نسخ احتياطي.",
    referenceLinks: [
      { label: "Payhip", url: "https://payhip.com" },
      { label: "Photopea", url: "https://www.photopea.com" },
      { label: "GIMP", url: "https://www.gimp.org" },
    ],
    readyOffer: {
      packageBasic: "تعديل أو تصميم سريع ($5–$10): تعديل 5 صور أو غلاف خدمة بـ Photopea/GIMP.",
      packageStandard: "حزمة قوالب رقمية جاهزة ($9–$15): 5 قوالب قابلة للتعديل + دليل استخدام.",
      packagePro: "مونتاج وفيديو تعريفي ($25–$45): مونتاج ريل/فيديو احترافي بـ Kdenlive بدون علامة مائية.",
      notIncluded: "لا يشمل شراء خطوط أو صور مخزون مدفوعة إلا بطلب وميزانية منفصلة.",
      adCopy:
        "خدمات تصميم سريعة ومونتاج فيديو احترافي بدون علامة مائية، أو قوالب رقمية جاهزة للتعديل الفوري توفر ساعات من وقتك — بتسليم خلال 24 ساعة وبأسعار واضحة.",
    },
  },
  {
    id: "mon_python_mit",
    order: 8,
    title: "خدمات الأتمتة وفحص البيانات ببايثون (MIT OCW + Class Central)",
    readinessStatus: "جاهز للبيع فوراً",
    archiveOrigin: "مساقات MIT 6.0001 / 6.100L + Class Central + أدوات project_auditor",
    acquiredSkill:
      "كتابة سكربتات Python 3 لتنظيف البيانات، فحص الملفات وJSON، أتمتة التقارير، وتنظيم المجلدات.",
    howToEarn: [
      "بيع خدمة كتابة سكربتات أتمتة صغيرة أو تنظيف ملفات CSV/Excel/JSON للعملاء.",
      "بناء أدوات مساعدة داخلية للمشاريع والمكاتب الهندسية.",
    ],
    whereToSell: "مستقل، Upwork، Fiverr، والتواصل المباشر مع أصحاب المتاجر والبيانات.",
    stepByStep: [
      "أكملي التمارين الأساسية من MIT 6.100L وطبّقي على مشاريع ملفات حقيقية.",
      "اعرضي project_auditor_v2.py (مع ميزة Dry-Run الآمنة) كعينة أعمال في GitHub.",
      "قدّمي عروضاً لمشاريع «تنظيف ملفات بيانات» أو «أتمتة تقارير متكررة بـ Python».",
    ],
    guidelines: "MIT OCW يمنح المهارة لا الشهادة؛ ركّزي على نماذج كود موثوقة في GitHub لإثبات قدرتكِ للعملاء.",
    referenceLinks: [
      { label: "MIT OCW", url: "https://ocw.mit.edu" },
      { label: "Class Central", url: "https://www.classcentral.com" },
    ],
    readyOffer: {
      packageBasic: "سكربت أتمتة صغير ($15–$25): معالجة أو تنظيف ملف CSV/JSON مع تقرير نتائج.",
      packageStandard: "أداة تنظيم وفحص ملفات ($40–$65): سكربت بواجهة سطر أوامر + معاينة Dry-Run + دليل تشغيل.",
      packagePro: "أتمتة تقارير متكاملة ($90+): دمج عدة مصادر بيانات وتصدير تقارير دورية.",
      notIncluded: "لا يشمل كشط مواقع محظورة بشروط الاستخدام أو تجاوز أنظمة حماية.",
      adCopy:
        "تخلّص من العمل اليدوي المتكرر على مئات الملفات وجداول CSV/JSON: أكتب لك سكربت بايثون نظيفاً وموثقاً يفحص البيانات وينظفها ويصدر تقاريرك خلال ثوانٍ.",
    },
  },
  {
    id: "mon_offer_packaging",
    order: 9,
    title: "صياغة عروض المنتجات الجاهزة للتشغيل بشفافية كاملة",
    readinessStatus: "جاهز للبيع فوراً",
    archiveOrigin: "بنية إعلان المنتجات الجاهزة للتخصيص (نموذج تطبيق متجر قابل للتخصيص)",
    acquiredSkill:
      "كتابة عرض بيعي محترف لمنتج أو قالب جاهز يوازن بين سرعة التسليم ووضوح السعر وما لا يشمله العرض.",
    howToEarn: [
      "تطبيق نفس الصياغة الشفافة عند بيع قوالب المواقع أو الحاسبات أو الأنظمة الجاهزة لأصحاب المتاجر المحلية.",
      "العمل بشراكة تسويقية/تقنية واضحة العقد فقط بعد التحقق من حقوق الملكية والدعم.",
    ],
    whereToSell: "حسابات المتاجر المحلية على Instagram وFacebook وWhatsApp Business.",
    stepByStep: [
      "رتّبي الإعلان في 5 كتل: الجاهزية ← الفئة المستهدفة ← المزايا بنقاط ← ملاحظات مهمة (ما لا يشمله السعر) ← السعر والتواصل.",
      "صوّري فيديو تجربة حية قصيراً للعرض قبل نشر الإعلان.",
      "اكتبي تفاصيل الملكية الفكرية وتكاليف النشر/بوابات الدفع في اتفاق واضح قبل استلام عربون.",
    ],
    guidelines:
      "تجنبي استخدام أرقام أو وعود أطراف ثالثة دون اتفاق مكتوب وموثق يضمن حقكِ وحق العميل في التسليم والدعم.",
    referenceLinks: [{ label: "خمسات", url: "https://khamsat.com" }],
  },
  {
    id: "mon_writing_essays",
    order: 10,
    title: "الكتابة التحليلية والوجدانيات وبناء الكتيّبات الرقمية",
    readinessStatus: "جاهز للبيع فوراً",
    archiveOrigin: "النصوص التأملية والكتابات الفكرية حول الحدود والوعي والنضج",
    acquiredSkill:
      "صياغة نصوص عميقة بهوية صوتية واضحة تصلح للنشر المنتظم أو لتجهيز رسائل العلامات التجارية والنشرات.",
    howToEarn: [
      "تجميع النصوص في كتيّب رقمي أو نشرة مدفوعة على Payhip أو Substack.",
      "تقديم خدمة كتابة مقالات ورسائل علامة تجارية بأسلوب متقن للعملاء.",
    ],
    whereToSell: "Instagram، Substack، Payhip، وخمسات ومستقل للكتابة الإبداعية.",
    stepByStep: [
      "صنّفي النصوص في أرشيف موضوعي (حدود ووعي، بناء ونهوض، تأملات).",
      "انشري بانتظام بهوية هادئة لبناء قراء متفاعلين دون إقحام إعلاني في كل نص.",
      "اجمعي أفضل النصوص المنقّحة في كتيّب PDF منسق بـ Canva/Photopea بسعر $5–$12.",
    ],
    guidelines: "حافظي على صدق الصوت الكتابي ولا تحولي كل خاطرة إلى منشور بيعي مباشر.",
    referenceLinks: [{ label: "Payhip", url: "https://payhip.com" }],
  },
  {
    id: "mon_github_multiplier",
    order: 11,
    title: "حيل GitHub الأربع كمضاعف للربح في الساعة",
    readinessStatus: "مسرّع ربحية وتوفير",
    archiveOrigin: "DeepWiki + اختصار T + .patch + .keys",
    acquiredSkill:
      "اختصار وقت فهم المستودعات وفحص التعديلات البرمجية للعملاء خلال دقائق بدلاً من ساعات.",
    howToEarn: [
      "لا تُباع وحدها، بل ترفع ربحيتكِ بالساعة عند تنفيذ وصيانة مشاريع الويب وبايثون للعملاء.",
    ],
    whereToSell: "تُطبّق داخل كل مشروع برمجي على مستقل وUpwork وFiverr ومشاريعكِ الخاصة.",
    stepByStep: [
      "افتحي أي مستودع عميل عبر deepwiki.com لفهم الهيكل ونقطة الدخول.",
      "اضغطي T للقفز للملفات الحساسة، واستخدمي .patch لمراجعة الفروقات بدقة.",
    ],
    guidelines: "تذكّري أن .keys تعرض المفاتيح العامة فقط؛ لا تشاركي أي مفتاح خاص (Private Key) أبداً.",
    referenceLinks: [
      { label: "DeepWiki", url: "https://deepwiki.com" },
      { label: "GitHub", url: "https://github.com" },
    ],
  },
  {
    id: "mon_risk_compliance",
    order: 12,
    title: "تقييم المخاطر والقيود (التداول، البوتات، تراخيص AI والمحتوى الصحي)",
    readinessStatus: "ضوابط ومخاطر مستبعدة",
    archiveOrigin: "فحص Velora ($250) + GmailFarmerBot + شروط Luma/Leonardo + المراجع الصحية",
    acquiredSkill:
      "مهارة التحقق والتدقيق (Due Diligence): حماية رأس المال والسمعة من المسارات عالية المخاطرة أو المخالفة للسياسات.",
    howToEarn: [
      "تمنع استنزاف وقتكِ وأموالكِ في مسارات غير مضمونة أو محظورة حتى يتركز الجهد على الأصول والخدمات الموثوقة.",
    ],
    whereToSell: "تُطبّق كمرشح أمان قبل دخول أي منصة أو عرض أو شراكة مالية.",
    stepByStep: [
      "استبعدي بوتات التداول عالية الإيداع ($250 مثل Velora) من خطة رأس مال $0–$5 لأنها رأس مال مخاطرة لا دخل مضمون.",
      "تجنبي بوتات إنشاء وبيع حسابات جوجل (مثل GmailFarmerBot) لمخالفتها شروط الاستخدام ومخاطر الحظر والاحتيال.",
      "لا تبيعي مخرجات Luma المجانية تجارياً (محظورة بشروطهم مع علامة مائية) ولا تستخدمي صور Leonardo المجانية كشعارات حصرية.",
      "عند تنظيم محتوى توعوي صحي أو تغذوي، افصليه عن الإعلانات وأضيفي تنبيهاً بعدم كونه تشخيصاً طبياً دون مختص مرخص.",
    ],
    guidelines:
      "أبقي المسارات عالية المخاطرة أو غير المرخصة خارج ميزانية التشغيل الأساسية تماماً.",
    referenceLinks: [{ label: "دليل الأمان بالمنصة", url: "https://ocw.mit.edu" }],
  },
  {
    id: "mon_app_mediation",
    order: 13,
    title: "إعلانات التطبيقات والوساطة الإعلانية (AppLovin MAX وMintegral)",
    readinessStatus: "مسرّع ربحية وتوفير",
    archiveOrigin: "ملاحظات شبكات إعلانات الموبايل والوساطة الإعلانية (Ad Mediation / Networks)",
    acquiredSkill:
      "فهم أنواع إعلانات التطبيقات (Banner، Interstitial، Rewarded) وإدارة الوساطة الإعلانية والموازنة بين eCPM وتجربة المستخدم.",
    howToEarn: [
      "تحقيق دخل إعلاني مستمر من تطبيقات أو ألعاب أو أدوات مجانية تملكِينها بعد بناء قاعدة مستخدمين نشطين (DAU/MAU).",
      "تقديم خدمة دمج وضبط الوساطة الإعلانية لمطوري التطبيقات الراغبين في تفعيل الدخل.",
    ],
    whereToSell: "تطبيقات Android وiOS على Google Play وApp Store، أو كخدمة برمجية عبر Upwork ومستقل.",
    stepByStep: [
      "تأكدي أولاً أن التطبيق يقدم فائدة حقيقية تضمن عودة المستخدم دون إزعاج إعلاني مفرط.",
      "اختاري مواضع غير معيقة مثل الإعلانات التحفيزية (Rewarded Ads) مقابل ميزة إضافية اختيارية.",
      "تابعي مؤشرات eCPM وFill Rate ومعدل الاحتفاظ (Retention) لتعديل التكرار قبل التأثير على التقييمات.",
    ],
    guidelines:
      "هذه طريقة متوسطة/طويلة المدى وليست ربحاً فورياً في 3 أيام؛ التزمي بصرامة بسياسات المتاجر وتجنبي النقرات الوهمية أو وضع أزرار قريبة من الإعلان.",
    referenceLinks: [
      { label: "AppLovin MAX", url: "https://www.applovin.com/max" },
      { label: "Mintegral", url: "https://www.mintegral.com" },
    ],
  },
  {
    id: "mon_ai_video_seedance",
    order: 14,
    title: "المرئيات والفيديو السريع (Seedance 2.0 + Leonardo AI + Photopea)",
    readinessStatus: "جاهز للبيع فوراً",
    archiveOrigin: "نماذج توليد الفيديو والصور (Seedance 2.0 وLeonardo AI) وصقلها في Photopea",
    acquiredSkill:
      "توليد مشاهد بصرية وإعلانات قصيرة ثم صقل النصوص والألوان والمقاسات عبر Photopea لإنتاج مواد تسويقية سريعة.",
    howToEarn: [
      "بيع حزم مرئيات ومنشورات وإعلانات قصيرة للمتاجر والعيادات وصناع المحتوى.",
      "تجهيز صور ومشاهد صفحات الهبوط والمنتجات الرقمية لرفع نسبة التحويل دون اشتراكات تصميم مرتفعة.",
    ],
    whereToSell: "Instagram، TikTok، WhatsApp، ومنصات خمسات وكفيل وFiverr وUpwork.",
    stepByStep: [
      "حددي الهدف البصري أولاً (صورة غلاف، منشور شرح، أو مشهد إعلاني قصير).",
      "ولّدي المشهد عبر Seedance 2.0 أو الصور المبدئية عبر Leonardo AI، ثم أضيفي النصوص العربية والهوية في Photopea.",
      "اختاري أنظف نتيجة من بين محاولتين أو ثلاث متسقة مع ألوان المشروع.",
    ],
    guidelines:
      "راجعي شروط الترخيص التجاري (Commercial License) لكل أداة وخطة قبل استخدام مخرجاتها في إعلانات مدفوعة أو أعمال عملاء (مثل خطط المؤسسات/المدفوعة مقابل القيود المجانية).",
    referenceLinks: [
      { label: "Photopea", url: "https://www.photopea.com" },
      { label: "Leonardo AI", url: "https://leonardo.ai" },
    ],
  },
  {
    id: "mon_mvp_sparks",
    order: 15,
    title: "تأطير أفكار المشاريع التخصصية والمجتمعية («اختيار» و«كن صديقي»)",
    readinessStatus: "مسرّع ربحية وتوفير",
    archiveOrigin: "شرارات مشاريع تخصصية ومجتمعية لتوليد أفكار منتجات قابلة للاختبار",
    acquiredSkill:
      "تحويل الفكرة الخام إلى مفهوم منتج واضح (Concept Framing) واختباره بأصغر نسخة ممكنة (MVP) بأقل تكلفة.",
    howToEarn: [
      "بعد ثبوت التفاعل الحقيقي، يتم تحويل الفكرة إلى اشتراك/عضوية، أو خدمة مخصصة، أو رعاية، أو أداة مدفوعة.",
    ],
    whereToSell: "صفحة هبوط خفيفة أو حساب/قناة تجريبية موجهة لشريحة محددة أولاً.",
    stepByStep: [
      "اكتبي وصفاً من 3 جمل للفكرة: ما هي؟ لمن هي؟ ولماذا سيعود المستخدم لاستخدامها مجدداً؟",
      "ابنِ أصغر نسخة قابلة للاختبار خلال أيام قليلة دون تعقيد تقني أو مصاريف تشغيلية.",
      "اجمعي ملاحظات أول المستخدمين ثم قرري التطوير أو الأرشفة المؤقتة والتركيز على المشروع الأسرع عائداً.",
    ],
    guidelines:
      "لا تفتحي خمسة مشاريع معاً؛ اجعلي مشروعاً واحداً أو اثنين فقط في حالة بناء نشط وأبقي الباقي كمسودات.",
    referenceLinks: [{ label: "Cloudflare Pages", url: "https://pages.cloudflare.com" }],
  },
];

export const GENERIC_AD_TEMPLATE = `[عنوان واضح يجمع بين الحل والجاهزية] — مناسب لـ [الفئة المستهدفة]

إذا كنت تبحث عن [المشكلة الأساسية التي يعاني منها العميل]، فهذا العرض مصمم ليمنحك بداية عملية واضحة دون تعقيد.

ماذا يشمل العرض؟
- [ميزة 1: تخصيص الهوية والمظهر الأساسي بما يناسب نشاطك]
- [ميزة 2: تجهيز الوظائف أو الصفحات الأساسية واختبارها]
- [ميزة 3: تجربة شاملة للتأكد من وضوح الاستخدام وسرعة الوصول]
- [ميزة 4: تسليم منظم مع توضيح خطوات التشغيل]

ملاحظات مهمة للوضوح:
- [ملاحظة 1: رسوم الخدمات الخارجية أو النطاقات أو الاشتراكات إن وُجدت تكون على العميل أو تُحدد بشكل منفصل]
- [ملاحظة 2: التعديلات الإضافية أو المزايا الخاصة بعد الاتفاق تُحسب وفق حجم المطلوب]

المدة التقريبية للتنفيذ: [مثال: 3 إلى 7 أيام عمل حسب الجاهزية]
السعر / الباقة: [السعر أو تفاصيل الباقة]

للطلب أو الاستفسار ومعاينة نموذج العمل: تواصل عبر [وسيلة التواصل المحددة] وأرسل نوع نشاطك وما الذي ترغب في إنجازه.`;

export const QUICK_REPLY_SCRIPT = `أهلاً بك، يسعدني مساعدتك في تنفيذ المطلوب.
لأعطيك السعر والمدة الدقيقة خلال دقائق، أجبني باختصار على 3 نقاط:
1. ما هو نوع نشاطك أو مشروعك؟
2. ما الهدف الأساسي الذي تريد تحقيقه من هذه الخدمة/الأداة؟
3. هل هناك موعد محدد أو ميزانية مبدئية ترغب بالالتزام بها؟`;

export interface ProjectAuditCriterion {
  id: string;
  title: string;
  question: string;
}

export const FIVE_POINT_AUDIT_ITEMS: ProjectAuditCriterion[] = [
  {
    id: "audit_clarity",
    title: "1. وضوح الرسالة في أول 5 ثوانٍ",
    question: "هل يفهم الزائر فوراً ما هو المشروع ولمن هو وما الفائدة العملية منه الآن بدون عناوين غامضة؟",
  },
  {
    id: "audit_cta",
    title: "2. سهولة الخطوة التالية (Frictionless CTA)",
    question: "هل يوجد زر أو مسار واحد واضح ومباشر للخطوة التالية دون تشتت بين عشرات الروابط؟",
  },
  {
    id: "audit_ux",
    title: "3. الجودة التقنية وتجربة الجوال",
    question: "هل تم فحص جميع الروابط والنماذج والأزرار وسرعة التحميل على الهاتف والكمبيوتر؟",
  },
  {
    id: "audit_trust",
    title: "4. بناء الثقة والإثبات",
    question: "هل توجد أمثلة حية، أو شرح مبسط للآلية، أو توضيح صريح للشروط وما يشمله/لا يشمله العرض؟",
  },
  {
    id: "audit_conversion",
    title: "5. ربط المشروع بمسار عائد واضح",
    question: "هل يمتلك المشروع طريقة واضحة لتحويل الاهتمام إلى طلب أو تواصل أو اشتراك أو استخدام متكرر؟",
  },
];


