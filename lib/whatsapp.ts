// WhatsApp Concierge Integration Utility
// Base international number from research: +971 52 210 0080
export const CLINIC_WHATSAPP_NUMBER = '971522100080'

export interface WhatsAppContext {
  procedureName?: string
  categoryName?: string
  consultationType?: 'In-Person Dubai' | 'Online Video'
  language?: 'en' | 'fr'
}

export function buildWhatsAppUrl(context: WhatsAppContext = {}): string {
  const { procedureName, consultationType, language = 'en' } = context

  let message = ''
  if (language === 'fr') {
    if (procedureName) {
      message = `Bonjour Dr. Stefanelli, je souhaite me renseigner concernant ${procedureName} à Dubaï.`
    } else {
      message = 'Bonjour, je souhaite contacter la conciergerie médicale du Dr. Matt Stefanelli pour une consultation à Dubaï.'
    }
    if (consultationType) {
      message += ` (Modalité souhaitée : ${consultationType})`
    }
  } else {
    if (procedureName) {
      message = `Hello Dr. Stefanelli, I would like to enquire about ${procedureName} in Dubai.`
    } else {
      message = 'Hello, I would like to contact the medical concierge for Dr. Matt Stefanelli regarding a consultation in Dubai.'
    }
    if (consultationType) {
      message += ` (Preferred format: ${consultationType})`
    }
  }

  const encodedMessage = encodeURIComponent(message)
  return `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodedMessage}`
}
