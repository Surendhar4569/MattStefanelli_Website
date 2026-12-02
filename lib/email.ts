import { prisma } from './prisma'
import { hashOneTimeToken } from './crypto'

export interface EmailSendPayload {
  to: string
  from: string
  subject: string
  html: string
  text: string
}

export interface EmailTransportResult {
  ok: boolean
  id?: string
  error?: string
  retryable?: boolean
}

export type EmailTransportFn = (payload: EmailSendPayload) => Promise<EmailTransportResult>

let testTransportOverride: EmailTransportFn | null = null

export function setEmailTransportForTest(fn: EmailTransportFn | null): void {
  testTransportOverride = fn
}

export function getEmailConfigSummary() {
  const apiKey = process.env.EMAIL_API_KEY?.trim() || ''
  const clinicEmail = process.env.CLINIC_EMAIL?.trim() || ''
  const emailFrom =
    process.env.EMAIL_FROM?.trim() || 'Dr. Matt Stefanelli Clinic <concierge@drmattstefanelli.com>'
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'http://localhost:3000').replace(
    /\/+$/,
    ''
  )

  return {
    provider: 'Resend',
    apiKeyConfigured: apiKey.length > 0 && !apiKey.includes('replace-with'),
    clinicEmail,
    emailFrom,
    siteUrl,
  }
}

