import { PACK_EN } from './packsEnHiMr';
import type { VarshphalLocalePack } from './types';

function cloneSouthEast(
  code: 'bn' | 'te' | 'kn' | 'ml',
  overrides: {
    rashis: string[];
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
    nakshatras: PACK_EN.nakshatras,
    months: overrides.months,
    shortMonths: overrides.shortMonths,
    planetAbbrs: overrides.planetAbbrs,
    domains: overrides.domains,
    ratingLabels: overrides.ratingLabels,
    ordinal: (n) => `${n}${overrides.ordinalSuffix}`,
    ui: { ...PACK_EN.ui, ...overrides.ui }
  };
}

export const PACK_BN: VarshphalLocalePack = cloneSouthEast('bn', {
  rashis: ['মেষ', 'বৃষ', 'মিথুন', 'কর্কট', 'সিংহ', 'কন্যা', 'তুলা', 'বৃশ্চিক', 'ধনু', 'মকর', 'কুম্ভ', 'মীন'],
  months: ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'],
  shortMonths: ['জানু', 'ফেব্রু', 'মার্চ', 'এপ্রি', 'মে', 'জুন', 'জুলা', 'আগ', 'সেপ্টে', 'অক্টো', 'নভে', 'ডিসে'],
  planetAbbrs: { As: 'লগ্ন', Su: 'রবি', Mo: 'চন্দ্র', Ma: 'মঙ্গল', Me: 'বুধ', Ju: 'বৃহ', Ve: 'শুক্র', Sa: 'শনি', Ra: 'রাহু', Ke: 'কেতু' },
  domains: {
    Health: 'স্বাস্থ্য',
    Relationships: 'সম্পর্ক ও বিবাহ',
    Career: 'কর্মজীবন ও ব্যবসা',
    Education: 'শিক্ষা',
    Travel: 'ভ্রমণ',
    'Vehicle Purchase': 'বাহন যোগ'
  },
  ratingLabels: { S: 'অত্যন্ত শুভ', P: 'উন্নতিশীল', M: 'মিশ্র', R: 'সতর্কতা' },
  ordinalSuffix: 'ম',
  ui: {
    personalReportTag: 'ব্যক্তিগত বৈদিক বর্ষফল · 2027',
    coverTitle: 'বর্ষফল',
    coverSubtitle: '2027 বার্ষিক রাশিফল',
    preparedFor: 'বিশেষভাবে প্রস্তুত',
    janmaLagna: 'জন্ম লগ্ন',
    janmaRashi: 'জন্ম রাশি',
    birthNakshatra: 'জন্ম নক্ষত্র',
    padaLabel: 'পদ',
    page2Title: 'আপনার জন্ম কুণ্ডলী (D1 ও D9)',
    lagnaChart: 'D1 লগ্ন কুণ্ডলী',
    navamshaChart: 'D9 নবাংশ কুণ্ডলী',
    page3Title: '2027 সালের সংক্ষিপ্ত চিত্র',
    page4Title: '2027 জীবন ক্ষেত্র সময়সূচী',
    page5Title: '2027 শুভ ও সতর্কতার তারিখ',
    page30Title: '2027 প্রধান গ্রহ পরিবর্তন',
    chandraTitle: '2027 চন্দ্র গোচর তালিকা',
    noneWord: 'কোনোটিই নয়'
  }
});

