import type {AffectiveAttributeKey, ExportMode, FormTab} from '../types/sca';

export type Language = 'fa' | 'en';

export interface Translations {
  appTitle: string;
  brandSubtitle: string;
  exportPdf: string;
  exportPdfShort: string;
  languageAria: string;
  tabs: Record<FormTab, string>;
  tabsShortMeta: {
    def: string;
    desc: string;
  };
  session: {
    title: string;
    defaultSubtitle: string;
    assessorName: string;
    assessorPlaceholder: string;
    date: string;
    purpose: string;
    purposePlaceholder: string;
  };
  samples: {
    title: string;
    addSample: string;
    samplePrefix: string;
    activeSample: string;
    of: string;
    duplicate: string;
    delete: string;
    sampleNoLabel: string;
    sampleNoPlaceholder: string;
    roastLevel: string;
    roastLight: string;
    roastMedium: string;
    roastDark: string;
    roastLabels: {
      light: string;
      mediumLight: string;
      medium: string;
      mediumDark: string;
      dark: string;
    };
  };
  tools: {
    backupJson: string;
    restoreJson: string;
    newSession: string;
    restoreAria: string;
  };
  toasts: {
    sampleAdded: string;
    sampleDuplicated: string;
    sampleDeleted: string;
    sessionReset: string;
    backupDownloaded: string;
    backupRestored: (count: number) => string;
    backupInvalid: string;
    alreadySelected: (term: string) => string;
    maxMainTastes: (max: number) => string;
    recommendedCata: (max: number) => string;
    unratedInitialized: (baseline: number) => string;
  };
  confirm: {
    cancel: string;
    deleteTitle: string;
    deleteMessage: (label: string) => string;
    deleteConfirm: string;
    resetTitle: string;
    resetMessage: string;
    resetConfirm: string;
  };
  offline: {
    banner: string;
  };
  pwa: {
    installApp: string;
    installIos: string;
    iosTitle: string;
    iosCloseAria: string;
    iosStep1: string;
    iosStep2: string;
    iosStep3: string;
    done: string;
  };
  intensity: {
    suffix: string;
    low: string;
    medium: string;
    high: string;
    zones: {
      Low: string;
      Medium: string;
      High: string;
    };
  };
  lexicon: {
    sensorySuffix: string;
    extrinsicSuffix: string;
    selectedSummary: (selectedCount: number, totalCount: number) => string;
    filterPlaceholder: string;
    chooseMatching: (count: number) => string;
    chooseAllSensory: (count: number) => string;
    chooseAllExtrinsic: (count: number) => string;
    customPlaceholder: string;
    add: string;
    emptyState: string;
    noMatches: string;
  };
  footer: {
    developedByLabel: string;
    developerName: string;
    atAcademy: string;
    reviewedByLabel: string;
    reviewerName: string;
  };
  physical: {
    bannerTag: string;
    totalFullDefects: string;
    cat1Short: string;
    cat2Short: string;
    specialtyGrade: string;
    specialtyPass: string;
    specialtyFail: string;
    sampleWeight: string;
    gramUnit: string;
    colorMoistureTitle: string;
    colorMoistureSub: string;
    colorLabel: string;
    moistureLabel: string;
    moisturePlaceholder: string;
    moistureHint: string;
    cat1Title: string;
    cat1Sub: string;
    cat2Title: string;
    cat2Sub: string;
    colDefect: string;
    colCount: string;
    colFullDef: string;
    ratioPrefix: string;
    totalCat1: string;
    totalCat2: string;
    screenTitle: string;
    screenSub: (grams: number) => string;
    weighedLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
  };
  descriptive: {
    officialCata: string;
    recommendedCount: (count: number, max: number) => string;
    fragranceAromaTitle: string;
    fragranceAromaSub: string;
    fragrance: string;
    aroma: string;
    faNotesPlaceholder: string;
    flavorAftertasteTitle: string;
    flavorAftertasteSub: string;
    flavor: string;
    aftertaste: string;
    mainTastesLabel: string;
    maxCount: (count: number, max: number) => string;
    flNotesPlaceholder: string;
    acidityTitle: string;
    aciditySub: string;
    acidityNotesPlaceholder: string;
    sweetnessTitle: string;
    sweetnessSub: string;
    sweetnessNotesPlaceholder: string;
    mouthfeelTitle: string;
    mouthfeelSub: string;
    mouthfeelCataLabel: string;
    mouthfeelLexiconLabel: string;
    mouthfeelNotesPlaceholder: string;
    notesLabel: string;
    otherNotesLabel: string;
    otherNotesPlaceholder: string;
  };
  affective: {
    bannerTitle: string;
    setUnratedTo6: string;
    hedonicSum: string;
    cupDeductions: string;
    formula: string;
    descriptiveRef: string;
    notRated: string;
    scaleMin: string;
    scaleMid: string;
    scaleMax: string;
    qualitySuffix: string;
    notePlaceholder: (attrLabel: string) => string;
    uniformityTitle: string;
    uniformitySub: string;
    nonUniformTitle: string;
    nonUniformMeta: (deduction: number) => string;
    defectiveTitle: string;
    defectiveMeta: (deduction: number) => string;
    defectTypeLabel: string;
    generalCommentsLabel: string;
    generalCommentsPlaceholder: string;
    attributes: Record<AffectiveAttributeKey, string>;
    hedonicLabels: Record<number, string>;
    tiers: {
      incomplete: string;
      outstanding: string;
      excellent: string;
      veryGood: string;
      belowSpecialty: string;
    };
  };
  extrinsic: {
    bannerTag: string;
    bannerTitle: string;
    bannerDesc: string;
    farmingTitle: string;
    farmingSub: string;
    farmingLexiconLabel: string;
    farmingInfoLabel: string;
    farmingInfoPlaceholder: string;
    processingTitle: string;
    processingSub: string;
    processingLexiconLabel: string;
    processingInfoLabel: string;
    processingInfoPlaceholder: string;
    tradingTitle: string;
    tradingSub: string;
    tradingLexiconLabel: string;
    tradingInfoLabel: string;
    tradingInfoPlaceholder: string;
    certTitle: string;
    certSub: string;
    certInfoLabel: string;
    certInfoPlaceholder: string;
    otherTitle: string;
    otherSub: string;
    awardsButton: string;
    otherInfoLabel: string;
    otherInfoPlaceholder: string;
  };
  exportModal: {
    title: string;
    subtitle: (count: number) => string;
    closeAria: string;
    printHint: string;
    previewSheet: string;
    hidePreview: string;
    cancel: string;
    printCta: string;
    options: Record<ExportMode, {title: string; description: string}>;
  };
  printSheet: {
    headerSuper: string;
    name: string;
    date: string;
    purpose: string;
    pageOf: (current: number, total: number) => string;
    sampleNo: string;
    sampleWeight: string;
    moisture: string;
    roastLevel: string;
    color: string;
    cntFull: string;
    totalCat1: string;
    totalCat2: string;
    totalGreenDefects: string;
    specialtyPass: string;
    specialtyFail: string;
    screenSize: string;
    total: string;
    notes: string;
    intensity: string;
    low: string;
    medium: string;
    high: string;
    mainTastes: string;
    impressionOfQuality: string;
    scaleMin: string;
    scaleMid: string;
    scaleMax: string;
    nonUniform: string;
    defective: string;
    defects: string;
    comments: string;
    finalCvaScore: string;
    ratedCount: (count: number) => string;
    extrinsicBar: string;
    awards: string;
    part1Title: string;
    part2Title: string;
    pageTitles: Record<'physical' | 'descriptive' | 'affective' | 'extrinsic' | 'combined', string>;
    versionLabels: Record<'physical' | 'descriptive' | 'affective' | 'extrinsic' | 'combined', string>;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    appTitle: 'KIA ACADEMY | SCA Coffee Value Assessment',
    brandSubtitle: 'SCA Coffee Value Assessment',
    exportPdf: 'Export PDF',
    exportPdfShort: 'PDF',
    languageAria: 'App language',
    tabs: {
      physical: 'Physical',
      descriptive: 'Descriptive',
      affective: 'Affective',
      extrinsic: 'Extrinsic',
    },
    tabsShortMeta: {
      def: 'def',
      desc: 'desc',
    },
    session: {
      title: 'Session Details',
      defaultSubtitle: 'All 4 Official SCA CVA Forms',
      assessorName: 'Assessor Name',
      assessorPlaceholder: 'Full name',
      date: 'Date',
      purpose: 'Purpose',
      purposePlaceholder: 'Green Buying, Roast QC, KIA Training...',
    },
    samples: {
      title: 'Samples',
      addSample: 'Add Sample',
      samplePrefix: 'Sample',
      activeSample: 'Active Sample',
      of: 'of',
      duplicate: 'Duplicate',
      delete: 'Delete',
      sampleNoLabel: 'Sample No. / Lot Code',
      sampleNoPlaceholder: 'e.g. A-101 or Ethiopia Guji Washed',
      roastLevel: 'Roast Level',
      roastLight: 'Light',
      roastMedium: 'Medium',
      roastDark: 'Dark',
      roastLabels: {
        light: 'Light',
        mediumLight: 'Medium-Light',
        medium: 'Medium',
        mediumDark: 'Medium-Dark',
        dark: 'Dark',
      },
    },
    tools: {
      backupJson: 'Backup JSON',
      restoreJson: 'Restore JSON',
      newSession: 'New Session',
      restoreAria: 'Restore session from JSON file',
    },
    toasts: {
      sampleAdded: 'Added new coffee sample',
      sampleDuplicated: 'Sample duplicated',
      sampleDeleted: 'Sample deleted',
      sessionReset: 'Started a new cupping session',
      backupDownloaded: 'Session backup downloaded (JSON)',
      backupRestored: (count) => `Restored ${count} sample(s) from backup`,
      backupInvalid: 'Invalid session backup file',
      alreadySelected: (term) => `"${term}" is already selected`,
      maxMainTastes: (max) => `Maximum ${max} selections allowed for Main Tastes`,
      recommendedCata: (max) => `SCA guideline recommends up to ${max} CATA selections here`,
      unratedInitialized: (baseline) => `Unrated attributes initialized to ${baseline}`,
    },
    confirm: {
      cancel: 'Cancel',
      deleteTitle: 'Delete this sample?',
      deleteMessage: (label) =>
        `Remove "${label}" and all of its CVA data across all 4 forms?`,
      deleteConfirm: 'Delete Sample',
      resetTitle: 'Start a new session?',
      resetMessage:
        'This clears all current samples and scores from this device while keeping your assessor name.',
      resetConfirm: 'Reset Session',
    },
    offline: {
      banner: 'Offline Mode · Saved locally on device',
    },
    pwa: {
      installApp: 'Install App',
      installIos: 'Install on iOS',
      iosTitle: 'Install on iPhone or iPad',
      iosCloseAria: 'Close installation guide',
      iosStep1: '1. Tap the Share button in Safari toolbar.',
      iosStep2: '2. Scroll down and select Add to Home Screen.',
      iosStep3: '3. Tap Add to launch KIA CVA offline like a native app.',
      done: 'Done',
    },
    intensity: {
      suffix: 'Intensity',
      low: 'Low',
      medium: 'Medium',
      high: 'High',
      zones: {
        Low: 'Low',
        Medium: 'Medium',
        High: 'High',
      },
    },
    lexicon: {
      sensorySuffix: 'Sensory Lexicon',
      extrinsicSuffix: 'Lexicon',
      selectedSummary: (sel, total) => `${sel} selected · ${total} terms available`,
      filterPlaceholder: 'Filter vocabulary...',
      chooseMatching: (count) => `Choose from ${count} matching terms...`,
      chooseAllSensory: (count) => `Choose from ${count} sensory descriptors...`,
      chooseAllExtrinsic: (count) => `Choose from ${count} standard options...`,
      customPlaceholder: 'Add custom descriptor...',
      add: 'Add',
      emptyState:
        'No descriptors selected yet. Pick from the menu above or enter a custom note.',
      noMatches: 'No matching terms found.',
    },
    footer: {
      developedByLabel: 'Created & Developed by:',
      developerName: 'RASOUL ZARIFI',
      atAcademy: 'at KIA ACADEMY',
      reviewedByLabel: 'Final Review & Editing:',
      reviewerName: 'REZA KOSAR',
    },
    physical: {
      bannerTag: 'SCA Physical Form · Alpha V1.1',
      totalFullDefects: 'Total Full Defects',
      cat1Short: 'Cat 1',
      cat2Short: 'Cat 2',
      specialtyGrade: 'Specialty Green Grade',
      specialtyPass: 'Pass (0 Cat 1, ≤ 5 Cat 2)',
      specialtyFail: 'Below Specialty Limit',
      sampleWeight: 'Sample Weight',
      gramUnit: 'g',
      colorMoistureTitle: 'Green Coffee Color & Moisture',
      colorMoistureSub: 'Visual & Water Content',
      colorLabel: 'Color (Select observed tones)',
      moistureLabel: 'Moisture Content',
      moisturePlaceholder: 'e.g. 11.2',
      moistureHint: 'Standard specialty green range: 10.0% – 12.0%',
      cat1Title: 'Category 1 Defects',
      cat1Sub: 'Primary defects (0 allowed for Specialty Grade)',
      cat2Title: 'Category 2 Defects',
      cat2Sub: 'Secondary defects (up to 5 full defects for Specialty)',
      colDefect: 'Defect',
      colCount: 'Count',
      colFullDef: 'Full Def.',
      ratioPrefix: 'Ratio',
      totalCat1: 'Total Category 1 Defects',
      totalCat2: 'Total Category 2 Defects',
      screenTitle: 'Screen Size Distribution (#10 – #23)',
      screenSub: (grams) =>
        `Enter retained grams per screen; percentages calculate from ${grams}g sample`,
      weighedLabel: 'Weighed',
      notesLabel: 'Physical Assessment Notes',
      notesPlaceholder:
        'Water activity (aw), density (g/L), green bean odor, quakers, or packaging observations...',
    },
    descriptive: {
      officialCata: 'Official CATA Checkboxes',
      recommendedCount: (count, max) => `${count} / ${max} recommended`,
      fragranceAromaTitle: 'Fragrance & Aroma',
      fragranceAromaSub: 'Dry & Wet Olfactory',
      fragrance: 'Fragrance',
      aroma: 'Aroma',
      faNotesPlaceholder: 'Record dry fragrance and crust-break aroma impressions...',
      flavorAftertasteTitle: 'Flavor & Aftertaste',
      flavorAftertasteSub: 'Retronasal & Finish',
      flavor: 'Flavor',
      aftertaste: 'Aftertaste',
      mainTastesLabel: 'Main Tastes (Select up to 2)',
      maxCount: (count, max) => `${count} / ${max} max`,
      flNotesPlaceholder:
        'Record flavor evolution across hot, warm, and cool stages...',
      acidityTitle: 'Acidity',
      aciditySub: 'Type & Brightness',
      acidityNotesPlaceholder:
        'Acidity character, structure, and temperature changes...',
      sweetnessTitle: 'Sweetness',
      sweetnessSub: 'Character & Persistence',
      sweetnessNotesPlaceholder: 'Sweetness perception and balance notes...',
      mouthfeelTitle: 'Mouthfeel',
      mouthfeelSub: 'Weight & Tactile Texture',
      mouthfeelCataLabel: 'Mouthfeel CATA Checkboxes',
      mouthfeelLexiconLabel: 'Mouthfeel & Body',
      mouthfeelNotesPlaceholder: 'Body weight, tactile finish, and viscosity notes...',
      notesLabel: 'Notes',
      otherNotesLabel: 'Other Notes',
      otherNotesPlaceholder:
        'Additional sensory observations across temperature stages...',
    },
    affective: {
      bannerTitle: 'SCA CVA Affective Score',
      setUnratedTo6: 'Set Unrated to 6',
      hedonicSum: 'Hedonic Sum',
      cupDeductions: 'Cup Deductions',
      formula: 'Formula: 0.65625 × Sum + 52.75 − 2u − 4d (0.25 step)',
      descriptiveRef: 'Descriptive',
      notRated: 'Not rated',
      scaleMin: '1 · Extremely Low',
      scaleMid: '5 · Neutral',
      scaleMax: '9 · Extremely High',
      qualitySuffix: 'Quality',
      notePlaceholder: (attrLabel) => `Qualitative notes for ${attrLabel.toLowerCase()}...`,
      uniformityTitle: 'Cup Uniformity & Defects',
      uniformitySub: '5-Cup Standard Protocol',
      nonUniformTitle: 'Non-Uniform Cups',
      nonUniformMeta: (deduction) => `-2 pts per cup · Current: -${deduction}`,
      defectiveTitle: 'Defective Cups',
      defectiveMeta: (deduction) => `-4 pts per cup · Current: -${deduction}`,
      defectTypeLabel: 'Defect Type',
      generalCommentsLabel: 'General Comments',
      generalCommentsPlaceholder:
        'Overall quality summary, roasting recommendations, or purchasing notes...',
      attributes: {
        fragrance: 'Fragrance',
        aroma: 'Aroma',
        flavor: 'Flavor',
        aftertaste: 'Aftertaste',
        acidity: 'Acidity',
        sweetness: 'Sweetness',
        mouthfeel: 'Mouthfeel',
        overall: 'Overall',
      },
      hedonicLabels: {
        1: 'Extremely Low',
        2: 'Very Low',
        3: 'Moderately Low',
        4: 'Slightly Low',
        5: 'Neither High nor Low',
        6: 'Slightly High',
        7: 'Moderately High',
        8: 'Very High',
        9: 'Extremely High',
      },
      tiers: {
        incomplete: 'Incomplete',
        outstanding: 'Outstanding',
        excellent: 'Excellent',
        veryGood: 'Very Good · Specialty',
        belowSpecialty: 'Below Specialty',
      },
    },
    extrinsic: {
      bannerTag: 'SCA Extrinsic Form · Version 2 (October 2025)',
      bannerTitle: 'Traceability, Provenance & Commercial Attributes',
      bannerDesc:
        'Check each extrinsic attribute disclosed for this coffee and record relevant details or select standardized provenance descriptors.',
      farmingTitle: 'Farming',
      farmingSub: 'Origin, Producer & Botany',
      farmingLexiconLabel: 'Origin, Species & Variety',
      farmingInfoLabel: 'Relevant Farming Information',
      farmingInfoPlaceholder:
        'Country, region, elevation (masl), farm/co-op name, producer, species, variety, harvest year...',
      processingTitle: 'Processing',
      processingSub: 'Milling, Fermentation & Drying',
      processingLexiconLabel: 'Processing & Fermentation',
      processingInfoLabel: 'Relevant Processing Information',
      processingInfoPlaceholder:
        'Washing station, dry mill, fermentation hours/temperature, drying beds, decaf method...',
      tradingTitle: 'Trading',
      tradingSub: 'Grade, Pricing & Supply Chain',
      tradingLexiconLabel: 'Grade & Packaging',
      tradingInfoLabel: 'Relevant Trading Information',
      tradingInfoPlaceholder:
        'ICO lot number, importer/exporter, FOB or farm gate price, lot size (bags/kg)...',
      certTitle: 'Certifications',
      certSub: 'Third-Party Standards',
      certInfoLabel: 'Relevant Certification Information',
      certInfoPlaceholder:
        'Certificate IDs, certifying body, validity dates, or additional sustainability claims...',
      otherTitle: 'Other',
      otherSub: 'Awards & Distinctions',
      awardsButton: 'Awards (Cup of Excellence, Best of Panama, etc.)',
      otherInfoLabel: 'Other Relevant Information',
      otherInfoPlaceholder:
        'Competition placements, producer story, social impact programs, or special lot context...',
    },
    exportModal: {
      title: 'Export Official SCA PDF',
      subtitle: (count) => `${count} ${count === 1 ? 'sample' : 'samples'} · A4 Portrait`,
      closeAria: 'Close export modal',
      printHint:
        'Enable Background Graphics in your browser print dialog to preserve intensity bars.',
      previewSheet: 'Preview Sheet',
      hidePreview: 'Hide Preview',
      cancel: 'Cancel',
      printCta: 'Save as PDF / Print',
      options: {
        all: {
          title: 'All 4 CVA Forms (Complete Packet)',
          description: 'Physical, Descriptive, Affective, and Extrinsic sheets',
        },
        combined: {
          title: 'Combined Form (Descriptive + Affective)',
          description: 'Official side-by-side 1-page cupping sheet per sample',
        },
        physical: {
          title: 'Physical Form Only',
          description: 'Green color, moisture %, Cat 1 & 2 defects, and screen sizes',
        },
        descriptive: {
          title: 'Descriptive Form Only',
          description: '0–15 intensity scales, CATA checkboxes, lexicon, and notes',
        },
        affective: {
          title: 'Affective Form Only',
          description: '1–9 hedonic scores, cup defects, and final CVA score',
        },
        extrinsic: {
          title: 'Extrinsic Form Only',
          description: 'Farming, Processing, Trading, Certifications, and Awards',
        },
      },
    },
    printSheet: {
      headerSuper: 'SCA Coffee Value Assessment',
      name: 'Name:',
      date: 'Date:',
      purpose: 'Purpose:',
      pageOf: (cur, total) => `Page ${cur} of ${total}`,
      sampleNo: 'SAMPLE NO.',
      sampleWeight: 'SAMPLE WEIGHT',
      moisture: 'MOISTURE',
      roastLevel: 'ROAST LEVEL',
      color: 'COLOR:',
      cntFull: 'Cnt / Full',
      totalCat1: 'Total Cat 1',
      totalCat2: 'Total Cat 2',
      totalGreenDefects: 'TOTAL GREEN DEFECTS:',
      specialtyPass: 'Specialty Green Grade: PASS',
      specialtyFail: 'Below Specialty Limit',
      screenSize: 'Screen Size',
      total: 'Total',
      notes: 'Notes',
      intensity: 'Intensity',
      low: 'LOW',
      medium: 'MEDIUM',
      high: 'HIGH',
      mainTastes: 'Main Tastes (2)',
      impressionOfQuality: 'IMPRESSION OF QUALITY',
      scaleMin: '1: Extremely Low',
      scaleMid: '5: Neutral',
      scaleMax: '9: Extremely High',
      nonUniform: 'Non-Uniform (-2):',
      defective: 'Defective (-4):',
      defects: 'Defects:',
      comments: 'Comments:',
      finalCvaScore: 'FINAL CVA SCORE',
      ratedCount: (count) => `${count}/8 Rated`,
      extrinsicBar: 'Extrinsic Attributes & Relevant Information',
      awards: 'Awards',
      part1Title: 'Part 1 · Descriptive Assessment',
      part2Title: 'Part 2 · Affective Assessment (1–9)',
      pageTitles: {
        physical: 'Physical Form',
        descriptive: 'Descriptive Form',
        affective: 'Affective Form',
        extrinsic: 'Extrinsic Form',
        combined: 'Combined Form (Descriptive & Affective)',
      },
      versionLabels: {
        physical: 'SCA Coffee Value Assessment · Physical Form (Alpha V1.1, May 2025)',
        descriptive: 'SCA Coffee Value Assessment · Descriptive Form (Version 2, June 2024)',
        affective: 'SCA Coffee Value Assessment · Affective Form (Version 2, June 2024)',
        extrinsic: 'SCA Coffee Value Assessment · Extrinsic Form (Version 2, October 2025)',
        combined: 'SCA Coffee Value Assessment · Combined Form (Version 2, June 2024)',
      },
    },
  },

