import { z } from 'zod'

export const SIMPLE_ENQUIRY_STATUSES = ['NEW', 'CONTACTED', 'CLOSED'] as const
export type SimpleEnquiryStatus = (typeof SIMPLE_ENQUIRY_STATUSES)[number]

export const CONTACT_ENQUIRY_TYPES = ['CONFIDENTIAL_QUERY', 'GENERAL_CONTACT'] as const

export const consultationCreateSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required').max(120),
  email: z.string().trim().email('Valid email address required').max(160).transform((s) => s.toLowerCase()),
  phone: z.string().trim().min(5, 'Phone number is required').max(40),
  whatsapp: z.string().trim().max(40).optional().nullable(),
  country: z.string().trim().max(80).optional().default('United Arab Emirates'),
  preferredContactMethod: z.enum(['WhatsApp', 'Email', 'Phone']).optional().default('WhatsApp'),
  preferredLanguage: z.enum(['en', 'fr']).optional().default('en'),
  treatmentId: z.string().trim().max(120).optional().nullable(),
  consultationType: z.enum(['IN_PERSON_DUBAI', 'ONLINE_VIDEO']).optional().default('IN_PERSON_DUBAI'),
  preferredDate: z.string().trim().max(40).optional().nullable(),
  preferredTime: z.string().trim().max(60).optional().nullable(),
  message: z.string().trim().max(4000).optional().nullable(),
  consentAgreed: z.literal(true, {
    message: 'Consent to UAE PDPL data processing is required.',
  }),
  website: z.string().max(100).optional(), // Anti-spam honeypot (must stay blank)
})

export const contactCreateSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required').max(120),
  email: z.string().trim().email('Valid email address required').max(160).transform((s) => s.toLowerCase()),
  phone: z.string().trim().min(5, 'Phone number is required').max(40),
  subject: z.string().trim().min(2, 'Subject is required').max(200),
  message: z.string().trim().min(5, 'Message is required').max(5000),
  enquiryType: z.enum(CONTACT_ENQUIRY_TYPES).optional().default('CONFIDENTIAL_QUERY'),
  consentAgreed: z.literal(true, {
    message: 'Consent to UAE PDPL data processing is required.',
  }),
  website: z.string().max(100).optional(), // Anti-spam honeypot
})

export const loginSchema = z.object({
  email: z.string().trim().email().max(160).transform((s) => s.toLowerCase()),
  password: z.string().min(6).max(128),
})

export const updateEnquiryStatusSchema = z.object({
  status: z.enum(SIMPLE_ENQUIRY_STATUSES),
})

export const strongPasswordSchema = z
  .string()
  .min(10, 'Password must be at least 10 characters.')
  .max(128, 'Password cannot exceed 128 characters.')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter.')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter.')
  .regex(/[0-9]/, 'Password must contain at least one number.')
  .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character.')

export const initialSetupSchema = z
  .object({
    name: z.string().trim().min(2, 'Full name must be at least 2 characters.').max(120),
    email: z.string().trim().email('Valid email address is required.').max(160).transform((s) => s.toLowerCase()),
    password: strongPasswordSchema,
    confirmPassword: z.string().min(1, 'Please confirm your password.'),
    setupToken: z.string().trim().min(16, 'A valid one-time setup token is required.').max(256),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  })

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email('Valid email address is required.').max(160).transform((s) => s.toLowerCase()),
})

export const resetPasswordSchema = z
  .object({
    token: z.string().trim().min(16, 'Invalid password reset token.').max(256),
    password: strongPasswordSchema,
    confirmPassword: z.string().min(1, 'Please confirm your password.'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  })
