import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(4000),
  CLIENT_ORIGIN: z.string().default('http://localhost:5173'),

  MONGODB_URI: z.string().default(''),

  JWT_ACCESS_SECRET: z.string().default(''),
  JWT_REFRESH_SECRET: z.string().default(''),
  JWT_ACCESS_EXPIRES: z.string().default('15m'),
  JWT_REFRESH_EXPIRES: z.string().default('30d'),

  GOOGLE_CLIENT_ID: z.string().optional(),
  GOOGLE_CLIENT_SECRET: z.string().optional(),
  LINKEDIN_CLIENT_ID: z.string().optional(),
  LINKEDIN_CLIENT_SECRET: z.string().optional(),
  OAUTH_CALLBACK_BASE: z.string().optional(),

  SMTP_HOST: z.string().optional(),
  SMTP_PORT: z.coerce.number().optional(),
  SMTP_USER: z.string().optional(),
  SMTP_PASS: z.string().optional(),
  EMAIL_FROM: z.string().optional(),

  CLOUDINARY_CLOUD_NAME: z.string().optional(),
  CLOUDINARY_API_KEY: z.string().optional(),
  CLOUDINARY_API_SECRET: z.string().optional(),
});

const parsed = EnvSchema.safeParse(process.env);

if (!parsed.success) {
  // Do not throw during scaffold; log keys that failed to parse
  console.warn('Environment validation warnings:', parsed.error.flatten());
}

export const env = {
  NODE_ENV: parsed.success ? parsed.data.NODE_ENV : 'development',
  PORT: parsed.success ? parsed.data.PORT : 4000,
  CLIENT_ORIGIN: parsed.success ? parsed.data.CLIENT_ORIGIN : 'http://localhost:5173',
  MONGODB_URI: parsed.success ? parsed.data.MONGODB_URI : '',
  JWT_ACCESS_SECRET: parsed.success ? parsed.data.JWT_ACCESS_SECRET : '',
  JWT_REFRESH_SECRET: parsed.success ? parsed.data.JWT_REFRESH_SECRET : '',
  JWT_ACCESS_EXPIRES: parsed.success ? parsed.data.JWT_ACCESS_EXPIRES : '15m',
  JWT_REFRESH_EXPIRES: parsed.success ? parsed.data.JWT_REFRESH_EXPIRES : '30d',
  GOOGLE_CLIENT_ID: parsed.success ? parsed.data.GOOGLE_CLIENT_ID : undefined,
  GOOGLE_CLIENT_SECRET: parsed.success ? parsed.data.GOOGLE_CLIENT_SECRET : undefined,
  LINKEDIN_CLIENT_ID: parsed.success ? parsed.data.LINKEDIN_CLIENT_ID : undefined,
  LINKEDIN_CLIENT_SECRET: parsed.success ? parsed.data.LINKEDIN_CLIENT_SECRET : undefined,
  OAUTH_CALLBACK_BASE: parsed.success ? parsed.data.OAUTH_CALLBACK_BASE : undefined,
  SMTP_HOST: parsed.success ? parsed.data.SMTP_HOST : undefined,
  SMTP_PORT: parsed.success ? parsed.data.SMTP_PORT : undefined,
  SMTP_USER: parsed.success ? parsed.data.SMTP_USER : undefined,
  SMTP_PASS: parsed.success ? parsed.data.SMTP_PASS : undefined,
  EMAIL_FROM: parsed.success ? parsed.data.EMAIL_FROM : undefined,
  CLOUDINARY_CLOUD_NAME: parsed.success ? parsed.data.CLOUDINARY_CLOUD_NAME : undefined,
  CLOUDINARY_API_KEY: parsed.success ? parsed.data.CLOUDINARY_API_KEY : undefined,
  CLOUDINARY_API_SECRET: parsed.success ? parsed.data.CLOUDINARY_API_SECRET : undefined,
} as const;
