import { motion } from 'motion/react';
import { Clapperboard, Gamepad2, Headphones } from 'lucide-react';
import type { Language } from '../types/api';
import { SPRINGS } from '../motion/transitions';

export type EcosystemDomain = 'gaming' | 'cinema' | 'music';

interface DomainSwitcherProps {
  activeDomain: EcosystemDomain;
  language: Language;
  onChangeDomain: (domain: EcosystemDomain) => void;
}

interface DomainItem {
  id: EcosystemDomain;
  enLabel: string;
  faLabel: string;
  brandEn: string;
  brandFa: string;
  icon: typeof Gamepad2;
  activeBgClass: string;
  activeIconClass: string;
  glowGradient: string;
}

const DOMAIN_ITEMS: DomainItem[] = [
  {
    id: 'gaming',
    enLabel: 'Gaming',
    faLabel: 'گیمینگ',
    brandEn: 'AIGameria',
    brandFa: 'AIGameria',
    icon: Gamepad2,
    activeBgClass:
      'bg-gradient-to-b from-sky-400/25 via-cyan-500/18 to-emerald-500/18 border-sky-300/45 shadow-[0_4px_18px_rgba(56,189,248,0.22),inset_0_1px_0_rgba(255,255,255,0.24)]',
    activeIconClass: 'text-sky-300',
    glowGradient:
      'radial-gradient(ellipse 55% 100% at 50% 0%, rgba(56,189,248,0.14), rgba(16,185,129,0.04) 55%, transparent 80%)',
  },
  {
    id: 'cinema',
    enLabel: 'Cinema',
    faLabel: 'سینما',
    brandEn: 'AI Petros Cinema',
    brandFa: 'سینما پتروس',
    icon: Clapperboard,
    activeBgClass:
      'bg-gradient-to-b from-amber-400/24 via-amber-500/16 to-rose-600/20 border-amber-300/45 shadow-[0_4px_18px_rgba(245,158,11,0.22),inset_0_1px_0_rgba(255,255,255,0.24)]',
    activeIconClass: 'text-amber-300',
    glowGradient:
      'radial-gradient(ellipse 55% 100% at 50% 0%, rgba(245,158,11,0.16), rgba(225,29,72,0.06) 55%, transparent 80%)',
  },
  {
    id: 'music',
    enLabel: 'Music',
    faLabel: 'موزیک',
    brandEn: 'AI Petros Music',
    brandFa: 'موزیک پتروس',
    icon: Headphones,
    activeBgClass:
      'bg-gradient-to-b from-violet-400/26 via-purple-500/18 to-amber-500/16 border-violet-300/45 shadow-[0_4px_18px_rgba(168,85,247,0.24),inset_0_1px_0_rgba(255,255,255,0.24)]',
    activeIconClass: 'text-violet-300',
    glowGradient:
      'radial-gradient(ellipse 55% 100% at 50% 0%, rgba(168,85,247,0.17), rgba(245,158,11,0.06) 55%, transparent 80%)',
  },
];

/**
 * VisionOS-style dark obsidian glass top-level switcher for the 3-pillar ecosystem:
 * AIGameria (Gaming) | AI Petros Cinema (Movies & Video) | AI Petros Music (Audio & Streaming).
 */
export function DomainSwitcher({
  activeDomain,
  language,
  onChangeDomain,
}: DomainSwitcherProps) {
  const isFa = String(language).toLowerCase().startsWith('fa');
  const activeMeta =
    DOMAIN_ITEMS.find((item) => item.id === activeDomain) ?? DOMAIN_ITEMS[0];

  return (
    <div
      data-testid="ecosystem-domain-bar"
      data-active-domain={activeDomain}
      className="relative z-30 w-full border-b border-white/[0.08] bg-[#07090D]"
      style={{ backgroundImage: activeMeta.glowGradient }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-center px-3 py-2 sm:px-6">
        <div
          role="tablist"
          aria-label={isFa ? 'انتخاب پلتفرم' : 'Ecosystem vertical'}
          className="inline-flex max-w-full items-center gap-1 rounded-2xl border border-white/12 bg-[#0C1018]/92 p-1 shadow-[0_10px_28px_rgba(0,0,0,0.48),inset_0_1px_0_rgba(255,255,255,0.12)] brushed-titanium"
        >
          {DOMAIN_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeDomain === item.id;
            const label = isFa ? item.faLabel : item.enLabel;
            const brandTitle = isFa ? item.brandFa : item.brandEn;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`domain-tab-${item.id}`}
                title={brandTitle}
                onClick={() => onChangeDomain(item.id)}
                className={`relative flex min-h-[36px] items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400 sm:min-h-[38px] sm:px-4 ${
                  active ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="ecosystem-domain-pill"
                    transition={SPRINGS.snappy}
                    className={`absolute inset-0 rounded-xl border ${item.activeBgClass}`}
                  />
                )}
                <Icon
                  className={`relative z-10 h-3.5 w-3.5 shrink-0 ${
                    active ? item.activeIconClass : 'text-slate-400'
                  }`}
                  aria-hidden="true"
                />
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
