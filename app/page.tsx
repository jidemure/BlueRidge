import BrisaReplicaPage from '@/components/brisa/BrisaReplicaPage';
import { buildFaqJsonLd } from '@/lib/site-data';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const faqJsonLd = buildFaqJsonLd();
  const googleMapsApiKey =
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ||
    process.env.VITE_GOOGLE_MAPS_API_KEY ||
    '';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <BrisaReplicaPage googleMapsApiKey={googleMapsApiKey} />
    </>
  );
}
