import { ContactSection } from '../components/ContactSection';
import { usePortfolio } from '../context/PortfolioContext';
import { usePageMeta } from '../utils/seo';

export function ContactPage() {
  const { profile } = usePortfolio();

  usePageMeta({
    title: `Contact — ${profile.fullName}`,
    description:
      'Get in touch with Gideon Katwa regarding software engineering roles, web development projects, or technical collaborations.',
    path: '/contact',
  });

  return (
    <main className="py-10 sm:py-14">
      <ContactSection />
    </main>
  );
}