async function resendHttpTransport(payload: EmailSendPayload): Promise<EmailTransportResult> {
  const apiKey = process.env.EMAIL_API_KEY?.trim()
  if (!apiKey) {
    return { ok: false, error: 'EMAIL_API_KEY is not configured', retryable: false }
  }

  const endpoint = process.env.EMAIL_API_URL_OVERRIDE?.trim() || 'https://api.resend.com/emails'

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: payload.from,
        to: [payload.to],
        subject: payload.subject,
        html: payload.html,
        text: payload.text,
      }),
    })

    const data = await res.json().catch(() => ({}))
    if (!res.ok) {
      return {
        ok: false,
        error: data?.message || `Email provider returned HTTP ${res.status}`,
        retryable: res.status === 429 || res.status >= 500,
      }
    }

    return { ok: true, id: data?.id || undefined }
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Network error sending email',
      retryable: true,
    }
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function wrapEmailTemplate(title: string, bodyHtml: string, lang: 'en' | 'fr' = 'en'): string {
  const footerNote =
    lang === 'fr'
      ? 'Dr. Matt Stefanelli, MD, MBA, FEBOPRAS • FMC Medical Center, Villa 5, Al Wasl Road, Dubaï, EAU. Ce message administratif ne constitue pas un avis médical ni une confirmation définitive de rendez-vous.'
      : 'Dr. Matt Stefanelli, MD, MBA, FEBOPRAS • FMC Medical Center, Villa 5, Al Wasl Road, Umm Suqeim 3, Dubai, UAE. Submitting an enquiry does not automatically confirm an appointment slot.'

  return `<!DOCTYPE html>
<html lang="${lang}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background-color:#F4F0E8;font-family:Georgia,serif;color:#222522;">
  <table width="100%" cellpadding="0" cellspacing="0" style="padding:28px 16px;">
    <tr>
      <td align="center">
        <table width="100%" style="max-width:600px;background-color:#FFFFFF;border:1px solid #D9D0C3;border-radius:2px;">
          <tr>
            <td style="padding:24px 28px;background-color:#222522;color:#F4F0E8;">
              <div style="font-family:monospace;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#A58C6A;">DR. MATT STEFANELLI • DUBAI</div>
              <h1 style="margin:8px 0 0;font-size:22px;font-weight:400;color:#FFFFFF;">${escapeHtml(title)}</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:28px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.65;color:#222522;">
              ${bodyHtml}
            </td>
          </tr>
          <tr>
            <td style="padding:18px 28px;background-color:#FAF8F5;border-top:1px solid #D9D0C3;font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:1.5;color:#77766F;">
              ${escapeHtml(footerNote)}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

async function deliverWithDedupeAndRetry(params: {
  dedupeKey: string
  notificationType:
    | 'CLINIC_CONSULTATION_ALERT'
    | 'CLINIC_CONFIDENTIAL_ALERT'
    | 'CLINIC_CONTACT_ALERT'
    | 'PATIENT_ACKNOWLEDGEMENT'
    | 'STAFF_INVITATION'
    | 'PASSWORD_RESET'
    | 'SECURITY_ACCOUNT_ALERT'
  recipientRole: 'CLINIC' | 'PATIENT' | 'STAFF'
  recipientEmail: string
  subject: string
  html: string
  text: string
  enquiryId?: string
  contactMessageId?: string
  maxAttempts?: number
}) {
  const { apiKeyConfigured, emailFrom } = getEmailConfigSummary()

  // Prevent duplicate sends cleanly via dedupeKey
  const existing = await prisma.emailNotificationLog.findUnique({
    where: { dedupeKey: params.dedupeKey },
  })
  if (existing && existing.status === 'SENT') {
    return { status: 'ALREADY_SENT', logId: existing.id }
  }

  const logRecord = existing
    ? existing
    : await prisma.emailNotificationLog.create({
        data: {
          notificationType: params.notificationType,
          recipientRole: params.recipientRole,
          recipientEmail: params.recipientEmail,
          subject: params.subject,
          status: 'PENDING',
          provider: testTransportOverride ? 'mock' : 'resend',
          dedupeKey: params.dedupeKey,
          enquiryId: params.enquiryId || null,
          contactMessageId: params.contactMessageId || null,
        },
      })

  const usingMock = Boolean(testTransportOverride)
  if (!usingMock && !apiKeyConfigured) {
    await prisma.emailNotificationLog.update({
      where: { id: logRecord.id },
      data: {
        status: 'SKIPPED_NOT_CONFIGURED',
        errorMessage: 'EMAIL_API_KEY not configured in environment.',
      },
    })
    return { status: 'SKIPPED_NOT_CONFIGURED', logId: logRecord.id }
  }

  if (!params.recipientEmail) {
    await prisma.emailNotificationLog.update({
      where: { id: logRecord.id },
      data: {
        status: 'FAILED',
        errorMessage: 'Missing recipient email address.',
      },
    })
    return { status: 'FAILED', logId: logRecord.id }
  }

  const transport = testTransportOverride || resendHttpTransport
  const maxAttempts = params.maxAttempts ?? 2
  let lastError = ''
  let attemptsMade = logRecord.attempts

  for (let i = 0; i < maxAttempts; i++) {
    attemptsMade++
    const result = await transport({
      to: params.recipientEmail,
      from: emailFrom,
      subject: params.subject,
      html: params.html,
      text: params.text,
    })

    if (result.ok) {
      await prisma.emailNotificationLog.update({
        where: { id: logRecord.id },
        data: {
          status: 'SENT',
          providerMessageId: result.id || null,
          attempts: attemptsMade,
          errorMessage: null,
          sentAt: new Date(),
        },
      })
      return { status: 'SENT', logId: logRecord.id }
    }

    lastError = result.error || 'Unknown email dispatch failure'
    if (!result.retryable) break
    await new Promise((r) => setTimeout(r, 150 * (i + 1)))
  }

  await prisma.emailNotificationLog.update({
    where: { id: logRecord.id },
    data: {
      status: 'FAILED',
      attempts: attemptsMade,
      errorMessage: lastError.slice(0, 500),
    },
  })
  return { status: 'FAILED', logId: logRecord.id, error: lastError }
}

export async function dispatchConsultationEmails(enquiry: {
  id: string
  referenceCode: string
  fullName: string
  email: string
  treatmentName: string
  consultationType: string
  preferredLanguage: string
  createdAt: Date
}) {
  const { clinicEmail, siteUrl } = getEmailConfigSummary()
  const adminUrl = `${siteUrl}/admin/enquiries/consultations?selected=${encodeURIComponent(enquiry.id)}`
  const submittedStr = enquiry.createdAt.toISOString()

  // 1. Clinic Notification (NO unnecessary sensitive medical details)
  const clinicBody = `
    <p>A new consultation request has been logged in the Dr. Matt Stefanelli Clinic CRM.</p>
    <table width="100%" cellpadding="6" style="border-collapse:collapse;background:#FAF8F5;border:1px solid #D9D0C3;margin:14px 0;">
      <tr><td style="color:#77766F;width:160px;">Reference:</td><td><strong>${escapeHtml(enquiry.referenceCode)}</strong></td></tr>
      <tr><td style="color:#77766F;">Patient Name:</td><td>${escapeHtml(enquiry.fullName)}</td></tr>
      <tr><td style="color:#77766F;">Requested Treatment:</td><td>${escapeHtml(enquiry.treatmentName)}</td></tr>
      <tr><td style="color:#77766F;">Format:</td><td>${escapeHtml(enquiry.consultationType === 'ONLINE_VIDEO' ? 'Online Video Consultation' : 'In-Person (Dubai)')}</td></tr>
      <tr><td style="color:#77766F;">Submitted (UTC):</td><td>${escapeHtml(submittedStr)}</td></tr>
    </table>
    <p><a href="${escapeHtml(adminUrl)}" style="display:inline-block;padding:10px 18px;background:#222522;color:#F4F0E8;text-decoration:none;font-size:12px;letter-spacing:1px;text-transform:uppercase;">Review in Secure Admin Portal</a></p>
  `
  const clinicText = `New Consultation Request (${enquiry.referenceCode})\nPatient: ${enquiry.fullName}\nTreatment: ${enquiry.treatmentName}\nSubmitted: ${submittedStr}\nReview safely at: ${adminUrl}`

  const clinicResult = await deliverWithDedupeAndRetry({
    dedupeKey: `clinic:consultation:${enquiry.id}`,
    notificationType: 'CLINIC_CONSULTATION_ALERT',
    recipientRole: 'CLINIC',
    recipientEmail: clinicEmail,
    subject: `[Consultation Enquiry] ${enquiry.referenceCode} — ${enquiry.treatmentName}`,
    html: wrapEmailTemplate('New Consultation Request Received', clinicBody, 'en'),
    text: clinicText,
    enquiryId: enquiry.id,
  })

  // 2. Patient Acknowledgement Email (EN / FR, clarifies not yet confirmed)
  const isFr = enquiry.preferredLanguage === 'fr'
  const ackSubject = isFr
    ? `Accusé de réception (${enquiry.referenceCode}) — Cabinet du Dr Matt Stefanelli`
    : `Enquiry Received (${enquiry.referenceCode}) — Dr. Matt Stefanelli Practice`
  const ackBody = isFr
    ? `<p>Bonjour ${escapeHtml(enquiry.fullName)},</p>
       <p>Merci d'avoir contacté le cabinet du Dr Matt Stefanelli à Dubaï. Votre demande de consultation concernant <strong>${escapeHtml(enquiry.treatmentName)}</strong> a bien été enregistrée (référence : <strong>${escapeHtml(enquiry.referenceCode)}</strong>).</p>
       <p>Notre équipe de coordination va étudier votre demande et reviendra vers vous concernant les prochaines étapes et les disponibilités. Veuillez noter qu'une demande en ligne ne constitue pas une confirmation définitive de rendez-vous.</p>`
    : `<p>Dear ${escapeHtml(enquiry.fullName)},</p>
       <p>Thank you for contacting Dr. Matt Stefanelli's practice. Your consultation enquiry for <strong>${escapeHtml(enquiry.treatmentName)}</strong> has been received successfully (reference: <strong>${escapeHtml(enquiry.referenceCode)}</strong>).</p>
       <p>Our clinic coordination team will review your request and contact you regarding the next steps and available consultation slots. Please note that a consultation is not confirmed until scheduled directly with our coordinator.</p>`
  const ackText = isFr
    ? `Bonjour ${enquiry.fullName}, merci d'avoir contacté le cabinet du Dr Matt Stefanelli. Votre demande (${enquiry.referenceCode}) a bien été reçue. Notre équipe vous recontactera pour la suite ; ce message ne confirme pas encore de créneau.`
    : `Dear ${enquiry.fullName}, thank you for contacting Dr. Matt Stefanelli's practice. Your enquiry (${enquiry.referenceCode}) has been received successfully. Our team will review your request and contact you regarding the next steps.`

  const patientResult = await deliverWithDedupeAndRetry({
    dedupeKey: `patient:ack:consultation:${enquiry.id}`,
    notificationType: 'PATIENT_ACKNOWLEDGEMENT',
    recipientRole: 'PATIENT',
    recipientEmail: enquiry.email,
    subject: ackSubject,
    html: wrapEmailTemplate(
      isFr ? 'Demande de Consultation Enregistrée' : 'Consultation Enquiry Received',
      ackBody,
      isFr ? 'fr' : 'en'
    ),
    text: ackText,
    enquiryId: enquiry.id,
  })

  return { clinicResult, patientResult }
}

