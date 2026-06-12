import Hero from '../components/Hero';
import ServicesPreview from '../components/ServicesPreview';
import ImageStrip from '../components/ImageStrip';
import TestimonialsPreview from '../components/TestimonialsPreview';
import CTABanner from '../components/CTABanner';

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <ImageStrip />
      <TestimonialsPreview />
      <CTABanner />
    </>
  );
}
