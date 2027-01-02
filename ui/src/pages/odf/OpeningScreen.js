import { useEffect, useRef, useState } from 'react';
import Screen, { scrollToSection } from './Screen';
import { IMAGES } from './odf2027Content';

const OpeningScreen = (props) => {
  const { name, sharedCard, countdown, nameRef, onCommit } = props;
  const [draftName, setDraftName] = useState('');
  const [hasNameError, setHasNameError] = useState(false);
  const committedRef = useRef(null);
  const shouldMoveFocus = useRef(false);
  const isCommitted = Boolean(name);

  useEffect(() => {
    if (!shouldMoveFocus.current) return;
    shouldMoveFocus.current = false;
    (isCommitted ? committedRef : nameRef).current.focus();
  }, [isCommitted, nameRef]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = draftName.trim();
    if (!trimmedName) {
      setHasNameError(true);
      nameRef.current.focus();
      return;
    }
    shouldMoveFocus.current = true;
    onCommit(trimmedName);
  };

  const handleChangeName = () => {
    setDraftName(name);
    shouldMoveFocus.current = true;
    onCommit('');
  };

  return (
    <Screen className="opening" id="opening" photo="hero-sundown">
      <div className="above">
        <p className="run-head">
          <span>ODF 2027</span>
          <span>{countdown}</span>
        </p>
        <h1 className="column">
          <img
            className="wordmark"
            src={`${IMAGES}/wordmark.png`}
            width="1489"
            height="258"
            alt="Consecrate"
          />
        </h1>
      </div>
      <div className="below column">
        {sharedCard ? (
          <>
            <p className="lead">
              <strong>{sharedCard.name}</strong> has committed to ODF 2027. Will
              you join?
            </p>
            <p className="their-plan">
              {`Fasting from: ${sharedCard.fast}\nFeasting on: ${sharedCard.feast}`}
            </p>
          </>
        ) : (
          <p className="lead">
            <strong>Nineteen days</strong> set apart for God, as a church. From
            sundown on Sunday 10 January to sundown on Thursday 28 January.
          </p>
        )}
        <form
          className="commit"
          hidden={isCommitted}
          noValidate
          onSubmit={handleSubmit}
        >
          <label htmlFor="odf-name">Name</label>
          <input
            className="field"
            id="odf-name"
            ref={nameRef}
            name="name"
            type="text"
            maxLength={40}
            autoComplete="name"
            aria-required="true"
            aria-invalid={hasNameError}
            aria-describedby="odf-name-error odf-name-note"
            placeholder="Write your name to commit"
            value={draftName}
            onChange={(event) => {
              setDraftName(event.target.value);
              setHasNameError(false);
            }}
          />
          <p
            className="error"
            id="odf-name-error"
            role="alert"
            hidden={!hasNameError}
          >
            Write your name first, then commit.
          </p>
          <button className="button" type="submit">
            I commit to the fast
          </button>
          <p className="note" id="odf-name-note">
            Your name stays on this device.
          </p>
        </form>
        <div
          className="committed"
          ref={committedRef}
          tabIndex={-1}
          hidden={!isCommitted}
        >
          <p className="who">{name}</p>
          <p className="lead">has committed to ODF 2027.</p>
          <p className="actions">
            <a
              className="button"
              href="#fast"
              onClick={scrollToSection('fast')}
            >
              Plan your fast
            </a>
            <button
              className="text-button"
              type="button"
              onClick={handleChangeName}
            >
              Change the name
            </button>
          </p>
        </div>
      </div>
    </Screen>
  );
};

export default OpeningScreen;
