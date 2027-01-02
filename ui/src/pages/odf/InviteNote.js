import { useRef, useState } from 'react';

const InviteNote = () => {
  const noteRef = useRef(null);
  const [status, setStatus] = useState('');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(noteRef.current.value);
      setStatus('Copied. You choose who to send it to.');
    } catch (err) {
      noteRef.current.select();
      setStatus('Use Copy on the selected message.');
    }
  };

  return (
    <>
      <label htmlFor="note">Make this message your own</label>
      <textarea
        id="note"
        ref={noteRef}
        rows={5}
        autoComplete="off"
        defaultValue="I’m joining One Desire Fast this January. I’ll be off social media, but you can call me. Would you like to walk and pray together this week?"
      />
      <button id="copy" type="button" onClick={handleCopy}>
        Copy message
      </button>
      <p role="status">{status}</p>
    </>
  );
};

export default InviteNote;
