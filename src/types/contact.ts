export type ContactStatus = 'unread' | 'read' | 'replied' | 'archived';

export interface ContactMessageItem {
  id: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  message: string;
  status: ContactStatus;
  createdAtIso: string;
}

/**
 * Validation constants synchronized with firestore.rules
 */
export const CONTACT_LIMITS = {
  EMAIL_PATTERN: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  NAME_MIN: 2,
  NAME_MAX: 100,
  EMAIL_MAX: 150,
  SUBJECT_MIN: 2,
  SUBJECT_MAX: 160,
  MESSAGE_MIN: 10,
  MESSAGE_MAX: 4000,
} as const;
