import { organisation } from '@/data/organisation';

const { shortName, suffix, fullName, abbreviation } = organisation;

/**
 * All English text of the website. The company text follows the document that the foundation
 * supplied, with corrections to spelling and grammar only.
 * hi.ts must provide the same keys; TypeScript reports any key that is missing.
 */
export const en = {
  meta: {
    siteName: fullName,
    titleSeparator: ' | ',
    defaultDescription: `${fullName} is a Section 8 company, established in 2014 for skill development, educational development and economic co-operation across India.`,
  },

  brand: {
    name: shortName as string,
    suffix: suffix as string,
    fullName,
    tagline: 'Learning to Earning',
    homeLink: `${fullName} home page`,
  },

  common: {
    skipToContent: 'Skip to main content',
    opensInNewTab: '(opens in a new tab)',
    download: 'Download',
    previous: 'Previous',
    next: 'Next',
    close: 'Close',
    englishOnly: 'Available in English only',
    englishOnlyNotice: 'This content has not been translated into Hindi yet, so it is shown in English.',
    all: 'All',
    playVideo: 'Play video',
    videoOf: 'Video: {title}',
    sizeMb: '{size} MB',
    sizeKb: '{size} KB',
  },

  nav: {
    label: 'Main',
    home: 'Home',
    about: 'About Us',
    stories: 'Success Stories',
    gallery: 'Gallery',
    news: 'News and Publications',
    contact: 'Contact Us',
    terms: 'Terms and Conditions',
    privacy: 'Privacy Policy',
    credits: 'Photo Credits',
    language: 'Choose language',
    menu: 'Menu',
    closeMenu: 'Close menu',
    social: `${shortName} on social media`,
  },

  footer: {
    links: 'Pages',
    rights: 'All rights reserved.',
  },

  home: {
    seoTitle: 'Learning to Earning',
    hero: {
      title: 'Learning to Earning',
      lead: 'Translating skills to employable skills.',
    },
    carousel: {
      label: 'Photographs of skills at work in India',
      pause: 'Pause the photographs',
      play: 'Start the photographs',
    },
    facts: [
      { value: '2014', label: 'Year of establishment' },
      { value: 'Section 8', label: 'Company under the Companies Act, 2013' },
      { value: '7', label: 'Areas of work' },
      { value: 'All sectors', label: 'Across the country' },
    ],
    intro: {
      title: 'Who we are',
      paragraphs: [
        `${fullName} (${abbreviation}) was established in 2014 to implement, aid and assist activities towards skill development, educational development and economic co-operation in all sectors across the country.`,
        'It is a Section 8 company under the Companies Act, 2013. It makes its own contribution to the Skill India Mission set up by our Hon’ble Prime Minister.',
      ],
    },
    work: {
      title: 'What we do',
      items: [
        'Skill development programmes funded by Central and State Governments',
        'Assessment and certification of skilled youth',
        'Training Need Analysis (TNA), labour market survey, impact assessment, etc.',
        'Content development, and development of learning management solutions',
        'Projects funded by corporate CSR programmes',
        'Train the Trainers programmes',
        'Research and advocacy activities',
      ],
    },
    quote: {
      text: 'The function of Nayee Talim is not merely to teach an occupation, but through it to develop the whole man.',
      author: 'Mahatma Gandhi',
    },
  },

  about: {
    title: 'About us',
    seoDescription: `The mission, vision and team of ${fullName}.`,
    mission: {
      title: 'Mission',
      text: 'To meet the entire value chain’s requirements of appropriately trained manpower in quantity and quality on a sustained and evolving basis.',
    },
    vision: {
      title: 'Vision',
      text: '“Learning to Earning”: translating skills to employable skills.',
    },
    team: 'Our team',
    board: 'Board of Directors',
    advisory: 'Advisory Board',
    linkedin: 'Profile on LinkedIn',
  },

  stories: {
    title: 'Success stories',
    seoDescription: `Success stories of the people who trained with ${fullName}.`,
    empty: 'We will publish the first success stories here soon.',
    types: {
      trainer: 'Trainer',
      trainee: 'Trainee',
      entrepreneur: 'Entrepreneur',
      institution: 'Institutional partner',
    },
  },

  gallery: {
    title: 'Gallery',
    seoDescription: `Photographs and videos from the programmes of ${fullName}.`,
    empty: 'We will add photographs and videos of our programmes here soon.',
    noneInCategory: 'There is nothing in this category yet.',
    filterLabel: 'Filter by category',
    openItem: 'Open {title}',
    viewerLabel: 'Media viewer',
    categories: {
      training: 'Training programmes',
      events: 'Events',
      workshops: 'Workshops',
      'field-visits': 'Field visits',
      meetings: 'Meetings',
    },
  },

  news: {
    title: 'News and publications',
    seoDescription: `News and publications from ${fullName}.`,
    empty: 'We will publish news and publications here soon.',
    newsTitle: 'News',
    publicationsTitle: 'Publications',
    read: 'Read',
    preview: 'Preview of {title}',
  },

  contact: {
    title: 'Contact us',
    call: 'Call us',
    seoDescription: `Address and phone number of ${fullName}.`,
    address: 'Address',
    email: 'Email',
    phone: 'Phone',
    mapTitle: `Map of the ${shortName} office`,
    mapLink: 'View a larger map on OpenStreetMap',
    form: {
      title: 'Send us a message',
      name: 'Contact form',
      loading: 'Loading the form',
      slow: 'The form is taking longer than usual to load.',
      openInNewTab: 'Open the form in a new tab',
      successTitle: 'Thank you',
      successText: 'We have received your message.',
      noscript: 'This form needs JavaScript. You can open it in a new tab instead.',
      privacyNote: 'This form is provided by Tally.',
    },
  },

  legal: {
    lastUpdated: 'Last updated {date}',
    terms: `Terms and conditions for using the ${fullName} website.`,
    privacy: `How the ${fullName} website collects and uses information.`,
  },

  credits: {
    title: 'Photo credits',
    seoDescription: `Photographers and licences of the photographs on the ${fullName} website.`,
    text: `These photographs show skills at work in India. They do not show the programmes of ${fullName}. They come from Wikimedia Commons, and we cropped them to fit the pages.`,
    author: 'Photographer',
    licence: 'Licence',
    source: 'Original photograph',
  },

  notFound: {
    title: 'Page not found',
    text: 'The page you are looking for does not exist, or it has moved.',
    home: 'Go to the home page',
  },
};

export type Dictionary = typeof en;
