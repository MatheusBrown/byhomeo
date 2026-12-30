import { useState } from 'react';
import { ArrowRight, Crown, Medal, Trophy, User } from 'lucide-react';
import { useAuthRanking, type RankingUser } from '../context/AuthRankingContext';

interface HomeTopRankingWidgetProps {
  onOpenGym: () => void;
}

type PodiumRank = 1 | 2 | 3;

interface TechTierStyle {
  id: string;
  rankCode: string;
  arcPrimary: string;
  arcSecondary: string;
  arcBright: string;
  nodeColor: string;
  tickColor: string;
  conicSheen: string;
  ambientGlow: string;
  hoverGlow: string;
  pillSurface: string;
  pillText: string;
  pillIcon: string;
  pointsText: string;
  floatClass: string;
  badgeAnimClass: string;
  pedestalLine: string;
}

const TECH_TIERS: Record<PodiumRank, TechTierStyle> = {
  1: {
    id: 'gold',
    rankCode: '#1',
    arcPrimary: '#F5B800',
    arcSecondary: '#FFD43B',
    arcBright: '#FFF3A1',
    nodeColor: '#FFD43B',
    tickColor: 'rgba(245, 184, 0, 0.5)',
    conicSheen:
      'conic-gradient(from 0deg, rgba(255,240,128,0) 0deg, rgba(255,240,128,0.95) 48deg, rgba(245,184,0,0.4) 110deg, rgba(255,212,59,0) 170deg, rgba(255,240,128,0) 240deg, rgba(255,212,59,0.75) 295deg, rgba(255,240,128,0) 360deg)',
    ambientGlow:
      'radial-gradient(circle, rgba(255,212,59,0.34) 0%, rgba(245,184,0,0.12) 48%, rgba(245,184,0,0) 74%)',
    hoverGlow:
      'radial-gradient(circle, rgba(255,212,59,0.48) 0%, rgba(245,184,0,0.18) 52%, rgba(245,184,0,0) 76%)',
    pillSurface:
      'bg-[#161511]/90 dark:bg-[#1A1811]/95 border-[#F5B800]/55 shadow-[0_6px_18px_-4px_rgba(245,184,0,0.45)]',
    pillText: 'text-[#FFE373]',
    pillIcon: 'text-[#FFD43B]',
    pointsText: 'text-[#B57F00] dark:text-[#FFD43B]',
    floatClass: 'podium-float-gold',
    badgeAnimClass: 'podium-trophy',
    pedestalLine: 'from-transparent via-[#F5B800]/70 to-transparent',
  },
  2: {
    id: 'bronze',
    rankCode: '#2',
    arcPrimary: '#CD7F32',
    arcSecondary: '#E09A5C',
    arcBright: '#F6CCA0',
    nodeColor: '#E09A5C',
    tickColor: 'rgba(205, 127, 50, 0.44)',
    conicSheen:
      'conic-gradient(from 40deg, rgba(224,154,92,0) 0deg, rgba(246,204,160,0.9) 45deg, rgba(205,127,50,0.35) 115deg, rgba(205,127,50,0) 180deg, rgba(224,154,92,0.55) 290deg, rgba(224,154,92,0) 360deg)',
    ambientGlow:
      'radial-gradient(circle, rgba(224,154,92,0.24) 0%, rgba(205,127,50,0.09) 50%, rgba(205,127,50,0) 74%)',
    hoverGlow:
      'radial-gradient(circle, rgba(224,154,92,0.38) 0%, rgba(205,127,50,0.14) 52%, rgba(205,127,50,0) 76%)',
    pillSurface:
      'bg-[#181310]/88 dark:bg-[#1C1612]/95 border-[#E09A5C]/50 shadow-[0_6px_16px_-4px_rgba(205,127,50,0.35)]',
    pillText: 'text-[#F3BE8A]',
    pillIcon: 'text-[#E09A5C]',
    pointsText: 'text-[#9A5820] dark:text-[#E7A870]',
    floatClass: 'podium-float-bronze',
    badgeAnimClass: 'podium-trophy-delayed',
    pedestalLine: 'from-transparent via-[#CD7F32]/55 to-transparent',
  },
  3: {
    id: 'silver',
    rankCode: '#3',
    arcPrimary: '#94A3B8',
    arcSecondary: '#CBD5E1',
    arcBright: '#F8FAFC',
    nodeColor: '#CBD5E1',
    tickColor: 'rgba(148, 163, 184, 0.48)',
    conicSheen:
      'conic-gradient(from 120deg, rgba(226,232,240,0) 0deg, rgba(248,250,252,0.92) 44deg, rgba(184,194,204,0.38) 110deg, rgba(184,194,204,0) 180deg, rgba(203,213,225,0.6) 295deg, rgba(226,232,240,0) 360deg)',
    ambientGlow:
      'radial-gradient(circle, rgba(148,163,184,0.24) 0%, rgba(184,194,204,0.10) 50%, rgba(184,194,204,0) 74%)',
    hoverGlow:
      'radial-gradient(circle, rgba(148,163,184,0.40) 0%, rgba(203,213,225,0.16) 52%, rgba(184,194,204,0) 76%)',
    pillSurface:
      'bg-[#13161A]/88 dark:bg-[#161B21]/95 border-[#CBD5E1]/45 shadow-[0_6px_16px_-4px_rgba(148,163,184,0.32)]',
    pillText: 'text-[#E2E8F0]',
    pillIcon: 'text-[#CBD5E1]',
    pointsText: 'text-[#475569] dark:text-[#CBD5E1]',
    floatClass: 'podium-float-silver',
    badgeAnimClass: 'podium-trophy',
    pedestalLine: 'from-transparent via-[#94A3B8]/55 to-transparent',
  },
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'E';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function TechAvatar({
  entry,
  isCenter,
  tier,
}: {
  entry: RankingUser | null;
  isCenter: boolean;
  tier: TechTierStyle;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!entry) {
    return (
      <div className="relative w-full h-full rounded-full bg-gradient-to-b from-[#F4F6F8] to-[#E9EEF2] dark:from-[#171B1E] dark:to-[#101315] flex items-center justify-center overflow-hidden">
        {/* Subtle holographic reticle grid */}
        <svg
          viewBox="0 0 100 100"
          fill="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full opacity-45 dark:opacity-35"
        >
          <circle
            cx="50"
            cy="50"
            r="34"
            stroke={tier.arcPrimary}
            strokeWidth="0.7"
            strokeDasharray="2 4"
          />
          <line x1="50" y1="8" x2="50" y2="20" stroke={tier.arcPrimary} strokeWidth="0.7" />
          <line x1="50" y1="80" x2="50" y2="92" stroke={tier.arcPrimary} strokeWidth="0.7" />
          <line x1="8" y1="50" x2="20" y2="50" stroke={tier.arcPrimary} strokeWidth="0.7" />
          <line x1="80" y1="50" x2="92" y2="50" stroke={tier.arcPrimary} strokeWidth="0.7" />
        </svg>
        <User
          strokeWidth={1.5}
          className={`relative z-10 text-[#8A94A3] dark:text-[#5B6572] ${
            isCenter ? 'w-10 h-10 sm:w-14 sm:h-14' : 'w-8 h-8 sm:w-10 sm:h-10'
          }`}
        />
      </div>
    );
  }

  if (entry.photoURL && !imgFailed) {
    return (
      <img
        src={entry.photoURL}
        alt={entry.displayName}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-full h-full rounded-full object-cover"
      />
    );
  }

  return (
    <div
      className={`w-full h-full rounded-full flex items-center justify-center font-bold tracking-tight select-none bg-gradient-to-br from-[#0E4D3A] via-[#125A44] to-[#092B20] text-white ${
        isCenter ? 'text-[24px] sm:text-[34px]' : 'text-[18px] sm:text-[24px]'
      }`}
    >
      {getInitials(entry.displayName)}
    </div>
  );
}

function TechOrbitalRings({
  tier,
  isCenter,
  isEmpty,
}: {
  tier: TechTierStyle;
  isCenter: boolean;
  isEmpty: boolean;
}) {
  const gradMain = `tech-arc-${tier.id}-${isEmpty ? 'e' : 'f'}`;
  const ticks = Array.from({ length: 24 }, (_, idx) => idx * 15);

  return (
    <>
      {/* Layer 1: Rotating sweeping metallic light sheen (machined bezel) */}
      <div
        aria-hidden="true"
        style={{ background: tier.conicSheen }}
        className={`pointer-events-none absolute inset-[6px] sm:inset-[9px] rounded-full p-[2.5px] sm:p-[3px] ${
          isCenter ? 'podium-orbit-cw' : 'podium-orbit-cw-slow'
        } ${isEmpty ? 'opacity-45' : 'opacity-100'}`}
      >
        <div className="w-full h-full rounded-full bg-white dark:bg-[#111312]" />
      </div>

      {/* Layer 2: Precision SVG Outer Orbital HUD + Micro-ticks */}
      <svg
        viewBox="0 0 220 220"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
      >
        <defs>
          <linearGradient id={gradMain} x1="20" y1="20" x2="200" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={tier.arcBright} />
            <stop offset="45%" stopColor={tier.arcSecondary} />
            <stop offset="100%" stopColor={tier.arcPrimary} />
          </linearGradient>
        </defs>

        {/* Static precision hairline track */}
        <circle
          cx="110"
          cy="110"
          r="98"
          stroke={tier.arcPrimary}
          strokeWidth={isEmpty ? '1.2' : '1.4'}
          strokeDasharray={isEmpty ? '4 5' : undefined}
          opacity={isEmpty ? '0.42' : '0.26'}
        />

        {/* Delicate 24-tick radial instrument dial */}
        <g opacity={isEmpty ? '0.32' : isCenter ? '0.68' : '0.48'}>
          {ticks.map((deg) => {
            const isMajor = deg % 90 === 0;
            return (
              <line
                key={deg}
                x1="110"
                y1={isMajor ? '3' : '6'}
                x2="110"
                y2={isMajor ? '11' : '10'}
                stroke={isMajor ? tier.arcSecondary : tier.tickColor}
                strokeWidth={isMajor ? '1.8' : '1.1'}
                strokeLinecap="round"
                transform={`rotate(${deg} 110 110)`}
              />
            );
          })}
        </g>

        {/* Slow clockwise segmented telemetry arc + glowing orbital node */}
        <g
          className={isCenter ? 'podium-orbit-cw' : 'podium-orbit-cw-slow'}
          style={{ transformOrigin: '110px 110px' }}
        >
          <circle
            cx="110"
            cy="110"
            r="105"
            stroke={`url(#${gradMain})`}
            strokeWidth={isCenter ? '2.4' : '1.8'}
            strokeLinecap="round"
            strokeDasharray={isEmpty ? '26 42 12 85' : '58 46 22 94'}
            opacity={isEmpty ? '0.52' : '0.92'}
          />
          {/* Orbital beacon dot */}
          <circle
            cx="110"
            cy="5"
            r={isCenter ? '3.4' : '2.6'}
            fill={tier.arcBright}
            opacity={isEmpty ? '0.55' : '1'}
          />
          <circle
            cx="110"
            cy="5"
            r={isCenter ? '6.5' : '5'}
            fill={tier.nodeColor}
            opacity={isEmpty ? '0.15' : '0.32'}
          />
        </g>

        {/* Counter-rotating inner precision arc */}
        <g
          className="podium-orbit-ccw"
          style={{ transformOrigin: '110px 110px' }}
        >
          <circle
            cx="110"
            cy="110"
            r="92"
            stroke={`url(#${gradMain})`}
            strokeWidth={isEmpty ? '1.2' : '1.6'}
            strokeLinecap="round"
            strokeDasharray="34 78 16 110"
            opacity={isEmpty ? '0.38' : '0.68'}
          />
        </g>

        {/* Crisp inner metallic ring framing the avatar */}
        <circle
          cx="110"
          cy="110"
          r="85"
          stroke={`url(#${gradMain})`}
          strokeWidth={isEmpty ? '1.6' : isCenter ? '2.8' : '2.2'}
          strokeDasharray={isEmpty ? '6 5' : undefined}
          opacity={isEmpty ? '0.55' : '0.95'}
        />
      </svg>
    </>
  );
}

function PodiumSlot({
  rank,
  entry,
  isCurrentUser,
  onOpenGym,
}: {
  rank: PodiumRank;
  entry: RankingUser | null;
  isCurrentUser: boolean;
  onOpenGym: () => void;
}) {
  const tier = TECH_TIERS[rank];
  const isCenter = rank === 1;
  const isEmpty = !entry;

  const ringBoxClass = isCenter
    ? 'w-[114px] h-[114px] sm:w-[164px] sm:h-[164px] md:w-[184px] md:h-[184px]'
    : 'w-[86px] h-[86px] sm:w-[126px] sm:h-[126px] md:w-[140px] md:h-[140px]';

  const avatarInsetClass = isCenter
    ? 'inset-[14px] sm:inset-[21px] md:inset-[23px]'
    : 'inset-[11px] sm:inset-[16px] md:inset-[18px]';

  return (
    <li
      className={`flex flex-col items-center text-center min-w-0 ${
        isCenter ? 'pb-3 sm:pb-6 z-10' : 'pt-4 sm:pt-8'
      }`}
    >
      <button
        type="button"
        onClick={onOpenGym}
        aria-label={
          entry
            ? `Puesto ${rank}: ${entry.displayName}, ${entry.points} puntos. Ir al Gym.`
            : `Puesto ${rank} disponible. Ir al Gym para ocuparlo.`
        }
        className="podium-slot group relative flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E4D3A] dark:focus-visible:ring-[#2EB68B] rounded-3xl px-1.5 py-2 cursor-pointer"
      >
        {/* Hover scale container kept separate from floating transform */}
        <div className="transition-transform duration-200 ease-out group-hover:scale-105 group-focus-visible:scale-105">
          {/* Smooth staggered floating motion container */}
          <div className={`relative ${tier.floatClass}`}>
            {/* Soft ambient radial light aura */}
            <div
              aria-hidden="true"
              style={{ background: tier.ambientGlow }}
              className={`pointer-events-none absolute -inset-4 sm:-inset-6 rounded-full blur-md ${
                isCenter ? 'podium-gold-pulse' : ''
              } ${isEmpty ? 'opacity-45' : 'opacity-100'}`}
            />

            {/* Hover glow boost */}
            <div
              aria-hidden="true"
              style={{ background: tier.hoverGlow }}
              className="pointer-events-none absolute -inset-5 sm:-inset-7 rounded-full blur-md opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200"
            />

            {/* Subtle twinkling orbital micro-pips around 1st place */}
            {isCenter && (
              <>
                <span
                  aria-hidden="true"
                  style={{ animationDelay: '0s' }}
                  className="podium-sparkle pointer-events-none absolute -top-2 left-3 sm:-top-2.5 sm:left-5 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#FFE373] shadow-[0_0_8px_#FFD43B] z-20"
                />
                <span
                  aria-hidden="true"
                  style={{ animationDelay: '0.9s' }}
                  className="podium-sparkle pointer-events-none absolute top-8 -right-2 sm:top-11 sm:-right-3 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#FFF3A1] shadow-[0_0_10px_#FFD43B] z-20"
                />
                <span
                  aria-hidden="true"
                  style={{ animationDelay: '1.6s' }}
                  className="podium-sparkle pointer-events-none absolute bottom-7 -left-2 sm:bottom-10 sm:-left-3 w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-[#F5B800] shadow-[0_0_8px_#F5B800] z-20"
                />
              </>
            )}

            {/* Main Circular Tech Orbital Assembly */}
            <div className={`relative ${ringBoxClass}`}>
              <TechOrbitalRings tier={tier} isCenter={isCenter} isEmpty={isEmpty} />

              {/* Circular Photo / Standby Reticle */}
              <div
                className={`absolute ${avatarInsetClass} rounded-full overflow-hidden ring-2 ring-white/95 dark:ring-[#111312] shadow-[inset_0_2px_10px_rgba(0,0,0,0.14)]`}
              >
                <TechAvatar entry={entry} isCenter={isCenter} tier={tier} />
              </div>

              {/* Sleek Frosted-Titanium Floating Rank Chip */}
              <div
                className={`absolute left-1/2 -translate-x-1/2 z-20 ${
                  isCenter ? '-bottom-2.5 sm:-bottom-3' : '-bottom-2 sm:-bottom-2.5'
                }`}
              >
                <div
                  className={`${tier.badgeAnimClass} inline-flex items-center gap-1 rounded-full border backdrop-blur-md transition-shadow duration-200 ${
                    tier.pillSurface
                  } ${
                    isCenter
                      ? 'px-2.5 py-0.5 sm:px-3 sm:py-1'
                      : 'px-2 py-0.5 sm:px-2.5 sm:py-0.5'
                  } ${isEmpty ? 'opacity-75' : ''}`}
                >
                  {isCenter ? (
                    <Crown
                      className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${tier.pillIcon} shrink-0`}
                      strokeWidth={2.2}
                    />
                  ) : (
                    <Medal
                      className={`w-2.5 h-2.5 sm:w-3 sm:h-3 ${tier.pillIcon} shrink-0`}
                      strokeWidth={2.2}
                    />
                  )}
                  <span
                    className={`font-mono font-bold tracking-tight leading-none ${
                      tier.pillText
                    } ${isCenter ? 'text-[11px] sm:text-[12.5px]' : 'text-[10px] sm:text-[11px]'}`}
                  >
                    {tier.rankCode}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Subtle holographic light bar beneath ring */}
        <div
          aria-hidden="true"
          className={`mt-5 sm:mt-6 h-px bg-gradient-to-r ${tier.pedestalLine} transition-all duration-200 group-hover:w-16 ${
            isCenter ? 'w-14 sm:w-20' : 'w-10 sm:w-14'
          } ${isEmpty ? 'opacity-40' : 'opacity-90'}`}
        />

        {/* Name & Points */}
        <div className="w-full mt-2.5 sm:mt-3">
          {entry ? (
            <>
              <div className="flex items-center justify-center gap-1 sm:gap-1.5 max-w-full px-0.5">
                <span
                  className={`font-semibold tracking-[-0.015em] text-[#1D1D1F] dark:text-[#F5F5F7] truncate ${
                    isCenter
                      ? 'text-[13px] sm:text-[16px] max-w-[104px] sm:max-w-[170px]'
                      : 'text-[12px] sm:text-[14.5px] max-w-[82px] sm:max-w-[132px]'
                  }`}
                >
                  {entry.displayName}
                </span>
                {isCurrentUser && (
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#E4F6EC] dark:bg-[#2EB68B]/20 text-[#0E4D3A] dark:text-[#34D399] shrink-0">
                    Tú
                  </span>
                )}
              </div>
              <p
                className={`mt-0.5 font-mono font-bold tabular-nums tracking-[-0.02em] ${
                  tier.pointsText
                } ${isCenter ? 'text-[16px] sm:text-[21px]' : 'text-[12.5px] sm:text-[15px]'}`}
              >
                {entry.points.toLocaleString('es-AR')} pts
              </p>
            </>
          ) : (
            <>
              <p
                className={`font-semibold tracking-[-0.01em] text-[#1D1D1F]/80 dark:text-[#F5F5F7]/80 ${
                  isCenter ? 'text-[13px] sm:text-[15px]' : 'text-[11.5px] sm:text-[14px]'
                }`}
              >
                Disponible
              </p>
              <p className="text-[10.5px] sm:text-[12px] text-[#86868B] dark:text-[#8E8E93] mt-0.5">
                Estudiante #{rank}
              </p>
              <p
                className={`mt-0.5 font-mono font-semibold tabular-nums text-[#6E6E73] dark:text-[#8E8E93] ${
                  isCenter ? 'text-[13px] sm:text-[16px]' : 'text-[11.5px] sm:text-[13px]'
                }`}
              >
                0 pts
              </p>
            </>
          )}
        </div>
      </button>
    </li>
  );
}

export function HomeTopRankingWidget({ onOpenGym }: HomeTopRankingWidgetProps) {
  const { isConfigured, topThree, leaderboardLoading, user } = useAuthRanking();

  if (!isConfigured) {
    return null;
  }

  // Podium order: Left = #2 (Bronze), Center = #1 (Gold), Right = #3 (Silver)
  const podiumSlots: Array<{ rank: PodiumRank; entry: RankingUser | null }> = [
    { rank: 2, entry: topThree[1] ?? null },
    { rank: 1, entry: topThree[0] ?? null },
    { rank: 3, entry: topThree[2] ?? null },
  ];

  return (
    <section
      aria-labelledby="home-top3-gym-heading"
      className="max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-14"
    >
      <div className="relative rounded-[28px] border border-[#EAEAEF] dark:border-[#242429] bg-white dark:bg-[#111312] px-4 py-6 sm:p-8 md:p-10 shadow-[0_22px_54px_-34px_rgba(15,23,42,0.14)] dark:shadow-none transition-colors duration-200 overflow-hidden">
        {/* Ultra-subtle precision architectural dot-grid backdrop */}
        <div
          aria-hidden="true"
          style={{
            backgroundImage:
              'radial-gradient(circle, currentColor 1px, transparent 1px)',
            backgroundSize: '24px 24px',
            maskImage:
              'radial-gradient(ellipse 72% 68% at 50% 62%, black 20%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 72% 68% at 50% 62%, black 20%, transparent 100%)',
          }}
          className="pointer-events-none absolute inset-0 text-[#0E4D3A]/[0.055] dark:text-[#2EB68B]/[0.07]"
        />

        {/* Header */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-9">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#9A6F28] dark:text-[#E7C07D] mb-1.5">
              <Trophy className="w-3.5 h-3.5 text-[#D5A65E]" />
              <span>Ranking Global</span>
            </div>
            <h2
              id="home-top3-gym-heading"
              className="text-[24px] sm:text-[30px] font-bold tracking-[-0.025em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-tight"
            >
              Top 3 · Gym
            </h2>
            <p className="text-[14px] text-[#6E6E73] dark:text-[#A1A1A6] mt-1">
              Entrená con preguntas reales de examen y sumá puntos en tiempo real.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenGym}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-semibold bg-[#0E4D3A] hover:bg-[#0B3E2E] dark:bg-[#2EB68B] dark:hover:bg-[#259E78] text-white dark:text-[#071A13] transition-colors cursor-pointer shrink-0 self-start sm:self-auto whitespace-nowrap"
          >
            <span>Ir al Gym</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* High-Tech Orbital Circular Podium */}
        {leaderboardLoading ? (
          <div
            className="relative z-10 grid grid-cols-3 items-end gap-2 sm:gap-6 max-w-3xl mx-auto pt-4 pb-2"
            aria-label="Cargando Top 3 del Gym"
          >
            {[2, 1, 3].map((slot) => {
              const isCenter = slot === 1;
              return (
                <div
                  key={slot}
                  className={`flex flex-col items-center animate-pulse ${
                    isCenter ? 'pb-3 sm:pb-6' : 'pt-4 sm:pt-8'
                  }`}
                >
                  <div
                    className={`rounded-full bg-[#EFEFF4] dark:bg-white/[0.08] ${
                      isCenter
                        ? 'w-[114px] h-[114px] sm:w-[164px] sm:h-[164px]'
                        : 'w-[86px] h-[86px] sm:w-[126px] sm:h-[126px]'
                    }`}
                  />
                  <div className="mt-5 h-3.5 w-20 sm:w-28 rounded bg-[#EFEFF4] dark:bg-white/[0.08]" />
                  <div className="mt-2 h-3 w-12 sm:w-16 rounded bg-[#F4F4F7] dark:bg-white/[0.05]" />
                </div>
              );
            })}
          </div>
        ) : (
          <ol className="relative z-10 grid grid-cols-3 items-end gap-1 sm:gap-6 max-w-3xl mx-auto pt-2 sm:pt-4 pb-1">
            {podiumSlots.map(({ rank, entry }) => (
              <PodiumSlot
                key={rank}
                rank={rank}
                entry={entry}
                isCurrentUser={Boolean(user && entry && entry.uid === user.uid)}
                onOpenGym={onOpenGym}
              />
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
