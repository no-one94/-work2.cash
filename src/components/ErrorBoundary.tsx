import React from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || "حدث خطأ غير متوقع في التطبيق.",
    };
  }

  componentDidCatch(error: Error) {
    console.error("Application ErrorBoundary caught:", error);
  }

  render() {
    if (this.state.hasError) {
      let friendlyMessage = "حدث خطأ أثناء معالجة البيانات. يمكنك إعادة تحميل الصفحة للمتابعة.";
      try {
        const parsed = JSON.parse(this.state.message);
        if (parsed?.error?.includes("Missing or insufficient permissions")) {
          friendlyMessage =
            "تعذر الوصول إلى هذا السجل بسبب صلاحيات الحساب. تأكد من تسجيل الدخول بنفس حسابك الموثق.";
        }
      } catch {
        // Non-JSON error message
      }

      return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6" dir="rtl">
          <div className="max-w-md w-full bg-white border border-slate-200 rounded-xl p-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">حدث تعارض مؤقت</h2>
            <p className="text-sm text-slate-600 leading-relaxed">{friendlyMessage}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-4 py-2 bg-teal-700 text-white text-sm font-semibold rounded-lg hover:bg-teal-800 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              إعادة تحميل الصفحة
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
