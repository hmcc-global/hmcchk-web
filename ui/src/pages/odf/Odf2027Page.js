import { useEffect, useRef, useState } from 'react';
import OpeningScreen from './OpeningScreen';
import PlanScreens from './PlanScreens';
import PrayerTracker from './PrayerTracker';
import Screen, { Statement, scrollToSection } from './Screen';
import ShareScreen from './ShareScreen';
import WhyCarousel from './WhyCarousel';
import {
  drawCommitmentCard,
  getFastText,
  getFeastText,
  unpackCard,
} from './commitmentCard';
import { FAST_DATES, FIRST_DATE, GUIDE, IMAGES } from './odf2027Content';
import './odf2027.css';

const STORAGE_KEY = 'odf-2027';

const readPlan = () => {
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch (err) {
    console.log(err);
  }
  return {
    ...saved,
    feast: Array.isArray(saved.feast) ? saved.feast : [],
    prayed: Array.isArray(saved.prayed) ? saved.prayed : [],
  };
};

const readSharedCard = () => {
  const packed = new URLSearchParams(window.location.search).get('card');
  if (!packed) return null;
  try {
    const card = unpackCard(packed);
    const shorten = (value) => String(value || '').slice(0, 200);
    return {
      name: shorten(card.n),
      fast: shorten(card.f),
      feast: shorten(card.e),
    };
  } catch (err) {
    return null;
  }
};

// ?today=YYYY-MM-DD previews the page on another day of the fast.
const getDaysToStart = () => {
  const asked = new URLSearchParams(window.location.search).get('today') || '';
  const today = /^\d{4}-\d{2}-\d{2}$/.test(asked)
    ? new Date(`${asked}T00:00:00`)
    : new Date(
        new Date().toLocaleString('en-US', { timeZone: 'Asia/Hong_Kong' })
      );
  today.setHours(0, 0, 0, 0);
  return Math.round((new Date(2027, 0, FIRST_DATE) - today) / 864e5);
};

const getCountdown = (daysToStart) => {
  if (daysToStart > 0) {
    return `${daysToStart} day${daysToStart === 1 ? '' : 's'} to get ready`;
  }
  if (daysToStart > -FAST_DATES.length) {
    return `Day ${1 - daysToStart} of ${FAST_DATES.length}`;
  }
  return '10 to 28 January';
};

const Odf2027Page = () => {
  const [plan, setPlan] = useState(readPlan);
  const [sharedCard] = useState(readSharedCard);
  const [daysToStart] = useState(getDaysToStart);
  const [wordmark, setWordmark] = useState(null);
  const [hasFonts, setHasFonts] = useState(false);
  const [coveringScreens, setCoveringScreens] = useState([]);
  const nameRef = useRef(null);
  const cardRef = useRef(null);
  const chipRef = useRef(null);
  const hasDrawnPlan = useRef(false);

  const fast = getFastText(plan);
  const feast = getFeastText(plan);
  const shownFeast = feast || 'Still choosing';
  const shownName = plan.name || 'Your name';
  const isCommitted = Boolean(plan.name);

  const updatePlan = (changes) =>
    setPlan((saved) => ({ ...saved, ...changes }));

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(plan));
    } catch (err) {
      console.log(err);
    }
  }, [plan]);

  useEffect(() => {
    const image = new Image();
    image.onload = () => setWordmark(image);
    image.src = `${IMAGES}/wordmark.png`;
    document.fonts.ready.then(() => setHasFonts(true));
  }, []);

  useEffect(() => {
    drawCommitmentCard(cardRef.current, {
      name: shownName,
      fast,
      feast: shownFeast,
      wordmark,
    });
    chipRef.current.getContext('2d').drawImage(cardRef.current, 0, 0, 96, 120);
  }, [shownName, fast, shownFeast, wordmark, hasFonts]);

  useEffect(() => {
    const isCalm = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (hasDrawnPlan.current && !isCalm) {
      chipRef.current.parentElement.animate(
        [
          { transform: 'scale(1)' },
          { transform: 'scale(1.25)' },
          { transform: 'scale(1)' },
        ],
        { duration: 500, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }
      );
    }
    hasDrawnPlan.current = true;
  }, [fast, feast]);

  useEffect(() => {
    const watch = new IntersectionObserver(
      (entries) =>
        setCoveringScreens((covering) =>
          entries.reduce((ids, entry) => {
            const others = ids.filter((id) => id !== entry.target.id);
            return entry.isIntersecting ? [...others, entry.target.id] : others;
          }, covering)
        ),
      { threshold: 0.3 }
    );
    ['opening', 'share'].forEach((id) =>
      watch.observe(document.getElementById(id))
    );
    return () => watch.disconnect();
  }, []);

  const goToName = () => {
    nameRef.current.focus({ preventScroll: true });
    nameRef.current.scrollIntoView({ block: 'center' });
  };

  return (
    <div className="odf-2027">
      <a
        className="chip"
        href="#share"
        hidden={!isCommitted || coveringScreens.length > 0}
        onClick={scrollToSection('share')}
      >
        <canvas
          ref={chipRef}
          width="96"
          height="120"
          role="img"
          aria-label="Your commitment card"
        />
      </a>

      <OpeningScreen
        name={plan.name}
        sharedCard={sharedCard}
        countdown={getCountdown(daysToStart)}
        nameRef={nameRef}
        onCommit={(name) => updatePlan({ name })}
      />

      <Screen className="fasting" photo="fasting-table">
        <h2 className="question column">What is fasting?</h2>
        <div className="column">
          <Statement>
            A spiritual discipline: we abstain from what we hunger for, to be
            filled with God’s love.
          </Statement>
          <details>
            <summary>In the booklet’s words</summary>
            <p>
              Fasting is a spiritual discipline where we abstain from things we
              usually hunger and crave for to express our desire to be filled
              with God’s love and receive what He prepared and promised for us.
            </p>
          </details>
        </div>
      </Screen>

      <WhyCarousel />
      <PlanScreens plan={plan} onChange={updatePlan} />
      <ShareScreen
        cardRef={cardRef}
        cardLabel={`${shownName} has committed to ODF 2027. Fasting from: ${fast} Feasting on: ${shownFeast}`}
        name={plan.name}
        fast={fast}
        feast={feast}
        onNeedName={goToName}
      />
      <PrayerTracker
        prayed={plan.prayed}
        expect={plan.expect}
        daysToStart={daysToStart}
        onChange={updatePlan}
      />

      <section className="close">
        <div className="column">
          <h2 className="statement">
            To consecrate means to set ourselves apart and intentionally
            dedicate ourselves to God’s purposes.
          </h2>
          <p className="gist">
            {isCommitted && `${plan.name}, you are committed. `}
            We begin together at sundown on Sunday 10 January.
          </p>
          <p className="actions">
            <a
              className="button"
              href="#odf-name"
              hidden={isCommitted}
              onClick={(event) => {
                event.preventDefault();
                goToName();
              }}
            >
              I commit to the fast
            </a>
            <a className="link" href={GUIDE} download>
              Take the full guide (PDF, 4 MB)
            </a>
          </p>
        </div>
      </section>
    </div>
  );
};

export default Odf2027Page;
