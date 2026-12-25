import { organisation } from '@/data/organisation';

const { shortName, suffix, fullName, abbreviation } = organisation;

/**
 * English interface and page copy. This file is the reference for every translation.
 * hi.ts must provide the same keys; TypeScript reports any key that is missing.
 * The organisation name comes from src/data/organisation.ts and stays in English in every language.
 */
export const en = {
  meta: {
    siteName: fullName,
    titleSeparator: ' | ',
    defaultDescription:
      `${fullName} works on skill development, assessment and certification, content development, trainer development, CSR projects and research across India.`,
  },

  brand: {
    name: shortName as string,
    suffix: suffix as string,
    fullName,
    tagline: 'Learning to Earning.',
    homeLink: `${fullName} home page`,
  },

  common: {
    skipToContent: 'Skip to main content',
    learnMore: 'Learn more',
    viewAll: 'View all',
    comingSoon: 'Coming soon',
    opensInNewTab: '(opens in a new tab)',
    download: 'Download',
    previous: 'Previous',
    next: 'Next',
    close: 'Close',
    breadcrumb: 'Breadcrumb',
    onThisPage: 'On this page',
    englishOnly: 'Available in English only',
    englishOnlyNotice: 'This content has not been translated into Hindi yet, so it is shown in English.',
    verified: 'Verified',
    pendingVerification: 'Verification pending',
    all: 'All',
    playVideo: 'Play video',
    videoOf: 'Video: {title}',
    asOf: 'As of {date}',
    source: 'Source: {source}',
    sizeMb: '{size} MB',
    sizeKb: '{size} KB',
  },

  nav: {
    home: 'Home',
    about: 'About Us',
    whatWeDo: 'What We Do',
    impact: 'Impact & Reach',
    media: 'Media & Events',
    collaborations: 'Collaborations',
    research: 'Research & Knowledge Hub',
    researchShort: 'Research',
    careers: 'Careers',
    contact: 'Contact Us',
    testimonials: 'Success Stories',
    apps: 'Trainer and Trainee Apps',
    gallery: 'Media Gallery',
    terms: 'Terms and Conditions',
    privacy: 'Privacy Policy',
    sitemap: 'Sitemap',
  },

  header: {
    primaryNav: 'Main',
    utilityNav: 'Secondary',
    contact: 'Contact',
    login: 'Login',
    language: 'Choose language',
    workAreasToggle: 'Show work areas',
    workAreasMenu: 'Work areas',
    allWorkAreas: 'All work areas',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    menu: 'Menu',
    social: `${shortName} on social media`,
  },

  footer: {
    description:
      'Skill development, assessment and certification, content development, trainer development and research across India.',
    quickLinks: 'Quick links',
    workAreas: 'Work areas',
    legal: 'Legal',
    connect: 'Connect',
    newsletterTitle: 'Newsletter',
    newsletterText: 'Get updates on our programmes and impact.',
    newsletterButton: 'Subscribe',
    newsletterUnavailable: 'Newsletter sign-up opens soon.',
    newsletterThanks: 'Thank you for subscribing.',
    partners: 'Partners',
    rights: 'All rights reserved.',
    contactPage: 'Contact details',
  },

  forms: {
    loading: 'Loading the form',
    slow: 'The form is taking longer than usual to load.',
    openInNewTab: 'Open the form in a new tab',
    successTitle: 'Thank you',
    successText: 'Your submission has been received.',
    unavailableTitle: 'The online form is not available yet',
    unavailableWithEmail: 'Please write to us at {email}.',
    unavailableWithPhone: 'Please call us on {phone}.',
    unavailableNoEmail: 'Please check this page again soon.',
    noscript: 'This form needs JavaScript. You can open it in a new tab instead.',
    privacyNote: 'This form is provided by Tally. Our privacy policy explains how we use the information you send.',
    privacyLink: 'Privacy policy',
    titles: {
      contact: 'Contact form',
      partnership: 'Collaboration enquiry form',
      research: 'Research proposal form',
      careers: 'Expression of interest form',
      newsletter: 'Newsletter sign-up form',
    },
  },

  empty: {
    defaultTitle: 'Nothing to show yet',
  },

  home: {
    seoTitle: 'Learning to Earning',
    seoDescription:
      `${fullName} runs skill development, assessment and certification, content, trainer development and research programmes for governments and CSR partners across India.`,
    hero: {
      eyebrow: fullName,
      title: 'Learning to Earning.',
      lead: 'Since 2014, we have worked to turn what people learn into skills that earn a livelihood.',
      trainerApp: 'Trainer App',
      traineeApp: 'Trainee App',
      partner: 'Partner With Us',
      scroll: 'Scroll',
      scrollLabel: 'Scroll to the introduction',
      diagramLabel: 'Diagram: five steps that rise from learning, through training, assessment and certification, to earning.',
      diagramSteps: ['Learning', 'Training', 'Assessment', 'Certification', 'Earning'],
    },
    quickAccess: {
      heading: 'Quick access',
      items: {
        skillDevelopment: {
          title: 'Skill Development',
          text: 'Programmes funded by Central and State Governments.',
        },
        certification: {
          title: 'Assessment and Certification',
          text: 'Assessment and certification of skilled young people.',
        },
        csr: {
          title: 'CSR Partnership',
          text: 'Plan and carry out a CSR-funded skill programme with us.',
        },
        research: {
          title: 'Research Desk',
          text: 'Needs analysis, labour market surveys and impact assessment.',
        },
      },
    },
    stats: {
      eyebrow: 'Reach',
      title: 'Our reach across India',
      link: 'See impact and reach',
    },
    overview: {
      eyebrow: `About ${shortName}`,
      title: 'From learning to a livelihood',
      paragraphs: [
        `${fullName} (${abbreviation}) was established in 2014 to implement, aid and assist skill development, educational development and economic co-operation in all sectors across India. It is a Section 8 company under the Companies Act, 2013.`,
        'Our work contributes to the Skill India Mission. We run programmes that Central and State Governments fund, and projects that companies fund through corporate social responsibility (CSR).',
      ],
      link: 'More about us',
      pillarsTitle: 'What we work towards',
      pillars: [
        {
          title: 'Employable skills',
          text: 'Skill development, assessment and certification that prepare young people for work.',
        },
        {
          title: 'Prepared trainers',
          text: 'Trainer development, learning content and learning management solutions.',
        },
        {
          title: 'Decisions based on evidence',
          text: 'Training need analysis, labour market surveys, impact assessment and research.',
        },
      ],
    },
    workAreas: {
      eyebrow: 'What we do',
      title: 'Our areas of work',
      lead: 'Our work covers the path from a training need to a certified skill.',
      link: 'View all work areas',
    },
    stories: {
      eyebrow: 'Success stories',
      title: 'Voices from the field',
      lead: 'Experiences of trainees and trainers, published with their consent.',
      link: 'All success stories',
    },
    collaborations: {
      eyebrow: 'Collaborations',
      title: 'Partnership categories',
      lead: 'We welcome partners from the public, private and social sectors.',
      link: 'Explore collaborations',
      logosTitle: 'Partners',
    },
    finalCta: {
      title: `Work with ${shortName}`,
      text: 'Partner with us on skill development, CSR projects, assessment, learning content or research.',
      partner: 'Partner With Us',
      contact: 'Contact us',
    },
  },

  announcements: {
    label: 'Announcements',
    position: '{current} of {total}',
    previous: 'Previous announcement',
    next: 'Next announcement',
  },

  about: {
    seoTitle: 'About Us',
    seoDescription:
      `The vision, mission, history and leadership of ${fullName}, a Section 8 company for skill development established in 2014.`,
    header: {
      eyebrow: 'About Us',
      title: `About ${shortName}`,
      lead: `${fullName} is a Section 8 company, established in 2014 to support skill development, educational development and economic co-operation across India.`,
    },
    sections: {
      visionMission: 'Vision and mission',
      story: 'Our story',
      leadership: 'Leadership',
      structure: 'Organisational structure',
      philosophy: 'Our philosophy',
    },
    vision: 'Vision',
    mission: 'Mission',
    story: {
      eyebrow: 'Our story',
      title: 'How we began',
    },
    leadership: {
      eyebrow: 'Leadership',
      title: 'Leadership',
      lead: 'A Board of Directors leads the foundation, and an Advisory Board guides it.',
      md: 'Managing Director',
      board: 'Board of Directors',
      advisory: 'Advisory Board',
      message: 'Message from the Managing Director',
      background: 'Professional background',
      profileOn: 'Profile on LinkedIn',
      emptyTitle: 'Leadership profiles will be published soon',
      emptyText: 'Profiles of the Board of Directors and the Advisory Board are being prepared for publication.',
    },
    structure: {
      eyebrow: 'Structure',
      title: 'Organisational structure',
      lead: 'The Board of Directors leads the foundation, the Advisory Board guides it, and each area of work has its own wing.',
      tiers: ['Board of Directors', 'Advisory Board', 'Wings for each area of work'],
      diagramLabel: 'Organisational structure, from the Board of Directors to the wings for each area of work.',
    },
    philosophy: {
      eyebrow: 'Our philosophy',
    },
  },

  whatWeDo: {
    seoTitle: 'What We Do',
    seoDescription:
      'Skill development programmes, assessment and certification, needs analysis and surveys, learning content, CSR projects, trainer development, research and advocacy.',
    header: {
      eyebrow: 'What We Do',
      title: 'Our areas of work',
      lead: 'Each area has its own wing. Together, they cover the path from a training need to a certified skill.',
    },
    gridLabel: 'Work areas',
    detail: {
      overview: 'Overview',
      includes: 'What this work includes',
      audience: 'Who this is for',
      note: 'Please note',
      navTitle: 'All work areas',
      previous: 'Previous area',
      next: 'Next area',
      areaNumber: 'Area {number} of {total}',
      relatedTitle: 'Related areas',
    },
    cta: {
      title: 'Plan a programme with us',
      text: 'Tell us about your programme, project or institution, and our team will contact you.',
      partner: 'Partner With Us',
      contact: 'Contact us',
    },
  },

  impact: {
    seoTitle: 'Impact & Reach',
    seoDescription:
      `The reach of ${fullName} across India, and the impact indicators we report after verification.`,
    header: {
      eyebrow: 'Impact & Reach',
      title: 'Impact and reach',
      lead: 'Where our programmes work in India, and how we report their results.',
    },
    sections: {
      presence: 'National presence',
      states: 'State-wise data',
      dashboard: 'Impact dashboard',
      speak: 'Beneficiary Speak',
    },
    presence: {
      eyebrow: 'National presence',
      title: 'Present across 28 states',
      text: 'Our programmes have reached trainers and beneficiaries in 28 states of India.',
      emptyTitle: 'Reach figures will be published after verification',
      emptyText: 'We publish the number of trainers, beneficiaries and states only after the figures are confirmed.',
    },
    states: {
      eyebrow: 'State-wise data',
      title: 'State and union territory data',
      lead: 'Choose a state or union territory to see its verified programme information.',
      selectLabel: 'State or union territory',
      selectPlaceholder: 'Choose a state or union territory',
      state: 'State',
      unionTerritory: 'Union territory',
      region: 'Region',
      trainers: 'Trainers',
      beneficiaries: 'Beneficiaries',
      programmes: 'Programme presence',
      activity: 'Regional activity',
      pending: 'Not yet published',
      pendingText: 'Verified programme information for {name} has not been published yet.',
      note: 'We publish state-level figures only after they are verified.',
      listTitle: 'All states and union territories',
      verifiedCount: '{count} of {total} with published data',
      regions: {
        north: 'North',
        south: 'South',
        east: 'East',
        west: 'West',
        central: 'Central',
        northeast: 'North-east',
        islands: 'Islands',
      },
    },
    dashboard: {
      eyebrow: 'Impact dashboard',
      title: 'Indicators we report',
      lead: 'Each indicator is published once its figure has been verified.',
      pending: 'Verified figure pending',
    },
    speak: {
      eyebrow: 'Beneficiary Speak',
      title: 'Beneficiary Speak',
      lead: 'Stories from the people our programmes serve.',
      emptyTitle: 'Stories will be published with consent',
      emptyText:
        'We publish a beneficiary story only after the person has approved their quotation, name and photograph.',
    },
    cta: {
      title: 'Request impact information',
      text: 'Partners and researchers can ask us for programme information and reports.',
      button: 'Contact us',
    },
  },

  media: {
    seoTitle: 'Media & Events',
    seoDescription: `Upcoming events, the media gallery, press releases, media coverage and publications of ${fullName}.`,
    header: {
      eyebrow: 'Media & Events',
      title: 'Media and events',
      lead: `Events, photographs, press coverage and publications from ${shortName}.`,
    },
    sections: {
      events: 'Upcoming events',
      gallery: 'Media gallery',
      press: 'Press and media coverage',
      publications: 'Publications and newsletters',
    },
    events: {
      eyebrow: 'Events',
      title: 'Upcoming events',
      emptyTitle: 'No upcoming events have been announced',
      emptyText: 'Subscribe to our newsletter to hear about new programmes and events.',
      date: 'Date',
      location: 'Location',
      register: 'Register',
      details: 'Event details',
    },
    gallery: {
      eyebrow: 'Gallery',
      title: 'Media gallery',
      viewAll: 'View all media',
      filterLabel: 'Filter by category',
      emptyTitle: 'The media gallery will be updated soon',
      emptyText: 'We add photographs and videos after each programme, with the consent of the people shown.',
      openItem: 'Open {title}',
      lightboxLabel: 'Media viewer',
      position: '{current} of {total}',
      categories: {
        training: 'Training programmes',
        events: 'Events',
        workshops: 'Workshops',
        'field-visits': 'Field visits',
        meetings: 'Institutional meetings',
        entrepreneurship: 'Entrepreneurship activities',
      },
    },
    galleryPage: {
      seoTitle: 'Media Gallery',
      seoDescription: `Photographs and videos from ${shortName} training programmes, workshops, field visits and events.`,
      eyebrow: 'Media & Events',
      title: 'Media gallery',
      lead: 'Photographs and videos from our programmes, workshops, field visits and events.',
      back: 'Back to Media & Events',
    },
    press: {
      eyebrow: 'Press',
      title: 'Press and media coverage',
      emptyTitle: 'No press releases or coverage yet',
      emptyText: 'Press releases, news coverage and announcements will be listed here.',
      read: 'Read',
      types: {
        'press-release': 'Press release',
        coverage: 'News coverage',
        mention: 'Media mention',
        announcement: 'Announcement',
      },
    },
    publications: {
      eyebrow: 'Publications',
      title: 'Publications and newsletters',
      emptyTitle: 'No publications have been released yet',
      emptyText: 'Newsletters and publications will be available to download here.',
    },
  },

  collaborations: {
    seoTitle: 'Collaborations',
    seoDescription:
      `Partner with ${fullName} on CSR projects, government programmes, MoUs and programme implementation for skill development.`,
    header: {
      eyebrow: 'Collaborations',
      title: 'Collaborations and partnerships',
      lead: 'We work with institutions to design, fund and deliver skill development programmes.',
    },
    sections: {
      categories: 'Who can partner with us',
      models: 'Partnership models',
      partners: 'Partners',
      partner: 'Partner with us',
    },
    categories: {
      eyebrow: 'Who can partner with us',
      title: 'Institutional collaboration',
      items: {
        rsetis: {
          title: 'RSETIs',
          text: 'Trainer development, learning content and assessment for Rural Self Employment Training Institutes.',
        },
        banks: {
          title: 'Banks',
          text: 'Skill development programmes supported by banks and their foundations.',
        },
        csr: {
          title: 'CSR partners',
          text: 'Planning, implementation and reporting of CSR-funded skill development projects.',
        },
        government: {
          title: 'Government bodies',
          text: 'Skill development programmes, surveys and assessments for Central and State Governments.',
        },
        ngos: {
          title: 'NGOs',
          text: 'Joint delivery of community programmes and field research.',
        },
        education: {
          title: 'Educational and training institutions',
          text: 'Learning content, learning management solutions and trainer development.',
        },
        other: {
          title: 'Other institutional linkages',
          text: 'Industry bodies, research institutions and other organisations in skill development.',
        },
      },
    },
    models: {
      eyebrow: 'How we partner',
      title: 'Partnership models',
      lead: 'Each partnership is set up to suit the partner, the programme and the region.',
      items: {
        mou: {
          title: 'MoUs and institutional agreements',
          text: 'Formal agreements that set out shared objectives, the responsibilities of each party and how the work will be reviewed.',
        },
        csr: {
          title: 'CSR partnerships',
          text: 'Programmes funded under corporate social responsibility, from design and implementation to reporting.',
        },
        government: {
          title: 'Government collaboration',
          text: 'Delivery and support for skill development programmes of government departments and agencies.',
        },
        linkages: {
          title: 'Institutional linkages',
          text: 'Working relationships with training institutions, employers and research organisations.',
        },
        implementation: {
          title: 'Programme implementation partnerships',
          text: 'Joint delivery of programmes on the ground, with clear roles for training, assessment and monitoring.',
        },
      },
    },
    partners: {
      eyebrow: 'Partners',
      title: 'Our partners',
      emptyTitle: 'Partner logos will appear here',
      emptyText:
        'We show a partner’s name and logo only after the partnership is confirmed and the partner has given permission.',
      visit: 'Visit {name}',
    },
    partner: {
      eyebrow: 'Partner with us',
      title: 'Start a conversation',
      text: 'Tell us about your organisation and the collaboration you have in mind. Our team will contact you.',
      fields: 'The form asks for your organisation, a contact person, an email address, the type of collaboration and a short message.',
    },
    csrDeck: {
      title: 'CSR Proposal Deck',
      text: 'An overview of our CSR programme offer for corporate partners.',
      button: 'Download the CSR Proposal Deck',
      unavailable: 'The CSR Proposal Deck will be available to download soon. You can ask for it through the enquiry form.',
    },
  },

  research: {
    seoTitle: 'Research & Knowledge Hub',
    seoDescription:
      `Case studies, standard operating procedures, policy papers, research reports and impact assessments from ${fullName}.`,
    header: {
      eyebrow: 'Research & Knowledge Hub',
      title: 'Research and knowledge hub',
      lead: 'Case studies, standard operating procedures, policy papers, research reports and impact assessments from our work.',
    },
    sections: {
      categories: 'Categories',
      library: 'Resource library',
      proposal: 'Submit a proposal',
    },
    categories: {
      eyebrow: 'Categories',
      title: 'Browse by category',
      count: '{count} published',
      none: 'None published yet',
      items: {
        'case-study': { title: 'Case Studies', text: 'Documented examples of programmes.' },
        sop: { title: 'Standard Operating Procedures', text: 'Procedures for training, assessment and programme operations.' },
        'policy-paper': { title: 'Policy Papers', text: 'Analysis and recommendations on skill development policy.' },
        'research-report': { title: 'Research Reports', text: 'Findings from field research and surveys.' },
        'impact-assessment': { title: 'Impact Assessments', text: 'Assessments of the outcomes of programmes.' },
        publication: { title: 'Publications', text: 'Handbooks, briefs and other publications.' },
        newsletter: { title: 'Newsletters', text: 'Periodic updates on our programmes.' },
      },
    },
    library: {
      eyebrow: 'Library',
      title: 'Resource library',
      filterLabel: 'Filter resources by category',
      emptyTitle: 'No resources have been published yet',
      emptyText: 'Reports, procedures and publications will be added here as they are released.',
      noneInCategory: 'There are no published resources in this category yet.',
      preview: 'Preview of {title}',
      published: 'Published {date}',
    },
    downloadCta: 'Download publications',
    proposal: {
      eyebrow: 'Research desk',
      title: 'Submit a research proposal',
      text: 'Propose a research study, an evaluation or a consultancy assignment. Our research desk will review it and respond.',
    },
  },

  testimonials: {
    seoTitle: 'Success Stories',
    seoDescription: `Experiences shared by trainees, trainers, entrepreneurs and institutional partners of ${fullName}.`,
    header: {
      eyebrow: 'Success Stories',
      title: 'Success stories',
      lead: 'Experiences shared by trainees, trainers, entrepreneurs and institutional partners.',
    },
    types: {
      trainer: 'Trainer',
      trainee: 'Trainee',
      entrepreneur: 'Entrepreneur',
      institution: 'Institutional partner',
    },
    carouselLabel: 'Success stories',
    previous: 'Previous story',
    next: 'Next story',
    slide: 'Story {current} of {total}',
    emptyTitle: 'Success stories will be published with consent',
    emptyText: 'We publish a story only after the person has approved their words, name and photograph.',
    emptyAction: 'Share your experience',
    allTitle: 'All success stories',
  },

  careers: {
    seoTitle: 'Careers',
    seoDescription:
      `Careers and opportunities at ${fullName} for trainers, researchers, consultants, interns, fellows and programme staff.`,
    header: {
      eyebrow: 'Careers',
      title: 'Careers and opportunities',
      lead: 'Join us as a trainer, researcher, consultant, intern, fellow or member of our programme and operations teams.',
    },
    sections: {
      categories: 'Opportunity areas',
      openings: 'Current openings',
      interest: 'Expression of interest',
    },
    categories: {
      eyebrow: 'Opportunity areas',
      title: 'Ways to work with us',
      items: {
        trainers: { title: 'Trainers', text: 'Domain skill trainers and master trainers for our programmes.' },
        researchers: { title: 'Researchers', text: 'Field research, surveys and impact assessment.' },
        consultants: { title: 'Consultants', text: 'Subject experts for curriculum, assessment and institutional projects.' },
        internships: { title: 'Internships', text: 'Short placements for students and recent graduates.' },
        fellowships: { title: 'Fellowships', text: 'Fixed-term fellowships in skill development.' },
        'programme-operations': {
          title: 'Programme and operational roles',
          text: 'Programme management, coordination and operations.',
        },
      },
    },
    openings: {
      eyebrow: 'Openings',
      title: 'Current openings',
      department: 'Department',
      location: 'Location',
      engagement: 'Engagement type',
      eligibility: 'Eligibility',
      deadline: 'Apply by {date}',
      apply: 'Apply',
      emptyTitle: 'There are no current vacancies',
      emptyText:
        'You can still share your profile through the expression of interest form. We will contact you when a suitable opportunity opens.',
      engagementTypes: {
        'full-time': 'Full-time',
        'part-time': 'Part-time',
        contract: 'Contract',
        consultancy: 'Consultancy',
        internship: 'Internship',
        fellowship: 'Fellowship',
      },
    },
    interest: {
      eyebrow: 'Expression of interest',
      title: 'Share your profile',
      text: 'Tell us about your experience and the kind of work that interests you.',
    },
  },

  contact: {
    seoTitle: 'Contact Us',
    seoDescription: `Contact ${fullName} about programmes, partnerships, research and careers.`,
    header: {
      eyebrow: 'Contact Us',
      title: 'Contact us',
      lead: 'Contact us about programmes, partnerships, research or careers.',
    },
    details: {
      title: 'Organisation details',
      address: 'Office',
      email: 'Email',
      phone: 'Phone',
      website: 'Website',
      unavailable: 'Our office address and contact details will be published here shortly.',
    },
    map: {
      title: 'Office location',
      iframeTitle: `Map of the ${shortName} office`,
      larger: 'View a larger map on OpenStreetMap',
    },
    form: {
      title: 'Send us a message',
      text: 'Tell us your name, your email address and your message.',
    },
    social: `Follow ${shortName}`,
  },

  apps: {
    seoTitle: 'Trainer and Trainee Apps',
    seoDescription:
      `The ${shortName} Trainer App and Trainee App support trainer onboarding, trainee onboarding, reporting and mentorship.`,
    header: {
      eyebrow: 'Apps',
      title: 'Trainer and Trainee apps',
      lead: 'Mobile applications for trainer onboarding, trainee onboarding, reporting and mentorship.',
    },
    trainer: {
      title: 'Trainer App',
      text: 'For domain skill trainers who deliver and follow up on training programmes.',
      features: ['Trainer onboarding', 'App-based reporting', 'Mentorship of trainees after training'],
    },
    trainee: {
      title: 'Trainee App',
      text: 'For trainees and rural entrepreneurs, during training and after it.',
      features: [
        'App-based onboarding',
        'Reporting and follow-up after training',
        'Short videos, tutorials and business guides',
        'Micro-ERP tools for sales, purchases and balance sheets',
        'Assistance with loan applications',
      ],
    },
    playStore: 'Get it on Google Play',
    playStoreSoon: 'Coming soon to Google Play',
    featuresLabel: 'Features',
    login: {
      title: 'Login',
      text: 'Registered trainers and trainees can sign in to the application.',
      button: 'Login to the app',
      unavailable: 'App access is coming soon.',
    },
  },

  legal: {
    lastUpdated: 'Last updated {date}',
    terms: {
      seoTitle: 'Terms and Conditions',
      seoDescription: `Terms and conditions for using the ${fullName} website.`,
      title: 'Terms and Conditions',
    },
    privacy: {
      seoTitle: 'Privacy Policy',
      seoDescription: `How the ${fullName} website collects and uses information.`,
      title: 'Privacy Policy',
    },
  },

  sitemap: {
    seoTitle: 'Sitemap',
    seoDescription: `All pages on the ${fullName} website.`,
    title: 'Sitemap',
    lead: 'All pages on this website.',
    main: 'Main pages',
    workAreas: 'Work areas',
    more: 'More',
    legal: 'Legal',
    otherLanguage: 'हिन्दी में साइटमैप',
  },

  notFound: {
    seoTitle: 'Page not found',
    eyebrow: 'Error 404',
    title: 'Page not found',
    text: 'The page you are looking for does not exist, or it has moved.',
    home: 'Go to the home page',
    contact: 'Contact us',
    sitemap: 'View the sitemap',
  },
};

export type Dictionary = typeof en;