  fa: {
    appTitle: 'آکادمی کیا | ارزیابی ارزش قهوه SCA',
    brandSubtitle: 'ارزیابی ارزش قهوه SCA',
    exportPdf: 'خروجی PDF',
    exportPdfShort: 'PDF',
    languageAria: 'زبان برنامه',
    tabs: {
      physical: 'فیزیکی',
      descriptive: 'توصیفی',
      affective: 'عاطفی',
      extrinsic: 'بیرونی',
    },
    tabsShortMeta: {
      def: 'ضایعه',
      desc: 'توصیفی',
    },
    session: {
      title: 'مشخصات جلسه',
      defaultSubtitle: 'هر ۴ فرم رسمی ارزیابی SCA CVA',
      assessorName: 'نام ارزیاب',
      assessorPlaceholder: 'نام و نام خانوادگی',
      date: 'تاریخ',
      purpose: 'هدف ارزیابی',
      purposePlaceholder: 'خرید دانه سبز، کنترل کیفیت برشته‌کاری، آموزش کیا...',
    },
    samples: {
      title: 'نمونه‌ها',
      addSample: 'افزودن نمونه',
      samplePrefix: 'نمونه',
      activeSample: 'نمونه فعال',
      of: 'از',
      duplicate: 'تکثیر',
      delete: 'حذف',
      sampleNoLabel: 'شماره نمونه / کد لات',
      sampleNoPlaceholder: 'مثلاً A-101 یا اتیوپی گوجی شسته',
      roastLevel: 'درجه برشته‌کاری',
      roastLight: 'روشن',
      roastMedium: 'متوسط',
      roastDark: 'تیره',
      roastLabels: {
        light: 'روشن (Light)',
        mediumLight: 'متوسط-روشن',
        medium: 'متوسط (Medium)',
        mediumDark: 'متوسط-تیره',
        dark: 'تیره (Dark)',
      },
    },
    tools: {
      backupJson: 'پشتیبان JSON',
      restoreJson: 'بازیابی JSON',
      newSession: 'جلسه جدید',
      restoreAria: 'بازیابی جلسه از فایل JSON',
    },
    toasts: {
      sampleAdded: 'نمونه قهوه جدید اضافه شد',
      sampleDuplicated: 'نمونه تکثیر شد',
      sampleDeleted: 'نمونه حذف شد',
      sessionReset: 'جلسه کاپینگ جدید آغاز شد',
      backupDownloaded: 'فایل پشتیبان جلسه (JSON) دانلود شد',
      backupRestored: (count) => `${count} نمونه از فایل پشتیبان بازیابی شد`,
      backupInvalid: 'فایل پشتیبان معتبر نیست',
      alreadySelected: (term) => `«${term}» قبلاً انتخاب شده است`,
      maxMainTastes: (max) => `حداکثر ${max} طعم اصلی قابل انتخاب است`,
      recommendedCata: (max) => `راهنمای SCA حداکثر ${max} مورد CATA را پیشنهاد می‌کند`,
      unratedInitialized: (baseline) => `شاخص‌های امتیازدهی‌نشده روی ${baseline} تنظیم شدند`,
    },
    confirm: {
      cancel: 'انصراف',
      deleteTitle: 'حذف این نمونه؟',
      deleteMessage: (label) =>
        `آیا «${label}» و تمام داده‌های آن در هر ۴ فرم CVA حذف شود؟`,
      deleteConfirm: 'حذف نمونه',
      resetTitle: 'شروع جلسه جدید؟',
      resetMessage:
        'همه نمونه‌ها و امتیازهای فعلی از این دستگاه پاک می‌شوند اما نام ارزیاب حفظ خواهد شد.',
      resetConfirm: 'پاک‌سازی جلسه',
    },
    offline: {
      banner: 'حالت آفلاین · ذخیره خودکار روی دستگاه',
    },
    pwa: {
      installApp: 'نصب اپلیکیشن',
      installIos: 'نصب روی آیفون',
      iosTitle: 'نصب روی آیفون یا آیپد',
      iosCloseAria: 'بستن راهنمای نصب',
      iosStep1: '۱. در نوار پایین مرورگر سافاری روی دکمه Share بزنید.',
      iosStep2: '۲. به پایین اسکرول کرده و Add to Home Screen را انتخاب کنید.',
      iosStep3: '۳. روی Add بزنید تا اپ KIA CVA به‌صورت آفلاین در صفحه اصلی نصب شود.',
      done: 'متوجه شدم',
    },
    intensity: {
      suffix: 'شدت',
      low: 'کم',
      medium: 'متوسط',
      high: 'زیاد',
      zones: {
        Low: 'کم',
        Medium: 'متوسط',
        High: 'زیاد',
      },
    },
    lexicon: {
      sensorySuffix: 'واژگان حسی (Lexicon)',
      extrinsicSuffix: 'واژگان استاندارد',
      selectedSummary: (sel, total) => `${sel} انتخاب‌شده · ${total} واژه موجود`,
      filterPlaceholder: 'جست‌وجوی واژگان (فارسی یا انگلیسی)...',
      chooseMatching: (count) => `انتخاب از میان ${count} مورد منطبق...`,
      chooseAllSensory: (count) => `انتخاب از میان ${count} توصیف‌گر حسی...`,
      chooseAllExtrinsic: (count) => `انتخاب از میان ${count} گزینه استاندارد...`,
      customPlaceholder: 'افزودن توصیف‌گر دلخواه...',
      add: 'افزودن',
      emptyState:
        'هنوز توصیف‌گری انتخاب نشده است. از منوی بالا انتخاب کنید یا عبارت دلخواه بنویسید.',
      noMatches: 'موردی با این جست‌وجو یافت نشد.',
    },
    footer: {
      developedByLabel: 'ایجاد و توسعه توسط:',
      developerName: 'رسول ظریفی',
      atAcademy: 'در کیا آکادمی',
      reviewedByLabel: 'بازبینی و ویرایش نهایی:',
      reviewerName: 'رضا کوثر',
    },
    physical: {
      bannerTag: 'فرم ارزیابی فیزیکی SCA · نسخه آلفا V1.1',
      totalFullDefects: 'مجموع ضایعات کامل',
      cat1Short: 'دسته ۱',
      cat2Short: 'دسته ۲',
      specialtyGrade: 'رتبه دانه سبز تخصصی (Specialty)',
      specialtyPass: 'قبول (۰ دسته ۱ و حداکثر ۵ دسته ۲)',
      specialtyFail: 'پایین‌تر از حد قهوه تخصصی',
      sampleWeight: 'وزن نمونه',
      gramUnit: 'گرم',
      colorMoistureTitle: 'رنگ دانه سبز و رطوبت',
      colorMoistureSub: 'ارزیابی ظاهری و درصد آب',
      colorLabel: 'رنگ دانه (طیف‌های مشاهده‌شده را انتخاب کنید)',
      moistureLabel: 'درصد رطوبت',
      moisturePlaceholder: 'مثلاً 11.2',
      moistureHint: 'بازه استاندارد قهوه سبز تخصصی: ۱۰.۰٪ تا ۱۲.۰٪',
      cat1Title: 'ضایعات دسته ۱ (اصلی)',
      cat1Sub: 'ضایعات اولیه (حداکثر ۰ برای گرید تخصصی)',
      cat2Title: 'ضایعات دسته ۲ (فرعی)',
      cat2Sub: 'ضایعات ثانویه (حداکثر ۵ ضایعه کامل برای گرید تخصصی)',
      colDefect: 'نوع ضایعه',
      colCount: 'تعداد',
      colFullDef: 'ضایعه کامل',
      ratioPrefix: 'نسبت',
      totalCat1: 'مجموع ضایعات دسته ۱',
      totalCat2: 'مجموع ضایعات دسته ۲',
      screenTitle: 'توزیع سایز الک (Screen #10 تا #23)',
      screenSub: (grams) =>
        `وزن باقی‌مانده روی هر الک را به گرم وارد کنید؛ درصدها بر مبنای نمونه ${grams} گرمی محاسبه می‌شوند`,
      weighedLabel: 'وزن‌کشی‌شده',
      notesLabel: 'یادداشت‌های ارزیابی فیزیکی',
      notesPlaceholder:
        'فعالیت آبی (aw)، چگالی (g/L)، بوی دانه سبز، کوئیکرها یا مشاهدات بسته‌بندی...',
    },
    descriptive: {
      officialCata: 'گزینه‌های رسمی CATA',
      recommendedCount: (count, max) => `${count} از ${max} مورد پیشنهادی`,
      fragranceAromaTitle: 'رایحه خشک و عطر خیس (Fragrance & Aroma)',
      fragranceAromaSub: 'بویایی خشک و پس از دم‌کشی',
      fragrance: 'رایحه خشک (Fragrance)',
      aroma: 'عطر خیس (Aroma)',
      faNotesPlaceholder: 'برداشت‌های بویایی از ساب خشک و لحظه شکستن کراست را ثبت کنید...',
      flavorAftertasteTitle: 'طعم و پس‌مزه (Flavor & Aftertaste)',
      flavorAftertasteSub: 'طعم پس‌بینی و ماندگاری پایان',
      flavor: 'طعم (Flavor)',
      aftertaste: 'پس‌مزه (Aftertaste)',
      mainTastesLabel: 'طعم‌های اصلی (حداکثر ۲ مورد)',
      maxCount: (count, max) => `حداکثر ${count} / ${max}`,
      flNotesPlaceholder: 'تغییرات طعم در دماهای داغ، ولرم و خنک را یادداشت کنید...',
      acidityTitle: 'اسیدیته (Acidity)',
      aciditySub: 'نوع و شفافیت اسیدیته',
      acidityNotesPlaceholder: 'کاراکتر اسیدیته، ساختار و تغییرات آن با کاهش دما...',
      sweetnessTitle: 'شیرینی (Sweetness)',
      sweetnessSub: 'جنس و ماندگاری شیرینی',
      sweetnessNotesPlaceholder: 'یادداشت‌های درک شیرینی و تعادل در فنجان...',
      mouthfeelTitle: 'بافت دهانی (Mouthfeel)',
      mouthfeelSub: 'وزن، بادی و حس لامسه دهانی',
      mouthfeelCataLabel: 'گزینه‌های CATA بافت دهانی',
      mouthfeelLexiconLabel: 'بافت دهانی و بادی',
      mouthfeelNotesPlaceholder: 'وزن بادی، پایان لمسی و ویسکوزیته قهوه...',
      notesLabel: 'یادداشت‌ها',
      otherNotesLabel: 'سایر یادداشت‌ها',
      otherNotesPlaceholder: 'سایر مشاهدات حسی در مراحل مختلف دمایی...',
    },
    affective: {
      bannerTitle: 'امتیاز نهایی عاطفی SCA CVA',
      setUnratedTo6: 'تنظیم امتیازدهی‌نشده‌ها روی ۶',
      hedonicSum: 'مجموع هدونیک',
      cupDeductions: 'کسر امتیاز فنجان‌ها',
      formula: 'فرمول: 0.65625 × مجموع + 52.75 − 2u − 4d (گام 0.25)',
      descriptiveRef: 'شدت توصیفی',
      notRated: 'امتیازدهی نشده',
      scaleMin: '۱ · بسیار پایین',
      scaleMid: '۵ · خنثی',
      scaleMax: '۹ · بسیار بالا',
      qualitySuffix: 'کیفیت',
      notePlaceholder: (attrLabel) => `یادداشت کیفی برای ${attrLabel}...`,
      uniformityTitle: 'یکنواختی و فنجان‌های معیوب',
      uniformitySub: 'پروتکل استاندارد ۵ فنجان',
      nonUniformTitle: 'فنجان‌های غیریکنواخت',
      nonUniformMeta: (deduction) => `۲- امتیاز به ازای هر فنجان · فعلی: -${deduction}`,
      defectiveTitle: 'فنجان‌های معیوب (Defective)',
      defectiveMeta: (deduction) => `۴- امتیاز به ازای هر فنجان · فعلی: -${deduction}`,
      defectTypeLabel: 'نوع عیب فنجان',
      generalCommentsLabel: 'توضیحات کلی',
      generalCommentsPlaceholder:
        'جمع‌بندی کلی کیفیت، پیشنهادهای برشته‌کاری یا یادداشت‌های خرید...',
      attributes: {
        fragrance: 'رایحه خشک (Fragrance)',
        aroma: 'عطر خیس (Aroma)',
        flavor: 'طعم (Flavor)',
        aftertaste: 'پس‌مزه (Aftertaste)',
        acidity: 'اسیدیته (Acidity)',
        sweetness: 'شیرینی (Sweetness)',
        mouthfeel: 'بافت دهانی (Mouthfeel)',
        overall: 'ارزیابی کلی (Overall)',
      },
      hedonicLabels: {
        1: 'بسیار پایین',
        2: 'خیلی پایین',
        3: 'نسبتاً پایین',
        4: 'کمی پایین',
        5: 'نه بالا و نه پایین (خنثی)',
        6: 'کمی بالا',
        7: 'نسبتاً بالا',
        8: 'خیلی بالا',
        9: 'بسیار بالا (فوق‌العاده)',
      },
      tiers: {
        incomplete: 'ناتمام',
        outstanding: 'فوق‌العاده (Outstanding)',
        excellent: 'عالی (Excellent)',
        veryGood: 'بسیار خوب · تخصصی',
        belowSpecialty: 'زیر گرید تخصصی',
      },
    },
    extrinsic: {
      bannerTag: 'فرم ویژگی‌های بیرونی SCA · نسخه ۲ (اکتبر ۲۰۲۵)',
      bannerTitle: 'رهگیری، خاستگاه و ویژگی‌های تجاری',
      bannerDesc:
        'هر ویژگی بیرونی که برای این قهوه اعلام شده را تیک بزنید و جزئیات مربوطه یا واژگان استاندارد خاستگاه را ثبت کنید.',
      farmingTitle: 'کشاورزی و مزرعه (Farming)',
      farmingSub: 'خاستگاه، تولیدکننده و گیاه‌شناسی',
      farmingLexiconLabel: 'خاستگاه، گونه و جوره',
      farmingInfoLabel: 'اطلاعات مرتبط با کشاورزی',
      farmingInfoPlaceholder:
        'کشور، منطقه، ارتفاع (متر)، نام مزرعه یا تعاونی، تولیدکننده، گونه، جوره، سال برداشت...',
      processingTitle: 'پردازش (Processing)',
      processingSub: 'ایستگاه خشک‌کردن، تخمیر و خشک‌سازی',
      processingLexiconLabel: 'پردازش و تخمیر',
      processingInfoLabel: 'اطلاعات مرتبط با پردازش',
      processingInfoPlaceholder:
        'ایستگاه شست‌وشو، ایستگاه خشک‌کردن، ساعت و دمای تخمیر، تخت خشک‌کن، روش کافئین‌زدایی...',
      tradingTitle: 'تجارت و عرضه (Trading)',
      tradingSub: 'گرید، قیمت‌گذاری و زنجیره تأمین',
      tradingLexiconLabel: 'گرید و بسته‌بندی',
      tradingInfoLabel: 'اطلاعات مرتبط با تجارت',
      tradingInfoPlaceholder:
        'شماره لات ICO، واردکننده/صادرکننده، قیمت FOB یا سر مزرعه، حجم لات (کیسه/کیلوگرم)...',
      certTitle: 'گواهینامه‌ها (Certifications)',
      certSub: 'استانداردهای شخص ثالث',
      certInfoLabel: 'اطلاعات مرتبط با گواهینامه‌ها',
      certInfoPlaceholder:
        'شناسه گواهینامه، نهاد صادرکننده، تاریخ اعتبار یا ادعاهای پایداری...',
      otherTitle: 'سایر موارد',
      otherSub: 'جوایز و افتخارات',
      awardsButton: 'جوایز (Cup of Excellence، Best of Panama و غیره)',
      otherInfoLabel: 'سایر اطلاعات مرتبط',
      otherInfoPlaceholder:
        'رتبه‌های مسابقه‌ای، داستان تولیدکننده، برنامه‌های اثر اجتماعی یا ویژگی‌های خاص لات...',
    },
    exportModal: {
      title: 'خروجی رسمی PDF فرم‌های SCA',
      subtitle: (count) => `${count} نمونه · قطع A4 عمودی`,
      closeAria: 'بستن پنجره خروجی',
      printHint:
        'در پنجره چاپ مرورگر گزینه Background Graphics را فعال کنید تا نمودار شدت و رنگ‌ها حفظ شوند.',
      previewSheet: 'پیش‌نمایش برگه',
      hidePreview: 'بستن پیش‌نمایش',
      cancel: 'انصراف',
      printCta: 'ذخیره PDF / چاپ',
      options: {
        all: {
          title: 'هر ۴ فرم CVA (پکیج کامل)',
          description: 'برگه‌های فیزیکی، توصیفی، عاطفی و بیرونی',
        },
        combined: {
          title: 'فرم ترکیبی (توصیفی + عاطفی)',
          description: 'برگه رسمی تک‌صفحه‌ای در کنار هم برای هر نمونه',
        },
        physical: {
          title: 'فقط فرم فیزیکی',
          description: 'رنگ دانه سبز، رطوبت، ضایعات دسته ۱ و ۲ و سایز الک',
        },
        descriptive: {
          title: 'فقط فرم توصیفی',
          description: 'مقیاس شدت ۰ تا ۱۵، گزینه‌های CATA، واژگان و یادداشت‌ها',
        },
        affective: {
          title: 'فقط فرم عاطفی',
          description: 'امتیازهای هدونیک ۱ تا ۹، فنجان‌های معیوب و امتیاز نهایی CVA',
        },
        extrinsic: {
          title: 'فقط فرم بیرونی',
          description: 'کشاورزی، پردازش، تجارت، گواهینامه‌ها و جوایز',
        },
      },
    },
    printSheet: {
      headerSuper: 'ارزیابی ارزش قهوه SCA',
      name: 'نام:',
      date: 'تاریخ:',
      purpose: 'هدف:',
      pageOf: (cur, total) => `صفحه ${cur} از ${total}`,
      sampleNo: 'شماره نمونه',
      sampleWeight: 'وزن نمونه',
      moisture: 'رطوبت',
      roastLevel: 'درجه برشت',
      color: 'رنگ:',
      cntFull: 'تعداد / کامل',
      totalCat1: 'مجموع دسته ۱',
      totalCat2: 'مجموع دسته ۲',
      totalGreenDefects: 'مجموع ضایعات سبز:',
      specialtyPass: 'گرید تخصصی دانه سبز: قبول',
      specialtyFail: 'پایین‌تر از حد تخصصی',
      screenSize: 'سایز الک',
      total: 'مجموع',
      notes: 'یادداشت‌ها',
      intensity: 'شدت',
      low: 'کم',
      medium: 'متوسط',
      high: 'زیاد',
      mainTastes: 'طعم اصلی (۲)',
      impressionOfQuality: 'برداشت از کیفیت',
      scaleMin: '۱: بسیار پایین',
      scaleMid: '۵: خنثی',
      scaleMax: '۹: بسیار بالا',
      nonUniform: 'غیریکنواخت (۲-):',
      defective: 'معیوب (۴-):',
      defects: 'عیوب:',
      comments: 'توضیحات:',
      finalCvaScore: 'امتیاز نهایی CVA',
      ratedCount: (count) => `${count}/8 ثبت‌شده`,
      extrinsicBar: 'ویژگی‌های بیرونی و اطلاعات مرتبط',
      awards: 'جوایز',
      part1Title: 'بخش ۱ · ارزیابی توصیفی',
      part2Title: 'بخش ۲ · ارزیابی عاطفی (۱ تا ۹)',
      pageTitles: {
        physical: 'فرم فیزیکی (Physical Form)',
        descriptive: 'فرم توصیفی (Descriptive Form)',
        affective: 'فرم عاطفی (Affective Form)',
        extrinsic: 'فرم بیرونی (Extrinsic Form)',
        combined: 'فرم ترکیبی (توصیفی و عاطفی)',
      },
      versionLabels: {
        physical: 'ارزیابی ارزش قهوه SCA · فرم فیزیکی (آلفا V1.1، مه ۲۰۲۵)',
        descriptive: 'ارزیابی ارزش قهوه SCA · فرم توصیفی (نسخه ۲، ژوئن ۲۰۲۴)',
        affective: 'ارزیابی ارزش قهوه SCA · فرم عاطفی (نسخه ۲، ژوئن ۲۰۲۴)',
        extrinsic: 'ارزیابی ارزش قهوه SCA · فرم بیرونی (نسخه ۲، اکتبر ۲۰۲۵)',
        combined: 'ارزیابی ارزش قهوه SCA · فرم ترکیبی (نسخه ۲، ژوئن ۲۰۲۴)',
      },
    },
  },
};

