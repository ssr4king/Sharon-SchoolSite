import { z } from 'zod';
import { insertAdmissionSchema, insertMessageSchema, admissions, messages } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  admissions: {
    create: {
      method: 'POST' as const,
      path: '/api/admissions',
      input: insertAdmissionSchema,
      responses: {
        201: z.custom<typeof admissions.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
  },
  messages: {
    create: {
      method: 'POST' as const,
      path: '/api/contact',
      input: insertMessageSchema,
      responses: {
        201: z.custom<typeof messages.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type AdmissionInput = z.infer<typeof api.admissions.create.input>;
export type MessageInput = z.infer<typeof api.messages.create.input>;
