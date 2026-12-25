/**
 * Content collections and their rules.
 *
 * Each entry has a status. The build stops when a public entry misses something it needs,
 * for example a story without recorded consent or a publication without its PDF.
 * Example entries use "[Replace ...]" text. A public entry that still contains it fails the build.
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const yamlEntries = (folder: string) =>
  glob({ pattern: '**/[!_]*.{yaml,yml}', base: `./src/content/${folder}` });

const localized = z.object({
  en: z.string().trim().min(1),
  hi: z.string().trim().optional(),
});

/** A path to a file inside public/, for example /documents/report.pdf */
const publicPath = z.string().regex(/^\/[^\s]+$/, 'Write the path from the public folder, starting with "/".');

const publicFileExists = (path: string) => existsSync(join(process.cwd(), 'public', decodeURI(path)));

const PLACEHOLDER = /\[replace/i;

function containsPlaceholder(value: unknown): boolean {
  if (typeof value === 'string') return PLACEHOLDER.test(value);
  if (Array.isArray(value)) return value.some(containsPlaceholder);
  if (value && typeof value === 'object' && !(value instanceof Date)) {
    return Object.values(value).some(containsPlaceholder);
  }
  return false;
}

type Issue = { code: 'custom'; message: string; path?: PropertyKey[] };
type Context = { addIssue: (issue: Issue) => void };

function rejectPlaceholders(data: unknown, ctx: Context) {
  if (containsPlaceholder(data)) {
    ctx.addIssue({
      code: 'custom',
      path: ['status'],
      message: 'This entry is public but still contains "[Replace ...]" example text. Replace it or keep the entry as a draft.',
    });
  }
}

function requirePublicFile(path: string | undefined, field: string, ctx: Context) {
  if (!path) {
    ctx.addIssue({ code: 'custom', path: [field], message: `A public entry needs "${field}".` });
  } else if (!publicFileExists(path)) {
    ctx.addIssue({ code: 'custom', path: [field], message: `File not found in public${path}. Add the file or fix the path.` });
  }
}

const youtubeId = z.string().regex(/^[A-Za-z0-9_-]{11}$/, 'Use the 11-character YouTube video ID.');

const leadership = defineCollection({
  loader: yamlEntries('leadership'),
  schema: ({ image }) =>
    z
      .object({
        status: z.enum(['draft', 'published']).default('draft'),
        tier: z.enum(['board', 'advisory']),
        order: z.number().int().default(100),
        name: z.string().trim().min(1),
        designation: localized,
        photo: image().optional(),
        photoAlt: localized.optional(),
        bio: localized.optional(),
        linkedin: z.url().optional(),
      })
      .superRefine((entry, ctx) => {
        if (entry.status !== 'published') return;
        rejectPlaceholders(entry, ctx);
        if (entry.photo && !entry.photoAlt) {
          ctx.addIssue({ code: 'custom', path: ['photoAlt'], message: 'Add alt text that describes the photograph.' });
        }
      }),
});

const galleryCategories = ['training', 'events', 'workshops', 'field-visits', 'meetings'] as const;

const gallery = defineCollection({
  loader: yamlEntries('gallery'),
  schema: ({ image }) =>
    z
      .object({
        status: z.enum(['draft', 'published']).default('draft'),
        type: z.enum(['photo', 'video']),
        category: z.enum(galleryCategories),
        title: localized,
        caption: localized.optional(),
        date: z.coerce.date().optional(),
        /** The photograph, or the thumbnail of a video. */
        image: image().optional(),
        alt: localized.optional(),
        youtubeId: youtubeId.optional(),
        videoFile: publicPath.optional(),
        /** Confirms that the people shown agreed to publication. */
        consentConfirmed: z.boolean().default(false),
        order: z.number().int().default(100),
      })
      .superRefine((entry, ctx) => {
        if (entry.status !== 'published') return;
        rejectPlaceholders(entry, ctx);
        if (!entry.consentConfirmed) {
          ctx.addIssue({ code: 'custom', path: ['consentConfirmed'], message: 'Confirm consent before publishing media.' });
        }
        if (!entry.image) {
          ctx.addIssue({ code: 'custom', path: ['image'], message: 'Add the photograph or the video thumbnail.' });
        }
        if (!entry.alt) {
          ctx.addIssue({ code: 'custom', path: ['alt'], message: 'Add alt text that describes the image.' });
        }
        if (entry.type === 'video') {
          if (!entry.youtubeId && !entry.videoFile) {
            ctx.addIssue({ code: 'custom', path: ['youtubeId'], message: 'Add a YouTube ID or a video file.' });
          }
          if (entry.videoFile && !publicFileExists(entry.videoFile)) {
            ctx.addIssue({ code: 'custom', path: ['videoFile'], message: `File not found in public${entry.videoFile}.` });
          }
        }
      }),
});

const news = defineCollection({
  loader: yamlEntries('news'),
  schema: z
    .object({
      status: z.enum(['draft', 'published']).default('draft'),
      title: localized,
      outlet: z.string().trim().optional(),
      date: z.coerce.date(),
      summary: localized.optional(),
      url: z.url().optional(),
      file: publicPath.optional(),
    })
    .superRefine((entry, ctx) => {
      if (entry.status !== 'published') return;
      rejectPlaceholders(entry, ctx);
      if (!entry.url && !entry.file) {
        ctx.addIssue({ code: 'custom', path: ['url'], message: 'Add the article link or a PDF file.' });
      }
      if (entry.file) requirePublicFile(entry.file, 'file', ctx);
    }),
});

const publications = defineCollection({
  loader: yamlEntries('publications'),
  schema: ({ image }) =>
    z
      .object({
        status: z.enum(['draft', 'published']).default('draft'),
        title: localized,
        description: localized,
        date: z.coerce.date(),
        thumbnail: image().optional(),
        /** The PDF inside public/, for example /documents/annual-report-2026.pdf */
        file: publicPath.optional(),
      })
      .superRefine((entry, ctx) => {
        if (entry.status !== 'published') return;
        rejectPlaceholders(entry, ctx);
        requirePublicFile(entry.file, 'file', ctx);
      }),
});

const stories = defineCollection({
  loader: yamlEntries('stories'),
  schema: ({ image }) =>
    z
      .object({
        /** 'approved' only when the person has approved the quotation and its use. */
        status: z.enum(['draft', 'approved']).default('draft'),
        /** true for examples that do not describe a real, verified person. These can never be published. */
        illustrative: z.boolean().default(false),
        /** Recorded consent for the name, quotation, photograph and video. */
        consent: z.boolean().default(false),
        name: z.string().trim().min(1),
        role: z.enum(['trainer', 'trainee', 'entrepreneur', 'institution']),
        location: localized.optional(),
        sector: localized.optional(),
        quote: z.object({
          en: z.string().trim().optional(),
          hi: z.string().trim().optional(),
        }),
        photo: image().optional(),
        photoAlt: localized.optional(),
        youtubeId: youtubeId.optional(),
        videoFile: publicPath.optional(),
        order: z.number().int().default(100),
      })
      .superRefine((entry, ctx) => {
        if (entry.status !== 'approved') return;
        rejectPlaceholders(entry, ctx);
        if (entry.illustrative) {
          ctx.addIssue({ code: 'custom', path: ['illustrative'], message: 'Illustrative examples cannot be approved for publication.' });
        }
        if (!entry.consent) {
          ctx.addIssue({ code: 'custom', path: ['consent'], message: 'Record consent before approving a story.' });
        }
        if (!entry.quote.en && !entry.quote.hi) {
          ctx.addIssue({ code: 'custom', path: ['quote'], message: 'Add the approved quotation in English or Hindi.' });
        }
        if (entry.photo && !entry.photoAlt) {
          ctx.addIssue({ code: 'custom', path: ['photoAlt'], message: 'Add alt text for the photograph.' });
        }
        if (entry.videoFile && !publicFileExists(entry.videoFile)) {
          ctx.addIssue({ code: 'custom', path: ['videoFile'], message: `File not found in public${entry.videoFile}.` });
        }
      }),
});

const legal = defineCollection({
  loader: glob({ pattern: '**/[!_]*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    locale: z.enum(['en', 'hi']).default('en'),
    lastUpdated: z.coerce.date(),
  }),
});

export const collections = { leadership, stories, gallery, news, publications, legal };
