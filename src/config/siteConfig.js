// Central configurable site details for B.S.R. Engineering Works.
// Update phone, WhatsApp number, email, and address here with verified contact details.
export const SITE_CONFIG = {
  companyName: 'B.S.R. ENGINEERING WORKS',
  locationShort: 'BHIWADI, INDIA',
  tagline:
    'Precision CNC machining, engineering solutions, and industrial job-work services based in Bhiwadi, Rajasthan, India.',
  addressFull:
    'RIICO Industrial Area, Bhiwadi, District Alwar, Rajasthan 301019, India',
  addressShort: 'RIICO Industrial Area, Bhiwadi, Rajasthan 301019, India',
  // Placeholder phone number (update with actual number)
  phoneDisplay: '+91 98XXX XXXXX (Editable)',
  phoneFooter: '+91 98XXX XXXXX',
  // Configurable digits-only WhatsApp number in international format (no '+' or spaces)
  whatsappNumber: '919800000000',
  whatsappDefaultMessage:
    'Hello B.S.R. Engineering Works, I would like to enquire about CNC machining and engineering job-work services.',
  // Placeholder email address (update with actual email)
  email: 'enquiry@bsrengineeringworks.in',
  emailDisplay: 'enquiry@bsrengineeringworks.in (Editable)',
  services: [
    'CNC Machining',
    'Precision Job Work',
    'Engineering Solutions',
    'Custom Components',
  ],
};

export function getWhatsAppUrl(message) {
  const text = encodeURIComponent(message || SITE_CONFIG.whatsappDefaultMessage);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}
