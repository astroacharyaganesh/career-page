import { HoroscopePeriod, ZodiacHoroscopeProfile, ZodiacId } from './horoscopeData';

export interface HoroscopeDetailedSection {
  heading: string;
  paragraph: string;
}

export interface SignSacredMeta {
  nakshatras: string;
  karakaPlanet: string;
  bodyZone: string;
  sacredRemedy: string;
  periodGuidance: string;
}

const SIGN_SACRED_BASE: Record<ZodiacId, Omit<SignSacredMeta, 'periodGuidance'>> = {
  aries: {
    nakshatras: 'Ashwini, Bharani & Krittika (Pada 1)',
    karakaPlanet: 'Mangal (Mars)',
    bodyZone: 'head, temples & adrenal vitality',
    sacredRemedy:
      'Offer water to the rising Sun (Surya Arghya) on Tuesday and Sunday mornings and chant "Om Angarkaya Namah" 11 times before major decisions.'
  },
  taurus: {
    nakshatras: 'Krittika (Pada 2–4), Rohini & Mrigashira (Pada 1–2)',
    karakaPlanet: 'Shukra (Venus)',
    bodyZone: 'throat, neck & metabolic balance',
    sacredRemedy:
      'Offer white rice or mishri modestly on Fridays and chant "Om Shukraya Namah" 21 times to invite composed financial and domestic harmony.'
  },
  gemini: {
    nakshatras: 'Mrigashira (Pada 3–4), Ardra & Punarvasu (Pada 1–3)',
    karakaPlanet: 'Budha (Mercury)',
    bodyZone: 'shoulders, arms & respiratory rhythm',
    sacredRemedy:
      'Keep green moong or fresh tulsi leaves near your altar on Wednesdays and read a few verses of Vishnu Sahasranama for mental clarity.'
  },
  cancer: {
    nakshatras: 'Punarvasu (Pada 4), Pushya & Ashlesha',
    karakaPlanet: 'Chandra (Moon)',
    bodyZone: 'chest, stomach & emotional equilibrium',
    sacredRemedy:
      'Perform simple water abhishek on Monday mornings and drink water from a silver or clean steel vessel to steady Chandra calm.'
  },
  leo: {
    nakshatras: 'Magha, Purva Phalguni & Uttara Phalguni (Pada 1)',
    karakaPlanet: 'Surya (Sun)',
    bodyZone: 'heart, upper spine & visual clarity',
    sacredRemedy:
      'Offer copper-vessel Surya Arghya at sunrise and share warm jaggery or wheat modestly on Sundays for steady leadership dignity.'
  },
  virgo: {
    nakshatras: 'Uttara Phalguni (Pada 2–4), Hasta & Chitra (Pada 1–2)',
    karakaPlanet: 'Budha (Mercury)',
    bodyZone: 'digestive tract, nervous steadiness & hands',
    sacredRemedy:
      'Feed green fodder or spinach to cows on Wednesdays and recite "Om Bum Budhaya Namah" softly before analytical commitments.'
  },
  libra: {
    nakshatras: 'Chitra (Pada 3–4), Swati & Vishakha (Pada 1–3)',
    karakaPlanet: 'Shukra (Venus)',
    bodyZone: 'lower back, kidneys & hormonal balance',
    sacredRemedy:
      'Light a pure ghee diya each Friday evening and speak measured, gracious words to fortify Venusian partnership harmony.'
  },
  scorpio: {
    nakshatras: 'Vishakha (Pada 4), Anuradha & Jyeshtha',
    karakaPlanet: 'Mangal (Mars)',
    bodyZone: 'pelvic stamina, detox & deep sleep',
    sacredRemedy:
      'Recite Hanuman Chalisa on Tuesday evenings and keep warm herbal tea routines to transform intense stress into grounded resolve.'
  },
  sagittarius: {
    nakshatras: 'Moola, Purva Ashadha & Uttara Ashadha (Pada 1)',
    karakaPlanet: 'Brihaspati (Jupiter)',
    bodyZone: 'hips, thighs & liver vitality',
    sacredRemedy:
      'Apply a gentle tilak of sandalwood or turmeric on Thursday mornings and honour teachers and elders for clear Guru Kripa.'
  },
  capricorn: {
    nakshatras: 'Uttara Ashadha (Pada 2–4), Shravana & Dhanishta (Pada 1–2)',
    karakaPlanet: 'Shani (Saturn)',
    bodyZone: 'knees, bones & joint flexibility',
    sacredRemedy:
      'Light a mustard-oil lamp near a peepal tree or altar on Saturday evenings and serve hardworking elders with quiet dignity.'
  },
  aquarius: {
    nakshatras: 'Dhanishta (Pada 3–4), Shatabhisha & Purva Bhadrapada (Pada 1–3)',
    karakaPlanet: 'Shani (Saturn)',
    bodyZone: 'calves, ankles & nervous circulation',
    sacredRemedy:
      'Offer black sesame seeds or warm meals modestly on Saturdays and practise calm alternate-nostril breathing before rest.'
  },
  pisces: {
    nakshatras: 'Purva Bhadrapada (Pada 4), Uttara Bhadrapada & Revati',
    karakaPlanet: 'Brihaspati (Jupiter)',
    bodyZone: 'feet, lymphatic flow & restorative sleep',
    sacredRemedy:
      'Offer yellow flowers or chana dal on Thursday mornings and recite "Om Namo Bhagavate Vasudevaya" for calm intuitive focus.'
  }
};

