import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { Quote } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { StarRating } from '../ui/Misc';
import { testimonials } from '../../data/content';

export default function Testimonials({ dark = true }) {
  return (
    <section
      className={`py-24 px-5 sm:px-8 ${dark ? 'bg-primary dark:bg-[#070b16]' : ''}`}
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          eyebrow="Client Stories"
          title={<span id="testimonials-heading">What Our Clients Say</span>}
          description="Real experiences from buyers, sellers, and renters we've had the privilege to serve."
          light={dark}
        />

        <Swiper
          modules={[Autoplay, Pagination]}
          slidesPerView={1}
          spaceBetween={30}
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          className="!pb-14"
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.id}>
              <figure
                className={`text-center max-w-2xl mx-auto px-4 ${dark ? 'text-white' : 'text-primary dark:text-white'}`}
              >
                <Quote className="mx-auto text-gold mb-6" size={32} aria-hidden="true" />
                <blockquote>
                  <p className="font-heading text-xl sm:text-2xl leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </blockquote>
                <figcaption className="mt-8 flex flex-col items-center gap-3">
                  <img
                    src={t.photo}
                    alt=""
                    loading="lazy"
                    className="w-14 h-14 rounded-full object-cover border-2 border-gold"
                  />
                  <div>
                    <p className="font-semibold">{t.name}</p>
                    <p className={`text-sm ${dark ? 'text-white/60' : 'text-secondary dark:text-slate-400'}`}>
                      {t.role}
                    </p>
                  </div>
                  <StarRating rating={t.rating} />
                </figcaption>
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
