import React, { useState } from 'react';
import { Ban, CheckCircle2, RotateCcw } from 'lucide-react';
import { Language, VpnServer } from '../data/vpnData';
import { CountryFlag } from './CountryFlag';

interface AdminViewProps {
  launchServers: VpnServer[];
  language: Language;
}

interface SampleAccount {
  id: string;
  email: string;
  plan: 'free' | 'pro';
  usedGb: number;
  limitGb: number | null;
  status: 'active' | 'suspended';
}

const INITIAL_ACCOUNTS: SampleAccount[] = [
  { id: 'u1', email: 'karim.b@example.com', plan: 'pro', usedGb: 42.6, limitGb: null, status: 'active' },
  { id: 'u2', email: 'sarah.l@example.com', plan: 'free', usedGb: 8.4, limitGb: 10, status: 'active' },
  { id: 'u3', email: 'omar.t@example.com', plan: 'free', usedGb: 9.8, limitGb: 10, status: 'active' },
  { id: 'u4', email: 'spam-bot@example.net', plan: 'free', usedGb: 10.0, limitGb: 10, status: 'suspended' },
  { id: 'u5', email: 'nadia.m@example.com', plan: 'pro', usedGb: 19.2, limitGb: null, status: 'active' },
];

export const AdminView: React.FC<AdminViewProps> = ({ launchServers, language }) => {
  const isAr = language === 'ar';
  const [accounts, setAccounts] = useState<SampleAccount[]>(INITIAL_ACCOUNTS);
  const [disabledNodeIds, setDisabledNodeIds] = useState<string[]>([]);
  const [freeCapGb, setFreeCapGb] = useState<number>(10);

  const toggleNode = (id: string) => {
    setDisabledNodeIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleUserStatus = (id: string) => {
    setAccounts((prev) =>
      prev.map((acc) =>
        acc.id === id
          ? { ...acc, status: acc.status === 'active' ? 'suspended' : 'active' }
          : acc
      )
    );
  };

  const activeUsers = accounts.filter((a) => a.status === 'active').length;
  const proUsers = accounts.filter((a) => a.plan === 'pro').length;
  const monthlyVpsCost = launchServers.length * 7;

  return (
    <section dir={isAr ? 'rtl' : 'ltr'} className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            {isAr ? 'لوحة الإدارة (Admin)' : 'Owner Admin Console'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 max-w-2xl">
            {isAr
              ? 'معاينة لوحة التحكم لي غتدير بها سيرفراتك، تحدّ الاستهلاك المجاني، وتوقف أي حساب مخالف. (بيانات تجريبية للمعاينة)'
              : 'Preview of the backend dashboard for managing VPS nodes, free bandwidth caps, and abusive accounts. Sample figures illustrate layout only.'}
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
          <label htmlFor="free-cap" className="whitespace-nowrap">
            {isAr ? 'الحد المجاني الشهري:' : 'Free monthly cap:'}
          </label>
          <select
            id="free-cap"
            value={freeCapGb}
            onChange={(e) => setFreeCapGb(Number(e.target.value))}
            className="h-9 px-2.5 rounded-lg bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 font-mono-num text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          >
            <option value={5}>5 GB</option>
            <option value={10}>10 GB</option>
            <option value={20}>20 GB</option>
          </select>
        </div>
      </div>

      {/* Simple Summary Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          {
            label: isAr ? 'السيرفرات الشغّالة' : 'Active nodes',
            value: `${launchServers.length - disabledNodeIds.length} / ${launchServers.length}`,
          },
          {
            label: isAr ? 'حسابات نشيطة' : 'Active accounts',
            value: String(activeUsers),
          },
          {
            label: isAr ? 'مشتركو Pro' : 'Pro subscribers',
            value: String(proUsers),
          },
          {
            label: isAr ? 'تكلفة الـ VPS التقديرية' : 'Est. VPS cost',
            value: `$${monthlyVpsCost}/mo`,
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="p-5 rounded-xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800"
          >
            <div className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</div>
            <div className="font-mono-num text-2xl font-bold text-slate-900 dark:text-slate-50 mt-1">
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      {/* Active VPS Nodes Control */}
      <div className="space-y-3">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
          {isAr ? 'سيرفرات الإطلاق (تحكم فالتشغيل)' : 'Launch VPS nodes'}
        </h2>
        <div className="rounded-xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 overflow-x-auto">
          <table className="w-full text-start border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-500 dark:text-slate-400">
                <th className="py-3 px-5 text-start">{isAr ? 'الدولة والمدينة' : 'Node location'}</th>
                <th className="py-3 px-4 text-start">IP</th>
                <th className="py-3 px-4 text-start">{isAr ? 'الخطة' : 'Tier'}</th>
                <th className="py-3 px-4 text-end">{isAr ? 'الضغط' : 'Load'}</th>
                <th className="py-3 px-5 text-end">{isAr ? 'الحالة' : 'Status'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
              {launchServers.map((s) => {
                const disabled = disabledNodeIds.includes(s.id);
                return (
                  <tr key={s.id}>
                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-3">
                        <CountryFlag code={s.countryCode} size="md" />
                        <span className="font-medium text-slate-900 dark:text-slate-100">
                          {isAr ? `${s.countryAr} — ${s.cityAr}` : `${s.country} — ${s.city}`}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono-num text-xs text-slate-600 dark:text-slate-400">
                      {s.ip}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">
                      {s.tier === 'free' ? (isAr ? 'مجاني' : 'Free') : 'Pro'}
                    </td>
                    <td className="py-3.5 px-4 text-end font-mono-num text-slate-700 dark:text-slate-300">
                      {disabled ? '0%' : `${s.loadPct}%`}
                    </td>
                    <td className="py-3.5 px-5 text-end">
                      <button
                        type="button"
                        onClick={() => toggleNode(s.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                          disabled
                            ? 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300'
                            : 'bg-emerald-700 hover:bg-emerald-800 text-white'
                        }`}
                      >
                        {disabled
                          ? isAr
                            ? 'متوقف · تشغيل'
                            : 'Paused · Resume'
                          : isAr
                          ? 'شغّال · إيقاف'
                          : 'Active · Pause'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* User & Abuse Moderation */}
      <div className="space-y-3">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
          {isAr ? 'إدارة الحسابات ومحاربة الاستغلال' : 'Accounts & abuse control'}
        </h2>
        <div className="rounded-xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 overflow-x-auto">
          <table className="w-full text-start border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-500 dark:text-slate-400">
                <th className="py-3 px-5 text-start">{isAr ? 'الإيميل' : 'Account'}</th>
                <th className="py-3 px-4 text-start">{isAr ? 'الخطة' : 'Plan'}</th>
                <th className="py-3 px-4 text-end">{isAr ? 'الاستهلاك' : 'Usage'}</th>
                <th className="py-3 px-4 text-start">{isAr ? 'الحالة' : 'Status'}</th>
                <th className="py-3 px-5 text-end">{isAr ? 'إجراء' : 'Action'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
              {accounts.map((acc) => {
                const isSuspended = acc.status === 'suspended';
                const limitText = acc.plan === 'pro' ? '∞' : `${freeCapGb} GB`;
                return (
                  <tr key={acc.id}>
                    <td className="py-3.5 px-5 font-mono-num text-xs text-slate-800 dark:text-slate-200">
                      {acc.email}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">
                      {acc.plan === 'free' ? (isAr ? 'مجاني' : 'Free') : 'Pro'}
                    </td>
                    <td className="py-3.5 px-4 text-end font-mono-num text-xs text-slate-700 dark:text-slate-300">
                      {acc.usedGb.toFixed(1)} GB / {limitText}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                          isSuspended
                            ? 'text-red-700 dark:text-red-400'
                            : 'text-emerald-800 dark:text-emerald-400'
                        }`}
                      >
                        {isSuspended ? (
                          <Ban className="w-3.5 h-3.5" />
                        ) : (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        )}
                        {isSuspended
                          ? isAr
                            ? 'موقوف'
                            : 'Suspended'
                          : isAr
                          ? 'نشط'
                          : 'Active'}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-end">
                      <button
                        type="button"
                        onClick={() => toggleUserStatus(acc.id)}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                      >
                        {isSuspended ? (
                          <>
                            <RotateCcw className="w-3 h-3" />
                            <span>{isAr ? 'تفعيل' : 'Restore'}</span>
                          </>
                        ) : (
                          <span>{isAr ? 'إيقاف' : 'Suspend'}</span>
                        )}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
