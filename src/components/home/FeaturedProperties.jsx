import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import SectionHeading from '../ui/SectionHeading';
import PropertyCard from '../properties/PropertyCard';
import { properties } from '../../data/properties';
import Button from '../ui/Button';
import { Link } from 'react-router-dom';

export default function FeaturedProperties() {
  const featured = properties.filter((p) => p.featured);

  return (
    <section id="featured-properties" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto" aria-labelledby="featured-heading">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
        <SectionHeading
          align="left"
          eyebrow="Curated Selection"
          title={<span id="featured-heading">Featured Properties</span>}
          description="A hand-picked collection of our most exceptional current listings, refreshed weekly."
        />
        <div className="mb-14 shrink-0">
          <Button as={Link} to="/properties" variant="outline">
            View All Properties
          </Button>
        </div>
      </div>

      <Swiper
        modules={[Navigation, Pagination, A11y]}
        spaceBetween={24}
        slidesPerView={1.05}
        navigation
        pagination={{ clickable: true }}
        a11y={{ enabled: true }}
        breakpoints={{
          640: { slidesPerView: 1.6 },
          900: { slidesPerView: 2.3 },
          1280: { slidesPerView: 3 },
        }}
        className="!pb-14"
      >
        {featured.map((property, i) => (
          <SwiperSlide key={property.id}>
            <PropertyCard property={property} index={i} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
