import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { Language, VPN_SERVERS } from '../data/vpnData';

interface AccountViewProps {
  language: Language;
}

export const AccountView: React.FC<AccountViewProps> = ({ language }) => {
  const isAr = language === 'ar';
  const [selectedPlan, setSelectedPlan] = useState<'free' | 'pro'>('free');

  const freeCities = VPN_SERVERS.filter((s) => s.tier === 'free').length;
  const totalCities = VPN_SERVERS.length;
  const totalCountries = new Set(VPN_SERVERS.map((s) => s.countryCode)).size;

  const rows = [
    {
      feature: isAr ? 'إنشاء حساب' : 'Account required',
      free: isAr ? 'لا (مباشرة)' : 'No sign-up',
      pro: isAr ? 'نعم' : 'Email / license key',
    },
    {
      feature: isAr ? 'المدن والدول المتاحة' : 'Cities & countries',
      free: isAr ? `${freeCities} مدن` : `${freeCities} cities`,
      pro: isAr ? `${totalCities} مدينة (${totalCountries} دولة)` : `${totalCities} cities (${totalCountries} countries)`,
    },
    {
      feature: isAr ? 'البروتوكول' : 'Protocol',
      free: 'HTTPS Proxy',
      pro: 'WireGuard + HTTPS',
    },
    {
      feature: isAr ? 'البيانات الشهرية' : 'Monthly bandwidth',
      free: isAr ? 'محدود حسب السيرفر' : 'Fair-use cap',
      pro: isAr ? 'غير محدود' : 'Unlimited',
    },
    {
      feature: isAr ? 'عدد الأجهزة' : 'Simultaneous devices',
      free: '1',
      pro: '5',
    },
    {
      feature: isAr ? 'مانع الإعلانات والـ WebRTC' : 'Ad & WebRTC protection',
      free: isAr ? 'متضمن' : 'Included',
      pro: isAr ? 'متضمن' : 'Included',
    },
  ];

  return (
    <section dir={isAr ? 'rtl' : 'ltr'} className="space-y-8 max-w-4xl">
      <div>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          {isAr ? 'خطط الاشتراك (نموذج مقترح)' : 'Account & Plan Model'}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 max-w-2xl">
          {isAr
            ? 'ها كيفاش تقدر تقسّم الخدمة ديالك بين مجاني ومدفوع باش تخلّص ثمن السيرفرات وتبقى رابح.'
            : 'Example freemium structure for covering VPS server costs across multiple regions without intrusive adware.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        <div
          className={`p-6 rounded-xl bg-white dark:bg-[#111827] border flex flex-col justify-between ${
            selectedPlan === 'free'
              ? 'border-emerald-600 dark:border-emerald-500'
              : 'border-slate-200 dark:border-slate-800'
          }`}
        >
          <div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {isAr ? 'للتصفح اليومي الخفيف' : 'For casual browsing'}
            </div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50 mt-1">
              {isAr ? 'مجاني (Free)' : 'Free'}
            </h2>
            <div className="mt-4 flex items-baseline gap-1.5">
              <span className="font-mono-num text-3xl font-bold text-slate-900 dark:text-slate-50">
                $0
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {isAr ? '/ شهر' : '/ month'}
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
              {isAr
                ? `${freeCities} مدينة مجانية أساسية، بلا تسجيل دخول، وحماية ضد الإعلانات وتسريب الـ IP.`
                : `Access ${freeCities} free cities with zero registration and built-in ad and WebRTC blocking.`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSelectedPlan('free')}
            className={`mt-6 w-full h-10 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              selectedPlan === 'free'
                ? 'bg-emerald-700 text-white'
                : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100'
            }`}
          >
            {selectedPlan === 'free' && <Check className="w-3.5 h-3.5" />}
            <span>
              {selectedPlan === 'free'
                ? isAr
                  ? 'الخطة المعروضة حالياً'
                  : 'Currently previewed'
                : isAr
                ? 'معاينة المجاني'
                : 'Preview Free tier'}
            </span>
          </button>
        </div>

        <div
          className={`p-6 rounded-xl bg-white dark:bg-[#111827] border flex flex-col justify-between ${
            selectedPlan === 'pro'
              ? 'border-emerald-600 dark:border-emerald-500'
              : 'border-slate-200 dark:border-slate-800'
          }`}
        >
          <div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {isAr ? 'للعمل والسرعة العالية' : 'For high-speed daily use'}
            </div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50 mt-1">
              {isAr ? 'احترافي (Pro)' : 'Pro'}
            </h2>
            <div className="mt-4 flex items-baseline gap-1.5">
              <span className="font-mono-num text-3xl font-bold text-slate-900 dark:text-slate-50">
                $3.99
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {isAr ? '/ شهر (سعر مقترح)' : '/ month (suggested)'}
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
              {isAr
                ? 'جميع الدول، سيرفرات WireGuard أسرع، 5 أجهزة، ودعم كامل بلا إعلانات.'
                : 'Unlocks WireGuard nodes across every region, higher throughput, and up to 5 connected devices.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSelectedPlan('pro')}
            className={`mt-6 w-full h-10 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              selectedPlan === 'pro'
                ? 'bg-emerald-700 text-white'
                : 'bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white'
            }`}
          >
            {selectedPlan === 'pro' && <Check className="w-3.5 h-3.5" />}
            <span>
              {selectedPlan === 'pro'
                ? isAr
                  ? 'الخطة المعروضة حالياً'
                  : 'Currently previewed'
                : isAr
                ? 'معاينة Pro'
                : 'Preview Pro tier'}
            </span>
          </button>
        </div>
      </div>

      <div className="rounded-xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 overflow-x-auto">
        <table className="w-full text-start border-collapse min-w-[520px]">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-500 dark:text-slate-400">
              <th className="py-3 px-5 text-start">{isAr ? 'الميزة' : 'Feature'}</th>
              <th className="py-3 px-5 text-start">{isAr ? 'مجاني' : 'Free'}</th>
              <th className="py-3 px-5 text-start">Pro</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
            {rows.map((r) => (
              <tr key={r.feature}>
                <td className="py-3 px-5 text-slate-800 dark:text-slate-200 font-medium">
                  {r.feature}
                </td>
                <td className="py-3 px-5 text-slate-600 dark:text-slate-400">{r.free}</td>
                <td className="py-3 px-5 text-slate-900 dark:text-slate-100 font-medium">
                  {r.pro}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};
