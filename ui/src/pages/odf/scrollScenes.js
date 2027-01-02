import anime from 'animejs';
import { READINGS, WEEK_QUESTIONS, WEEK_THEMES } from './odf2027Content';

const PRINT_DROPS = [49, 30, 10, 30, 49];

const clamp = (value) => Math.max(0, Math.min(1, value));

// Pins each scene while the site's scroll container moves, and scrubs its
// animations to the scroll position. Returns a function that stops it.
const startScrollScenes = (root) => {
  const scroller = document.getElementById('main-container');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const listeners = new AbortController();
  const { signal } = listeners;
  const header = root.querySelector('header');
  const cover = root.querySelector('#cover');
  const timeline = root.querySelector('#timeline');
  const day = root.querySelector('#day');
  const sun = root.querySelector('#sun');
  const readout = timeline.querySelector('output');
  const calendarTrack = timeline.parentElement;
  const topInView = (element) =>
    element.getBoundingClientRect().top - scroller.getBoundingClientRect().top;
  let artwork;
  let frame = 0;
  let distance = 0;
  let timelineStart = 0;
  let lastDay;

  const scenes = Array.from(root.querySelectorAll('.track'), (track) => {
    const scene = { track, section: track.firstElementChild };
    const pages = scene.section.querySelector('.pages');
    if (!pages) return scene;
    const buttons = scene.section.querySelectorAll('.stops button');
    scene.slides = Array.from(pages.children, (page, index) => {
      const button = buttons[index];
      button.addEventListener(
        'click',
        () =>
          scroller.scrollTo({
            top:
              scroller.scrollTop +
              topInView(track) +
              scene.pinOffset +
              (index + 0.5) * scene.stepSize,
            behavior: 'instant',
          }),
        { signal }
      );
      const animation = anime({
        targets: page,
        autoplay: false,
        easing: 'easeInOutSine',
        duration: 1000,
        keyframes: [
          { opacity: [0, 1], translateY: ['100%', '0%'] },
          { opacity: 0, translateY: '-100%' },
        ],
      });
      return { page, button, animation };
    });
    return scene;
  });

  const reflect = (progress) => {
    const dayIndex = Number(day.value) - 10;
    timeline.style.setProperty('--daylight', Math.sin(progress * Math.PI));
    sun.setAttribute(
      'transform',
      `translate(${20 + 320 * progress} ${
        129 - 454 * progress * (1 - progress)
      })`
    );
    if (lastDay === dayIndex) return;
    lastDay = dayIndex;
    let week = 2;
    if (dayIndex < 7) week = 0;
    else if (dayIndex < 13) week = 1;
    const label = `Day ${dayIndex + 1} · ${day.value} Jan — ${
      WEEK_THEMES[week]
    }`;
    day.setAttribute('aria-valuetext', label);
    readout.replaceChildren(
      label,
      document.createElement('br'),
      `${READINGS[dayIndex]} · ${WEEK_QUESTIONS[week]}`
    );
  };

  const scrubLesson = (scene, top) => {
    const position =
      clamp((-top - scene.pinOffset) / scene.travel) * scene.slides.length;
    const active = Math.min(Math.floor(position), scene.slides.length - 1);
    scene.slides.forEach(({ page, button, animation }, index) => {
      const delta = position - index;
      const enter = index === 0 ? 1 : clamp(delta / 0.46 + 0.5);
      const leave =
        index === scene.slides.length - 1 ? 0 : clamp((delta - 1) / 0.46 + 0.5);
      const time = 500 * (enter + leave);
      if (animation.currentTime !== time) animation.seek(time);
      if (scene.active !== active) {
        page.inert = index !== active;
        button.setAttribute('aria-current', String(index === active));
      }
    });
    scene.active = active;
  };

  const updateScroll = () => {
    frame = 0;
    const scrolled = scroller.scrollTop;
    const viewTop = scroller.getBoundingClientRect().top;
    header.classList.toggle('solid', scrolled > 40);
    header.hidden = root.getBoundingClientRect().bottom - viewTop < 120;
    if (motion.matches) return;
    const height = scroller.clientHeight;
    const positions = scenes.map(
      ({ track }) => track.getBoundingClientRect().top - viewTop
    );
    scenes.forEach((scene, index) => {
      const top = positions[index];
      if (scene.slides) scrubLesson(scene, top);
      const progress = clamp(1 - top / height);
      if (scene.enter) {
        const exit = clamp(1 - (positions[index + 1] ?? height) / height);
        const time = progress * 1000 + exit * 800;
        if (scene.enter.currentTime !== time) {
          scene.enter.seek(time);
          scene.section.style.setProperty(
            '--edge',
            `${Math.min(0.16, 1 - progress) * height}px`
          );
        }
      }
      if (scene.pen) {
        const stroke = clamp((height - top - scene.offset) / (height * 0.55));
        scene.pen.seek(stroke * scene.pen.duration);
      }
    });
    artwork.seek(artwork.duration * clamp(scrolled / height));
    if (distance) {
      const progress = clamp((scrolled - timelineStart) / distance);
      day.value = 10 + Math.round(progress * 18);
      reflect(progress);
    }
  };

  const scheduleScroll = () => {
    if (!frame) frame = requestAnimationFrame(updateScroll);
  };

  const measure = () => {
    if (motion.matches) return;
    const height = scroller.clientHeight;
    scenes.forEach((scene) => {
      const { section, track } = scene;
      const pin = Math.min(0, height - section.offsetHeight);
      section.style.top = `${pin}px`;
      if (scene.slides) {
        scene.pinOffset = -pin;
        scene.stepSize = height * 0.72;
        scene.travel = scene.stepSize * scene.slides.length;
        track.style.setProperty('--travel', `${scene.travel}px`);
      }
      if (section === timeline) {
        distance = height * 2.8;
        track.style.setProperty('--travel', `${distance}px`);
      }
      if (scene.pen) {
        scene.offset =
          section.querySelector('.illustration').parentElement.offsetTop;
      }
    });
    timelineStart =
      topInView(calendarTrack) +
      scroller.scrollTop +
      Math.max(0, timeline.offsetHeight - height);
    scheduleScroll();
  };

  const resizeObserver = new ResizeObserver(measure);

  const configureMotion = () => {
    resizeObserver.disconnect();
    artwork?.seek(0);
    artwork = null;
    scenes.forEach((scene) => {
      const { section, track } = scene;
      scene.enter?.seek(1000);
      scene.pen?.seek(scene.pen.duration);
      section.style.top = '';
      track.style.removeProperty('--travel');
      if (scene.slides) {
        scene.active = null;
        scene.slides.forEach(({ page, animation }) => {
          page.inert = false;
          animation.seek(500);
        });
      }
      if (motion.matches) return;
      resizeObserver.observe(section);
      if (section === cover) return;
      scene.enter = anime
        .timeline({ autoplay: false, easing: 'easeInOutSine' })
        .add(
          {
            targets: section.children,
            translateY: [54, 0],
            opacity: [0, 1],
            duration: 720,
            delay: anime.stagger(80),
          },
          200
        )
        .add(
          {
            targets: section.children,
            translateY: -65,
            opacity: 0,
            duration: 580,
          },
          1000
        );
      const line = section.querySelector('.ink');
      if (line) {
        scene.pen = anime({
          targets: line,
          strokeDashoffset: [anime.setDashoffset, 0],
          autoplay: false,
          easing: 'linear',
        });
      }
    });
    if (!motion.matches) {
      artwork = anime
        .timeline({ autoplay: false, easing: 'linear', duration: 1000 })
        .add(
          {
            targets: cover.querySelectorAll('.print'),
            translateY: (_, index) => [0, `${PRINT_DROPS[index]}vh`],
            translateX: (_, index) => [0, `${(index - 2) * 13}vw`],
            opacity: [1, 0.15],
          },
          0
        )
        .add(
          {
            targets: cover.querySelector('.montage svg'),
            rotate: [0, 23],
            opacity: [1, 0],
          },
          0
        )
        .add(
          {
            targets: cover.querySelectorAll('h1, .tag'),
            translateY: [0, '20vh'],
            opacity: [1, 0],
            duration: 660,
          },
          0
        );
    }
    measure();
    updateScroll();
  };

  scroller.addEventListener('scroll', scheduleScroll, {
    passive: true,
    signal,
  });
  window.addEventListener('resize', measure, { signal });
  motion.addEventListener('change', configureMotion, { signal });
  day.addEventListener(
    'input',
    () => {
      const progress = (Number(day.value) - 10) / 18;
      if (!motion.matches) {
        scroller.scrollTo({
          top: timelineStart + progress * distance,
          behavior: 'instant',
        });
      }
      reflect(progress);
    },
    { signal }
  );
  reflect(0);
  configureMotion();

  return () => {
    listeners.abort();
    resizeObserver.disconnect();
    cancelAnimationFrame(frame);
  };
};

export default startScrollScenes;
