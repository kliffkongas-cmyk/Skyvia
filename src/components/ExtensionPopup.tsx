import React, { useMemo, useState } from 'react';
import {
  Ban,
  ChevronDown,
  ChevronRight,
  Cookie,
  EyeOff,
  Globe,
  Lock,
  Power,
  Search,
  Settings,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Wifi,
  X,
} from 'lucide-react';
import {
  COPY,
  ConnectionStatus,
  HOME_LOCATION,
  Language,
  PopupTab,
  ProtectionState,
  VPN_SERVERS,
  VpnServer,
  formatDuration,
} from '../data/vpnData';
import { CountryFlag } from './CountryFlag';

interface ExtensionPopupProps {
  servers: VpnServer[];
  status: ConnectionStatus;
  selectedServer: VpnServer;
  activeTab: PopupTab;
  language: Language;
  sessionSeconds: number;
  protection: ProtectionState;
  bypassCount: number;
  onToggleConnect: () => void;
  onSelectServer: (server: VpnServer) => void;
  onChangeTab: (tab: PopupTab) => void;
  onToggleProtection: (key: keyof ProtectionState) => void;
  onToggleLanguage: () => void;
}

const SignalBars: React.FC<{ level: 1 | 2 | 3 }> = ({ level }) => (
  <span className="inline-flex items-end gap-[2px] h-3" aria-label={`Signal ${level} of 3`}>
    {[1, 2, 3].map((bar) => (
      <span
        key={bar}
        className={`w-[3px] rounded-[1px] ${
          bar === 1 ? 'h-1.5' : bar === 2 ? 'h-2.5' : 'h-3'
        } ${
          bar <= level
            ? 'bg-emerald-600 dark:bg-emerald-500'
            : 'bg-slate-200 dark:bg-slate-700'
        }`}
      />
    ))}
  </span>
);

const ToggleSwitch: React.FC<{
  checked: boolean;
  onChange: () => void;
  label: string;
}> = ({ checked, onChange, label }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    onClick={onChange}
    className={`relative inline-flex h-6 w-10 shrink-0 items-center rounded-full transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 cursor-pointer ${
      checked ? 'bg-emerald-700 dark:bg-emerald-600' : 'bg-slate-300 dark:bg-slate-700'
    }`}
  >
    <span
      className={`inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-150 ${
        checked ? 'translate-x-5 rtl:-translate-x-5' : 'translate-x-1 rtl:-translate-x-1'
      }`}
    />
  </button>
);

