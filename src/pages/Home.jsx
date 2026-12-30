import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SEO from '../components/SEO';
import HeroVideo from '../components/HeroVideo';
import { isHolidayMode } from '../holidayMode';

const serviceCards = [
  {
    to: '/services/body-repair',
    image: '/images/services-body-repair.webp',
    key: 'home.services.bodyRepair',
  },
  {
    to: '/services/mechanical',
    image: '/images/services-mechanical.webp',
    key: 'home.services.mechanical',
  },
];

const Home = () => {
  const { t } = useTranslation();
  
  return (
    <div>
      <SEO
        title="Mavi Collision Center | Expert Auto Body & Collision Repair in Roswell, GA"
        description="Professional auto body repair, collision repair, and paint services in Roswell, GA. 25+ years of experience, free estimates, and insurance claims assistance from certified technicians."
        keywords="auto body repair, collision repair, car paint, auto body shop Roswell GA, dent repair, frame repair, insurance claims"
      />
      <section className="relative bg-navy text-white py-20 md:py-32 overflow-hidden flex items-center min-h-[560px] md:min-h-[760px]">
        <div className="absolute inset-0 flex justify-center">
          <div className="relative w-full max-w-7xl">
            <HeroVideo />
            <div className="absolute inset-0 bg-gradient-to-r from-navy via-transparent to-navy"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-navy/60 via-navy/5 to-navy/60"></div>
          </div>
        </div>
        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.8)' }}>
          {isHolidayMode && (
            <div className="inline-flex items-center gap-2 bg-holiday-red text-white text-sm md:text-base font-semibold px-4 py-2 rounded-full mb-6 shadow-lg">
              <svg className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0l2.4 7.2L21.6 9l-5.4 4.2 1.8 7.8-6-3.6-6 3.6 1.8-7.8L2.4 9l7.2-1.8L12 0z" />
              </svg>
              {t('holiday.heroBadge')}
            </div>
          )}
          <div className={`text-3xl md:text-5xl font-extrabold mb-6 tracking-wider uppercase ${isHolidayMode ? 'text-holiday-gold' : 'text-accent'}`} style={{ letterSpacing: '0.15em' }}>
            MAVI COLLISION CENTER
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            {t('home.hero.title')}
          </h1>
          <p className="text-xl md:text-2xl text-white font-semibold mb-8 max-w-3xl mx-auto">
            {t('home.hero.subtitle')}
          </p>
          <a
            href="https://share.google/gkXBqc7ozK8Zmtdk4"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="4.9 out of 5 stars based on Google Reviews"
            className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 mb-8 text-white transition-colors duration-200"
          >
            <div className="flex items-center" aria-hidden="true">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="w-5 h-5 md:w-6 md:h-6 text-accent"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.518 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.539 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.196-1.539-1.118l1.518-4.674a1 1 0 00-.363-1.118L2.06 9.801c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.518-4.674z" />
                </svg>
              ))}
            </div>
            <span className="text-base md:text-lg font-medium">
              {t('home.hero.rating')}
            </span>
          </a>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className={`text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-200 ${
                isHolidayMode ? 'bg-holiday-red hover:bg-holiday-green' : 'bg-primary hover:bg-blue-600'
              }`}
            >
              {t('home.hero.cta1')}
            </Link>
            <Link
              to="/services"
              className="bg-accent text-navy px-8 py-4 rounded-lg text-lg font-semibold hover:bg-yellow-400 transition-colors duration-200"
            >
              {t('home.hero.cta2')}
            </Link>
          </div>
        </div>
      </section>

      {/* Insurance & Payment Badges */}
      <section className="bg-white py-8 border-y-4 border-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Insurance Approved */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-center md:text-left">
              <div className={`flex items-center justify-center rounded-full w-20 h-20 shadow-lg flex-shrink-0 ${isHolidayMode ? 'bg-holiday-red' : 'bg-accent'}`}>
                <svg className="w-10 h-10 text-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-navy mb-1">{t('home.badges.insurance.title')}</h3>
                <p className="text-slate">{t('home.badges.insurance.description')}</p>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-center md:text-left">
              <div className={`flex items-center justify-center rounded-full w-20 h-20 shadow-lg flex-shrink-0 ${isHolidayMode ? 'bg-holiday-green' : 'bg-primary'}`}>
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-navy mb-1">{t('home.badges.payment.title')}</h3>
                <p className="text-slate mb-2">{t('home.badges.payment.methods1')}</p>
                <p className="text-slate">{t('home.badges.payment.methods2')}</p>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-silver">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate mb-6">
              {t('home.certifications.label')}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
              <img
                src="/images/icar-gold-class.webp"
                alt={t('home.certifications.icarAlt')}
                loading="lazy"
                className="h-16 md:h-20 w-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-steel py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-white">
            <div>
              <div className={`text-5xl font-bold mb-2 ${isHolidayMode ? 'text-holiday-gold' : 'text-accent'}`}>25+</div>
              <div className="text-xl text-silver">{t('home.stats.years')}</div>
            </div>
            <div>
              <div className={`text-5xl font-bold mb-2 ${isHolidayMode ? 'text-holiday-gold' : 'text-accent'}`}>10,000+</div>
              <div className="text-xl text-silver">{t('home.stats.cars')}</div>
            </div>
            <div>
              <div className={`text-5xl font-bold mb-2 ${isHolidayMode ? 'text-holiday-gold' : 'text-accent'}`}>98%</div>
              <div className="text-xl text-silver">{t('home.stats.customers')}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-softwhite py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-navy mb-4">{t('home.services.title')}</h2>
          <p className="text-center text-slate mb-12 text-lg">{t('home.services.subtitle')}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {serviceCards.map((card) => (
              <Link
                key={card.to}
                to={card.to}
                className="group flex flex-col overflow-hidden bg-midnight shadow-xl transition-shadow duration-200 hover:shadow-2xl"
              >
                <div
                  className="relative aspect-[4/3] overflow-hidden"
                  style={{ clipPath: 'polygon(0 0, 100% 0, 100% 86%, 50% 100%, 0 86%)' }}
                >
                  <img
                    src={card.image}
                    alt={t(`${card.key}.imageAlt`)}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col items-center px-8 pb-12 pt-12 text-center">
                  <h3 className="font-serif text-3xl md:text-4xl text-white mb-5">
                    {t(`${card.key}.title`)}
                  </h3>
                  <p className="text-silver mb-10 max-w-sm">
                    {t(`${card.key}.description`)}
                  </p>
                  <span className="mt-auto inline-block rounded-full bg-white px-10 py-3 font-semibold text-midnight transition-colors duration-200 group-hover:bg-accent">
                    {t(`${card.key}.viewAll`)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-navy mb-4">{t('home.gallery.title')}</h2>
          <p className="text-center text-slate mb-12">{t('home.gallery.subtitle')}</p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Link to="/gallery" className="aspect-square rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-200 group">
              <img 
                src="/images/gallery/collision/1.webp" 
                alt={t('home.gallery.imageAlt')}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
            </Link>
            <Link to="/gallery" className="aspect-square rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-200 group">
              <img 
                src="/images/gallery/collision/2.webp" 
                alt={t('home.gallery.imageAlt')}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
            </Link>
            <Link to="/gallery" className="aspect-square rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-200 group">
              <img 
                src="/images/gallery/collision/3.webp" 
                alt={t('home.gallery.imageAlt')}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
            </Link>
            <Link to="/gallery" className="aspect-square rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-200 group">
              <img 
                src="/images/gallery/collision/4.webp" 
                alt={t('home.gallery.imageAlt')}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
            </Link>
          </div>

          <div className="text-center">
            <Link
              to="/gallery"
              className={`text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-200 ${
                isHolidayMode ? 'bg-holiday-red hover:bg-holiday-green' : 'bg-primary hover:bg-blue-600'
              }`}
            >
              {t('home.gallery.viewAll')}
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-ice py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-navy mb-4">{t('home.reviews.title')}</h2>
          <p className="text-center text-slate mb-8">{t('home.reviews.subtitle')}</p>
          <div className="elfsight-app-54a9eb4a-d033-41d1-8950-5cabd2af3cb9" data-elfsight-app-lazy></div>
        </div>
      </section>

      <section className={`${isHolidayMode ? 'bg-holiday-red' : 'bg-accent'} py-16`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className={`text-4xl font-bold mb-4 ${isHolidayMode ? 'text-white' : 'text-navy'}`}>{t('home.cta.title')}</h2>
          <p className={`text-xl mb-8 ${isHolidayMode ? 'text-white' : 'text-navy'}`}>
            {t('home.cta.subtitle')}
          </p>
          <Link
            to="/contact"
            className={`inline-block px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-200 ${
              isHolidayMode
                ? 'bg-white text-holiday-red hover:bg-holiday-cream'
                : 'bg-navy text-white hover:bg-opacity-90'
            }`}
          >
            {t('home.cta.button')}
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
