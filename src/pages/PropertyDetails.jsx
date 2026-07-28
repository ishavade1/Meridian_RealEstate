import { useParams, Link, Navigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { BedDouble, Bath, Ruler, MapPin, Calendar, ChevronRight } from 'lucide-react';
import { Helmet } from '../components/ui/Helmet';
import { getPropertyById, properties } from '../data/properties';
import { getAgentById } from '../data/agents';
import { formatPrice } from '../utils/format';
import { FavoriteButton, Badge } from '../components/ui/Misc';
import FadeUp from '../components/ui/FadeUp';
import Gallery from '../components/property-details/Gallery';
import Amenities from '../components/property-details/Amenities';
import FloorPlan from '../components/property-details/FloorPlan';
import MapPlaceholder from '../components/property-details/MapPlaceholder';
import MortgageCalculator from '../components/property-details/MortgageCalculator';
import AgentCard from '../components/property-details/AgentCard';
import StickyContactCTA from '../components/property-details/StickyContactCTA';
import PropertyCard from '../components/properties/PropertyCard';
import SectionHeading from '../components/ui/SectionHeading';

export default function PropertyDetails() {
  const { id } = useParams();
  const property = getPropertyById(id);

  if (!property) return <Navigate to="/404" replace />;

  const agent = getAgentById(property.agentId);
  const related = properties
    .filter((p) => p.id !== property.id && (p.city === property.city || p.type === property.type))
    .slice(0, 6);

  return (
    <>
      <Helmet
        title={`${property.title} | Meridian Estates`}
        description={property.description.slice(0, 155)}
      />
      <div className="pt-28 pb-28 px-5 sm:px-8 max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-secondary dark:text-slate-400 mb-6">
          <Link to="/" className="hover:text-gold">Home</Link>
          <ChevronRight size={12} />
          <Link to="/properties" className="hover:text-gold">Properties</Link>
          <ChevronRight size={12} />
          <span className="text-primary dark:text-white">{property.title}</span>
        </nav>

        <FadeUp className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Badge className={property.status === 'For Sale' ? 'bg-primary' : 'bg-gold text-primary'}>
                {property.status}
              </Badge>
              <Badge className="bg-secondary/80">{property.type}</Badge>
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl font-semibold text-primary dark:text-white">
              {property.title}
            </h1>
            <p className="flex items-center gap-1.5 text-secondary dark:text-slate-400 mt-2">
              <MapPin size={15} className="text-gold" /> {property.address}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="font-heading text-3xl font-bold text-gold">
              {formatPrice(property.price, property.priceUnit)}
            </span>
            <FavoriteButton id={property.id} className="!bg-card dark:!bg-dark-card shadow-soft" />
          </div>
        </FadeUp>

        <FadeUp delay={0.1}>
          <Gallery images={property.images} title={property.title} />
        </FadeUp>

        <div className="grid lg:grid-cols-[1fr_360px] gap-12 mt-14">
          <div className="space-y-14">
            {/* Key facts */}
            <FadeUp>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { icon: BedDouble, label: 'Bedrooms', value: property.beds },
                  { icon: Bath, label: 'Bathrooms', value: property.baths },
                  { icon: Ruler, label: 'Area', value: `${property.area.toLocaleString()} sqft` },
                  { icon: Calendar, label: 'Year Built', value: property.yearBuilt },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="rounded-xl bg-card dark:bg-dark-card shadow-soft p-4 text-center">
                    <Icon size={20} className="text-gold mx-auto mb-2" />
                    <p className="font-heading text-lg font-semibold text-primary dark:text-white">{value}</p>
                    <p className="text-xs text-secondary dark:text-slate-400">{label}</p>
                  </div>
                ))}
              </div>
            </FadeUp>

            <FadeUp>
              <h2 className="font-heading text-2xl font-semibold text-primary dark:text-white mb-4">Overview</h2>
              <p className="text-secondary dark:text-slate-400 leading-relaxed">{property.description}</p>
            </FadeUp>

            <FadeUp><Amenities amenities={property.amenities} /></FadeUp>

            <FadeUp><FloorPlan /></FadeUp>

            <FadeUp>
              <h2 className="font-heading text-2xl font-semibold text-primary dark:text-white mb-6">Location</h2>
              <MapPlaceholder address={property.address} lat={property.lat} lng={property.lng} />
            </FadeUp>

            <FadeUp><MortgageCalculator price={property.price} /></FadeUp>
          </div>

          <div className="space-y-6 lg:sticky lg:top-28 self-start">
            <AgentCard agent={agent} />
          </div>
        </div>

        {/* Related properties */}
        {related.length > 0 && (
          <div className="mt-24">
            <SectionHeading
              align="left"
              eyebrow="You May Also Like"
              title="Related Properties"
              description="More homes matching this location or property type."
            />
            <Swiper
              modules={[Navigation, A11y]}
              spaceBetween={24}
              slidesPerView={1.05}
              navigation
              breakpoints={{
                640: { slidesPerView: 1.6 },
                900: { slidesPerView: 2.3 },
                1280: { slidesPerView: 3 },
              }}
              className="!pb-4"
            >
              {related.map((p, i) => (
                <SwiperSlide key={p.id}>
                  <PropertyCard property={p} index={i} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        )}
      </div>

      <StickyContactCTA property={property} agent={agent} />
    </>
  );
}
