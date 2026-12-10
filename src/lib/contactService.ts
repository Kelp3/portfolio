import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import { CONTACT_LIMITS, ContactMessageItem, ContactStatus } from '../types/contact';
import { db, handleFirestoreError, OperationType } from './firebase';

function trimTo(value: string, max: number): string {
  return value.trim().slice(0, max);
}

export async function submitContactMessage(input: {
  senderName: string;
  senderEmail: string;
  subject: string;
  message: string;
}): Promise<void> {
  const id = `msg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const path = `contactMessages/${id}`;
  try {
    await setDoc(doc(db, 'contactMessages', id), {
      senderName: trimTo(input.senderName, CONTACT_LIMITS.NAME_MAX),
      senderEmail: trimTo(input.senderEmail, CONTACT_LIMITS.EMAIL_MAX),
      subject: trimTo(input.subject, CONTACT_LIMITS.SUBJECT_MAX),
      message: trimTo(input.message, CONTACT_LIMITS.MESSAGE_MAX),
      status: 'unread',
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchContactMessages(): Promise<ContactMessageItem[]> {
  const path = 'contactMessages';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      const ts = data.createdAt instanceof Timestamp ? data.createdAt.toDate().toISOString() : '';
      return {
        id: d.id,
        senderName: data.senderName || '',
        senderEmail: data.senderEmail || '',
        subject: data.subject || '',
        message: data.message || '',
        status: (data.status as ContactStatus) || 'unread',
        createdAtIso: ts,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateContactMessageStatus(id: string, status: ContactStatus): Promise<void> {
  const path = `contactMessages/${id}`;
  try {
    await updateDoc(doc(db, 'contactMessages', id), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteContactMessage(id: string): Promise<void> {
  const path = `contactMessages/${id}`;
  try {
    await deleteDoc(doc(db, 'contactMessages', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
