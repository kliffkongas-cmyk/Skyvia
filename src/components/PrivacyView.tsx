import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { COPY, Language, ProtectionState } from '../data/vpnData';

interface PrivacyViewProps {
  protection: ProtectionState;
  bypassDomains: string[];
  language: Language;
  onToggleProtection: (key: keyof ProtectionState) => void;
  onAddBypassDomain: (domain: string) => void;
  onRemoveBypassDomain: (domain: string) => void;
}

export const PrivacyView: React.FC<PrivacyViewProps> = ({
  protection,
  bypassDomains,
  language,
  onToggleProtection,
  onAddBypassDomain,
  onRemoveBypassDomain,
}) => {
  const t = COPY[language];
  const isAr = language === 'ar';

  const [newDomain, setNewDomain] = useState('');
  const [error, setError] = useState('');

  const items: Array<{ key: keyof ProtectionState; label: string; desc: string }> = [
    { key: 'adBlocker', label: t.adBlocker, desc: t.adBlockerDesc },
    { key: 'cookieBlocker', label: t.cookieBlocker, desc: t.cookieBlockerDesc },
    { key: 'trackerShield', label: t.trackerShield, desc: t.trackerShieldDesc },
    { key: 'webrtcGuard', label: t.webrtcGuard, desc: t.webrtcGuardDesc },
    { key: 'killSwitch', label: t.killSwitch, desc: t.killSwitchDesc },
    { key: 'autoConnect', label: t.autoConnect, desc: t.autoConnectDesc },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newDomain
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\//, '')
      .replace(/\/.*$/, '');
    if (!cleaned || !/^[a-z0-9.-]+\.[a-z]{2,}$|^localhost$/i.test(cleaned)) {
      setError(
        isAr
          ? 'دخّل دومين صحيح بحال example.com'
          : 'Enter a valid domain such as example.com'
      );
      return;
    }
    if (bypassDomains.includes(cleaned)) {
      setError(isAr ? 'هاد الدومين كاين أصلاً.' : 'Domain is already in the list.');
      return;
    }
    onAddBypassDomain(cleaned);
    setNewDomain('');
    setError('');
  };

  return (
    <section dir={isAr ? 'rtl' : 'ltr'} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: Shield toggles */}
      <div className="lg:col-span-7 space-y-5">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            {isAr ? 'إعدادات الحماية والخصوصية' : 'Privacy & Leak Protection'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5">
            {isAr
              ? 'أي خيار كتبدلو هنا كيتحدث فوراً داخل إضافة المتصفح.'
              : 'All switches stay synchronized with the Shield and Settings tabs in your browser popup.'}
          </p>
        </div>

        <div className="rounded-xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
          {items.map((item) => {
            const on = protection[item.key];
            return (
              <div key={item.key} className="px-5 py-4 flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {item.label}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {item.desc}
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  onClick={() => onToggleProtection(item.key)}
                  className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 cursor-pointer ${
                    on ? 'bg-emerald-700 dark:bg-emerald-600' : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-150 ${
                      on ? 'translate-x-6 rtl:-translate-x-6' : 'translate-x-1 rtl:-translate-x-1'
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right: Split Tunneling Allowlist */}
      <div className="lg:col-span-5 space-y-4">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            {isAr ? 'مواقع مستثناة من الـ VPN' : 'Bypass list (Split tunneling)'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
            {isAr
              ? 'مهم! خلي مواقع بحال Hostinger أو لوحة MOFH تدوز بالاتصال المباشر باش ما يتوقفش حسابك بسبب الـ IP.'
              : 'Route trusted services like hosting panels directly over your normal connection so shared VPN IPs do not trigger security flags.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-2">
          <div className="flex gap-2">
            <input
              type="text"
              value={newDomain}
              onChange={(e) => {
                setNewDomain(e.target.value);
                if (error) setError('');
              }}
              placeholder="example.com"
              className="flex-1 h-10 px-3.5 rounded-lg bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 font-mono-num"
            />
            <button
              type="submit"
              className="h-10 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-emerald-700 dark:hover:bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{isAr ? 'إضافة' : 'Add'}</span>
            </button>
          </div>
          {error && <p className="text-xs text-red-600 dark:text-red-400">{error}</p>}
        </form>

        <div className="rounded-xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
          {bypassDomains.length === 0 ? (
            <div className="px-5 py-8 text-center text-xs text-slate-500 dark:text-slate-400">
              {isAr
                ? 'ما كاين حتى موقع مستثنى دابا.'
                : 'No bypass domains yet. All browser traffic follows the selected node.'}
            </div>
          ) : (
            bypassDomains.map((domain) => (
              <div key={domain} className="px-4 py-3 flex items-center justify-between gap-3">
                <span className="font-mono-num text-sm text-slate-800 dark:text-slate-200 truncate">
                  {domain}
                </span>
                <button
                  type="button"
                  onClick={() => onRemoveBypassDomain(domain)}
                  aria-label={`Remove ${domain}`}
                  className="p-1.5 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};
