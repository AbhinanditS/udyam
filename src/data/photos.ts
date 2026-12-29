/**
 * The photographs of the page designs. They come from Wikimedia Commons under open licences that
 * require a credit, so keep the credit with each one. They show skills at work in India and not the
 * programmes of the foundation. Replace them with the foundation's own photographs when these are available.
 */
import type { ImageMetadata } from 'astro';
import type { LocalizedText } from '@/i18n';
import basketWeaver from '@/assets/images/photos/basket-weaver.jpg';
import embroideryMachines from '@/assets/images/photos/embroidery-machines.jpg';
import handloomWeaver from '@/assets/images/photos/handloom-weaver.jpg';
import jewelleryDesigner from '@/assets/images/photos/jewellery-designer.jpg';
import sewingWorkshop from '@/assets/images/photos/sewing-workshop.jpg';
import spinningWheel from '@/assets/images/photos/spinning-wheel.jpg';
import teacherTraining from '@/assets/images/photos/teacher-training.jpg';

export interface Photo {
  image: ImageMetadata;
  /** Describes the photograph for screen readers, in 140 characters or fewer. */
  alt: LocalizedText;
  /** What the photograph shows, and where. */
  caption: LocalizedText;
  /** The part that must stay visible when the photograph is cropped, as a CSS object-position. */
  focus?: string;
  /** Shows on the Photo credits page. Leave it out for photographs that belong to the foundation. */
  credit?: { author: string; source: string; licence: string; licenceUrl: string };
}

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;
const licence = (code: 'by' | 'by-sa', version: string) => ({
  licence: `CC ${code.toUpperCase()} ${version}`,
  licenceUrl: `https://creativecommons.org/licenses/${code}/${version}/`,
});

export const photos = {
  basketWeaver: {
    image: basketWeaver,
    alt: {
      en: 'A smiling woman in an orange sari weaves a bamboo basket in a courtyard with three white geese.',
      hi: 'नारंगी साड़ी पहने मुस्कुराती हुई एक महिला आँगन में बाँस की टोकरी बुन रही है और पास में तीन सफ़ेद हंस हैं।',
    },
    caption: { en: 'Basket weaver, India', hi: 'टोकरी बुनकर, भारत' },
    focus: '66% 45%',
    credit: {
      author: 'Alokavinash11',
      source: commons('B-Open_Category-Alok_Avinash-Basket_Weaver.jpg'),
      ...licence('by-sa', '4.0'),
    },
  },
  spinningWheel: {
    image: spinningWheel,
    alt: {
      en: 'A woman in a blue sari turns a large wooden spinning wheel and guides the thread by hand.',
      hi: 'नीली साड़ी पहने एक महिला लकड़ी का बड़ा चरखा घुमाते हुए हाथ से धागा संभाल रही है।',
    },
    caption: { en: 'Handloom thread, Kasargod, Kerala', hi: 'हथकरघे का धागा, कासरगोड, केरल' },
    focus: '34% 50%',
    credit: { author: 'Ajeeshkumar4u', source: commons('Kasargod_saree_02.jpg'), ...licence('by-sa', '4.0') },
  },
  sewingWorkshop: {
    image: sewingWorkshop,
    alt: {
      en: 'Young women and men work at rows of sewing machines in a bright workshop.',
      hi: 'एक रोशन कार्यशाला में सिलाई मशीनों की कतारों पर काम करते युवक और युवतियाँ।',
    },
    caption: { en: 'Sewing workshop, India', hi: 'सिलाई कार्यशाला, भारत' },
    focus: '50% 62%',
    credit: {
      author: 'Anne Kempa, SuSanA Secretariat',
      source: commons('DSK_sewing_factory_(3384828714).jpg'),
      ...licence('by', '2.0'),
    },
  },
  handloomWeaver: {
    image: handloomWeaver,
    alt: {
      en: 'A woman in a sari sits on the floor and prepares green threads on a wooden handloom.',
      hi: 'साड़ी पहने एक महिला फ़र्श पर बैठकर लकड़ी के हथकरघे पर हरे धागे तैयार कर रही है।',
    },
    caption: { en: 'Handloom weaver, Mecheri, Tamil Nadu', hi: 'हथकरघा बुनकर, मेचेरी, तमिलनाडु' },
    focus: '50% 30%',
    credit: { author: 'Mecheri prabhagaran weavers', source: commons('Mecheri_weavers.jpg'), ...licence('by-sa', '4.0') },
  },
  embroideryMachines: {
    image: embroideryMachines,
    alt: {
      en: 'A row of computerised embroidery machines stitches patterns on dark cloth while two men watch.',
      hi: 'कंप्यूटरीकृत कढ़ाई मशीनों की कतार गहरे रंग के कपड़े पर नमूने बना रही है और दो पुरुष देख रहे हैं।',
    },
    caption: { en: 'Embroidery machines, Mumbai', hi: 'कढ़ाई मशीनें, मुंबई' },
    focus: '78% 40%',
    credit: { author: 'M M (Padmanaba01)', source: commons('Dharavi_DSC2981_(5843523374).jpg'), ...licence('by-sa', '2.0') },
  },
  jewelleryDesigner: {
    image: jewelleryDesigner,
    alt: {
      en: 'A woman bends over a low wooden table and shapes a small piece of jewellery by hand.',
      hi: 'एक महिला लकड़ी की नीची मेज़ पर झुककर हाथ से एक छोटा आभूषण बना रही है।',
    },
    caption: { en: 'Jewellery designer, India', hi: 'आभूषण डिज़ाइनर, भारत' },
    focus: '50% 50%',
    credit: {
      author: 'Ankur Tambde, retouched by Radomianin',
      source: commons('Jewelry_designing_(edited).jpg'),
      ...licence('by-sa', '4.0'),
    },
  },
  teacherTraining: {
    image: teacherTraining,
    alt: {
      en: 'A woman stands next to a colleague who works at a computer in a training room.',
      hi: 'प्रशिक्षण कक्ष में कंप्यूटर पर काम कर रही अपनी सहकर्मी के पास खड़ी एक महिला।',
    },
    caption: { en: 'Wikipedia training for teachers, Tamil Nadu', hi: 'शिक्षकों का विकिपीडिया प्रशिक्षण, तमिलनाडु' },
    focus: '40% 25%',
    credit: {
      author: 'Parvathisri',
      source: commons('Wkipedia_training_for_Tamilnadu_teachers.jpg'),
      ...licence('by-sa', '4.0'),
    },
  },
} satisfies Record<string, Photo>;

/** The carousel at the top of the home page, in order. */
export const heroPhotos: Photo[] = [
  photos.basketWeaver,
  photos.embroideryMachines,
  photos.spinningWheel,
  photos.handloomWeaver,
  photos.sewingWorkshop,
];
