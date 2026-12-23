import { PLACEHOLDERS } from './site'

export const CONTACT_CONTENT = {
  eyebrow: 'CONTACT & ENQUIRIES',
  title: 'Request a surveyor.',
  intro:
    'Share the vessel, port or remote remit, and required timing. Enquiries are handled directly by the ZEMS team.',
  urgentBox: {
    label: 'URGENT CASUALTY OR DAMAGE',
    text: `Call ${PLACEHOLDERS.emergencyPhone}`,
    note: 'Direct line placeholder — to be confirmed by client.',
  },
  office: {
    label: 'HEADQUARTERS',
    address: PLACEHOLDERS.headquartersAddress,
    email: PLACEHOLDERS.email,
    phone: PLACEHOLDERS.phone,
    whatsapp: PLACEHOLDERS.whatsapp,
    responseNote: `Enquiries answered within ${PLACEHOLDERS.responseHours} hours`,
  },
  privacyNote:
    'Information submitted through this form is used solely to review and respond to your marine consultancy enquiry in accordance with UK GDPR. Until a submission service is configured, submitting prepares a prefilled email in your mail client and transmits no data automatically.',
}
