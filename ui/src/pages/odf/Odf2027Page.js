import { useEffect, useRef } from 'react';
import CardBuilder from './CardBuilder';
import Lesson from './Lesson';
import { GUIDE_LINKS, GUIDE_PDF } from './odf2027Content';
import LESSONS from './odf2027Lessons';
import startScrollScenes from './scrollScenes';
import './odf2027.css';

const scrollToScene = (id) =>
  document.getElementById(id).parentElement.scrollIntoView();

const Odf2027Page = () => {
  const rootRef = useRef(null);
  const guideRef = useRef(null);
  const builderRef = useRef(null);

  useEffect(() => startScrollScenes(rootRef.current), []);

  const handleJump = (id) => (event) => {
    event.preventDefault();
    guideRef.current.close();
    scrollToScene(id);
  };

  const handleStart = () => {
    builderRef.current.showModal();
    builderRef.current.querySelector('#prompt').focus({ preventScroll: true });
  };

  return (
    <div className="odf-2027" ref={rootRef}>
      <svg className="defs" aria-hidden="true">
        <defs>
          <path
            id="star"
            d="M0 -18 Q2 -2 13 0 Q2 2 0 18 Q-2 2 -13 0 Q-2 -2 0 -18"
            fill="currentColor"
            stroke="none"
          />
          <filter id="film">
            <feTurbulence
              type="fractalNoise"
              baseFrequency=".78"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
        </defs>
      </svg>
      <header>
        <button
          id="contents"
          type="button"
          aria-haspopup="dialog"
          onClick={() => guideRef.current.showModal()}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M2 5Q7 3 12 6Q17 3 22 5V19Q17 17 12 20Q7 17 2 19Z M12 6V20" />
          </svg>
          Guide
        </button>
        <button className="start" type="button" onClick={handleStart}>
          I want to fast <span>↗</span>
        </button>
      </header>

      <div className="tracks">
        <div className="track">
          <section id="cover">
            <div className="montage" aria-hidden="true">
              <div className="print worship" />
              <div className="print guitar" />
              <div className="print cross" />
              <div className="print kneel" />
              <div className="print group" />
              <svg viewBox="-550 -265 1100 530" preserveAspectRatio="none">
                <g transform="rotate(-12)">
                  <ellipse rx="540" ry="192" />
                  <use href="#star" x="382" y="-136" />
                  <use href="#star" x="-382" y="136" />
                </g>
              </svg>
            </div>
            <h1>
              <small>One Desire Fast 2027</small>Consecrate
            </h1>
            <p className="tag">Here to witness: Fasting</p>
            <a
              className="scroll"
              href="#welcome"
              onClick={handleJump('welcome')}
            >
              10 – 28 January 2027 <span>Scroll to explore</span>
              <svg viewBox="0 0 20 36" aria-hidden="true">
                <path d="M10 0V34 M3 26L10 34L17 26" />
              </svg>
            </a>
          </section>
        </div>

        <div className="track">
          <section id="welcome">
            <div>
              <small>01 &nbsp; / &nbsp; One Desire Fast</small>
              <h2>
                Welcome to <em>ODF 2027</em>
              </h2>
              <p>
                At the start of the year, our church fasts together for
                ourselves, for our church and for the direction God is leading
                us in together.
              </p>
              <p>
                Our theme this year is <strong>Consecrate</strong>. To
                consecrate means to set ourselves apart and intentionally
                dedicate ourselves to God’s purposes.
              </p>
              <p>
                What would it look like to surrender every area of your life to
                God as this year begins?
              </p>
            </div>
          </section>
        </div>

        <div className="track">
          <section id="timeline" aria-label="19 days of prayer and fasting">
            <div className="calendar">
              <small>January 2027 · Hong Kong</small>
              <label htmlFor="day">19 days of prayer and fasting</label>
              <p>
                From sundown on Sunday 10 January to sundown on Thursday 28
                January.
              </p>
              <svg viewBox="0 0 360 150" aria-hidden="true">
                <path
                  className="trace"
                  d="M20 129Q180 -98 340 129"
                  strokeDasharray="3 5"
                />
                <g id="sun">
                  <circle r="14" fill="currentColor" />
                  <circle r="20" />
                </g>
                <path d="M0 129H360 M50 138H310 M121 147H239" />
              </svg>
              <input
                id="day"
                type="range"
                min="10"
                max="28"
                defaultValue="10"
                aria-label="Explore a day in January"
              />
              <div className="dates">
                <span>10 Jan · Kickoff</span>
                <span>22 · ODF Encounter</span>
                <span>28 · Break fast</span>
              </div>
              <output htmlFor="day" aria-live="off" />
              <a href="#why" className="skip" onClick={handleJump('why')}>
                Continue to fasting ↓
              </a>
            </div>
          </section>
        </div>

        {LESSONS.map((lesson) => (
          <Lesson lesson={lesson} key={lesson.id} />
        ))}

        <div className="track">
          <section id="ready">
            <div>
              <svg viewBox="-20 -20 40 40" aria-hidden="true">
                <use href="#star" />
              </svg>
              <small>
                One Desire Fast &nbsp; · &nbsp; 10 – 28 January 2027
              </small>
              <h2>
                Getting <em>ready</em>
              </h2>
              <p>How do you expect God to work throughout ODF?</p>
              <p>
                Make a personal card with your expectations, what you’ll fast
                from and what you’ll feast on. Participation is voluntary. Your
                answers stay on this page until you reload or leave.
              </p>
              <button className="start" type="button" onClick={handleStart}>
                I want to fast &nbsp; ↗
              </button>
            </div>
          </section>
        </div>
      </div>

      <dialog id="guide" ref={guideRef} aria-label="Guide">
        <button
          className="close"
          type="button"
          aria-label="Close guide"
          onClick={() => guideRef.current.close()}
        >
          ×
        </button>
        <small>One Desire Fast 2027</small>
        <nav>
          {GUIDE_LINKS.map((link) => (
            <a href={`#${link.id}`} onClick={handleJump(link.id)} key={link.id}>
              {link.label}
            </a>
          ))}
        </nav>
        <a
          download="odf-pre-fast.pdf"
          href={GUIDE_PDF}
          onClick={() => guideRef.current.close()}
        >
          ↓ Download pre-fast guide · PDF
        </a>
      </dialog>

      <CardBuilder dialogRef={builderRef} />
    </div>
  );
};

export default Odf2027Page;
