import React from 'react';
import { ArrowRight, Dumbbell, Trophy } from 'lucide-react';
import { useAuthRanking } from '../context/AuthRankingContext';
import { UserAvatar } from './GymAuthControl';

interface GymRankingViewProps {
  onStartTraining: () => void;
}

function getRankBadgeStyle(rank: number): string {
  if (rank === 1) {
    return 'bg-[#D5A65E]/18 text-[#9A6F28] dark:bg-[#D5A65E]/20 dark:text-[#E7C07D] ring-1 ring-[#D5A65E]/35';
  }
  if (rank === 2) {
    return 'bg-slate-400/15 text-slate-600 dark:bg-slate-300/15 dark:text-slate-200 ring-1 ring-slate-400/30';
  }
  if (rank === 3) {
    return 'bg-amber-700/12 text-amber-800 dark:bg-amber-600/20 dark:text-amber-300 ring-1 ring-amber-700/25';
  }
  return 'text-[#86868B] dark:text-[#8E8E93]';
}

export function GymRankingView({ onStartTraining }: GymRankingViewProps) {
  const {
    isConfigured,
    user,
    authBusy,
    currentUserProfile,
    leaderboard,
    leaderboardLoading,
    leaderboardError,
    signInWithGoogle,
  } = useAuthRanking();

  const currentUserIndex = user
    ? leaderboard.findIndex((entry) => entry.uid === user.uid)
    : -1;

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Header summary card */}
      <div className="rounded-[28px] bg-white dark:bg-[#111312] border border-black/[0.06] dark:border-white/[0.08] p-6 sm:p-8 shadow-[0_2px_20px_rgba(0,0,0,0.03)]">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#0E4D3A] dark:text-[#2EB68B] mb-2">
              <Trophy className="w-3.5 h-3.5" />
              <span>Ranking Global · Top 20</span>
            </div>
            <h2 className="font-display text-2xl sm:text-[28px] font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
              Tabla de posiciones en vivo
            </h2>
            <p className="text-[13px] text-[#6E6E73] dark:text-[#8E8E93] mt-1.5 leading-relaxed">
              Choice: <span className="font-mono font-medium text-[#0E4D3A] dark:text-[#2EB68B]">+10</span> acierto ·{' '}
              <span className="font-mono font-medium text-rose-600 dark:text-rose-400">−3</span> error · Oral/Escrito:{' '}
              <span className="font-mono font-medium text-[#0E4D3A] dark:text-[#2EB68B]">+10</span> /{' '}
              <span className="font-mono font-medium text-[#9A6F28] dark:text-[#E7C07D]">+4</span> /{' '}
              <span className="font-mono font-medium">0</span> pts.
            </p>
          </div>

          <button
            type="button"
            onClick={onStartTraining}
            className="inline-flex items-center justify-center gap-2 shrink-0 rounded-full px-5 py-2.5 text-[13px] font-medium bg-[#0E4D3A] hover:bg-[#0B3E2E] dark:bg-[#2EB68B] dark:hover:bg-[#259E78] text-white dark:text-[#071A13] transition-colors cursor-pointer"
          >
            <Dumbbell className="w-4 h-4" />
            <span>Entrenar</span>
          </button>
        </div>

        {/* Non-blocking sign-in invitation when guest */}
        {isConfigured && !user && (
          <div className="mt-6 pt-5 border-t border-black/[0.06] dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <p className="text-[13px] text-[#6E6E73] dark:text-[#A1A1A6]">
              Inicia sesión con Google para sumar puntos en cada entrenamiento y entrar en el Top 20.
            </p>
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              disabled={authBusy}
              className="inline-flex items-center justify-center gap-2 shrink-0 rounded-full px-4 py-2 text-[13px] font-medium bg-[#F5F5F7] hover:bg-black/[0.07] dark:bg-white/[0.08] dark:hover:bg-white/[0.14] text-[#1D1D1F] dark:text-[#F5F5F7] transition-colors cursor-pointer disabled:opacity-60"
            >
              <span>{authBusy ? 'Conectando...' : 'Entrar con Google'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Personal summary when signed in and outside Top 20 */}
        {user && currentUserProfile && currentUserIndex === -1 && !leaderboardLoading && (
          <div className="mt-6 pt-5 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <UserAvatar
                name={currentUserProfile.displayName}
                photoURL={currentUserProfile.photoURL}
                sizeClass="w-9 h-9"
              />
              <div className="min-w-0">
                <p className="text-[13px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                  Tu puntaje actual · {currentUserProfile.displayName}
                </p>
                <p className="text-[12px] text-[#6E6E73] dark:text-[#8E8E93]">
                  Sigue practicando para entrar en el Top 20
                </p>
              </div>
            </div>
            <span className="font-mono text-[15px] font-semibold tabular-nums text-[#0E4D3A] dark:text-[#2EB68B] shrink-0">
              {currentUserProfile.points.toLocaleString('es-AR')} pts
            </span>
          </div>
        )}
      </div>

      {/* Leaderboard list card */}
      <div className="rounded-[28px] bg-white dark:bg-[#111312] border border-black/[0.06] dark:border-white/[0.08] overflow-hidden shadow-[0_2px_20px_rgba(0,0,0,0.03)]">
        {!isConfigured ? (
          <div className="p-10 text-center">
            <p className="text-[14px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] mb-1">
              Ranking no disponible en este entorno
            </p>
            <p className="text-[13px] text-[#6E6E73] dark:text-[#8E8E93]">
              Puedes seguir entrenando libremente en todas las materias del Gym.
            </p>
          </div>
        ) : leaderboardLoading ? (
          <div className="divide-y divide-black/[0.05] dark:divide-white/[0.06]">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between px-6 py-4 animate-pulse"
              >
                <div className="flex items-center gap-4">
                  <div className="w-8 h-6 rounded-full bg-black/[0.06] dark:bg-white/[0.08]" />
                  <div className="w-10 h-10 rounded-full bg-black/[0.06] dark:bg-white/[0.08]" />
                  <div className="space-y-1.5">
                    <div className="w-36 h-3.5 rounded bg-black/[0.06] dark:bg-white/[0.08]" />
                    <div className="w-20 h-2.5 rounded bg-black/[0.04] dark:bg-white/[0.05]" />
                  </div>
                </div>
                <div className="w-16 h-4 rounded bg-black/[0.06] dark:bg-white/[0.08]" />
              </div>
            ))}
          </div>
        ) : leaderboardError ? (
          <div className="p-10 text-center">
            <p className="text-[14px] font-medium text-[#1D1D1F] dark:text-[#F5F5F7] mb-1">
              {leaderboardError}
            </p>
            <p className="text-[13px] text-[#6E6E73] dark:text-[#8E8E93]">
              El entrenamiento del Gym sigue funcionando normalmente.
            </p>
          </div>
        ) : leaderboard.length === 0 ? (
          <div className="p-12 text-center">
            <div className="mx-auto mb-4 w-12 h-12 rounded-2xl bg-[#0E4D3A]/10 dark:bg-[#2EB68B]/15 flex items-center justify-center text-[#0E4D3A] dark:text-[#2EB68B]">
              <Trophy className="w-5 h-5" />
            </div>
            <h3 className="font-display text-[17px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mb-1">
              Aún no hay estudiantes en el ranking
            </h3>
            <p className="text-[13px] text-[#6E6E73] dark:text-[#8E8E93] max-w-sm mx-auto mb-5">
              Inicia sesión con Google y responde preguntas en el Gym para estrenar el primer lugar.
            </p>
            <button
              type="button"
              onClick={onStartTraining}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-medium bg-[#0E4D3A] hover:bg-[#0B3E2E] dark:bg-[#2EB68B] dark:hover:bg-[#259E78] text-white dark:text-[#071A13] transition-colors cursor-pointer"
            >
              <span>Comenzar a entrenar</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <ol className="divide-y divide-black/[0.05] dark:divide-white/[0.06]">
            {leaderboard.map((entry, idx) => {
              const rank = idx + 1;
              const isCurrentUser = Boolean(user && entry.uid === user.uid);
              const badgeStyle = getRankBadgeStyle(rank);

              return (
                <li
                  key={entry.uid}
                  className={`flex items-center justify-between gap-4 px-5 sm:px-6 py-3.5 transition-colors ${
                    isCurrentUser
                      ? 'bg-[#0E4D3A]/[0.06] dark:bg-[#2EB68B]/[0.11]'
                      : 'hover:bg-black/[0.015] dark:hover:bg-white/[0.02]'
                  }`}
                >
                  <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                    <span
                      className={`w-9 h-7 rounded-full inline-flex items-center justify-center font-mono text-[12px] font-semibold tabular-nums shrink-0 ${badgeStyle}`}
                    >
                      #{rank}
                    </span>

                    <UserAvatar
                      name={entry.displayName}
                      photoURL={entry.photoURL}
                      sizeClass="w-10 h-10"
                      textClass="text-xs"
                    />

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p
                          className={`text-[14px] truncate ${
                            isCurrentUser
                              ? 'font-semibold text-[#0E4D3A] dark:text-[#2EB68B]'
                              : 'font-medium text-[#1D1D1F] dark:text-[#F5F5F7]'
                          }`}
                        >
                          {entry.displayName}
                        </p>
                        {isCurrentUser && (
                          <span className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-[#0E4D3A]/12 dark:bg-[#2EB68B]/20 text-[#0E4D3A] dark:text-[#2EB68B]">
                            Tú
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[#86868B] dark:text-[#8E8E93] font-mono tabular-nums">
                        {entry.correctCount} aciertos
                        {entry.wrongCount > 0 ? ` · ${entry.wrongCount} errores` : ''}
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span
                      className={`font-mono text-[15px] font-semibold tabular-nums ${
                        rank === 1
                          ? 'text-[#9A6F28] dark:text-[#E7C07D]'
                          : isCurrentUser
                            ? 'text-[#0E4D3A] dark:text-[#2EB68B]'
                            : 'text-[#1D1D1F] dark:text-[#F5F5F7]'
                      }`}
                    >
                      {entry.points.toLocaleString('es-AR')}
                    </span>
                    <span className="ml-1 text-[11px] font-mono text-[#86868B]">
                      pts
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </div>
  );
}
