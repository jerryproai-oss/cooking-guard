import { AppLanguage, TRANSLATIONS } from '../i18n/translations';

export interface GeminiVoiceOption {
  name: string;
  label: string;
  gender: '女聲' | '男聲';
  style: string;
  featured?: boolean;
}

export const GEMINI_VOICES: GeminiVoiceOption[] = [
  // Female voices (14)
  { name: 'Aoede', label: 'Aoede', gender: '女聲', style: '輕鬆自然', featured: true },
  { name: 'Kore', label: 'Kore', gender: '女聲', style: '堅定清晰', featured: true },
  { name: 'Zephyr', label: 'Zephyr', gender: '女聲', style: '明亮開朗', featured: true },
  { name: 'Leda', label: 'Leda', gender: '女聲', style: '年輕活力', featured: true },
  { name: 'Sulafat', label: 'Sulafat', gender: '女聲', style: '溫暖療癒', featured: true },
  { name: 'Vindemiatrix', label: 'Vindemiatrix', gender: '女聲', style: '溫柔細膩', featured: true },
  { name: 'Achernar', label: 'Achernar', gender: '女聲', style: '輕柔舒緩' },
  { name: 'Gacrux', label: 'Gacrux', gender: '女聲', style: '成熟穩重' },
  { name: 'Erinome', label: 'Erinome', gender: '女聲', style: '清晰俐落' },
  { name: 'Despina', label: 'Despina', gender: '女聲', style: '滑順悅耳' },
  { name: 'Callirrhoe', label: 'Callirrhoe', gender: '女聲', style: '隨和自在' },
  { name: 'Autonoe', label: 'Autonoe', gender: '女聲', style: '明快清亮' },
  { name: 'Laomedeia', label: 'Laomedeia', gender: '女聲', style: '朝氣輕快' },
  { name: 'Pulcherrima', label: 'Pulcherrima', gender: '女聲', style: '明朗積極' },

  // Male voices (16)
  { name: 'Puck', label: 'Puck', gender: '男聲', style: '輕快朝氣', featured: true },
  { name: 'Charon', label: 'Charon', gender: '男聲', style: '沉穩資訊', featured: true },
  { name: 'Fenrir', label: 'Fenrir', gender: '男聲', style: '熱血張力', featured: true },
  { name: 'Orus', label: 'Orus', gender: '男聲', style: '穩重堅定', featured: true },
  { name: 'Achird', label: 'Achird', gender: '男聲', style: '友善親切', featured: true },
  { name: 'Sadaltager', label: 'Sadaltager', gender: '男聲', style: '博學知性', featured: true },
  { name: 'Iapetus', label: 'Iapetus', gender: '男聲', style: '字正清晰' },
  { name: 'Sadachbia', label: 'Sadachbia', gender: '男聲', style: '生動活潑' },
  { name: 'Algieba', label: 'Algieba', gender: '男聲', style: '圓潤流暢' },
  { name: 'Schedar', label: 'Schedar', gender: '男聲', style: '溫和平穩' },
  { name: 'Umbriel', label: 'Umbriel', gender: '男聲', style: '輕鬆親切' },
  { name: 'Zubenelgenubi', label: 'Zubenelgenubi', gender: '男聲', style: '自然隨興' },
  { name: 'Alnilam', label: 'Alnilam', gender: '男聲', style: '沉實有力' },
  { name: 'Rasalgethi', label: 'Rasalgethi', gender: '男聲', style: '條理播報' },
  { name: 'Enceladus', label: 'Enceladus', gender: '男聲', style: '柔和氣音' },
  { name: 'Algenib', label: 'Algenib', gender: '男聲', style: '沙啞磁性' },
];

