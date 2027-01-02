import Screen, { Statement } from './Screen';
import { FAST_LEVELS, FAST_WEEKS, FEAST_WAYS } from './odf2027Content';

const PlanScreens = (props) => {
  const { plan, onChange } = props;
  const level = plan.level === 'more' ? 'more' : 'first';

  const handleToggleWay = (title) => () =>
    onChange({
      feast: plan.feast.includes(title)
        ? plan.feast.filter((chosen) => chosen !== title)
        : [...plan.feast, title],
    });

  return (
    <>
      <Screen
        className="lit-bottom"
        id="fast"
        photo="how-vessels"
        style={{ '--at-wide': 'right' }}
      >
        <div className="column">
          <h2 className="question">How do we fast?</h2>
          <Statement>A little further each week.</Statement>
          <div className="level" role="group" aria-label="Choose your fast">
            {FAST_LEVELS.map((option) => (
              <button
                type="button"
                aria-pressed={option.id === level}
                onClick={() => onChange({ level: option.id })}
                key={option.id}
              >
                {option.label}
              </button>
            ))}
          </div>
          <ol className="weeks" aria-live="polite">
            {FAST_WEEKS.map((week) => (
              <li key={week.week}>
                <span className="when">
                  {week.week} <span>{week.dates}</span>
                </span>
                <span className="what" key={level}>
                  {week[level]}
                </span>
              </li>
            ))}
          </ol>
          <p className="gist">
            And no social media, all three weeks. This is the suggested plan:
            shape it to what challenges you, and mind your health.
          </p>
          <p className="own">
            <label className="label" htmlFor="odf-fast-own">
              Or your own fast
            </label>
            <input
              className="line"
              id="odf-fast-own"
              type="text"
              maxLength={80}
              placeholder="What do you want to fast from?"
              value={plan.fastOwn || ''}
              onChange={(event) => onChange({ fastOwn: event.target.value })}
            />
          </p>
          <details>
            <summary>In the booklet’s words</summary>
            <p>
              Below is our suggested fasting plan, but you can customize
              according to what challenges you best, yet still taking into
              consideration your own health conditions.
            </p>
            <p>
              The purpose of fasting isn’t just eating less, but building our
              relationship with God. Consider fasting from other distractions
              (e.g., video games, social media) and evaluate over the weeks, as
              God may be challenging you to take a step of faith and fast from
              something harder so you can depend on Him more.
            </p>
          </details>
        </div>
      </Screen>

      <Screen className="lit-top" photo="feast-book">
        <div className="column">
          <h2 className="question">How do we feast?</h2>
          <Statement>
            While we fast, we feast on what enriches us spiritually.
          </Statement>
          <ul className="ways" aria-label="Choose what you will feast on">
            {FEAST_WAYS.map((way) => (
              <li key={way.title}>
                <button
                  className="way"
                  type="button"
                  aria-pressed={plan.feast.includes(way.title)}
                  onClick={handleToggleWay(way.title)}
                >
                  <strong>{way.title}</strong>
                  <span>{way.text}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="own">
            <label className="label" htmlFor="odf-feast-own">
              Or your own step
            </label>
            <input
              className="line"
              id="odf-feast-own"
              type="text"
              maxLength={60}
              placeholder="For example: daily SOAP, solitude and silence"
              value={plan.feastOwn || ''}
              onChange={(event) => onChange({ feastOwn: event.target.value })}
            />
          </p>
        </div>
      </Screen>
    </>
  );
};

export default PlanScreens;