export async function dispatchContactEmails(contact: {
  id: string
  referenceCode: string
  enquiryType: 'CONFIDENTIAL_QUERY' | 'GENERAL_CONTACT'
  fullName: string
  email: string
  subject: string
  createdAt: Date
}) {
  const { clinicEmail, siteUrl } = getEmailConfigSummary()
  const isConfidential = contact.enquiryType === 'CONFIDENTIAL_QUERY'
  const routeSegment = isConfidential ? 'confidential' : 'contact'
  const adminUrl = `${siteUrl}/admin/enquiries/${routeSegment}?selected=${encodeURIComponent(contact.id)}`

  // SECURITY: NEVER include the actual confidential message body in ordinary email notifications!
  const clinicBody = `
    <p>A new <strong>${isConfidential ? 'Confidential Query' : 'General Contact Message'}</strong> has been securely stored in the admin portal.</p>
    <table width="100%" cellpadding="6" style="border-collapse:collapse;background:#FAF8F5;border:1px solid #D9D0C3;margin:14px 0;">
      <tr><td style="color:#77766F;width:160px;">Reference:</td><td><strong>${escapeHtml(contact.referenceCode)}</strong></td></tr>
      <tr><td style="color:#77766F;">Sender:</td><td>${escapeHtml(contact.fullName)}</td></tr>
      <tr><td style="color:#77766F;">Classification:</td><td>${isConfidential ? 'Confidential Medical Query (Redacted from email)' : 'General Enquiry'}</td></tr>
      <tr><td style="color:#77766F;">Submitted (UTC):</td><td>${escapeHtml(contact.createdAt.toISOString())}</td></tr>
    </table>
    <p style="font-size:12px;color:#77766F;">For patient privacy protection, message contents are accessible only inside the authenticated dashboard.</p>
    <p><a href="${escapeHtml(adminUrl)}" style="display:inline-block;padding:10px 18px;background:#222522;color:#F4F0E8;text-decoration:none;font-size:12px;letter-spacing:1px;text-transform:uppercase;">Open Secure Message</a></p>
  `
  const clinicText = `New ${isConfidential ? 'Confidential Query' : 'General Message'} (${contact.referenceCode}) from ${contact.fullName}. For privacy, message content is omitted from email. Sign in safely to review: ${adminUrl}`

  const clinicResult = await deliverWithDedupeAndRetry({
    dedupeKey: `clinic:contact:${contact.id}`,
    notificationType: isConfidential ? 'CLINIC_CONFIDENTIAL_ALERT' : 'CLINIC_CONTACT_ALERT',
    recipientRole: 'CLINIC',
    recipientEmail: clinicEmail,
    subject: isConfidential
      ? `[Confidential Message Alert] ${contact.referenceCode}`
      : `[Contact Enquiry] ${contact.referenceCode}`,
    html: wrapEmailTemplate(
      isConfidential ? 'New Confidential Message Arrived' : 'New General Contact Message',
      clinicBody,
      'en'
    ),
    text: clinicText,
    contactMessageId: contact.id,
  })

  const ackBody = `
    <p>Dear ${escapeHtml(contact.fullName)},</p>
    <p>Thank you for contacting Dr. Matt Stefanelli's practice. Your enquiry (reference: <strong>${escapeHtml(contact.referenceCode)}</strong>) has been received securely by our team.</p>
    <p>Our coordinator or clinician will review your message and respond regarding the next steps. Please note that no appointment is confirmed until scheduled directly with our clinic.</p>
  `
  const ackText = `Dear ${contact.fullName}, thank you for contacting Dr. Matt Stefanelli's practice. Your enquiry (${contact.referenceCode}) has been received successfully. Our team will review your request and contact you regarding the next steps.`

  const patientResult = await deliverWithDedupeAndRetry({
    dedupeKey: `patient:ack:contact:${contact.id}`,
    notificationType: 'PATIENT_ACKNOWLEDGEMENT',
    recipientRole: 'PATIENT',
    recipientEmail: contact.email,
    subject: `Enquiry Received (${contact.referenceCode}) — Dr. Matt Stefanelli Practice`,
    html: wrapEmailTemplate('Your Enquiry Has Been Received', ackBody, 'en'),
    text: ackText,
    contactMessageId: contact.id,
  })

  return { clinicResult, patientResult }
}

