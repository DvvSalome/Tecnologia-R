import { useState, useRef, useCallback } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Link } from "react-router-dom";

export interface BannerSlide {
  /** Imagen grande (1792×1024) */
  src: string;
  /** Versión liviana para pantallas pequeñas (1024 px de ancho) */
  srcSmall?: string;
  alt: string;
  /** Ruta interna a la que lleva el banner */
  to?: string;
}

interface SliderProps {
  slides: BannerSlide[];
  /** Milisegundos que dura cada slide */
  interval?: number;
}

const SWIPE_THRESHOLD = 40;

const Banner = ({ slides, interval = 6000 }: SliderProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const swiped = useRef(false);

  const goTo = useCallback(
    (index: number) => setCurrentIndex((index + slides.length) % slides.length),
    [slides.length]
  );
  const next = () => goTo(currentIndex + 1);
  const prev = () => goTo(currentIndex - 1);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    swiped.current = false;
    setPaused(true);
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current !== null) {
      const dx = e.changedTouches[0].clientX - touchStartX.current;
      if (Math.abs(dx) > SWIPE_THRESHOLD) {
        swiped.current = true;
        if (dx < 0) next();
        else prev();
      }
    }
    touchStartX.current = null;
    setPaused(false);
  };

  return (
    <section
      aria-roledescription="carrusel"
      aria-label="Novedades de Tecnologia R"
      className="flex justify-center mt-3 sm:mt-4 mb-6 sm:mb-8 px-3 sm:px-4"
    >
      <div
        className="relative w-full max-w-6xl overflow-hidden rounded-2xl sm:rounded-3xl shadow-xl group"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* Slides */}
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {slides.map((slide, index) => {
            const active = currentIndex === index;
            const img = (
              <img
                src={slide.src}
                srcSet={slide.srcSmall ? `${slide.srcSmall} 1024w, ${slide.src} 1792w` : undefined}
                sizes="(min-width: 1152px) 1152px, 100vw"
                alt={slide.alt}
                width={1792}
                height={1024}
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
                draggable={false}
                className={`block w-full h-full object-cover select-none banner-kenburns ${active ? "is-active" : ""}`}
                style={{ animationPlayState: paused ? "paused" : "running" }}
              />
            );
            return (
              <div
                key={slide.src}
                className="min-w-full aspect-[7/4] overflow-hidden"
                aria-hidden={!active}
                aria-roledescription="slide"
                aria-label={`${index + 1} de ${slides.length}`}
              >
                {slide.to ? (
                  <Link
                    to={slide.to}
                    tabIndex={active ? 0 : -1}
                    className="block w-full h-full"
                    onClick={(e) => {
                      if (swiped.current) e.preventDefault();
                    }}
                  >
                    {img}
                  </Link>
                ) : (
                  img
                )}
              </div>
            );
          })}
        </div>

        {/* Flechas */}
        <button
          type="button"
          aria-label="Banner anterior"
          onClick={prev}
          className="absolute top-1/2 left-2 sm:left-3 -translate-y-1/2
                     w-8 h-8 sm:w-10 sm:h-10 rounded-full
                     bg-black/35 text-white backdrop-blur-sm
                     flex items-center justify-center
                     sm:opacity-0 sm:group-hover:opacity-100
                     hover:bg-primary-600 active:scale-90 transition-all duration-300"
        >
          <FiChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
        <button
          type="button"
          aria-label="Banner siguiente"
          onClick={next}
          className="absolute top-1/2 right-2 sm:right-3 -translate-y-1/2
                     w-8 h-8 sm:w-10 sm:h-10 rounded-full
                     bg-black/35 text-white backdrop-blur-sm
                     flex items-center justify-center
                     sm:opacity-0 sm:group-hover:opacity-100
                     hover:bg-primary-600 active:scale-90 transition-all duration-300"
        >
          <FiChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {/* Indicadores con barra de progreso: al llenarse pasa al siguiente banner */}
        <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 sm:gap-2">
          {slides.map((slide, index) => {
            const active = currentIndex === index;
            return (
              <button
                key={slide.src}
                type="button"
                aria-label={`Ir al banner ${index + 1}`}
                aria-current={active}
                onClick={() => goTo(index)}
                className={`relative h-1 sm:h-1.5 rounded-full overflow-hidden bg-white/35 hover:bg-white/55
                  transition-[width] duration-500 ${active ? "w-10 sm:w-14" : "w-3 sm:w-4"}`}
              >
                {active && (
                  <span
                    key={currentIndex}
                    className="banner-progress absolute inset-y-0 left-0 bg-white rounded-full"
                    style={{
                      animationDuration: `${interval}ms`,
                      animationPlayState: paused ? "paused" : "running",
                    }}
                    onAnimationEnd={next}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Banner;
