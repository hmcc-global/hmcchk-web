import Screen, { Statement } from './Screen';
import { FAST_DATES, FIRST_DATE } from './odf2027Content';

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const LONG_DATE = new Intl.DateTimeFormat('en-GB', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
});

const PrayerTracker = (props) => {
  const { prayed, expect, daysToStart, onChange } = props;

  const handleToggleDay = (date) => () =>
    onChange({
      prayed: prayed.includes(date)
        ? prayed.filter((prayedDate) => prayedDate !== date)
        : [...prayed, date],
    });

  return (
    <Screen className="lit-top" photo="track-dawn">
      <div className="column">
        <h2 className="question">Prayer tracker</h2>
        <Statement>Mark off each day after you pray.</Statement>
        <div className="days" role="group" aria-label="January 2027">
          {WEEKDAYS.map((letter, index) => (
            <span aria-hidden="true" key={index}>
              {letter}
            </span>
          ))}
          {FAST_DATES.map((date) => (
            <button
              className="day"
              type="button"
              disabled={date > FIRST_DATE - daysToStart}
              aria-label={LONG_DATE.format(new Date(2027, 0, date))}
              aria-pressed={prayed.includes(date)}
              onClick={handleToggleDay(date)}
              key={date}
            >
              {date}
            </button>
          ))}
        </div>
        <p className="gist" aria-live="polite">
          {daysToStart > 0
            ? 'Kickoff is Sunday 10 January. We break fast on Thursday 28 January.'
            : `${prayed.length} of ${FAST_DATES.length} days prayed.`}
        </p>
        <p className="own">
          <label className="label" htmlFor="odf-expect">
            How do you expect God to work throughout ODF 2027?
          </label>
          <textarea
            className="line"
            id="odf-expect"
            rows={2}
            placeholder="What do you want to be praying for? Kept on this device, off your card."
            value={expect || ''}
            onChange={(event) => onChange({ expect: event.target.value })}
          />
        </p>
      </div>
    </Screen>
  );
};

export default PrayerTracker;