export async function retryEmailLogById(logId: string) {
  const existing = await prisma.emailNotificationLog.findUnique({ where: { id: logId } })
  if (!existing) return { error: 'Notification log not found' }
  if (existing.status === 'SENT') return { status: 'ALREADY_SENT', logId }

  // Rebuild minimal safe notification copy without leaking confidential body
  let subject = existing.subject
  let html = `<p>Retried notification for reference record.</p>`
  let text = `Retried notification for clinic coordination.`

  if (existing.enquiryId) {
    const enq = await prisma.appointmentEnquiry.findUnique({ where: { id: existing.enquiryId } })
    if (enq && existing.notificationType === 'CLINIC_CONSULTATION_ALERT') {
      const { siteUrl } = getEmailConfigSummary()
      const adminUrl = `${siteUrl}/admin/enquiries/consultations?selected=${encodeURIComponent(enq.id)}`
      html = wrapEmailTemplate(
        'Consultation Request Reminder',
        `<p>Reference: <strong>${escapeHtml(enq.referenceCode || enq.id)}</strong> — ${escapeHtml(enq.fullName)} (${escapeHtml(enq.treatmentName)})</p><p><a href="${escapeHtml(adminUrl)}">Review in Admin Portal</a></p>`,
        'en'
      )
      text = `Consultation Enquiry ${enq.referenceCode || enq.id} for ${enq.fullName}. View: ${adminUrl}`
    } else if (enq && existing.notificationType === 'PATIENT_ACKNOWLEDGEMENT') {
      html = wrapEmailTemplate(
        'Consultation Enquiry Received',
        `<p>Dear ${escapeHtml(enq.fullName)}, thank you for contacting Dr. Matt Stefanelli's practice. Your enquiry (${escapeHtml(enq.referenceCode || enq.id)}) has been received successfully.</p>`,
        'en'
      )
      text = `Dear ${enq.fullName}, thank you for contacting Dr. Matt Stefanelli's practice. Your enquiry has been received successfully.`
    }
  } else if (existing.contactMessageId) {
    const msg = await prisma.contactMessage.findUnique({ where: { id: existing.contactMessageId } })
    if (msg && existing.recipientRole === 'CLINIC') {
      const { siteUrl } = getEmailConfigSummary()
      const adminUrl = `${siteUrl}/admin/enquiries/confidential?selected=${encodeURIComponent(msg.id)}`
      html = wrapEmailTemplate(
        'Confidential Enquiry Notification',
        `<p>A confidential enquiry (${escapeHtml(msg.referenceCode || msg.id)}) from ${escapeHtml(msg.fullName)} is waiting in the admin portal.</p><p><a href="${escapeHtml(adminUrl)}">Open Secure Message</a></p>`,
        'en'
      )
      text = `Enquiry ${msg.referenceCode || msg.id} from ${msg.fullName} waiting in portal: ${adminUrl}`
    } else if (msg && existing.recipientRole === 'PATIENT') {
      html = wrapEmailTemplate(
        'Enquiry Received',
        `<p>Dear ${escapeHtml(msg.fullName)}, thank you for contacting Dr. Matt Stefanelli's practice. Your enquiry has been received successfully.</p>`,
        'en'
      )
      text = `Dear ${msg.fullName}, thank you for contacting Dr. Matt Stefanelli's practice. Your enquiry has been received successfully.`
    }
  }

  return deliverWithDedupeAndRetry({
    dedupeKey: existing.dedupeKey,
    notificationType: existing.notificationType as
      | 'CLINIC_CONSULTATION_ALERT'
      | 'CLINIC_CONFIDENTIAL_ALERT'
      | 'CLINIC_CONTACT_ALERT'
      | 'PATIENT_ACKNOWLEDGEMENT',
    recipientRole: existing.recipientRole as 'CLINIC' | 'PATIENT',
    recipientEmail: existing.recipientEmail,
    subject,
    html,
    text,
    enquiryId: existing.enquiryId || undefined,
    contactMessageId: existing.contactMessageId || undefined,
    maxAttempts: 2,
  })
}

