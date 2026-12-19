import type { BackgroundEffect, TemplateKey } from '@/types/wedding';

export type Locale = 'am' | 'en';

export const DEFAULT_LOCALE: Locale = 'en';
export const INVITATION_DEFAULT_LOCALE: Locale = 'am';

export interface TranslationDictionary {
  common: {
    brandName: string;
    languageName: string;
    switchToLanguage: string;
    loading: string;
    verifyingSession: string;
    cancel: string;
    confirm: string;
    processing: string;
    delete: string;
    save: string;
    edit: string;
    preview: string;
    close: string;
    previous: string;
    next: string;
    backToHome: string;
    refresh: string;
    pageNotFoundTitle: string;
    pageNotFoundSubtitle: string;
    error404: string;
    on: string;
    off: string;
  };
  home: {
    adminStudio: string;
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
    openAdminDashboard: string;
    themesEyebrow: string;
    themesTitle: string;
    footerText: string;
    themes: Record<
      TemplateKey,
      { name: string; tagline: string; description: string }
    >;
    features: {
      title: string;
      desc: string;
    }[];
  };
  invitation: {
    youAreInvited: string;
    openInvitation: string;
    includesMusic: string;
    rsvpNow: string;
    exploreDetails: string;
    withJoyBlessings: string;
    ourInvitation: string;
    theGroom: string;
    theBride: string;
    ourLoveStory: string;
    birthdayInvitationTitle: string;
    birthdayCelebrant: string;
    birthdayTurningAge: (age: number) => string;
    birthdayStory: string;
    birthdayCountingDown: string;
    birthdayArrivedDesc: (name: string) => string;
    birthdaySchedule: string;
    birthdayRsvpIntro: (name: string) => string;
    birthdayWillYouAttend: string;
    birthdayWishesLabel: string;
    saveTheDate: string;
    countingDown: string;
    celebrationArrived: string;
    celebrationArrivedDesc: (groom: string, bride: string) => string;
    calculatedIn: (tz: string) => string;
    countdownUnits: {
      months: string;
      days: string;
      hours: string;
      minutes: string;
      seconds: string;
    };
    capturedMoments: string;
    photoGallery: string;
    orderOfEvents: string;
    weddingSchedule: string;
    eventLabel: (n: number) => string;
    openInGoogleMaps: string;
    venuesDirections: string;
    locationMap: string;
    getDirections: string;
    kindlyRespond: string;
    rsvpHeading: string;
    rsvpIntro: (groom: string, bride: string) => string;
    guestNameLabel: string;
    guestNamePlaceholder: string;
    willYouAttend: string;
    joyfullyAttending: string;
    regretfullyUnable: string;
    numberOfAttendees: string;
    guestSingular: string;
    guestPlural: string;
    wishesLabel: string;
    wishesPlaceholder: string;
    confirmRsvp: string;
    sendingRsvp: string;
    rsvpThankYou: string;
    rsvpSavedLive: string;
    rsvpSavedPreview: string;
    submitAnotherResponse: string;
    previewRsvpNotice: string;
    defaultThankYou: string;
    replayEnvelope: string;
    nowPlaying: string;
    paused: string;
    defaultMusicTitle: string;
    notAvailableTitle: string;
    notAvailableBody: string;
    rsvpGenericError: string;
  };
  admin: {
    studioLabel: string;
    navDashboard: string;
    navCreateWedding: string;
    navRsvps: string;
    signedInAs: string;
    administratorFallback: string;
    signOut: string;
    signedOutToast: string;
    newButton: string;
    loginTitle: string;
    loginSubtitle: string;
    emailLabel: string;
    passwordLabel: string;
    signInButton: string;
    signingIn: string;
    noPublicSignupNote: string;
    dashboardTitle: string;
    dashboardSubtitle: string;
    createNewWedding: string;
    statTotalWeddings: string;
    statPublished: string;
    statDrafts: string;
    statArchived: string;
    statTotalViews: string;
    searchWeddingsPlaceholder: string;
    allStatuses: string;
    statusPublished: string;
    statusDraft: string;
    statusArchived: string;
    sortCreatedDate: string;
    sortWeddingDate: string;
    sortCoupleName: string;
    sortAsc: string;
    sortDesc: string;
    emptyWeddingsTitle: string;
    emptyFilteredTitle: string;
    emptyWeddingsDesc: string;
    emptyFilteredDesc: string;
    colCouple: string;
    colWeddingDate: string;
    colStatus: string;
    colUrl: string;
    colStats: string;
    colCreated: string;
    colActions: string;
    viewsLabel: string;
    rsvpsLabel: string;
    publishAction: string;
    unpublishAction: string;
    pageOf: (current: number, total: number, count: number) => string;
    deleteWeddingTitle: string;
    deleteWeddingDesc: (groom: string, bride: string, slug: string) => string;
    deleteWeddingConfirm: string;
    previewBanner: (slug: string) => string;
    backToDashboard: string;
    publishNow: string;
    rsvpPageTitle: string;
    rsvpPageSubtitle: string;
    exportCsv: string;
    selectWedding: string;
    noWeddingsAvailable: string;
    searchGuestPlaceholder: string;
    statTotalResponses: string;
    statAttending: string;
    statNotAttending: string;
    statExpectedAttendees: string;
    noRsvpsYet: string;
    noRsvpsDesc: string;
    colGuestName: string;
    colGuestCount: string;
    colMessage: string;
    colSubmitted: string;
    deleteRsvpTitle: string;
    deleteRsvpDesc: (name: string) => string;
    shareTitle: string;
    shareDraftWarning: (status: string) => string;
    publicUrlLabel: string;
    copy: string;
    copied: string;
    whatsappPreviewLabel: string;
    shareOnWhatsapp: string;
    nativeShare: string;
    openPublicPage: string;
    hostDashboardUrlLabel: string;
    hostDashboardHint: string;
    copyBothLinks: string;
    copiedBothLinks: string;
    sendBothWhatsapp: string;
    openHostDashboard: string;
    regenerateHostLink: string;
    hostLinkRegenerated: string;
    shareLinksButton: string;
    inviteLinkBadge: string;
    coupleDashboardBadge: string;
    eventTypeAll: string;
    eventTypeWedding: string;
    eventTypeBirthday: string;
  };
  hostDashboard: {
    badge: string;
    subtitle: string;
    refresh: string;
    viewInvitation: string;
    shareInvitation: string;
    copyInviteLink: string;
    inviteLinkCopied: string;
    statExpectedGuests: string;
    statExpectedHint: string;
    statAttendingParties: string;
    statUnableToAttend: string;
    statTotalFeedback: string;
    statPageViews: string;
    hospitalityTitle: string;
    hospitalitySummary: (
      expected: number,
      attending: number,
      total: number,
      eventType?: 'wedding' | 'birthday'
    ) => string;
    filterAll: string;
    filterAttending: string;
    filterNotAttending: string;
    filterWithNotes: string;
    searchPlaceholder: string;
    emptyTitle: string;
    emptyDesc: string;
    emptyFilteredDesc: string;
    guestCountBadge: (count: number) => string;
    attendingBadge: string;
    notAttendingBadge: string;
    noNote: string;
    notFoundTitle: string;
    notFoundBody: string;
    privacyFooter: string;
    settingsButton: string;
    settingsTitle: string;
    settingsSubtitle: string;
    visibilitySectionTitle: string;
    toggleMusic: string;
    toggleCountdown: string;
    toggleGallery: string;
    toggleMap: string;
    toggleRsvp: string;
    musicSectionTitle: string;
    uploadMusicLabel: string;
    uploadMusicButton: string;
    uploadingMusic: string;
    uploadMusicSuccess: string;
    uploadMusicHint: string;
    musicUrlLabel: string;
    musicUrlPlaceholder: string;
    musicTitleLabel: string;
    musicTitlePlaceholder: string;
    musicVolumeLabel: string;
    musicLoopLabel: string;
    musicPreviewLabel: string;
    resetSettings: string;
    settingsResetNotice: string;
    saveSettings: string;
    savingSettings: string;
    settingsSaved: string;
    settingsSaveError: string;
  };
  wizard: {
    createTitle: string;
    editTitle: string;
    createSubtitle: string;
    steps: {
      couple: string;
      datetime: string;
      locations: string;
      photos: string;
      music: string;
      design: string;
      settings: string;
    };
    livePreview: string;
    livePreviewTitle: string;
    livePreviewSubtitle: string;
    closePreview: string;
    saveAsDraft: string;
    saving: string;
    publishInvitation: string;
    saveKeepPublished: string;
    publishing: string;
    coupleSectionTitle: string;
    coupleSectionDesc: string;
    eventTypeLabel: string;
    eventTypeWedding: string;
    eventTypeBirthday: string;
    groomNameEn: string;
    groomNameAm: string;
    brideNameEn: string;
    brideNameAm: string;
    groomDesc: string;
    brideDesc: string;
    weddingTitle: string;
    familyNames: string;
    introMessage: string;
    invitationMessage: string;
    loveStory: string;
    birthdaySectionTitle: string;
    birthdaySectionDesc: string;
    celebrantNameEn: string;
    celebrantNameAm: string;
    celebrantAge: string;
    celebrantAgePlaceholder: string;
    celebrantDesc: string;
    birthdayTitle: string;
    hostNames: string;
    birthdayStory: string;
    birthdayDateTimeTitle: string;
    birthdayDateTimeDesc: string;
    birthdayDate: string;
    partyStartTime: string;
    partyReceptionTime: string;
    enableBirthdayCountdown: string;
    enableBirthdayCountdownDesc: string;
    birthdayLocationsTitle: string;
    birthdayLocationsDesc: string;
    birthdayPhotosTitle: string;
    birthdayPhotosDesc: string;
    quoteText: string;
    quoteAuthor: string;
    closingMessage: string;
    thankYouSignature: string;
    dateTimeSectionTitle: string;
    dateTimeSectionDesc: string;
    weddingDate: string;
    ceremonyStartTime: string;
    receptionTime: string;
    weddingTimezone: string;
    timezoneHint: string;
    dateDisplayFormat: string;
    datePreviewPrefix: string;
    enableCountdown: string;
    enableCountdownDesc: string;
    locationsSectionTitle: string;
    locationsSectionDesc: string;
    addLocation: string;
    noLocationsTitle: string;
    noLocationsDesc: string;
    addCeremonyLocation: string;
    eventIndex: (n: number) => string;
    eventName: string;
    venueName: string;
    fullAddress: string;
    eventDate: string;
    startTime: string;
    googleMapsUrl: string;
    latitude: string;
    longitude: string;
    photosSectionTitle: string;
    photosSectionDesc: string;
    photoCategory: string;
    uploadPhotos: string;
    uploadingPhotos: string;
    pasteImageUrl: string;
    addUrl: string;
    noPhotosTitle: string;
    noPhotosDesc: string;
    primaryCoverBadge: string;
    photoCaptionPlaceholder: string;
    featured: string;
    setPrimary: string;
    photoCategories: Record<'cover' | 'couple' | 'groom' | 'bride' | 'gallery', string>;
    musicSectionTitle: string;
    musicSectionDesc: string;
    enableMusic: string;
    enableMusicDesc: string;
    uploadAudioTitle: string;
    uploadAudioDesc: string;
    uploadMp3: string;
    uploadingAudio: string;
    trackTitle: string;
    audioUrl: string;
    audioPreview: string;
    predefinedTracksTitle: string;
    defaultVolume: string;
    loopMusic: string;
    loopMusicDesc: string;
    loopLabel: string;
    onceLabel: string;
    designSectionTitle: string;
    designSectionDesc: string;
    colorCustomization: string;
    resetDefaults: string;
    colorLabels: {
      primaryColor: string;
      secondaryColor: string;
      backgroundColor: string;
      surfaceColor: string;
      textColor: string;
    };
    fontCombination: string;
    buttonStyle: string;
    decorativeElements: string;
    backgroundEffectTitle: string;
    backgroundEffectDesc: string;
    backgroundEffects: Record<BackgroundEffect, { name: string; desc: string }>;
    settingsSectionTitle: string;
    settingsSectionDesc: string;
    slugLabel: string;
    autoGenerateSlug: string;
    checkAvailability: string;
    checkingSlug: string;
    slugAvailable: string;
    slugTaken: string;
    publicUrlPrefix: string;
    invitationModules: string;
    moduleLabels: {
      countdown_enabled: string;
      gallery_enabled: string;
      rsvp_enabled: string;
      map_enabled: string;
      music_enabled: string;
    };
    invitationStatus: string;
    statusOptions: {
      draft: string;
      published: string;
      archived: string;
    };
    expirationDate: string;
    expirationHint: string;
    seoSectionTitle: string;
    seoTitle: string;
    socialImageUrl: string;
    seoDescription: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  am: {
    common: {
      brandName: 'AMORIA',
      languageName: 'አማርኛ',
      switchToLanguage: 'English',
      loading: 'በመጫን ላይ...',
      verifyingSession: 'የአስተዳዳሪ ክፍለ ጊዜ በማረጋገጥ ላይ...',
      cancel: 'ሰርዝ',
      confirm: 'አረጋግጥ',
      processing: 'በሂደት ላይ...',
      delete: 'አጥፋ',
      save: 'አስቀምጥ',
      edit: 'አርትዕ',
      preview: 'ቅድመ እይታ',
      close: 'ዝጋ',
      previous: 'ቀዳሚ',
      next: 'ቀጣይ',
      backToHome: 'ወደ መነሻ ተመለስ',
      refresh: 'አድስ',
      pageNotFoundTitle: 'ገጹ አልተገኘም',
      pageNotFoundSubtitle: 'የፈለጉት ገጽ የለም ወይም ተዘዋውሯል።',
      error404: '404 ስህተት',
      on: 'በርቷል',
      off: 'ጠፍቷል',
    },
    home: {
      adminStudio: 'የአስተዳዳሪ ስቱዲዮ',
      heroBadge: 'የብዙ ሰርጎች ዲጂታል ጥሪ መድረክ',
      heroTitle: 'የማይረሱ የሰርግ ዲጂታል ጥሪዎችን በቀላሉ ይፍጠሩ',
      heroSubtitle:
        'ያልተገደቡ የጥንዶች ሰርጎችን ከአንድ ማዕከላዊ ስቱዲዮ ያስተዳድሩ። እያንዳንዱ የታተመ ሰርግ የራሱ ልዩ ንድፍ፣ የፖስታ መክፈቻ፣ የቀን መቁጠሪያ፣ የፎቶ ማዕከል፣ ካርታ፣ ሙዚቃ እና የእንግዶች መልስ (RSVP) ይኖረዋል።',
      openAdminDashboard: 'የአስተዳዳሪ ዳሽቦርድ ክፈት',
      themesEyebrow: 'የተመረጡ ንድፎች',
      themesTitle: 'ለሰርግ እና ለልደት የተዘጋጁ ልዩ የጥሪ ገጽታዎች',
      footerText: 'AMORIA የሰርግ እና የልደት ዲጂታል ጥሪ መድረክ',
      themes: {
        'classic-royal': {
          name: 'ክላሲክ ሮያል ሰርግ',
          tagline: 'ክሬም፣ ወርቃማ ቀለም እና ክብር ያለው ውበት',
          description: 'ክሬምና ወርቃማ ቀለሞች ከሚያማምሩ ፊደላትና የአበባ ቅርጾች ጋር።',
        },
        'modern-minimalist': {
          name: 'ዘመናዊ ሚኒማሊስት',
          tagline: 'ነጭ፣ ቤዥ እና ንጹህ ዘመናዊ አቀራረብ',
          description: 'ንጹህ ቀለሞች፣ ሰፊ ክፍተት እና ፎቶዎችን ጎላ አድርጎ የሚያሳይ ንድፍ።',
        },
        'romantic-floral': {
          name: 'ሮማንቲክ ፍሎራል',
          tagline: 'ለስላሳ ሮዝ፣ አይቮሪ እና የአበባ ውበት',
          description: 'ለስላሳ ሮዝ እና የአበባ ማስጌጫዎች ከሚያምር የእጅ ጽሑፍ ስልት ጋር።',
        },
        'luxury-dark': {
          name: 'ሉክሰሪ ዳርክ',
          tagline: 'ጥቁር፣ በርገንዲ እና የሚያብረቀርቅ ወርቅ',
          description: 'ጥቁርና ደማቅ በርገንዲ መደብ ከወርቃማ ጽሑፎችና ሲኒማቲክ ውበት ጋር።',
        },
        'habesha-gold': {
          name: 'የሀበሻ ባህላዊ ወርቅ',
          tagline: 'የሸማ አይቮሪ፣ ቀይ ጥለት እና ደማቅ ወርቅ',
          description: 'በኢትዮጵያዊ የሸማ ጥለት፣ በወርቃማና በባህላዊ ቀይ ቀለሞች የተዋበ ክቡር ንድፍ።',
        },
        'emerald-garden': {
          name: 'የኤመራልድ ገነት',
          tagline: 'ጥልቅ አረንጓዴ፣ ሳጅ አይቮሪ እና ነሐስ',
          description: 'ለአትክልት ስፍራ እና ለተፈጥሮ ውበት ሰርጎች በሚያምሩ የቅጠል ቅርጾች የተዘጋጀ።',
        },
        'midnight-sapphire': {
          name: 'የሌሊት ሰንፔር',
          tagline: 'ጥልቅ ሰማያዊ፣ የጨረቃ ወርቅ እና የምሽት ግርማ',
          description: 'ለምሽት የሰርግ ግብዣዎች በሚያብረቀርቅ ወርቅና ጥቁር-ሰማያዊ መደብ የተሰራ።',
        },
        'terracotta-sunset': {
          name: 'ቴራኮታ እና ሻምፓኝ',
          tagline: 'ሞቅ ያለ የሸክላ ቀለም፣ ክሬም እና የፀሐይ ግብአት',
          description: 'ሞቅ ያለ የሸክላ እና የአሸዋ ቀለሞች ለቤት ውጭ እና የጸሐይ መውጫ/መግቢያ ሰርጎች።',
        },
        'birthday-confetti': {
          name: 'የወርቅ ኮንፌቲ ልደት',
          tagline: 'ወርቃማ ብልጭታ፣ ቀይ ኮራል እና የደስታ በዓል',
          description: 'ለልደት ግብዣዎች በወርቃማ ኮንፌቲ እና በደማቅ የበዓል ቀለሞች የተዋበ ንድፍ።',
        },
        'birthday-pastel': {
          name: 'ፓስቴል የልደት ደስታ',
          tagline: 'ላቬንደር፣ ለስላሳ ሮዝ እና የአበባ ቅጠሎች',
          description: 'ለስላሳ የላቬንደርና ሮዝ ቀለሞች ከሚያማምሩ የልደት ማስጌጫዎች ጋር።',
        },
        'birthday-midnight': {
          name: 'የምሽት VIP ልደት',
          tagline: 'ጥቁር ምሽት፣ የሮዝ-ወርቅ እና ሻምፓኝ ብልጭታ',
          description: 'ለልዩ የምሽት የልደት በዓላት በጥቁር መደብና በወርቃማ ብርሃን የተዘጋጀ።',
        },
        'birthday-garden': {
          name: 'የአትክልት ስፍራ ልደት',
          tagline: 'አረንጓዴ ሳጅ፣ ወርቃማ ሎሚ እና የቀን ብርሃን',
          description: 'ለቀን እና ለአትክልት ስፍራ የልደት ግብዣዎች የተዘጋጀ ተፈጥሯዊ ንድፍ።',
        },
      },
      features: [
        {
          title: 'ስምንት ልዩ የጥሪ ገጽታዎች',
          desc: 'ክላሲክ ሮያል፣ የሀበሻ ባህላዊ ወርቅ፣ የኤመራልድ ገነት፣ የሌሊት ሰንፔር እና ሌሎችም — ለእያንዳንዱ ጥንድ የሚስተካከሉ።',
        },
        {
          title: 'ትክክለኛ የሰዓት መቁጠሪያ',
          desc: 'ወራት፣ ቀናት፣ ሰዓታት፣ ደቂቃዎች እና ሰከንዶችን ከAfrica/Addis_Ababa እና ዓለም አቀፍ ሰዓቶች ጋር ያሰላል።',
        },
        {
          title: 'የተመቻቸ የፎቶ ማዕከል',
          desc: 'ከመጫን በፊት ፎቶዎችን የሚያመቻች፣ ማሶነሪ አቀማመጥ እና የሙሉ ስክሪን እይታ ያለው።',
        },
        {
          title: 'የጀርባ ሙዚቃ መቆጣጠሪያ',
          desc: 'እንግዶች ጥሪውን ሲከፍቱ በሰላም የሚጀምር፣ የማቆምና የድምጽ መቆጣጠሪያ ያለው።',
        },
        {
          title: 'ልዩ የጋራ ማጋሪያ አድራሻ',
          desc: 'እያንዳንዱ ሰርግ ለWhatsApp እና ለሞባይል የተመቻቸ የራሱ /w/slug አድራሻ ያገኛል።',
        },
        {
          title: 'ጠንካራ የመረጃ ጥበቃ (RLS)',
          desc: 'እያንዳንዱ ሰርግ የተለየ ጥበቃ ያለው ሲሆን የእንግዶች RSVP መልሶች በሚስጥር ይጠበቃሉ።',
        },
      ],
    },
    invitation: {
      youAreInvited: 'ተጋብዘዋል',
      openInvitation: 'ጥሪውን ይክፈቱ',
      includesMusic: 'የጀርባ ሙዚቃን ያካትታል',
      rsvpNow: 'መልስ ይስጡ',
      exploreDetails: 'ዝርዝሩን ይመልከቱ',
      withJoyBlessings: 'በደስታና በበረከት',
      ourInvitation: 'የሰርግ ጥሪያችን',
      theGroom: 'ሙሽራው',
      theBride: 'ሙሽሪት',
      ourLoveStory: 'የፍቅር ታሪካችን',
      birthdayInvitationTitle: 'የልደት በዓል ጥሪ',
      birthdayCelebrant: 'የልደቱ ባለቤት',
      birthdayTurningAge: (age) => `${age}ኛ ዓመት የልደት በዓል`,
      birthdayStory: 'ስለ ልደቱ ባለቤት',
      birthdayCountingDown: 'እስከ ልደቱ ቀን ድረስ',
      birthdayArrivedDesc: (name) =>
        `የ${name} የልደት በዓል ተጀምሯል። የዚህ ደስታ ተካፋይ ስለሆኑ እናመሰግናለን።`,
      birthdaySchedule: 'የልደት መርሐ ግብር',
      birthdayRsvpIntro: (name) =>
        `እባክዎ በ${name} የልደት በዓል መገኘት መቻልዎን ያሳውቁን።`,
      birthdayWillYouAttend: 'በልደቱ በዓል ላይ ይገኛሉ? *',
      birthdayWishesLabel: 'የልደት መልካም ምኞት ወይም ማስታወሻ (አማራጭ)',
      saveTheDate: 'ቀኑን ይያዙ',
      countingDown: 'እስከ ታላቁ ቀን ድረስ',
      celebrationArrived: 'የደስታው ቀን ደርሷል!',
      celebrationArrivedDesc: (groom, bride) =>
        `የ${groom} እና የ${bride} የሰርግ በዓል ተጀምሯል። የዚህ ደስታ ተካፋይ ስለሆኑ እናመሰግናለን።`,
      calculatedIn: (tz) => `በ${tz.replace(/_/g, ' ')} የሰዓት አቆጣጠር የተሰላ`,
      countdownUnits: {
        months: 'ወራት',
        days: 'ቀናት',
        hours: 'ሰዓታት',
        minutes: 'ደቂቃዎች',
        seconds: 'ሰከንዶች',
      },
      capturedMoments: 'የተነሱ ትዝታዎች',
      photoGallery: 'የፎቶ ማዕከላችን',
      orderOfEvents: 'የፕሮግራም ቅደም ተከተል',
      weddingSchedule: 'የሰርግ መርሐ ግብር',
      eventLabel: (n) => `ዝግጅት ${n}`,
      openInGoogleMaps: 'በGoogle Maps ይክፈቱ',
      venuesDirections: 'ቦታዎች እና አቅጣጫ',
      locationMap: 'ቦታ እና ካርታ',
      getDirections: 'አቅጣጫ ያግኙ',
      kindlyRespond: 'መልስዎን ያሳውቁን',
      rsvpHeading: 'የመገኘት ማረጋገጫ (RSVP)',
      rsvpIntro: (groom, bride) =>
        `እባክዎ በ${groom} እና ${bride} ሰርግ ቀን መገኘት መቻልዎን ያሳውቁን።`,
      guestNameLabel: 'የእንግዳ ስም *',
      guestNamePlaceholder: 'ሙሉ ስምዎን ያስገቡ',
      willYouAttend: 'በሰርጉ ላይ ይገኛሉ? *',
      joyfullyAttending: 'በደስታ እገኛለሁ',
      regretfullyUnable: 'ይቅርታ መገኘት አልችልም',
      numberOfAttendees: 'የተገኚዎች ብዛት',
      guestSingular: 'እንግዳ',
      guestPlural: 'እንግዶች',
      wishesLabel: 'ለሙሽሮቹ መልካም ምኞት ወይም ማስታወሻ (አማራጭ)',
      wishesPlaceholder: 'ምርቃትዎን፣ መልካም ምኞትዎን ወይም ማስታወሻዎን ያጋሩ...',
      confirmRsvp: 'መልስዎን ያረጋግጡ',
      sendingRsvp: 'በመላክ ላይ...',
      rsvpThankYou: 'ለመልስዎ እናመሰግናለን!',
      rsvpSavedLive:
        'መልስዎ በተሳካ ሁኔታ ተመዝግቧል። በደስታችን ቀን አብረን ለማክበር በጉጉት እንጠብቃለን።',
      rsvpSavedPreview:
        'የቅድመ እይታ ሁኔታ፡ በዋናው ገጽ ላይ ይህ መልስ በደህንነት ወደ ዳታቤዝ ይላካል።',
      submitAnotherResponse: 'ሌላ መልስ ያስገቡ',
      previewRsvpNotice: 'የቅድመ እይታ ሁኔታ፡ መልሶች እዚህ አይመዘገቡም።',
      defaultThankYou: 'በምስጋና እና በፍቅር',
      replayEnvelope: 'የመክፈቻውን ትዕይንት እንደገና ይመልከቱ',
      nowPlaying: 'በመጫወት ላይ',
      paused: 'ቆሟል',
      defaultMusicTitle: 'የሰርግ ሙዚቃ',
      notAvailableTitle: 'ጥሪው አልተገኘም',
      notAvailableBody:
        'ይህ የሰርግ ጥሪ ሊገኝ አልቻለም፣ ገና አልታተመም ወይም የጊዜ ገደቡ አልፏል።',
      rsvpGenericError: 'መልስዎን መላክ አልተቻለም። እባክዎ እንደገና ይሞክሩ።',
    },
    admin: {
      studioLabel: 'የአስተዳዳሪ ስቱዲዮ',
      navDashboard: 'ዳሽቦርድ',
      navCreateWedding: 'አዲስ ሰርግ ፍጠር',
      navRsvps: 'የRSVP መልሶች',
      signedInAs: 'የገቡት በ',
      administratorFallback: 'አስተዳዳሪ',
      signOut: 'ውጣ',
      signedOutToast: 'በተሳካ ሁኔታ ወጥተዋል።',
      newButton: 'አዲስ',
      loginTitle: 'AMORIA ስቱዲዮ',
      loginSubtitle: 'ብዙ ሰርጎችን ለማስተዳደር የአስተዳዳሪ መግቢያ',
      emailLabel: 'የአስተዳዳሪ ኢሜይል',
      passwordLabel: 'የይለፍ ቃል',
      signInButton: 'ወደ ዳሽቦርድ ግባ',
      signingIn: 'በመግባት ላይ...',
      noPublicSignupNote:
        'የሕዝብ አስተዳዳሪ ምዝገባ ተዘግቷል። አዲስ አስተዳዳሪዎች በSupabase Authentication በኩል ብቻ መፈጠር አለባቸው።',
      dashboardTitle: 'የሰርግ ጥሪዎች',
      dashboardSubtitle: 'ያልተገደቡ የሰርግ ጥሪዎችን ይፍጠሩ፣ ያስውቡ፣ ይመልከቱ እና ያትሙ።',
      createNewWedding: 'አዲስ ጥሪ ፍጠር',
      statTotalWeddings: 'ጠቅላላ ሰርጎች',
      statPublished: 'የታተሙ',
      statDrafts: 'ረቂቆች',
      statArchived: 'የተቀመጡ',
      statTotalViews: 'ጠቅላላ እይታዎች',
      searchWeddingsPlaceholder: 'በጥንዶች ስም፣ ርዕስ ወይም slug ይፈልጉ...',
      allStatuses: 'ሁሉም ሁኔታዎች',
      statusPublished: 'የታተመ',
      statusDraft: 'ረቂቅ',
      statusArchived: 'የተቀመጠ',
      sortCreatedDate: 'ቅደም ተከተል፡ የተፈጠረበት ቀን',
      sortWeddingDate: 'ቅደም ተከተል፡ የሰርግ ቀን',
      sortCoupleName: 'ቅደም ተከተል፡ የጥንዶች ስም',
      sortAsc: 'ወደ ላይ ↑',
      sortDesc: 'ወደ ታች ↓',
      emptyWeddingsTitle: 'እስካሁን ምንም የሰርግ ጥሪ የለም',
      emptyFilteredTitle: 'ከፍለጋዎ ጋር የሚዛመድ ሰርግ አልተገኘም',
      emptyWeddingsDesc:
        'የመጀመሪያውን ዲጂታል የሰርግ ጥሪ ለመንደፍ "አዲስ ሰርግ ፍጠር" የሚለውን ይጫኑ።',
      emptyFilteredDesc: 'ፍለጋዎን ወይም የሁኔታ ማጣሪያዎን ይቀይሩ።',
      colCouple: 'ጥንዶች',
      colWeddingDate: 'የሰርግ ቀን',
      colStatus: 'ሁኔታ',
      colUrl: 'የጥሪ እና የዳሽቦርድ ሊንኮች',
      colStats: 'መረጃ',
      colCreated: 'ተፈጥሯል',
      colActions: 'ተግባራት',
      viewsLabel: 'እይታዎች',
      rsvpsLabel: 'RSVP',
      publishAction: 'አትም',
      unpublishAction: 'ከህትመት አውርድ',
      pageOf: (current, total, count) => `ገጽ ${current} ከ ${total} (${count} ሰርጎች)`,
      deleteWeddingTitle: 'የሰርግ ጥሪን ሰርዝ',
      deleteWeddingDesc: (groom, bride, slug) =>
        `"${groom} እና ${bride}" (/w/${slug}) የተባለውን የሰርግ ጥሪ ከዝግጅቶቹ፣ ፎቶዎቹ እና የRSVP መልሶቹ ጋር እስከመጨረሻው መሰረዝ ይፈልጋሉ? ይህ ሊመለስ አይችልም።`,
      deleteWeddingConfirm: 'ሰርጉን ሰርዝ',
      previewBanner: (slug) => `የአስተዳዳሪ ቅድመ እይታ • /w/${slug}`,
      backToDashboard: 'ዳሽቦርድ',
      publishNow: 'አሁን አትም',
      rsvpPageTitle: 'የRSVP እንግዶች መልሶች',
      rsvpPageSubtitle: 'ለእያንዳንዱ ሰርግ የተለየ የግል የእንግዶች መገኘት መዝገብ እና CSV ማውረጃ።',
      exportCsv: 'CSV አውርድ',
      selectWedding: 'ሰርግ ይምረጡ',
      noWeddingsAvailable: 'ምንም ሰርግ የለም',
      searchGuestPlaceholder: 'በእንግዳ ስም ወይም መልዕክት ይፈልጉ...',
      statTotalResponses: 'ጠቅላላ መልሶች',
      statAttending: 'የሚገኙ',
      statNotAttending: 'የማይገኙ',
      statExpectedAttendees: 'የሚጠበቁ እንግዶች',
      noRsvpsYet: 'ለዚህ ሰርግ እስካሁን ምንም የRSVP መልስ የለም',
      noRsvpsDesc: 'እንግዶች በጥሪው ገጽ ላይ መልስ ሲልኩ እዚህ በግል ይታያሉ።',
      colGuestName: 'የእንግዳ ስም',
      colGuestCount: 'እንግዶች',
      colMessage: 'መልዕክት / ማስታወሻ',
      colSubmitted: 'የተላከበት ቀን',
      deleteRsvpTitle: 'የRSVP መልስ ሰርዝ',
      deleteRsvpDesc: (name) => `የ"${name}" የRSVP መልስ ይሰረዝ?`,
      shareTitle: 'የሰርግ ጥሪን አጋራ',
      shareDraftWarning: (status) =>
        `ማሳሰቢያ፡ ይህ ሰርግ አሁን "${status}" ሁኔታ ላይ ነው። እንግዶች እንዲያዩት እባክዎ ያትሙት።`,
      publicUrlLabel: 'የጥሪ ህዝባዊ አድራሻ',
      copy: 'ቅዳ',
      copied: 'ተቀድቷል',
      whatsappPreviewLabel: 'የWhatsApp መልዕክት ቅድመ እይታ',
      shareOnWhatsapp: 'WhatsApp',
      nativeShare: 'አጋራ',
      openPublicPage: 'ገጹን ክፈት',
      hostDashboardUrlLabel: 'የጋባዡ የግል ዳሽቦርድ አድራሻ (መልሶችን መከታተያ)',
      hostDashboardHint:
        'ይህንን አድራሻ ለባለሰርጉ ብቻ ይላኩ፤ የእንግዶችን መልስ፣ የሚጠበቁ እንግዶችን ብዛት እና መልካም ምኞቶችን እንዲከታተሉ ያስችላል።',
      copyBothLinks: 'ሁለቱንም ሊንኮች ቅዳ',
      copiedBothLinks: 'ሁለቱም ሊንኮች ተቀድተዋል',
      sendBothWhatsapp: 'ሁለቱንም በWhatsApp ላክ',
      openHostDashboard: 'ዳሽቦርዱን ክፈት',
      regenerateHostLink: 'አዲስ የዳሽቦርድ ሊንክ ፍጠር',
      hostLinkRegenerated: 'አዲስ የጋባዥ ዳሽቦርድ ሊንክ ተፈጥሯል።',
      shareLinksButton: 'ሊንኮችን አጋራ',
      inviteLinkBadge: 'ጥሪ',
      coupleDashboardBadge: 'ዳሽቦርድ',
      eventTypeAll: 'ሁሉም ዝግጅቶች',
      eventTypeWedding: 'ሰርግ',
      eventTypeBirthday: 'ልደት',
    },
    hostDashboard: {
      badge: 'የጋባዥ የግል ዳሽቦርድ',
      subtitle: 'የእንግዶች መልስ እና ለመስተንግዶ ዝግጅት የተጠናቀረ መረጃ',
      refresh: 'አድስ',
      viewInvitation: 'የጥሪ ካርዱን ይመልከቱ',
      shareInvitation: 'ጥሪውን አጋራ',
      copyInviteLink: 'የጥሪ ሊንኩን ቅዳ',
      inviteLinkCopied: 'የጥሪ ሊንኩ ተቀድቷል',
      statExpectedGuests: 'የሚጠበቁ እንግዶች ብዛት',
      statExpectedHint: 'ለመቀመጫ እና ለምግብ ዝግጅት',
      statAttendingParties: 'እንገኛለን ያሉ',
      statUnableToAttend: 'መገኘት የማይችሉ',
      statTotalFeedback: 'ጠቅላላ መልሶች',
      statPageViews: 'የጥሪው እይታዎች',
      hospitalityTitle: 'የመስተንግዶ ዝግጅት ማጠቃለያ',
      hospitalitySummary: (expected, attending, total, eventType) =>
        eventType === 'birthday'
          ? `እስካሁን ከተመዘገቡ ${total} መልሶች ውስጥ ${attending} ምላሽ ሰጪዎች (${expected} ጠቅላላ እንግዶች) በልደቱ ላይ እንደሚገኙ አረጋግጠዋል።`
          : `እስካሁን ከተመዘገቡ ${total} መልሶች ውስጥ ${attending} ምላሽ ሰጪዎች (${expected} ጠቅላላ እንግዶች) በሰርጉ ላይ እንደሚገኙ አረጋግጠዋል።`,
      filterAll: 'ሁሉም',
      filterAttending: 'የሚገኙ',
      filterNotAttending: 'የማይገኙ',
      filterWithNotes: 'መልዕክት ያላቸው',
      searchPlaceholder: 'በእንግዳ ስም ወይም መልዕክት ይፈልጉ...',
      emptyTitle: 'እስካሁን ምንም የእንግዳ መልስ የለም',
      emptyDesc: 'እንግዶች በጥሪ ካርዱ ላይ መልስ ሲልኩ ዝርዝሩ እዚህ ወዲያውኑ ይታያል።',
      emptyFilteredDesc: 'ከተመረጠው ማጣሪያ ጋር የሚዛመድ መልስ አልተገኘም።',
      guestCountBadge: (count) => `${count} ${count === 1 ? 'እንግዳ' : 'እንግዶች'}`,
      attendingBadge: 'ይገኛሉ',
      notAttendingBadge: 'አይገኙም',
      noNote: 'ምንም ተጨማሪ ማስታወሻ አልተጻፈም',
      notFoundTitle: 'ዳሽቦርዱ አልተገኘም',
      notFoundBody:
        'ይህ የግል ዳሽቦርድ ሊገኝ አልቻለም፣ ሰርጉ ገና አልታተመም (Unpublished) ወይም የጊዜ ገደቡ አልፏል።',
      privacyFooter: 'የግል የመስተንግዶ መከታተያ ገጽ — ይህን ሊንክ ለባለሰርጉ ብቻ ያቆዩት።',
      settingsButton: 'ቅንብሮች',
      settingsTitle: 'የጥሪ ገጽ ቅንብሮች',
      settingsSubtitle: 'በጥሪ ገጹ ላይ የሚታዩ ይዘቶችን እና የጀርባ ሙዚቃውን ያስተካክሉ።',
      visibilitySectionTitle: 'በጥሪ ገጹ የሚታዩ ይዘቶች',
      toggleMusic: 'የጀርባ ሙዚቃ',
      toggleCountdown: 'የቀን መቁጠሪያ (Countdown)',
      toggleGallery: 'የፎቶ ማዕከል (Gallery)',
      toggleMap: 'የቦታ ካርታ (Map)',
      toggleRsvp: 'የመልስ መስጫ ቅጽ (RSVP)',
      musicSectionTitle: 'የጥሪ ሙዚቃ',
      uploadMusicLabel: 'የሙዚቃ ፋይል ይጫኑ',
      uploadMusicButton: 'ሙዚቃ ይምረጡ እና ይጫኑ',
      uploadingMusic: 'ሙዚቃ በመጫን ላይ...',
      uploadMusicSuccess: 'ሙዚቃው ተጭኗል። ለማስቀመጥ «ቅንብሮችን አስቀምጥ»ን ይጫኑ።',
      uploadMusicHint: 'MP3, M4A, WAV ወይም OGG (እስከ 20MB)',
      musicUrlLabel: 'የሙዚቃ ሊንክ (Audio URL)',
      musicUrlPlaceholder: 'https://.../song.mp3',
      musicTitleLabel: 'የሙዚቃው ርዕስ',
      musicTitlePlaceholder: 'ለምሳሌ፡ የሰርግ ሙዚቃ',
      musicVolumeLabel: 'የድምጽ መጠን',
      musicLoopLabel: 'ሙዚቃው በተደጋጋሚ ይጫወት (Loop)',
      musicPreviewLabel: 'ሙዚቃውን ያዳምጡ',
      resetSettings: 'ዳግም አስጀምር',
      settingsResetNotice: 'ቅንብሮች ወደ መጀመሪያው ተመልሰዋል። ለማጽደቅ አስቀምጥን ይጫኑ።',
      saveSettings: 'ቅንብሮችን አስቀምጥ',
      savingSettings: 'በማስቀመጥ ላይ...',
      settingsSaved: 'የጥሪ ገጽ ቅንብሮች በተሳካ ሁኔታ ተቀምጠዋል።',
      settingsSaveError: 'ቅንብሮችን ማስቀመጥ አልተቻለም።',
    },
    wizard: {
      createTitle: 'አዲስ ሰርግ ፍጠር',
      editTitle: 'የሰርግ ጥሪን አርትዕ',
      createSubtitle: 'ብጁ የሰርግ ጥሪ ለመፍጠር ከታች ያሉትን ክፍሎች ይሙሉ።',
      steps: {
        couple: 'የጥንዶች መረጃ',
        datetime: 'ቀን እና ሰዓት',
        locations: 'ቦታዎች',
        photos: 'ፎቶዎች',
        music: 'ሙዚቃ',
        design: 'ንድፍ',
        settings: 'ቅንብሮች እና SEO',
      },
      livePreview: 'ቀጥታ ቅድመ እይታ',
      livePreviewTitle: 'የጥሪ ቀጥታ ቅድመ እይታ',
      livePreviewSubtitle: 'ከማስቀመጥዎ በፊት አሁን ያሉትን መረጃዎች ያሳያል',
      closePreview: 'ቅድመ እይታ ዝጋ',
      saveAsDraft: 'እንደ ረቂቅ አስቀምጥ',
      saving: 'በማስቀመጥ ላይ...',
      publishInvitation: 'ጥሪውን አትም',
      saveKeepPublished: 'አስቀምጥ እና እንደታተመ አቆይ',
      publishing: 'በማተም ላይ...',
      coupleSectionTitle: 'የጥንዶች መረጃ',
      coupleSectionDesc: 'የሙሽሮቹን ስም፣ የመግቢያ መልዕክቶች እና ታሪካቸውን ያስገቡ።',
      eventTypeLabel: 'የዝግጅቱ ዓይነት',
      eventTypeWedding: 'የሰርግ ጥሪ',
      eventTypeBirthday: 'የልደት ጥሪ',
      groomNameEn: 'የሙሽራው ሙሉ ስም (እንግሊዝኛ) *',
      groomNameAm: 'የሙሽራው ሙሉ ስም (አማርኛ) *',
      brideNameEn: 'የሙሽሪት ሙሉ ስም (እንግሊዝኛ) *',
      brideNameAm: 'የሙሽሪት ሙሉ ስም (አማርኛ) *',
      groomDesc: 'ስለ ሙሽራው አጭር መግለጫ (አማራጭ)',
      brideDesc: 'ስለ ሙሽሪት አጭር መግለጫ (አማራጭ)',
      weddingTitle: 'የሰርግ ርዕስ *',
      familyNames: 'የቤተሰብ ስሞች (አማራጭ)',
      introMessage: 'የመግቢያ መልዕክት',
      invitationMessage: 'ዋና የጥሪ መልዕክት *',
      loveStory: 'የጥንዶቹ የፍቅር ታሪክ (አማራጭ)',
      birthdaySectionTitle: 'የልደት ባለቤት መረጃ',
      birthdaySectionDesc: 'የልደቱን ባለቤት ስም፣ ዕድሜ እና የጥሪ መልዕክቶች ያስገቡ።',
      celebrantNameEn: 'የልደቱ ባለቤት ስም (እንግሊዝኛ) *',
      celebrantNameAm: 'የልደቱ ባለቤት ስም (አማርኛ) *',
      celebrantAge: 'ዕድሜ (አማራጭ)',
      celebrantAgePlaceholder: 'ለምሳሌ፡ 25',
      celebrantDesc: 'ስለ ልደቱ ባለቤት አጭር መግለጫ (አማራጭ)',
      birthdayTitle: 'የልደት ጥሪ ርዕስ *',
      hostNames: 'የአዘጋጅ / የቤተሰብ ስሞች (አማራጭ)',
      birthdayStory: 'ስለ ልደቱ ባለቤት ታሪክ / ማስታወሻ (አማራጭ)',
      birthdayDateTimeTitle: 'የልደት ቀን እና ሰዓት',
      birthdayDateTimeDesc: 'የልደት በዓሉን ቀን፣ ሰዓት እና የቀጥታ መቁጠሪያ ያቀናብሩ።',
      birthdayDate: 'የልደት ቀን *',
      partyStartTime: 'የበዓሉ መጀመሪያ ሰዓት *',
      partyReceptionTime: 'የእራት / ኬክ ሰዓት (አማራጭ)',
      enableBirthdayCountdown: 'የቀጥታ የልደት መቁጠሪያን አንቃ',
      enableBirthdayCountdownDesc: 'እስከ ልደቱ ቀን ድረስ የቀሩ ወራትን፣ ቀናትን፣ ሰዓታትን እና ደቂቃዎችን ያሳያል።',
      birthdayLocationsTitle: 'የልደት ቦታዎች እና መርሐ ግብር',
      birthdayLocationsDesc: 'የልደት በዓሉ የሚከበርበትን ቦታ ከGoogle Maps አቅጣጫ ጋር ያክሉ።',
      birthdayPhotosTitle: 'የልደቱ ባለቤት እና የማዕከል ፎቶዎች',
      birthdayPhotosDesc: 'የሽፋን፣ የባለቤቱ እና የማዕከል ፎቶዎችን ይጫኑ።',
      quoteText: 'የመጽሐፍ ቅዱስ ጥቅስ ወይም አባባል (አማራጭ)',
      quoteAuthor: 'የጥቅሱ ምንጭ / ደራሲ',
      closingMessage: 'የመዝጊያ መልዕክት',
      thankYouSignature: 'የምስጋና ፊርማ',
      dateTimeSectionTitle: 'የሰርግ ቀን እና ሰዓት',
      dateTimeSectionDesc: 'የሰርጉን ቀን፣ ሰዓት (Africa/Addis_Ababa ጨምሮ) እና የቀጥታ መቁጠሪያ ያቀናብሩ።',
      weddingDate: 'የሰርግ ቀን *',
      ceremonyStartTime: 'የሥነ ሥርዓት መጀመሪያ ሰዓት *',
      receptionTime: 'የግብዣ ሰዓት (አማራጭ)',
      weddingTimezone: 'የሰርግ የሰዓት ክልል (Timezone) *',
      timezoneHint: 'የቀጥታ መቁጠሪያው ቀሪ ወራት፣ ቀናት፣ ሰዓታት፣ ደቂቃዎች እና ሰከንዶችን በዚህ ሰዓት ክልል ያሰላል።',
      dateDisplayFormat: 'የቀን አቀራረብ ቅርጸት',
      datePreviewPrefix: 'ቅድመ እይታ፡',
      enableCountdown: 'የቀጥታ የሰርግ መቁጠሪያን አንቃ',
      enableCountdownDesc: 'ወራት፣ ቀናት፣ ሰዓታት፣ ደቂቃዎች እና ሰከንዶችን በየሰከንዱ ያሳያል።',
      locationsSectionTitle: 'የሰርግ ቦታዎች እና ዝግጅቶች',
      locationsSectionDesc: 'የሥነ ሥርዓት እና የግብዣ አዳራሾችን ከGoogle Maps አቅጣጫ ጋር ያክሉ።',
      addLocation: 'ቦታ ጨምር',
      noLocationsTitle: 'እስካሁን ምንም ቦታ አልተጨመረም',
      noLocationsDesc: 'እንግዶች ትክክለኛ የGoogle Maps አቅጣጫ እንዲያገኙ የሰርግ ቦታዎችን ያክሉ።',
      addCeremonyLocation: 'የሥነ ሥርዓት ቦታ ጨምር',
      eventIndex: (n) => `ዝግጅት #${n}`,
      eventName: 'የዝግጅት ስም *',
      venueName: 'የአዳራሽ / ቦታ ስም *',
      fullAddress: 'ሙሉ አድራሻ *',
      eventDate: 'የዝግጅቱ ቀን *',
      startTime: 'መጀመሪያ ሰዓት *',
      googleMapsUrl: 'የGoogle Maps አድራሻ (URL)',
      latitude: 'ላቲቲዩድ (አማራጭ)',
      longitude: 'ሎንጊቲዩድ (አማራጭ)',
      photosSectionTitle: 'የጥንዶች እና የማዕከል ፎቶዎች',
      photosSectionDesc: 'የሽፋን፣ የሙሽራው፣ የሙሽሪት እና የማዕከል ፎቶዎችን ይጫኑ። ፎቶዎች በራስ-ሰር ይመቻቻሉ።',
      photoCategory: 'የፎቶ ምድብ',
      uploadPhotos: 'ፎቶዎችን ጫን',
      uploadingPhotos: 'በማመቻቸት እና በመጫን ላይ...',
      pasteImageUrl: 'ወይም የውጭ የምስል አድራሻ (https://...) ያስገቡ',
      addUrl: 'URL ጨምር',
      noPhotosTitle: 'እስካሁን ምንም ፎቶ አልተጫነም',
      noPhotosDesc: 'ከላይ ምድብ ይምረጡ እና አንድ ወይም ብዙ ፎቶዎችን ይጫኑ።',
      primaryCoverBadge: 'ዋና / የሽፋን ፎቶ',
      photoCaptionPlaceholder: 'የፎቶ መግለጫ (አማራጭ)',
      featured: 'ዋና ፎቶ',
      setPrimary: 'ዋና አድርግ',
      photoCategories: {
        cover: 'የሽፋን ፎቶ',
        couple: 'የጥንዶች ፎቶ',
        groom: 'የሙሽራው ፎቶ',
        bride: 'የሙሽሪት ፎቶ',
        gallery: 'የማዕከል ፎቶ',
      },
      musicSectionTitle: 'የጀርባ ሙዚቃ',
      musicSectionDesc:
        'ፈቃድ ያለው MP3 ይጫኑ፣ ከተዘጋጁ ሙዚቃዎች ይምረጡ ወይም URL ያስገቡ። እንግዶች "ጥሪውን ይክፈቱ" ሲሉ ሙዚቃው ይጀምራል።',
      enableMusic: 'የጀርባ ሙዚቃን አንቃ',
      enableMusicDesc: 'የማጫወቻ፣ የማቆሚያ እና የድምጽ መዝጊያ መቆጣጠሪያ ያሳያል።',
      uploadAudioTitle: 'የድምጽ ፋይል ጫን (MP3)',
      uploadAudioDesc: 'ከፍተኛው 20 MB። ሙዚቃውን የመጠቀም ፈቃድ እንዳለዎት ያረጋግጡ።',
      uploadMp3: 'MP3 ጫን',
      uploadingAudio: 'በመጫን ላይ...',
      trackTitle: 'የሙዚቃው ርዕስ',
      audioUrl: 'የድምጽ አድራሻ (URL)',
      audioPreview: 'የድምጽ ቅድመ ማዳመጫ',
      predefinedTracksTitle: 'ወይም ከተዘጋጁ ነጻ ሙዚቃዎች ይምረጡ',
      defaultVolume: 'መደበኛ የድምጽ መጠን',
      loopMusic: 'ሙዚቃውን ደጋግም',
      loopMusicDesc: 'ሲያልቅ በራስ-ሰር እንደገና ያጫውታል።',
      loopLabel: 'ይደጋገም',
      onceLabel: 'አንድ ጊዜ',
      designSectionTitle: 'የጥሪ ንድፍ እና ገጽታ',
      designSectionDesc: 'የተመረጠ የሰርግ ገጽታ ይምረጡ እና ቀለሞችን፣ ፊደላትን እና ማስጌጫዎችን ያስተካክሉ።',
      colorCustomization: 'የቀለም ማስተካከያ',
      resetDefaults: 'ወደ መደበኛ ቀለሞች መልስ',
      colorLabels: {
        primaryColor: 'ዋና ቀለም',
        secondaryColor: 'ሁለተኛ ቀለም',
        backgroundColor: 'የገጽ መደብ',
        surfaceColor: 'የካርድ መደብ',
        textColor: 'የጽሑፍ ቀለም',
      },
      fontCombination: 'የፊደል ቅንጅት',
      buttonStyle: 'የቁልፍ ቅርጽ',
      decorativeElements: 'የውበት ማስጌጫዎች',
      backgroundEffectTitle: 'የጥሪ ካርድ ተንቀሳቃሽ ውበት (Background Effect)',
      backgroundEffectDesc:
        'እንግዶች ጥሪውን ሲመለከቱ ከጀርባ የሚፈስ የሻምፓኝ ብልጭታ፣ ወርቃማ ቅንጣቶች ወይም አበቦች ይምረጡ።',
      backgroundEffects: {
        'champagne-shimmer': {
          name: 'የሻምፓኝ ወርቃማ ብልጭታ',
          desc: 'ወደ ላይ የሚፈሱ ወርቃማ የሻምፓኝ አረፋዎች እና የሚያብረቀርቁ ብልጭታዎች',
        },
        'falling-gold-flakes': {
          name: 'ከላይ የሚወርዱ ወርቃማ ቅንጣቶች',
          desc: 'ከላይ ወደ ታች በለስላሳ ሁኔታ የሚወርዱ የሚያብረቀርቁ የወርቅ ኮከቦች',
        },
        'floating-petals': {
          name: 'የሚንሳፈፉ የአበባ ቅጠሎች',
          desc: 'ከላይ ወደ ታች በቀስታ የሚወርዱ ሮማንቲክ የአበባ ቅጠሎች',
        },
        'celestial-twinkle': {
          name: 'የሰማይ ኮከቦች እና ብርሃን',
          desc: 'በለስላሳ ሁኔታ የሚያበሩ የብርሃን ክቦች እና ኮከቦች',
        },
        'royal-ribbons': {
          name: 'ወርቃማ ብልጭታ እና ልቦች',
          desc: 'የወርቅ ብናኞች ከለስላሳ ተንሳፋፊ ልቦች ጋር',
        },
        none: {
          name: 'ምንም (የተረጋጋ መደብ)',
          desc: 'ያለ ምንም ተንቀሳቃሽ ውበት ቀጥተኛ መደብ',
        },
      },
      settingsSectionTitle: 'URL Slug፣ አገልግሎቶች እና SEO',
      settingsSectionDesc: 'ልዩ ህዝባዊ አድራሻውን፣ የሚታዩ ክፍሎችን፣ የጊዜ ገደብ እና የSEO መረጃዎችን ያቀናብሩ።',
      slugLabel: 'ልዩ የጥሪ URL Slug *',
      autoGenerateSlug: 'ከስሞች በራስ-ሰር ፍጠር',
      checkAvailability: 'መኖሩን አረጋግጥ',
      checkingSlug: 'በማረጋገጥ ላይ...',
      slugAvailable: 'ይህ URL slug ክፍት ነው!',
      slugTaken: 'ይህ slug አስቀድሞ ተይዟል። እባክዎ ሌላ ይምረጡ።',
      publicUrlPrefix: 'ህዝባዊ አድራሻ፡',
      invitationModules: 'የጥሪው ክፍሎች',
      moduleLabels: {
        countdown_enabled: 'የሰርግ መቁጠሪያ',
        gallery_enabled: 'የፎቶ ማዕከል',
        rsvp_enabled: 'የእንግዶች RSVP ቅጽ',
        map_enabled: 'የካርታ ክፍል',
        music_enabled: 'የጀርባ ሙዚቃ',
      },
      invitationStatus: 'የጥሪው ሁኔታ',
      statusOptions: {
        draft: 'ረቂቅ (የግል)',
        published: 'የታተመ (ለህዝብ ክፍት)',
        archived: 'የተቀመጠ (የተደበቀ)',
      },
      expirationDate: 'የማብቂያ ቀን (አማራጭ)',
      expirationHint: 'ገደብ ከሌለው ባዶ ይተዉት።',
      seoSectionTitle: 'SEO እና የማጋሪያ መረጃ',
      seoTitle: 'SEO / የማጋሪያ ርዕስ',
      socialImageUrl: 'የማጋሪያ ምስል URL (አማራጭ)',
      seoDescription: 'SEO / WhatsApp መግለጫ',
    },
  },
  en: {
    common: {
      brandName: 'AMORIA',
      languageName: 'English',
      switchToLanguage: 'አማርኛ',
      loading: 'Loading...',
      verifyingSession: 'Verifying administrator session...',
      cancel: 'Cancel',
      confirm: 'Confirm',
      processing: 'Processing...',
      delete: 'Delete',
      save: 'Save',
      edit: 'Edit',
      preview: 'Preview',
      close: 'Close',
      previous: 'Previous',
      next: 'Next',
      backToHome: 'Return Home',
      refresh: 'Refresh',
      pageNotFoundTitle: 'Page Not Found',
      pageNotFoundSubtitle: 'The page you are looking for does not exist or has been moved.',
      error404: '404 Error',
      on: 'On',
      off: 'Off',
    },
    home: {
      adminStudio: 'Admin Studio',
      heroBadge: 'Multi-Wedding Digital Invitation Platform',
      heroTitle: 'Craft Unforgettable Wedding Invitations at Scale',
      heroSubtitle:
        'Manage unlimited couples from one secure studio. Every published wedding receives its own bespoke design, interactive envelope opening, live countdown, photo gallery, maps, music, and private RSVP tracking.',
      openAdminDashboard: 'Open Admin Dashboard',
      themesEyebrow: 'Curated Aesthetics',
      themesTitle: 'Signature Wedding & Birthday Themes',
      footerText: 'AMORIA Digital Wedding & Birthday Invitation Platform',
      themes: {
        'classic-royal': {
          name: 'Classic Royal Wedding',
          tagline: 'Cream, brushed gold & heirloom elegance',
          description:
            'Cream and brushed gold palette with timeless serif typography, ornamental frames, and delicate floral flourishes.',
        },
        'modern-minimalist': {
          name: 'Modern Minimalist',
          tagline: 'Warm alabaster, clean lines & editorial poise',
          description:
            'White and warm beige tones with crisp architectural typography, generous whitespace, and photography-first layout.',
        },
        'romantic-floral': {
          name: 'Romantic Floral',
          tagline: 'Blush rose, ivory & botanical grace',
          description:
            'Soft blush pink and ivory hues accented with botanical rose illustrations and lyrical calligraphy.',
        },
        'luxury-dark': {
          name: 'Luxury Dark',
          tagline: 'Deep burgundy, obsidian & champagne gold',
          description:
            'Velvety burgundy and obsidian dark backdrop illuminated by luminous gold typography and cinematic contrast.',
        },
        'habesha-gold': {
          name: 'Habesha Heritage',
          tagline: 'Woven ivory, ceremonial crimson & burnished gold',
          description:
            'Inspired by traditional Ethiopian Shemma weave and geometric Tilet motifs with warm gold and crimson accents.',
        },
        'emerald-garden': {
          name: 'Emerald Botanical',
          tagline: 'Forest emerald, misty sage & antique brass',
          description:
            'Lush garden-estate palette pairing deep emerald and soft sage ivory with delicate olive-branch flourishes.',
        },
        'midnight-sapphire': {
          name: 'Midnight Sapphire',
          tagline: 'Royal navy, sapphire mist & moonlight gold',
          description:
            'Dramatic evening gala aesthetic featuring deep midnight navy velvet, celestial crests, and luminous gold.',
        },
        'terracotta-sunset': {
          name: 'Terracotta & Champagne',
          tagline: 'Sunlit clay, warm linen & amber sand',
          description:
            'Earthy terracotta and warm apricot-linen tones crafted for outdoor ceremonies and golden-hour celebrations.',
        },
        'birthday-confetti': {
          name: 'Golden Confetti Bash',
          tagline: 'Festive gold, warm coral & sparkling joy',
          description:
            'Warm champagne ivory with festive gold and coral accents, celebratory confetti ornaments, and lively shimmer.',
        },
        'birthday-pastel': {
          name: 'Dreamy Pastel Celebration',
          tagline: 'Lavender mist, blush rose & soft petals',
          description:
            'Soft blush-lavender and rose hues paired with playful flourishes and drifting silk petals.',
        },
        'birthday-midnight': {
          name: 'Midnight VIP Milestone',
          tagline: 'Obsidian night, rose-gold & champagne sparkle',
          description:
            'Sleek obsidian backdrop with champagne gold and rose-gold highlights crafted for milestone birthdays.',
        },
        'birthday-garden': {
          name: 'Sunlit Garden Party',
          tagline: 'Fresh emerald teal, citrus gold & sunlit linen',
          description:
            'Fresh botanical sage, warm citrus amber, and natural linen crafted for daytime birthday gatherings.',
        },
      },
      features: [
        {
          title: 'Eight Signature Themes',
          desc: 'Classic Royal, Habesha Heritage, Emerald Botanical, Midnight Sapphire, Terracotta, and more — customizable per couple.',
        },
        {
          title: 'Timezone-Exact Countdown',
          desc: 'Live months, days, hours, minutes, and seconds accurate across Africa/Addis_Ababa and global timezones.',
        },
        {
          title: 'Optimized Photo Galleries',
          desc: 'Client-side image optimization, masonry layouts, and smooth touch-ready lightbox viewing.',
        },
        {
          title: 'Gesture-Safe Background Audio',
          desc: 'Starts effortlessly when guests open the envelope card, with graceful fallback and mute controls.',
        },
        {
          title: 'Unique Shareable URLs',
          desc: 'Every couple receives a dedicated /w/couple-slug link ready for WhatsApp and mobile browsers.',
        },
        {
          title: 'Multi-Tenant RLS Security',
          desc: 'Strict PostgreSQL Row Level Security isolates every wedding and keeps guest RSVPs private.',
        },
      ],
    },
    invitation: {
      youAreInvited: 'You Are Invited',
      openInvitation: 'Open Invitation',
      includesMusic: 'Includes background music',
      rsvpNow: 'RSVP Now',
      exploreDetails: 'Explore Details',
      withJoyBlessings: 'With Joy & Blessings',
      ourInvitation: 'Our Invitation',
      theGroom: 'The Groom',
      theBride: 'The Bride',
      ourLoveStory: 'Our Love Story',
      birthdayInvitationTitle: 'Birthday Invitation',
      birthdayCelebrant: 'Guest of Honor',
      birthdayTurningAge: (age) => `Celebrating ${age} Years`,
      birthdayStory: 'About the Celebrant',
      birthdayCountingDown: 'Counting Down to the Party',
      birthdayArrivedDesc: (name) =>
        `${name}'s birthday celebration has begun! Thank you for joining this joyful milestone.`,
      birthdaySchedule: 'Party Schedule',
      birthdayRsvpIntro: (name) =>
        `Please let us know if you can join ${name}'s birthday celebration.`,
      birthdayWillYouAttend: 'Will you join the celebration? *',
      birthdayWishesLabel: 'Birthday Wishes or Note (Optional)',
      saveTheDate: 'Save The Date',
      countingDown: 'Counting Down to Forever',
      celebrationArrived: 'The Celebration Has Arrived!',
      celebrationArrivedDesc: (groom, bride) =>
        `${groom} & ${bride}'s wedding celebration has begun. Thank you for being part of this joyful milestone.`,
      calculatedIn: (tz) => `Calculated in ${tz.replace(/_/g, ' ')}`,
      countdownUnits: {
        months: 'Months',
        days: 'Days',
        hours: 'Hours',
        minutes: 'Minutes',
        seconds: 'Seconds',
      },
      capturedMoments: 'Captured Moments',
      photoGallery: 'Our Photo Gallery',
      orderOfEvents: 'Order of Events',
      weddingSchedule: 'Wedding Schedule',
      eventLabel: (n) => `Event ${n}`,
      openInGoogleMaps: 'Open in Google Maps',
      venuesDirections: 'Venues & Directions',
      locationMap: 'Location & Map',
      getDirections: 'Get Directions',
      kindlyRespond: 'Kindly Respond',
      rsvpHeading: 'RSVP',
      rsvpIntro: (groom, bride) =>
        `Please let ${groom} & ${bride} know if you will be able to celebrate with us.`,
      guestNameLabel: 'Guest Name *',
      guestNamePlaceholder: 'Enter your full name',
      willYouAttend: 'Will you attend? *',
      joyfullyAttending: 'Joyfully Attending',
      regretfullyUnable: 'Regretfully Unable',
      numberOfAttendees: 'Number of Attendees',
      guestSingular: 'Guest',
      guestPlural: 'Guests',
      wishesLabel: 'Wishes or Note for the Couple (Optional)',
      wishesPlaceholder: 'Share your blessings, dietary notes, or warm wishes...',
      confirmRsvp: 'Confirm RSVP',
      sendingRsvp: 'Sending RSVP...',
      rsvpThankYou: 'Thank You for Your Response!',
      rsvpSavedLive:
        'Your RSVP has been recorded. We are deeply grateful and look forward to celebrating together.',
      rsvpSavedPreview:
        'Preview Mode: In the live invitation, this response is saved securely to Supabase for the couple to review.',
      submitAnotherResponse: 'Submit another response',
      previewRsvpNotice: 'Preview Mode: Form submissions are simulated here.',
      defaultThankYou: 'With love & gratitude',
      replayEnvelope: 'Replay Opening Animation',
      nowPlaying: 'Now Playing',
      paused: 'Paused',
      defaultMusicTitle: 'Wedding Soundtrack',
      notAvailableTitle: 'Invitation Not Available',
      notAvailableBody:
        'This wedding invitation could not be found, has not been published yet, or has expired.',
      rsvpGenericError: 'Could not send your RSVP. Please try again.',
    },
    admin: {
      studioLabel: 'Admin Studio',
      navDashboard: 'Dashboard',
      navCreateWedding: 'Create Wedding',
      navRsvps: 'RSVP Responses',
      signedInAs: 'Signed in as',
      administratorFallback: 'Administrator',
      signOut: 'Sign Out',
      signedOutToast: 'Signed out successfully.',
      newButton: 'New',
      loginTitle: 'AMORIA Studio',
      loginSubtitle: 'Administrator sign-in for multi-wedding management',
      emailLabel: 'Administrator Email',
      passwordLabel: 'Password',
      signInButton: 'Sign In to Dashboard',
      signingIn: 'Signing In...',
      noPublicSignupNote:
        'Public administrator registration is disabled. New administrator accounts must be provisioned securely through Supabase Authentication.',
      dashboardTitle: 'Wedding Invitations',
      dashboardSubtitle:
        'Create, customize, preview, and publish unlimited wedding invitations.',
      createNewWedding: 'Create New Invite',
      statTotalWeddings: 'Total Weddings',
      statPublished: 'Published',
      statDrafts: 'Drafts',
      statArchived: 'Archived',
      statTotalViews: 'Total Views',
      searchWeddingsPlaceholder: 'Search by couple names, title, or URL slug...',
      allStatuses: 'All Statuses',
      statusPublished: 'Published',
      statusDraft: 'Draft',
      statusArchived: 'Archived',
      sortCreatedDate: 'Sort: Created Date',
      sortWeddingDate: 'Sort: Wedding Date',
      sortCoupleName: 'Sort: Couple Name',
      sortAsc: 'Asc ↑',
      sortDesc: 'Desc ↓',
      emptyWeddingsTitle: 'No wedding invitations yet',
      emptyFilteredTitle: 'No weddings match your filters',
      emptyWeddingsDesc:
        'Click "Create New Invite" to design your first digital invitation.',
      emptyFilteredDesc: 'Try adjusting your search or status filter.',
      colCouple: 'Couple',
      colWeddingDate: 'Wedding Date',
      colStatus: 'Status',
      colUrl: 'Invitation & Dashboard Links',
      colStats: 'Stats',
      colCreated: 'Created',
      colActions: 'Actions',
      viewsLabel: 'views',
      rsvpsLabel: 'RSVPs',
      publishAction: 'Publish',
      unpublishAction: 'Unpublish',
      pageOf: (current, total, count) => `Page ${current} of ${total} (${count} weddings)`,
      deleteWeddingTitle: 'Delete Wedding Invitation',
      deleteWeddingDesc: (groom, bride, slug) =>
        `Are you sure you want to permanently delete "${groom} & ${bride}" (/w/${slug}) along with its events, photos, and RSVPs? This cannot be undone.`,
      deleteWeddingConfirm: 'Delete Wedding',
      previewBanner: (slug) => `Admin Preview • /w/${slug}`,
      backToDashboard: 'Dashboard',
      publishNow: 'Publish Now',
      rsvpPageTitle: 'RSVP Guest Responses',
      rsvpPageSubtitle:
        'Private guest attendance management and CSV export, isolated per wedding.',
      exportCsv: 'Export CSV',
      selectWedding: 'Select Wedding',
      noWeddingsAvailable: 'No weddings available',
      searchGuestPlaceholder: 'Search guest name or note...',
      statTotalResponses: 'Total Responses',
      statAttending: 'Attending',
      statNotAttending: 'Not Attending',
      statExpectedAttendees: 'Expected Attendees',
      noRsvpsYet: 'No RSVP responses yet for this wedding',
      noRsvpsDesc:
        'Guest responses submitted on the public invitation will appear here privately.',
      colGuestName: 'Guest Name',
      colGuestCount: 'Guests',
      colMessage: 'Message / Note',
      colSubmitted: 'Submitted',
      deleteRsvpTitle: 'Delete RSVP Response',
      deleteRsvpDesc: (name) => `Remove the RSVP response from "${name}"?`,
      shareTitle: 'Share Wedding Invitation',
      shareDraftWarning: (status) =>
        `Note: This wedding is currently ${status}. Publish it so guests can view the public link.`,
      publicUrlLabel: 'Public Invitation URL',
      copy: 'Copy',
      copied: 'Copied',
      whatsappPreviewLabel: 'WhatsApp Message Preview',
      shareOnWhatsapp: 'WhatsApp',
      nativeShare: 'Share',
      openPublicPage: 'Open Page',
      hostDashboardUrlLabel: 'Private Inviter Dashboard Link (Feedback & Hospitality)',
      hostDashboardHint:
        'Send this private link to the couple/inviter so they can track RSVP headcount, attendance, and guest notes.',
      copyBothLinks: 'Copy Both Links',
      copiedBothLinks: 'Both links copied',
      sendBothWhatsapp: 'Send Both on WhatsApp',
      openHostDashboard: 'Open Dashboard',
      regenerateHostLink: 'Regenerate Dashboard Link',
      hostLinkRegenerated: 'Host dashboard link regenerated.',
      shareLinksButton: 'Share Links',
      inviteLinkBadge: 'Invite',
      coupleDashboardBadge: 'Host',
      eventTypeAll: 'All Events',
      eventTypeWedding: 'Wedding',
      eventTypeBirthday: 'Birthday',
    },
    hostDashboard: {
      badge: 'Private Inviter Dashboard',
      subtitle: 'Live RSVP feedback & guest headcount to prepare your hospitality',
      refresh: 'Refresh',
      viewInvitation: 'View Invitation',
      shareInvitation: 'Share Invitation',
      copyInviteLink: 'Copy Invite Link',
      inviteLinkCopied: 'Invite link copied',
      statExpectedGuests: 'Expected Guests',
      statExpectedHint: 'Total headcount for seating & catering',
      statAttendingParties: 'Attending Responses',
      statUnableToAttend: 'Unable to Attend',
      statTotalFeedback: 'Total Responses',
      statPageViews: 'Invitation Views',
      hospitalityTitle: 'Hospitality Readiness',
      hospitalitySummary: (expected, attending, total) =>
        `Out of ${total} responses so far, ${attending} party response(s) confirmed attendance for ${expected} total guest(s).`,
      filterAll: 'All',
      filterAttending: 'Attending',
      filterNotAttending: 'Unable to Attend',
      filterWithNotes: 'With Notes',
      searchPlaceholder: 'Search guest name or note...',
      emptyTitle: 'No guest feedback yet',
      emptyDesc:
        'As soon as invited guests submit their RSVP on the invitation card, their responses and headcount will appear here.',
      emptyFilteredDesc: 'No guest responses match the current search or filter.',
      guestCountBadge: (count) => `${count} ${count === 1 ? 'guest' : 'guests'}`,
      attendingBadge: 'Attending',
      notAttendingBadge: 'Not Attending',
      noNote: 'No additional note provided',
      notFoundTitle: 'Host Dashboard Not Available',
      notFoundBody:
        'This private dashboard could not be found, the wedding is currently unpublished, or the invitation has expired.',
      privacyFooter: 'Private Hospitality Tracker — Please keep this dashboard link confidential.',
      settingsButton: 'Settings',
      settingsTitle: 'Invitation Page Settings',
      settingsSubtitle: 'Show or hide sections on your invitation page and change the background song.',
      visibilitySectionTitle: 'Visible Content Sections',
      toggleMusic: 'Background Music',
      toggleCountdown: 'Countdown Timer',
      toggleGallery: 'Photo Gallery',
      toggleMap: 'Location Map',
      toggleRsvp: 'RSVP Form',
      musicSectionTitle: 'Background Song',
      uploadMusicLabel: 'Upload Audio File',
      uploadMusicButton: 'Upload Song',
      uploadingMusic: 'Uploading...',
      uploadMusicSuccess: 'Song uploaded. Click Save Settings to apply.',
      uploadMusicHint: 'MP3, M4A, WAV, or OGG up to 20 MB',
      musicUrlLabel: 'Audio URL',
      musicUrlPlaceholder: 'https://.../song.mp3',
      musicTitleLabel: 'Song Title',
      musicTitlePlaceholder: 'e.g., Romantic Instrumental',
      musicVolumeLabel: 'Volume',
      musicLoopLabel: 'Loop background song',
      musicPreviewLabel: 'Preview Song',
      resetSettings: 'Reset',
      settingsResetNotice: 'Settings reset to defaults. Click Save Settings to apply.',
      saveSettings: 'Save Settings',
      savingSettings: 'Saving...',
      settingsSaved: 'Invitation settings saved successfully.',
      settingsSaveError: 'Failed to save invitation settings.',
    },
    wizard: {
      createTitle: 'Create New Wedding',
      editTitle: 'Edit Wedding Invitation',
      createSubtitle:
        'Complete the guided sections below to craft a custom wedding invitation.',
      steps: {
        couple: 'Couple Info',
        datetime: 'Date & Time',
        locations: 'Locations',
        photos: 'Photos',
        music: 'Music',
        design: 'Design',
        settings: 'Settings & SEO',
      },
      livePreview: 'Live Preview',
      livePreviewTitle: 'Live Invitation Preview',
      livePreviewSubtitle: 'Reflects your current form values before saving',
      closePreview: 'Close Preview',
      saveAsDraft: 'Save as Draft',
      saving: 'Saving...',
      publishInvitation: 'Publish Invitation',
      saveKeepPublished: 'Save & Keep Published',
      publishing: 'Publishing...',
      coupleSectionTitle: 'Couple Information',
      coupleSectionDesc: "Enter the couple's names, welcome messages, and story.",
      eventTypeLabel: 'Event Type',
      eventTypeWedding: 'Wedding Invitation',
      eventTypeBirthday: 'Birthday Invitation',
      groomNameEn: "Groom's Full Name (English) *",
      groomNameAm: "Groom's Full Name (Amharic) *",
      brideNameEn: "Bride's Full Name (English) *",
      brideNameAm: "Bride's Full Name (Amharic) *",
      groomDesc: "Groom's Short Description (Optional)",
      brideDesc: "Bride's Short Description (Optional)",
      weddingTitle: 'Wedding Title *',
      familyNames: 'Family Names (Optional)',
      introMessage: 'Custom Introductory Message',
      invitationMessage: 'Invitation Message *',
      loveStory: "Couple's Love Story (Optional)",
      birthdaySectionTitle: 'Celebrant Information',
      birthdaySectionDesc:
        "Enter the birthday celebrant's name, milestone age, and invitation messages.",
      celebrantNameEn: "Celebrant's Full Name (English) *",
      celebrantNameAm: "Celebrant's Full Name (Amharic) *",
      celebrantAge: 'Milestone Age (Optional)',
      celebrantAgePlaceholder: 'e.g. 25',
      celebrantDesc: "About the Celebrant (Optional)",
      birthdayTitle: 'Birthday Title *',
      hostNames: 'Hosted By / Family Names (Optional)',
      birthdayStory: 'Celebration Note or Story (Optional)',
      birthdayDateTimeTitle: 'Birthday Date & Time',
      birthdayDateTimeDesc:
        'Configure party date, start time, timezone, and live countdown behavior.',
      birthdayDate: 'Birthday Date *',
      partyStartTime: 'Party Start Time *',
      partyReceptionTime: 'Cake / Dinner Time (Optional)',
      enableBirthdayCountdown: 'Enable Live Birthday Countdown',
      enableBirthdayCountdownDesc:
        'Displays Months, Days, Hours, Minutes, and Seconds until the celebration.',
      birthdayLocationsTitle: 'Party Venues & Schedule',
      birthdayLocationsDesc:
        'Add party or dinner venues with Google Maps directions.',
      birthdayPhotosTitle: 'Celebrant & Party Photos',
      birthdayPhotosDesc:
        'Upload cover, celebrant portrait, and gallery photos. Images are automatically optimized.',
      quoteText: 'Bible Verse or Inspirational Quote (Optional)',
      quoteAuthor: 'Quote Source / Author',
      closingMessage: 'Custom Closing Message',
      thankYouSignature: 'Thank-You Signature',
      dateTimeSectionTitle: 'Wedding Date & Time',
      dateTimeSectionDesc:
        'Configure ceremony timing, timezone (including Africa/Addis_Ababa), and live countdown behavior.',
      weddingDate: 'Wedding Date *',
      ceremonyStartTime: 'Ceremony Start Time *',
      receptionTime: 'Reception Time (Optional)',
      weddingTimezone: 'Wedding Timezone *',
      timezoneHint:
        'The live countdown calculates remaining months, days, hours, minutes, and seconds in this exact timezone.',
      dateDisplayFormat: 'Date Display Format',
      datePreviewPrefix: 'Preview:',
      enableCountdown: 'Enable Live Wedding Countdown',
      enableCountdownDesc:
        'Displays Months, Days, Hours, Minutes, and Seconds updating every second.',
      locationsSectionTitle: 'Wedding Locations & Events',
      locationsSectionDesc:
        'Add ceremony, reception, or after-party venues with Google Maps directions.',
      addLocation: 'Add Location',
      noLocationsTitle: 'No event locations added yet',
      noLocationsDesc:
        'Add your ceremony and reception venues so guests receive exact Google Maps links.',
      addCeremonyLocation: 'Add Ceremony Location',
      eventIndex: (n) => `Event #${n}`,
      eventName: 'Event Name *',
      venueName: 'Venue Name *',
      fullAddress: 'Full Address *',
      eventDate: 'Event Date *',
      startTime: 'Start Time *',
      googleMapsUrl: 'Google Maps URL',
      latitude: 'Latitude (Optional)',
      longitude: 'Longitude (Optional)',
      photosSectionTitle: 'Couple & Gallery Photos',
      photosSectionDesc:
        'Upload cover, groom, bride, couple, and gallery photos. Images are automatically optimized before saving to Supabase Storage.',
      photoCategory: 'Photo Category',
      uploadPhotos: 'Upload Photos',
      uploadingPhotos: 'Optimizing & Uploading...',
      pasteImageUrl: 'Or paste an external image URL (https://...)',
      addUrl: 'Add URL',
      noPhotosTitle: 'No photos uploaded yet',
      noPhotosDesc: 'Select a category above and upload one or multiple images.',
      primaryCoverBadge: 'Primary / Cover',
      photoCaptionPlaceholder: 'Photo caption (optional)',
      featured: 'Featured',
      setPrimary: 'Set Primary',
      photoCategories: {
        cover: 'Cover Photo',
        couple: 'Couple Photo',
        groom: 'Groom Photo',
        bride: 'Bride Photo',
        gallery: 'Gallery Photo',
      },
      musicSectionTitle: 'Background Music',
      musicSectionDesc:
        'Upload a licensed MP3, choose from curated classical tracks, or enter an audio URL. Playback starts smoothly when guests click "Open Invitation".',
      enableMusic: 'Enable Background Music',
      enableMusicDesc:
        'Displays a floating music player with Play, Pause, and Mute controls.',
      uploadAudioTitle: 'Upload Audio File (MP3)',
      uploadAudioDesc:
        'Max 20 MB. Ensure you hold permission or a license to use the track.',
      uploadMp3: 'Upload MP3',
      uploadingAudio: 'Uploading...',
      trackTitle: 'Track Title',
      audioUrl: 'Audio URL',
      audioPreview: 'Audio Preview',
      predefinedTracksTitle: 'Or Choose a Predefined Public-Domain Track',
      defaultVolume: 'Default Volume',
      loopMusic: 'Loop Music',
      loopMusicDesc: 'Replay automatically when track ends.',
      loopLabel: 'Loop',
      onceLabel: 'Once',
      designSectionTitle: 'Invitation Design & Theme',
      designSectionDesc:
        'Choose a curated wedding template and customize colors, typography, buttons, and decorative ornaments.',
      colorCustomization: 'Color Customization',
      resetDefaults: 'Reset to Theme Defaults',
      colorLabels: {
        primaryColor: 'Primary Accent',
        secondaryColor: 'Secondary Accent',
        backgroundColor: 'Page Background',
        surfaceColor: 'Card Surface',
        textColor: 'Text Color',
      },
      fontCombination: 'Font Combination',
      buttonStyle: 'Button Style',
      decorativeElements: 'Decorative Elements',
      backgroundEffectTitle: 'Animated Background Effect',
      backgroundEffectDesc:
        'Add flowing champagne bubbles, falling gold sparkles, or drifting petals behind the invitation content.',
      backgroundEffects: {
        'champagne-shimmer': {
          name: 'Champagne Shimmer',
          desc: 'Effervescent golden champagne bubbles & rising luminous sparkles',
        },
        'falling-gold-flakes': {
          name: 'Falling Gold Sparkles',
          desc: 'Shiny golden flakes and starlight glints drifting from top to bottom',
        },
        'floating-petals': {
          name: 'Drifting Silk Petals',
          desc: 'Soft romantic petals gently tumbling from top to bottom',
        },
        'celestial-twinkle': {
          name: 'Celestial Starlight & Bokeh',
          desc: 'Dreamy glowing bokeh orbs and twinkling star glints',
        },
        'royal-ribbons': {
          name: 'Golden Dust & Hearts',
          desc: 'Shimmering gold motes paired with delicate floating hearts',
        },
        none: {
          name: 'None (Static Background)',
          desc: 'Clean, motionless invitation backdrop',
        },
      },
      settingsSectionTitle: 'URL Slug, Features & SEO Settings',
      settingsSectionDesc:
        'Configure the unique public URL, enabled invitation modules, expiration, and social sharing metadata.',
      slugLabel: 'Unique Invitation URL Slug *',
      autoGenerateSlug: 'Auto-generate from names',
      checkAvailability: 'Check Availability',
      checkingSlug: 'Checking...',
      slugAvailable: 'This URL slug is available!',
      slugTaken: 'This slug is already in use. Please choose another.',
      publicUrlPrefix: 'Public URL:',
      invitationModules: 'Invitation Modules',
      moduleLabels: {
        countdown_enabled: 'Wedding Countdown',
        gallery_enabled: 'Photo Gallery & Lightbox',
        rsvp_enabled: 'Guest RSVP Form',
        map_enabled: 'Interactive Map Section',
        music_enabled: 'Background Music Player',
      },
      invitationStatus: 'Invitation Status',
      statusOptions: {
        draft: 'Draft (Private)',
        published: 'Published (Publicly Accessible)',
        archived: 'Archived (Hidden from Public)',
      },
      expirationDate: 'Optional Expiration Date',
      expirationHint: 'Leave empty for no expiration.',
      seoSectionTitle: 'SEO & Social Sharing Metadata',
      seoTitle: 'SEO / Share Title',
      socialImageUrl: 'Social Share Image URL (Optional)',
      seoDescription: 'SEO / WhatsApp Preview Description',
    },
  },
};