export const ExtensionPopup: React.FC<ExtensionPopupProps> = ({
  servers,
  status,
  selectedServer,
  activeTab,
  language,
  sessionSeconds,
  protection,
  bypassCount,
  onToggleConnect,
  onSelectServer,
  onChangeTab,
  onToggleProtection,
  onToggleLanguage,
}) => {
  const t = COPY[language];
  const isAr = language === 'ar';

  const [searchQuery, setSearchQuery] = useState('');
  const [tierFilter, setTierFilter] = useState<'all' | 'free' | 'pro'>('all');
  const [expandedCountry, setExpandedCountry] = useState<string | null>(
    selectedServer.countryCode
  );

  const groupedCountries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = servers.filter((server) => {
      if (tierFilter !== 'all' && server.tier !== tierFilter) return false;
      if (!q) return true;
      return (
        server.country.toLowerCase().includes(q) ||
        server.city.toLowerCase().includes(q) ||
        server.countryAr.includes(q) ||
        server.cityAr.includes(q) ||
        server.countryCode.toLowerCase().includes(q)
      );
    });

    const map = new Map<
      string,
      {
        countryCode: string;
        country: string;
        countryAr: string;
        servers: VpnServer[];
        bestPing: number;
        bestSignal: 1 | 2 | 3;
      }
    >();

    for (const s of filtered) {
      const existing = map.get(s.countryCode);
      if (existing) {
        existing.servers.push(s);
        if (s.pingMs < existing.bestPing) existing.bestPing = s.pingMs;
        if (s.signal > existing.bestSignal) existing.bestSignal = s.signal;
      } else {
        map.set(s.countryCode, {
          countryCode: s.countryCode,
          country: s.country,
          countryAr: s.countryAr,
          servers: [s],
          bestPing: s.pingMs,
          bestSignal: s.signal,
        });
      }
    }

    return Array.from(map.values());
  }, [servers, searchQuery, tierFilter]);

  const isConnected = status === 'connected';
  const isConnecting = status === 'connecting';

  const visibleIp = isConnected ? selectedServer.ip : HOME_LOCATION.ip;
  const visibleCountry = isConnected
    ? isAr
      ? selectedServer.countryAr
      : selectedServer.country
    : isAr
    ? HOME_LOCATION.countryAr
    : HOME_LOCATION.country;
  const visibleCity = isConnected
    ? isAr
      ? selectedServer.cityAr
      : selectedServer.city
    : isAr
    ? HOME_LOCATION.cityAr
    : HOME_LOCATION.city;
  const visibleCode = isConnected ? selectedServer.countryCode : HOME_LOCATION.countryCode;

  const shieldItems: Array<{
    key: keyof ProtectionState;
    label: string;
    desc: string;
    Icon: React.FC<{ className?: string }>;
  }> = [
    { key: 'adBlocker', label: t.adBlocker, desc: t.adBlockerDesc, Icon: Ban },
    { key: 'cookieBlocker', label: t.cookieBlocker, desc: t.cookieBlockerDesc, Icon: Cookie },
    { key: 'trackerShield', label: t.trackerShield, desc: t.trackerShieldDesc, Icon: EyeOff },
    { key: 'webrtcGuard', label: t.webrtcGuard, desc: t.webrtcGuardDesc, Icon: Shield },
  ];

  const activeShieldCount = shieldItems.filter((item) => protection[item.key]).length;

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="w-full max-w-[368px] mx-auto rounded-2xl bg-white dark:bg-[#111827] shadow-[0_20px_50px_-15px_rgba(15,23,42,0.18)] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] ring-1 ring-slate-200/90 dark:ring-slate-800 overflow-hidden flex flex-col"
    >
      {/* Popup Top Chrome */}
      <div className="px-5 h-14 flex items-center justify-between border-b border-slate-100 dark:border-slate-800/80">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-slate-900 dark:bg-emerald-700 text-white flex items-center justify-center shrink-0">
            <Shield className="w-4 h-4" />
          </div>
          <span className="font-display text-[15px] font-bold tracking-tight text-slate-900 dark:text-slate-50 whitespace-nowrap">
            VektorVPN
          </span>
        </div>
        <button
          type="button"
          onClick={() => onChangeTab('settings')}
          aria-label={t.tabSettings}
          className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>

      {/* Popup Body (Fixed height for realistic Chrome Extension feel) */}
      <div className="h-[468px] flex flex-col">
        {activeTab === 'home' && (
          <div className="flex-1 flex flex-col px-5 py-5">
            {/* Selected Location Row */}
            <button
              type="button"
              onClick={() => onChangeTab('locations')}
              className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/60 dark:hover:bg-slate-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
            >
              <div className="flex items-center gap-3 min-w-0">
                <CountryFlag code={selectedServer.countryCode} size="md" />
                <div className="text-start min-w-0">
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                    {isAr ? selectedServer.countryAr : selectedServer.country}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <span className="truncate">
                      {isAr ? selectedServer.cityAr : selectedServer.city}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedServer.tier === 'free' ? t.freeLabel : t.proLabel}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                <SignalBars level={selectedServer.signal} />
                <ChevronRight className={`w-4 h-4 text-slate-400 ${isAr ? 'rotate-180' : ''}`} />
              </div>
            </button>

            {/* Central Power Control */}
            <div className="flex-1 flex flex-col items-center justify-center py-4">
              <button
                type="button"
                onClick={onToggleConnect}
                disabled={isConnecting}
                aria-label={isConnected ? t.disconnectBtn : t.connectBtn}
                className={`group relative w-36 h-36 rounded-full flex items-center justify-center transition-transform duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-600/30 cursor-pointer disabled:cursor-wait ${
                  isConnected
                    ? 'bg-emerald-700 text-white shadow-[0_14px_32px_-8px_rgba(21,128,61,0.55)] hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500'
                    : isConnecting
                    ? 'bg-amber-600 text-white shadow-[0_14px_32px_-8px_rgba(217,119,6,0.45)]'
                    : 'bg-slate-900 text-white shadow-[0_14px_30px_-10px_rgba(15,23,42,0.45)] hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700'
                }`}
              >
                <span
                  className={`absolute -inset-2.5 rounded-full border transition-opacity duration-200 ${
                    isConnected
                      ? 'border-emerald-600/35 opacity-100'
                      : isConnecting
                      ? 'border-amber-500/45 opacity-100'
                      : 'border-slate-300/70 dark:border-slate-700 opacity-70'
                  }`}
                />
                <Power className={`w-12 h-12 transition-transform duration-150 ${isConnecting ? 'opacity-80 scale-95' : ''}`} strokeWidth={1.8} />
              </button>

              {/* Status Label + Icon (never hue-only) */}
              <div className="mt-6 flex items-center gap-2">
                {isConnected ? (
                  <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                ) : isConnecting ? (
                  <Wifi className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                ) : (
                  <ShieldAlert className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                )}
                <span
                  className={`text-sm font-semibold ${
                    isConnected
                      ? 'text-emerald-800 dark:text-emerald-400'
                      : isConnecting
                      ? 'text-amber-700 dark:text-amber-400'
                      : 'text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {isConnected
                    ? t.popupProtected
                    : isConnecting
                    ? t.popupConnecting
                    : t.popupNotProtected}
                </span>
              </div>

              {/* Clean unboxed session metadata */}
              <div className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
                {isConnected ? (
                  <>
                    <span className="font-mono-num">{formatDuration(sessionSeconds)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedServer.protocol}</span>
                  </>
                ) : (
                  <span>
                    {activeShieldCount}/4 {t.shieldsActive}
                  </span>
                )}
              </div>
            </div>

            {/* Bottom IP Summary Line (unboxed hairline divider) */}
            <div className="pt-3.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">{t.yourIp}</div>
                <div className="font-mono-num text-[13px] font-medium text-slate-900 dark:text-slate-100 mt-0.5">
                  {visibleIp}
                </div>
              </div>
              <div className="flex items-center gap-2 min-w-0">
                <CountryFlag code={visibleCode} size="sm" />
                <div className="text-end min-w-0">
                  <div className="text-xs font-medium text-slate-800 dark:text-slate-200 truncate">
                    {visibleCity}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {visibleCountry}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'locations' && (
          <div className="flex-1 flex flex-col min-h-0">
            <div className="px-4 pt-4 pb-3 space-y-2.5 border-b border-slate-100 dark:border-slate-800">
              <div className="relative">
                <Search className={`w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 ${isAr ? 'right-3' : 'left-3'}`} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className={`w-full h-10 rounded-lg bg-slate-50 dark:bg-slate-800/70 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                    isAr ? 'pr-9 pl-8' : 'pl-9 pr-8'
                  }`}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label={t.resetFilter}
                    className={`absolute top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer ${
                      isAr ? 'left-2.5' : 'right-2.5'
                    }`}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-lg">
                {(['all', 'free', 'pro'] as const).map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setTierFilter(tier)}
                    className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      tierFilter === tier
                        ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-50 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {tier === 'all' ? t.filterAll : tier === 'free' ? t.filterFree : t.filterPro}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto popup-scroll divide-y divide-slate-100 dark:divide-slate-800/70">
              {groupedCountries.length === 0 ? (
                <div className="px-5 py-12 text-center">
                  <p className="text-sm text-slate-500 dark:text-slate-400">{t.noServersFound}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setTierFilter('all');
                    }}
                    className="mt-3 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
                  >
                    {t.resetFilter}
                  </button>
                </div>
              ) : (
                groupedCountries.map((group) => {
                  const hasMultiple = group.servers.length > 1;
                  const isSearching = searchQuery.trim().length > 0;
                  const isExpanded = hasMultiple && (isSearching || expandedCountry === group.countryCode);
                  const singleServer = group.servers[0];
                  const hasSelected = group.servers.some((s) => s.id === selectedServer.id);

                  return (
                    <div key={group.countryCode}>
                      <button
                        type="button"
                        onClick={() => {
                          if (hasMultiple) {
                            setExpandedCountry((prev) =>
                              prev === group.countryCode ? null : group.countryCode
                            );
                          } else {
                            onSelectServer(singleServer);
                            onChangeTab('home');
                          }
                        }}
                        className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-start transition-colors cursor-pointer ${
                          hasSelected && !isExpanded
                            ? 'bg-emerald-50/80 dark:bg-emerald-950/30'
                            : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <CountryFlag code={group.countryCode} size="md" />
                          <div className="min-w-0">
                            <div className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                              {isAr ? group.countryAr : group.country}
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                              {hasMultiple ? (
                                <span>
                                  {isAr
                                    ? `${group.servers.length} مدن`
                                    : `${group.servers.length} cities`}
                                </span>
                              ) : (
                                <>
                                  <span>{isAr ? singleServer.cityAr : singleServer.city}</span>
                                  <span aria-hidden="true">·</span>
                                  <span>
                                    {singleServer.tier === 'free' ? t.freeLabel : t.proLabel}
                                  </span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2.5 shrink-0">
                          <span className="font-mono-num text-[11px] text-slate-500 dark:text-slate-400">
                            {group.bestPing} ms
                          </span>
                          <SignalBars level={group.bestSignal} />
                          {hasMultiple && (
                            <ChevronDown
                              className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-150 ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          )}
                        </div>
                      </button>

                      {isExpanded && (
                        <div className="bg-slate-50/75 dark:bg-slate-900/55 divide-y divide-slate-100 dark:divide-slate-800/60">
                          {group.servers.map((server) => {
                            const isActive = server.id === selectedServer.id;
                            return (
                              <button
                                key={server.id}
                                type="button"
                                onClick={() => {
                                  onSelectServer(server);
                                  onChangeTab('home');
                                }}
                                className={`w-full py-2.5 flex items-center justify-between gap-3 text-start transition-colors cursor-pointer ${
                                  isAr ? 'pr-12 pl-4' : 'pl-12 pr-4'
                                } ${
                                  isActive
                                    ? 'bg-emerald-50/90 dark:bg-emerald-950/40'
                                    : 'hover:bg-slate-100/80 dark:hover:bg-slate-800/60'
                                }`}
                              >
                                <div className="min-w-0">
                                  <div
                                    className={`text-[13px] truncate ${
                                      isActive
                                        ? 'font-semibold text-emerald-800 dark:text-emerald-400'
                                        : 'font-medium text-slate-800 dark:text-slate-200'
                                    }`}
                                  >
                                    {isAr ? server.cityAr : server.city}
                                  </div>
                                  <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                                    <span>{server.tier === 'free' ? t.freeLabel : t.proLabel}</span>
                                    <span aria-hidden="true">·</span>
                                    <span>{server.protocol}</span>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2.5 shrink-0">
                                  <span className="font-mono-num text-[11px] text-slate-500 dark:text-slate-400">
                                    {server.pingMs} ms
                                  </span>
                                  <SignalBars level={server.signal} />
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {activeTab === 'shield' && (
          <div className="flex-1 flex flex-col px-5 py-5 overflow-y-auto popup-scroll">
            <div className="pb-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                {t.tabShield}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {activeShieldCount}/4 {t.shieldsActive} · {bypassCount} {isAr ? 'مواقع مستثناة' : 'bypass rules'}
              </p>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {shieldItems.map(({ key, label, desc, Icon }) => (
                <div key={key} className="py-4 flex items-center justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                        {label}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                        {desc}
                      </div>
                    </div>
                  </div>
                  <ToggleSwitch
                    checked={protection[key]}
                    onChange={() => onToggleProtection(key)}
                    label={label}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="flex-1 flex flex-col px-5 py-5 overflow-y-auto popup-scroll">
            <div className="pb-4 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                {t.tabSettings}
              </h3>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800/70">
              <div className="py-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {t.killSwitch}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {t.killSwitchDesc}
                  </div>
                </div>
                <ToggleSwitch
                  checked={protection.killSwitch}
                  onChange={() => onToggleProtection('killSwitch')}
                  label={t.killSwitch}
                />
              </div>

              <div className="py-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {t.autoConnect}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {t.autoConnectDesc}
                  </div>
                </div>
                <ToggleSwitch
                  checked={protection.autoConnect}
                  onChange={() => onToggleProtection('autoConnect')}
                  label={t.autoConnect}
                />
              </div>

              <div className="py-4 flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {t.languageLabel}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {isAr ? 'العربية (RTL)' : 'English (LTR)'}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onToggleLanguage}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100 transition-colors cursor-pointer"
                >
                  {isAr ? 'English' : 'العربية'}
                </button>
              </div>

              <div className="py-4 flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
                <span>{isAr ? 'البروتوكول' : 'Protocol'}</span>
                <span className="font-mono-num text-slate-700 dark:text-slate-300">
                  {selectedServer.protocol}
                </span>
              </div>
              <div className="py-4 flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
                <span>{isAr ? 'المعيار' : 'Extension platform'}</span>
                <span className="font-mono-num text-slate-700 dark:text-slate-300">
                  Chrome Manifest V3
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Popup Navigation Bar */}
      <nav
        aria-label="Popup navigation"
        className="h-14 border-t border-slate-100 dark:border-slate-800/80 grid grid-cols-4 bg-white dark:bg-[#111827]"
      >
        {(
          [
            { id: 'home', label: t.tabHome, Icon: Lock },
            { id: 'locations', label: t.tabLocations, Icon: Globe },
            { id: 'shield', label: t.tabShield, Icon: ShieldCheck },
            { id: 'settings', label: t.tabSettings, Icon: Settings },
          ] as const
        ).map(({ id, label, Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChangeTab(id)}
              className={`flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-600 ${
                active
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <Icon className="w-[18px] h-[18px]" strokeWidth={active ? 2.2 : 1.8} />
              <span className="text-[11px] font-medium whitespace-nowrap">{label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
