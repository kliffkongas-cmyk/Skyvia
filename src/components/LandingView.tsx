import React from 'react';
import { ArrowRight, Check, Lock, Shield, ShieldCheck, Zap } from 'lucide-react';
import { Language, VpnServer } from '../data/vpnData';
import { CountryFlag } from './CountryFlag';

interface LandingViewProps {
  launchServers: VpnServer[];
  language: Language;
  onOpenExtension: () => void;
  onOpenSpec: () => void;
}

export const LandingView: React.FC<LandingViewProps> = ({
  launchServers,
  language,
  onOpenExtension,
  onOpenSpec,
}) => {
  const isAr = language === 'ar';

  return (
    <div dir={isAr ? 'rtl' : 'ltr'} className="space-y-16">
      {/* Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-4">
        <div className="lg:col-span-7 space-y-6">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-2">
            <span>{isAr ? 'إضافة Chrome و Edge' : 'Chrome & Edge Extension'}</span>
            <span aria-hidden="true">·</span>
            <span>Manifest V3</span>
            <span aria-hidden="true">·</span>
            <span>{isAr ? 'بلا إعلانات مزعجة' : 'Zero adware'}</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-50 leading-[1.12] [text-wrap:balance]">
            {isAr
              ? 'VPN خفيف للمتصفح بسرعة حقيقية وخصوصية واضحة'
              : 'A lightweight browser VPN built for speed and clear privacy'}
          </h1>

          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400 max-w-xl">
            {isAr
              ? 'بدّل موقعك فثوانٍ، احجب الإعلانات والمتعقّبين، واستثنِ المواقع لي كتثق فيها بحال لوحة الاستضافة. بدا مجاناً ففرنسا أو طوّر لـ Pro باش تفتح ألمانيا وأمريكا.'
              : 'Switch locations in one click, block ads and WebRTC leaks, and keep trusted dashboards direct with split tunneling. Start free in France or upgrade to unlock Germany and the United States.'}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onOpenExtension}
              className="px-5 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>{isAr ? 'جرّب واجهة الإضافة' : 'Try the Extension UI'}</span>
              <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
            </button>
            <button
              type="button"
              onClick={onOpenSpec}
              className="px-5 py-2.5 rounded-lg bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-900 dark:text-slate-100 text-sm font-medium transition-colors cursor-pointer"
            >
              {isAr ? 'معمارية Manifest V3' : 'View technical spec'}
            </button>
          </div>
        </div>

        {/* Right: 3 Launch Regions Showcase (clean single elevation) */}
        <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
          <div className="px-6 py-4 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {isAr ? 'دول الإطلاق الأول' : 'Day-1 launch locations'}
            </span>
            <span className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
              {launchServers.length} {isAr ? 'سيرفرات' : 'nodes'}
            </span>
          </div>
          {launchServers.map((s) => (
            <div key={s.id} className="px-6 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <CountryFlag code={s.countryCode} size="lg" />
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                    {isAr ? s.countryAr : s.country}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <span>{isAr ? s.cityAr : s.city}</span>
                    <span aria-hidden="true">·</span>
                    <span>{s.tier === 'free' ? (isAr ? 'مجاني' : 'Free') : 'Pro'}</span>
                  </div>
                </div>
              </div>
              <div className="font-mono-num text-xs text-slate-600 dark:text-slate-400 shrink-0">
                {s.pingMs} ms
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Core Pillars */}
      <section className="pt-10 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-2.5">
          <ShieldCheck className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
            {isAr ? 'بلا تسجيل تصفح' : 'No browsing history logs'}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {isAr
              ? 'كنخزنو غير معلومات الحساب الأساسية وكمية البيانات للحماية من سوء الاستعمال — ما كنبيعوش الداتا.'
              : 'Clear privacy policy required by Chrome Web Store: only minimal account and abuse-prevention counters.'}
          </p>
        </div>

        <div className="space-y-2.5">
          <Zap className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
            {isAr ? 'بروتوكول سريع وخفيف' : 'Dedicated HTTPS Proxy'}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {isAr
              ? 'كتخدم عبر TLS مشفّر وبيانات دخول مؤقتة (Token) بلا تثبيت برامج ثقيلة على الحاسوب.'
              : 'Runs natively inside Chrome and Edge via encrypted proxy tunnels and short-lived auth tokens.'}
          </p>
        </div>

        <div className="space-y-2.5">
          <Lock className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
            {isAr ? 'استثناء المواقع المهمة' : 'Split tunneling included'}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {isAr
              ? 'خلّي مواقع البنوك و Hostinger و MOFH تدوز مباشرة بلا ما تغيّر الـ IP عليها.'
              : 'Exclude hosting panels and banking sites so they stay on your real connection automatically.'}
          </p>
        </div>
      </section>

      {/* Simple Launch Pricing */}
      <section className="pt-10 border-t border-slate-200 dark:border-slate-800 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
              {isAr ? 'الخطط المقترحة للإطلاق' : 'Simple launch pricing'}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              {isAr
                ? 'خطة Free كتجلب المستخدمين، وخطة Pro كتخلّص السيرفرات وتزيد دول جديدة.'
                : 'Free brings discovery on the store; Pro funds VPS capacity and regional expansion.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <div className="p-7 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
            <div className="space-y-4">
              <div>
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {isAr ? 'للبداية والتجربة' : 'For everyday browsing'}
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50 mt-1">
                  Free
                </h3>
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="font-mono-num text-3xl font-bold text-slate-900 dark:text-slate-50">
                    $0
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {isAr ? '/ شهر' : '/ month'}
                  </span>
                </div>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300 pt-2">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                  <span>{isAr ? 'فرنسا (باريس) — سيرفر واحد مجاني' : '1 free location (France — Paris)'}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                  <span>{isAr ? 'حماية WebRTC ومانع إعلانات أساسي' : 'Ad blocker & WebRTC leak guard'}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                  <span>{isAr ? 'حد شهري عادل (10GB مثلاً)' : 'Fair monthly data cap (e.g. 10 GB)'}</span>
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={onOpenExtension}
              className="mt-7 w-full h-10 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100 text-xs font-semibold transition-colors cursor-pointer"
            >
              {isAr ? 'معاينة داخل الإضافة' : 'Preview in extension'}
            </button>
          </div>

          <div className="p-7 rounded-2xl bg-slate-900 dark:bg-emerald-950/60 border border-slate-900 dark:border-emerald-700/70 text-white flex flex-col justify-between">
            <div className="space-y-4">
              <div>
                <div className="text-xs font-medium text-slate-300 dark:text-emerald-300">
                  {isAr ? 'للسرعة العالية ودعم المشروع' : 'For unlimited speed & regions'}
                </div>
                <h3 className="font-display text-xl font-bold mt-1">Pro</h3>
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="font-mono-num text-3xl font-bold">$3.99</span>
                  <span className="text-xs text-slate-300">
                    {isAr ? '/ شهر (سعر مقترح)' : '/ month (suggested)'}
                  </span>
                </div>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-200 pt-2">
                <li className="flex items-center gap-2.5">
                  <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>
                    {isAr
                      ? 'جميع دول الإطلاق (فرنسا + ألمانيا + أمريكا)'
                      : 'All launch countries (France, Germany, US)'}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{isAr ? 'سرعة كاملة وبيانات غير محدودة' : 'Full speed & unlimited bandwidth'}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{isAr ? 'أولوية فالدول الجديدة لي غتتزاد' : 'Early access to every newly added region'}</span>
                </li>
              </ul>
            </div>
            <button
              type="button"
              onClick={onOpenExtension}
              className="mt-7 w-full h-10 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              {isAr ? 'تجربة حساب Pro' : 'Preview Pro access'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