export const PACK_TE: VarshphalLocalePack = cloneSouthEast('te', {
  rashis: ['మేషం', 'వృషభం', 'మిథునం', 'కర్కాటకం', 'సింహం', 'కన్య', 'తుల', 'వృశ్చికం', 'ధనుస్సు', 'మకరం', 'కుంభం', 'మీనం'],
  months: ['జనవరి', 'ఫిబ్రవరి', 'మార్చి', 'ఏప్రిల్', 'మే', 'జూన్', 'జూలై', 'ఆగస్టు', 'సెప్టెంబర్', 'అక్టోబర్', 'నవంబర్', 'డిసెంబర్'],
  shortMonths: ['జన', 'ఫిబ్ర', 'మార్చి', 'ఏప్రి', 'మే', 'జూన్', 'జులై', 'ఆగ', 'సెప్టెం', 'అక్టో', 'నవం', 'డిసెం'],
  planetAbbrs: { As: 'లగ్నం', Su: 'సూర్య', Mo: 'చంద్ర', Ma: 'కుజ', Me: 'బుధ', Ju: 'గురు', Ve: 'శుక్ర', Sa: 'శని', Ra: 'రాహు', Ke: 'కేతు' },
  domains: {
    Health: 'ఆరోగ్యం',
    Relationships: 'బంధాలు & వివాహం',
    Career: 'ఉద్యోగం & వ్యాపారం',
    Education: 'విద్య',
    Travel: 'ప్రయాణం',
    'Vehicle Purchase': 'వాహన యోగం'
  },
  ratingLabels: { S: 'అత్యుత్తమం', P: 'పురోగతి', M: 'మిశ్రమం', R: 'జాగ్రత్త' },
  ordinalSuffix: 'వ',
  ui: {
    personalReportTag: 'వ్యక్తిగత వేద వర్షఫలం · 2027',
    coverTitle: 'వర్షఫలం',
    coverSubtitle: '2027 వార్షిక రాశిఫలాలు',
    preparedFor: 'ప్రత్యేకంగా సిద్ధం చేయబడింది',
    janmaLagna: 'జన్మ లగ్నం',
    janmaRashi: 'జన్మ రాశి',
    birthNakshatra: 'జన్మ నక్షత్రం',
    padaLabel: 'పాదం',
    page2Title: 'మీ జన్మ కుండలి (D1 & D9)',
    lagnaChart: 'D1 లగ్న చక్రం',
    navamshaChart: 'D9 నవాంశ చక్రం',
    page3Title: '2027 సంవత్సర ముఖ్యాంశాలు',
    page4Title: '2027 మాసిక ఫలితాల పట్టిక',
    page5Title: '2027 శుభ & జాగ్రత్త తేదీలు',
    page30Title: '2027 ప్రధాన గ్రహ సంచారాలు',
    chandraTitle: '2027 చంద్ర గోచార పట్టిక',
    noneWord: 'ఏమీ లేవు'
  }
});

export const PACK_KN: VarshphalLocalePack = cloneSouthEast('kn', {
  rashis: ['ಮೇಷ', 'ವೃಷಭ', 'ಮಿಥುನ', 'ಕರ್ಕಾಟಕ', 'ಸಿಂಹ', 'ಕನ್ಯಾ', 'ತುಲಾ', 'ವೃಶ್ಚಿಕ', 'ಧನು', 'ಮಕರ', 'ಕುಂಭ', 'ಮೀನ'],
  months: ['ಜನವರಿ', 'ಫೆಬ್ರವರಿ', 'ಮಾರ್ಚ್', 'ಏಪ್ರಿಲ್', 'ಮೇ', 'ಜೂನ್', 'ಜುಲೈ', 'ಆಗಸ್ಟ್', 'ಸೆಪ್ಟೆಂಬರ್', 'ಅಕ್ಟೋಬರ್', 'ನವೆಂಬರ್', 'ಡಿಸೆಂಬರ್'],
  shortMonths: ['ಜನ', 'ಫೆಬ್ರ', 'ಮಾರ್ಚ್', 'ಏಪ್ರಿ', 'ಮೇ', 'ಜೂನ್', 'ಜುಲೈ', 'ಆಗ', 'ಸೆಪ್ಟೆಂ', 'ಅಕ್ಟೋ', 'ನವೆಂ', 'ಡಿಸೆಂ'],
  planetAbbrs: { As: 'ಲಗ್ನ', Su: 'ರವಿ', Mo: 'ಚಂದ್ರ', Ma: 'ಕುಜ', Me: 'ಬುಧ', Ju: 'ಗುರು', Ve: 'ಶುಕ್ರ', Sa: 'ಶನಿ', Ra: 'ರಾಹು', Ke: 'ಕೇತು' },
  domains: {
    Health: 'ಆರೋಗ್ಯ',
    Relationships: 'ಸಂಬಂಧ & ವಿವಾಹ',
    Career: 'ವೃತ್ತಿ & ವ್ಯಾಪಾರ',
    Education: 'ಶಿಕ್ಷಣ',
    Travel: 'ಪ್ರಯಾಣ',
    'Vehicle Purchase': 'ವಾಹನ ಯೋಗ'
  },
  ratingLabels: { S: 'ಅತ್ಯುತ್ತಮ', P: 'ಪ್ರಗತಿದಾಯಕ', M: 'ಮಿಶ್ರ', R: 'ಎಚ್ಚರಿಕೆ' },
  ordinalSuffix: 'ನೇ',
  ui: {
    personalReportTag: 'ವೈಯಕ್ತಿಕ ವೇದ ವರ್ಷಫಲ · 2027',
    coverTitle: 'ವರ್ಷಫಲ',
    coverSubtitle: '2027 ವಾರ್ಷಿಕ ರಾಶಿಫಲ',
    preparedFor: 'ವಿಶೇಷವಾಗಿ ಸಿದ್ಧಪಡಿಸಲಾಗಿದೆ',
    janmaLagna: 'ಜನ್ಮ ಲಗ್ನ',
    janmaRashi: 'ಜನ್ಮ ರಾಶಿ',
    birthNakshatra: 'ಜನ್ಮ ನಕ್ಷತ್ರ',
    padaLabel: 'ಪಾದ',
    page2Title: 'ನಿಮ್ಮ ಜನ್ಮ ಕುಂಡಲಿ (D1 & D9)',
    lagnaChart: 'D1 ಲಗ್ನ ಚಕ್ರ',
    navamshaChart: 'D9 ನವಾಂಶ ಚಕ್ರ',
    page3Title: '2027 ವರ್ಷದ ಮುಖ್ಯಾಂಶಗಳು',
    page4Title: '2027 ಜೀವನ ಕ್ಷೇತ್ರ ವೇಳಾಪಟ್ಟಿ',
    page5Title: '2027 ಶುಭ ಮತ್ತು ಎಚ್ಚರಿಕೆ ದಿನಾಂಕಗಳು',
    page30Title: '2027 ಪ್ರಮುಖ ಗ್ರಹ ಸಂಚಾರ',
    chandraTitle: '2027 ಚಂದ್ರ ಗೋಚಾರ ಪಟ್ಟಿ',
    noneWord: 'ಯಾವುದೂ ಇಲ್ಲ'
  }
});

