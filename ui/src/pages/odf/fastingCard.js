const TEXT_WIDTH = 910;

const wrapLines = (pen, text) => {
  const lines = [];
  let line = '';
  text
    .trim()
    .split(/\s+/)
    .forEach((word) => {
      if (line && pen.measureText(`${line} ${word}`).width > TEXT_WIDTH) {
        lines.push(line);
        line = '';
      }
      if (line) line += ' ';
      [...word].forEach((char) => {
        if (pen.measureText(line + char).width > TEXT_WIDTH) {
          lines.push(line);
          line = '';
        }
        line += char;
      });
    });
  lines.push(line);
  return lines;
};

// entries is a list of [label, text]; the card grows with the text.
const renderFastingCard = (art, entries) => {
  const canvas = document.createElement('canvas');
  const pen = canvas.getContext('2d');
  pen.font = "38px 'DM Sans'";
  const blocks = entries.map(([label, text]) => ({
    label,
    lines: wrapLines(pen, text),
  }));
  canvas.width = 1080;
  canvas.height =
    810 +
    blocks.reduce((total, block) => total + 115 + 52 * block.lines.length, 0);

  const gradient = pen.createLinearGradient(0, 0, 900, canvas.height);
  gradient.addColorStop(0, '#371f13');
  gradient.addColorStop(0.54, '#804425');
  gradient.addColorStop(1, '#311b12');
  pen.fillStyle = gradient;
  pen.fillRect(0, 0, 1080, canvas.height);
  pen.strokeStyle = '#f7c580';
  pen.strokeRect(32, 32, 1016, canvas.height - 64);
  pen.drawImage(art, 76, 56, 928, 522);
  pen.textAlign = 'center';
  pen.fillStyle = '#fff7e6';
  pen.font = "80px 'Cormorant Garamond'";
  pen.fillText('I am fasting', 540, 660);
  pen.font = "28px 'DM Sans'";
  pen.fillText('10 – 28 JANUARY 2027', 540, 711);

  let y = 750;
  blocks.forEach(({ label, lines }) => {
    pen.fillStyle = '#ffda9659';
    pen.fillRect(80, y, 920, 1);
    pen.fillStyle = '#ffda96';
    pen.font = "bold 29px 'DM Sans'";
    pen.fillText(label.toUpperCase(), 540, y + 55);
    pen.fillStyle = '#fff7e6';
    pen.font = "38px 'DM Sans'";
    y += 111;
    lines.forEach((line) => {
      pen.fillText(line, 540, y);
      y += 52;
    });
    y += 4;
  });

  return {
    src: canvas.toDataURL('image/png'),
    alt: `I am fasting. ${blocks
      .map((block) => `${block.label} — ${block.lines.join(' ')}`)
      .join('. ')}`,
  };
};

export default renderFastingCard;