export async function dispatchStaffInviteEmail(params: {
  recipientName: string
  recipientEmail: string
  role: string
  inviteToken: string
  expiresAt: Date
}) {
  const { siteUrl } = getEmailConfigSummary()
  const activateUrl = `${siteUrl}/admin/accept-invite?token=${encodeURIComponent(params.inviteToken)}`
  const expiryStr = params.expiresAt.toUTCString()
  const dedupeSuffix = hashOneTimeToken(params.inviteToken).slice(0, 24)

  const body = `
    <p>Hello ${escapeHtml(params.recipientName)},</p>
    <p>An authorized clinic administrator has provisioned a staff invitation for you on the <strong>Dr. Matt Stefanelli Clinic CRM Portal</strong> with the assigned role <strong>${escapeHtml(params.role)}</strong>.</p>
    <p>To protect clinic and patient data security, no password has been created on your behalf. Please open the private activation link below to set your own password and activate your account before <strong>${escapeHtml(expiryStr)}</strong>:</p>
    <p style="margin:20px 0;"><a href="${escapeHtml(activateUrl)}" style="display:inline-block;padding:12px 20px;background:#222522;color:#F4F0E8;text-decoration:none;font-size:12px;letter-spacing:1px;text-transform:uppercase;">Set Password &amp; Activate Account</a></p>
    <p style="font-size:12px;color:#77766F;">This link is strictly single-use and expires automatically. If you did not expect this invitation, please disregard this email or inform the Clinic Super Admin.</p>
  `
  const text = `Hello ${params.recipientName}, you have been invited (${params.role}) to the Dr. Matt Stefanelli Clinic CRM Portal. Set your password once via: ${activateUrl} (expires ${expiryStr}).`

  return deliverWithDedupeAndRetry({
    dedupeKey: `staff:invite:${dedupeSuffix}`,
    notificationType: 'STAFF_INVITATION',
    recipientRole: 'STAFF',
    recipientEmail: params.recipientEmail,
    subject: 'Staff Portal Invitation — Dr. Matt Stefanelli Clinic',
    html: wrapEmailTemplate('Activate Your Clinic Staff Account', body, 'en'),
    text,
  })
}

