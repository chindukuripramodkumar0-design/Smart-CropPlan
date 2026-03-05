import { z } from 'zod';
import {
  insertUserSchema,
  insertSessionSchema,
  insertMarketplaceListingSchema,
  users,
  sessions,
  marketplaceListings,
  schemes
} from './schema';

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
  unauthorized: z.object({
    message: z.string(),
  }),
};

export const api = {
  auth: {
    login: {
      method: 'POST' as const,
      path: '/api/auth/login' as const,
      input: z.object({
        username: z.string(),
        password: z.string()
      }),
      responses: {
        200: z.object({
          id: z.number(),
          username: z.string(),
          name: z.string(),
          location: z.string(),
          landSize: z.number(),
          waterAvailability: z.number(),
          laborAvailability: z.number(),
        }),
        401: errorSchemas.unauthorized,
      }
    },
    register: {
      method: 'POST' as const,
      path: '/api/auth/register' as const,
      input: insertUserSchema,
      responses: {
        201: z.object({
          id: z.number(),
          username: z.string(),
          name: z.string(),
          location: z.string(),
          landSize: z.number(),
          waterAvailability: z.number(),
          laborAvailability: z.number(),
        }),
        400: errorSchemas.validation,
      }
    },
    me: {
      method: 'GET' as const,
      path: '/api/auth/me' as const,
      responses: {
        200: z.object({
          id: z.number(),
          username: z.string(),
          name: z.string(),
          location: z.string(),
          landSize: z.number(),
          waterAvailability: z.number(),
          laborAvailability: z.number(),
        }).nullable(),
      }
    },
    logout: {
      method: 'POST' as const,
      path: '/api/auth/logout' as const,
      responses: {
        200: z.object({ message: z.string() })
      }
    }
  },
  optimization: {
    calculate: {
      method: 'POST' as const,
      path: '/api/optimize' as const,
      input: z.object({
        crops: z.array(z.object({
          cropName: z.string(),
          yield: z.coerce.number(),
          presentPrice: z.coerce.number(),
          futurePrice: z.coerce.number(),
          costOfCultivation: z.coerce.number(),
          landUsed: z.coerce.number(),
        })),
      }),
      responses: {
        200: z.object({
          results: z.array(z.object({
            cropName: z.string(),
            netProfit: z.number(),
            roi: z.number(),
            npv: z.number(),
          })),
          totalNetProfit: z.number(),
          totalRoi: z.number(),
          totalNpv: z.number(),
        }),
      }
    }
  },
  sessions: {
    list: {
      method: 'GET' as const,
      path: '/api/sessions' as const,
      responses: {
        200: z.array(z.custom<typeof sessions.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/sessions' as const,
      input: insertSessionSchema.omit({ userId: true }),
      responses: {
        201: z.custom<typeof sessions.$inferSelect>(),
        400: errorSchemas.validation,
        401: errorSchemas.unauthorized,
      },
    },
  },
  marketplace: {
    list: {
      method: 'GET' as const,
      path: '/api/marketplace' as const,
      responses: {
        200: z.array(z.custom<typeof marketplaceListings.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/marketplace' as const,
      input: insertMarketplaceListingSchema.omit({ userId: true, status: true }),
      responses: {
        201: z.custom<typeof marketplaceListings.$inferSelect>(),
        400: errorSchemas.validation,
        401: errorSchemas.unauthorized,
      },
    }
  },
  schemes: {
    list: {
      method: 'GET' as const,
      path: '/api/schemes' as const,
      responses: {
        200: z.array(z.custom<typeof schemes.$inferSelect>()),
      }
    }
  }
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
