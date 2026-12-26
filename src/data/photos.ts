/**
 * The photographs of the home page. They come from Wikimedia Commons under an open licence that
 * requires a credit, so keep the credit with each one. They show skills at work in India and not the
 * programmes of the foundation. Replace them with the foundation's own photographs when these are available.
 */
import type { ImageMetadata } from 'astro';
import type { LocalizedText } from '@/i18n';
import handloomWeaver from '@/assets/images/home/handloom-weaver.jpg';
import teacherTraining from '@/assets/images/home/teacher-training.jpg';

export interface Photo {
  image: ImageMetadata;
  /** Describes the photograph for screen readers, in 140 characters or fewer. */
  alt: LocalizedText;
  /** What the photograph shows, and where. */
  caption: LocalizedText;
  /** Leave the credit out for photographs that belong to the foundation. */
  credit?: { author: string; source: string; licence: string; licenceUrl: string };
}

const ccBySa4 = { licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };

export const homePhotos = {
  hero: {
    image: handloomWeaver,
    alt: {
      en: 'A woman in a sari sits on the floor and prepares green threads on a wooden handloom.',
      hi: 'साड़ी पहने एक महिला फ़र्श पर बैठकर लकड़ी के हथकरघे पर हरे धागे तैयार कर रही है।',
    },
    caption: { en: 'Handloom weaver, Mecheri, Tamil Nadu', hi: 'हथकरघा बुनकर, मेचेरी, तमिलनाडु' },
    credit: {
      author: 'Mecheri prabhagaran weavers',
      source: 'https://commons.wikimedia.org/wiki/File:Mecheri_weavers.jpg',
      ...ccBySa4,
    },
  },
  work: {
    image: teacherTraining,
    alt: {
      en: 'A woman stands next to a colleague who works at a computer in a training room.',
      hi: 'प्रशिक्षण कक्ष में कंप्यूटर पर काम कर रही अपनी सहकर्मी के पास खड़ी एक महिला।',
    },
    caption: { en: 'Wikipedia training for teachers, Tamil Nadu', hi: 'शिक्षकों का विकिपीडिया प्रशिक्षण, तमिलनाडु' },
    credit: {
      author: 'Parvathisri',
      source: 'https://commons.wikimedia.org/wiki/File:Wkipedia_training_for_Tamilnadu_teachers.jpg',
      ...ccBySa4,
    },
  },
} satisfies Record<string, Photo>;
