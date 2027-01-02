import { useEffect, useRef, useState } from 'react';
import renderFastingCard from './fastingCard';
import { CARD_STEPS, CARD_WEEKS, COVER } from './odf2027Content';

const PREVIEW_STEP = CARD_STEPS.length;
const WEEKS_STEP = 1;
const EMPTY_MESSAGE = 'Write a few words to include on your card.';

const CardBuilder = (props) => {
  const { dialogRef } = props;
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(['', '', '']);
  const [weeks, setWeeks] = useState(['', '', '']);
  const [card, setCard] = useState(null);
  const [status, setStatus] = useState('');
  const [isBusy, setIsBusy] = useState(false);
  const promptRef = useRef(null);
  const inputRef = useRef(null);
  const weekRefs = useRef([]);
  const artRef = useRef(null);

  const isPreview = step === PREVIEW_STEP;
  const isWeeks = step === WEEKS_STEP;
  const answer = answers[step] || '';

  useEffect(() => {
    artRef.current = new Image();
    artRef.current.src = COVER;
  }, []);

  useEffect(() => {
    if (!dialogRef.current.open) return;
    dialogRef.current.scrollTop = 0;
    promptRef.current.focus({ preventScroll: true });
  }, [step, dialogRef]);

  const goToStep = (nextStep) => {
    setStatus('');
    setStep(nextStep);
  };

  const handleBack = () => {
    if (step === 0) {
      dialogRef.current.close();
      return;
    }
    goToStep(isPreview ? 0 : step - 1);
  };

  const handleNext = async () => {
    if (isPreview) {
      const link = document.createElement('a');
      link.download = 'I-am-fasting.png';
      link.href = card.src;
      link.click();
      setStatus(
        'You can also press and hold or right-click the image to save it.'
      );
      return;
    }
    const fields = isWeeks ? weekRefs.current : [inputRef.current];
    const hasGap = fields.some((field) => {
      if (!field.value.trim()) field.setCustomValidity(EMPTY_MESSAGE);
      return !field.reportValidity();
    });
    if (hasGap) return;
    if (step === PREVIEW_STEP - 1) {
      setIsBusy(true);
      try {
        await Promise.all([artRef.current.decode(), document.fonts.ready]);
        if (!dialogRef.current.open) return;
        setCard(
          renderFastingCard(artRef.current, [
            [CARD_STEPS[0].label, answers[0]],
            ...CARD_WEEKS.map((week, index) => [
              `${CARD_STEPS[WEEKS_STEP].label} · ${week.label}`,
              weeks[index],
            ]),
            [CARD_STEPS[2].label, answers[2]],
          ])
        );
      } catch (err) {
        console.log(err);
        setStatus('Unable to prepare your image. Please try again.');
        return;
      } finally {
        setIsBusy(false);
      }
    }
    goToStep(step + 1);
  };

  const handleAnswer = (event) => {
    event.target.setCustomValidity('');
    setAnswers(
      answers.map((saved, index) =>
        index === step ? event.target.value : saved
      )
    );
  };

  const handleWeek = (weekIndex) => (event) => {
    event.target.setCustomValidity('');
    setWeeks(
      weeks.map((saved, index) =>
        index === weekIndex ? event.target.value : saved
      )
    );
  };

  let backLabel = 'Close';
  if (isPreview) backLabel = 'Edit answers';
  else if (step > 0) backLabel = 'Back';
  let nextLabel = 'Next →';
  if (isPreview) nextLabel = 'Download PNG';
  else if (step === PREVIEW_STEP - 1) nextLabel = 'Preview card →';

  return (
    <dialog id="builder" ref={dialogRef} aria-labelledby="prompt">
      <button
        className="close"
        type="button"
        aria-label="Close card builder"
        onClick={() => dialogRef.current.close()}
      >
        ×
      </button>
      <small id="step">
        {isPreview ? 'One Desire Fast 2027' : `Step ${step + 1} of 3`}
      </small>
      <h3 id="prompt" ref={promptRef} tabIndex={-1}>
        {isPreview ? 'Your card' : CARD_STEPS[step].prompt}
      </h3>
      <form
        autoComplete="off"
        hidden={isPreview}
        onSubmit={(event) => event.preventDefault()}
      >
        <p id="help">{!isPreview && CARD_STEPS[step].help}</p>
        <textarea
          ref={inputRef}
          rows={4}
          maxLength={140}
          aria-labelledby="prompt"
          aria-describedby="help"
          spellCheck={false}
          required
          hidden={isWeeks}
          disabled={isWeeks}
          value={answer}
          onChange={handleAnswer}
        />
        <div id="counter" hidden={isWeeks}>
          {answer.length} / 140
        </div>
        <div id="weeks" hidden={!isWeeks}>
          {CARD_WEEKS.map((week, index) => (
            <label key={week.label}>
              {week.label}
              <input
                ref={(field) => {
                  weekRefs.current[index] = field;
                }}
                type="text"
                maxLength={70}
                placeholder={week.placeholder}
                required
                disabled={!isWeeks}
                value={weeks[index]}
                onChange={handleWeek(index)}
              />
            </label>
          ))}
        </div>
        <p className="privacy">
          All three answers, including your expectations, will appear on your
          card. Nothing is sent or saved online.
        </p>
      </form>
      <img
        id="result"
        hidden={!isPreview}
        src={card ? card.src : undefined}
        alt={card ? card.alt : 'Your fasting card'}
      />
      <p id="status" role="status">
        {status}
      </p>
      <footer>
        <button id="back" type="button" disabled={isBusy} onClick={handleBack}>
          {backLabel}
        </button>
        <button id="next" type="button" disabled={isBusy} onClick={handleNext}>
          {nextLabel}
        </button>
      </footer>
    </dialog>
  );
};

export default CardBuilder;
