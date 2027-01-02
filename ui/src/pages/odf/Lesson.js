const Lesson = (props) => {
  const { id, number, label, title, intro, illustration, pages } = props.lesson;

  return (
    <div className="track">
      <section className="lesson" id={id}>
        <div>
          <small>
            {number} &nbsp; / &nbsp; {label}
          </small>
          <h2>{title}</h2>
          {intro && <p>{intro}</p>}
          {illustration && (
            <svg
              className="illustration"
              viewBox={illustration.viewBox}
              aria-hidden="true"
            >
              <path className="ink" d={illustration.ink} />
              {illustration.star && (
                <use
                  href="#star"
                  x={illustration.star.x}
                  y={illustration.star.y}
                />
              )}
            </svg>
          )}
        </div>
        <div>
          <div className="stops">
            {pages.map((page, index) => {
              const stop = String(index + 1).padStart(2, '0');
              return (
                <button
                  type="button"
                  aria-label={`${stop} · ${page.title}`}
                  key={page.title}
                >
                  {stop}
                </button>
              );
            })}
          </div>
          <div className="pages">
            {pages.map((page) => (
              <article key={page.title}>
                <h3>{page.title}</h3>
                {page.body}
                {page.cite && <cite>{page.cite}</cite>}
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Lesson;
