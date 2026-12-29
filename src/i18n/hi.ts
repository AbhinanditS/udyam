import { organisation } from '@/data/organisation';
import type { Dictionary } from './en';

const { shortName, suffix, fullName, abbreviation } = organisation;

/**
 * All Hindi text of the website. Keep the same keys as en.ts.
 * Names of organisations and services stay in English.
 * A native Hindi editor should review the translations.
 */
export const hi: Dictionary = {
  meta: {
    siteName: fullName,
    titleSeparator: ' | ',
    defaultDescription: `${fullName} धारा 8 के तहत पंजीकृत कंपनी है, जिसकी स्थापना 2014 में पूरे भारत में कौशल विकास, शैक्षिक विकास और आर्थिक सहयोग के लिए हुई।`,
  },

  brand: {
    name: shortName,
    suffix,
    fullName,
    tagline: 'सीखने से कमाने तक',
    homeLink: `${fullName} का मुख्य पृष्ठ`,
  },

  common: {
    skipToContent: 'मुख्य सामग्री पर जाएँ',
    opensInNewTab: '(नए टैब में खुलता है)',
    download: 'डाउनलोड करें',
    previous: 'पिछला',
    next: 'अगला',
    close: 'बंद करें',
    englishOnly: 'केवल अंग्रेज़ी में उपलब्ध',
    englishOnlyNotice: 'इस सामग्री का हिन्दी अनुवाद अभी उपलब्ध नहीं है, इसलिए इसे अंग्रेज़ी में दिखाया गया है।',
    all: 'सभी',
    playVideo: 'वीडियो चलाएँ',
    videoOf: 'वीडियो: {title}',
    sizeMb: '{size} MB',
    sizeKb: '{size} KB',
  },

  nav: {
    label: 'मुख्य',
    home: 'मुख्य पृष्ठ',
    about: 'हमारे बारे में',
    stories: 'सफलता की कहानियाँ',
    gallery: 'गैलरी',
    news: 'समाचार और प्रकाशन',
    contact: 'संपर्क करें',
    terms: 'नियम और शर्तें',
    privacy: 'गोपनीयता नीति',
    credits: 'फ़ोटो के श्रेय',
    language: 'भाषा चुनें',
    menu: 'मेनू',
    closeMenu: 'मेनू बंद करें',
    social: `सोशल मीडिया पर ${shortName}`,
  },

  footer: {
    links: 'पृष्ठ',
    rights: 'सर्वाधिकार सुरक्षित।',
  },

  home: {
    seoTitle: 'सीखने से कमाने तक',
    hero: {
      title: 'सीखने से कमाने तक',
      lead: 'कौशल को रोज़गार योग्य कौशल में बदलना।',
    },
    carousel: {
      label: 'भारत में काम करते कुशल लोगों की तस्वीरें',
      pause: 'तस्वीरें रोकें',
      play: 'तस्वीरें चलाएँ',
    },
    facts: [
      { value: '2014', label: 'स्थापना का वर्ष' },
      { value: 'धारा 8', label: 'कंपनी अधिनियम, 2013 के तहत कंपनी' },
      { value: '7', label: 'कार्य क्षेत्र' },
      { value: 'सभी क्षेत्र', label: 'पूरे देश में' },
    ],
    intro: {
      title: 'हम कौन हैं',
      paragraphs: [
        `${fullName} (${abbreviation}) की स्थापना 2014 में पूरे देश में सभी क्षेत्रों में कौशल विकास, शैक्षिक विकास और आर्थिक सहयोग की गतिविधियों को लागू करने और उनमें सहायता देने के लिए हुई।`,
        'यह कंपनी अधिनियम, 2013 की धारा 8 के तहत पंजीकृत कंपनी है। यह हमारे माननीय प्रधानमंत्री द्वारा शुरू किए गए स्किल इंडिया मिशन में अपना योगदान दे रही है।',
      ],
    },
    work: {
      title: 'हम क्या करते हैं',
      items: [
        'केंद्र और राज्य सरकारों द्वारा वित्तपोषित कौशल विकास कार्यक्रम',
        'कुशल युवाओं का मूल्यांकन और प्रमाणन',
        'प्रशिक्षण आवश्यकता विश्लेषण (टीएनए), श्रम बाज़ार सर्वेक्षण, प्रभाव आकलन आदि',
        'सामग्री विकास और लर्निंग मैनेजमेंट समाधानों का विकास',
        'कॉर्पोरेट सीएसआर कार्यक्रमों द्वारा वित्तपोषित परियोजनाएँ',
        'प्रशिक्षकों का प्रशिक्षण कार्यक्रम',
        'अनुसंधान और पक्षसमर्थन गतिविधियाँ',
      ],
    },
    quote: {
      text: 'नई तालीम का काम केवल कोई पेशा सिखाना नहीं, बल्कि पेशे के माध्यम से संपूर्ण मनुष्य का विकास करना है।',
      author: 'महात्मा गांधी',
    },
  },

  about: {
    title: 'हमारे बारे में',
    seoDescription: `${fullName} का मिशन, दृष्टि और टीम।`,
    mission: {
      title: 'मिशन',
      text: 'संपूर्ण मूल्य शृंखला के लिए उपयुक्त प्रशिक्षित जनशक्ति की आवश्यकता को संख्या और गुणवत्ता, दोनों में, निरंतर और बदलती ज़रूरतों के अनुसार पूरा करना।',
    },
    vision: {
      title: 'दृष्टि',
      text: '“सीखने से कमाने तक”: कौशल को रोज़गार योग्य कौशल में बदलना।',
    },
    team: 'हमारी टीम',
    board: 'निदेशक मंडल',
    advisory: 'सलाहकार मंडल',
    linkedin: 'LinkedIn पर प्रोफ़ाइल',
  },

  stories: {
    title: 'सफलता की कहानियाँ',
    seoDescription: `${fullName} के साथ प्रशिक्षण लेने वाले लोगों की सफलता की कहानियाँ।`,
    empty: 'सफलता की पहली कहानियाँ जल्द ही यहाँ प्रकाशित की जाएँगी।',
    types: {
      trainer: 'प्रशिक्षक',
      trainee: 'प्रशिक्षु',
      entrepreneur: 'उद्यमी',
      institution: 'संस्थागत साझेदार',
    },
  },

  gallery: {
    title: 'गैलरी',
    seoDescription: `${fullName} के कार्यक्रमों की तस्वीरें और वीडियो।`,
    empty: 'हमारे कार्यक्रमों की तस्वीरें और वीडियो जल्द ही यहाँ जोड़े जाएँगे।',
    noneInCategory: 'इस श्रेणी में अभी कुछ नहीं है।',
    filterLabel: 'श्रेणी के अनुसार देखें',
    openItem: '{title} खोलें',
    viewerLabel: 'मीडिया व्यूअर',
    categories: {
      training: 'प्रशिक्षण कार्यक्रम',
      events: 'आयोजन',
      workshops: 'कार्यशालाएँ',
      'field-visits': 'क्षेत्रीय दौरे',
      meetings: 'बैठकें',
    },
  },

  news: {
    title: 'समाचार और प्रकाशन',
    seoDescription: `${fullName} के समाचार और प्रकाशन।`,
    empty: 'समाचार और प्रकाशन जल्द ही यहाँ प्रकाशित किए जाएँगे।',
    newsTitle: 'समाचार',
    publicationsTitle: 'प्रकाशन',
    read: 'पढ़ें',
    preview: '{title} का पूर्वावलोकन',
  },

  contact: {
    title: 'संपर्क करें',
    call: 'फ़ोन करें',
    seoDescription: `${fullName} का पता और फ़ोन नंबर।`,
    address: 'पता',
    email: 'ईमेल',
    phone: 'फ़ोन',
    mapTitle: `${shortName} कार्यालय का नक्शा`,
    mapLink: 'OpenStreetMap पर बड़ा नक्शा देखें',
    form: {
      title: 'हमें संदेश भेजें',
      name: 'संपर्क फ़ॉर्म',
      loading: 'फ़ॉर्म लोड हो रहा है',
      slow: 'फ़ॉर्म लोड होने में सामान्य से अधिक समय लग रहा है।',
      openInNewTab: 'फ़ॉर्म नए टैब में खोलें',
      successTitle: 'धन्यवाद',
      successText: 'आपका संदेश हमें मिल गया है।',
      noscript: 'इस फ़ॉर्म के लिए JavaScript आवश्यक है। आप इसे नए टैब में खोल सकते हैं।',
      privacyNote: 'यह फ़ॉर्म Tally द्वारा प्रदान किया गया है।',
    },
  },

  legal: {
    lastUpdated: 'अंतिम अपडेट: {date}',
    terms: `${fullName} की वेबसाइट के उपयोग के नियम और शर्तें।`,
    privacy: `${fullName} की वेबसाइट जानकारी कैसे एकत्र करती है और उसका उपयोग कैसे करती है।`,
  },

  credits: {
    title: 'फ़ोटो के श्रेय',
    seoDescription: `${fullName} की वेबसाइट की तस्वीरों के फ़ोटोग्राफ़र और लाइसेंस।`,
    text: `ये तस्वीरें भारत में काम करते कुशल लोगों को दिखाती हैं। ये ${fullName} के कार्यक्रमों की तस्वीरें नहीं हैं। ये Wikimedia Commons से ली गई हैं और पृष्ठों के अनुसार क्रॉप की गई हैं।`,
    author: 'फ़ोटोग्राफ़र',
    licence: 'लाइसेंस',
    source: 'मूल तस्वीर',
  },

  notFound: {
    title: 'पृष्ठ नहीं मिला',
    text: 'आप जो पृष्ठ ढूँढ रहे हैं, वह मौजूद नहीं है या उसे कहीं और ले जाया गया है।',
    home: 'मुख्य पृष्ठ पर जाएँ',
  },
};
