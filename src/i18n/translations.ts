export type AppLanguage = 'zh-TW' | 'id' | 'vi' | 'fil-PH' | 'en' | 'th';

export const LANGUAGE_OPTIONS: Array<{
  code: AppLanguage;
  nativeLabel: string;
  flag: string;
  bcp47: string;
  speechRecognitionLang: string;
}> = [
  { code: 'zh-TW', nativeLabel: '繁體中文', flag: '🇹🇼', bcp47: 'zh-TW', speechRecognitionLang: 'zh-TW' },
  { code: 'id', nativeLabel: 'Bahasa Indonesia', flag: '🇮🇩', bcp47: 'id', speechRecognitionLang: 'id-ID' },
  { code: 'vi', nativeLabel: 'Tiếng Việt', flag: '🇻🇳', bcp47: 'vi', speechRecognitionLang: 'vi-VN' },
  { code: 'fil-PH', nativeLabel: 'Filipino', flag: '🇵🇭', bcp47: 'fil', speechRecognitionLang: 'fil-PH' },
  { code: 'en', nativeLabel: 'English', flag: '🇺🇸', bcp47: 'en', speechRecognitionLang: 'en-US' },
  { code: 'th', nativeLabel: 'ไทย', flag: '🇹🇭', bcp47: 'th', speechRecognitionLang: 'th-TH' },
];

export const VALID_LANGUAGES = new Set<AppLanguage>(['zh-TW', 'id', 'vi', 'fil-PH', 'en', 'th']);

export const detectDefaultLanguage = (): AppLanguage => {
  if (typeof navigator === 'undefined') return 'zh-TW';
  const langs = [...(navigator.languages || []), navigator.language || ''].map((l) => l.toLowerCase());
  for (const lang of langs) {
    // Fallback Simplified Chinese / Mainland locale to Traditional Chinese per Taiwan caregiver scope
    if (lang.startsWith('zh')) return 'zh-TW';
    if (lang.startsWith('id') || lang.startsWith('in')) return 'id';
    if (lang.startsWith('vi')) return 'vi';
    if (lang.startsWith('fil') || lang.startsWith('tl')) return 'fil-PH';
    if (lang.startsWith('th')) return 'th';
    if (lang.startsWith('en')) return 'en';
  }
  return 'zh-TW';
};

export const getLanguageMeta = (code: AppLanguage) =>
  LANGUAGE_OPTIONS.find((opt) => opt.code === code) || LANGUAGE_OPTIONS[0];

export interface TranslationBundle {
  defaultAppName: string;
  presets: {
    soup: string;
    stew: string;
    boil: string;
    fry: string;
  };
  distanceOptions: {
    50: { label: string; desc: string };
    80: { label: string; desc: string };
    150: { label: string; desc: string };
  };
  voicePicker: {
    featured: string;
    all: (count: number) => string;
    female: (count: number) => string;
    male: (count: number) => string;
    genderFemale: string;
    genderMale: string;
  };
  home: {
    subtitle: string;
    settingsBtn: string;
    settingsBtnAria: string;
    safetyShort: string;
    step1Title: string;
    selectedBadge: (mins: number) => string;
    minutesUnit: string;
    step2Title: string;
    minusOneMin: string;
    minusOneMinAria: string;
    plusOneMin: string;
    plusOneMinAria: string;
    presetMinLabel: (mins: number) => string;
    startTitle: string;
    startCountdown: (mins: number) => string;
    previewLoading: string;
    previewBtn: string;
    voiceSystemTag: string;
    voiceCustomTag: string;
    keepScreenTipPrefix: string;
    keepScreenTipStrong: string;
    keepScreenTipSuffix: string;
    runningBadge: (icon: string, label: string) => string;
    elapsedLabel: (time: string) => string;
    remainingLabel: string;
    pauseVoice: string;
    resumeVoice: string;
    gpsOffNotice: (meters: number) => string;
    stopBtn: string;
    extend5Btn: string;
    dimBtn: string;
    flameActiveLabel: string;
    guideBtn: string;
    guideBtnAria: string;
  };
  guide: {
    title: string;
    subtitle: string;
    closeAria: string;
    closeBtn: string;
    steps: Array<{
      badge: string;
      title: string;
      summary: string;
      bullets: string[];
      tip?: string;
    }>;
    safetyTitle: string;
    safetyBody: string;
  };
  dimOverlay: {
    ariaWake: string;
    statusLabel: (taskLabel: string) => string;
    subtitle: string;
    wakeHint: string;
  };
  alarm: {
    dialogAria: string;
    movedTitle: (meters: number) => string;
    timeoutTitle: string;
    movedBody: (taskLabel: string) => string;
    timeoutBody: (taskLabel: string, elapsed: string) => string;
    stopBtn: string;
    voiceReadyFallback: string;
    extendBtn: string;
  };
  settings: {
    backBtn: string;
    title: string;
    languageSectionTitle: string;
    languageHint: string;
    missingSystemVoiceHint: string;
    voiceSectionTitle: string;
    voiceBadgeAi: string;
    voiceBadgeSystem: string;
    noKeyTitle: string;
    noKeyDesc: string;
    hasKeyDesc: (count: number, voiceText: string, fromEnv: boolean) => string;
    envSuffix: string;
    apiKeyLabel: string;
    apiKeyPlaceholder: string;
    hideKeyAria: string;
    showKeyAria: string;
    clearKeyAria: string;
    liveModelLabel: string;
    testConnBtn: string;
    testingConnBtn: string;
    switchModelBtn: (model: string) => string;
    switchedModelMsg: (model: string) => string;
    pickVoiceTitle: string;
    currentVoiceLabel: (voiceText: string) => string;
    callerLabel: string;
    callerPlaceholder: string;
    noCallerBtn: string;
    previewVoiceBtn: string;
    previewingVoiceBtn: string;
    volumeTitle: string;
    volumeDesc: string;
    volumeSliderAria: string;
    volumePresets: {
      25: string;
      50: string;
      80: string;
      100: string;
    };
    presetsSectionTitle: string;
    resetPresetsBtn: string;
    minShort: string;
    safetySectionTitle: string;
    gpsTitle: (meters: number) => string;
    gpsDesc: string;
    midwayTitle: (mins: number) => string;
    midwayDesc: string;
    customIntervalLabel: string;
    minutesRangeLabel: string;
    voiceDismissTitle: string;
    voiceDismissDescSupported: string;
    voiceDismissDescUnsupported: string;
    autoDimTitle: string;
    autoDimOff: string;
    autoDimSec: (sec: number) => string;
    appearanceSectionTitle: string;
    themeLabel: string;
    themeDark: string;
    themeLight: string;
    textSizeLabel: string;
    textSizeLarge: string;
    textSizeXLarge: string;
    doneBtn: string;
    customVoice: {
      title: string;
      badgeCount: (count: number) => string;
      desc: string;
      recordNotSupported: string;
      recordBtn: string;
      stopRecordBtn: (sec: number) => string;
      uploadBtn: string;
      previewBtn: string;
      deleteBtn: string;
      statusRecorded: (sec: string) => string;
      statusUploaded: (name: string, sec: string) => string;
      statusEmpty: string;
      savedNotice: (slotTitle: string) => string;
      micDeniedError: string;
      fileTooLargeError: string;
      invalidAudioError: string;
      saveFailedError: string;
      slots: {
        timeout: { title: string; hint: string };
        moved: { title: string; hint: string };
        midway: { title: string; hint: string };
        dismiss: { title: string; hint: string };
      };
    };
  };
  runtime: {
    voiceUnsupported: string;
    voiceListening: string;
    voiceHeard: (snippet: string) => string;
    voiceMicDenied: string;
    voiceStartFailed: string;
    voicePaused: string;
    voiceNoKeyMode: string;
    voiceLoading: (voiceLabel: string) => string;
    voiceLoaded: (voiceLabel: string) => string;
    voiceLoadingProgress: (voiceLabel: string, loaded: number, total: number) => string;
    voiceNoKeyDouble: string;
    voiceNoSystemVoice: string;
    voiceErrorFallback: (hint: string) => string;
    previewPreparing: string;
    previewAudioBlocked: string;
    previewNoKeyDone: string;
    previewNoSystemVoice: string;
    previewAiFailed: (hint: string) => string;
    previewCachedDone: (voiceLabel: string) => string;
    previewPlayingDone: (voiceLabel: string) => string;
    previewError: string;
    voiceCustomLoaded: string;
    previewCustomDone: string;
    gpsOff: string;
    gpsUnsupported: string;
    gpsAcquiring: string;
    gpsPermissionDenied: string;
    gpsWeakSignal: string;
    gpsLocked: (acc: number, threshold: number) => string;
    gpsCoarse: (acc: number) => string;
    gpsSuspectMove: (dist: number) => string;
    gpsVerifyWeak: (threshold: number) => string;
    gpsConfirmedMoved: (dist: number) => string;
    gpsDriftCleared: (threshold: number) => string;
    gpsGuardActive: (dist: number, threshold: number) => string;
    dismissedByVoice: (spoken: string) => string;
    dismissedByButton: string;
    liveNeedKey: string;
    liveSuccess: (keyTag: string, model: string) => string;
    liveFallbackFound: (model: string, reason: string, keyTag: string, fallback: string) => string;
    liveAllFailed: (model: string, count: number, reason: string) => string;
    liveTimeout: string;
    liveInitFailed: string;
    liveWsClosed: (code: number) => string;
  };
  voicePrompts: {
    systemInstruction: string;
    readPrompt: (text: string) => string;
    ttsPrompt: (text: string) => string;
    timeoutScript: (greeting: string, taskLabel: string) => string;
    movedScript: (greeting: string) => string;
    movedAlarmText: (greeting: string, meters: number) => string;
    timeoutAlarmText: (greeting: string, taskLabel: string) => string;
    midwayScript: (greeting: string, taskLabel: string) => string;
    midwayFallbackText: (greeting: string, taskLabel: string, mins: number) => string;
    dismissScript: (greeting: string) => string;
    previewScript: (greeting: string) => string;
  };
}

