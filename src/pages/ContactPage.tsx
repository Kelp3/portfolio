import { useSearchParams } from 'react-router-dom';
import { ContactSection } from '../components/ContactSection';
import { NETIUM_BRAND } from '../data/netiumData';
import { usePageMeta } from '../utils/seo';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialSubject = searchParams.get('subject') || '';

  usePageMeta({
    title: 'Contact Us — Netium Technologies Limited',
    description: `Contact ${NETIUM_BRAND.contact.company} at ${NETIUM_BRAND.contact.email} or ${NETIUM_BRAND.contact.phone} for cybersecurity and cloud advisory inquiries.`,
    path: '/contact',
  });

  return (
    <main className="bg-[#030712]">
      <ContactSection initialSubject={initialSubject} />
    </main>
  );
}
