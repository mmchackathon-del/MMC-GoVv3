import type { Language } from '../../types/civic';

export interface GuideStrings {
  title: string;
  subtitle: string;
  launcherLabel: string;
  launcherOpenAria: string;
  minimizedHint: string;
  minimizeAria: string;
  closeAria: string;
  resetAria: string;
  resetLabel: string;
  welcomeMessage: string;
  suggestedHeading: string;
  suggestedQuestions: string[];
  inputLabel: string;
  inputPlaceholder: string;
  sendAria: string;
  typingLabel: string;
  goToPage: string;
  retryBtn: string;
  outOfScopeBadge: string;
  disclaimerNote: string;
  charLimitHint: string;
  userLabel: string;
  assistantLabel: string;
  followUpHeading: string;
  authBadgeSignedIn: string;
  authBadgeGuest: string;
  networkError: string;
  endpointUnavailable: string;
  invalidResponseError: string;
  timeoutError: string;
  serverError: string;
  rateLimitedPrefix: string;
  quickActions: {
    openReportModal: string;
    openTrackModal: string;
  };
}

export const GUIDE_STRINGS: Record<Language, GuideStrings> = {
  en: {
    title: 'Hamro Butwal Guide',
    subtitle: 'Verified portal guide · Official info only',
    launcherLabel: 'Guide',
    launcherOpenAria: 'Open Hamro Butwal Guide assistant',
    minimizedHint: 'Resume Hamro Butwal Guide',
    minimizeAria: 'Minimize guide window',
    closeAria: 'Close Hamro Butwal Guide',
    resetAria: 'Start a new conversation',
    resetLabel: 'New chat',
    welcomeMessage:
      'Namaste! Welcome to Hamro Butwal. I can help you find municipal services, understand website features, report civic problems and navigate the portal. How can I help you today?',
    suggestedHeading: 'Suggested questions',
    suggestedQuestions: [
      'Find a municipal service.',
      'How do I submit a complaint?',
      'Track my complaint.',
      'Find my ward information.',
      'View municipal notices.',
      'How does Hamro Butwal work?',
    ],
    inputLabel: 'Ask Hamro Butwal Guide',
    inputPlaceholder: 'Ask about services, wards, complaints…',
    sendAria: 'Send message',
    typingLabel: 'Hamro Butwal Guide is preparing an answer…',
    goToPage: 'Go to page',
    retryBtn: 'Try again',
    outOfScopeBadge: 'Outside portal scope',
    disclaimerNote:
      'Independent civic guide. Never share passwords, citizenship numbers, or private data.',
    charLimitHint: 'Max 600 characters per question',
    userLabel: 'You',
    assistantLabel: 'Hamro Butwal Guide',
    followUpHeading: 'Related questions',
    authBadgeSignedIn: 'Signed in · Private records stay protected',
    authBadgeGuest: 'Guest mode · Public guidance',
    networkError:
      'Unable to reach the guide service right now. Please check your connection and try again.',
    endpointUnavailable:
      'The guide API endpoint is not available on this deployment. Please ask the site administrator to verify the /api/guide serverless function deployment.',
    invalidResponseError:
      'The guide service returned an unexpected response. Please try again in a moment.',
    timeoutError:
      'The guide service took too long to respond. Please try a shorter question or try again.',
    serverError:
      'The guide service encountered a temporary server error. Please try again in a moment.',
    rateLimitedPrefix: 'Please wait a moment before sending another question.',
    quickActions: {
      openReportModal: 'Open Report Form',
      openTrackModal: 'Track ID Modal',
    },
  },
  ne: {
    title: 'हाम्रो बुटवल गाइड',
    subtitle: 'प्रमाणित पोर्टल गाइड · आधिकारिक जानकारी मात्र',
    launcherLabel: 'गाइड',
    launcherOpenAria: 'हाम्रो बुटवल गाइड खोल्नुहोस्',
    minimizedHint: 'हाम्रो बुटवल गाइड फेरि खोल्नुहोस्',
    minimizeAria: 'गाइड सानो बनाउनुहोस्',
    closeAria: 'हाम्रो बुटवल गाइड बन्द गर्नुहोस्',
    resetAria: 'नयाँ कुराकानी सुरु गर्नुहोस्',
    resetLabel: 'नयाँ च्याट',
    welcomeMessage:
      'नमस्ते! हाम्रो बुटवलमा स्वागत छ। म तपाईंलाई नगरपालिकाका सेवाहरू खोज्न, वेबसाइटका सुविधाहरू बुझ्न, नागरिक समस्या रिपोर्ट गर्न र पोर्टल प्रयोग गर्न मद्दत गर्न सक्छु। आज म कसरी सहयोग गरूँ?',
    suggestedHeading: 'सुझाव गरिएका प्रश्नहरू',
    suggestedQuestions: [
      'नगरपालिकाको सेवा खोज्नुहोस्।',
      'म कसरी गुनासो दर्ता गर्न सक्छु?',
      'मेरो गुनासो ट्र्याक गर्नुहोस्।',
      'मेरो वडाको जानकारी खोज्नुहोस्।',
      'नगर सूचनाहरू हेर्नुहोस्।',
      'हाम्रो बुटवल कसरी काम गर्छ?',
    ],
    inputLabel: 'हाम्रो बुटवल गाइडलाई सोध्नुहोस्',
    inputPlaceholder: 'सेवा, वडा वा गुनासो बारे सोध्नुहोस्…',
    sendAria: 'सन्देश पठाउनुहोस्',
    typingLabel: 'हाम्रो बुटवल गाइड जवाफ तयार गर्दैछ…',
    goToPage: 'पृष्ठमा जानुहोस्',
    retryBtn: 'फेरि प्रयास गर्नुहोस्',
    outOfScopeBadge: 'पोर्टल क्षेत्र बाहिर',
    disclaimerNote:
      'स्वतन्त्र नागरिक गाइड। पासवर्ड, नागरिकता नम्बर वा निजी विवरण कहिल्यै नपठाउनुहोस्।',
    charLimitHint: 'प्रति प्रश्न बढीमा ६०० अक्षर',
    userLabel: 'तपाईं',
    assistantLabel: 'हाम्रो बुटवल गाइड',
    followUpHeading: 'सम्बन्धित प्रश्नहरू',
    authBadgeSignedIn: 'साइन इन · निजी विवरण सुरक्षित रहन्छ',
    authBadgeGuest: 'अतिथि मोड · सार्वजनिक मार्गदर्शन',
    networkError:
      'अहिले गाइड सेवामा जडान हुन सकेन। कृपया इन्टरनेट जाँच गरी फेरि प्रयास गर्नुहोस्।',
    endpointUnavailable:
      'यो डिप्लोयमेन्टमा गाइड API एन्डपोइन्ट उपलब्ध छैन। कृपया प्रशासकलाई /api/guide डिप्लोयमेन्ट जाँच गर्न भन्नुहोस्।',
    invalidResponseError:
      'गाइड सेवाबाट अमान्य जवाफ प्राप्त भयो। कृपया केही क्षणपछि फेरि प्रयास गर्नुहोस्।',
    timeoutError:
      'गाइड सेवाबाट जवाफ आउन धेरै समय लाग्यो। कृपया छोटो प्रश्न सोध्नुहोस् वा फेरि प्रयास गर्नुहोस्।',
    serverError:
      'गाइड सेवामा अस्थायी सर्भर त्रुटि आयो। कृपया केही क्षणपछि फेरि प्रयास गर्नुहोस्।',
    rateLimitedPrefix: 'कृपया अर्को प्रश्न पठाउनुअघि केही क्षण पर्खनुहोस्।',
    quickActions: {
      openReportModal: 'रिपोर्ट फारम खोल्नुहोस्',
      openTrackModal: 'ट्र्याक आईडी खोल्नुहोस्',
    },
  },
};
