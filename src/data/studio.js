/**
 * Studio contact & profile configuration.
 * Sample studio details are prefilled for Ahmedabad; update with exact live details if needed before deployment.
 */
export const STUDIO_INFO = {
  name: 'CASA Interior Studio',
  phone: '+91 98250 48120',
  whatsappNumber: '919825048120',
  email: 'studio@casainteriorstudio.in',
  address: '402 Atelier House, Sindhu Bhavan Road, Bodakdev, Ahmedabad 380054',
  instagramHandle: '@casainteriorstudio',
  instagramUrl: 'https://www.instagram.com/casainteriorstudio/',
  instagramCommunityLine: '25K+ community on Instagram',
  founderName: 'Kunal Parikh',
  founderInitials: 'KP',
};

export function buildWhatsAppUrl(
  message = 'Hello CASA Interior Studio, I would like to inquire about an interior design project.'
) {
  const digitsOnly = STUDIO_INFO.whatsappNumber.replace(/[^\d]/g, '');
  const recipient = digitsOnly || STUDIO_INFO.whatsappNumber;
  return `https://wa.me/${encodeURIComponent(recipient)}?text=${encodeURIComponent(message)}`;
}
