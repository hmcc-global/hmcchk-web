import { useEffect, useRef, useState } from 'react';
import Screen, { Statement } from './Screen';
import { packCard } from './commitmentCard';
import { SHARE_TIPS } from './odf2027Content';

const CARD_FILE_NAME = 'odf-2027-commitment.png';

const ShareScreen = (props) => {
  const { cardRef, cardLabel, name, fast, feast, onNeedName } = props;
  const [status, setStatus] = useState(
    'The card and link carry your name and plan. Nothing is uploaded.'
  );
  const [linkUrl, setLinkUrl] = useState('');
  const linkRef = useRef(null);

  useEffect(() => {
    if (linkUrl) linkRef.current.select();
  }, [linkUrl]);

  const handleShareImage = () => {
    if (!name) {
      onNeedName();
      return;
    }
    cardRef.current.toBlob(async (blob) => {
      if (!blob) {
        setStatus('The image could not be made here. Copy your link instead.');
        return;
      }
      const file = new File([blob], CARD_FILE_NAME, { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: 'ODF 2027' });
          setStatus('Shared.');
        } catch (err) {
          console.log(err);
        }
        return;
      }
      const download = document.createElement('a');
      download.href = URL.createObjectURL(blob);
      download.download = CARD_FILE_NAME;
      download.click();
      setTimeout(() => URL.revokeObjectURL(download.href), 1000);
      setStatus(`Saved to your downloads as ${CARD_FILE_NAME}.`);
    }, 'image/png');
  };

  const handleCopyLink = async () => {
    if (!name) {
      onNeedName();
      return;
    }
    const { origin, pathname } = window.location;
    const url = `${origin}${pathname}?card=${packCard({
      n: name,
      f: fast,
      e: feast,
    })}`;
    try {
      await navigator.clipboard.writeText(url);
      setStatus('Link copied.');
    } catch (err) {
      setLinkUrl(url);
      setStatus('Copy the link below.');
    }
  };

  return (
    <Screen className="share" id="share" photo="share-cups">
      <div className="column">
        <div>
          <h2 className="question">Sharing with others</h2>
          <Statement>Fasting is not an isolating experience.</Statement>
        </div>
        <figure className="share-card">
          <canvas
            ref={cardRef}
            width="1080"
            height="1350"
            role="img"
            aria-label={cardLabel}
          />
        </figure>
        <div>
          <p className="actions">
            <button className="button" type="button" onClick={handleShareImage}>
              {name ? 'Share my card' : 'Write your name first'}
            </button>
            <button
              className="text-button"
              type="button"
              onClick={handleCopyLink}
            >
              Copy my link
            </button>
          </p>
          <p className="note" role="status">
            {status}
          </p>
          <input
            className="line"
            ref={linkRef}
            type="text"
            readOnly
            aria-label="Your link"
            hidden={!linkUrl}
            value={linkUrl}
          />
          <ul
            className="tips ways"
            tabIndex={0}
            aria-label="Three ways to share your fast"
          >
            {SHARE_TIPS.map((tip) => (
              <li key={tip.title}>
                <strong>{tip.title}</strong>
                {tip.text}
              </li>
            ))}
          </ul>
          <details>
            <summary>In the booklet’s words</summary>
            <p>
              Fasting is not an isolating experience. We want to still love and
              be intentional with friends and family during ODF, therefore it’s
              important to communicate with them about your fast.
            </p>
            <p>
              Share your conviction and what you’re praying for during the fast.
              It keeps the focus on God, and it’s a great way to share your
              faith, especially with pre-Christian friends!
            </p>
            <p>
              Before starting, let people know you’ll be off of social media
              &amp; share an alternative way to reach you. This helps eliminate
              distractions without losing touch.
            </p>
            <p>
              Beyond meals, find ways to connect and serve others, like going
              for a walk, playing board games, or running errands together.
            </p>
          </details>
        </div>
      </div>
    </Screen>
  );
};

export default ShareScreen;
