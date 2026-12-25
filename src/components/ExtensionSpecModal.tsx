import React from 'react';
import { X } from 'lucide-react';
import { Language } from '../data/vpnData';

interface ExtensionSpecModalProps {
  open: boolean;
  language: Language;
  onClose: () => void;
}

export const ExtensionSpecModal: React.FC<ExtensionSpecModalProps> = ({
  open,
  language,
  onClose,
}) => {
  if (!open) return null;
  const isAr = language === 'ar';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-[2px] p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        dir={isAr ? 'rtl' : 'ltr'}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
            {isAr ? 'كيفاش كتخدم الإضافة فالواقع؟' : 'Real Chrome Extension Architecture'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 py-5 space-y-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <p>
            {isAr
              ? 'هاد التصميم هو نفسه لي غيدار داخل إضافة Chrome / Edge باستعمال Manifest V3. باش يخدم بتبديل حقيقي للـ IP، كيتربط بـ 3 أجزاء:'
              : 'This popup UI maps directly onto a real Chrome/Edge Manifest V3 extension. To route live browser traffic, pair it with three pieces:'}
          </p>

          <div className="rounded-xl bg-slate-50 dark:bg-slate-900 p-4 font-mono-num text-xs text-slate-800 dark:text-slate-200 overflow-x-auto leading-6">
            <div>manifest.json (Manifest V3 · proxy, storage, privacy)</div>
            <div>popup.html / popup.js (This exact interface)</div>
            <div>background.js (chrome.proxy.settings.set PAC rules)</div>
            <div>vps-node (HTTPS Proxy or WireGuard in each country)</div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isAr
              ? 'ملاحظة مهمة: السيرفرات المجانية كتكلّف شهرياً (VPS + Bandwidth). إلى بغيتي نبنيو ليك ملفات الإضافة الحقيقية قابلة للتثبيت فـ Chrome، غير طلبها.'
              : 'Note: Live IP routing requires VPS proxy/WireGuard nodes you operate in each region. This screen is an interactive visual prototype.'}
          </p>
        </div>

        <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 dark:bg-emerald-700 dark:hover:bg-emerald-600 cursor-pointer"
          >
            {isAr ? 'حسناً' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
