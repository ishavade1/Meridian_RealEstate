import { Helmet } from '../components/ui/Helmet';
import StoryHero from '../components/about/StoryHero';
import MissionValues from '../components/about/MissionValues';
import Timeline from '../components/about/Timeline';
import Agents from '../components/home/Agents';
import Stats from '../components/home/Stats';
import Awards from '../components/about/Awards';
import Testimonials from '../components/home/Testimonials';
import CTASection from '../components/ui/CTASection';

export default function About() {
  return (
    <>
      <Helmet
        title="About Us | Meridian Estates"
        description="Learn about Meridian Estates — our story, mission, values, and the team behind eighteen years of boutique real estate service."
      />
      <StoryHero />
      <MissionValues />
      <Stats />
      <Timeline />
      <Agents />
      <Awards />
      <Testimonials dark={false} />
      <CTASection />
    </>
  );
}
