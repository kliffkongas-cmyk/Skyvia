import React, { useMemo, useState } from 'react';
import { ArrowUpDown, Check, Search } from 'lucide-react';
import { COPY, Language, VpnServer } from '../data/vpnData';
import { CountryFlag } from './CountryFlag';

interface ServersViewProps {
  servers: VpnServer[];
  selectedServer: VpnServer;
  language: Language;
  onSelectServer: (server: VpnServer, goToExtension?: boolean) => void;
}

export const ServersView: React.FC<ServersViewProps> = ({
  servers,
  selectedServer,
  language,
  onSelectServer,
}) => {
  const t = COPY[language];
  const isAr = language === 'ar';

  const [query, setQuery] = useState('');
  const [tier, setTier] = useState<'all' | 'free' | 'pro'>('all');
  const [sortBy, setSortBy] = useState<'ping' | 'load'>('ping');

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return servers.filter((s) => {
      if (tier !== 'all' && s.tier !== tier) return false;
      if (!q) return true;
      return (
        s.country.toLowerCase().includes(q) ||
        s.city.toLowerCase().includes(q) ||
        s.countryAr.includes(q) ||
        s.cityAr.includes(q)
      );
    }).sort((a, b) => (sortBy === 'ping' ? a.pingMs - b.pingMs : a.loadPct - b.loadPct));
  }, [servers, query, tier, sortBy]);

  return (
    <section dir={isAr ? 'rtl' : 'ltr'} className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            {isAr ? 'دليل السيرفرات' : 'Server Directory'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 max-w-2xl">
            {isAr
              ? 'اختر أي دولة أو مدينة هنا وغتتبدل مباشرة فإضافة المتصفح.'
              : 'Select any node below to update your active browser extension location instantly. Sample node entries illustrate layout and load sorting.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className={`w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 ${isAr ? 'right-3' : 'left-3'}`} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className={`h-10 w-56 rounded-lg bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'
              }`}
            />
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800/80 rounded-lg">
            {(['all', 'free', 'pro'] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTier(item)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  tier === item
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-50 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {item === 'all' ? t.filterAll : item === 'free' ? t.filterFree : t.filterPro}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setSortBy((prev) => (prev === 'ping' ? 'load' : 'ping'))}
            className="h-10 px-3.5 rounded-lg bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <ArrowUpDown className="w-3.5 h-3.5" />
            <span>
              {isAr
                ? sortBy === 'ping'
                  ? 'ترتيب: Ping'
                  : 'ترتيب: الضغط'
                : sortBy === 'ping'
                ? 'Sort: Ping'
                : 'Sort: Load'}
            </span>
          </button>
        </div>
      </div>

      <div className="rounded-xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 overflow-x-auto">
        <table className="w-full text-start border-collapse min-w-[680px]">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-500 dark:text-slate-400">
              <th className="py-3.5 px-5 text-start">{isAr ? 'الموقع' : 'Location'}</th>
              <th className="py-3.5 px-4 text-start">{isAr ? 'الخطة' : 'Plan'}</th>
              <th className="py-3.5 px-4 text-start">{isAr ? 'البروتوكول' : 'Protocol'}</th>
              <th className="py-3.5 px-4 text-end">{isAr ? 'الاستجابة' : 'Latency'}</th>
              <th className="py-3.5 px-4 text-end">{isAr ? 'الضغط' : 'Load'}</th>
              <th className="py-3.5 px-5 text-end">{isAr ? 'الإجراء' : 'Action'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-sm">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-12 px-5 text-center text-slate-500 dark:text-slate-400">
                  {t.noServersFound}
                </td>
              </tr>
            ) : (
              rows.map((server) => {
                const isActive = server.id === selectedServer.id;
                return (
                  <tr
                    key={server.id}
                    className={`transition-colors ${
                      isActive
                        ? 'bg-emerald-50/70 dark:bg-emerald-950/25'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-3">
                        <CountryFlag code={server.countryCode} size="md" />
                        <div>
                          <div className="font-medium text-slate-900 dark:text-slate-100">
                            {isAr ? server.countryAr : server.country}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {isAr ? server.cityAr : server.city}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">
                      {server.tier === 'free' ? t.freeLabel : t.proLabel}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400 text-xs font-mono-num">
                      {server.protocol}
                    </td>
                    <td className="py-3.5 px-4 text-end font-mono-num text-slate-700 dark:text-slate-300">
                      {server.pingMs} ms
                    </td>
                    <td className="py-3.5 px-4 text-end font-mono-num text-slate-700 dark:text-slate-300">
                      {server.loadPct}%
                    </td>
                    <td className="py-3.5 px-5 text-end">
                      <button
                        type="button"
                        onClick={() => onSelectServer(server, true)}
                        className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                          isActive
                            ? 'bg-emerald-700 text-white'
                            : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {isActive && <Check className="w-3.5 h-3.5" />}
                        <span>{isActive ? t.active : t.useServer}</span>
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};