export async function dispatchPasswordResetEmail(params: {
  recipientName: string
  recipientEmail: string
  resetToken: string
  expiresAt: Date
  isRecovery?: boolean
}) {
  const { siteUrl } = getEmailConfigSummary()
  const resetUrl = `${siteUrl}/admin/reset-password?token=${encodeURIComponent(params.resetToken)}`
  const expiryStr = params.expiresAt.toUTCString()
  const dedupeSuffix = hashOneTimeToken(params.resetToken).slice(0, 24)

  const body = `
    <p>Hello ${escapeHtml(params.recipientName)},</p>
    <p>${
      params.isRecovery
        ? 'An authorized Super Admin recovery token has been issued for your clinic account.'
        : 'A password reset request was received for your Dr. Matt Stefanelli Clinic CRM account.'
    }</p>
    <p>Use the single-use link below to establish a new password before <strong>${escapeHtml(expiryStr)}</strong>. Completing this reset will immediately revoke all active portal sessions:</p>
    <p style="margin:20px 0;"><a href="${escapeHtml(resetUrl)}" style="display:inline-block;padding:12px 20px;background:#222522;color:#F4F0E8;text-decoration:none;font-size:12px;letter-spacing:1px;text-transform:uppercase;">Reset Portal Password</a></p>
    <p style="font-size:12px;color:#77766F;">If you did not request a password reset, no changes have been made to your password yet, and you may safely ignore this message.</p>
  `
  const text = `Hello ${params.recipientName}, use this single-use link to reset your Dr. Matt Stefanelli Clinic CRM password before ${expiryStr}: ${resetUrl}`

  return deliverWithDedupeAndRetry({
    dedupeKey: `staff:pwreset:${dedupeSuffix}`,
    notificationType: 'PASSWORD_RESET',
    recipientRole: 'STAFF',
    recipientEmail: params.recipientEmail,
    subject: params.isRecovery
      ? 'Super Admin Account Recovery Link — Dr. Matt Stefanelli Clinic'
      : 'Password Reset Request — Dr. Matt Stefanelli Clinic',
    html: wrapEmailTemplate(
      params.isRecovery ? 'Super Admin Account Recovery' : 'Clinic Portal Password Reset',
      body,
      'en'
    ),
    text,
  })
}

