import contactsConfig from '../config/contacts.json';

export interface ContactInfo {
  phone: string;
  email: string;
  whatsapp?: string;
}

export const CONTACT_INFO = contactsConfig;

export const formatPhoneForCall = (phone: string): string => {
  if (!phone || phone.trim() === '') {
    return '#';
  }
  return `tel:${phone.replace(/\s/g, '')}`;
};

export const formatPhoneForWhatsApp = (phone: string): string => {
  if (!phone || phone.trim() === '') {
    return '#';
  }
  return `https://wa.me/${phone.replace(/[\s+]/g, '')}`;
};

export const formatEmailLink = (email: string, subject: string): string => {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
};