import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  Clock,
  Pause,
  Play,
  RotateCcw,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { FruitEmblem } from './FruitEmblem';
import { GameCanvas, HudSnapshot } from './GameCanvas';
import { soundEngine } from '../game/sound';
import { GameState, GameSummary } from '../game/types';
import { initializeCrazyGamesSdk, reportCrazyGamesGameplayState } from '../game/crazyGamesSdk';

export const BEST_SCORE_KEY = 'fruit_slice_arcade_best_score';

export function loadBestScore(): number {
  try {
    const raw = localStorage.getItem(BEST_SCORE_KEY);
    const parsed = raw ? parseInt(raw, 10) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function formatTimer(seconds: number): string {
  const clamped = Math.max(0, Math.ceil(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

interface FruitSliceGameViewProps {
  onExitToSite: () => void;
  autoStart?: boolean;
  showExitButton?: boolean;
}

export const FruitSliceGameView: React.FC<FruitSliceGameViewProps> = ({
  onExitToSite,
  autoStart = false,
  showExitButton = true,
}) => {
  const [gameState, setGameState] = useState<GameState>(autoStart ? 'PLAYING' : 'TITLE_MENU');
  const [sessionKey, setSessionKey] = useState<number>(1);
  const [bestScore, setBestScore] = useState<number>(loadBestScore);
  const [muted, setMuted] = useState<boolean>(() => soundEngine.isMuted());
  const [hud, setHud] = useState<HudSnapshot>({
    score: 0,
    timeLeft: 60,
    comboStreak: 0,
    fruitsSliced: 0,
  });
  const [summary, setSummary] = useState<GameSummary | null>(null);

  useEffect(() => {
    if (autoStart) {
      soundEngine.unlock();
      soundEngine.playGameStart();
    }
  }, [autoStart]);

  const startNewGame = useCallback(() => {
    soundEngine.unlock();
    soundEngine.playGameStart();
    setSummary(null);
    setSessionKey((k) => k + 1);
    setGameState('PLAYING');
  }, []);

  const handleToggleSound = useCallback(() => {
    const nextMuted = soundEngine.toggleMute();
    setMuted(nextMuted);
  }, []);

  const handlePauseToggle = useCallback(() => {
    soundEngine.unlock();
    soundEngine.playClick();
    setGameState((prev) => {
      if (prev === 'PLAYING') return 'PAUSED';
      if (prev === 'PAUSED') return 'PLAYING';
      return prev;
    });
  }, []);

  const handleBackToTitle = useCallback(() => {
    soundEngine.unlock();
    soundEngine.playClick();
    setSummary(null);
    setSessionKey((k) => k + 1);
    setGameState('TITLE_MENU');
  }, []);

  const handleGameOver = useCallback(
    (result: GameSummary) => {
      if (result.bestScore > bestScore) {
        setBestScore(result.bestScore);
        try {
          localStorage.setItem(BEST_SCORE_KEY, String(result.bestScore));
        } catch {
          // Ignore storage errors
        }
      }
      setSummary(result);
      setGameState('GAME_OVER');
    },
    [bestScore]
  );

  // CrazyGames gameplay lifecycle tracking. Ads stay disabled during Basic Launch.
  useEffect(() => {
    let cancelled = false;
    initializeCrazyGamesSdk()
      .then(() => {
        if (!cancelled) reportCrazyGamesGameplayState(gameState === 'PLAYING');
      })
      .catch(() => {
        // The game must remain fully playable outside CrazyGames.
      });
    return () => {
      cancelled = true;
    };
  }, [gameState]);

  // Pause automatically if user switches apps or tabs on Android
  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.hidden) {
        setGameState((prev) => (prev === 'PLAYING' ? 'PAUSED' : prev));
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  // Keyboard shortcuts for desktop convenience
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key.toLowerCase() === 'p') {
        if (gameState === 'PLAYING' || gameState === 'PAUSED') {
          handlePauseToggle();
        }
      } else if (e.key.toLowerCase() === 'm') {
        handleToggleSound();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [gameState, handlePauseToggle, handleToggleSound]);

  const isLowTime = gameState === 'PLAYING' && hud.timeLeft <= 10;
  const displayedBest = Math.max(bestScore, hud.score);

  return (
    <div className="fixed inset-0 z-50 flex flex-col w-full h-[100dvh] bg-[#1b1008] text-amber-50 overflow-hidden overscroll-none select-none touch-none">
      {/* Compact Top Arcade HUD */}
      <header className="relative z-30 flex items-center justify-between gap-2 px-2.5 sm:px-6 h-14 shrink-0 bg-[#22140b]/95 border-b border-amber-200/12">
        {/* Left Zone: Back to Website + Score */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={onExitToSite}
            className={`${showExitButton ? "" : "hidden"} min-w-[44px] min-h-[44px] px-2 flex items-center justify-center gap-1.5 rounded-lg bg-[#2f1d11] hover:bg-[#3b2516] active:scale-95 border border-amber-200/15 text-amber-100 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400`}
            aria-label="Back to website"
            title="Back to website"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline whitespace-nowrap">Exit</span>
          </button>

          <div className="flex items-baseline gap-2 min-w-0">
            <div className="flex items-baseline gap-1.5">
              <span className="text-xs font-medium text-amber-200/70">Score</span>
              <span className="font-score text-lg sm:text-2xl font-bold text-amber-300 tabular-nums">
                {hud.score}
              </span>
            </div>
            <span className="hidden xs:inline text-amber-200/30" aria-hidden="true">
              ·
            </span>
            <span className="hidden xs:inline text-xs font-medium text-amber-200/65 tabular-nums whitespace-nowrap">
              Best {displayedBest}
            </span>
          </div>
        </div>

        {/* Center Zone: 60-Second Countdown Timer */}
        <div
          className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg border transition-colors ${
            isLowTime
              ? 'bg-red-950/80 border-red-400/50 text-red-200'
              : 'bg-[#170d06]/70 border-amber-200/15 text-amber-50'
          }`}
          aria-live="polite"
        >
          <Clock
            className={`w-4 h-4 shrink-0 ${isLowTime ? 'text-red-400' : 'text-amber-300'}`}
            aria-hidden="true"
          />
          <span className="font-score text-sm sm:text-lg font-bold tabular-nums">
            {formatTimer(hud.timeLeft)}
          </span>
          {isLowTime && (
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-tight text-red-300 whitespace-nowrap">
              HURRY
            </span>
          )}
        </div>

        {/* Right Zone: Functional Controls (Sound On/Off, Pause, Restart) */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleToggleSound}
            className="min-w-[44px] min-h-[44px] px-2.5 flex items-center justify-center gap-1.5 rounded-lg bg-[#2f1d11] hover:bg-[#3b2516] active:scale-95 border border-amber-200/15 text-amber-100 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
            title={muted ? 'Sound Off — Tap to unmute' : 'Sound On — Tap to mute'}
          >
            {muted ? (
              <VolumeX className="w-5 h-5 text-amber-200/60" aria-hidden="true" />
            ) : (
              <Volume2 className="w-5 h-5 text-amber-300" aria-hidden="true" />
            )}
            <span className="hidden md:inline text-xs font-medium whitespace-nowrap">
              {muted ? 'Sound Off' : 'Sound On'}
            </span>
          </button>

          {(gameState === 'PLAYING' || gameState === 'PAUSED') && (
            <>
              <button
                type="button"
                onClick={handlePauseToggle}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-[#2f1d11] hover:bg-[#3b2516] active:scale-95 border border-amber-200/15 text-amber-100 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                aria-label={gameState === 'PAUSED' ? 'Resume game' : 'Pause game'}
                title={gameState === 'PAUSED' ? 'Resume' : 'Pause'}
              >
                {gameState === 'PAUSED' ? (
                  <Play className="w-5 h-5 text-amber-300" aria-hidden="true" />
                ) : (
                  <Pause className="w-5 h-5 text-amber-100" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={startNewGame}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-[#2f1d11] hover:bg-[#3b2516] active:scale-95 border border-amber-200/15 text-amber-100 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                aria-label="Restart game"
                title="Restart"
              >
                <RotateCcw className="w-4 h-4 text-amber-200" aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      </header>

      {/* Main Play Arena */}
      <main className="relative flex-1 w-full overflow-hidden">
        <GameCanvas
          gameState={gameState}
          sessionKey={sessionKey}
          bestScore={bestScore}
          onHudUpdate={setHud}
          onGameOver={handleGameOver}
        />

        {/* TITLE MENU OVERLAY */}
        {gameState === 'TITLE_MENU' && (
          <div className="absolute inset-0 z-20 flex items-center justify-center p-4 bg-[#120904]/60 backdrop-blur-[2px]">
            <section className="animate-pop-in w-full max-w-md rounded-2xl bg-[#24150c]/95 border border-amber-200/18 shadow-2xl p-6 sm:p-8 text-center">
              <div className="flex justify-center mb-3">
                <FruitEmblem className="w-24 h-24 sm:w-28 sm:h-28" />
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-amber-50 text-balance">
                Fruit Slice Arcade
              </h1>

              <p className="mt-2.5 text-sm sm:text-base text-amber-100/80 leading-relaxed">
                Swipe your finger across flying fruits before the 60-second clock runs out.
              </p>

              <div className="mt-5 pt-4 border-t border-amber-200/12 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-amber-200/80">
                <span>60s Round</span>
                <span aria-hidden="true">·</span>
                <span>3+ Swipe Combo Bonus</span>
                <span aria-hidden="true">·</span>
                <span>Starfruit +5</span>
                <span aria-hidden="true">·</span>
                <span className="text-red-300 font-medium">Bombs -10</span>
              </div>

              {bestScore > 0 && (
                <div className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-amber-300">
                  <Trophy className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">High Score: {bestScore}</span>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={startNewGame}
                  className="w-full min-h-[52px] px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 active:scale-[0.98] text-[#1b1008] font-display text-lg font-bold tracking-tight shadow-lg shadow-amber-950/40 transition-all flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
                >
                  <Play className="w-5 h-5 fill-current" aria-hidden="true" />
                  <span>Start Game</span>
                </button>

                <button
                  type="button"
                  onClick={handleToggleSound}
                  className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-[#321e12] hover:bg-[#3f2617] active:scale-[0.98] border border-amber-200/15 text-amber-100 text-sm font-medium transition-all flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  {muted ? (
                    <>
                      <VolumeX className="w-4 h-4 text-amber-200/70" aria-hidden="true" />
                      <span>Sound: Off</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4 text-amber-300" aria-hidden="true" />
                      <span>Sound: On</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onExitToSite}
                  className={`${showExitButton ? "" : "hidden"} w-full min-h-[44px] px-4 py-2 rounded-xl text-amber-200/75 hover:text-amber-100 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400`}
                >
                  Back to Website
                </button>
              </div>
            </section>
          </div>
        )}

        {/* PAUSED OVERLAY */}
        {gameState === 'PAUSED' && (
          <div className="absolute inset-0 z-20 flex items-center justify-center p-4 bg-[#120904]/70 backdrop-blur-sm">
            <section className="animate-pop-in w-full max-w-sm rounded-2xl bg-[#24150c]/95 border border-amber-200/18 shadow-2xl p-6 sm:p-7 text-center">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-amber-50">
                Game Paused
              </h2>
              <p className="mt-1.5 text-sm text-amber-200/75 tabular-nums">
                Score {hud.score} · {formatTimer(hud.timeLeft)} remaining
              </p>

              <div className="mt-6 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={handlePauseToggle}
                  className="w-full min-h-[50px] px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 active:scale-[0.98] text-[#1b1008] font-display text-base font-bold transition-all flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
                >
                  <Play className="w-5 h-5 fill-current" aria-hidden="true" />
                  <span>Resume</span>
                </button>

                <button
                  type="button"
                  onClick={startNewGame}
                  className="w-full min-h-[48px] px-5 py-2.5 rounded-xl bg-[#321e12] hover:bg-[#3f2617] active:scale-[0.98] border border-amber-200/15 text-amber-100 text-sm font-semibold transition-all flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Restart Round</span>
                </button>

                <button
                  type="button"
                  onClick={handleBackToTitle}
                  className="w-full min-h-[44px] px-4 py-2 rounded-xl text-amber-200/75 hover:text-amber-100 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  Title Menu
                </button>

                <button
                  type="button"
                  onClick={onExitToSite}
                  className={`${showExitButton ? "" : "hidden"} w-full min-h-[44px] px-4 py-2 rounded-xl text-amber-200/60 hover:text-amber-100 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400`}
                >
                  Back to Website
                </button>
              </div>
            </section>
          </div>
        )}

        {/* GAME OVER OVERLAY */}
        {gameState === 'GAME_OVER' && summary && (
          <div className="absolute inset-0 z-20 flex items-center justify-center p-4 bg-[#120904]/75 backdrop-blur-sm">
            <section className="animate-pop-in w-full max-w-md rounded-2xl bg-[#24150c]/95 border border-amber-200/18 shadow-2xl p-6 sm:p-8 text-center">
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-amber-300">
                Time&apos;s Up
              </p>

              <h2 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold text-amber-50">
                Game Over
              </h2>

              <div className="mt-4">
                <div className="font-score text-5xl sm:text-6xl font-bold text-amber-300 tabular-nums">
                  {summary.score}
                </div>
                <div className="mt-1.5 flex items-center justify-center gap-2 text-sm text-amber-200/80">
                  <Trophy className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">
                    {summary.isNewBest
                      ? `New High Score! (Best ${summary.bestScore})`
                      : `Best Score: ${summary.bestScore}`}
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-amber-200/12 grid grid-cols-3 divide-x divide-amber-200/12">
                <div className="px-2">
                  <div className="font-score text-xl sm:text-2xl font-bold text-amber-50 tabular-nums">
                    {summary.fruitsSliced}
                  </div>
                  <div className="mt-0.5 text-xs text-amber-200/70">Sliced</div>
                </div>
                <div className="px-2">
                  <div className="font-score text-xl sm:text-2xl font-bold text-amber-50 tabular-nums">
                    {summary.maxCombo > 1 ? `${summary.maxCombo}×` : '—'}
                  </div>
                  <div className="mt-0.5 text-xs text-amber-200/70">Best Combo</div>
                </div>
                <div className="px-2">
                  <div className="font-score text-xl sm:text-2xl font-bold text-amber-50 tabular-nums">
                    {summary.accuracyPercent}%
                  </div>
                  <div className="mt-0.5 text-xs text-amber-200/70">Accuracy</div>
                </div>
              </div>

              {(summary.bombsHit > 0 || summary.starfruitsSliced > 0) && (
                <div className="mt-4 text-xs text-amber-200/70 flex items-center justify-center gap-2">
                  {summary.starfruitsSliced > 0 && (
                    <span>Starfruits: {summary.starfruitsSliced}</span>
                  )}
                  {summary.starfruitsSliced > 0 && summary.bombsHit > 0 && (
                    <span aria-hidden="true">·</span>
                  )}
                  {summary.bombsHit > 0 && (
                    <span className="text-red-300">Bombs hit: {summary.bombsHit}</span>
                  )}
                </div>
              )}

              <div className="mt-6 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={startNewGame}
                  className="w-full min-h-[52px] px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 active:scale-[0.98] text-[#1b1008] font-display text-lg font-bold tracking-tight shadow-lg shadow-amber-950/40 transition-all flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
                >
                  <RotateCcw className="w-5 h-5" aria-hidden="true" />
                  <span>Play Again</span>
                </button>

                <button
                  type="button"
                  onClick={handleBackToTitle}
                  className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-[#321e12] hover:bg-[#3f2617] active:scale-[0.98] border border-amber-200/15 text-amber-100 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  Title Menu
                </button>

                <button
                  type="button"
                  onClick={onExitToSite}
                  className="w-full min-h-[44px] px-4 py-2 rounded-xl text-amber-200/70 hover:text-amber-100 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  Back to Website
                </button>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
};
