import { Fragment, useEffect, useRef, useState } from 'react';
import { IMAGES } from './odf2027Content';

export const scrollToSection = (id) => (event) => {
  event.preventDefault();
  document.getElementById(id).scrollIntoView();
};

export const Statement = (props) => {
  const { as: Tag = 'p', children } = props;

  return (
    <Tag className="statement">
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {children.split(' ').map((word, index) => (
          <Fragment key={index}>
            <span className="word" style={{ '--w': index }}>
              {word}
            </span>{' '}
          </Fragment>
        ))}
      </span>
    </Tag>
  );
};

const Screen = (props) => {
  const {
    as: Tag = 'section',
    className = '',
    photo,
    style,
    children,
    ...rest
  } = props;
  const screenRef = useRef(null);
  const [hasArrived, setHasArrived] = useState(false);

  useEffect(() => {
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasArrived(true);
          watch.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    watch.observe(screenRef.current);
    return () => watch.disconnect();
  }, []);

  return (
    <Tag
      ref={screenRef}
      className={`screen ${className}${hasArrived ? ' in' : ''}`}
      style={{
        '--photo': `url(${IMAGES}/${photo}.jpg)`,
        '--photo-wide': `url(${IMAGES}/${photo}-wide.jpg)`,
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export default Screen;
