import { useRef, useState } from 'react';
import Screen, { Statement } from './Screen';
import { WHY_REASONS } from './odf2027Content';

const WhyCarousel = () => {
  const trackRef = useRef(null);
  const [current, setCurrent] = useState(0);

  const turnTo = (index) =>
    trackRef.current.scrollTo({ left: index * trackRef.current.clientWidth });

  const handleScroll = (event) => {
    const { scrollLeft, clientWidth } = event.currentTarget;
    setCurrent(Math.round(scrollLeft / clientWidth));
  };

  return (
    <section
      className="why"
      aria-roledescription="carousel"
      aria-label="Why do we fast? Four reasons"
    >
      <div
        className="track"
        ref={trackRef}
        tabIndex={0}
        onScroll={handleScroll}
      >
        {WHY_REASONS.map((reason, index) => {
          const Question = index === 0 ? 'h2' : 'p';
          return (
            <Screen
              as="article"
              className={`slide ${reason.lit}`}
              photo={reason.photo}
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${WHY_REASONS.length}`}
              key={reason.title}
            >
              <div className="column">
                <Question className="question">Why do we fast?</Question>
                <Statement>{reason.title}</Statement>
                <p className="gist">{reason.gist}</p>
                <blockquote className="verse">
                  {reason.verse.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  <cite>{reason.cite}</cite>
                </blockquote>
                <details>
                  <summary>In the booklet’s words</summary>
                  <p>{reason.booklet}</p>
                </details>
              </div>
            </Screen>
          );
        })}
      </div>
      <div className="steps">
        <div className="dots">
          {WHY_REASONS.map((reason, index) => (
            <button
              type="button"
              aria-label={`Reason ${index + 1} of ${WHY_REASONS.length}`}
              aria-current={index === current}
              onClick={() => turnTo(index)}
              key={reason.title}
            />
          ))}
        </div>
        <button
          className="turn"
          type="button"
          aria-label="Previous reason"
          disabled={current === 0}
          onClick={() => turnTo(current - 1)}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M10 3 5 8l5 5" />
          </svg>
        </button>
        <button
          className="turn"
          type="button"
          aria-label="Next reason"
          disabled={current === WHY_REASONS.length - 1}
          onClick={() => turnTo(current + 1)}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="m6 3 5 5-5 5" />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default WhyCarousel;
