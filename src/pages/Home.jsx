import { Helmet } from '../components/ui/Helmet';
import Hero from '../components/home/Hero';
import FeaturedProperties from '../components/home/FeaturedProperties';
import FeaturedLocations from '../components/home/FeaturedLocations';
import Stats from '../components/home/Stats';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Testimonials from '../components/home/Testimonials';
import Agents from '../components/home/Agents';
import NewsletterCTA from '../components/home/NewsletterCTA';

export default function Home() {
  return (
    <>
      <Helmet
        title="Meridian Estates | Luxury Real Estate Brokerage"
        description="A boutique real estate brokerage representing exceptional homes, penthouses, and estates across the country. Discover our curated portfolio today."
      />
      <Hero />
      <FeaturedProperties />
      <FeaturedLocations />
      <Stats />
      <WhyChooseUs />
      <Testimonials />
      <Agents />
      <NewsletterCTA />
    </>
  );
}
