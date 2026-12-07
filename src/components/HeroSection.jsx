import { useRef } from 'react';
import { motion } from 'framer-motion';
import { FiStar, FiPlay } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { getBackdropUrl, getImageUrl } from '../services/tmdb';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import './HeroSwiper.css';

export default function HeroSection({ movies }) {
  const navigate = useNavigate();
  const swiperRef = useRef(null);

  if (!movies || movies.length === 0) return null;

  const heroMovies = movies.slice(0, 8);
  const displayTitle = (m) => m.title || m.name;
  const isTv = (m) => m.media_type === 'tv' || (!m.title && m.name);
  const getRoute = (m) => `${isTv(m) ? '/tv/' : '/movie/'}${m.id}`;

  return (
    <div className="hero-wrapper" style={{
      position: 'relative', width: '100%',
      marginBottom: '2.25rem', paddingTop: '2.25rem', paddingBottom: '2rem',
      borderRadius: '20px',
      overflow: 'hidden',
      background: 'linear-gradient(180deg, rgba(5,5,5,0.25) 0%, rgba(5,5,5,0.95) 100%)'
    }}>
      {/* Background blur from active slide */}
      {heroMovies[0] && (
        <div style={{
          position: 'absolute', inset: 0, zIndex: 0,
          backgroundImage: `url(${getBackdropUrl(heroMovies[0].backdrop_path, 'w300')})`,
          backgroundSize: 'cover', backgroundPosition: 'center',
          filter: 'blur(40px) brightness(0.32)', transform: 'scale(1.15)'
        }} />
      )}

      <div style={{ position: 'relative', zIndex: 1 }}>
        <Swiper
          ref={swiperRef}
          modules={[EffectCoverflow, Autoplay, Pagination]}
          effect="coverflow"
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={'auto'}
          loop={true}
          speed={800}
          autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          coverflowEffect={{
            rotate: 0,
            stretch: -10,
            depth: 250,
            modifier: 1.5,
            slideShadows: false,
            scale: 0.85
          }}
          pagination={{ clickable: true }}
          style={{ paddingBottom: '50px' }}
        >
          {heroMovies.map((movie, idx) => (
            <SwiperSlide key={movie.id} style={{ width: 'min(290px, 68vw)' }}>
              <motion.div
                className="hero-poster"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate(getRoute(movie))}
                style={{
                  position: 'relative', borderRadius: '20px', overflow: 'hidden',
                  cursor: 'pointer', border: '1px solid rgba(255,255,255,0.1)'
                }}
              >
                <img
                  src={getImageUrl(movie.poster_path, 'w342')}
                  alt={displayTitle(movie)}
                  loading={idx < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                  style={{ width: '100%', display: 'block', aspectRatio: '2/3', objectFit: 'cover' }}
                />
                {/* Bottom gradient overlay */}
                <div style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 40%, transparent 100%)',
                  padding: '3rem 1.25rem 1.25rem', display: 'flex', flexDirection: 'column', gap: '6px'
                }}>
                  <h3 style={{
                    margin: 0, fontSize: '1.3rem', fontWeight: 800, color: '#fff',
                    textShadow: '0 2px 10px rgba(0,0,0,0.8)',
                    display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden'
                  }}>
                    {displayTitle(movie)}
                  </h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <FiStar fill="var(--primary-color)" color="var(--primary-color)" size={14} />
                      <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#fff' }}>
                        {movie.vote_average?.toFixed(1)}
                      </span>
                    </div>
                    <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem' }}>
                      {(movie.release_date || movie.first_air_date || '').substring(0, 4)}
                    </span>
                  </div>
                </div>

                {/* Hover play icon */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  style={{
                    position: 'absolute', inset: 0, display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(2px)'
                  }}
                >
                  <div style={{
                    width: 56, height: 56, borderRadius: '50%',
                    background: 'var(--primary-color)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 4px 20px rgba(245,197,24,0.5)'
                  }}>
                    <FiPlay size={24} fill="#000" color="#000" style={{ marginLeft: 3 }} />
                  </div>
                </motion.div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
