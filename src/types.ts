export type NavTab = 
  | 'dashboard'
  | 'designer'
  | 'generator'
  | 'calculator'
  | 'troubleshooter'
  | 'marketing'
  | 'recipes';

export interface WaxProfile {
  id: string;
  name: string;
  type: 'Soy' | 'Paraffin-Soy Blend' | 'Beeswax' | 'Coconut-Soy' | 'Paraffin' | 'Rapeseed-Coconut';
  meltTempF: number;
  fragranceAddTempF: number;
  pourTempF: number;
  maxFragranceLoad: number; // percentage e.g. 10 for 10%
  recommendedFragranceLoad: number;
  cureDays: number;
  shrinkageRate: 'Low' | 'Medium' | 'High';
  densityMultiplier: number; // typically 0.86 - 0.90 for wax volume to weight
  description: string;
}

export interface CandleRecipe {
  id: string;
  name: string;
  subtitle: string;
  story: string;
  waxType: string;
  fragranceLoad: number;
  vesselCapacityOz: number;
  candleCount: number;
  topNotes: string[];
  midNotes: string[];
  baseNotes: string[];
  scentRatio?: string;
  wickRecommendation: string;
  meltTemp: string;
  fragranceAddTemp: string;
  pourTemp: string;
  cureTime: string;
  safetyNotes: string;
  marketingHeadline?: string;
  calculatedMetrics?: {
    totalBatchWeightOz: number;
    totalWaxOz: number;
    totalFragranceOz: number;
    perCandleWaxOz: number;
    perCandleFragranceOz: number;
    totalWaxGrams: number;
    totalFragranceGrams: number;
  };
  vesselType?: string;
  dyeColor?: string;
  createdAt: string;
}

export interface TroubleshootDefect {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  summary: string;
  imageUrl?: string;
  causes: string[];
  recommendedFix: string;
  nextPourSuggestion: string;
  pourVariablesToAdjust?: {
    wickAdjustment?: string;
    pourTemperature?: string;
    fragranceAddTemp?: string;
    cureTime?: string;
    fragranceLoadAdjustment?: string;
    vesselPrep?: string;
    stirTime?: string;
  };
}

export interface TestLogEntry {
  id: string;
  date: string;
  candleName: string;
  waxType: string;
  wickSize: string;
  fragranceName: string;
  fragrancePercent: number;
  vesselSize: string;
  cureDays: number;
  burnTestHour: number;
  meltPoolDiameterInches: number;
  meltPoolDepthInches: number;
  flameQuality: 'Steady & Calm' | 'Flickering' | 'Too High (>1.5")' | 'Drowning / Weak';
  hotThrowRating: number; // 1 to 5
  coldThrowRating: number; // 1 to 5
  defectsNoted: string[];
  resolutionNotes: string;
}

export interface MarketingPackage {
  collectionName: string;
  candleNames: string[];
  romanceStory: string;
  scentPyramidCopy: {
    top: string;
    heart: string;
    base: string;
  };
  packagingLabelText: string;
  socialCaption: string;
}
