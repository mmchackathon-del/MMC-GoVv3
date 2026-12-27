import type { Language } from '../types/civic';

export interface DashboardTranslations {
  title: string;
  subtitle: string;
  scopeLabels: {
    guest: string;
    citizen: string;
    officer: string;
    admin: string;
  };
  tabs: {
    overview: string;
    feed: string;
  };
  actions: {
    openWorkspace: string;
    viewAllConnect: string;
    reportIssue: string;
    refresh: string;
    viewDetails: string;
    trackId: string;
    resetFilters: string;
    prevPage: string;
    nextPage: string;
  };
  metrics: {
    totalLabel: string;
    totalNoteLive: string;
    totalNotePending: string;
    openLabel: string;
    openNoteLive: string;
    openNotePending: string;
    resolvedLabel: string;
    resolvedRateSuffix: string;
    resolvedNotePending: string;
    avgTimeLabel: string;
    avgTimeNoteLive: string;
    avgTimeNotePending: string;
    wardsLabel: string;
    wardsNote: string;
    awaitingAssignLabel: string;
    pendingVerifyLabel: string;
    officialNoticesLabel: string;
  };
  notices: {
    unconfiguredBanner: string;
    sourceDistinction: string;
    loading: string;
    error: string;
    sessionOnlyNote: string;
  };
  analytics: {
    sectionTitle: string;
    statusBreakdownTitle: string;
    categoryBreakdownTitle: string;
    wardHotspotsTitle: string;
    noAnalyticsTitle: string;
    noAnalyticsDesc: string;
    filterHint: string;
    publishedReferencesTitle: string;
    seeAllInFeed: string;
  };
  workflow: {
    title: string;
  };
  feed: {
    searchPlaceholder: string;
    searchLabel: string;
    categoryLabel: string;
    statusLabel: string;
    allCategories: string;
    allStatuses: string;
    sourceAll: string;
    sourceCitizen: string;
    sourceOfficial: string;
    sourceInfra: string;
    showingRange: (start: number, end: number, total: number) => string;
    emptyTitle: string;
    emptyDesc: string;
    pageIndicator: (page: number, totalPages: number) => string;
  };
  sourceLabels: {
    citizenReport: string;
    sessionReport: string;
    officialNotice: string;
  };
  statusLabels: {
    submitted: string;
    under_review: string;
    assigned: string;
    in_progress: string;
    resolved: string;
    rejected: string;
    notice: string;
    active: string;
    completed: string;
  };
}

