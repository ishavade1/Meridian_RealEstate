import { Helmet } from '../components/ui/Helmet';
import FadeUp from '../components/ui/FadeUp';
import SectionHeading from '../components/ui/SectionHeading';
import ContactForm from '../components/contact/ContactForm';
import OfficeInfo from '../components/contact/OfficeInfo';
import FAQAccordion from '../components/contact/FAQAccordion';
import MapPlaceholder from '../components/property-details/MapPlaceholder';

export default function Contact() {
  return (
    <>
      <Helmet
        title="Contact Us | Meridian Estates"
        description="Get in touch with Meridian Estates. Schedule a consultation, ask a question, or visit our Manhattan headquarters."
      />
      <section className="pt-32 pb-10 px-5 sm:px-8 max-w-7xl mx-auto text-center">
        <FadeUp>
          <span className="text-gold text-xs font-semibold tracking-[0.2em] uppercase">Get In Touch</span>
          <h1 className="font-heading text-4xl sm:text-5xl font-semibold text-primary dark:text-white mt-4">
            Let's Talk About Your Next Move
          </h1>
          <p className="text-secondary dark:text-slate-400 max-w-xl mx-auto mt-4 leading-relaxed">
            Whether you're buying, selling, or just exploring, our team is here to help.
            Reach out and we'll respond within one business day.
          </p>
        </FadeUp>
      </section>

      <section className="px-5 sm:px-8 py-16 max-w-7xl mx-auto grid lg:grid-cols-[1fr_380px] gap-12">
        <FadeUp className="rounded-2xl bg-card dark:bg-dark-card shadow-soft p-6 sm:p-10">
          <h2 className="font-heading text-2xl font-semibold text-primary dark:text-white mb-6">
            Send Us a Message
          </h2>
          <ContactForm />
        </FadeUp>
        <FadeUp delay={0.1}>
          <OfficeInfo />
        </FadeUp>
      </section>

      <section className="px-5 sm:px-8 pb-16 max-w-7xl mx-auto">
        <FadeUp>
          <MapPlaceholder
            address="488 Madison Avenue, Suite 1900, New York, NY 10022"
            lat={40.7614}
            lng={-73.9718}
            height="h-96"
          />
        </FadeUp>
      </section>

      <section className="px-5 sm:px-8 py-16 max-w-3xl mx-auto">
        <SectionHeading
          eyebrow="Questions"
          title="Frequently Asked Questions"
          description="Answers to what we hear most often from buyers, sellers, and renters."
        />
        <FadeUp>
          <FAQAccordion />
        </FadeUp>
      </section>
    </>
  );
}