export const PACK_ML: VarshphalLocalePack = cloneSouthEast('ml', {
  rashis: ['മേടം', 'ഇടവം', 'മിഥുനം', 'കർക്കടകം', 'ചിങ്ങം', 'കന്നി', 'തുലാം', 'വൃശ്ചികം', 'ധനു', 'മകരം', 'കുംഭം', 'മീനം'],
  months: ['ജനുവരി', 'ഫെബ്രുവരി', 'മാർച്ച്', 'ഏപ്രിൽ', 'മേയ്', 'ജൂൺ', 'ജൂലൈ', 'ഓഗസ്റ്റ്', 'സെപ്റ്റംബർ', 'ഒക്ടോബർ', 'നവംബർ', 'ഡിസംബർ'],
  shortMonths: ['ജനു', 'ഫെബ്രു', 'മാർച്ച്', 'ഏപ്രി', 'മേയ്', 'ജൂൺ', 'ജൂലൈ', 'ഓഗ', 'സെപ്റ്റം', 'ഒക്ടോ', 'നവം', 'ഡിസം'],
  planetAbbrs: { As: 'ലഗ്നം', Su: 'സൂര്യൻ', Mo: 'ചന്ദ്രൻ', Ma: 'ചൊവ്വ', Me: 'ബുധൻ', Ju: 'വ്യാഴം', Ve: 'ശുക്രൻ', Sa: 'ശനി', Ra: 'രാഹു', Ke: 'കേതു' },
  domains: {
    Health: 'ആരോഗ്യം',
    Relationships: 'ബന്ധങ്ങളും വിവാഹവും',
    Career: 'തൊഴിലും ബിസിനസ്സും',
    Education: 'വിദ്യാഭ്യാസം',
    Travel: 'യാത്ര',
    'Vehicle Purchase': 'വാഹന യോഗം'
  },
  ratingLabels: { S: 'അത്യുത്തമം', P: 'പുരോഗതി', M: 'സമ്മിശ്രം', R: 'ശ്രദ്ധിക്കുക' },
  ordinalSuffix: '-ാം',
  ui: {
    personalReportTag: 'വ്യക്തിഗത വേദ വർഷഫലം · 2027',
    coverTitle: 'വർഷഫലം',
    coverSubtitle: '2027 വാർഷിക രാശിഫലം',
    preparedFor: 'പ്രത്യേകമായി തയ്യാറാക്കിയത്',
    janmaLagna: 'ജന്മ ലഗ്നം',
    janmaRashi: 'ജന്മ രാശി',
    birthNakshatra: 'ജന്മ നക്ഷത്രം',
    padaLabel: 'പാദം',
    page2Title: 'നിങ്ങളുടെ ജാതക ചക്രങ്ങൾ (D1 & D9)',
    lagnaChart: 'D1 ലഗ്ന ചക്രം',
    navamshaChart: 'D9 നവാംശ ചക്രം',
    page3Title: '2027 വർഷ അവലോകനം',
    page4Title: '2027 ജീവിത മേഖല പട്ടിക',
    page5Title: '2027 ശുഭ & ശ്രദ്ധിക്കേണ്ട തീയതികൾ',
    page30Title: '2027 പ്രധാന ഗ്രഹ സംക്രമങ്ങൾ',
    chandraTitle: '2027 ചന്ദ്ര ഗോചാര പട്ടിക',
    noneWord: 'ഒന്നുമില്ല'
  }
});
