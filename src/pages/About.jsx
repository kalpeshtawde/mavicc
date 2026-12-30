import { useTranslation } from 'react-i18next';
import SEO from '../components/SEO';

const About = () => {
  const { t } = useTranslation();
  
  const values = [
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      titleKey: 'about.values.quality.title',
      descriptionKey: 'about.values.quality.description'
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      titleKey: 'about.values.trust.title',
      descriptionKey: 'about.values.trust.description'
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      titleKey: 'about.values.speed.title',
      descriptionKey: 'about.values.speed.description'
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      ),
      titleKey: 'about.values.transparency.title',
      descriptionKey: 'about.values.transparency.description'
    }
  ];

  const team = [
    { nameKey: 'about.team.members.john.name', roleKey: 'about.team.members.john.role' },
    { nameKey: 'about.team.members.sarah.name', roleKey: 'about.team.members.sarah.role' },
    { nameKey: 'about.team.members.mike.name', roleKey: 'about.team.members.mike.role' },
    { nameKey: 'about.team.members.emily.name', roleKey: 'about.team.members.emily.role' }
  ];

  return (
    <div>
      <SEO
        title="About Us | Mavi Collision Center"
        description="Learn about Mavi Collision Center – 25+ years of trusted auto body and collision repair experience in Roswell, GA, with certified technicians and quality craftsmanship."
        keywords="about Mavi Collision Center, auto body shop history, certified technicians, Roswell GA collision"
      />
      <section className="relative bg-navy text-white py-32 md:py-48 overflow-hidden">
        <div className="absolute inset-0 flex justify-center">
          <div className="relative w-full max-w-7xl">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: 'url(/images/about-hero.webp)',
                backgroundSize: 'cover',
                backgroundPosition: 'center top',
                backgroundRepeat: 'no-repeat',
              }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-r from-navy via-transparent to-navy"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-navy/60 via-navy/20 to-navy/60"></div>
          </div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.7)' }}>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-accent">{t('about.hero.title')}</h1>
          <p className="text-xl text-white max-w-3xl mx-auto">
            {t('about.hero.subtitle')}
          </p>
        </div>
      </section>

      <section className="bg-warmwhite py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-navy mb-6">{t('about.story.title')}</h2>
              <div className="space-y-4 text-slate text-lg">
                <p>
                  {t('about.story.p1')}
                </p>
                <p>
                  {t('about.story.p2')}
                </p>
                <p>
                  {t('about.story.p3')}
                </p>
              </div>
            </div>
            <div className="bg-steel rounded-lg h-96 flex items-center justify-center">
              <div className="text-center text-white">
                <svg className="w-24 h-24 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <p className="text-silver">Image Placeholder</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ice py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-navy mb-12">{t('about.values.title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-lg text-center">
                <div className="text-primary mb-4 flex justify-center">
                  {value.icon}
                </div>
                <h3 className="text-2xl font-semibold text-navy mb-3">{t(value.titleKey)}</h3>
                <p className="text-slate">{t(value.descriptionKey)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-navy mb-4">{t('about.certifications.title')}</h2>
          <p className="text-center text-slate mb-12 text-lg">{t('about.certifications.subtitle')}</p>
          <div className="grid grid-cols-1 gap-8 max-w-md mx-auto">
            <div className="bg-softwhite rounded-lg shadow-lg p-8 flex flex-col items-center text-center">
              <img
                src="/images/icar-gold-class.webp"
                alt={t('home.certifications.icarAlt')}
                loading="lazy"
                className="h-20 w-auto mb-6"
              />
              <h3 className="text-2xl font-semibold text-navy mb-3">{t('about.certifications.icarTitle')}</h3>
              <p className="text-slate">{t('about.certifications.icarDescription')}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-softwhite py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-navy mb-12">{t('about.team.title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="bg-steel h-48 flex items-center justify-center">
                  <svg className="w-20 h-20 text-silver" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                  </svg>
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-navy mb-2">{t(member.nameKey)}</h3>
                  <p className="text-slate">{t(member.roleKey)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