const VOICE_STYLE_LABELS: Record<string, Record<Exclude<AppLanguage, 'zh-TW'>, string>> = {
  輕鬆自然: { id: 'Santai alami', vi: 'Tự nhiên nhẹ nhàng', 'fil-PH': 'Magaan at natural', en: 'Breezy', th: 'ผ่อนคลายธรรมชาติ' },
  堅定清晰: { id: 'Tegas & jelas', vi: 'Rõ ràng dứt khoát', 'fil-PH': 'Matatag at malinaw', en: 'Firm & Clear', th: 'ชัดเจนหนักแน่น' },
  明亮開朗: { id: 'Cerah ceria', vi: 'Tươi sáng vui vẻ', 'fil-PH': 'Masigla at maliwanag', en: 'Bright', th: 'สดใสร่าเริง' },
  年輕活力: { id: 'Muda energik', vi: 'Trẻ trung năng động', 'fil-PH': 'Bata at masigla', en: 'Youthful', th: 'สดใสมีพลัง' },
  溫暖療癒: { id: 'Hangat menenangkan', vi: 'Ấm áp dịu dàng', 'fil-PH': 'Maalaga at maginhawa', en: 'Warm & Soothing', th: 'อบอุ่นอ่อนโยน' },
  溫柔細膩: { id: 'Lembut halus', vi: 'Nhẹ nhàng tinh tế', 'fil-PH': 'Malambing at pino', en: 'Gentle', th: 'นุ่มนวลละเอียด' },
  輕柔舒緩: { id: 'Lembut tenang', vi: 'Êm ái thư thái', 'fil-PH': 'Mahinahon at kalma', en: 'Soft & Calm', th: 'นุ่มเบาผ่อนคลาย' },
  成熟穩重: { id: 'Dewasa tenang', vi: 'Trưởng thành điềm đạm', 'fil-PH': 'Mature at kalmado', en: 'Mature', th: 'สุขุมเป็นผู้ใหญ่' },
  清晰俐落: { id: 'Jelas ringkas', vi: 'Rõ nét mạch lạc', 'fil-PH': 'Malinaw at maayos', en: 'Crisp', th: 'คมชัดฉะฉาน' },
  滑順悅耳: { id: 'Halus merdu', vi: 'Mượt mà dễ nghe', 'fil-PH': 'Swabe at kaaya-aya', en: 'Smooth', th: 'ลื่นไหลน่าฟัง' },
  隨和自在: { id: 'Ramah santai', vi: 'Dễ gần thoải mái', 'fil-PH': 'Palakaibigan', en: 'Easy-going', th: 'เป็นกันเองสบายๆ' },
  明快清亮: { id: 'Jernih ceria', vi: 'Trong trẻo rành mạch', 'fil-PH': 'Matingkad at malinaw', en: 'Clear & Lively', th: 'แจ่มใสชัดเจน' },
  朝氣輕快: { id: 'Semangat ceria', vi: 'Tươi tắn hoạt bát', 'fil-PH': 'Masigla at mabilis', en: 'Upbeat', th: 'กระฉับกระเฉง' },
  明朗積極: { id: 'Positif lugas', vi: 'Rạng rỡ tích cực', 'fil-PH': 'Positibo at malinaw', en: 'Forward', th: 'สดใสกระตือรือร้น' },
  輕快朝氣: { id: 'Ceria bersemangat', vi: 'Nhanh nhẹn tươi vui', 'fil-PH': 'Masigla at magaan', en: 'Upbeat', th: 'ร่าเริงคล่องแคล่ว' },
  沉穩資訊: { id: 'Tenang informatif', vi: 'Trầm ổn rõ thông tin', 'fil-PH': 'Kalmado at malinaw', en: 'Informative', th: 'สุขุมบอกข้อมูลชัด' },
  熱血張力: { id: 'Antusias bertenaga', vi: 'Nhiệt huyết mạnh mẽ', 'fil-PH': 'Masigasig at malakas', en: 'Excitable', th: 'มีพลังเร้าใจ' },
  穩重堅定: { id: 'Mantap stabil', vi: 'Vững chãi điềm tĩnh', 'fil-PH': 'Matatag at tiyak', en: 'Firm & Steady', th: 'มั่นคงหนักแน่น' },
  友善親切: { id: 'Ramah akrab', vi: 'Thân thiện gần gũi', 'fil-PH': 'Magiliw at palakaibigan', en: 'Friendly', th: 'เป็นมิตรอบอุ่น' },
  博學知性: { id: 'Cerdas berwawasan', vi: 'Tri thức điềm đạm', 'fil-PH': 'Matalino at mahinahon', en: 'Knowledgeable', th: 'รอบรู้สุขุม' },
  字正清晰: { id: 'Artikulasi jelas', vi: 'Phát âm chuẩn rõ', 'fil-PH': 'Malinaw ang bigkas', en: 'Clear', th: 'ออกเสียงชัดเจน' },
  生動活潑: { id: 'Hidup lincah', vi: 'Sinh động hoạt bát', 'fil-PH': 'Buhay na buhay', en: 'Lively', th: 'มีชีวิตชีวา' },
  圓潤流暢: { id: 'Halus lancar', vi: 'Tròn vành trôi chảy', 'fil-PH': 'Swabe at tuloy-tuloy', en: 'Smooth', th: 'นุ่มนวลคล่องแคล่ว' },
  溫和平穩: { id: 'Lembut stabil', vi: 'Ôn hòa bình ổn', 'fil-PH': 'Mahinahon at pantay', en: 'Even', th: 'อ่อนโยนสม่ำเสมอ' },
  輕鬆親切: { id: 'Santai ramah', vi: 'Thoải mái thân tình', 'fil-PH': 'Presko at magiliw', en: 'Easy-going', th: 'สบายๆ เป็นกันเอง' },
  自然隨興: { id: 'Kasual alami', vi: 'Tự nhiên phóng khoáng', 'fil-PH': 'Natural at kaswal', en: 'Casual', th: 'ธรรมชาติเป็นกันเอง' },
  沉實有力: { id: 'Berat berwibawa', vi: 'Trầm ấm có lực', 'fil-PH': 'Malalim at matatag', en: 'Firm & Deep', th: 'ทุ้มหนักแน่นมีพลัง' },
  條理播報: { id: 'Rapi terstruktur', vi: 'Mạch lạc như phát thanh', 'fil-PH': 'Maayos na pagbabalita', en: 'Informative', th: 'เป็นระเบียบชัดเจน' },
  柔和氣音: { id: 'Lembut berbisik', vi: 'Nhẹ nhàng truyền cảm', 'fil-PH': 'Mahina at malambot', en: 'Breathy', th: 'นุ่มนวลแผ่วเบา' },
  沙啞磁性: { id: 'Serak berkarisma', vi: 'Trầm khàn cuốn hút', 'fil-PH': 'Malalim at may dating', en: 'Gravelly', th: 'ทุ้มมีเสน่ห์' },
};

