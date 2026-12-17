import { PACK_EN } from './packsEnHiMr';
import type { VarshphalLocalePack } from './types';

function cloneWithRegional(
  code: 'gu' | 'pa' | 'ta',
  overrides: {
    rashis: string[];
    nakshatras?: string[];
    months: string[];
    shortMonths: string[];
    planetAbbrs: VarshphalLocalePack['planetAbbrs'];
    domains: VarshphalLocalePack['domains'];
    ratingLabels: VarshphalLocalePack['ratingLabels'];
    ordinalSuffix: string;
    ui: Partial<VarshphalLocalePack['ui']>;
  }
): VarshphalLocalePack {
  return {
    ...PACK_EN,
    code,
    rashis: overrides.rashis,
    nakshatras: overrides.nakshatras || PACK_EN.nakshatras,
    months: overrides.months,
    shortMonths: overrides.shortMonths,
    planetAbbrs: overrides.planetAbbrs,
    domains: overrides.domains,
    ratingLabels: overrides.ratingLabels,
    ordinal: (n) => `${n}${overrides.ordinalSuffix}`,
    ui: { ...PACK_EN.ui, ...overrides.ui }
  };
}

export const PACK_GU: VarshphalLocalePack = cloneWithRegional('gu', {
  rashis: ['મેષ', 'વૃષભ', 'મિથુન', 'કર્ક', 'સિંહ', 'કન્યા', 'તુલા', 'વૃશ્ચિક', 'ધનુ', 'મકર', 'કુંભ', 'મીન'],
  months: ['જાન્યુઆરી', 'ફેબ્રુઆરી', 'માર્ચ', 'એપ્રિલ', 'મે', 'જૂન', 'જુલાઈ', 'ઓગસ્ટ', 'સપ્ટેમ્બર', 'ઓક્ટોબર', 'નવેમ્બર', 'ડિસેમ્બર'],
  shortMonths: ['જાન્યુ', 'ફેબ્રુ', 'માર્ચ', 'એપ્રિ', 'મે', 'જૂન', 'જુલા', 'ઓગ', 'સપ્ટે', 'ઓક્ટો', 'નવે', 'ડિસે'],
  planetAbbrs: { As: 'લગ્ન', Su: 'સૂર્ય', Mo: 'ચંદ્ર', Ma: 'મંગળ', Me: 'બુધ', Ju: 'ગુરુ', Ve: 'શુક્ર', Sa: 'શનિ', Ra: 'રાહુ', Ke: 'કેતુ' },
  domains: {
    Health: 'સ્વાસ્થ્ય',
    Relationships: 'સંબંધો અને લગ્ન',
    Career: 'કારકિર્દી અને વ્યવસાય',
    Education: 'શિક્ષણ',
    Travel: 'પ્રવાસ',
    'Vehicle Purchase': 'વાહન ખરીદી'
  },
  ratingLabels: { S: 'અત્યંત શુભ', P: 'પ્રગતિશીલ', M: 'મિશ્ર', R: 'સાવચેતી' },
  ordinalSuffix: 'મું',
  ui: {
    personalReportTag: 'વ્યક્તિગત વૈદિક વર્ષફળ · 2027',
    coverTitle: 'વર્ષફળ',
    coverSubtitle: '2027 વાર્ષિક રાશિફળ',
    preparedFor: 'ખાસ તૈયાર કરેલ',
    janmaLagna: 'જન્મ લગ્ન',
    janmaRashi: 'જન્મ રાશિ',
    birthNakshatra: 'જન્મ નક્ષત્ર',
    padaLabel: 'ચરણ',
    page2Title: 'તમારી જન્મ કુંડળી (D1 અને D9)',
    lagnaChart: 'D1 લગ્ન કુંડળી',
    navamshaChart: 'D9 નવાંશ કુંડળી',
    page3Title: '2027 વર્ષની ઝલક',
    page4Title: '2027 જીવન ક્ષેત્ર સમયસારિણી',
    page5Title: '2027 શુભ અને સાવચેતીની તારીખો',
    page30Title: '2027 મુખ્ય ગ્રહ ગોચર અને રાહુ-કેતુ',
    chandraTitle: '2027 ચંદ્ર ગોચર કોષ્ટક',
    noneWord: 'કોઈ નહીં'
  }
});