export const TRANSLATIONS: Record<AppLanguage, TranslationBundle> = {
  'zh-TW': {
    defaultAppName: '小灶神',
    presets: {
      soup: '煮湯 / 熱菜',
      stew: '燉煮 / 滷味',
      boil: '燒開水',
      fry: '煎煮 / 炒菜',
    },
    distanceOptions: {
      50: { label: '🎯 50m 高靈敏', desc: '透天 / 出門即警示' },
      80: { label: '🏠 80m 標準 (預設)', desc: '公寓大樓防飄移' },
      150: { label: '🛡️ 150m 抗干擾', desc: '訊號差環境防誤報' },
    },
    voicePicker: {
      featured: '🌟 精選推薦',
      all: (count) => `全部 (${count})`,
      female: (count) => `👩 女聲 (${count})`,
      male: (count) => `👨 男聲 (${count})`,
      genderFemale: '女聲',
      genderMale: '男聲',
    },
    home: {
      subtitle: '煮食看火守護・家屬獨立設定・六語系・自錄語音・GPS',
      settingsBtn: '小灶神設定',
      settingsBtnAria: '開啟小灶神家屬設定',
      safetyShort: '⚠️ 獨立開發測試專案（與 Google 等第三方無關）；請務必搭配實體定時器、煙霧偵測器與瓦斯安全閥。',
      step1Title: '1. 選擇煮食項目',
      selectedBadge: (mins) => `✓ ${mins} 分鐘`,
      minutesUnit: '分鐘',
      step2Title: '2. 設定守護時間',
      minusOneMin: '減 1 分',
      minusOneMinAria: '減少 1 分鐘',
      plusOneMin: '加 1 分',
      plusOneMinAria: '增加 1 分鐘',
      presetMinLabel: (mins) => `${mins} 分鐘`,
      startTitle: '啟動小灶神',
      startCountdown: (mins) => `🔥 倒數 ${mins} 分鐘`,
      previewLoading: '⏳ 正在載入聲音...',
      previewBtn: '🔊 先聽看看提醒聲音',
      voiceSystemTag: '系統語音',
      voiceCustomTag: '🎙️ 家屬自錄語音',
      keepScreenTipPrefix: '💡 開始後請',
      keepScreenTipStrong: '勿按電源鍵鎖屏',
      keepScreenTipSuffix: '（螢幕會自動暗屏省電）',
      runningBadge: (icon, label) => `${icon} ${label}・小灶神守護中`,
      elapsedLabel: (time) => `已開火 ${time}`,
      remainingLabel: '距離提醒還有',
      pauseVoice: '暫停語音',
      resumeVoice: '開啟語音',
      gpsOffNotice: (meters) => `📍 離家偵測已關閉（可至設定開啟 ≥ ${meters} 公尺防護）`,
      stopBtn: '✅ 我已關火・解除守護',
      extend5Btn: '⏱️ ＋5 分鐘',
      dimBtn: '🌙 螢幕變暗',
      flameActiveLabel: '開火中',
      guideBtn: '圖文操作說明',
      guideBtnAria: '開啟圖文並茂的操作說明',
    },
    guide: {
      title: '圖文操作說明',
      subtitle: '專為長輩與家人設計，三步驟輕鬆使用小灶神',
      closeAria: '關閉操作說明',
      closeBtn: '我知道了，開始使用',
      steps: [
        {
          badge: '圖解 1',
          title: '三步驟快速啟動小灶神',
          summary: '首頁只有精簡大按鈕，好按不易誤觸：',
          bullets: [
            '步驟 1：點選料理項目（煮湯/熱菜、燉煮/滷味、燒開水、煎煮/炒菜），上方爐火情境圖同步切換。',
            '步驟 2：用「減 1 分／加 1 分」或快速分鐘鍵設定守護時間（1～180 分鐘）。',
            '步驟 3：按下底部橘紅色「🔥 啟動小灶神」按鈕，立即開啟爐火守護倒數。',
          ],
          tip: '提示：啟動前可先點「🔊 先聽看看提醒聲音」確認手機音量是否夠大聲。',
        },
        {
          badge: '圖解 2',
          title: '動態瓦斯爐情境 ＆ 省電護眼暗屏',
          summary: '倒數開始後會顯示爐火、蒸氣動畫與剩餘時間，最後 60 秒轉紅橘警示：',
          bullets: [
            '自動或手動「🌙 螢幕變暗」會把畫面調暗至約 30% 亮度，不刺眼又省電。',
            '畫面會自動啟用防休眠，請勿按下手機側邊電源鍵鎖定螢幕，避免瀏覽器暫停計時。',
            '暗屏期間輕觸螢幕任一處，即可立刻恢復正常亮度操作按鈕。',
          ],
        },
        {
          badge: '圖解 3',
          title: '溫馨鐘琴語音提醒 ＆ 開口免動手關火',
          summary: '煮食時間到或離家過遠時，系統會發出強烈提醒：',
          bullets: [
            '先播放原創五聲音階溫馨鐘琴，接著完整唸出提醒人聲，播畢才進入下一輪循環。',
            '關火後請按底部綠色按鈕「✅ 我已關火・解除守護」。',
            '若雙手濕濕的不方便碰螢幕，可直接說「我關火了」、「關閉小灶神」或「解除警報」自動停止。',
          ],
        },
        {
          badge: '圖解 4',
          title: 'GPS 離家忘火緊急警報',
          summary: '防止臨時出門拿包裹或散步卻忘了廚房還在開火：',
          bullets: [
            '按下「開始煮食提醒」時，會記錄家中廚房的高精度 GPS 基準點。',
            '若帶著手機離開超過設定距離（預設 80m，可選 50m / 80m / 150m），經 2.5 秒複測確認非訊號飄移後立即急響警報。',
          ],
        },
        {
          badge: '圖解 5',
          title: '🎙️ 家屬自錄台語／家人語音 ＆ 上傳音檔',
          summary: '打開「⚙️ 設定」即可幫長輩準備最親切的台語或家人提醒（免 Key 純本機）：',
          bullets: [
            '提供「時間到、離家忘火、中途關切、關火道別」4 段獨立情境，附台語詞建議。',
            '點擊「🎙️ 錄音」可直接用手機／電腦錄製（最長 30 秒），或點「📁 上傳音檔」匯入 MP3／M4A／WAV（上限 10 MB）。',
            '音檔僅存於本機 IndexedDB 且最優先播放；未設定的情境會自動沿用 AI 或系統語音。',
          ],
        },
        {
          badge: '圖解 6',
          title: '🔊 提醒音量控制 ＆ 即時試聽',
          summary: '可依家中環境噪音量或長輩聽力習慣調整提醒大小聲：',
          bullets: [
            '在「⚙️ 設定」拖曳音量滑桿或點選「25% 輕柔 / 50% 適中 / 80% 宏亮 / 100% 最大」。',
            '最低保留 10% 音量防止誤關成靜音，並同步控制提示音、AI 語音、系統語音與自錄音檔。',
            '調整後可立刻按下方「🔊 試聽目前提醒聲音」確認實際音量。',
          ],
        },
        {
          badge: '圖解 7',
          title: '⚙️ 小灶神設定：六國語言 ＆ 本機免費 AI 語音',
          summary: '點擊右上角「⚙️ 小灶神設定」由家人一次設定完成：',
          bullets: [
            '支援 繁中 / 印尼 / 越南 / 菲律賓 / English / 泰語 六大照護語系同步切換。',
            '免 Key 可直接使用溫馨鐘琴＋系統語音；貼上免費 Google Gemini API Key 即可解鎖 30 款自然真人語音。',
            'API Key 與所有設定僅儲存於您的手機本機瀏覽器，絕不回傳任何伺服器。',
          ],
        },
        {
          badge: '圖解 8',
          title: '📱 加入手機主畫面（像 App 一樣一鍵開啟）',
          summary: '免去商店下載或註冊帳號，打開瀏覽器即可固定到桌面：',
          bullets: [
            'iPhone (Safari)：點擊底部「分享 ↑」圖示 → 選擇「加入主畫面」。',
            'Android (Chrome)：點擊右上角「⋮」選單 → 選擇「加到主畫面」或「安裝應用程式」。',
          ],
        },
      ],
      safetyTitle: '⚠️ 居家安全提醒（輔助工具）',
      safetyBody:
        '本工具為獨立開發公開測試專案，與 Google 等第三方無官方從屬關係。手機鎖屏或系統省電限制可能影響瀏覽器計時與定位，本工具僅作輔助提醒，不可取代實體定時器、煙霧偵測器與瓦斯安全閥。',
    },
    dimOverlay: {
      ariaWake: '省電暗屏中，點擊螢幕即可喚醒',
      statusLabel: (taskLabel) => `🔥 ${taskLabel} 小灶神守護倒數中`,
      subtitle: '🌙 螢幕已調暗至約 30% 亮度（持續倒數與偵測移動，勿按電源鍵鎖屏）',
      wakeHint: '輕觸螢幕任意處恢復正常亮度',
    },
    alarm: {
      dialogAria: '緊急關火提醒',
      movedTitle: (meters) => `偵測到離家移動（約 ${meters} 公尺）！`,
      timeoutTitle: '煮食時間到！請立刻去關火！',
      movedBody: (taskLabel) => `「${taskLabel}」尚未按下關火，請馬上檢查瓦斯爐是否關閉或盡速折返！`,
      timeoutBody: (taskLabel, elapsed) => `廚房的「${taskLabel}」已經煮了 ${elapsed}，沒確認關火前會持續提醒！`,
      stopBtn: '✅ 我已關閉瓦斯爐（停止提醒）',
      voiceReadyFallback: '🎙️ 可直接說「我關火了」或「解除」來停止提醒',
      extendBtn: '⏱️ 人還在現場顧火，再多煮 5 分鐘',
    },
    settings: {
      backBtn: '返回小灶神',
      title: '小灶神獨立設定',
      languageSectionTitle: '小灶神介面與語音語言（台灣六大照護語系）',
      languageHint: '針對台灣外籍看護比例提供 繁中／印尼／越南／菲律賓／英文／泰語；切換後介面、提醒台詞與聲控關鍵字同步更新。',
      missingSystemVoiceHint:
        '⚠️ 目前瀏覽器未內建此語言的系統語音包（如電腦版 Chrome 缺少越南語時會唸成字母）。建議填入免費 Gemini API Key 立即啟用標準真人語音，或改用 Microsoft Edge／手機系統語音包。',
      voiceSectionTitle: '提醒人聲與 AI 語音設定',
      voiceBadgeAi: '✨ AI 30款真人聲線啟用中',
      voiceBadgeSystem: '📢 系統內建語音模式',
      noKeyTitle: '為什麼目前聽起來像系統機器音？',
      noKeyDesc:
        '本專案為獨立運作版本，尚未填入免費或付費 Gemini API Key 時，會使用瀏覽器內建語音（不同裝置音質差異較大）。貼上您的 Gemini API Key（僅存於本機，絕不回傳），即可恢復 30 款自然真人語音！',
      hasKeyDesc: (count, voiceText, fromEnv) =>
        `✅ 已偵測 ${count} 組可用 Key${fromEnv ? '（由環境變數提供）' : ''}（僅存於本機），目前選定人聲：${voiceText}`,
      envSuffix: '（由環境變數提供）',
      apiKeyLabel: 'Google Gemini API Key（支援免費申請 Key，貼上即啟用 AI 真人聲線）',
      apiKeyPlaceholder: 'AIza... (支援逗號或換行貼上多組做自動備援)',
      hideKeyAria: '隱藏 Key',
      showKeyAria: '顯示 Key',
      clearKeyAria: '清除 Key',
      liveModelLabel: 'AI 語音模型 (Live API)',
      testConnBtn: '🔌 測試 AI 語音連線',
      testingConnBtn: '⏳ 測試連線中...',
      switchModelBtn: (model) => `一鍵改用 ${model}`,
      switchedModelMsg: (model) => `已自動切換至可用備援模型：${model}`,
      pickVoiceTitle: '選擇提醒人聲（30 款 AI 聲線）',
      currentVoiceLabel: (voiceText) => `目前：${voiceText}`,
      callerLabel: '👤 提醒稱呼：',
      callerPlaceholder: '例：媽媽、阿嬤、爸爸',
      noCallerBtn: '不稱呼',
      previewVoiceBtn: '🔊 試聽目前提醒聲音（溫馨鐘琴＋人聲）',
      previewingVoiceBtn: '⏳ 正在載入試聽語音...',
      volumeTitle: '🔊 提醒音量控制',
      volumeDesc: '同時調整提示音與語音提醒大小（最低 10% 確保安全聽見）',
      volumeSliderAria: '調整提醒音量百分比',
      volumePresets: {
        25: '25% 輕柔',
        50: '50% 適中',
        80: '80% 宏亮',
        100: '100% 最大',
      },
      presetsSectionTitle: '料理情境卡片自訂',
      resetPresetsBtn: '重設預設值',
      minShort: '分',
      safetySectionTitle: '安全防護與提醒規則',
      gpsTitle: (meters) => `📍 離家移動警示（≥ ${meters} 公尺複測急響）`,
      gpsDesc: '開火時記錄位置；拿手機離開超過設定距離並經 2.5 秒複測確認即響起警報',
      midwayTitle: (mins) => `🔁 中途溫馨關切（每 ${mins} 分鐘輕聲提醒）`,
      midwayDesc: '燉湯或滷味期間定時口頭叮嚀看一下火候與水量',
      customIntervalLabel: '自訂間隔：',
      minutesRangeLabel: '分鐘（1～60）',
      voiceDismissTitle: '🎙️ 語音聲控解除（說「我關火了 / 解除警報」）',
      voiceDismissDescSupported: '濕手不需碰螢幕，直接說出「我關火了」、「煮好了」或「解除」即可取消提醒',
      voiceDismissDescUnsupported: '此瀏覽器不支援背景語音辨識（建議使用 Chrome / Safari），將僅顯示按鈕解除',
      autoDimTitle: '🌙 自動省電暗屏延遲時間',
      autoDimOff: '關閉',
      autoDimSec: (sec) => `${sec} 秒`,
      appearanceSectionTitle: '畫面外觀與長輩字體設定',
      themeLabel: '畫面外觀主題',
      themeDark: '🌙 深色護眼模式',
      themeLight: '☀️ 亮色清晰模式',
      textSizeLabel: '使用介面字體大小',
      textSizeLarge: '🅰️ 標準大字（推薦）',
      textSizeXLarge: '🔠 特大護眼字體',
      doneBtn: '✅ 完成設定並返回使用畫面',
      customVoice: {
        title: '🎙️ 家屬自錄提醒語音 / 上傳音檔',
        badgeCount: (count) => `已設定 ${count}/4 段`,
        desc: '支援錄製台語、客語或親切提醒，也可上傳手機 MP3 / M4A / WAV 音檔（純存本機，免 Key）。已設定的情境會最優先播放，其餘自動由 AI 或系統語音補齊。',
        recordNotSupported: '此瀏覽器不支援直接錄音，仍可使用「📁 上傳音檔」。',
        recordBtn: '🎙️ 錄音',
        stopRecordBtn: (sec) => `⏹️ 停止 (${sec}s)`,
        uploadBtn: '📁 上傳音檔',
        previewBtn: '▶️ 試聽',
        deleteBtn: '🗑️ 刪除',
        statusRecorded: (sec) => `✅ 已錄製自訂語音（${sec} 秒）`,
        statusUploaded: (name, sec) => `✅ 已上傳「${name}」（${sec} 秒）`,
        statusEmpty: '尚未自訂（使用目前 AI／系統語音）',
        savedNotice: (slotTitle) => `✅ 已儲存「${slotTitle}」本機語音！`,
        micDeniedError: '⚠️ 無法開啟麥克風，請確認瀏覽器麥克風權限或改用上傳音檔。',
        fileTooLargeError: '⚠️ 音檔超過 10 MB，請選擇較短的提醒音檔（建議 30 秒內）。',
        invalidAudioError: '⚠️ 無法解析此音檔格式，請改用 MP3、M4A、WAV 或重新錄音。',
        saveFailedError: '⚠️ 本機儲存失敗，請檢查瀏覽器儲存空間是否已滿。',
        slots: {
          timeout: { title: '⏰ 時間到提醒', hint: '建議台語詞：「阿媽！煮菜時間到啊，緊去關火喔！」' },
          moved: { title: '📍 離家忘火警報', hint: '建議台語詞：「喂！出門忘記關火啊，緊轉去廚房看！」' },
          midway: { title: '🔁 中途溫馨關切', hint: '建議台語詞：「鍋仔還在滾喔，記得看一下火候喔！」' },
          dismiss: { title: '✅ 語音關火道別', hint: '建議台語詞：「好囉！已經關火囉，端鍋仔小心燙喔！」' },
        },
      },
    },
    runtime: {
      voiceUnsupported: '🔇 此瀏覽器不支援語音辨識，請改用綠色按鈕解除',
      voiceListening: '🎙️ 語音解除待命中：可隨時說「我關火了」或「解除警報」',
      voiceHeard: (snippet) => `🎙️ 已聽到：「${snippet}」（請說「我關火了」或「解除」）`,
      voiceMicDenied: '🎙️ 麥克風未授權，目前使用按鈕解除',
      voiceStartFailed: '🎙️ 目前環境無法啟用語音辨識，請改用按鈕解除',
      voicePaused: '🔇 語音聲控解除已暫停（點擊右側可重新開啟）',
      voiceNoKeyMode: '🔔 啟用「溫馨鐘琴＋系統中文語音」守護（免 Key 模式）',
      voiceLoading: (voiceLabel) => `⏳ 正在載入「${voiceLabel}」AI 真人語音中...`,
      voiceLoaded: (voiceLabel) => `🎙️ 已載入「${voiceLabel}」AI 真人語音`,
      voiceLoadingProgress: (voiceLabel, loaded, total) => `🎙️ 正在載入「${voiceLabel}」AI 真人語音 (${loaded}/${total})...`,
      voiceNoKeyDouble: '🔔 啟用「溫馨鐘琴＋系統中文語音」雙重提醒',
      voiceNoSystemVoice: '🔔 此瀏覽器缺少該語系系統語音包（避免唸出亂碼／字母，已僅保留溫馨鐘琴；請改用 Edge 或填入免費 Gemini API Key）',
      voiceErrorFallback: (hint) => `🔔 AI 語音暫時連線異常${hint}，已改用「溫馨鐘琴＋系統語音」雙重防護`,
      previewPreparing: '⏳ 正在準備試聽溫馨鐘琴與語音...',
      previewAudioBlocked: '⚠️ 瀏覽器阻擋音效播放，請檢查靜音鍵或音量',
      previewNoKeyDone: '🔔🔊 未設定 API Key，已播「溫馨鐘琴＋系統中文語音」（可在設定填入免費 Key 啟用真人聲線）',
      previewNoSystemVoice:
        '🔔 此瀏覽器未安裝此語言的系統語音（已播溫馨鐘琴；為避免逐字唸字母，請改用 Microsoft Edge 或填入免費 Gemini API Key）',
      previewAiFailed: (hint) => `⚠️ AI 語音連線失敗${hint}，已改播「溫馨鐘琴＋系統中文語音」`,
      previewCachedDone: (voiceLabel) => `🔔🎙️ 已播溫馨鐘琴＋本機快取「${voiceLabel}」真人語音！`,
      previewPlayingDone: (voiceLabel) => `🔔🎙️ 正在試聽溫馨鐘琴＋「${voiceLabel}」真人語音！`,
      previewError: '⚠️ 試聽過程發生錯誤，請檢查網路或裝置音量後重試',
      voiceCustomLoaded: '🎙️ 已載入家屬自錄／上傳語音（純本機優先播放）',
      previewCustomDone: '🔔🎙️ 已播溫馨鐘琴＋本機家屬自錄／上傳語音！',
      gpsOff: '📍 已關閉離家移動偵測（僅倒數計時防護）',
      gpsUnsupported: '📍 此裝置不支援瀏覽器 GPS 定位，已僅啟用定時防護',
      gpsAcquiring: '📍 正在取得高精基準座標（需室內外訊號穩定）...',
      gpsPermissionDenied: '📍 未取得定位權限，改為純定時守護模式（安全不中斷）',
      gpsWeakSignal: '📍 目前 GPS 訊號較弱，持續嘗試定位並維持定時防護',
      gpsLocked: (acc, threshold) => `已鎖定基準座標（誤差 ±${acc}m · 移動 ≥ ${threshold}m 二次確認後急響）`,
      gpsCoarse: (acc) => `目前定位精度較粗（±${acc}m），持續偵測高精 GPS 中；計時守護運作中`,
      gpsSuspectMove: (dist) => `🔍 偵測疑似移動約 ${dist}m，2.5 秒後進行防飄移複測...`,
      gpsVerifyWeak: (threshold) => `已鎖定基準座標（移動 ≥ ${threshold}m 急響，剛才複測訊號較弱略過）`,
      gpsConfirmedMoved: (dist) => `🚨 複測確認已移動 ${dist} 公尺！`,
      gpsDriftCleared: (threshold) => `已排除 GPS 訊號飄移，持續守護中（移動 ≥ ${threshold}m 觸發）`,
      gpsGuardActive: (dist, threshold) => `📍 目前距基準點約 ${dist}m（門檻 ${threshold}m · 防飄移運作中）`,
      dismissedByVoice: (spoken) => `✅ 已聽見「${spoken || '關火指令'}」，透過語音確認關閉瓦斯爐並解除守護～端鍋時記得小心燙！`,
      dismissedByButton: '✅ 已確認關閉瓦斯爐，煮食提醒已安全解除！',
      liveNeedKey: '請先輸入 Gemini API Key',
      liveSuccess: (keyTag, model) => `Live API 連線成功！${keyTag}(${model})`,
      liveFallbackFound: (model, reason, keyTag, fallback) =>
        `${model} 無法使用 (${reason})；但備援 ${keyTag}${fallback} 可正常連線，建議切換使用。`,
      liveAllFailed: (model, count, reason) => `Live API (${model}) 在 ${count} 組 Key 上皆連線失敗：${reason}`,
      liveTimeout: '連線逾時 (Timeout)',
      liveInitFailed: '初始化失敗',
      liveWsClosed: (code) => `WebSocket 關閉 (Code ${code})`,
    },
    voicePrompts: {
      systemInstruction:
        '你是溫柔體貼的居家安全守護夥伴。當使用者請你唸出提醒台詞時，請直接用自然、溫暖、富有人情味的台灣國語（zh-TW）真人語氣唸出引號內的內容即可，絕對不要多說「好的」、「沒問題」或任何多餘字句。',
      readPrompt: (text) => `請用親切自然、像家人在廚房旁叮嚀的台灣國語口吻，原原本本唸出以下這句話（勿加開場白或回答）：\n「${text}」`,
      ttsPrompt: (text) => `請用自然溫暖親切的台灣國語語氣朗讀：${text}`,
      timeoutScript: (greeting, taskLabel) =>
        `${greeting}提醒你喔！廚房的${taskLabel}已經到達預定時間了，快點過去檢查爐台火源並確認安全喔！`,
      movedScript: (greeting) =>
        `${greeting}緊急提醒！偵測到你已經拿著手機離開廚房一段距離了，請立刻檢查家中爐火狀況或馬上折返！`,
      movedAlarmText: (greeting, meters) =>
        `${greeting}緊急提醒！偵測到手機移動約 ${meters} 公尺，請立刻檢查家中爐火狀況或折返！`,
      timeoutAlarmText: (greeting, taskLabel) =>
        `${greeting}提醒你！廚房${taskLabel}已經到達預設時間，請立刻確認爐台火源是否安全！`,
      midwayScript: (greeting, taskLabel) =>
        `${greeting}溫馨提醒你，廚房的${taskLabel}還在加熱中，記得偶爾看一眼火候跟水量喔！`,
      midwayFallbackText: (greeting, taskLabel, mins) =>
        `${greeting}溫馨提醒，目前${taskLabel}已經煮 ${mins} 分鐘了，記得偶爾看一眼火候喔。`,
      dismissScript: (greeting) => `${greeting}好的，已經幫你解除煮食提醒囉，端鍋子的時候記得小心燙喔！`,
      previewScript: (greeting) => `${greeting}哈囉！我是小灶神，廚房用火交給我幫你一起留意，時間到我會用這個聲音溫柔叫你喔！`,
    },
  },

  en: {
    defaultAppName: 'Cooking Guard',
    presets: {
      soup: 'Soup / Reheat',
      stew: 'Stew / Braise',
      boil: 'Boil Water',
      fry: 'Pan-Fry / Stir-Fry',
    },
    distanceOptions: {
      50: { label: '🎯 50m High', desc: 'Alert right outside door' },
      80: { label: '🏠 80m Standard', desc: 'Anti-drift for apartments' },
      150: { label: '🛡️ 150m Wide', desc: 'Reduces weak-GPS false alerts' },
    },
    voicePicker: {
      featured: '🌟 Featured',
      all: (count) => `All (${count})`,
      female: (count) => `👩 Female (${count})`,
      male: (count) => `👨 Male (${count})`,
      genderFemale: 'Female',
      genderMale: 'Male',
    },
    home: {
      subtitle: 'Stove Guard・6 Languages・Family Voice・GPS Guard',
      settingsBtn: 'Guard Settings',
      settingsBtnAria: 'Open family and system settings',
      safetyShort: '⚠️ Independent test project (not affiliated with Google or any third party). Always pair with a physical timer & gas safety valve.',
      step1Title: '1. Select cooking task',
      selectedBadge: (mins) => `✓ ${mins} min`,
      minutesUnit: 'min',
      step2Title: 'Adjust cooking time',
      minusOneMin: '- 1 min',
      minusOneMinAria: 'Decrease by 1 minute',
      plusOneMin: '+ 1 min',
      plusOneMinAria: 'Increase by 1 minute',
      presetMinLabel: (mins) => `${mins} min`,
      startTitle: 'Start Stove Guard',
      startCountdown: (mins) => `🔥 ${mins} min timer`,
      previewLoading: '⏳ Loading audio...',
      previewBtn: '🔊 Test Reminder Sound',
      voiceSystemTag: 'System Voice',
      voiceCustomTag: '🎙️ Family Voice',
      keepScreenTipPrefix: '💡 Keep ',
      keepScreenTipStrong: 'screen unlocked',
      keepScreenTipSuffix: ' (auto-dims to save battery)',
      runningBadge: (icon, label) => `${icon} ${label} · Guarding`,
      elapsedLabel: (time) => `Elapsed ${time}`,
      remainingLabel: 'Time Remaining',
      pauseVoice: 'Pause Voice',
      resumeVoice: 'Enable Voice',
      gpsOffNotice: (meters) => `📍 Leave-home GPS off (enable ≥ ${meters}m alert in Settings)`,
      stopBtn: '✅ Stove Is Off (Stop Alert)',
      extend5Btn: '⏱️ + 5 min',
      dimBtn: '🌙 Dim Screen',
      flameActiveLabel: 'ON',
      guideBtn: 'User Guide',
      guideBtnAria: 'Open illustrated user guide',
    },
    guide: {
      title: 'Illustrated User Guide',
      subtitle: 'Designed for seniors and families — start guarding your stove in 3 easy steps',
      closeAria: 'Close user guide',
      closeBtn: 'Got It, Start Using',
      steps: [
        {
          badge: 'Step Guide 1',
          title: '3 Simple Steps to Start',
          summary: 'Large, clear buttons keep daily operation mistake-free:',
          bullets: [
            'Step 1: Pick a dish preset (Soup/Reheat, Stew/Braise, Boil Water, Pan-Fry).',
            'Step 2: Adjust minutes using "- 1 min / + 1 min" or preset pills (1–180 min).',
            'Step 3: Tap the large orange "Start Stove Guard" button to launch the flame countdown.',
          ],
          tip: 'Tip: Tap "🔊 Test Reminder Sound" beforehand to verify your phone volume.',
        },
        {
          badge: 'Step Guide 2',
          title: 'Animated Stove & ~30% Dim Mode',
          summary: 'While running, an animated gas burner shows cooking is active:',
          bullets: [
            'Auto or manual "🌙 Dim Screen" lowers brightness to ~30% to prevent glare and save battery.',
            'Wake Lock keeps the screen active — do not press the side power button to lock your phone.',
            'Tap anywhere on the dimmed screen to immediately restore full brightness.',
          ],
        },
        {
          badge: 'Step Guide 3',
          title: 'Chime + Voice Alert & Hands-Free Dismiss',
          summary: 'Alerts repeat clearly until you confirm the stove is off:',
          bullets: [
            'Plays a warm pentatonic bell chime followed by a full spoken voice reminder without clipping.',
            'Once the stove is off, tap the green "✅ Stove Is Off" button to stop.',
            'With wet hands, simply say "Stove off" or "Turn off alarm" to dismiss hands-free.',
          ],
        },
        {
          badge: 'Step Guide 4',
          title: 'GPS Leave-Home Emergency Alert',
          summary: 'Catches forgotten burners if you step outside with your phone:',
          bullets: [
            'Records your kitchen GPS location when the guard begins.',
            'If you move beyond the threshold (default 80m; selectable 50m / 80m / 150m), a 2.5s re-check confirms movement and triggers an urgent alarm.',
          ],
        },
        {
          badge: 'Step Guide 5',
          title: '🎙️ Family Voice Recording & Audio Upload',
          summary: 'Prepare warm dialect or family voice clips in "⚙️ Settings" (local-only, no API key needed):',
          bullets: [
            'Customize up to 4 alert slots (Timer Up, Left-Home, Midway Check-In, Voice Dismiss Reply).',
            'Tap "🎙️ Record" for up to 30s in-browser, or tap "📁 Upload Audio" to import MP3 / M4A / WAV files (up to 10 MB).',
            'Saved in local IndexedDB and played with highest priority; unconfigured slots fall back to AI or system speech.',
          ],
        },
        {
          badge: 'Step Guide 6',
          title: '🔊 Reminder Volume Control & Preview',
          summary: 'Match loudness to kitchen noise or hearing preference:',
          bullets: [
            'In "⚙️ Settings", drag the 10%–100% slider or tap quick presets (25% / 50% / 80% / 100%).',
            'A 10% minimum floor prevents accidental muting and scales chimes, AI voices, system TTS, and custom clips together.',
            'Tap the Preview button right below to verify loudness immediately.',
          ],
        },
        {
          badge: 'Step Guide 7',
          title: '⚙️ Family Settings: 6 Languages & Local AI Voices',
          summary: 'Tap "⚙️ Guard Settings" at the top right for family configuration:',
          bullets: [
            'Syncs UI text, alert speech, and voice commands across 6 languages (zh-TW, Indonesian, Vietnamese, Filipino, English, Thai).',
            'Works out-of-the-box with system voice, or paste a free Gemini API Key for 30 natural AI voices.',
            'Your API Key and preferences stay strictly in your browser localStorage — never uploaded.',
          ],
        },
        {
          badge: 'Step Guide 8',
          title: '📱 Add to Phone Home Screen (No App Store Needed)',
          summary: 'Launch directly in full screen like a native app:',
          bullets: [
            'iPhone (Safari): Tap Share (↑) at the bottom → "Add to Home Screen".',
            'Android (Chrome): Tap Menu (⋮) at top right → "Add to Home screen" or "Install app".',
          ],
        },
      ],
      safetyTitle: '⚠️ Safety Notice (Secondary Aid Only)',
      safetyBody:
        'Independent development & public test project (not affiliated with Google or any third party). Locking the phone or OS battery savers may pause browser timers/GPS. Always pair this tool with physical stove auto-shutoff hardware, smoke detectors, or a dedicated kitchen timer.',
    },
    dimOverlay: {
      ariaWake: 'Screen dimmed for battery saving. Tap anywhere to wake.',
      statusLabel: (taskLabel) => `🔥 ${taskLabel} · Guarding`,
      subtitle: '🌙 Dimmed to ~30% brightness (timer & GPS active, do not lock phone)',
      wakeHint: 'Tap anywhere to restore full brightness',
    },
    alarm: {
      dialogAria: 'Urgent Stove Alert',
      movedTitle: (meters) => `Left Home Detected (~${meters}m)!`,
      timeoutTitle: 'Time Is Up! Check the Stove Now!',
      movedBody: (taskLabel) => `Your "${taskLabel}" guard is still active. Please check the stove or return immediately!`,
      timeoutBody: (taskLabel, elapsed) => `"${taskLabel}" has been cooking for ${elapsed}. Confirm stove off to stop alert!`,
      stopBtn: '✅ Stove Is Off (Dismiss)',
      voiceReadyFallback: '🎙️ Say "Stove off", "Turned off", or "Cancel alarm" anytime',
      extendBtn: '⏱️ Still watching stove — add 5 minutes',
    },
    settings: {
      backBtn: 'Back to Guard',
      title: 'Family & System Settings',
      languageSectionTitle: 'Language',
      languageHint: 'Updates UI labels, voice reminders, voice-dismiss keywords, and default dish names.',
      missingSystemVoiceHint:
        '⚠️ This browser has no built-in system voice for the selected language. Add a free Gemini API Key below for natural AI voice, or use Microsoft Edge / mobile OS TTS.',
      voiceSectionTitle: 'Reminder Voice & Gemini AI Audio',
      voiceBadgeAi: '✨ 30 Gemini AI Voices Active',
      voiceBadgeSystem: '📢 Browser System Voice',
      noKeyTitle: 'Why does the voice sound robotic right now?',
      noKeyDesc:
        'Without a Gemini API Key, this app uses your browser’s built-in speech voice. Paste a free or paid Gemini API Key below (stored locally in your browser only—never uploaded) to unlock 30 natural AI human voices!',
      hasKeyDesc: (count, voiceText, fromEnv) =>
        `✅ ${count} Key(s) ready${fromEnv ? ' (from env)' : ''} (local-only). Active voice: ${voiceText}`,
      envSuffix: ' (from env)',
      apiKeyLabel: 'Google Gemini API Key (free tier works; stored locally only)',
      apiKeyPlaceholder: 'AIza... (paste multiple keys separated by commas or newlines)',
      hideKeyAria: 'Hide Key',
      showKeyAria: 'Show Key',
      clearKeyAria: 'Clear Key',
      liveModelLabel: 'AI Voice Model (Live API)',
      testConnBtn: '🔌 Test AI Voice Connection',
      testingConnBtn: '⏳ Testing connection...',
      switchModelBtn: (model) => `Switch to ${model}`,
      switchedModelMsg: (model) => `Switched to working fallback model: ${model}`,
      pickVoiceTitle: 'Choose Reminder Voice (30 AI Voices)',
      currentVoiceLabel: (voiceText) => `Current: ${voiceText}`,
      callerLabel: '👤 Greeting Name:',
      callerPlaceholder: 'e.g. Mom, Dad, Alex',
      noCallerBtn: 'None',
      previewVoiceBtn: '🔊 Preview Reminder Sound & Voice',
      previewingVoiceBtn: '⏳ Loading preview audio...',
      volumeTitle: '🔊 Reminder Volume',
      volumeDesc: 'Controls both chime and spoken voice loudness (minimum 10% for safety)',
      volumeSliderAria: 'Adjust reminder volume percentage',
      volumePresets: {
        25: '25% Soft',
        50: '50% Medium',
        80: '80% Loud',
        100: '100% Max',
      },
      presetsSectionTitle: 'Customize Cooking Presets',
      resetPresetsBtn: 'Reset Defaults',
      minShort: 'min',
      safetySectionTitle: 'Safety Guard Rules',
      gpsTitle: (meters) => `📍 Leave-Home GPS Alert (≥ ${meters}m verified)`,
      gpsDesc: 'Records stove location at start; alerts after 2.5s anti-drift check if you walk away.',
      midwayTitle: (mins) => `🔁 Midway Check-In (every ${mins} min)`,
      midwayDesc: 'Gentle spoken reminder to glance at the flame and water level.',
      customIntervalLabel: 'Custom interval:',
      minutesRangeLabel: 'min (1–60)',
      voiceDismissTitle: '🎙️ Hands-Free Voice Dismiss ("Stove off / Stop alarm")',
      voiceDismissDescSupported: 'Say "Stove off", "Turned off", or "Cancel alarm" without touching the screen.',
      voiceDismissDescUnsupported: 'Speech recognition is unsupported in this browser (use Chrome/Safari).',
      autoDimTitle: '🌙 Auto-Dim Delay',
      autoDimOff: 'Off',
      autoDimSec: (sec) => `${sec}s`,
      appearanceSectionTitle: 'Appearance & Elder Typography',
      themeLabel: 'Theme',
      themeDark: '🌙 Dark Mode',
      themeLight: '☀️ Light Mode',
      textSizeLabel: 'User Screen Text Size',
      textSizeLarge: '🅰️ Large (Default)',
      textSizeXLarge: '🔠 Extra Large',
      doneBtn: '✅ Save & Return',
      customVoice: {
        title: '🎙️ Family Voice Recording / Audio Upload',
        badgeCount: (count) => `${count}/4 set`,
        desc: 'Record dialect/family reminders directly or upload MP3 / M4A / WAV files (stored locally, no API key needed). Configured slots take priority; others fall back to AI or system voice.',
        recordNotSupported: 'In-browser recording is unsupported here, but you can still upload an audio file.',
        recordBtn: '🎙️ Record',
        stopRecordBtn: (sec) => `⏹️ Stop (${sec}s)`,
        uploadBtn: '📁 Upload Audio',
        previewBtn: '▶️ Play',
        deleteBtn: '🗑️ Delete',
        statusRecorded: (sec) => `✅ Recorded clip (${sec}s)`,
        statusUploaded: (name, sec) => `✅ Uploaded "${name}" (${sec}s)`,
        statusEmpty: 'Not set (uses AI / System voice)',
        savedNotice: (slotTitle) => `✅ Saved local voice for "${slotTitle}"!`,
        micDeniedError: '⚠️ Microphone permission denied. Please allow mic access or upload an audio file.',
        fileTooLargeError: '⚠️ File exceeds 10 MB. Please choose a shorter audio clip.',
        invalidAudioError: '⚠️ Unsupported or unreadable audio file. Try MP3, M4A, or WAV.',
        saveFailedError: '⚠️ Failed to save locally. Please check browser storage space.',
        slots: {
          timeout: { title: '⏰ Timer Up Alert', hint: 'Example: "Mom, cooking time is up — please turn off the stove!"' },
          moved: { title: '📍 Left-Home Alert', hint: 'Example: "Wait! You left home with the stove still on!"' },
          midway: { title: '🔁 Midway Check-In', hint: 'Example: "Quick reminder to check the pot and water level."' },
          dismiss: { title: '✅ Voice Dismiss Reply', hint: 'Example: "All set, stove is off! Careful with the hot pot!"' },
        },
      },
    },
    runtime: {
      voiceUnsupported: '🔇 Voice recognition unsupported; please use the green button.',
      voiceListening: '🎙️ Voice dismiss ready: say "Stove off" or "Cancel alarm"',
      voiceHeard: (snippet) => `🎙️ Heard: "${snippet}" (say "Stove off" or "Cancel")`,
      voiceMicDenied: '🎙️ Microphone denied; use the green button to stop.',
      voiceStartFailed: '🎙️ Voice recognition unavailable; use the green button.',
      voicePaused: '🔇 Voice dismiss paused (tap right button to resume)',
      voiceNoKeyMode: '🔔 Warm bell chime + System Voice active (No-Key mode)',
      voiceLoading: (voiceLabel) => `⏳ Loading "${voiceLabel}" AI voice...`,
      voiceLoaded: (voiceLabel) => `🎙️ Loaded "${voiceLabel}" AI voice`,
      voiceLoadingProgress: (voiceLabel, loaded, total) => `🎙️ Loading "${voiceLabel}" AI voice (${loaded}/${total})...`,
      voiceNoKeyDouble: '🔔 Warm bell chime + System Voice active',
      voiceNoSystemVoice: '🔔 No system voice pack for this language (chime-only active; use Edge or a free Gemini Key for speech)',
      voiceErrorFallback: (hint) => `🔔 AI voice unavailable${hint}; using chime + system voice`,
      previewPreparing: '⏳ Preparing chime & voice preview...',
      previewAudioBlocked: '⚠️ Audio blocked by browser. Check volume or mute switch.',
      previewNoKeyDone: '🔔🔊 No API Key set: played chime + system voice (add a free Gemini Key in Settings for AI voices)',
      previewNoSystemVoice:
        '🔔 Played chime only: this browser lacks a system voice for this language (use Microsoft Edge or add a free Gemini API Key).',
      previewAiFailed: (hint) => `⚠️ AI voice error${hint}; played chime + system voice`,
      previewCachedDone: (voiceLabel) => `🔔🎙️ Played chime + cached "${voiceLabel}" AI voice!`,
      previewPlayingDone: (voiceLabel) => `🔔🎙️ Playing chime + "${voiceLabel}" AI voice!`,
      previewError: '⚠️ Preview failed. Check network or volume and try again.',
      voiceCustomLoaded: '🎙️ Family custom voice loaded (local priority active)',
      previewCustomDone: '🔔🎙️ Played chime + your custom local family voice!',
      gpsOff: '📍 Leave-home GPS alert disabled (timer guard only)',
      gpsUnsupported: '📍 GPS unavailable on this device (timer guard only)',
      gpsAcquiring: '📍 Locking onto initial GPS coordinates...',
      gpsPermissionDenied: '📍 Location permission denied (timer guard remains active)',
      gpsWeakSignal: '📍 Weak GPS signal; retrying while timer guard runs',
      gpsLocked: (acc, threshold) => `GPS locked (±${acc}m · alerts if moved ≥ ${threshold}m)`,
      gpsCoarse: (acc) => `Coarse GPS (±${acc}m); waiting for finer lock while timer runs`,
      gpsSuspectMove: (dist) => `🔍 Movement ~${dist}m detected; verifying in 2.5s...`,
      gpsVerifyWeak: (threshold) => `GPS locked (≥ ${threshold}m; skipped weak verify reading)`,
      gpsConfirmedMoved: (dist) => `🚨 Confirmed moved ${dist}m away!`,
      gpsDriftCleared: (threshold) => `GPS drift cleared; guarding (≥ ${threshold}m)`,
      gpsGuardActive: (dist, threshold) => `📍 ~${dist}m from stove (limit ${threshold}m · anti-drift on)`,
      dismissedByVoice: (spoken) => `✅ Heard "${spoken || 'stove off'}". Stove guard dismissed—watch out for hot pots!`,
      dismissedByButton: '✅ Stove confirmed off. Cooking Guard dismissed safely!',
      liveNeedKey: 'Please enter a Gemini API Key first.',
      liveSuccess: (keyTag, model) => `Live API connected! ${keyTag}(${model})`,
      liveFallbackFound: (model, reason, keyTag, fallback) =>
        `${model} failed (${reason}); fallback ${keyTag}${fallback} works—switch recommended.`,
      liveAllFailed: (model, count, reason) => `Live API (${model}) failed on ${count} key(s): ${reason}`,
      liveTimeout: 'Connection Timeout',
      liveInitFailed: 'Initialization failed',
      liveWsClosed: (code) => `WebSocket closed (Code ${code})`,
    },
    voicePrompts: {
      systemInstruction:
        'You are a warm, caring kitchen safety assistant. Read the text inside the quotes verbatim in natural, gentle spoken English. Do not add "Okay", "Sure", or any extra words.',
      readPrompt: (text) => `Read the following sentence aloud naturally and warmly, verbatim with no intro:\n"${text}"`,
      ttsPrompt: (text) => `Speak warmly and clearly in English: ${text}`,
      timeoutScript: (greeting, taskLabel) =>
        `${greeting}Reminder! Your ${taskLabel} timer is up. Please check the stove and turn off the heat now!`,
      movedScript: (greeting) =>
        `${greeting}Urgent alert! You have walked away from the kitchen with your phone. Please check your stove or return immediately!`,
      movedAlarmText: (greeting, meters) =>
        `${greeting}Urgent alert! You moved about ${meters} meters away. Please check the stove immediately!`,
      timeoutAlarmText: (greeting, taskLabel) =>
        `${greeting}Reminder! Your ${taskLabel} time is up. Please make sure the stove is turned off!`,
      midwayScript: (greeting, taskLabel) =>
        `${greeting}Gentle reminder: your ${taskLabel} is still cooking. Take a quick look at the heat and water level.`,
      midwayFallbackText: (greeting, taskLabel, mins) =>
        `${greeting}Gentle check-in: ${taskLabel} has been cooking for ${mins} minutes. Please check the stove.`,
      dismissScript: (greeting) => `${greeting}Got it! Stove guard is turned off. Be careful with hot pots!`,
      previewScript: (greeting) =>
        `${greeting}Hello! I will help watch the stove with you and remind you warmly when time is up!`,
    },
  },

  'fil-PH': {
    defaultAppName: 'Bantay Kalan',
    presets: {
      soup: 'Sabaw / Init',
      stew: 'Nilaga / Adobo',
      boil: 'Pakulo ng Tubig',
      fry: 'Prito / Gisa',
    },
    distanceOptions: {
      50: { label: '🎯 50m Sensitibo', desc: 'Babala agad paglabas ng pinto' },
      80: { label: '🏠 80m Karaniwan', desc: 'Iwas maling GPS sa gusali' },
      150: { label: '🛡️ 150m Malawak', desc: 'Para sa mahinang GPS signal' },
    },
    voicePicker: {
      featured: '🌟 Pinili',
      all: (count) => `Lahat (${count})`,
      female: (count) => `👩 Babae (${count})`,
      male: (count) => `👨 Lalaki (${count})`,
      genderFemale: 'Babae',
      genderMale: 'Lalaki',
    },
    home: {
      subtitle: 'Bantay Kalan・6 Wika・Boses Pamilya・GPS',
      settingsBtn: 'Setting ng Kalan',
      settingsBtnAria: 'Buksan ang setting ng pamilya at sistema',
      safetyShort: '⚠️ Independent na test project (walang kaugnayan sa Google). Gumamit pa rin ng pisikal na timer at gas valve.',
      step1Title: '1. Piliin ang niluluto',
      selectedBadge: (mins) => `✓ ${mins} min`,
      minutesUnit: 'min',
      step2Title: '2. Itakda ang oras',
      minusOneMin: '- 1 min',
      minusOneMinAria: 'Bawasan ng 1 minuto',
      plusOneMin: '+ 1 min',
      plusOneMinAria: 'Dagdagan ng 1 minuto',
      presetMinLabel: (mins) => `${mins} min`,
      startTitle: 'Simulan ang Bantay Kalan',
      startCountdown: (mins) => `🔥 Timer ${mins} min`,
      previewLoading: '⏳ Nilo-load ang tunog...',
      previewBtn: '🔊 Subukan ang Tunog',
      voiceSystemTag: 'Boses ng Device',
      voiceCustomTag: '🎙️ Boses ng Pamilya',
      keepScreenTipPrefix: '💡 Huwag ',
      keepScreenTipStrong: 'i-lock ang screen',
      keepScreenTipSuffix: ' (awtomatikong lalabo para tipid-baterya)',
      runningBadge: (icon, label) => `${icon} ${label} · Nagbabantay`,
      elapsedLabel: (time) => `Lumipas ${time}`,
      remainingLabel: 'Natitirang Oras',
      pauseVoice: 'I-pause Boses',
      resumeVoice: 'Buksan Boses',
      gpsOffNotice: (meters) => `📍 Naka-off ang GPS pag-alis (i-on ≥ ${meters}m sa Setting)`,
      stopBtn: '✅ Patay na ang Kalan・Isara',
      extend5Btn: '⏱️ + 5 min',
      dimBtn: '🌙 Padilimin Screen',
      flameActiveLabel: 'BUKAS',
      guideBtn: 'Gabay na Larawan',
      guideBtnAria: 'Buksan ang gabay sa paggamit na may larawan',
    },
    guide: {
      title: 'Gabay sa Paggamit (May Larawan)',
      subtitle: 'Madaling gamitin para sa nakatatanda at pamilya — 3 hakbang lang',
      closeAria: 'Isara ang gabay',
      closeBtn: 'Naintindihan, Gamitin Na',
      steps: [
        {
          badge: 'Gabay 1',
          title: '3 Simpleng Hakbang sa Pagsisimula',
          summary: 'Malalaking button para iwas-mali sa pagpindot:',
          bullets: [
            'Hakbang 1: Piliin ang niluluto (Sabaw/Init, Nilaga, Pakulo ng Tubig, Prito/Gisa).',
            'Hakbang 2: Itakda ang minuto gamit ang "- 1 min / + 1 min" o mabilisang pindutan (1–180 min).',
            'Hakbang 3: Pindutin ang malaking orange na "Simulan ang Bantay Kalan".',
          ],
          tip: 'Payo: Pindutin muna ang "🔊 Subukan ang Tunog" para tiyaking malakas ang speaker.',
        },
        {
          badge: 'Gabay 2',
          title: 'Animasyon ng Apoy & ~30% Dim Screen',
          summary: 'Habang tumatakbo, makikita ang umaapoy na kalan at umuusok na palayok:',
          bullets: [
            'Awtomatiko o manu-manong "🌙 Padilimin Screen" ay nagpapababa sa liwanag sa ~30% para tipid-baterya.',
            'Huwag pindutin ang power button para i-lock ang phone nang hindi mapatigil ang timer.',
            'Pindutin kahit saan sa madilim na screen para ibalik ang normal na liwanag.',
          ],
        },
        {
          badge: 'Gabay 3',
          title: 'Kampana + Boses at Patayin Gamit ang Salita',
          summary: 'Paulit-ulit ang paalala hanggang makumpirmang patay ang kalan:',
          bullets: [
            'May maamong tunog ng kampana bago basahin ang buong paalala nang hindi napuputol.',
            'Kapag napatay na ang kalan, pindutin ang berdeng "✅ Patay na ang Kalan".',
            'Kung basa ang kamay, sabihin lang ang "Patay na ang kalan" o "Tapos na" para tumigil.',
          ],
        },
        {
          badge: 'Gabay 4',
          title: 'GPS Babala Kapag Lumabas ng Bahay',
          summary: 'Sasaway kung nakalimutang patayin ang kalan habang dala ang phone palabas:',
          bullets: [
            'Nire-record ang lokasyon ng kusina sa simula.',
            'Kung lumayo nang lampas sa itinakdang metro (default 80m; 50m/150m), susuriin uli pagkatapos ng 2.5 segundo bago mag-alarm.',
          ],
        },
        {
          badge: 'Gabay 5',
          title: '🎙️ Recording ng Pamilya & Upload ng Audio',
          summary: 'Mag-record ng sariling boses o diyalekto sa "⚙️ Setting ng Kalan" (walang API Key needed):',
          bullets: [
            'May 4 na slot (Tapos ang Oras, Umalis ng Bahay, Gitna ng Oras, Tugon sa Pagpatay).',
            'Pindutin ang "🎙️ I-record" (hanggang 30s) o "📁 I-upload" para sa MP3 / M4A / WAV (hanggang 10 MB).',
            'Nakaimbak lang sa local IndexedDB ng phone at inuuna sa pagpapatugtog.',
          ],
        },
        {
          badge: 'Gabay 6',
          title: '🔊 Kontrol sa Lakas ng Tunog & Pagsubok',
          summary: 'Ibagay ang lakas ng alarm sa ingay ng kusina:',
          bullets: [
            'Sa "⚙️ Setting ng Kalan", i-slide ang 10%–100% o pumili sa (25% / 50% / 80% / 100%).',
            'May minimum na 10% para hindi aksidenteng ma-mute ang mahahalagang babala.',
            'Pindutin ang Subukan sa ibaba para marinig agad ang lakas.',
          ],
        },
        {
          badge: 'Gabay 7',
          title: '⚙️ Setting ng Pamilya: 6 Wika & Lokal na AI Voice',
          summary: 'Pindutin ang "⚙️ Setting ng Kalan" sa itaas na kanan:',
          bullets: [
            'Sabay nagbabago ang UI, boses, at voice command sa 6 wika (zh-TW, ID, VI, Filipino, EN, TH).',
            'Gumagana agad kahit walang Key, o maglagay ng libreng Gemini API Key para sa 30 natural na AI voice.',
            'Ang API Key at recording ay nasa browser ng device mo lang — hindi ina-upload.',
          ],
        },
        {
          badge: 'Gabay 8',
          title: '📱 Idagdag sa Home Screen ng Phone',
          summary: 'Buksan nang isang pindot tulad ng tunay na app:',
          bullets: [
            'iPhone (Safari): Pindutin ang Share (↑) → "Add to Home Screen".',
            'Android (Chrome): Pindutin ang Menu (⋮) → "Add to Home screen" o "Install app".',
          ],
        },
      ],
      safetyTitle: '⚠️ Paalala sa Kaligtasan (Tulong Lang)',
      safetyBody:
        'Independent test project (walang kaugnayan sa Google o iba pang kumpanya). Ang pag-lock ng screen o battery saver ay maaaring makapagpatigil ng timer/GPS. Gumamit pa rin ng pisikal na timer, smoke detector, at gas safety valve.',
    },
    dimOverlay: {
      ariaWake: 'Madilim ang screen para tipid-baterya. Pindutin kahit saan para bumalik.',
      statusLabel: (taskLabel) => `🔥 ${taskLabel} · Nagbabantay`,
      subtitle: '🌙 Naka-dim sa ~30% liwanag (tumatakbo ang timer & GPS, huwag i-lock)',
      wakeHint: 'Pindutin ang screen para ibalik ang liwanag',
    },
    alarm: {
      dialogAria: 'Agarang Babala sa Kalan',
      movedTitle: (meters) => `Mukhang Umalis Ka ng Bahay (~${meters}m)!`,
      timeoutTitle: 'Tapos na ang Oras! Tingnan Agad ang Kalan!',
      movedBody: (taskLabel) => `Aktibo pa ang bantay para sa "${taskLabel}". Pakitingnan o bumalik agad sa kalan!`,
      timeoutBody: (taskLabel, elapsed) => `Niluluto ang "${taskLabel}" nang ${elapsed}. Kumpirmahing patay ang kalan para tumigil ang tunog!`,
      stopBtn: '✅ Patay na ang Kalan・Isara',
      voiceReadyFallback: '🎙️ Sabihin ang "Patay na ang kalan" o "Tapos na" anumang oras',
      extendBtn: '⏱️ Dagdag 5 minuto (Nasa kusina pa)',
    },
    settings: {
      backBtn: 'Bumalik',
      title: 'Setting ng Kalan',
      languageSectionTitle: 'Wika ng Display at Boses (6 Wika sa Taiwan)',
      languageHint: 'Sabay nagbabago ang teksto, boses ng paalala, voice command, at mga pangalan ng ulam.',
      missingSystemVoiceHint:
        '⚠️ Walang built-in na boses sa browser na ito para sa napiling wika. Maglagay ng libreng Gemini API Key sa ibaba o gumamit ng Microsoft Edge / phone.',
      voiceSectionTitle: 'Boses ng Paalala & Gemini AI',
      voiceBadgeAi: '✨ Aktibo ang 30 AI Voice',
      voiceBadgeSystem: '📢 Boses ng Browser',
      noKeyTitle: 'Bakit parang boses-makina ngayon?',
      noKeyDesc:
        'Kapag walang Gemini API Key, boses ng browser ang ginagamit. Maglagay ng libreng Gemini API Key sa ibaba (nasa device mo lang — hindi ina-upload) para sa 30 natural na AI voice!',
      hasKeyDesc: (count, voiceText, fromEnv) =>
        `✅ ${count} Key handa${fromEnv ? ' (mula env)' : ''} (lokal lang). Aktibong boses: ${voiceText}`,
      envSuffix: ' (mula env)',
      apiKeyLabel: 'Google Gemini API Key (puwede ang libreng Key; lokal lang)',
      apiKeyPlaceholder: 'AIza... (puwedeng marami, paghiwalayin ng kuwit o bagong linya)',
      hideKeyAria: 'Itago ang Key',
      showKeyAria: 'Ipakita ang Key',
      clearKeyAria: 'Burahin ang Key',
      liveModelLabel: 'Modelo ng Boses AI (Live API)',
      testConnBtn: '🔌 Subukan ang Koneksyon ng AI',
      testingConnBtn: '⏳ Sinusubukan...',
      switchModelBtn: (model) => `Lumipat sa ${model}`,
      switchedModelMsg: (model) => `Lumipat sa gumaganang modelo: ${model}`,
      pickVoiceTitle: 'Pumili ng Boses ng Paalala (30 AI Voice)',
      currentVoiceLabel: (voiceText) => `Kasalukuyan: ${voiceText}`,
      callerLabel: '👤 Tawag sa gumagamit:',
      callerPlaceholder: 'hal. Nanay, Tatay, Ate',
      noCallerBtn: 'Walang tawag',
      previewVoiceBtn: '🔊 Subukan ang Kampana at Boses',
      previewingVoiceBtn: '⏳ Nilo-load ang pagsubok...',
      volumeTitle: '🔊 Lakas ng Tunog ng Paalala',
      volumeDesc: 'Kinokontrol ang kampana at boses (minimum 10% para sa kaligtasan)',
      volumeSliderAria: 'Ayusin ang porsyento ng lakas ng tunog',
      volumePresets: {
        25: '25% Mahina',
        50: '50% Katamtaman',
        80: '80% Malakas',
        100: '100% Pinakamalakas',
      },
      presetsSectionTitle: 'I-customize ang mga Luto',
      resetPresetsBtn: 'Ibalik sa Dati',
      minShort: 'min',
      safetySectionTitle: 'Mga Tuntunin sa Kaligtasan',
      gpsTitle: (meters) => `📍 Babala sa Pag-alis GPS (≥ ${meters}m beripikado)`,
      gpsDesc: 'Nire-record ang lokasyon ng kalan sa simula; mag-a-alarm kung lumayo nang lampas 2.5s.',
      midwayTitle: (mins) => `🔁 Paalala sa Gitna (tuwing ${mins} min)`,
      midwayDesc: 'Maamong paalala na tingnan ang apoy at tubig ng niluluto.',
      customIntervalLabel: 'Sariling pagitan:',
      minutesRangeLabel: 'min (1–60)',
      voiceDismissTitle: '🎙️ Patayin Gamit ang Boses ("Patay na ang kalan")',
      voiceDismissDescSupported: 'Kahit basa ang kamay, sabihin lang ang "Patay na ang kalan" o "Tapos na".',
      voiceDismissDescUnsupported: 'Hindi suportado ang voice recognition sa browser na ito (gumamit ng Chrome / Safari).',
      autoDimTitle: '🌙 Auto Dim Delay (Tipid-Baterya)',
      autoDimOff: 'Off',
      autoDimSec: (sec) => `${sec}s`,
      appearanceSectionTitle: 'Hitsura at Laki ng Titik',
      themeLabel: 'Tema ng Kulay',
      themeDark: '🌙 Dark Mode',
      themeLight: '☀️ Light Mode',
      textSizeLabel: 'Laki ng Titik sa Home',
      textSizeLarge: '🅰️ Malaki (Inirerekomenda)',
      textSizeXLarge: '🔠 Mas Malaki (Para sa Mata)',
      doneBtn: '✅ I-save at Bumalik',
      customVoice: {
        title: '🎙️ Recording ng Pamilya / Mag-upload ng Audio',
        badgeCount: (count) => `${count}/4 nakatakda`,
        desc: 'Mag-record ng sariling boses/diyalekto o mag-upload ng MP3 / M4A / WAV (nasa device lang, walang API Key needed). Inuuna itong patugtugin bago ang AI/system voice.',
        recordNotSupported: 'Hindi suportado ang direct recording dito, ngunit puwede kang mag-upload ng audio.',
        recordBtn: '🎙️ I-record',
        stopRecordBtn: (sec) => `⏹️ Itigil (${sec}s)`,
        uploadBtn: '📁 Mag-upload',
        previewBtn: '▶️ Pakinggan',
        deleteBtn: '🗑️ Burahin',
        statusRecorded: (sec) => `✅ Na-record (${sec}s)`,
        statusUploaded: (name, sec) => `✅ Na-upload "${name}" (${sec}s)`,
        statusEmpty: 'Hindi nakatakda (AI / boses ng device)',
        savedNotice: (slotTitle) => `✅ Na-save ang lokal na boses para sa "${slotTitle}"!`,
        micDeniedError: '⚠️ Walang permiso sa mikropono. Payagan ito o mag-upload na lang ng audio.',
        fileTooLargeError: '⚠️ Lampas 10 MB ang file. Pumili ng mas maikling clip.',
        invalidAudioError: '⚠️ Hindi mabasa ang audio format. Subukan ang MP3, M4A, o WAV.',
        saveFailedError: '⚠️ Nabigong i-save sa device. Suriin ang storage space.',
        slots: {
          timeout: { title: '⏰ Tapos ang Oras', hint: 'Halimbawa: "Nanay, tapos na ang oras, patayin na ang kalan!"' },
          moved: { title: '📍 Umalis ng Bahay', hint: 'Halimbawa: "Sandali! Umalis ka pero bukas pa ang kalan!"' },
          midway: { title: '🔁 Gitna ng Pagluluto', hint: 'Halimbawa: "Tingnan muna ang apoy at sabaw ng niluluto."' },
          dismiss: { title: '✅ Tugon Pagpatay ng Kalan', hint: 'Halimbawa: "Sige, patay na ang kalan! Ingat sa mainit na kaldero!"' },
        },
      },
    },
    runtime: {
      voiceUnsupported: '🔇 Hindi suportado ang voice recognition; gamitin ang berdeng button.',
      voiceListening: '🎙️ Nakikinig: sabihin ang "Patay na ang kalan" o "Tapos na"',
      voiceHeard: (snippet) => `🎙️ Narinig: "${snippet}" (sabihin "Patay na ang kalan")`,
      voiceMicDenied: '🎙️ Walang mic access; gamitin ang berdeng button.',
      voiceStartFailed: '🎙️ Hindi ma-start ang voice recognition; gamitin ang button.',
      voicePaused: '🔇 Naka-pause ang voice dismiss (pindutin ang kanan para ituloy)',
      voiceNoKeyMode: '🔔 Kampana + Boses ng Device aktibo (Walang Key)',
      voiceLoading: (voiceLabel) => `⏳ Nilo-load ang "${voiceLabel}" AI voice...`,
      voiceLoaded: (voiceLabel) => `🎙️ Handa na ang "${voiceLabel}" AI voice`,
      voiceLoadingProgress: (voiceLabel, loaded, total) => `🎙️ Nilo-load "${voiceLabel}" (${loaded}/${total})...`,
      voiceNoKeyDouble: '🔔 Kampana + Boses ng Device aktibo',
      voiceNoSystemVoice: '🔔 Walang built-in Filipino voice sa browser na ito (kampana lang muna; gumamit ng Edge o libreng Gemini Key)',
      voiceErrorFallback: (hint) => `🔔 Hindi available ang AI voice${hint}; gamit ang kampana + device voice`,
      previewPreparing: '⏳ Inihahanda ang kampana at boses...',
      previewAudioBlocked: '⚠️ Na-block ang tunog ng browser. Suriin ang volume.',
      previewNoKeyDone: '🔔🔊 Walang API Key: pinatugtog ang kampana + boses ng device',
      previewNoSystemVoice: '🔔 Kampana lang ang pinatugtog (walang Filipino system voice dito; subukan ang Edge o libreng Gemini Key).',
      previewAiFailed: (hint) => `⚠️ Nabigo ang AI voice${hint}; pinatugtog ang kampana + device voice`,
      previewCachedDone: (voiceLabel) => `🔔🎙️ Pinatugtog ang kampana + cached "${voiceLabel}" AI voice!`,
      previewPlayingDone: (voiceLabel) => `🔔🎙️ Pinapatugtog ang kampana + "${voiceLabel}" AI voice!`,
      previewError: '⚠️ Nabigo ang pagsubok. Suriin ang internet o volume.',
      voiceCustomLoaded: '🎙️ Handa na ang recording ng pamilya (nauuna sa lokal)',
      previewCustomDone: '🔔🎙️ Pinatugtog ang kampana + boses ng pamilya mo!',
      gpsOff: '📍 Naka-off ang GPS pag-alis (timer lang)',
      gpsUnsupported: '📍 Walang GPS sa device na ito (timer lang)',
      gpsAcquiring: '📍 Kinukuha ang lokasyon ng kusina...',
      gpsPermissionDenied: '📍 Walang GPS access; timer guard lang muna ang aktibo',
      gpsWeakSignal: '📍 Mahina ang GPS signal; patuloy ang timer habang sumusubok uli',
      gpsLocked: (acc, threshold) => `Naka-lock ang kusina (±${acc}m · alarm kapag lumayo ≥ ${threshold}m)`,
      gpsCoarse: (acc) => `Malabo pa ang GPS (±${acc}m); nagbabantay pa rin ang timer`,
      gpsSuspectMove: (dist) => `🔍 Parang lumayo ng ~${dist}m; sinusuri uli pagkatapos ng 2.5s...`,
      gpsVerifyWeak: (threshold) => `Naka-lock ang kusina (≥ ${threshold}m; mahina ang huling GPS check)`,
      gpsConfirmedMoved: (dist) => `🚨 Kumpirmadong lumayo ka ng ${dist} metro!`,
      gpsDriftCleared: (threshold) => `Normal ang GPS signal (babala kapag ≥ ${threshold}m)`,
      gpsGuardActive: (dist, threshold) => `Aktibo ang GPS (${dist}m / babala ≥ ${threshold}m)`,
      dismissedByVoice: (spoken) => `✅ Pinatay gamit ang boses ("${spoken}") — ingat sa mainit na kalan!`,
      dismissedByButton: '✅ Kumpirmadong patay na ang kalan. Ligtas na!',
      liveNeedKey: '⚠️ Maglagay muna ng Gemini API Key.',
      liveSuccess: (keyTag, model) => `✅ Gumagana ang koneksyon! (${keyTag}${model})`,
      liveFallbackFound: (model, reason, keyTag, fallback) => `Hindi gumana ang ${model} (${reason}); gumana ang ${keyTag}${fallback}.`,
      liveAllFailed: (model, count, reason) => `Nabigo ang ${model} sa ${count} Key: ${reason}`,
      liveTimeout: 'Nag-timeout ang koneksyon',
      liveInitFailed: 'Nabigo ang pag-init',
      liveWsClosed: (code) => `Nagsara ang WebSocket (${code})`,
    },
    voicePrompts: {
      systemInstruction:
        'Ikaw ay maalagang katulong sa kaligtasan sa kusina. Basahin nang natural at malinaw sa Filipino ang teksto nang walang dagdag na paliwanag.',
      readPrompt: (text) => `Basahin nang natural at magiliw sa Filipino ang pangungusap na ito (walang intro):\n"${text}"`,
      ttsPrompt: (text) => `Basahin nang malinaw at magiliw sa Filipino: ${text}`,
      timeoutScript: (greeting, taskLabel) =>
        `${greeting}Paalala! Tapos na ang oras para sa ${taskLabel}. Pakitingnan at patayin agad ang kalan!`,
      movedScript: (greeting) =>
        `${greeting}Babala! Umalis ka ng bahay habang bukas pa ang kalan. Pakisuri agad ang kusina!`,
      movedAlarmText: (greeting, meters) =>
        `${greeting}Agarang babala! Lumayo ka ng humigit-kumulang ${meters} metro. Pakitingnan agad ang kalan!`,
      timeoutAlarmText: (greeting, taskLabel) =>
        `${greeting}Paalala! Oras na para sa ${taskLabel}. Tiyaking patay na ang kalan!`,
      midwayScript: (greeting, taskLabel) =>
        `${greeting}Paalala lang: niluluto pa ang ${taskLabel}. Pakitingnan ang apoy at sabaw.`,
      midwayFallbackText: (greeting, taskLabel, mins) =>
        `${greeting}${mins} minuto nang niluluto ang ${taskLabel}. Pakitingnan ang kalan.`,
      dismissScript: (greeting) => `${greeting}Sige, patay na ang Bantay Kalan. Ingat sa mainit na kaldero!`,
      previewScript: (greeting) =>
        `${greeting}Kumusta! Ako ang tutulong magbantay ng kalan at magpapaalala nang magiliw pagdating ng oras!`,
    },
  },

  th: {
    defaultAppName: 'ผู้ช่วยเฝ้าเตา',
    presets: {
      soup: 'ต้มซุป / อุ่นอาหาร',
      stew: 'ตุ๋น / พะโล้',
      boil: 'ต้มน้ำเดือด',
      fry: 'ทอด / ผัด',
    },
    distanceOptions: {
      50: { label: '🎯 50m ไวต่อระยะ', desc: 'เตือนทันทีเมื่อก้าวพ้นประตู' },
      80: { label: '🏠 80m มาตรฐาน', desc: 'ลดการแจ้งเตือนผิดพลาดในอาคาร' },
      150: { label: '🛡️ 150m เสถียร', desc: 'เหมาะสำหรับจุดที่สัญญาณ GPS อ่อน' },
    },
    voicePicker: {
      featured: '🌟 แนะนำ',
      all: (count) => `ทั้งหมด (${count})`,
      female: (count) => `👩 เสียงหญิง (${count})`,
      male: (count) => `👨 เสียงชาย (${count})`,
      genderFemale: 'หญิง',
      genderMale: 'ชาย',
    },
    home: {
      subtitle: 'ผู้ช่วยเฝ้าเตา・6 ภาษา・เสียงครอบครัว・GPS',
      settingsBtn: 'ตั้งค่าเตา',
      settingsBtnAria: 'เปิดการตั้งค่าสำหรับครอบครัวและระบบ',
      safetyShort: '⚠️ โครงการทดสอบอิสระ (ไม่เกี่ยวข้องกับ Google) ควรใช้ร่วมกับตัวจับเวลาและวาล์วตัดแก๊สจริงเสมอ',
      step1Title: '1. เลือกรายการอาหาร',
      selectedBadge: (mins) => `✓ ${mins} นาที`,
      minutesUnit: 'นาที',
      step2Title: '2. ตั้งเวลาเฝ้าเตา',
      minusOneMin: '- 1 นาที',
      minusOneMinAria: 'ลดลง 1 นาที',
      plusOneMin: '+ 1 นาที',
      plusOneMinAria: 'เพิ่มขึ้น 1 นาที',
      presetMinLabel: (mins) => `${mins} นาที`,
      startTitle: 'เริ่มเฝ้าเตา',
      startCountdown: (mins) => `🔥 นับถอยหลัง ${mins} นาที`,
      previewLoading: '⏳ กำลังโหลดเสียง...',
      previewBtn: '🔊 ทดสอบเสียงเตือน',
      voiceSystemTag: 'เสียงระบบ',
      voiceCustomTag: '🎙️ เสียงครอบครัว',
      keepScreenTipPrefix: '💡 โปรด ',
      keepScreenTipStrong: 'อย่าล็อกหน้าจอ',
      keepScreenTipSuffix: ' (หน้าจอจะหรี่แสงอัตโนมัติเพื่อประหยัดแบต)',
      runningBadge: (icon, label) => `${icon} ${label} · กำลังเฝ้าเตา`,
      elapsedLabel: (time) => `ผ่านไป ${time}`,
      remainingLabel: 'เวลาที่เหลือ',
      pauseVoice: 'พักเสียงพูด',
      resumeVoice: 'เปิดเสียงพูด',
      gpsOffNotice: (meters) => `📍 ปิดตรวจจับการออกนอกบ้าน (เปิด ≥ ${meters}m ได้ในตั้งค่า)`,
      stopBtn: '✅ ปิดแก๊สแล้ว・หยุดเตือน',
      extend5Btn: '⏱️ + 5 นาที',
      dimBtn: '🌙 หรี่หน้าจอ',
      flameActiveLabel: 'เปิดอยู่',
      guideBtn: 'คู่มือภาพประกอบ',
      guideBtnAria: 'เปิดคู่มือการใช้งานพร้อมภาพประกอบ',
    },
    guide: {
      title: 'คู่มือการใช้งานแบบมีภาพประกอบ',
      subtitle: 'ออกแบบให้ผู้สูงอายุและครอบครัวใช้งานง่ายใน 3 ขั้นตอน',
      closeAria: 'ปิดคู่มือ',
      closeBtn: 'เข้าใจแล้ว เริ่มใช้งานเลย',
      steps: [
        {
          badge: 'ภาพที่ 1',
          title: 'เริ่มต้นง่ายๆ ใน 3 ขั้นตอน',
          summary: 'ปุ่มใหญ่ชัดเจน ลดการกดพลาด:',
          bullets: [
            'ขั้นที่ 1: เลือกเมนูอาหาร (ต้มซุป, ตุ๋น, ต้มน้ำ, ทอด/ผัด)',
            'ขั้นที่ 2: ปรับนาทีด้วย "- 1 นาที / + 1 นาที" หรือปุ่มลัด (1–180 นาที)',
            'ขั้นที่ 3: กดปุ่มสีส้มใหญ่ "เริ่มเฝ้าเตา" เพื่อเริ่มนับถอยหลังพร้อมภาพไฟและไอน้ำ',
          ],
          tip: 'แนะนำ: กด "🔊 ทดสอบเสียงเตือน" ก่อนเพื่อเช็กความดังของลำโพง',
        },
        {
          badge: 'ภาพที่ 2',
          title: 'ภาพเตาแก๊สมีชีวิต & โหมดหรี่จอ ~30%',
          summary: 'ขณะทำงานจะแสดงไฟเตาแก๊สและไอน้ำ 60 วินาทีสุดท้ายเปลี่ยนเป็นสีแดงส้ม:',
          bullets: [
            'โหมด "🌙 หรี่หน้าจอ" ลดแสงเหลือ ~30% ช่วยถนอมสายตาและประหยัดแบตเตอรี่',
            'ห้ามกดปุ่มพาวเวอร์เพื่อล็อกหน้าจอ เพื่อไม่ให้เบราว์เซอร์หยุดนับเวลา',
            'แตะหน้าจอที่ไหนก็ได้เพื่อกลับมาสว่างปกติทันที',
          ],
        },
        {
          badge: 'ภาพที่ 3',
          title: 'เสียงกระดิ่ง + พูดเตือน & สั่งหยุดด้วยเสียง',
          summary: 'แจ้งเตือนซ้ำจนกว่าจะยืนยันว่าปิดแก๊สแล้ว:',
          bullets: [
            'เล่นเสียงกระดิ่งเพนทาโทนิกอันอบอุ่น ตามด้วยเสียงพูดเตือนจนจบประโยค',
            'เมื่อปิดเตาแล้ว กดปุ่มสีเขียว "✅ ปิดแก๊สแล้ว・หยุดเตือน"',
            'หากมือเปียก เพียงพูดว่า "ปิดแก๊สแล้ว" หรือ "หยุด" เพื่อปิดเสียงเตือนอัตโนมัติ',
          ],
        },
        {
          badge: 'ภาพที่ 4',
          title: 'เตือนภัย GPS เมื่อเผลอเดินออกจากบ้าน',
          summary: 'ป้องกันการออกจากบ้านทั้งที่ยังเปิดเตาทิ้งไว้:',
          bullets: [
            'บันทึกพิกัด GPS ที่ครัวเมื่อเริ่มจับเวลา',
            'หากเดินออกห่างเกินระยะที่ตั้ง (ค่าเริ่มต้น 80m; เลือก 50m/150m) ระบบจะเช็กซ้ำใน 2.5 วินาทีแล้วส่งเสียงเตือนฉุกเฉิน',
          ],
        },
        {
          badge: 'ภาพที่ 5',
          title: '🎙️ บันทึกเสียงครอบครัว & อัปโหลดไฟล์เสียง',
          summary: 'บันทึกเสียงภาษาถิ่นหรือเสียงคนในครอบครัวใน "⚙️ ตั้งค่าเตา" (ไม่ใช้ API Key):',
          bullets: [
            'ปรับแต่งได้ 4 ช่วง (หมดเวลา, ออกจากบ้าน, เตือนระหว่างทำ, ตอบกลับเมื่อปิดเตา)',
            'กด "🎙️ บันทึกเสียง" (สูงสุด 30 วิ) หรือ "📁 อัปโหลด" ไฟล์ MP3 / M4A / WAV (ไม่เกิน 10 MB)',
            'เก็บใน IndexedDB บนเครื่องเท่านั้นและเล่นเป็นอันดับแรกเสมอ',
          ],
        },
        {
          badge: 'ภาพที่ 6',
          title: '🔊 ควบคุมความดังเสียงเตือน & ทดสอบทันที',
          summary: 'ปรับความดังให้เหมาะกับเสียงรอบครัวและการได้ยิน:',
          bullets: [
            'ใน "⚙️ ตั้งค่าเตา" เลื่อนแถบ 10%–100% หรือกดปุ่มลัด (25% / 50% / 80% / 100%)',
            'กำหนดขั้นต่ำ 10% เพื่อความปลอดภัยไม่ให้เผลอปิดเสียงทั้งหมด',
            'กดปุ่มทดสอบเสียงด้านล่างเพื่อฟังระดับเสียงจริงทันที',
          ],
        },
        {
          badge: 'ภาพที่ 7',
          title: '⚙️ ตั้งค่าครอบครัว: 6 ภาษา & ความปลอดภัยในเครื่อง',
          summary: 'กด "⚙️ ตั้งค่าเตา" มุมขวาบนเพื่อปรับแต่ง:',
          bullets: [
            'รองรับ 6 ภาษาครบถ้วน (จีนตัวเต็ม, อินโดนีเซีย, เวียดนาม, ฟิลิปปินส์, อังกฤษ, ไทย)',
            'ใช้ได้ทันทีโดยไม่ต้องใส่ Key หรือวาง Gemini API Key ฟรีเพื่อเปิด 30 เสียง AI',
            'API Key และข้อมูลทั้งหมดเก็บในเบราว์เซอร์ของคุณเท่านั้น ไม่ส่งออกเซิร์ฟเวอร์',
          ],
        },
        {
          badge: 'ภาพที่ 8',
          title: '📱 เพิ่มลงหน้าจอหลักมือถือ',
          summary: 'เปิดใช้งานได้ทันทีเหมือนแอปโดยไม่ต้องดาวน์โหลด:',
          bullets: [
            'iPhone (Safari): แตะ แชร์ (↑) → "เพิ่มไปยังหน้าจอโฮม"',
            'Android (Chrome): แตะ เมนู (⋮) → "เพิ่มลงหน้าจอหลัก" หรือ "ติดตั้งแอป"',
          ],
        },
      ],
      safetyTitle: '⚠️ คำเตือนความปลอดภัย (เครื่องมือช่วยเสริม)',
      safetyBody:
        'โครงการทดสอบอิสระ (ไม่มีความเกี่ยวข้องอย่างเป็นทางการกับ Google) การล็อกหน้าจอหรือโหมดประหยัดพลังงานอาจหยุดตัวจับเวลาและ GPS ได้ ควรใช้ควบคู่กับตัวจับเวลาและวาล์วตัดแก๊สจริงเสมอ',
    },
    dimOverlay: {
      ariaWake: 'หน้าจอหรี่แสงเพื่อประหยัดแบต แตะที่ใดก็ได้เพื่อปลุกหน้าจอ',
      statusLabel: (taskLabel) => `🔥 ${taskLabel} · กำลังเฝ้าเตา`,
      subtitle: '🌙 หรี่แสงเหลือ ~30% (นับถอยหลัง & GPS ยังทำงาน อย่าล็อกเครื่อง)',
      wakeHint: 'แตะหน้าจอเพื่อกลับมาสว่างปกติ',
    },
    alarm: {
      dialogAria: 'แจ้งเตือนปิดเตาฉุกเฉิน',
      movedTitle: (meters) => `ตรวจพบการเดินออกจากบ้าน (~${meters}m)!`,
      timeoutTitle: 'หมดเวลาแล้ว! โปรดรีบไปปิดแก๊สทันที!',
      movedBody: (taskLabel) => `ยังไม่ได้กดปิดเตาสำหรับ "${taskLabel}" กรุณาตรวจสอบเตาหรือรีบกลับมาทันที!`,
      timeoutBody: (taskLabel, elapsed) => `"${taskLabel}" ต้มมาแล้ว ${elapsed} ระบบจะเตือนต่อเนื่องจนกว่าจะยืนยันว่าปิดแก๊สแล้ว!`,
      stopBtn: '✅ ปิดแก๊สแล้ว・หยุดเตือน',
      voiceReadyFallback: '🎙️ พูดคำว่า "ปิดแก๊สแล้ว" หรือ "หยุด" ได้ตลอดเวลา',
      extendBtn: '⏱️ ยังดูเตาอยู่ เพิ่มอีก 5 นาที',
    },
    settings: {
      backBtn: 'กลับ',
      title: 'ตั้งค่าผู้ช่วยเฝ้าเตาแยก',
      languageSectionTitle: 'ภาษาหน้าจอและเสียงเตือน (6 ภาษา)',
      languageHint: 'เปลี่ยนข้อความหน้าจอ เสียงเตือน คำสั่งเสียง และชื่อเมนูเริ่มต้นพร้อมกันทั้งหมด',
      missingSystemVoiceHint:
        '⚠️ เบราว์เซอร์นี้ไม่มีเสียงระบบภาษาไทยในตัว แนะนำให้ใส่ Gemini API Key ฟรีด้านล่าง หรือใช้ Microsoft Edge / มือถือ',
      voiceSectionTitle: 'เสียงเตือน & Gemini AI',
      voiceBadgeAi: '✨ เปิดใช้งาน 30 เสียง AI',
      voiceBadgeSystem: '📢 เสียงระบบในตัว',
      noKeyTitle: 'ทำไมตอนนี้ฟังดูเหมือนเสียงหุ่นยนต์?',
      noKeyDesc:
        'เมื่อยังไม่ใส่ Gemini API Key ระบบจะใช้เสียงพูดพื้นฐานของเบราว์เซอร์ สามารถนำ Gemini API Key ฟรีมาวางด้านล่าง (เก็บในเครื่องเท่านั้น) เพื่อปลดล็อกเสียง AI ธรรมชาติ 30 เสียง!',
      hasKeyDesc: (count, voiceText, fromEnv) =>
        `✅ พร้อมใช้งาน ${count} Key${fromEnv ? ' (จาก env)' : ''} (เก็บในเครื่องเท่านั้น) เสียงปัจจุบัน: ${voiceText}`,
      envSuffix: ' (จาก env)',
      apiKeyLabel: 'Google Gemini API Key (ใช้คีย์ฟรีได้ เก็บในเครื่องเท่านั้น)',
      apiKeyPlaceholder: 'AIza... (วางได้หลาย Key คั่นด้วยลูกน้ำหรือขึ้นบรรทัดใหม่)',
      hideKeyAria: 'ซ่อน Key',
      showKeyAria: 'แสดง Key',
      clearKeyAria: 'ล้าง Key',
      liveModelLabel: 'โมเดลเสียง AI (Live API)',
      testConnBtn: '🔌 ทดสอบการเชื่อมต่อ AI',
      testingConnBtn: '⏳ กำลังทดสอบ...',
      switchModelBtn: (model) => `สลับไปใช้ ${model}`,
      switchedModelMsg: (model) => `เปลี่ยนเป็นโมเดลสำรองแล้ว: ${model}`,
      pickVoiceTitle: 'เลือกเสียงเตือน (30 เสียง AI)',
      currentVoiceLabel: (voiceText) => `ปัจจุบัน: ${voiceText}`,
      callerLabel: '👤 คำเรียกผู้ใช้:',
      callerPlaceholder: 'เช่น คุณแม่, คุณตา, คุณยาย',
      noCallerBtn: 'ไม่เรียกชื่อ',
      previewVoiceBtn: '🔊 ทดสอบเสียงกระดิ่ง + เสียงพูด',
      previewingVoiceBtn: '⏳ กำลังโหลดเสียงทดสอบ...',
      volumeTitle: '🔊 ระดับความดังเสียงเตือน',
      volumeDesc: 'ปรับทั้งเสียงกระดิ่งและเสียงพูดเตือน (ขั้นต่ำ 10% เพื่อความปลอดภัย)',
      volumeSliderAria: 'ปรับเปอร์เซ็นต์ความดังเสียงเตือน',
      volumePresets: {
        25: '25% เบา',
        50: '50% กลาง',
        80: '80% ดัง',
        100: '100% สูงสุด',
      },
      presetsSectionTitle: 'ปรับแต่งเมนูและเวลาเริ่มต้น',
      resetPresetsBtn: 'คืนค่าเริ่มต้น',
      minShort: 'นาที',
      safetySectionTitle: 'กฎความปลอดภัยและการเตือน',
      gpsTitle: (meters) => `📍 เตือนเมื่อออกนอกบ้าน (ตรวจซ้ำ ≥ ${meters}m)`,
      gpsDesc: 'บันทึกจุดที่ตั้งเตาเมื่อเริ่ม และเตือนทันทีหากเดินห่างเกินกำหนดหลังตรวจซ้ำ 2.5 วินาที',
      midwayTitle: (mins) => `🔁 เตือนซ้ำเป็นระยะ (ทุก ${mins} นาที)`,
      midwayDesc: 'เสียงเตือนเบาๆ ให้แวะดูไฟและระดับน้ำในหม้อ',
      customIntervalLabel: 'กำหนดระยะห่าง:',
      minutesRangeLabel: 'นาที (1–60)',
      voiceDismissTitle: '🎙️ สั่งหยุดด้วยเสียง ("ปิดแก๊สแล้ว / หยุด")',
      voiceDismissDescSupported: 'มือเปียกก็พูดสั่งว่า "ปิดแก๊สแล้ว" หรือ "เรียบร้อย" เพื่อหยุดเตือนได้ทันที',
      voiceDismissDescUnsupported: 'เบราว์เซอร์นี้ไม่รองรับการฟังเสียงพื้นหลัง (แนะนำ Chrome / Safari)',
      autoDimTitle: '🌙 หน่วงเวลาหรี่จออัตโนมัติ',
      autoDimOff: 'ปิด',
      autoDimSec: (sec) => `${sec} วิ`,
      appearanceSectionTitle: 'ธีมหน้าจอและขนาดตัวอักษร',
      themeLabel: 'โหมดสีหน้าจอ',
      themeDark: '🌙 โหมดมืดถนอมสายตา',
      themeLight: '☀️ โหมดสว่างชัดเจน',
      textSizeLabel: 'ขนาดตัวอักษรหน้าหลัก',
      textSizeLarge: '🅰️ ใหญ่ (แนะนำ)',
      textSizeXLarge: '🔠 ใหญ่พิเศษ',
      doneBtn: '✅ บันทึกและกลับหน้าหลัก',
      customVoice: {
        title: '🎙️ บันทึกเสียงคนในครอบครัว / อัปโหลดไฟล์เสียง',
        badgeCount: (count) => `ตั้งไว้ ${count}/4 รายการ`,
        desc: 'อัดเสียงภาษาถิ่นหรือเสียงคนในบ้าน หรืออัปโหลดไฟล์ MP3 / M4A / WAV (เก็บเฉพาะในเครื่อง ไม่ใช้ Key) ช่องที่ตั้งค่าไว้จะถูกเล่นก่อนเสียง AI เสมอ',
        recordNotSupported: 'เบราว์เซอร์นี้ไม่รองรับการอัดเสียงโดยตรง แต่ยังอัปโหลดไฟล์เสียงได้',
        recordBtn: '🎙️ บันทึก',
        stopRecordBtn: (sec) => `⏹️ หยุด (${sec}s)`,
        uploadBtn: '📁 อัปโหลด',
        previewBtn: '▶️ ฟัง',
        deleteBtn: '🗑️ ลบ',
        statusRecorded: (sec) => `✅ บันทึกแล้ว (${sec} วินาที)`,
        statusUploaded: (name, sec) => `✅ อัปโหลด "${name}" (${sec} วินาที)`,
        statusEmpty: 'ยังไม่ได้ตั้งค่า (ใช้เสียง AI / ระบบ)',
        savedNotice: (slotTitle) => `✅ บันทึกเสียงลงเครื่องสำหรับ "${slotTitle}" แล้ว!`,
        micDeniedError: '⚠️ ไม่ได้รับสิทธิ์ไมโครโฟน โปรดอนุญาตหรือใช้อัปโหลดไฟล์เสียงแทน',
        fileTooLargeError: '⚠️ ไฟล์ใหญ่เกิน 10 MB กรุณาเลือกไฟล์เสียงที่สั้นลง',
        invalidAudioError: '⚠️ ไม่รองรับไฟล์เสียงนี้ กรุณาใช้ MP3, M4A หรือ WAV',
        saveFailedError: '⚠️ บันทึกลงเครื่องไม่สำเร็จ กรุณาตรวจสอบพื้นที่ว่าง',
        slots: {
          timeout: { title: '⏰ หมดเวลาแล้ว', hint: 'ตัวอย่าง: "แม่จ๋า หมดเวลาแล้ว รีบไปปิดแก๊สนะ!"' },
          moved: { title: '📍 เดินออกจากบ้าน', hint: 'ตัวอย่าง: "เดี๋ยวก่อน! เดินออกจากบ้านแต่ยังเปิดเตาไว้อยู่นะ!"' },
          midway: { title: '🔁 เตือนระหว่างทำอาหาร', hint: 'ตัวอย่าง: "แวะดูไฟกับน้ำในหม้อหน่อยนะจ๊ะ"' },
          dismiss: { title: '✅ ตอบกลับเมื่อปิดเตา', hint: 'ตัวอย่าง: "รับทราบค่ะ ปิดเตาเรียบร้อย ระวังหม้อร้อนนะคะ!"' },
        },
      },
    },
    runtime: {
      voiceUnsupported: '🔇 ไม่รองรับการสั่งด้วยเสียง โปรดกดปุ่มสีเขียว',
      voiceListening: '🎙️ กำลังฟัง: พูด "ปิดแก๊สแล้ว" หรือ "หยุด" ได้เลย',
      voiceHeard: (snippet) => `🎙️ ได้ยินว่า: "${snippet}" (พูด "ปิดแก๊สแล้ว")`,
      voiceMicDenied: '🎙️ ไม่ได้รับสิทธิ์ไมค์ โปรดใช้ปุ่มสีเขียว',
      voiceStartFailed: '🎙️ เปิดการฟังเสียงไม่ได้ โปรดใช้ปุ่มสีเขียว',
      voicePaused: '🔇 พักการสั่งด้วยเสียงชั่วคราว (กดขวาเพื่อเปิด)',
      voiceNoKeyMode: '🔔 เปิดโหมดกระดิ่งอบอุ่น + เสียงระบบ (ไม่ใช้ Key)',
      voiceLoading: (voiceLabel) => `⏳ กำลังโหลดเสียง AI "${voiceLabel}"...`,
      voiceLoaded: (voiceLabel) => `🎙️ โหลดเสียง AI "${voiceLabel}" พร้อมแล้ว`,
      voiceLoadingProgress: (voiceLabel, loaded, total) => `🎙️ กำลังโหลดเสียง "${voiceLabel}" (${loaded}/${total})...`,
      voiceNoKeyDouble: '🔔 กระดิ่งอบอุ่น + เสียงระบบทำงานอยู่',
      voiceNoSystemVoice: '🔔 เบราว์เซอร์นี้ไม่มีเสียงระบบภาษาไทย (ใช้กระดิ่งเตือนเท่านั้น แนะนำ Edge หรือ Gemini Key ฟรี)',
      voiceErrorFallback: (hint) => `🔔 เสียง AI ขัดข้อง${hint} สลับไปใช้กระดิ่ง + เสียงระบบ`,
      previewPreparing: '⏳ กำลังเตรียมเสียงกระดิ่งและเสียงพูด...',
      previewAudioBlocked: '⚠️ เบราว์เซอร์บล็อกเสียง โปรดตรวจระดับเสียงหรือปุ่มปิดเสียง',
      previewNoKeyDone: '🔔🔊 ยังไม่ได้ใส่ Key: เล่นเสียงกระดิ่ง + เสียงระบบแล้ว',
      previewNoSystemVoice: '🔔 เล่นเฉพาะกระดิ่ง (เบราว์เซอร์ไม่มีเสียงระบบภาษาไทย ใช้ Edge หรือ Gemini Key ฟรีได้)',
      previewAiFailed: (hint) => `⚠️ เสียง AI ล้มเหลว${hint} เล่นกระดิ่ง + เสียงระบบแทน`,
      previewCachedDone: (voiceLabel) => `🔔🎙️ เล่นกระดิ่ง + เสียงแคช "${voiceLabel}" แล้ว!`,
      previewPlayingDone: (voiceLabel) => `🔔🎙️ กำลังเล่นกระดิ่ง + เสียง AI "${voiceLabel}"!`,
      previewError: '⚠️ ทดสอบเสียงไม่สำเร็จ โปรดตรวจเน็ตหรือระดับเสียง',
      voiceCustomLoaded: '🎙️ โหลดเสียงครอบครัวจากเครื่องพร้อมใช้งาน (เล่นเป็นอันดับแรก)',
      previewCustomDone: '🔔🎙️ เล่นเสียงกระดิ่ง + เสียงครอบครัวของคุณแล้ว!',
      gpsOff: '📍 ปิดเตือน GPS ออกนอกบ้าน (จับเวลาอย่างเดียว)',
      gpsUnsupported: '📍 อุปกรณ์ไม่รองรับ GPS (จับเวลาอย่างเดียว)',
      gpsAcquiring: '📍 กำลังค้นหาพิกัด GPS ครัว...',
      gpsPermissionDenied: '📍 ไม่ได้รับสิทธิ์พิกัด ใช้การนับเวลาอย่างเดียว',
      gpsWeakSignal: '📍 สัญญาณ GPS อ่อน ยังคงนับเวลาต่อและค้นหาสัญญาณ',
      gpsLocked: (acc, threshold) => `ล็อกพิกัดครัวแล้ว (±${acc}m · เตือนเมื่อห่าง ≥ ${threshold}m)`,
      gpsCoarse: (acc) => `พิกัดยังไม่ละเอียด (±${acc}m) กำลังค้นหา GPS ต่อ...`,
      gpsSuspectMove: (dist) => `🔍 พบการเคลื่อนที่ ~${dist}m กำลังตรวจซ้ำใน 2.5 วิ...`,
      gpsVerifyWeak: (threshold) => `ล็อกพิกัดครัว (≥ ${threshold}m; ข้ามการเช็กซ้ำเพราะสัญญาณอ่อน)`,
      gpsConfirmedMoved: (dist) => `🚨 ยืนยันว่าเคลื่อนที่ห่าง ${dist} เมตร!`,
      gpsDriftCleared: (threshold) => `สัญญาณ GPS ปกติ (เตือนเมื่อห่าง ≥ ${threshold}m)`,
      gpsGuardActive: (dist, threshold) => `GPS ทำงานอยู่ (${dist}m / เกณฑ์ ${threshold}m)`,
      dismissedByVoice: (spoken) => `✅ หยุดเตือนด้วยเสียง ("${spoken}") — ระวังหม้อร้อนนะคะ!`,
      dismissedByButton: '✅ ยืนยันปิดแก๊สแล้ว ปลอดภัยเรียบร้อย!',
      liveNeedKey: '⚠️ กรุณาวาง Gemini API Key ก่อนทดสอบ',
      liveSuccess: (keyTag, model) => `✅ เชื่อมต่อสำเร็จ! (${keyTag}${model})`,
      liveFallbackFound: (model, reason, keyTag, fallback) => `${model} ไม่พร้อม (${reason}) ใช้ ${keyTag}${fallback} สำเร็จ`,
      liveAllFailed: (model, count, reason) => `${model} ล้มเหลวกับทั้ง ${count} Key: ${reason}`,
      liveTimeout: 'หมดเวลาการเชื่อมต่อ',
      liveInitFailed: 'เริ่มต้นระบบไม่สำเร็จ',
      liveWsClosed: (code) => `ปิดการเชื่อมต่อ WebSocket (${code})`,
    },
    voicePrompts: {
      systemInstruction:
        'คุณคือผู้ช่วยดูแลความปลอดภัยในครัวที่อบอุ่นและใส่ใจ อ่านข้อความภาษาไทยอย่างเป็นธรรมชาติและนุ่มนวล โดยไม่ต้องเติมคำเกริ่นนำ',
      readPrompt: (text) => `โปรดอ่านประโยคภาษาไทยต่อไปนี้อย่างเป็นธรรมชาติและอบอุ่น (ไม่ต้องเกริ่น):\n"${text}"`,
      ttsPrompt: (text) => `อ่านภาษาไทยอย่างชัดเจนและอบอุ่น: ${text}`,
      timeoutScript: (greeting, taskLabel) =>
        `${greeting}ขอแจ้งเตือนค่ะ ${taskLabel} ครบกำหนดเวลาแล้ว โปรดรีบไปตรวจดูและปิดแก๊สทันทีนะคะ!`,
      movedScript: (greeting) =>
        `${greeting}แจ้งเตือนฉุกเฉินค่ะ! ตรวจพบว่าคุณเดินออกจากบ้านขณะยังเปิดเตาอยู่ รีบกลับไปดูในครัวทันทีนะคะ!`,
      movedAlarmText: (greeting, meters) =>
        `${greeting}แจ้งเตือนฉุกเฉิน! คุณเดินห่างจากบ้านประมาณ ${meters} เมตร โปรดรีบตรวจสอบเตาในครัวทันที!`,
      timeoutAlarmText: (greeting, taskLabel) =>
        `${greeting}ขอแจ้งเตือน! ถึงเวลาสำหรับ ${taskLabel} แล้ว โปรดตรวจดูให้แน่ใจว่าปิดแก๊สเรียบร้อย!`,
      midwayScript: (greeting, taskLabel) =>
        `${greeting}เตือนเบาๆ ค่ะ ${taskLabel} ยังต้มอยู่ อย่าลืมแวะดูไฟและระดับน้ำด้วยนะคะ`,
      midwayFallbackText: (greeting, taskLabel, mins) =>
        `${greeting}${taskLabel} ทำงานมา ${mins} นาทีแล้ว อย่าลืมตรวจดูเตานะคะ`,
      dismissScript: (greeting) => `${greeting}เรียบร้อยค่ะ ปิดการเฝ้าเตาให้แล้ว ระวังหม้อร้อนด้วยนะคะ!`,
      previewScript: (greeting) =>
        `${greeting}สวัสดีค่ะ ดิฉันจะช่วยเฝ้าเตาเป็นเพื่อนและคอยเตือนด้วยเสียงนี้อย่างอบอุ่นเมื่อครบเวลาค่ะ!`,
    },
  },

  id: {
    defaultAppName: 'Penjaga Kompor',
    presets: {
      soup: 'Sup / Panaskan',
      stew: 'Semur / Rebus',
      boil: 'Masak Air',
      fry: 'Goreng / Tumis',
    },
    distanceOptions: {
      50: { label: '🎯 50m Sensitif', desc: 'Peringatan segera saat keluar rumah' },
      80: { label: '🏠 80m Standar', desc: 'Cegah error GPS apartemen' },
      150: { label: '🛡️ 150m Stabil', desc: 'Untuk sinyal GPS lemah' },
    },
    voicePicker: {
      featured: '🌟 Pilihan',
      all: (count) => `Semua (${count})`,
      female: (count) => `👩 Wanita (${count})`,
      male: (count) => `👨 Pria (${count})`,
      genderFemale: 'Wanita',
      genderMale: 'Pria',
    },
    home: {
      subtitle: 'Penjaga Kompor・6 Bahasa・Rekaman Keluarga・GPS',
      settingsBtn: 'Pengaturan',
      settingsBtnAria: 'Buka pengaturan keluarga dan sistem',
      safetyShort: '⚠️ Proyek uji coba independen (tidak terafiliasi dengan Google/pihak ketiga). Tetap gunakan timer fisik & katup pengaman gas.',
      step1Title: '1. Pilih menu masakan',
      selectedBadge: (mins) => `✓ ${mins} mnt`,
      minutesUnit: 'menit',
      step2Title: 'Atur waktu memasak',
      minusOneMin: '- 1 mnt',
      minusOneMinAria: 'Kurangi 1 menit',
      plusOneMin: '+ 1 mnt',
      plusOneMinAria: 'Tambah 1 menit',
      presetMinLabel: (mins) => `${mins} mnt`,
      startTitle: 'Mulai Jaga Kompor',
      startCountdown: (mins) => `🔥 Hitung mundur ${mins} mnt`,
      previewLoading: '⏳ Memuat suara...',
      previewBtn: '🔊 Tes Suara Pengingat',
      voiceSystemTag: 'Suara Sistem',
      voiceCustomTag: '🎙️ Suara Rekaman Keluarga',
      keepScreenTipPrefix: '💡 Jangan ',
      keepScreenTipStrong: 'kunci layar HP',
      keepScreenTipSuffix: ' (layar otomatis redup hemat daya)',
      runningBadge: (icon, label) => `${icon} ${label} · Dijaga`,
      elapsedLabel: (time) => `Berjalan ${time}`,
      remainingLabel: 'Sisa Waktu',
      pauseVoice: 'Jeda Suara',
      resumeVoice: 'Aktifkan Suara',
      gpsOffNotice: (meters) => `📍 Deteksi keluar rumah mati (atur ≥ ${meters}m di Pengaturan)`,
      stopBtn: '✅ Kompor Sudah Mati (Hentikan)',
      extend5Btn: '⏱️ + 5 menit',
      dimBtn: '🌙 Redupkan Layar',
      flameActiveLabel: 'NYALA',
      guideBtn: 'Panduan Bergambar',
      guideBtnAria: 'Buka panduan penggunaan bergambar',
    },
    guide: {
      title: 'Panduan Penggunaan Bergambar',
      subtitle: 'Dirancang ramah lansia & keluarga — jaga kompor dalam 3 langkah mudah',
      closeAria: 'Tutup panduan',
      closeBtn: 'Mengerti, Mulai Gunakan',
      steps: [
        {
          badge: 'Panduan 1',
          title: '3 Langkah Mudah Memulai',
          summary: 'Tombol besar agar mudah ditekan tanpa salah sentuh:',
          bullets: [
            'Langkah 1: Pilih jenis masakan (Sup/Panaskan, Semur, Masak Air, Goreng/Tumis).',
            'Langkah 2: Atur waktu dengan "- 1 mnt / + 1 mnt" atau tombol cepat (1–180 menit).',
            'Langkah 3: Tekan tombol oranye besar "Mulai Jaga Kompor" untuk menyalakan animasi api.',
          ],
          tip: 'Tips: Tekan "🔊 Tes Suara Pengingat" untuk memastikan volume ponsel terdengar jelas.',
        },
        {
          badge: 'Panduan 2',
          title: 'Animasi Api Kompor & Layar Redup ~30%',
          summary: 'Saat aktif, animasi api kompor menandakan masakan sedang dijaga:',
          bullets: [
            'Mode "🌙 Redupkan Layar" otomatis menurunkan kecerahan ke ~30% agar hemat baterai.',
            'Jangan tekan tombol daya untuk mengunci layar agar timer & GPS tetap berjalan.',
            'Ketuk layar di mana saja untuk mengembalikan kecerahan penuh.',
          ],
        },
        {
          badge: 'Panduan 3',
          title: 'Nada + Suara Pengingat & Matikan Pakai Suara',
          summary: 'Alarm berbunyi berulang hingga Anda konfirmasi kompor mati:',
          bullets: [
            'Memainkan nada bel lalu membacakan pesan suara secara penuh tanpa terpotong.',
            'Setelah mematikan kompor, tekan tombol hijau "✅ Kompor Sudah Mati".',
            'Saat tangan basah, cukup ucapkan "Kompor mati" atau "Matikan alarm" untuk menghentikan.',
          ],
        },
        {
          badge: 'Panduan 4',
          title: 'Alarm GPS Saat Keluar Rumah',
          summary: 'Mencegah lupa mematikan kompor saat keluar membawa ponsel:',
          bullets: [
            'Mencatat titik GPS dapur saat penjagaan dimulai.',
            'Jika menjauh melebihi jarak (standar 80m, opsi 50m/150m), sistem memverifikasi ulang 2,5 detik lalu membunyikan alarm darurat.',
          ],
        },
        {
          badge: 'Panduan 5',
          title: '🎙️ Rekam Suara Keluarga & Unggah Audio',
          summary: 'Siapkan rekaman suara keluarga atau bahasa daerah di "⚙️ Pengaturan" (tanpa API Key):',
          bullets: [
            'Tersedia 4 slot khusus (Waktu Habis, Keluar Rumah, Cek Tengah Masak, Balasan Matikan Kompor).',
            'Ketuk "🎙️ Rekam" (maks 30 dtk) atau "📁 Unggah Audio" untuk MP3 / M4A / WAV (maks 10 MB).',
            'Disimpan lokal di IndexedDB dan diputar paling utama; slot kosong memakai suara AI/sistem.',
          ],
        },
        {
          badge: 'Panduan 6',
          title: '🔊 Kontrol Volume Pengingat & Tes Suara',
          summary: 'Sesuaikan kenyaringan suara dengan suasana dapur:',
          bullets: [
            'Di "⚙️ Pengaturan", geser slider 10%–100% atau pilih preset (25% / 50% / 80% / 100%).',
            'Batas minimal 10% menjaga agar tidak bisu dan mengatur nada bel, AI, suara sistem, dan rekaman sekaligus.',
            'Tekan tombol tes di bawahnya untuk langsung mendengar volume terbaru.',
          ],
        },
        {
          badge: 'Panduan 7',
          title: '⚙️ Pengaturan Keluarga: 6 Bahasa & Privasi Lokal',
          summary: 'Ketuk "⚙️ Pengaturan" di kanan atas untuk setelan lengkap:',
          bullets: [
            'Mendukung 6 bahasa (Tionghoa Tradisional, Indonesia, Vietnam, Filipino, Inggris, Thailand) secara sinkron.',
            'Bisa langsung memakai suara sistem, atau tempel Gemini API Key gratis untuk 30 suara AI alami.',
            'API Key & preferensi hanya disimpan di browser lokal Anda, tidak pernah dikirim ke server.',
          ],
        },
        {
          badge: 'Panduan 8',
          title: '📱 Tambah ke Layar Utama HP (Tanpa Unduh App)',
          summary: 'Buka satu ketukan seperti aplikasi asli:',
          bullets: [
            'iPhone (Safari): Ketuk ikon Bagikan (↑) → "Tambah ke Layar Utama".',
            'Android (Chrome): Ketuk menu (⋮) → "Tambahkan ke layar utama" atau "Instal aplikasi".',
          ],
        },
      ],
      safetyTitle: '⚠️ Peringatan Keamanan (Alat Bantu)',
      safetyBody:
        'Proyek uji coba independen (tidak berafiliasi dengan Google atau pihak ketiga). Mengunci layar atau penghemat baterai HP dapat menghentikan timer/GPS. Tetap gunakan pengaman kompor fisik & timer dapur.',
    },
    dimOverlay: {
      ariaWake: 'Layar diredupkan untuk hemat baterai. Ketuk di mana saja untuk menyalakan.',
      statusLabel: (taskLabel) => `🔥 ${taskLabel} · Dijaga`,
      subtitle: '🌙 Kecerahan ~30% (timer & GPS aktif, jangan kunci layar)',
      wakeHint: 'Ketuk layar di mana saja untuk kecerahan normal',
    },
    alarm: {
      dialogAria: 'Peringatan Darurat Kompor',
      movedTitle: (meters) => `Terdeteksi Keluar Rumah (~${meters}m)!`,
      timeoutTitle: 'Waktu Habis! Segera Matikan Kompor!',
      movedBody: (taskLabel) => `Penjagaan "${taskLabel}" belum dimatikan. Segera periksa kompor atau kembali sekarang!`,
      timeoutBody: (taskLabel, elapsed) => `"${taskLabel}" sudah dimasak selama ${elapsed}. Konfirmasi kompor mati untuk hentikan alarm!`,
      stopBtn: '✅ Kompor Sudah Mati (Hentikan)',
      voiceReadyFallback: '🎙️ Katakan "Kompor mati" atau "Matikan alarm" kapan saja',
      extendBtn: '⏱️ Masih di dapur — tambah 5 menit',
    },
    settings: {
      backBtn: 'Kembali',
      title: 'Pengaturan Keluarga & Sistem',
      languageSectionTitle: 'Bahasa Aplikasi & Suara',
      languageHint: 'Mengubah teks layar, suara pengingat, kata kunci suara, dan nama menu bawaan.',
      missingSystemVoiceHint:
        '⚠️ Browser ini belum memiliki paket suara bawaan untuk bahasa ini. Tempelkan Gemini API Key gratis di bawah atau gunakan Microsoft Edge / HP.',
      voiceSectionTitle: 'Suara Pengingat & Gemini AI',
      voiceBadgeAi: '✨ 30 Suara AI Aktif',
      voiceBadgeSystem: '📢 Suara Sistem Bawaan',
      noKeyTitle: 'Mengapa suara terdengar seperti robot?',
      noKeyDesc:
        'Tanpa Gemini API Key, aplikasi memakai suara bawaan browser. Tempelkan Gemini API Key gratis/berbayar di bawah (disimpan lokal di HP Anda saja—tidak pernah dikirim keluar) untuk mengaktifkan 30 suara manusia AI!',
      hasKeyDesc: (count, voiceText, fromEnv) =>
        `✅ ${count} Key siap${fromEnv ? ' (dari env)' : ''} (lokal saja). Suara aktif: ${voiceText}`,
      envSuffix: ' (dari env)',
      apiKeyLabel: 'Google Gemini API Key (bisa pakai Key gratis, simpan lokal saja)',
      apiKeyPlaceholder: 'AIza... (bisa tempel banyak Key dipisah koma/baris baru)',
      hideKeyAria: 'Sembunyikan Key',
      showKeyAria: 'Tampilkan Key',
      clearKeyAria: 'Hapus Key',
      liveModelLabel: 'Model Suara AI (Live API)',
      testConnBtn: '🔌 Tes Koneksi Suara AI',
      testingConnBtn: '⏳ Menguji koneksi...',
      switchModelBtn: (model) => `Pakai ${model}`,
      switchedModelMsg: (model) => `Beralih ke model cadangan: ${model}`,
      pickVoiceTitle: 'Pilih Suara Pengingat (30 Suara AI)',
      currentVoiceLabel: (voiceText) => `Aktif: ${voiceText}`,
      callerLabel: '👤 Panggilan:',
      callerPlaceholder: 'cth: Ibu, Nenek, Bapak',
      noCallerBtn: 'Tanpa nama',
      previewVoiceBtn: '🔊 Tes Nada & Suara Sekarang',
      previewingVoiceBtn: '⏳ Memuat suara tes...',
      volumeTitle: '🔊 Volume Pengingat',
      volumeDesc: 'Mengatur kenyaringan nada dan suara pengingat (minimal 10% demi keamanan)',
      volumeSliderAria: 'Atur persentase volume pengingat',
      volumePresets: {
        25: '25% Pelan',
        50: '50% Sedang',
        80: '80% Keras',
        100: '100% Maks',
      },
      presetsSectionTitle: 'Ubah Menu Masakan',
      resetPresetsBtn: 'Reset Bawaan',
      minShort: 'mnt',
      safetySectionTitle: 'Aturan Keamanan',
      gpsTitle: (meters) => `📍 Peringatan Keluar Rumah (≥ ${meters}m terverifikasi)`,
      gpsDesc: 'Mencatat lokasi kompor saat mulai; berbunyi jika menjauh dan terkonfirmasi 2,5 detik kemudian.',
      midwayTitle: (mins) => `🔁 Pengingat Berkala (tiap ${mins} menit)`,
      midwayDesc: 'Mengingatkan dengan lembut untuk mengecek api dan air masakan.',
      customIntervalLabel: 'Interval khusus:',
      minutesRangeLabel: 'menit (1–60)',
      voiceDismissTitle: '🎙️ Hentikan via Suara ("Kompor mati / Matikan alarm")',
      voiceDismissDescSupported: 'Ucapkan "Kompor mati" atau "Matikan alarm" tanpa menyentuh layar.',
      voiceDismissDescUnsupported: 'Browser ini tidak mendukung pengenalan suara (gunakan Chrome/Safari).',
      autoDimTitle: '🌙 Waktu Tunda Redup Otomatis',
      autoDimOff: 'Mati',
      autoDimSec: (sec) => `${sec} dtk`,
      appearanceSectionTitle: 'Tampilan & Ukuran Huruf Lansia',
      themeLabel: 'Tema Layar',
      themeDark: '🌙 Mode Gelap',
      themeLight: '☀️ Mode Terang',
      textSizeLabel: 'Ukuran Teks Utama',
      textSizeLarge: '🅰️ Besar (Standar)',
      textSizeXLarge: '🔠 Sangat Besar',
      doneBtn: '✅ Selesai & Kembali',
      customVoice: {
        title: '🎙️ Rekam Suara Keluarga / Unggah Audio',
        badgeCount: (count) => `${count}/4 terpasang`,
        desc: 'Rekam suara bahasa daerah/keluarga atau unggah MP3 / M4A / WAV (disimpan lokal, tanpa API Key). Slot yang diisi diputar paling utama; lainnya pakai suara AI/sistem.',
        recordNotSupported: 'Browser ini tidak mendukung rekam langsung, silakan unggah file audio.',
        recordBtn: '🎙️ Rekam',
        stopRecordBtn: (sec) => `⏹️ Berhenti (${sec}s)`,
        uploadBtn: '📁 Unggah Audio',
        previewBtn: '▶️ Putar',
        deleteBtn: '🗑️ Hapus',
        statusRecorded: (sec) => `✅ Direkam (${sec} dtk)`,
        statusUploaded: (name, sec) => `✅ Diunggah "${name}" (${sec} dtk)`,
        statusEmpty: 'Belum diisi (pakai suara AI / Sistem)',
        savedNotice: (slotTitle) => `✅ Suara lokal untuk "${slotTitle}" disimpan!`,
        micDeniedError: '⚠️ Izin mikrofon ditolak. Aktifkan izin atau unggah file audio.',
        fileTooLargeError: '⚠️ File lebih dari 10 MB. Pilih klip audio yang lebih pendek.',
        invalidAudioError: '⚠️ Format audio tidak terbaca. Gunakan MP3, M4A, atau WAV.',
        saveFailedError: '⚠️ Gagal menyimpan ke perangkat. Periksa ruang penyimpanan.',
        slots: {
          timeout: { title: '⏰ Waktu Habis', hint: 'Contoh: "Bu, waktunya habis, matikan kompor sekarang!"' },
          moved: { title: '📍 Keluar Rumah', hint: 'Contoh: "Awas, Anda keluar rumah tapi kompor masih nyala!"' },
          midway: { title: '🔁 Cek Tengah Masak', hint: 'Contoh: "Jangan lupa cek api dan air masakannya ya."' },
          dismiss: { title: '✅ Balasan Matikan Kompor', hint: 'Contoh: "Baik, kompor sudah mati. Hati-hati panci panas!"' },
        },
      },
    },
    runtime: {
      voiceUnsupported: '🔇 Pengenalan suara tidak didukung; gunakan tombol hijau.',
      voiceListening: '🎙️ Siap mendengar: katakan "Kompor mati" atau "Matikan alarm"',
      voiceHeard: (snippet) => `🎙️ Terdengar: "${snippet}" (katakan "Kompor mati")`,
      voiceMicDenied: '🎙️ Izin mikrofon ditolak; gunakan tombol hijau.',
      voiceStartFailed: '🎙️ Gagal memulai suara; gunakan tombol hijau.',
      voicePaused: '🔇 Kontrol suara dijeda (ketuk tombol kanan untuk aktifkan)',
      voiceNoKeyMode: '🔔 Nada kereta 3x + Suara Sistem aktif (tanpa Key)',
      voiceLoading: (voiceLabel) => `⏳ Memuat suara AI "${voiceLabel}"...`,
      voiceLoaded: (voiceLabel) => `🎙️ Suara AI "${voiceLabel}" siap`,
      voiceLoadingProgress: (voiceLabel, loaded, total) => `🎙️ Memuat suara AI "${voiceLabel}" (${loaded}/${total})...`,
      voiceNoKeyDouble: '🔔 Nada 3x + Suara Sistem aktif',
      voiceNoSystemVoice: '🔔 Paket suara sistem untuk bahasa ini tidak tersedia (hanya nada aktif; pakai Edge atau Gemini Key gratis)',
      voiceErrorFallback: (hint) => `🔔 Suara AI bermasalah${hint}; beralih ke suara sistem`,
      previewPreparing: '⏳ Menyiapkan tes nada & suara...',
      previewAudioBlocked: '⚠️ Audio diblokir browser. Periksa volume HP.',
      previewNoKeyDone: '🔔🔊 Tanpa API Key: memutar nada + suara sistem (isi Key gratis di Pengaturan untuk suara AI)',
      previewNoSystemVoice:
        '🔔 Hanya memutar nada: browser ini tidak memiliki suara sistem untuk bahasa ini (pakai Microsoft Edge atau Gemini API Key gratis).',
      previewAiFailed: (hint) => `⚠️ Suara AI gagal${hint}; memutar suara sistem`,
      previewCachedDone: (voiceLabel) => `🔔🎙️ Memutar nada + cache lokal "${voiceLabel}"!`,
      previewPlayingDone: (voiceLabel) => `🔔🎙️ Memutar nada + suara AI "${voiceLabel}"!`,
      previewError: '⚠️ Tes suara gagal. Periksa jaringan atau volume.',
      voiceCustomLoaded: '🎙️ Suara rekaman/unggahan keluarga siap (prioritas lokal)',
      previewCustomDone: '🔔🎙️ Memainkan nada + suara rekaman keluarga Anda!',
      gpsOff: '📍 Deteksi keluar rumah dimatikan (hanya timer)',
      gpsUnsupported: '📍 GPS tidak didukung perangkat ini (hanya timer)',
      gpsAcquiring: '📍 Mengunci koordinat GPS awal...',
      gpsPermissionDenied: '📍 Izin lokasi ditolak (penjagaan timer tetap aktif)',
      gpsWeakSignal: '📍 Sinyal GPS lemah; mencoba ulang sementara timer berjalan',
      gpsLocked: (acc, threshold) => `GPS terkunci (±${acc}m · alarm jika menjauh ≥ ${threshold}m)`,
      gpsCoarse: (acc) => `Akurasi GPS kasar (±${acc}m); menunggu sinyal lebih akurat`,
      gpsSuspectMove: (dist) => `🔍 Terdeteksi pindah ~${dist}m, verifikasi dalam 2,5 dtk...`,
      gpsVerifyWeak: (threshold) => `GPS terkunci (≥ ${threshold}m · sinyal verifikasi lemah dilewati)`,
      gpsConfirmedMoved: (dist) => `🚨 Terkonfirmasi menjauh ${dist} meter!`,
      gpsDriftCleared: (threshold) => `Sinyal GPS stabil; penjagaan aktif (≥ ${threshold}m)`,
      gpsGuardActive: (dist, threshold) => `📍 Jarak ~${dist}m dari kompor (batas ${threshold}m)`,
      dismissedByVoice: (spoken) => `✅ Terdengar "${spoken || 'kompor mati'}". Penjagaan dimatikan—hati-hati panci panas!`,
      dismissedByButton: '✅ Kompor dikonfirmasi mati. Penjagaan selesai dengan aman!',
      liveNeedKey: 'Masukkan Gemini API Key terlebih dahulu',
      liveSuccess: (keyTag, model) => `Koneksi Live API berhasil! ${keyTag}(${model})`,
      liveFallbackFound: (model, reason, keyTag, fallback) =>
        `${model} gagal (${reason}); cadangan ${keyTag}${fallback} berfungsi.`,
      liveAllFailed: (model, count, reason) => `Live API (${model}) gagal pada ${count} Key: ${reason}`,
      liveTimeout: 'Waktu koneksi habis',
      liveInitFailed: 'Inisialisasi gagal',
      liveWsClosed: (code) => `WebSocket tertutup (Code ${code})`,
    },
    voicePrompts: {
      systemInstruction:
        'Anda adalah asisten keamanan dapur yang ramah dan penuh perhatian. Bacakan teks di dalam tanda kutip apa adanya dalam bahasa Indonesia yang alami dan hangat tanpa kata tambahan.',
      readPrompt: (text) => `Bacakan kalimat berikut dengan nada ramah dan alami dalam bahasa Indonesia, tanpa kata pembuka:\n"${text}"`,
      ttsPrompt: (text) => `Bacakan dengan hangat dan jelas dalam bahasa Indonesia: ${text}`,
      timeoutScript: (greeting, taskLabel) =>
        `${greeting}Pengingat! Waktu untuk ${taskLabel} sudah habis. Segera periksa dan matikan kompor sekarang!`,
      movedScript: (greeting) =>
        `${greeting}Peringatan darurat! Anda terdeteksi menjauh dari dapur. Segera periksa kompor atau kembali sekarang!`,
      movedAlarmText: (greeting, meters) =>
        `${greeting}Peringatan darurat! Anda menjauh sekitar ${meters} meter. Segera periksa kompor di rumah!`,
      timeoutAlarmText: (greeting, taskLabel) =>
        `${greeting}Pengingat! Waktu ${taskLabel} sudah selesai. Pastikan kompor sudah dimatikan!`,
      midwayScript: (greeting, taskLabel) =>
        `${greeting}Pengingat ringan: ${taskLabel} masih dimasak. Jangan lupa cek api dan airnya ya.`,
      midwayFallbackText: (greeting, taskLabel, mins) =>
        `${greeting}${taskLabel} sudah berjalan ${mins} menit. Jangan lupa cek kompor ya.`,
      dismissScript: (greeting) => `${greeting}Baik, penjagaan kompor dimatikan. Hati-hati memegang panci panas ya!`,
      previewScript: (greeting) =>
        `${greeting}Halo! Saya siap membantu menjaga kompor dan mengingatkan Anda dengan suara ini saat waktunya tiba!`,
    },
  },

  vi: {
    defaultAppName: 'Canh Bếp An Toàn',
    presets: {
      soup: 'Nấu canh / Hâm',
      stew: 'Kho / Ninh hầm',
      boil: 'Đun nước sôi',
      fry: 'Chiên / Xào',
    },
    distanceOptions: {
      50: { label: '🎯 50m Nhạy cao', desc: 'Báo ngay khi vừa ra khỏi cửa' },
      80: { label: '🏠 80m Chuẩn', desc: 'Chống nhiễu GPS chung cư' },
      150: { label: '🛡️ 150m Ổn định', desc: 'Dùng khi sóng GPS yếu' },
    },
    voicePicker: {
      featured: '🌟 Đề xuất',
      all: (count) => `Tất cả (${count})`,
      female: (count) => `👩 Giọng nữ (${count})`,
      male: (count) => `👨 Giọng nam (${count})`,
      genderFemale: 'Nữ',
      genderMale: 'Nam',
    },
    home: {
      subtitle: 'Canh Bếp An Toàn・6 ngôn ngữ・Giọng gia đình・GPS',
      settingsBtn: 'Cài đặt',
      settingsBtnAria: 'Mở cài đặt gia đình và hệ thống',
      safetyShort: '⚠️ Dự án thử nghiệm độc lập (không liên kết Google hay bên thứ ba). Luôn kết hợp van an toàn ga & hẹn giờ vật lý.',
      step1Title: '1. Chọn món đang nấu',
      selectedBadge: (mins) => `✓ ${mins} phút`,
      minutesUnit: 'phút',
      step2Title: 'Điều chỉnh thời gian nấu',
      minusOneMin: '- 1 phút',
      minusOneMinAria: 'Giảm 1 phút',
      plusOneMin: '+ 1 phút',
      plusOneMinAria: 'Tăng 1 phút',
      presetMinLabel: (mins) => `${mins} phút`,
      startTitle: 'Bắt đầu trông bếp',
      startCountdown: (mins) => `🔥 Đếm ngược ${mins} phút`,
      previewLoading: '⏳ Đang tải âm thanh...',
      previewBtn: '🔊 Nghe thử âm báo',
      voiceSystemTag: 'Giọng hệ thống',
      voiceCustomTag: '🎙️ Giọng người nhà tự ghi',
      keepScreenTipPrefix: '💡 Vui lòng ',
      keepScreenTipStrong: 'không khóa màn hình',
      keepScreenTipSuffix: ' (tự giảm sáng tiết kiệm pin)',
      runningBadge: (icon, label) => `${icon} ${label} · Đang trông`,
      elapsedLabel: (time) => `Đã nấu ${time}`,
      remainingLabel: 'Thời gian còn lại',
      pauseVoice: 'Tạm dừng thoại',
      resumeVoice: 'Bật giọng nói',
      gpsOffNotice: (meters) => `📍 Đã tắt GPS rời nhà (bật ≥ ${meters}m trong Cài đặt)`,
      stopBtn: '✅ Đã tắt bếp (Dừng báo)',
      extend5Btn: '⏱️ + 5 phút',
      dimBtn: '🌙 Giảm sáng màn hình',
      flameActiveLabel: 'ĐANG BẬT',
      guideBtn: 'Hướng dẫn bằng hình',
      guideBtnAria: 'Mở hướng dẫn sử dụng có hình minh họa',
    },
    guide: {
      title: 'Hướng Dẫn Sử Dụng Chi Tiết',
      subtitle: 'Thiết kế thân thiện cho người lớn tuổi & gia đình với 3 bước đơn giản',
      closeAria: 'Đóng hướng dẫn',
      closeBtn: 'Đã hiểu, Bắt đầu dùng',
      steps: [
        {
          badge: 'Hình 1',
          title: '3 Bước Bắt Đầu Trông Bếp',
          summary: 'Nút bấm lớn rõ ràng, tránh chạm nhầm:',
          bullets: [
            'Bước 1: Chọn món đang nấu (Nấu canh, Kho/Ninh, Đun nước sôi, Chiên/Xào).',
            'Bước 2: Chỉnh phút bằng nút "- 1 phút / + 1 phút" hoặc nút chọn nhanh (1–180 phút).',
            'Bước 3: Bấm nút cam lớn "Bắt đầu trông bếp" để bật hoạt ảnh ngọn lửa và đếm ngược.',
          ],
          tip: 'Mẹo: Bấm "🔊 Nghe thử âm báo" trước để kiểm tra âm lượng điện thoại.',
        },
        {
          badge: 'Hình 2',
          title: 'Ngọn Lửa Bếp Ga & Giảm Sáng ~30%',
          summary: 'Khi đang đếm ngược, bếp lửa hiển thị trực quan trạng thái đun nấu:',
          bullets: [
            'Chế độ "🌙 Giảm sáng màn hình" hạ độ sáng còn ~30% giúp dịu mắt và tiết kiệm pin.',
            'Vui lòng không bấm nút nguồn khóa màn hình để trình duyệt không tạm dừng hẹn giờ.',
            'Chạm nhẹ vào bất kỳ đâu trên màn hình tối để bật sáng trở lại ngay lập tức.',
          ],
        },
        {
          badge: 'Hình 3',
          title: 'Chuông + Giọng Nói & Tắt Bằng Lời Nói',
          summary: 'Hệ thống nhắc liên tục đến khi bạn xác nhận đã tắt bếp:',
          bullets: [
            'Phát chuông ngũ cung êm dịu rồi đọc trọn vẹn lời nhắc trước khi lặp lại chu kỳ mới.',
            'Khi đã tắt bếp, bấm nút xanh "✅ Đã tắt bếp (Dừng báo)".',
            'Nếu tay đang ướt, hãy nói trực tiếp "Đã tắt bếp" hoặc "Tắt báo" để dừng tự động.',
          ],
        },
        {
          badge: 'Hình 4',
          title: 'Cảnh Báo GPS Khi Đi Khỏi Nhà',
          summary: 'Tránh trường hợp ra khỏi nhà mà quên bếp vẫn đang bật:',
          bullets: [
            'Lưu tọa độ GPS tại bếp khi bạn nhấn bắt đầu trông bếp.',
            'Nếu mang điện thoại đi xa hơn mức cài đặt (mặc định 80m; chọn 50m/150m), máy sẽ kiểm tra lại sau 2,5 giây rồi phát báo động khẩn cấp.',
          ],
        },
        {
          badge: 'Hình 5',
          title: '🎙️ Ghi Âm Giọng Người Nhà & Tải File Âm Thanh',
          summary: 'Chuẩn bị giọng nói thân quen hoặc tiếng địa phương trong "⚙️ Cài đặt" (không cần API Key):',
          bullets: [
            'Có 4 mục riêng biệt (Hết giờ, Đi khỏi nhà, Nhắc giữa chừng, Đáp khi tắt bếp).',
            'Bấm "🎙️ Ghi âm" (tối đa 30 giây) hoặc "📁 Tải file lên" cho MP3 / M4A / WAV (tối đa 10 MB).',
            'Lưu cục bộ trong IndexedDB và ưu tiên phát trước; mục chưa cài sẽ dùng giọng AI hoặc hệ thống.',
          ],
        },
        {
          badge: 'Hình 6',
          title: '🔊 Điều Chỉnh Âm Lượng & Nghe Thử Ngay',
          summary: 'Tùy chỉnh độ lớn âm báo phù hợp không gian bếp và thính giác:',
          bullets: [
            'Trong "⚙️ Cài đặt", kéo thanh trượt 10%–100% hoặc chọn nhanh (25% / 50% / 80% / 100%).',
            'Giới hạn tối thiểu 10% tránh tắt tiếng nhầm, đồng bộ cho cả chuông, giọng AI, hệ thống và bản ghi.',
            'Bấm nút nghe thử ngay bên dưới để kiểm tra âm lượng thực tế.',
          ],
        },
        {
          badge: 'Hình 7',
          title: '⚙️ Cài Đặt Gia Đình: 6 Ngôn Ngữ & Bảo Mật Cục Bộ',
          summary: 'Bấm "⚙️ Cài đặt" ở góc trên bên phải để người thân tùy chỉnh:',
          bullets: [
            'Hỗ trợ đồng bộ 6 ngôn ngữ: Trung Phồn thể, Indonesia, Tiếng Việt, Filipino, Anh và Thái.',
            'Dùng ngay giọng hệ thống hoặc dán Gemini API Key miễn phí để mở 30 giọng AI tự nhiên.',
            'API Key và cài đặt chỉ lưu cục bộ trên trình duyệt của bạn, tuyệt đối không gửi lên máy chủ.',
          ],
        },
        {
          badge: 'Hình 8',
          title: '📱 Thêm Vào Màn Hình Chính Điện Thoại',
          summary: 'Mở nhanh một chạm như ứng dụng mà không cần tải qua App Store:',
          bullets: [
            'iPhone (Safari): Bấm biểu tượng Chia sẻ (↑) → "Thêm vào MH chính".',
            'Android (Chrome): Bấm menu (⋮) → "Thêm vào Màn hình chính" hoặc "Cài đặt ứng dụng".',
          ],
        },
      ],
      safetyTitle: '⚠️ Lưu Ý An Toàn (Công Cụ Hỗ Trợ)',
      safetyBody:
        'Khóa màn hình hoặc chế độ tiết kiệm pin có thể tạm dừng bộ đếm/GPS. Luôn kết hợp thiết bị tự ngắt ga hoặc đồng hồ hẹn giờ vật lý.',
    },
    dimOverlay: {
      ariaWake: 'Màn hình đang giảm sáng tiết kiệm pin. Chạm bất kỳ đâu để sáng lại.',
      statusLabel: (taskLabel) => `🔥 ${taskLabel} · Đang trông`,
      subtitle: '🌙 Đang giảm sáng ~30% (đếm ngược & GPS vẫn chạy, không khóa máy)',
      wakeHint: 'Chạm vào màn hình để khôi phục độ sáng',
    },
    alarm: {
      dialogAria: 'Cảnh báo tắt bếp khẩn cấp',
      movedTitle: (meters) => `Phát hiện rời khỏi nhà (~${meters}m)!`,
      timeoutTitle: 'Hết giờ rồi! Hãy đi tắt bếp ngay!',
      movedBody: (taskLabel) => `Món "${taskLabel}" chưa được xác nhận tắt bếp. Vui lòng kiểm tra bếp hoặc quay lại ngay!`,
      timeoutBody: (taskLabel, elapsed) => `"${taskLabel}" đã nấu ${elapsed}. Hãy xác nhận đã tắt bếp để dừng chuông báo!`,
      stopBtn: '✅ Tôi đã tắt bếp (Dừng báo)',
      voiceReadyFallback: '🎙️ Có thể nói "Đã tắt bếp" hoặc "Tắt chuông" bất kỳ lúc nào',
      extendBtn: '⏱️ Vẫn đang trông bếp — thêm 5 phút',
    },
    settings: {
      backBtn: 'Quay lại màn hình chính',
      title: 'Cài đặt gia đình & hệ thống',
      languageSectionTitle: 'Ngôn ngữ giao diện & giọng nói',
      languageHint: 'Đồng bộ đổi ngôn ngữ hiển thị, lời nhắc giọng nói, từ khóa tắt báo và tên món mặc định.',
      missingSystemVoiceHint:
        '⚠️ Trình duyệt này không có sẵn gói giọng đọc tiếng Việt (Chrome trên máy tính thường thiếu giọng Việt nên dễ đọc từng chữ cái). Hãy dán Gemini API Key miễn phí bên dưới hoặc mở bằng Microsoft Edge (có giọng Hoài My tự nhiên) / điện thoại có TTS tiếng Việt.',
      voiceSectionTitle: 'Giọng nhắc nhở & Gemini AI',
      voiceBadgeAi: '✨ Đang bật 30 giọng AI',
      voiceBadgeSystem: '📢 Giọng hệ thống',
      noKeyTitle: 'Tại sao nghe giống giọng máy?',
      noKeyDesc:
        'Khi chưa nhập Gemini API Key, ứng dụng dùng giọng đọc mặc định của trình duyệt. Hãy dán Gemini API Key miễn phí hoặc trả phí bên dưới (chỉ lưu trên máy bạn, không gửi đi đâu) để bật 30 giọng AI tự nhiên!',
      hasKeyDesc: (count, voiceText, fromEnv) =>
        `✅ Đã có ${count} Key${fromEnv ? ' (từ env)' : ''} (chỉ lưu trên máy). Giọng đang chọn: ${voiceText}`,
      envSuffix: ' (từ env)',
      apiKeyLabel: 'Google Gemini API Key (dùng được Key miễn phí, chỉ lưu trên máy)',
      apiKeyPlaceholder: 'AIza... (dán nhiều Key cách nhau bằng dấu phẩy hoặc xuống dòng)',
      hideKeyAria: 'Ẩn Key',
      showKeyAria: 'Hiện Key',
      clearKeyAria: 'Xóa Key',
      liveModelLabel: 'Mô hình giọng nói AI (Live API)',
      testConnBtn: '🔌 Kiểm tra kết nối AI',
      testingConnBtn: '⏳ Đang kiểm tra...',
      switchModelBtn: (model) => `Chuyển sang ${model}`,
      switchedModelMsg: (model) => `Đã chuyển sang mô hình dự phòng: ${model}`,
      pickVoiceTitle: 'Chọn giọng nhắc nhở (30 giọng AI)',
      currentVoiceLabel: (voiceText) => `Đang chọn: ${voiceText}`,
      callerLabel: '👤 Cách xưng hô:',
      callerPlaceholder: 'VD: Mẹ ơi, Bà ơi, Bố ơi',
      noCallerBtn: 'Không xưng hô',
      previewVoiceBtn: '🔊 Nghe thử chuông & giọng nói',
      previewingVoiceBtn: '⏳ Đang tải âm thanh thử...',
      volumeTitle: '🔊 Điều chỉnh âm lượng nhắc',
      volumeDesc: 'Chỉnh âm lượng cho cả chuông và giọng nói (tối thiểu 10% để đảm bảo an toàn)',
      volumeSliderAria: 'Chỉnh phần trăm âm lượng nhắc',
      volumePresets: {
        25: '25% Nhẹ',
        50: '50% Vừa',
        80: '80% Lớn',
        100: '100% Tối đa',
      },
      presetsSectionTitle: 'Tùy chỉnh món nấu mặc định',
      resetPresetsBtn: 'Khôi phục mặc định',
      minShort: 'phút',
      safetySectionTitle: 'Quy tắc bảo vệ an toàn',
      gpsTitle: (meters) => `📍 Cảnh báo rời khỏi nhà (xác minh ≥ ${meters}m)`,
      gpsDesc: 'Lưu vị trí khi bật bếp; báo động nếu đi xa và xác nhận lại sau 2,5 giây.',
      midwayTitle: (mins) => `🔁 Nhắc nhẹ giữa chừng (mỗi ${mins} phút)`,
      midwayDesc: 'Nhắc nhẹ kiểm tra ngọn lửa và lượng nước trong nồi.',
      customIntervalLabel: 'Khoảng thời gian:',
      minutesRangeLabel: 'phút (1–60)',
      voiceDismissTitle: '🎙️ Tắt báo bằng giọng nói ("Đã tắt bếp / Tắt chuông")',
      voiceDismissDescSupported: 'Không cần chạm màn hình, chỉ cần nói "Đã tắt bếp" hoặc "Tắt chuông".',
      voiceDismissDescUnsupported: 'Trình duyệt không hỗ trợ nhận diện giọng nói (nên dùng Chrome/Safari).',
      autoDimTitle: '🌙 Thời gian chờ tự giảm sáng',
      autoDimOff: 'Tắt',
      autoDimSec: (sec) => `${sec} giây`,
      appearanceSectionTitle: 'Giao diện & Cỡ chữ cho người lớn tuổi',
      themeLabel: 'Chủ đề màu sắc',
      themeDark: '🌙 Chế độ tối',
      themeLight: '☀️ Chế độ sáng',
      textSizeLabel: 'Cỡ chữ màn hình chính',
      textSizeLarge: '🅰️ Chữ lớn (Mặc định)',
      textSizeXLarge: '🔠 Chữ cực lớn',
      doneBtn: '✅ Lưu & Quay lại',
      customVoice: {
        title: '🎙️ Ghi Âm Giọng Người Nhà / Tải File Âm Thanh',
        badgeCount: (count) => `Đã cài ${count}/4 mục`,
        desc: 'Ghi âm giọng địa phương/người thân hoặc tải tệp MP3 / M4A / WAV (lưu cục bộ, không cần API Key). Mục đã cài sẽ được ưu tiên phát trước.',
        recordNotSupported: 'Trình duyệt không hỗ trợ ghi trực tiếp, bạn vẫn có thể tải tệp âm thanh lên.',
        recordBtn: '🎙️ Ghi âm',
        stopRecordBtn: (sec) => `⏹️ Dừng (${sec}s)`,
        uploadBtn: '📁 Tải file lên',
        previewBtn: '▶️ Nghe thử',
        deleteBtn: '🗑️ Xóa',
        statusRecorded: (sec) => `✅ Đã ghi âm (${sec} giây)`,
        statusUploaded: (name, sec) => `✅ Đã tải "${name}" (${sec} giây)`,
        statusEmpty: 'Chưa cài (dùng giọng AI / Hệ thống)',
        savedNotice: (slotTitle) => `✅ Đã lưu âm thanh cục bộ cho "${slotTitle}"!`,
        micDeniedError: '⚠️ Không mở được micro. Hãy cấp quyền micro hoặc tải file lên.',
        fileTooLargeError: '⚠️ File vượt quá 10 MB. Vui lòng chọn đoạn âm thanh ngắn hơn.',
        invalidAudioError: '⚠️ Không đọc được định dạng này. Hãy thử MP3, M4A hoặc WAV.',
        saveFailedError: '⚠️ Lưu cục bộ thất bại. Vui lòng kiểm tra bộ nhớ trình duyệt.',
        slots: {
          timeout: { title: '⏰ Báo hết giờ nấu', hint: 'Ví dụ: "Mẹ ơi, hết giờ rồi, tắt bếp ngay nhé!"' },
          moved: { title: '📍 Báo đi khỏi nhà', hint: 'Ví dụ: "Khoan đã! Bạn đi ra ngoài mà bếp vẫn đang bật!"' },
          midway: { title: '🔁 Nhắc nhẹ giữa chừng', hint: 'Ví dụ: "Nhớ xem lại lửa và nước trong nồi nhé!"' },
          dismiss: { title: '✅ Đáp lại khi tắt bếp', hint: 'Ví dụ: "Vâng, đã tắt bếp rồi, cẩn thận bỏng tay nhé!"' },
        },
      },
    },
    runtime: {
      voiceUnsupported: '🔇 Trình duyệt không hỗ trợ giọng nói, hãy dùng nút màu xanh.',
      voiceListening: '🎙️ Đang chờ lệnh: nói "Đã tắt bếp" hoặc "Tắt chuông"',
      voiceHeard: (snippet) => `🎙️ Đã nghe: "${snippet}" (hãy nói "Đã tắt bếp")`,
      voiceMicDenied: '🎙️ Chưa cấp quyền micro, vui lòng dùng nút màu xanh.',
      voiceStartFailed: '🎙️ Không bật được nhận diện giọng nói.',
      voicePaused: '🔇 Đã tạm dừng nhận diện giọng nói (bấm nút bên phải để bật lại)',
      voiceNoKeyMode: '🔔 Chuông tàu 3 hồi + Giọng hệ thống đang bật (không cần Key)',
      voiceLoading: (voiceLabel) => `⏳ Đang tải giọng AI "${voiceLabel}"...`,
      voiceLoaded: (voiceLabel) => `🎙️ Đã tải giọng AI "${voiceLabel}"`,
      voiceLoadingProgress: (voiceLabel, loaded, total) => `🎙️ Đang tải giọng AI "${voiceLabel}" (${loaded}/${total})...`,
      voiceNoKeyDouble: '🔔 Chuông 3 hồi + Giọng hệ thống đang bật',
      voiceNoSystemVoice: '🔔 Trình duyệt thiếu gói giọng Việt (chỉ phát chuông để tránh đọc từng chữ cái; hãy dùng Edge hoặc nhập Gemini API Key miễn phí)',
      voiceErrorFallback: (hint) => `🔔 Lỗi kết nối giọng AI${hint}; đã chuyển sang giọng hệ thống`,
      previewPreparing: '⏳ Đang chuẩn bị chuông và giọng nói...',
      previewAudioBlocked: '⚠️ Trình duyệt chặn âm thanh. Hãy kiểm tra âm lượng.',
      previewNoKeyDone: '🔔🔊 Chưa có API Key: đã phát chuông + giọng hệ thống (nhập Key miễn phí trong Cài đặt để bật giọng AI)',
      previewNoSystemVoice:
        '🔔 Chỉ phát chuông báo: trình duyệt này thiếu gói giọng tiếng Việt (nên không đọc thành từng chữ). Hãy dùng Microsoft Edge hoặc nhập Gemini API Key miễn phí!',
      previewAiFailed: (hint) => `⚠️ Lỗi giọng AI${hint}; đã phát bằng giọng hệ thống`,
      previewCachedDone: (voiceLabel) => `🔔🎙️ Đã phát chuông + giọng "${voiceLabel}" từ bộ nhớ đệm!`,
      previewPlayingDone: (voiceLabel) => `🔔🎙️ Đang phát thử chuông + giọng AI "${voiceLabel}"!`,
      previewError: '⚠️ Lỗi phát thử. Vui lòng kiểm tra mạng hoặc âm lượng.',
      voiceCustomLoaded: '🎙️ Đã tải giọng người nhà tự ghi (ưu tiên cục bộ)',
      previewCustomDone: '🔔🎙️ Đã phát chuông + giọng người nhà tự ghi của bạn!',
      gpsOff: '📍 Đã tắt GPS rời nhà (chỉ dùng hẹn giờ)',
      gpsUnsupported: '📍 Thiết bị không hỗ trợ GPS (chỉ dùng hẹn giờ)',
      gpsAcquiring: '📍 Đang định vị tọa độ GPS ban đầu...',
      gpsPermissionDenied: '📍 Chưa cấp quyền vị trí (hẹn giờ vẫn hoạt động bình thường)',
      gpsWeakSignal: '📍 Sóng GPS yếu, đang thử lại trong khi vẫn đếm ngược',
      gpsLocked: (acc, threshold) => `Đã khóa GPS (±${acc}m · báo khi đi xa ≥ ${threshold}m)`,
      gpsCoarse: (acc) => `GPS chưa chính xác (±${acc}m); đang chờ tín hiệu tốt hơn`,
      gpsSuspectMove: (dist) => `🔍 Phát hiện di chuyển ~${dist}m, kiểm tra lại sau 2,5 giây...`,
      gpsVerifyWeak: (threshold) => `Đã khóa GPS (≥ ${threshold}m · bỏ qua lần đo yếu)`,
      gpsConfirmedMoved: (dist) => `🚨 Xác nhận đã di chuyển ${dist} mét!`,
      gpsDriftCleared: (threshold) => `Đã loại bỏ nhiễu GPS, tiếp tục trông bếp (≥ ${threshold}m)`,
      gpsGuardActive: (dist, threshold) => `📍 Cách bếp khoảng ${dist}m (ngưỡng ${threshold}m)`,
      dismissedByVoice: (spoken) => `✅ Đã nghe "${spoken || 'tắt bếp'}". Đã tắt nhắc nhở—cẩn thận nồi nóng!`,
      dismissedByButton: '✅ Đã xác nhận tắt bếp. Kết thúc trông bếp an toàn!',
      liveNeedKey: 'Vui lòng nhập Gemini API Key trước',
      liveSuccess: (keyTag, model) => `Kết nối Live API thành công! ${keyTag}(${model})`,
      liveFallbackFound: (model, reason, keyTag, fallback) =>
        `${model} không khả dụng (${reason}); mô hình dự phòng ${keyTag}${fallback} hoạt động.`,
      liveAllFailed: (model, count, reason) => `Live API (${model}) thất bại trên ${count} Key: ${reason}`,
      liveTimeout: 'Hết thời gian kết nối',
      liveInitFailed: 'Khởi tạo thất bại',
      liveWsClosed: (code) => `Đóng WebSocket (Code ${code})`,
    },
    voicePrompts: {
      systemInstruction:
        'Bạn là trợ lý an toàn nhà bếp người Việt Nam thân thiện và chu đáo. Hãy đọc trôi chảy, liền mạch từng câu hoàn chỉnh bằng tiếng Việt chuẩn tự nhiên, tuyệt đối không đánh vần từng chữ cái và không thêm lời mở đầu.',
      readPrompt: (text) =>
        `Hãy đọc to, trôi chảy thành câu tiếng Việt tự nhiên và ấm áp (tuyệt đối không đánh vần từng chữ cái, không thêm lời mở đầu):\n"${text}"`,
      ttsPrompt: (text) => `Hãy đọc trôi chảy, rõ ràng và ấm áp bằng tiếng Việt (không đánh vần): ${text}`,
      timeoutScript: (greeting, taskLabel) =>
        `${greeting}Nhắc nhở! Món ${taskLabel} đã hết thời gian hẹn. Hãy kiểm tra và tắt bếp ngay nhé!`,
      movedScript: (greeting) =>
        `${greeting}Cảnh báo khẩn cấp! Bạn đã mang điện thoại đi xa khỏi bếp. Hãy kiểm tra bếp ở nhà ngay lập tức!`,
      movedAlarmText: (greeting, meters) =>
        `${greeting}Cảnh báo khẩn cấp! Bạn đã di chuyển khoảng ${meters} mét. Hãy kiểm tra bếp ngay!`,
      timeoutAlarmText: (greeting, taskLabel) =>
        `${greeting}Nhắc nhở! Đã đến giờ món ${taskLabel}. Hãy chắc chắn bạn đã tắt bếp nhé!`,
      midwayScript: (greeting, taskLabel) =>
        `${greeting}Nhắc nhẹ: món ${taskLabel} vẫn đang nấu. Nhớ để ý lửa và mực nước nhé.`,
      midwayFallbackText: (greeting, taskLabel, mins) =>
        `${greeting}Món ${taskLabel} đã nấu được ${mins} phút, hãy kiểm tra bếp nhé.`,
      dismissScript: (greeting) => `${greeting}Vâng, đã tắt chế độ trông bếp. Cẩn thận kẻo bỏng tay khi nhấc nồi nhé!`,
      previewScript: (greeting) =>
        `${greeting}Xin chào! Tôi sẽ cùng bạn trông bếp và nhắc nhở nhẹ nhàng bằng giọng nói này khi hết giờ!`,
    },
  },
};

