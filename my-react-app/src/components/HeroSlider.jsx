import React, { useEffect, useState } from 'react';
import '../styles/App.css';

const slides = [
  {
    id: 1,
    title: 'NOIR EDIT',
    subtitle: 'Черно-белая капсула Saint Laurent',
    cta: 'Смотреть коллекцию',
    imageUrl:
      'https://sun9-5.userapi.com/s/v1/ig2/RDeAAMprgQQaV8ujfo9NI8reJrrK5RI-GDR6RAPAUz3T8fAJ_sPIAnPvNl7eOAH5qIoFCbHexZAH1l67j1r0VOvZ.jpg?quality=96&as=32x43,48x64,72x96,108x144,160x213,240x320,360x480,480x640,540x720,640x853,720x960,1080x1440,1200x1600&from=bu&u=K8Zmx12d8yVvFLev8xE-_Zer4iXw3eMK-mvwqH8DD_4&cs=540x0',
    align: 'left',
  },
  {
    id: 2,
    title: 'CITY NIGHT',
    subtitle: 'Кожаные косухи и платья с разрезами',
    cta: 'Выбрать образ',
    imageUrl:
      'https://cdn1.ozone.ru/s3/multimedia-1-1/7361701057.jpg',
    align: 'center',
  },
  {
    id: 3,
    title: 'ESSENTIALS',
    subtitle: 'Минималистичные силуэты от The Row',
    cta: 'Купить сейчас',
    imageUrl:
      'https://sun9-71.userapi.com/s/v1/ig2/Be5Nh-ARswYqMp6P1tg0WTCrm2ZB-qUfMbzleJ_c62se8s7mSFh7DFDX2p-wB1ze78ABuJFCtnMNOwEaegS_tc73.jpg?quality=95&as=32x43,48x64,72x96,108x144,160x213,240x320,360x480,480x640,540x720,640x853,720x960,1080x1440,1200x1600&from=bu&u=s291hoQFkLfnZkZDId6GwAyib8zS3EMt-8rEJm08yK4&cs=540x0',
    align: 'right',
  },
];

const HeroSlider = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const length = slides.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % length);
    }, 7000);

    return () => clearInterval(timer);
  }, [length]);

  const goTo = (index) => setActiveIndex(index);
  const next = () => setActiveIndex((prev) => (prev + 1) % length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + length) % length);

  return (
    <section className="hero">
      <div
        className="hero__track"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {slides.map((slide) => (
          <article
            key={slide.id}
            className="hero__slide"
            style={{ backgroundImage: `url(${slide.imageUrl})` }}
          >
            <div className={`hero__overlay hero__overlay--${slide.align}`}>
              <div className="hero__content">
                <p className="hero__eyebrow">NOIR MODE / EDITORIAL</p>
                <h2 className="hero__title">{slide.title}</h2>
                <p className="hero__subtitle">{slide.subtitle}</p>
                <button className="nm-btn nm-btn--light">
                  {slide.cta} →
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <button className="hero__arrow hero__arrow--left" onClick={prev}>
        ‹
      </button>
      <button className="hero__arrow hero__arrow--right" onClick={next}>
        ›
      </button>

      <div className="hero__dots">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            className={`hero__dot ${
              index === activeIndex ? 'hero__dot--active' : ''
            }`}
            onClick={() => goTo(index)}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;