export const DASHBOARD_TRANSLATIONS: Record<Language, DashboardTranslations> = {
  en: {
    title: 'Civic Issues Dashboard',
    subtitle:
      'Consolidated view of reported civic issues, verified municipal references, response metrics, and grievance tracking across Butwal.',
    scopeLabels: {
      guest: 'Public civic view · Official references & approved summaries',
      citizen: 'Citizen view · Your submitted complaints & public notices',
      officer: 'Officer view · Your assigned complaints & scope metrics',
      admin: 'Admin view · Citywide complaint analytics & verification queues',
    },
    tabs: {
      overview: 'Overview & Analytics',
      feed: 'Issues & Updates',
    },
    actions: {
      openWorkspace: 'Open Workspace',
      viewAllConnect: 'Civic Connect',
      reportIssue: 'Report Issue',
      refresh: 'Refresh',
      viewDetails: 'View Details',
      trackId: 'Track ID',
      resetFilters: 'Reset filters',
      prevPage: 'Previous',
      nextPage: 'Next',
    },
    metrics: {
      totalLabel: 'Total Reports',
      totalNoteLive: 'From active data source',
      totalNotePending: 'Pending live database connection',
      openLabel: 'Open Issues',
      openNoteLive: 'Submitted, review, assigned or in progress',
      openNotePending: 'Pending live database connection',
      resolvedLabel: 'Issues Resolved',
      resolvedRateSuffix: 'resolution rate',
      resolvedNotePending: 'Pending live database connection',
      avgTimeLabel: 'Avg. Resolution Time',
      avgTimeNoteLive: 'From resolved complaint timestamps',
      avgTimeNotePending: 'Requires resolved database timestamps',
      wardsLabel: 'Wards Covered',
      wardsNote: 'Verified Butwal Sub-Metropolitan City scope',
      awaitingAssignLabel: 'Awaiting assignment',
      pendingVerifyLabel: 'Pending verification',
      officialNoticesLabel: 'Published references',
    },
    notices: {
      unconfiguredBanner:
        'No fabricated performance figures are displayed. Complaint counts, resolution rates, and ward analytics populate automatically once Supabase is connected.',
      sourceDistinction:
        'Verified official government portal references are clearly separated from citizen-submitted reports.',
      loading: 'Loading civic dashboard data…',
      error: 'Unable to load live complaint metrics right now. Verified official notices remain available below.',
      sessionOnlyNote: 'Showing session-only demo report metrics submitted in this browser tab.',
    },
    analytics: {
      sectionTitle: 'Civic Analytics & Hotspots',
      statusBreakdownTitle: 'By Status',
      categoryBreakdownTitle: 'By Category',
      wardHotspotsTitle: 'Ward Hotspots (Wards 1–19)',
      noAnalyticsTitle: 'Live complaint analytics awaiting database connection',
      noAnalyticsDesc:
        'Once complaints are recorded in Supabase, status distributions, category breakdowns, and ward hotspots will display here automatically.',
      filterHint: 'Select any bar to filter the feed.',
      publishedReferencesTitle: 'Published Official References',
      seeAllInFeed: 'Browse all in feed',
    },
    workflow: {
      title: 'How grievance tracking is structured',
    },
    feed: {
      searchPlaceholder: 'Search by Track ID (HB-2026-…), title, landmark, or source…',
      searchLabel: 'Search issues and updates',
      categoryLabel: 'Category',
      statusLabel: 'Status',
      allCategories: 'All categories',
      allStatuses: 'All statuses',
      sourceAll: 'All Sources',
      sourceCitizen: 'Citizen Reports',
      sourceOfficial: 'Official Notices',
      sourceInfra: 'Roads, Waste & Water',
      showingRange: (start, end, total) => `Showing ${start}–${end} of ${total} items`,
      emptyTitle: 'No matching issues or updates',
      emptyDesc: 'Try clearing your search or switching source, ward, or category filters.',
      pageIndicator: (page, totalPages) => `Page ${page} of ${totalPages}`,
    },
    sourceLabels: {
      citizenReport: 'Citizen Report',
      sessionReport: 'Session Demo Report',
      officialNotice: 'Official Reference',
    },
    statusLabels: {
      submitted: 'Submitted',
      under_review: 'Under Review',
      assigned: 'Assigned',
      in_progress: 'In Progress',
      resolved: 'Resolved',
      rejected: 'Rejected',
      notice: 'Notice',
      active: 'Active',
      completed: 'Completed',
    },
  },
  ne: {
    title: 'नागरिक समस्या ड्यासबोर्ड',
    subtitle:
      'बुटवलभरका नागरिक गुनासा, प्रमाणित नगर सन्दर्भ, प्रतिक्रिया तथ्याङ्क र गुनासो ट्र्याकिङको एकीकृत दृश्य।',
    scopeLabels: {
      guest: 'सार्वजनिक दृश्य · प्रमाणित सूचना र स्वीकृत सारांश',
      citizen: 'नागरिक दृश्य · तपाईंका गुनासा र सार्वजनिक सूचनाहरू',
      officer: 'अधिकृत दृश्य · तपाईंलाई तोकिएका गुनासा र तथ्याङ्क',
      admin: 'प्रशासक दृश्य · नगरव्यापी गुनासो विश्लेषण र प्रमाणीकरण',
    },
    tabs: {
      overview: 'सारांश र विश्लेषण',
      feed: 'गुनासा र अद्यावधिक',
    },
    actions: {
      openWorkspace: 'कार्यक्षेत्र खोल्नुहोस्',
      viewAllConnect: 'सिविक कनेक्ट',
      reportIssue: 'समस्या रिपोर्ट',
      refresh: 'रिफ्रेस',
      viewDetails: 'विवरण हेर्नुहोस्',
      trackId: 'आईडी ट्र्याक',
      resetFilters: 'फिल्टर हटाउनुहोस्',
      prevPage: 'अघिल्लो',
      nextPage: 'अर्को',
    },
    metrics: {
      totalLabel: 'कुल रिपोर्टहरू',
      totalNoteLive: 'सक्रिय डेटा स्रोतबाट',
      totalNotePending: 'लाइभ डेटाबेस जडान प्रतीक्षारत',
      openLabel: 'खुला समस्याहरू',
      openNoteLive: 'दर्ता, समीक्षा, तोकिएको वा कार्य जारी',
      openNotePending: 'लाइभ डेटाबेस जडान प्रतीक्षारत',
      resolvedLabel: 'समाधान भएका समस्या',
      resolvedRateSuffix: 'समाधान दर',
      resolvedNotePending: 'लाइभ डेटाबेस जडान प्रतीक्षारत',
      avgTimeLabel: 'औसत समाधान समय',
      avgTimeNoteLive: 'समाधान मितिबाट गणना गरिएको',
      avgTimeNotePending: 'डेटाबेस समाधान समय आवश्यक',
      wardsLabel: 'समेटिएका वडा',
      wardsNote: 'प्रमाणित बुटवल उपमहानगरपालिका क्षेत्र',
      awaitingAssignLabel: 'तोक्न बाँकी',
      pendingVerifyLabel: 'प्रमाणीकरण बाँकी',
      officialNoticesLabel: 'प्रकाशित सन्दर्भहरू',
    },
    notices: {
      unconfiguredBanner:
        'कुनै काल्पनिक कार्यसम्पादन तथ्याङ्क देखाइएको छैन। Supabase जडान भएपछि गुनासो संख्या, समाधान दर र वडा विश्लेषण स्वतः देखिनेछ।',
      sourceDistinction:
        'प्रमाणित आधिकारिक सरकारी पोर्टल सन्दर्भहरू र नागरिक रिपोर्टहरू स्पष्ट रूपमा छुट्याइएको छ।',
      loading: 'ड्यासबोर्ड डेटा लोड हुँदैछ…',
      error: 'अहिले लाइभ गुनासो तथ्याङ्क लोड गर्न सकिएन। प्रमाणित आधिकारिक सूचनाहरू तल उपलब्ध छन्।',
      sessionOnlyNote: 'यो ब्राउजर सत्रमा पेश गरिएका नमुना रिपोर्ट तथ्याङ्क देखाइँदैछ।',
    },
    analytics: {
      sectionTitle: 'नागरिक विश्लेषण र हटस्पट',
      statusBreakdownTitle: 'अवस्था अनुसार',
      categoryBreakdownTitle: 'वर्ग अनुसार',
      wardHotspotsTitle: 'वडा हटस्पट (वडा १–१९)',
      noAnalyticsTitle: 'लाइभ गुनासो विश्लेषण डेटाबेस जडान प्रतीक्षारत छ',
      noAnalyticsDesc:
        'Supabase मा गुनासोहरू दर्ता भएपछि अवस्था विवरण, वर्ग विश्लेषण र वडा हटस्पटहरू यहाँ स्वतः देखिनेछन्।',
      filterHint: 'फिड फिल्टर गर्न कुनै पनि बार छान्नुहोस्।',
      publishedReferencesTitle: 'प्रकाशित आधिकारिक सन्दर्भहरू',
      seeAllInFeed: 'सबै फिडमा हेर्नुहोस्',
    },
    workflow: {
      title: 'गुनासो ट्र्याकिङ कसरी व्यवस्थित छ',
    },
    feed: {
      searchPlaceholder: 'ट्र्याक आईडी (HB-2026-…), शीर्षक, स्थान वा स्रोत खोज्नुहोस्…',
      searchLabel: 'गुनासा र अद्यावधिक खोज्नुहोस्',
      categoryLabel: 'वर्ग',
      statusLabel: 'अवस्था',
      allCategories: 'सबै वर्ग',
      allStatuses: 'सबै अवस्था',
      sourceAll: 'सबै स्रोत',
      sourceCitizen: 'नागरिक रिपोर्ट',
      sourceOfficial: 'आधिकारिक सूचना',
      sourceInfra: 'सडक, फोहोर र पानी',
      showingRange: (start, end, total) => `${total} मध्ये ${start}–${end} देखाइँदैछ`,
      emptyTitle: 'कुनै मिल्ने गुनासो वा अद्यावधिक भेटिएन',
      emptyDesc: 'खोज शब्द हटाउनुहोस् वा स्रोत, वडा वा वर्ग फिल्टर परिवर्तन गर्नुहोस्।',
      pageIndicator: (page, totalPages) => `पृष्ठ ${page} / ${totalPages}`,
    },
    sourceLabels: {
      citizenReport: 'नागरिक रिपोर्ट',
      sessionReport: 'सत्र नमुना रिपोर्ट',
      officialNotice: 'आधिकारिक सन्दर्भ',
    },
    statusLabels: {
      submitted: 'दर्ता भएको',
      under_review: 'समीक्षामा',
      assigned: 'तोकिएको',
      in_progress: 'कार्य जारी',
      resolved: 'समाधान भयो',
      rejected: 'अस्वीकृत',
      notice: 'सूचना',
      active: 'सक्रिय',
      completed: 'सम्पन्न',
    },
  },
};