/* ============================================================
   CANONICAL ENGLISH -> PERSIAN TERM DICTIONARY
   (Keeps saved data canonical English while displaying natural Persian)
   ============================================================ */
export const FA_TERMS: Record<string, string> = {
  // Green coffee colors
  'Blue Green': 'سبز آبی',
  'Bluish-Green': 'سبز مایل به آبی',
  'Green': 'سبز',
  'Greenish': 'سبزگونه',
  'Yellow-Green': 'زرد-سبز',
  'Pale Yellow': 'زرد کم‌رنگ',
  'Yellowish': 'زردگونه',
  'Brownish': 'قهوه‌ای‌گونه',

  // Cat 1 & Cat 2 Defects
  'Full Black': 'سیاه کامل (Full Black)',
  'Full Sour': 'ترش کامل (Full Sour)',
  'Dried Cherry': 'گیلاس خشک / پاد',
  'Fungus Damage': 'آسیب قارچی',
  'Foreign Matter': 'جسم خارجی',
  'Severe Insect Damage': 'آسیب شدید حشره',
  'Partial Black': 'سیاه جزئی',
  'Partial Sour': 'ترش جزئی',
  'Parchment': 'پوسته‌دار (Parchment)',
  'Floater': 'شناور / پوک (Floater)',
  'Immature / Unripe': 'نارس (Immature)',
  'Withered': 'چروکیده (Withered)',
  'Shell': 'صدفی (Shell)',
  'Broken / Chipped / Cut': 'شکسته / لب‌پر / بریده',
  'Hull / Husk': 'پوسته خشک (Hull/Husk)',
  'Slight Insect Damage': 'آسیب جزئی حشره',

  // Flavor CATA
  'Floral': 'گلی (Floral)',
  'Fruity': 'میوه‌ای (Fruity)',
  'Berry': 'توت‌سانان (Berry)',
  'Dried Fruit': 'میوه خشک',
  'Citrus Fruit': 'مرکبات',
  'Sour/Fermented': 'ترش / تخمیری',
  'Sour': 'ترش',
  'Fermented': 'تخمیری',
  'Green/Vegetative': 'سبز / گیاهی',
  'Other': 'سایر',
  'Chemical': 'شیمیایی',
  'Musty/Earthy': 'کپکی / خاکی',
  'Woody': 'چوبی',
  'Roasted': 'برشته (Roasted)',
  'Cereal': 'غلات',
  'Burnt': 'سوخته',
  'Tobacco': 'تنباکو',
  'Nutty/Cocoa': 'آجیلی / کاکائو',
  'Nutty': 'آجیلی',
  'Cocoa': 'کاکائو',
  'Spice': 'ادویه‌ای',
  'Sweet': 'شیرین',
  'Vanilla/Vanillin': 'وانیل / وانلین',
  'Brown Sugar': 'شکر قهوه‌ای',

  // Main Tastes
  'Salty': 'شور (Salty)',
  'Bitter': 'تلخ (Bitter)',
  'Umami': 'اومامی (Umami)',

  // Mouthfeel CATA
  'Rough (Gritty, Chalky, Sandy)': 'زبر (شنی، گچی، دانه‌دار)',
  'Smooth (Velvety, Silky, Syrupy)': 'نرم (مخملی، ابریشمی، شربتی)',
  'Metallic': 'فلزی',
  'Oily': 'روغنی',
  'Mouth-Drying': 'خشک‌کننده دهان (گس)',

  // Cup Defect Types
  'Moldy': 'کپک‌زده (Moldy)',
  'Phenolic': 'فنولیک (Phenolic)',
  'Potato': 'سیب‌زمینی (Potato)',

  // Extrinsic Checks
  'Country': 'کشور',
  'Region': 'منطقه',
  'Name of Farm or Co-op': 'نام مزرعه یا تعاونی',
  'Name of Producer(s)': 'نام تولیدکننده(ها)',
  'Species': 'گونه گیاهی',
  'Variety or Varieties': 'جوره یا جوره‌ها',
  'Harvest Date/Year': 'تاریخ / سال برداشت',
  'Name of Processor(s)': 'نام پردازش‌کننده(ها)',
  'Wet Mill / Station': 'ایستگاه شست‌وشو (Wet Mill)',
  'Dry Mill': 'ایستگاه خشک‌کردن (Dry Mill)',
  'Other (Mill)': 'سایر (ایستگاه)',
  'Process Type': 'نوع پردازش',
  'Washed': 'شسته (Washed)',
  'Natural': 'طبیعی (Natural)',
  'Other (Process)': 'سایر (پردازش)',
  'Decaffeinated': 'بدون کافئین (Decaf)',
  'Process Description': 'شرح پردازش',
  'Grade': 'گرید (درجه‌بندی)',
  'ICO Number': 'شماره ICO',
  'Name of Importer': 'نام واردکننده',
  'Name of Exporter': 'نام صادرکننده',
  'Farm Gate Price': 'قیمت سر مزرعه',
  'Lot Size': 'حجم لات',
  '4C': 'گواهی 4C',
  'Fair trade': 'تجارت منصفانه (Fair trade)',
  'Organic': 'ارگانیک (Organic)',
  'Rainforest Alliance': 'اتحاد جنگل‌های بارانی (Rainforest)',
  'Food Safety': 'ایمنی غذا (Food Safety)',

  // Lexicon Groups
  'Berry & Red Fruit': 'توت‌سانان و میوه‌های قرمز',
  'Stone, Pome & Tropical Fruit': 'میوه‌های هسته‌دار، سیبی و استوایی',
  'Sour & Fermented': 'ترش و تخمیری',
  'Sweet, Cocoa & Nutty': 'شیرین، کاکائویی و آجیلی',
  'Roasted & Cereal': 'برشته و غلات',
  'Green, Vegetative, Woody & Earthy': 'سبز، گیاهی، چوبی و خاکی',
  'Acid Type': 'نوع اسید',
  'Acidity Quality': 'کیفیت اسیدیته',
  'Sweetness Character': 'کاراکتر شیرینی',
  'Sweetness Structure': 'ساختار شیرینی',
  'Body Weight': 'وزن بادی',
  'Smooth Texture': 'بافت نرم و لطیف',
  'Rough, Dry & Tactile': 'زبر، خشک و لمسی',
  'Positive Quality Impression': 'برداشت کیفی مثبت',
  'Negative Quality Impression': 'برداشت کیفی منفی',
  'Major Producing Countries': 'کشورهای اصلی تولیدکننده',
  'Coffee Species': 'گونه‌های قهوه',
  'Popular Varieties & Cultivars': 'جوره‌ها و ارقام رایج',
  'Core Process Types': 'روش‌های اصلی پردازش',
  'Experimental & Fermentation': 'پردازش‌های تجربی و تخمیر',
  'Decaffeination & Drying': 'کافئین‌زدایی و خشک‌سازی',
  'Official Green Coffee Grades': 'گریدهای رسمی دانه سبز',
  'Packaging & Logistics': 'بسته‌بندی و لجستیک',

  // Sensory Lexicon Items — Aroma & Flavor
  'Jasmine': 'یاس (Jasmine)',
  'Rose': 'گل رز',
  'Chamomile': 'بابونه',
  'Orange Blossom': 'بهارنارنج',
  'Lavender': 'اسطوخودوس',
  'Hibiscus': 'چای ترش (هیبیسکوس)',
  'Black Tea': 'چای سیاه',
  'Earl Grey / Bergamot': 'ارل گری / ترنج',
  'Elderflower': 'گل آقطی',
  'Honeysuckle': 'پیچ امین‌الدوله',
  'Magnolia': 'مگنولیا',
  'Lilac': 'یاس بنفش',
  'Blackberry': 'شاتوت / تمشک سیاه',
  'Raspberry': 'تمشک قرمز',
  'Blueberry': 'بلوبری',
  'Strawberry': 'توت‌فرنگی',
  'Cranberry': 'کرن‌بری',
  'Cherry': 'گیلاس',
  'Sour Cherry': 'آلبالو',
  'Pomegranate': 'انار',
  'Red Currant': 'انگورفرنگی قرمز',
  'Black Currant': 'انگورفرنگی سیاه',
  'Grapefruit': 'گریپ‌فروت',
  'Orange': 'پرتقال',
  'Lemon': 'لیمو زرد',
  'Lime': 'لیمو ترش سبز',
  'Mandarin / Tangerine': 'نارنگی',
  'Blood Orange': 'پرتقال خونی',
  'Pomelo': 'پوملو',
  'Lemongrass': 'علف لیمو',
  'Yuzu': 'یوزو',
  'Candied Citrus Peel': 'پوست مرکبات شکری',
  'Peach': 'هلو',
  'Apricot': 'زردآلو',
  'Nectarine': 'شلیل',
  'Plum': 'آلو',
  'Mango': 'انبه',
  'Passion Fruit': 'پشن‌فروت',
  'Pineapple': 'آناناس',
  'Papaya': 'پاپایا',
  'Guava': 'گواوا',
  'Lychee': 'لیچی',
  'Coconut': 'نارگیل',
  'Banana': 'موز',
  'Melon / Cantaloupe': 'خربزه / طالبی',
  'Green Apple': 'سیب سبز',
  'Red Apple': 'سیب قرمز',
  'Pear': 'گلابی',
  'White Grape': 'انگور سفید',
  'Concord Grape': 'انگور سیاه',
  'Raisin': 'کشمش',
  'Prune': 'آلو خشک',
  'Dried Fig': 'انجیر خشک',
  'Date': 'خرما',
  'Dried Apricot': 'برگه زردآلو',
  'Tamarind': 'تمرهندی',
  'Candied Cherry': 'گیلاس شکری',
  'Winey': 'شرابی (Winey)',
  'Whiskey / Boozy': 'ویسکی / الکلی',
  'Rum': 'رام (Rum)',
  'Apple Cider': 'سایدر سیب',
  'Overripe Fruit': 'میوه بیش‌ازحد رسیده',
  'Kombucha': 'کامبوچا',
  'Yogurt / Lactic': 'ماستی / لاکتیک',
  'Acetic / Vinegar': 'استیک / سرکه‌ای',
  'Fermented Berry': 'توت تخمیرشده',
  'Butyric': 'بوتیریک',
  'Dark Chocolate': 'شکلات تلخ',
  'Milk Chocolate': 'شکلات شیری',
  'Cacao Nibs': 'نیب کاکائو',
  'Cocoa Powder': 'پودر کاکائو',
  'Hazelnut': 'فندق',
  'Almond': 'بادام',
  'Peanut': 'بادام‌زمینی',
  'Walnut': 'گردو',
  'Pecan': 'پکان',
  'Pistachio': 'پسته',
  'Marzipan': 'مارزیپان',
  'Caramel': 'کارامل',
  'Toffee / Butterscotch': 'تافی / باتراسکاچ',
  'Molasses': 'ملاس',
  'Maple Syrup': 'شربت افرا',
  'Honey': 'عسل',
  'Vanilla': 'وانیل',
  'Nougat': 'نوگا / گز',
  'Panela / Cane Sugar': 'پانلا / شکر نیشکر',
  'Cinnamon': 'دارچین',
  'Clove': 'میخک',
  'Nutmeg': 'جوز هندی',
  'Cardamom': 'هل',
  'Black Pepper': 'فلفل سیاه',
  'Anise / Licorice': 'بادیان / شیرین‌بیان',
  'Ginger': 'زنجبیل',
  'Coriander': 'گشنیز',
  'Allspice': 'فلفل شیرین (Allspice)',
  'Star Anise': 'بادیان ختایی',
  'Malt': 'مالت',
  'Cereal / Grain': 'غلات / دانه',
  'Toast / Bready': 'نان تست / نانی',
  'Biscuit / Graham Cracker': 'بیسکویت',
  'Popcorn': 'پاپ‌کورن',
  'Smoky': 'دودی',
  'Ashy': 'خاکستری (Ashy)',
  'Acrid / Charred': 'سوزنده / زغالی',
  'Pipe Tobacco': 'تنباکوی پیپ',
  'Roasted Peanut': 'بادام‌زمینی برشته',
  'Roasted Chestnut': 'شاه‌بلوط برشته',
  'Herbal': 'گیاهی / دمنوشی',
  'Fresh Cut Grass': 'علف تازه‌چیده',
  'Hay / Straw': 'کاه / یونجه خشک',
  'Pea Pod / Vegetal': 'نخودفرنگی / سبزیجاتی',
  'Green Tea / Matcha': 'چای سبز / ماچا',
  'Mint / Spearmint': 'نعنا',
  'Eucalyptus': 'اکالیپتوس',
  'Cedar': 'چوب سدر',
  'Oak': 'بلوط',
  'Pine': 'کاج',
  'Earthy / Humus': 'خاکی / هوموس',
  'Musty / Damp': 'نمور / کپک‌زده',
  'Papery / Cardboard': 'کاغذی / مقوایی',
  'Medicinal / Phenolic': 'دارویی / فنولیک',
  'Rubber': 'لاستیکی',
  'Leather': 'چرمی',

  // Acidity Lexicon
  'Citric (Citrus-like)': 'سیتریک (مرکباتی)',
  'Malic (Apple / Pear-like)': 'مالیک (سیب / گلابی)',
  'Tartaric (Grape / Wine-like)': 'تارتاریک (انگور / شرابی)',
  'Phosphoric (Sparkling / Cola)': 'فسفریک (گازدار / کولا)',
  'Lactic (Creamy / Yogurt-like)': 'لاکتیک (خامه‌ای / ماستی)',
  'Acetic (Vinegar-like)': 'استیک (سرکه‌ای)',
  'Bright': 'درخشان (Bright)',
  'Juicy': 'آبدار (Juicy)',
  'Crisp': 'ترد و شفاف (Crisp)',
  'Sparkling / Effervescent': 'گازدار / جوشان',
  'Vibrant / Lively': 'پویا و سرزنده',
  'Complex': 'پیچیده',
  'Structured / Balanced': 'ساختاریافته و متعادل',
  'Delicate / Soft': 'ظریف و نرم',
  'Sweet Acidity': 'اسیدیته شیرین',
  'Sharp / Pointed': 'تیز',
  'Astringent / Sour': 'گس / ترش',
  'Muted / Flat': 'گنگ / تخت',
  'Mellow': 'ملایم',
  'Tangerine-like': 'نارنگی‌مانند',

  // Sweetness Lexicon
  'Cane Sugar': 'شکر نیشکر',
  'Brown Sugar / Panela': 'شکر قهوه‌ای / پانلا',
  'Honey-like': 'عسلی',
  'Caramelized': 'کاراملی‌شده',
  'Fruity Sweetness': 'شیرینی میوه‌ای',
  'Floral Sweetness': 'شیرینی گلی',
  'Maple-like': 'شبیه شربت افرا',
  'Molasses-like': 'شبیه ملاس',
  'Candy-like / Confectionery': 'آبنباتی / قنادی',
  'Vanilla-like': 'وانیله',
  'Marshmallow / Cotton Candy': 'مارشمالو / پشمک',
  'Chocolatey Sweetness': 'شیرینی شکلاتی',
  'Agave / Nectar': 'آگاوه / شهد',
  'Clean Sweetness': 'شیرینی شفاف',
  'Lingering / Persistent': 'ماندگار',
  'Rich / Deep': 'غنی و عمیق',
  'Balanced': 'متعادل',
  'Subtle / Delicate': 'لطیف و ظریف',
  'Syrupy Sweet': 'شیرینی شربتی',
  'Cloying / Heavy': 'دل‌زننده / سنگین',
  'Short / Fleeting': 'کوتاه و گذرا',

  // Mouthfeel Lexicon
  'Light / Tea-like': 'سبک / چای‌مانند',
  'Delicate': 'ظریف',
  'Medium-Light': 'متوسط-سبک',
  'Medium': 'متوسط',
  'Medium-Full': 'متوسط-پر',
  'Full / Heavy': 'پر / سنگین',
  'Watery / Thin': 'آبکی / رقیق',
  'Velvety': 'مخملی',
  'Silky': 'ابریشمی',
  'Creamy': 'خامه‌ای',
  'Buttery': 'کره‌ای',
  'Syrupy / Viscous': 'شربتی / غلیظ',
  'Round / Plump': 'گرد و پرحجم',
  'Coating / Plush': 'پوشاننده دهان',
  'Oily / Slick': 'روغنی / لغزنده',
  'Glossy': 'براق',
  'Astringent': 'گس',
  'Dry / Mouth-Drying': 'خشک / خشک‌کننده دهان',
  'Chalky': 'گچی',
  'Gritty / Sandy': 'شنی / زبر',
  'Powdery / Dusty': 'پودری / گردوغبارمانند',
  'Grainy': 'دانه‌دار',
  'Rough / Harsh': 'خشن',
  'Clean Finish': 'پایان تمیز',
  'Tannic': 'تانیک',

  // Affective Lexicon
  'Clean Cup': 'فنجان تمیز (Clean Cup)',
  'Well-Balanced': 'کاملاً متعادل',
  'Complex & Layered': 'پیچیده و چندلایه',
  'Distinctive / Unique': 'متمایز و منحصربه‌فرد',
  'Harmonious': 'هماهنگ',
  'Expressive & Transparent': 'گویا و شفاف',
  'Memorable': 'به‌یادماندنی',
  'Elegant': 'ظریف و شکیل',
  'Vibrant': 'پویا و سرزنده',
  'Structured': 'ساختاریافته',
  'Long Pleasant Finish': 'پس‌مزه طولانی و دلپذیر',
  'High Specialty Potential': 'پتانسیل بالای تخصصی',
  'Unbalanced': 'نامتعادل',
  'Flat / Dull': 'بی‌روح / تخت',
  'Short Finish': 'پایان کوتاه',
  'Bitter Finish': 'پایان تلخ',
  'Roast Defect / Scorched': 'عیب برشت / سوختگی سطحی',
  'Baked Roast': 'برشت پخته (Baked)',
  'Underdeveloped': 'ناپخته (Underdeveloped)',
  'Faded / Past Crop': 'کهنه / محصول قدیمی',
  'Muddy / Unclean': 'کدر / ناپاک',
  'Harsh': 'خشن و زننده',
  'Off-Flavor': 'طعم ناخوشایند (Off-Flavor)',

  // Farming Countries & Species
  'Ethiopia': 'اتیوپی',
  'Colombia': 'کلمبیا',
  'Brazil': 'برزیل',
  'Kenya': 'کنیا',
  'Panama': 'پاناما',
  'Guatemala': 'گواتمالا',
  'Costa Rica': 'کاستاریکا',
  'El Salvador': 'السالوادور',
  'Honduras': 'هندوراس',
  'Peru': 'پرو',
  'Rwanda': 'رواندا',
  'Burundi': 'بوروندی',
  'Tanzania': 'تانزانیا',
  'Indonesia': 'اندونزی',
  'Yemen': 'یمن',
  'Mexico': 'مکزیک',
  'Ecuador': 'اکوادور',
  'India': 'هند',
  'Vietnam': 'ویتنام',
  'Papua New Guinea': 'پاپوآ گینه نو',

  // Processing Lexicon
  'Fully Washed': 'کاملاً شسته (Fully Washed)',
  'Double Washed (Kenyan Style)': 'دوبار شسته (سبک کنیا)',
  'Natural (Dry Process)': 'طبیعی / خشک (Natural)',
  'White Honey': 'عسلی سفید (White Honey)',
  'Yellow Honey': 'عسلی زرد (Yellow Honey)',
  'Red Honey': 'عسلی قرمز (Red Honey)',
  'Black Honey': 'عسلی سیاه (Black Honey)',
  'Pulped Natural': 'پالپد نچرال',
  'Wet-Hulled (Giling Basah)': 'پوست‌کنی مرطوب (گیلینگ باساه)',
  'Anaerobic Natural': 'بی‌هوازی طبیعی',
  'Anaerobic Washed': 'بی‌هوازی شسته',
  'Anaerobic Honey': 'بی‌هوازی عسلی',
  'Carbonic Maceration': 'خیساندن کربنیک',
  'Thermal Shock': 'شوک حرارتی',
  'Lactic Fermentation': 'تخمیر لاکتیک',
  'Yeast-Inoculated': 'تلقیح با مخمر',
  'Koji Fermentation': 'تخمیر کوجی',
  'Extended Fermentation (72h+)': 'تخمیر طولانی (۷۲+ ساعت)',
  'Co-Fermented': 'هم‌تخمیر (Co-Fermented)',
  'Sugarcane EA Decaf': 'بدون کافئین نیشکر (EA)',
  'Swiss Water Decaf': 'بدون کافئین آب سوئیسی',
  'CO2 Decaf': 'بدون کافئین CO2',
  'Raised African Beds': 'تخت خشک‌کن آفریقایی',
  'Patio Sun-Dried': 'خشک‌شده زیر آفتاب (پاتیو)',
  'Mechanical / Guardiola Dried': 'خشک‌کن مکانیکی / گواردیولا',
  'Slow Shade-Dried': 'خشک‌شده آهسته در سایه',

  // Trading Lexicon
  'GrainPro Hermetic Bag': 'کیسه هرمتیک گرین‌پرو',
  'Ecotact Hermetic Bag': 'کیسه هرمتیک اکوتکت',
  'Vacuum-Packed Brick': 'بسته‌بندی وکیوم',
  '60 kg Jute Bag': 'کیسه گونی ۶۰ کیلوگرمی',
  '69 kg Jute Bag': 'کیسه گونی ۶۹ کیلوگرمی',
  '70 kg Jute Bag': 'کیسه گونی ۷۰ کیلوگرمی',
  '30 kg Box / Half Bag': 'کارتن / نیم‌کیسه ۳۰ کیلوگرمی',
  'Direct Trade': 'تجارت مستقیم (Direct Trade)',
  'Spot Contract': 'خرید نقدی (Spot)',
  'Forward Contract': 'قرارداد آتی (Forward)',
};

export function translateTerm(term: string, lang: Language): string {
  if (lang === 'en') return term;
  return FA_TERMS[term] ?? term;
}

export function getLocalizedRoastLabel(level: number, lang: Language): string {
  const labels = TRANSLATIONS[lang].samples.roastLabels;
  if (level < 20) return labels.light;
  if (level < 40) return labels.mediumLight;
  if (level < 60) return labels.medium;
  if (level < 80) return labels.mediumDark;
  return labels.dark;
}

export function getLocalizedScoreTier(
  score: number | null,
  lang: Language,
): string {
  const tiers = TRANSLATIONS[lang].affective.tiers;
  if (score === null) return tiers.incomplete;
  if (score >= 90) return tiers.outstanding;
  if (score >= 85) return tiers.excellent;
  if (score >= 80) return tiers.veryGood;
  return tiers.belowSpecialty;
}
