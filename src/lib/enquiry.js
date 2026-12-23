import { isConfirmed, PLACEHOLDERS } from '../content/site'

/**
 * Enquiry handler placeholder.
 *
 * TODO: Connect to a confirmed form submission service (e.g. Formspree,
 * Web3Forms, or client API endpoint). Verify recipients, auto-replies and
 * UK GDPR retention with the client, and test with an internal inbox first.
 *
 * Until configured, this MUST NOT transmit form data over the network.
 */
export function buildEnquiryMailto(data = {}) {
  const recipient = isConfirmed(PLACEHOLDERS.email) ? PLACEHOLDERS.email : ''
  const subjectParts = ['ZEMS Enquiry']
  if (data.service) subjectParts.push(data.service)
  if (data.vessel) subjectParts.push(data.vessel)

  const lines = [
    `Name: ${data.name || ''}`,
    `Company: ${data.company || ''}`,
    `Email: ${data.email || ''}`,
    `Phone / WhatsApp: ${data.phone || ''}`,
    `Service required: ${data.service || ''}`,
    `Vessel name / IMO: ${data.vessel || 'Not provided'}`,
    `Port / location: ${data.port || 'Not provided'}`,
    `Required date: ${data.requiredDate || 'Not provided'}`,
    '',
    'Details:',
    data.details || '',
  ]

  const subject = encodeURIComponent(subjectParts.join(' — '))
  const body = encodeURIComponent(lines.join('\n'))
  return `mailto:${recipient}?subject=${subject}&body=${body}`
}

export async function submitEnquiry(data) {
  // Honeypot guard
  if (data.website) {
    return { ok: true, mode: 'ignored' }
  }

  return {
    ok: true,
    mode: 'mailto',
    mailtoUrl: buildEnquiryMailto(data),
  }
}
