import React, { useState } from 'react';
import { COPYRIGHT_LINE } from '../constants/version';
import { useSettings } from '../contexts/SettingsContext';
import {
  formatCountdown,
  useCookingGuard,
} from '../contexts/CookingGuardContext';
import { parseApiKeys } from '../utils/liveHelpers';
import { findVoiceOption } from '../utils/voices';
import CookingSceneBanner from './CookingSceneBanner';
import SettingsView from './SettingsView';
import UserGuideDialog from './UserGuideDialog';

const CookingGuardView: React.FC = () => {
  const { settings, effectiveApiKey, t, displayAppName } = useSettings();
  const [viewMode, setViewMode] = useState<'use' | 'settings'>('use');
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  const {
    taskPresets,
    selectedTaskId,
    setSelectedTaskId,
    activeTask,
    targetMinutes,
    savePreferredMinutes,
    enableMovementGuard,
    movementDistanceMeters,
    voiceSupported,
    enableVoiceDismiss,
    selectedVoiceName,
    customVoices,
    isRunning,
    remainingSeconds,
    elapsedSeconds,
    gpsStatusText,
    voiceStatusText,
    voiceListenStatusText,
    previewVoiceNotice,
    isTestingVoice,
    isDimmed,
    completionMessage,
    triggerManualDim,
    handlePreviewVoice,
    handleStartGuard,
    handleConfirmStoveOff,
    handleExtendMinutes,
    handleToggleVoiceWhileRunning,
  } = useCookingGuard();

  if (viewMode === 'settings') {
    return <SettingsView onBack={() => setViewMode('use')} />;
  }

  const isXLarge = settings.elderTextSize === 'xlarge';
  const hasApiKey = parseApiKeys(effectiveApiKey).length > 0;
  const hasCustomVoice = Object.keys(customVoices).length > 0;
  const activeVoiceOption = findVoiceOption(selectedVoiceName);
  const voiceSummary = hasCustomVoice
    ? t.home.voiceCustomTag
    : hasApiKey
      ? activeVoiceOption?.label || selectedVoiceName
      : t.home.voiceSystemTag;

  const totalPlannedSeconds = Math.max(60, targetMinutes * 60);
  const progressPercent = isRunning
    ? Math.min(100, Math.max(0, Math.round((remainingSeconds / totalPlannedSeconds) * 100)))
    : 100;
  const isUrgent = isRunning && remainingSeconds <= 60;

  const adjustMinutes = (delta: number) => {
    savePreferredMinutes(Math.max(1, Math.min(180, targetMinutes + delta)));
  };

  return (
    <div
      className={`flex flex-col h-full min-h-0 w-full max-w-2xl mx-auto px-3.5 sm:px-6 pt-[max(0.55rem,env(safe-area-inset-top))] gap-2 sm:gap-2.5 animate-fade-in ${
        isDimmed ? 'invisible pointer-events-none' : ''
      }`}
    >
      {/* Always-Visible Pinned Top Header (mobile hides subtitle to save space) */}
      <header className="shrink-0 flex items-center justify-between gap-2 pb-1.5 sm:pb-2 border-b border-zinc-200/80 dark:border-zinc-800/80">
        <div className="min-w-0">
          <h1
            className={`font-extrabold text-content tracking-tight flex items-center gap-2 min-w-0 truncate ${
              isXLarge ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-3xl'
            }`}
          >
            <span aria-hidden="true" className="shrink-0">🔥</span>
            <span className="truncate">{displayAppName}</span>
          </h1>
          <p className="hidden sm:block text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
            {t.home.subtitle}
          </p>
        </div>

        {!isRunning && (
          <button
            type="button"
            onClick={() => setViewMode('settings')}
            aria-label={t.home.settingsBtnAria}
            className="min-h-[42px] sm:min-h-[48px] px-3.5 sm:px-4 py-1.5 rounded-xl sm:rounded-2xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/50 text-xs sm:text-base font-bold text-content transition-colors flex items-center gap-1.5 shadow-sm shrink-0 whitespace-nowrap"
          >
            <span aria-hidden="true">⚙️</span>
            <span>{t.home.settingsBtn}</span>
          </button>
        )}
      </header>

      {/* Scrollable Middle Region (fits in 1 screen at normal size; scrolls cleanly if xlarge font overflows) */}
      <div className="flex-1 min-h-0 flex flex-col gap-2 sm:gap-2.5 overflow-y-auto overscroll-contain custom-scrollbar">
        {completionMessage && !isRunning && (
          <div
            role="status"
            className={`shrink-0 w-full px-3.5 py-2 rounded-2xl bg-emerald-500/15 border-2 border-emerald-500/50 text-emerald-900 dark:text-emerald-200 font-bold text-center leading-snug animate-fade-in-up ${
              isXLarge ? 'text-lg sm:text-xl' : 'text-sm sm:text-base'
            }`}
          >
            {completionMessage}
          </div>
        )}

        {!isRunning ? (
          <div className="flex flex-col justify-evenly sm:justify-start gap-2 sm:gap-2.5 my-auto">
            {/* Panoramic Taiwanese Home Cooking Scene with Animated Burner Flames & Steam */}
            <div className="w-full shrink-0">
              <CookingSceneBanner
                taskId={activeTask.id}
                active={false}
                altLabel={`${activeTask.label} — ${displayAppName}`}
              />
            </div>

            {/* Step 1: Cooking Task Cards */}
            <section className="bg-surface/95 border border-zinc-200 dark:border-zinc-800 rounded-2xl sm:rounded-3xl p-2.5 sm:p-3 shadow-sm space-y-1.5 sm:space-y-2">
              <h2
                className={`font-bold text-content flex items-center gap-2 ${
                  isXLarge ? 'text-lg sm:text-xl' : 'text-sm sm:text-lg'
                }`}
              >
                <span>{t.home.step1Title}</span>
              </h2>

              <div className="grid grid-cols-2 gap-1.5 sm:gap-2.5">
                {taskPresets.map((task) => {
                  const active = selectedTaskId === task.id;
                  return (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() => {
                        setSelectedTaskId(task.id);
                        savePreferredMinutes(task.defaultMinutes);
                      }}
                      aria-pressed={active}
                      className={`min-h-[54px] sm:min-h-[60px] px-2.5 sm:px-3.5 py-1.5 rounded-xl sm:rounded-2xl border-2 text-left transition-all flex items-center gap-2 sm:gap-3 ${
                        active
                          ? 'bg-amber-500/20 border-amber-500 text-content shadow-sm'
                          : 'bg-background/70 border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:border-amber-500/50'
                      }`}
                    >
                      <span className={`${isXLarge ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-3xl'} shrink-0`} aria-hidden="true">
                        {task.icon}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p
                          className={`font-extrabold leading-tight truncate ${
                            isXLarge ? 'text-base sm:text-xl' : 'text-sm sm:text-lg'
                          }`}
                        >
                          {task.label}
                        </p>
                        <p
                          className={`font-semibold mt-0.5 ${
                            active ? 'text-amber-700 dark:text-amber-300' : 'text-zinc-500 dark:text-zinc-400'
                          } ${isXLarge ? 'text-sm sm:text-base' : 'text-xs sm:text-sm'}`}
                        >
                          {active ? t.home.selectedBadge(task.defaultMinutes) : t.home.presetMinLabel(task.defaultMinutes)}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Step 2: Time Stepper + Presets + Preview Voice */}
            <section className="bg-surface/95 border border-zinc-200 dark:border-zinc-800 rounded-2xl sm:rounded-3xl p-2.5 sm:p-3 shadow-sm space-y-1.5 sm:space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h2
                  className={`font-bold text-content ${
                    isXLarge ? 'text-lg sm:text-xl' : 'text-sm sm:text-lg'
                  }`}
                >
                  {t.home.step2Title}
                </h2>
                <button
                  type="button"
                  onClick={handlePreviewVoice}
                  disabled={isTestingVoice}
                  className="min-h-[34px] px-2.5 py-1 rounded-xl bg-background/85 hover:bg-amber-500/10 border border-zinc-300 dark:border-zinc-700 hover:border-amber-500/50 text-xs sm:text-sm font-bold text-content transition-colors flex items-center gap-1.5 disabled:opacity-60"
                >
                  <span className="truncate max-w-[190px] sm:max-w-none">
                    {isTestingVoice ? t.home.previewLoading : t.home.previewBtn}
                  </span>
                  <span className="hidden sm:inline text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                    ({voiceSummary})
                  </span>
                </button>
              </div>

              {previewVoiceNotice && (
                <div
                  role="status"
                  className="px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-900 dark:text-amber-200 text-center text-xs sm:text-sm font-medium leading-snug"
                >
                  {previewVoiceNotice}
                </div>
              )}

              <div className="flex items-center justify-between gap-2 sm:gap-4 bg-background/60 border border-zinc-200 dark:border-zinc-800 rounded-xl sm:rounded-2xl p-1.5 sm:p-2">
                <button
                  type="button"
                  onClick={() => adjustMinutes(-1)}
                  disabled={targetMinutes <= 1}
                  aria-label={t.home.minusOneMinAria}
                  title={t.home.minusOneMinAria}
                  className={`min-w-[64px] sm:min-w-[84px] min-h-[44px] sm:min-h-[52px] px-4 sm:px-6 py-1.5 rounded-xl bg-surface hover:bg-amber-500/15 border-2 border-zinc-300 dark:border-zinc-700 hover:border-amber-500/60 font-extrabold text-amber-600 dark:text-yellow-400 leading-none transition-colors flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed ${
                    isXLarge ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'
                  }`}
                >
                  −
                </button>

                <div
                  aria-live="polite"
                  className={`font-mono font-extrabold text-amber-600 dark:text-amber-400 tabular-nums text-center px-2 ${
                    isXLarge ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-4xl'
                  }`}
                >
                  {targetMinutes}{' '}
                  <span className="text-sm sm:text-xl font-sans font-bold">{t.home.minutesUnit}</span>
                </div>

                <button
                  type="button"
                  onClick={() => adjustMinutes(1)}
                  disabled={targetMinutes >= 180}
                  aria-label={t.home.plusOneMinAria}
                  title={t.home.plusOneMinAria}
                  className={`min-w-[64px] sm:min-w-[84px] min-h-[44px] sm:min-h-[52px] px-4 sm:px-6 py-1.5 rounded-xl bg-surface hover:bg-amber-500/15 border-2 border-zinc-300 dark:border-zinc-700 hover:border-amber-500/60 font-extrabold text-amber-600 dark:text-yellow-400 leading-none transition-colors flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed ${
                    isXLarge ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'
                  }`}
                >
                  +
                </button>
              </div>

              <div className="grid grid-cols-4 gap-1.5 sm:gap-2.5">
                {[5, 10, 15, 30].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => savePreferredMinutes(mins)}
                    className={`min-h-[40px] sm:min-h-[46px] py-1 rounded-xl border-2 font-bold transition-all whitespace-nowrap ${
                      isXLarge ? 'text-sm sm:text-lg' : 'text-xs sm:text-base'
                    } ${
                      targetMinutes === mins
                        ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                        : 'bg-background/60 border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:border-amber-500/50'
                    }`}
                  >
                    {t.home.presetMinLabel(mins)}
                  </button>
                ))}
              </div>
            </section>
          </div>
        ) : (
          /* Single-Screen Elder-Friendly Running Guard Screen */
          <div className="flex-1 min-h-0 flex items-center justify-center">
            <div
              className={`w-full bg-surface/95 border-2 rounded-3xl p-3.5 sm:p-5 shadow-2xl space-y-2.5 sm:space-y-3 animate-fade-in-up transition-colors ${
                isUrgent ? 'border-red-500/80 shadow-red-500/20' : 'border-amber-500/60'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border font-bold ${
                    isUrgent
                      ? 'bg-red-500/15 border-red-500/55 text-red-700 dark:text-red-300'
                      : 'bg-amber-500/15 border-amber-500/45 text-amber-800 dark:text-amber-200'
                  } ${isXLarge ? 'text-base sm:text-lg' : 'text-sm sm:text-base'}`}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" aria-hidden="true" />
                  {t.home.runningBadge(activeTask.icon, activeTask.label)}
                </span>
                <span
                  className={`font-mono font-bold text-zinc-600 dark:text-zinc-300 ${
                    isXLarge ? 'text-base sm:text-lg' : 'text-xs sm:text-sm'
                  }`}
                >
                  {t.home.elapsedLabel(formatCountdown(elapsedSeconds))}
                </span>
              </div>

              <div className="w-full">
                <CookingSceneBanner
                  taskId={activeTask.id}
                  active
                  urgent={isUrgent}
                  progressPercent={progressPercent}
                  badgeText={t.home.flameActiveLabel}
                  altLabel={`${activeTask.label} — ${displayAppName}`}
                />
              </div>

              <div className="text-center space-y-1">
                <p className={`text-zinc-600 dark:text-zinc-300 font-semibold ${isXLarge ? 'text-base' : 'text-sm'}`}>
                  {t.home.remainingLabel}
                </p>
                <div
                  className={`font-mono font-extrabold tabular-nums tracking-wider leading-none ${
                    isUrgent
                      ? 'text-red-600 dark:text-red-400 animate-pulse'
                      : 'text-amber-600 dark:text-amber-400'
                  } ${isXLarge ? 'text-5xl sm:text-7xl' : 'text-4xl sm:text-6xl'}`}
                >
                  {formatCountdown(remainingSeconds)}
                </div>
              </div>

              {/* Compact Status Indicators */}
              <div className="space-y-1.5">
                {voiceStatusText && (
                  <div className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/35 text-amber-900 dark:text-amber-200 text-xs sm:text-sm font-medium leading-snug">
                    {voiceStatusText}
                  </div>
                )}

                {voiceListenStatusText && (
                  <div className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/35 text-emerald-900 dark:text-emerald-200 text-xs sm:text-sm font-medium leading-snug">
                    <span className="min-w-0">{voiceListenStatusText}</span>
                    {voiceSupported && (
                      <button
                        type="button"
                        onClick={handleToggleVoiceWhileRunning}
                        className="min-h-[34px] px-2.5 py-1 rounded-lg bg-background/85 border border-emerald-500/45 text-xs font-bold shrink-0 hover:bg-emerald-500/20 transition-colors"
                      >
                        {enableVoiceDismiss ? t.home.pauseVoice : t.home.resumeVoice}
                      </button>
                    )}
                  </div>
                )}

                {gpsStatusText && (
                  <div className="px-3 py-1.5 rounded-xl bg-background/80 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs sm:text-sm font-medium leading-snug">
                    {enableMovementGuard
                      ? gpsStatusText
                      : t.home.gpsOffNotice(movementDistanceMeters)}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Pinned Bottom Action Bar (never clipped even when elder text size is extra-large) */}
      <footer className="shrink-0 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] border-t border-zinc-200/80 dark:border-zinc-800/80 space-y-1.5">
        {!isRunning ? (
          <>
            <button
              type="button"
              onClick={handleStartGuard}
              className={`w-full min-h-[54px] sm:min-h-[60px] px-4 rounded-2xl bg-gradient-to-r from-amber-600 to-red-600 hover:from-amber-500 hover:to-red-500 text-white font-extrabold shadow-xl shadow-amber-900/30 border border-amber-400/35 transition-all active:scale-[0.99] flex items-center justify-center gap-2.5 ${
                isXLarge ? 'text-xl sm:text-2xl' : 'text-lg sm:text-2xl'
              }`}
            >
              <span aria-hidden="true">🔥</span>
              <span>{t.home.startTitle}</span>
              <span className="text-amber-100 text-sm sm:text-lg font-bold">
                · {t.home.startCountdown(targetMinutes)}
              </span>
            </button>

            <div className="flex items-center justify-between gap-2 pt-0.5">
              <span className="text-xs font-mono font-semibold text-zinc-500 dark:text-zinc-400 truncate">
                {COPYRIGHT_LINE}
              </span>
              <button
                type="button"
                onClick={() => setIsGuideOpen(true)}
                aria-label={t.home.guideBtnAria}
                className="min-h-[36px] px-3 py-1 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/45 text-content text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5 shrink-0 whitespace-nowrap"
              >
                <span aria-hidden="true">📖</span>
                <span>{t.home.guideBtn}</span>
              </button>
            </div>
            <p className="text-center text-xs text-zinc-500 dark:text-zinc-400 leading-snug">
              {t.home.safetyShort}
            </p>
          </>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
              <button
                type="button"
                onClick={() => handleConfirmStoveOff('button')}
                className={`sm:col-span-2 min-h-[54px] sm:min-h-[58px] px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold shadow-lg transition-colors ${
                  isXLarge ? 'text-xl' : 'text-lg sm:text-xl'
                }`}
              >
                {t.home.stopBtn}
              </button>
              <button
                type="button"
                onClick={() => handleExtendMinutes(5)}
                className="min-h-[48px] sm:min-h-[58px] px-3 rounded-2xl bg-amber-500/15 hover:bg-amber-500/25 border-2 border-amber-500/45 text-amber-900 dark:text-amber-200 font-bold text-sm sm:text-base transition-colors"
              >
                {t.home.extend5Btn}
              </button>
              <button
                type="button"
                onClick={triggerManualDim}
                className="min-h-[48px] sm:min-h-[58px] px-3 rounded-2xl bg-background/90 dark:bg-zinc-800 border-2 border-zinc-300 dark:border-zinc-700 font-bold text-sm sm:text-base text-content hover:border-amber-500/60 transition-colors"
              >
                {t.home.dimBtn}
              </button>
            </div>
            <p className="text-center text-xs text-amber-900/90 dark:text-amber-200/85 leading-snug">
              {t.home.keepScreenTipPrefix}
              <strong>{t.home.keepScreenTipStrong}</strong>
              {t.home.keepScreenTipSuffix}
            </p>
          </>
        )}
      </footer>

      <UserGuideDialog open={isGuideOpen} onClose={() => setIsGuideOpen(false)} />
    </div>
  );
};

export default CookingGuardView;