const ECHO_PATTERNS: Record<AppLanguage, RegExp> = {
  'zh-TW': /(?:提醒您|緊急提醒|偵測到手機移動|到達預設時間|確認爐台火源|檢查家中爐火|溫馨提醒|已經拿著手機離開廚房|端鍋時?記得小心燙|我是小灶神)/,
  id: /(?:pengingat|peringatan darurat|menjauh dari dapur|periksa kompor|masih dimasak)/i,
  vi: /(?:nhắc nhở|cảnh báo khẩn cấp|đi xa khỏi bếp|kiểm tra bếp|vẫn đang nấu)/i,
  'fil-PH': /(?:paalala|oras na para|umalis ka ng bahay|tingnan ang kalan|niluluto pa)/i,
  en: /(?:timer is up|urgent alert|walked away from the kitchen|check the stove|gentle reminder|watch the stove with you)/i,
  th: /(?:หมดเวลาแล้ว|ออกจากบ้าน|สัญญาณเตือนฉุกเฉิน|ตรวจดูเตา|ต้มมาได้)/,
};

const NEGATION_PATTERNS: Record<AppLanguage, RegExp> = {
  'zh-TW': /還沒|還未|沒關|未關|不要關|別關|忘記關|沒辦法關|尚未關|先不要|等一下|还没|没关|不要关|别关/,
  id: /\b(?:belum|jangan|tunggu|nanti)\b/i,
  vi: /\b(?:chưa|đừng|khoan|chờ)\b/i,
  'fil-PH': /\b(?:hindi pa|huwag|saglit|hintay)\b/i,
  en: /\b(?:not yet|haven't|didn't|don't|do not|wait)\b/i,
  th: /ยังไม่|อย่าเพิ่ง|รอสักครู่|เดี๋ยวก่อน/,
};

const DISMISS_PATTERNS: Record<AppLanguage, RegExp> = {
  'zh-TW': /(?:已經|我|都|剛|剛剛|剛才|已经|刚)?(?:關火|關瓦斯|瓦斯關|火關|關爐|關好了|關掉了|解除了|煮好了|煮完了|关火|关瓦斯|关好了|关掉了|解除了|煮好了)|解除|(?:關閉|停止|取消|關掉|关闭|关掉)(?:小灶神|看火|顧火|守護|警報|提醒|倒數|計時)/,
  id: /\b(?:kompor\s*(?:sudah\s*)?mati|sudah\s*dimatikan|matikan\s*(?:alarm|timer)|hentikan|batalkan|selesai|beres)\b/i,
  vi: /(?:đã\s*tắt\s*bếp|tắt\s*bếp\s*rồi|tắt\s*ga|tắt\s*chuông|hủy\s*báo|dừng\s*lại|xong\s*rồi|nấu\s*xong)/i,
  'fil-PH': /\b(?:patay\s*na(?:\s*ang\s*kalan)?|patayin|tapos\s*na|okay\s*na|isara|itigil)\b/i,
  en: /\b(?:stove\s*(?:is\s*)?off|turned?\s*off|turn\s*off|cancel\s*(?:alarm|timer)|stop\s*(?:alarm|timer)|dismiss|i['’]?m\s*done|cooking\s*done)\b/i,
  th: /ปิดแก๊ส|ปิดไฟ|ปิดเตา|ปิดแล้ว|เสร็จแล้ว|หยุด|พอแล้ว|เรียบร้อย/,
};

const ALARM_SHORT_DISMISS_PATTERNS: Record<AppLanguage, RegExp> = {
  'zh-TW': /(?:^|，|。)(?:我)?(?:關了|關掉|好了|停止|關閉|收到|知道了|可以了|停|安靜|关了|好了|关闭)(?:了|啦|囉|喔)?$/,
  id: /^(?:mati|berhenti|stop|sudah|oke|selesai)$/i,
  vi: /^(?:tắt|dừng|xong|rồi|ok)$/i,
  'fil-PH': /^(?:patay|tapos|oo|sige|stop|ok)$/i,
  en: /^(?:stop|off|done|ok|okay|cancel|quiet|dismiss)$/i,
  th: /^(?:ปิด|หยุด|เสร็จ|พอ|โอเค|ครับ|ค่ะ)$/,
};

export const isAiAlarmEchoForLang = (rawTranscript: string, lang: AppLanguage): boolean => {
  const cleaned = lang === 'zh-TW' || lang === 'th' ? rawTranscript.replace(/\s+/g, '') : rawTranscript.trim();
  return ECHO_PATTERNS[lang].test(cleaned) || ECHO_PATTERNS['zh-TW'].test(rawTranscript.replace(/\s+/g, ''));
};

export const isVoiceDismissCommandForLang = (
  rawTranscript: string,
  lang: AppLanguage,
  isAlarmActive = false
): boolean => {
  const cleaned = lang === 'zh-TW' || lang === 'th' ? rawTranscript.replace(/\s+/g, '') : rawTranscript.trim();
  if (!cleaned) return false;
  if (isAiAlarmEchoForLang(rawTranscript, lang)) return false;
  if (NEGATION_PATTERNS[lang].test(cleaned)) return false;

  if (DISMISS_PATTERNS[lang].test(cleaned)) return true;
  if (lang !== 'zh-TW' && DISMISS_PATTERNS['zh-TW'].test(rawTranscript.replace(/\s+/g, ''))) {
    return true;
  }
  if (isAlarmActive && ALARM_SHORT_DISMISS_PATTERNS[lang].test(cleaned)) {
    return true;
  }
  return false;
};

/** Score SpeechSynthesis voices so Natural/Online voices matching the active language come first. */
export const pickBestSpeechVoice = (
  voices: SpeechSynthesisVoice[],
  appLang: AppLanguage
): SpeechSynthesisVoice | undefined => {
  const prefix = appLang === 'zh-TW' ? 'zh' : appLang === 'fil-PH' ? 'fil' : appLang;
  const langVoices = voices.filter((v) => {
    const l = v.lang.toLowerCase();
    const n = v.name.toLowerCase();
    if (appLang === 'zh-TW') return l.startsWith('zh') || l.includes('cmn');
    if (appLang === 'id') return l.startsWith('id') || l.startsWith('in') || n.includes('indonesia');
    if (appLang === 'vi') return l.startsWith('vi') || n.includes('viet');
    if (appLang === 'fil-PH') {
      return l.startsWith('fil') || l.startsWith('tl') || n.includes('filipino') || n.includes('tagalog');
    }
    if (appLang === 'th') return l.startsWith('th') || n.includes('thai');
    return l.startsWith(prefix);
  });
  if (langVoices.length === 0) return undefined;

  const scoreVoice = (v: SpeechSynthesisVoice): number => {
    const lang = v.lang.toLowerCase();
    const name = v.name.toLowerCase();
    let score = 0;
    if (appLang === 'zh-TW') {
      if (lang.includes('zh-tw') || lang.includes('zh_tw') || lang.includes('hant-tw')) score += 100;
      else if (lang.includes('zh-hk')) score += 40;
      else score += 20;
    } else if (appLang === 'en') {
      if (lang === 'en-us' || lang === 'en-gb') score += 80;
      else score += 40;
    } else {
      score += 80;
    }

    if (
      /natural|online|neural|hsiaochen|hsiaoyu|yunjhe|google|meijia|sinji|aria|jenny|guy|gadis|ardi|ho[àa]i\s*my|nam\s*minh|linh|blessica|angelo|premwadee|niwat|achara/.test(
        name
      )
    ) {
      score += 80;
    }
    if (/hanhan|zhiwei|yating|desktop/.test(name)) score -= 50;
    if (!v.localService) score += 15;
    return score;
  };

  return [...langVoices].sort((a, b) => scoreVoice(b) - scoreVoice(a))[0];
};

/** Returns false only when SpeechSynthesis has enumerated voices and none match `appLang`. */
export const hasSystemVoiceForLang = (appLang: AppLanguage): boolean => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  const voices = window.speechSynthesis.getVoices();
  if (voices.length === 0) return true;
  return Boolean(pickBestSpeechVoice(voices, appLang));
};