export const PACK_PA: VarshphalLocalePack = cloneWithRegional('pa', {
  rashis: ['ਮੇਖ', 'ਬ੍ਰਿਖ', 'ਮਿਥੁਨ', 'ਕਰਕ', 'ਸਿੰਘ', 'ਕੰਨਿਆ', 'ਤੁਲਾ', 'ਬ੍ਰਿਸ਼ਚਕ', 'ਧਨੁ', 'ਮਕਰ', 'ਕੁੰਭ', 'ਮੀਨ'],
  months: ['ਜਨਵਰੀ', 'ਫ਼ਰਵਰੀ', 'ਮਾਰਚ', 'ਅਪ੍ਰੈਲ', 'ਮਈ', 'ਜੂਨ', 'ਜੁਲਾਈ', 'ਅਗਸਤ', 'ਸਤੰਬਰ', 'ਅਕਤੂਬਰ', 'ਨਵੰਬਰ', 'ਦਸੰਬਰ'],
  shortMonths: ['ਜਨ', 'ਫ਼ਰ', 'ਮਾਰ', 'ਅਪ੍ਰੈ', 'ਮਈ', 'ਜੂਨ', 'ਜੁਲਾ', 'ਅਗ', 'ਸਤੰ', 'ਅਕਤੂ', 'ਨਵੰ', 'ਦਸੰ'],
  planetAbbrs: { As: 'ਲਗਨ', Su: 'ਸੂਰਜ', Mo: 'ਚੰਦਰ', Ma: 'ਮੰਗਲ', Me: 'ਬੁੱਧ', Ju: 'ਗੁਰੂ', Ve: 'ਸ਼ੁੱਕਰ', Sa: 'ਸ਼ਨੀ', Ra: 'ਰਾਹੂ', Ke: 'ਕੇਤੂ' },
  domains: {
    Health: 'ਸਿਹਤ',
    Relationships: 'ਰਿਸ਼ਤੇ ਅਤੇ ਵਿਆਹ',
    Career: 'ਕਰੀਅਰ ਅਤੇ ਕਾਰੋਬਾਰ',
    Education: 'ਸਿੱਖਿਆ',
    Travel: 'ਯਾਤਰਾ',
    'Vehicle Purchase': 'ਵਾਹਨ ਖਰੀਦ'
  },
  ratingLabels: { S: 'ਬਹੁਤ ਸ਼ੁਭ', P: 'ਤਰੱਕੀਸ਼ੀਲ', M: 'ਮਿਲਿਆ-ਜੁਲਿਆ', R: 'ਸਾਵਧਾਨੀ' },
  ordinalSuffix: 'ਵਾਂ',
  ui: {
    personalReportTag: 'ਨਿੱਜੀ ਵੈਦਿਕ ਵਰਸ਼ਫਲ · 2027',
    coverTitle: 'ਵਰਸ਼ਫਲ',
    coverSubtitle: '2027 ਸਾਲਾਨਾ ਰਾਸ਼ੀਫਲ',
    preparedFor: 'ਵਿਸ਼ੇਸ਼ ਤੌਰ ਤੇ ਤਿਆਰ',
    janmaLagna: 'ਜਨਮ ਲਗਨ',
    janmaRashi: 'ਜਨਮ ਰਾਸ਼ੀ',
    birthNakshatra: 'ਜਨਮ ਨਕਸ਼ੱਤਰ',
    padaLabel: 'ਚਰਨ',
    page2Title: 'ਤੁਹਾਡੀ ਜਨਮ ਕੁੰਡਲੀ (D1 ਅਤੇ D9)',
    lagnaChart: 'D1 ਲਗਨ ਕੁੰਡਲੀ',
    navamshaChart: 'D9 ਨਵਾਂਸ਼ ਕੁੰਡਲੀ',
    page3Title: '2027 ਸਾਲ ਦੀ ਝਲਕ',
    page4Title: '2027 ਜੀਵਨ ਖੇਤਰ ਸਮਾਂ-ਸਾਰਣੀ',
    page5Title: '2027 ਸ਼ੁਭ ਅਤੇ ਸਾਵਧਾਨੀ ਦੀਆਂ ਤਰੀਕਾਂ',
    page30Title: '2027 ਵੱਡੇ ਗ੍ਰਹਿ ਪਰਿਵਰਤਨ',
    chandraTitle: '2027 ਚੰਦਰ ਗੋਚਰ ਸਾਰਣੀ',
    noneWord: 'ਕੋਈ ਨਹੀਂ'
  }
});