export async function dispatchSecurityAccountAlert(params: {
  recipientName: string
  recipientEmail: string
  eventType:
    | 'ACCOUNT_ACTIVATED'
    | 'PASSWORD_CHANGED'
    | 'SUPER_ADMIN_INITIALIZED'
    | 'RECOVERY_COMPLETED'
  summaryText: string
  dedupeId: string
}) {
  const { clinicEmail } = getEmailConfigSummary()
  const target = params.recipientEmail || clinicEmail
  if (!target) return { status: 'FAILED', error: 'No recipient configured' }

  const titleMap: Record<typeof params.eventType, string> = {
    ACCOUNT_ACTIVATED: 'Clinic Staff Account Activated',
    PASSWORD_CHANGED: 'Clinic Portal Password Updated',
    SUPER_ADMIN_INITIALIZED: 'Initial Super Admin Setup Completed',
    RECOVERY_COMPLETED: 'Super Admin Recovery Completed',
  }

  const body = `
    <p>Hello ${escapeHtml(params.recipientName)},</p>
    <p>${escapeHtml(params.summaryText)}</p>
    <p style="font-size:12px;color:#77766F;">Timestamp (UTC): ${escapeHtml(new Date().toISOString())}. If you do not recognize this security event, contact your Clinic Super Admin immediately.</p>
  `

  return deliverWithDedupeAndRetry({
    dedupeKey: `security:${params.eventType}:${params.dedupeId}`,
    notificationType: 'SECURITY_ACCOUNT_ALERT',
    recipientRole: 'STAFF',
    recipientEmail: target,
    subject: `[Security Notice] ${titleMap[params.eventType]} — Dr. Matt Stefanelli Clinic`,
    html: wrapEmailTemplate(titleMap[params.eventType], body, 'en'),
    text: `${titleMap[params.eventType]}: ${params.summaryText}`,
  })
}
