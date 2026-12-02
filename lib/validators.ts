import { z } from 'zod'

export const ENQUIRY_STATUSES = [
  'NEW',
  'PENDING_REVIEW',
  'CONTACTED',
  'FOLLOW_UP_REQUIRED',
  'CONSULTATION_SCHEDULED',
  'CONSULTATION_COMPLETED',
  'CLOSED',
  'CANCELLED',
] as const

export const CONTACT_FOLLOWUP_STATUSES = [
  'NEW',
  'PENDING_REVIEW',
  'CONTACTED',
  'FOLLOW_UP_REQUIRED',
  'CLOSED',
  'CANCELLED',
] as const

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
  phone: z.string().trim().max(40).optional().nullable(),
  subject: z.string().trim().min(2, 'Subject is required').max(200),
  message: z.string().trim().min(5, 'Message is required').max(5000),
  enquiryType: z.enum(CONTACT_ENQUIRY_TYPES).optional().default('CONFIDENTIAL_QUERY'),
  consentAgreed: z.boolean().optional().default(true),
  website: z.string().max(100).optional(), // Anti-spam honeypot
})

export const loginSchema = z.object({
  email: z.string().trim().email().max(160).transform((s) => s.toLowerCase()),
  password: z.string().min(6).max(128),
})

export const updateConsultationSchema = z.object({
  status: z.enum(ENQUIRY_STATUSES).optional(),
  assignedToId: z.string().cuid().nullable().optional(),
  nextFollowUpAt: z.string().datetime().nullable().optional(),
  coordinatorNotes: z.string().trim().max(5000).nullable().optional(),
  closeEnquiry: z.boolean().optional(),
})

export const updateContactSchema = z.object({
  isRead: z.boolean().optional(),
  status: z.enum(['UNREAD', 'READ', 'REPLIED']).optional(),
  followUpStatus: z.enum(CONTACT_FOLLOWUP_STATUSES).optional(),
  assignedToId: z.string().cuid().nullable().optional(),
  nextFollowUpAt: z.string().datetime().nullable().optional(),
  coordinatorNotes: z.string().trim().max(5000).nullable().optional(),
  closeEnquiry: z.boolean().optional(),
})

export const createNoteSchema = z.object({
  targetType: z.enum(['CONSULTATION', 'CONTACT']),
  targetId: z.string().min(1),
  content: z.string().trim().min(1, 'Note content is required').max(4000),
  isClinical: z.boolean().optional().default(false),
})

export const createFollowUpSchema = z.object({
  targetType: z.enum(['CONSULTATION', 'CONTACT']),
  targetId: z.string().min(1),
  scheduledAt: z.string().datetime(),
  contactMethod: z.enum(['WhatsApp', 'Email', 'Phone']).optional().default('WhatsApp'),
  notes: z.string().trim().max(2000).optional().nullable(),
  assignedToId: z.string().cuid().nullable().optional(),
})

export const updateFollowUpSchema = z.object({
  status: z.enum(['PENDING', 'COMPLETED', 'CANCELLED']).optional(),
  scheduledAt: z.string().datetime().optional(),
  outcome: z.string().trim().max(1000).optional().nullable(),
  notes: z.string().trim().max(2000).optional().nullable(),
})

export const scheduleAppointmentSchema = z.object({
  enquiryId: z.string().min(1),
  scheduledStart: z.string().datetime(),
  scheduledEnd: z.string().datetime().optional().nullable(),
  consultationFormat: z.enum(['IN_PERSON_DUBAI', 'ONLINE_VIDEO']).default('IN_PERSON_DUBAI'),
  location: z.string().trim().max(250).optional(),
  doctorId: z.string().cuid().nullable().optional(),
  verifiedBooked: z.boolean().default(false),
  bookingReference: z.string().trim().max(100).optional().nullable(),
  status: z.enum(['PROPOSED', 'CONFIRMED', 'COMPLETED', 'CANCELLED']).optional(),
  notes: z.string().trim().max(2000).optional().nullable(),
})

export const createUserSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160).transform((s) => s.toLowerCase()),
  password: z.string().min(10, 'Password must be at least 10 characters').max(128),
  role: z.enum(['SUPER_ADMIN', 'COORDINATOR', 'DOCTOR']),
  isActive: z.boolean().optional().default(true),
})

export const updateUserSchema = z.object({
  name: z.string().trim().min(2).max(120).optional(),
  role: z.enum(['SUPER_ADMIN', 'COORDINATOR', 'DOCTOR']).optional(),
  isActive: z.boolean().optional(),
  newPassword: z.string().min(10).max(128).optional(),
})