export const PACK_TA: VarshphalLocalePack = cloneWithRegional('ta', {
  rashis: ['மேஷம்', 'ரிஷபம்', 'மிதுனம்', 'கடகம்', 'சிம்மம்', 'கன்னி', 'துலாம்', 'விருச்சிகம்', 'தனுசு', 'மகரம்', 'கும்பம்', 'மீனம்'],
  months: ['ஜனவரி', 'பிப்ரவரி', 'மார்ச்', 'ஏப்ரல்', 'மே', 'ஜூன்', 'ஜூலை', 'ஆகஸ்ட்', 'செப்டம்பர்', 'அக்டோபர்', 'நவம்பர்', 'டிசம்பர்'],
  shortMonths: ['ஜன', 'பிப்', 'மார்', 'ஏப்', 'மே', 'ஜூன்', 'ஜூலை', 'ஆக', 'செப்', 'அக்', 'நவ', 'டிச'],
  planetAbbrs: { As: 'லக்', Su: 'சூரி', Mo: 'சந்', Ma: 'செவ்', Me: 'புத', Ju: 'குரு', Ve: 'சுக்', Sa: 'சனி', Ra: 'ராகு', Ke: 'கேது' },
  domains: {
    Health: 'ஆரோக்கியம்',
    Relationships: 'உறவுகள் & திருமணம்',
    Career: 'தொழில் & வணிகம்',
    Education: 'கல்வி',
    Travel: 'பயணம்',
    'Vehicle Purchase': 'வாகன யோகம்'
  },
  ratingLabels: { S: 'மிகச்சிறப்பு', P: 'முன்னேற்றம்', M: 'கலப்பு பலன்', R: 'கவனம் தேவை' },
  ordinalSuffix: 'வது',
  ui: {
    personalReportTag: 'தனிப்பயன் வேத வர்ஷபலம் · 2027',
    coverTitle: 'வர்ஷபலம்',
    coverSubtitle: '2027 வருடாந்திர ராசிபலன்',
    preparedFor: 'பிரத்யேகமாக தயாரிக்கப்பட்டது',
    janmaLagna: 'ஜென்ம லக்னம்',
    janmaRashi: 'ஜென்ம ராசி',
    birthNakshatra: 'ஜென்ம நட்சத்திரம்',
    padaLabel: 'பாதம்',
    page2Title: 'உங்கள் ஜாதக கட்டங்கள் (D1 & D9)',
    lagnaChart: 'D1 லக்ன கட்டம்',
    navamshaChart: 'D9 நவாம்ச கட்டம்',
    page3Title: '2027 ஆண்டு சுருக்கம்',
    page4Title: '2027 மாத பலன் அட்டவணை',
    page5Title: '2027 சுப & கவன தேதிகள்',
    page30Title: '2027 முக்கிய கிரக பெயர்ச்சிகள்',
    chandraTitle: '2027 சந்திர கோச்சார அட்டவணை',
    noneWord: 'இல்லை'
  }
});