export const getLocalizedVoiceStyle = (style: string, lang: AppLanguage): string => {
  if (lang === 'zh-TW') return style;
  return VOICE_STYLE_LABELS[style]?.[lang] || style;
};

export const getLocalizedVoiceGender = (gender: GeminiVoiceOption['gender'], lang: AppLanguage): string => {
  const vp = TRANSLATIONS[lang].voicePicker;
  return gender === '女聲' ? vp.genderFemale : vp.genderMale;
};

export const DEFAULT_COOKING_GUARD_VOICE = 'Sulafat';
const COOKING_GUARD_VOICE_KEY = 'cooking_guard_voice_v1';

export const findVoiceOption = (name?: string): GeminiVoiceOption | undefined =>
  GEMINI_VOICES.find((v) => v.name === name);

export function loadCookingGuardVoice(): string {
  try {
    const saved = localStorage.getItem(COOKING_GUARD_VOICE_KEY);
    if (saved && findVoiceOption(saved)) return saved;
  } catch {
    // Ignore
  }
  return DEFAULT_COOKING_GUARD_VOICE;
}

export function saveCookingGuardVoice(voiceName: string): void {
  try {
    localStorage.setItem(COOKING_GUARD_VOICE_KEY, voiceName || DEFAULT_COOKING_GUARD_VOICE);
  } catch {
    // Ignore
  }
}