export function getSignSacredMeta(signId: ZodiacId, period: HoroscopePeriod): SignSacredMeta {
  const base = SIGN_SACRED_BASE[signId] || SIGN_SACRED_BASE.aries;
  const periodGuidanceMap: Record<HoroscopePeriod, string> = {
    Daily:
      'Anchor key conversations inside your morning Choghadiya and keep evening hours calm before Moon transitions.',
    Weekly:
      'Pace initiatives across Tuesday–Thursday supportive windows and leave Friday evening for financial and domestic review.',
    Monthly:
      'Track full-moon and new-moon emotional tides closely so high-value promises are sealed during clean Paksha clarity.',
    Yearly:
      'Combine yearly Guru and Shani transit awareness with your exact Janma Kundli Dasha period before locking major milestones.'
  };

  return {
    ...base,
    periodGuidance: periodGuidanceMap[period]
  };
}

export function getPeriodDetailedSections(
  profile: ZodiacHoroscopeProfile,
  period: HoroscopePeriod
): HoroscopeDetailedSection[] {
  const meta = SIGN_SACRED_BASE[profile.id] || SIGN_SACRED_BASE.aries;

  if (period === 'Daily') {
    return [
      {
        heading: `${profile.name} (${profile.vedicName}) Daily Lunar & Planetary Overview`,
        paragraph: `${profile.daily.overall} Ruled by ${profile.rulingPlanet} within the ${profile.element} Tatva, your Chandra Rashi responds best today to deliberate pacing across ${meta.nakshatras}. ${profile.planetaryInsight}`
      },
      {
        heading: 'Career, Communication & Financial Judgement',
        paragraph: `${profile.daily.career} On the resource front, ${profile.daily.finance} Keep major commitments structured in writing so clarity endures beyond immediate conversation.`
      },
      {
        heading: 'Family Harmony, Love & Vitality Care',
        paragraph: `${profile.daily.love} Inside the home, ${profile.daily.family} Take mindful care of ${meta.bodyZone}: ${profile.daily.health}`
      }
    ];
  }

  if (period === 'Weekly') {
    return [
      {
        heading: `${profile.name} (${profile.vedicName}) Weekly Transit Rhythm`,
        paragraph: `${profile.weekly.overall} With ${profile.rulingPlanet} shaping weekly momentum across your ${profile.element} temperament, early-week preparation prepares smooth midweek execution.`
      },
      {
        heading: 'Professional Momentum & Money Management',
        paragraph: `${profile.weekly.career} Financially, ${profile.weekly.finance} Reviewing outstanding follow-ups on Thursday secures durable peace of mind before the weekend.`
      },
      {
        heading: 'Relationships, Household & Wellness Rhythm',
        paragraph: `${profile.weekly.love} Around family responsibilities, ${profile.weekly.family} Honour your ${meta.bodyZone} with consistent rest: ${profile.weekly.health}`
      }
    ];
  }

  if (period === 'Monthly') {
    return [
      {
        heading: `${profile.name} (${profile.vedicName}) Monthly Rashifal & Key Opportunities`,
        paragraph: `${profile.monthly.overview} Key openings emerge around ${profile.monthly.opportunities}. Focusing on one core priority amplifies returns under ${profile.rulingPlanet}.`
      },
      {
        heading: 'Career Progress, Business & Treasury Discipline',
        paragraph: `${profile.monthly.careerBusiness} Across cash flow and investments, ${profile.monthly.moneyFinance} Stay vigilant around what to avoid: ${profile.monthly.avoid}`
      },
      {
        heading: 'Love, Family Ties & Vital Balance',
        paragraph: `${profile.monthly.loveMarriage} In domestic circles, ${profile.monthly.familyRelationships} Daily care around ${meta.bodyZone} keeps vigour steady: ${profile.monthly.health}`
      }
    ];
  }

  return [
    {
      heading: `${profile.name} (${profile.vedicName}) Annual Blueprint & Best Months`,
      paragraph: `${profile.yearly.overview} Peak supportive momentum builds across ${profile.yearly.bestMonths}. Major opportunities cluster around ${profile.yearly.opportunities}, while staying mindful through ${profile.yearly.challengingPeriods}.`
    },
    {
      heading: 'Career Trajectory, Enterprise & Long-Term Wealth',
      paragraph: `${profile.yearly.careerGrowth} For entrepreneurs and independent professionals, ${profile.yearly.business} Wealth stability strengthens as ${profile.yearly.moneyWealth}`
    },
    {
      heading: 'Relationships, Marriage, Education, Travel & Wellness',
      paragraph: `${profile.yearly.loveRelationships} ${profile.yearly.marriage} Within the household, ${profile.yearly.family} Study and travel paths remain rewarding: ${profile.yearly.education} ${profile.yearly.travel} Guard ${meta.bodyZone}: ${profile.yearly.healthWellness}`
    }
  ];
}
