export const packCard = (card) =>
  btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(card))))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

export const unpackCard = (text) =>
  JSON.parse(
    new TextDecoder().decode(
      Uint8Array.from(
        atob(text.replace(/-/g, '+').replace(/_/g, '/')),
        (char) => char.charCodeAt(0)
      )
    )
  );

console.assert(
  unpackCard(packCard({ n: 'Zoë 禱' })).n === 'Zoë 禱',
  'commitment link packing'
);

export const getFastText = (plan) =>
  (plan.fastOwn || '').trim() ||
  (plan.level === 'more'
    ? '1 meal a day, then liquids only. No social media.'
    : 'No meat, then 1 meal a day. No social media.');

export const getFeastText = (plan) =>
  [...plan.feast, (plan.feastOwn || '').trim()].filter(Boolean).join(' · ');

const wrapLines = (pen, text, width, maxLines) => {
  const lines = [];
  let line = '';
  text.split(/\s+/).forEach((word) => {
    const longer = line ? `${line} ${word}` : word;
    if (!line || pen.measureText(longer).width <= width) {
      line = longer;
    } else {
      lines.push(line);
      line = word;
    }
  });
  lines.push(line);
  if (lines.length > maxLines) {
    lines.length = maxLines;
    lines[maxLines - 1] += '…';
  }
  return lines;
};

const fillSpaced = (pen, text, x, y, align = 'left') => {
  pen.letterSpacing = '4px';
  pen.textAlign = align;
  pen.fillText(text.toUpperCase(), x, y);
  pen.letterSpacing = '0px';
  pen.textAlign = 'left';
};

// Draws on a 1080 by 1350 canvas; wordmark is optional until its image loads.
export const drawCommitmentCard = (canvas, { name, fast, feast, wordmark }) => {
  const pen = canvas.getContext('2d');

  const sky = pen.createLinearGradient(0, 0, 0, 480);
  sky.addColorStop(0, '#2b1a12');
  sky.addColorStop(0.5, '#86553a');
  sky.addColorStop(0.82, '#d98c3f');
  sky.addColorStop(1, '#f5e08a');
  pen.fillStyle = sky;
  pen.fillRect(0, 0, 1080, 1350);
  const glow = pen.createRadialGradient(760, 340, 0, 760, 340, 320);
  glow.addColorStop(0, 'rgba(251, 238, 176, 0.85)');
  glow.addColorStop(1, 'rgba(251, 238, 176, 0)');
  pen.fillStyle = glow;
  pen.fillRect(0, 0, 1080, 700);
  pen.fillStyle = '#fbeeb0';
  pen.beginPath();
  pen.arc(760, 340, 46, 0, Math.PI * 2);
  pen.fill();
  pen.fillStyle = '#3a2114';
  pen.beginPath();
  pen.moveTo(0, 400);
  pen.bezierCurveTo(300, 350, 640, 430, 1080, 380);
  pen.lineTo(1080, 1350);
  pen.lineTo(0, 1350);
  pen.fill();
  pen.fillStyle = '#21130c';
  pen.beginPath();
  pen.moveTo(0, 450);
  pen.bezierCurveTo(360, 400, 760, 500, 1080, 430);
  pen.lineTo(1080, 1350);
  pen.lineTo(0, 1350);
  pen.fill();

  pen.fillStyle = '#f6ece0';
  pen.font = "600 28px 'Inter', sans-serif";
  fillSpaced(pen, 'HMCC Hong Kong', 80, 104);
  fillSpaced(pen, 'ODF 2027', 1000, 104, 'right');
  if (wordmark) {
    pen.drawImage(wordmark, 80, 528, 760, 132);
  } else {
    pen.font = "400 116px 'Gilda Display', serif";
    pen.fillText('CONSECRATE', 76, 648);
  }

  const shownName = name.toUpperCase();
  pen.fillStyle = '#f5e08a';
  let size = 96;
  do {
    pen.font = `400 ${size}px 'Gilda Display', serif`;
    size -= 4;
  } while (pen.measureText(shownName).width > 920 && size > 40);
  pen.fillText(shownName, 80, 790);
  pen.fillStyle = '#f6ece0';
  pen.font = "400 38px 'Inter', sans-serif";
  pen.fillText('has committed to ODF 2027, 10 to 28 January.', 80, 850);

  [
    ['Fasting from', fast, 940, 2],
    ['Feasting on', feast, 1130, 3],
  ].forEach(([label, text, top, maxLines]) => {
    pen.fillStyle = '#f5e08a';
    pen.font = "700 26px 'Inter', sans-serif";
    fillSpaced(pen, label, 80, top);
    pen.fillStyle = '#f6ece0';
    pen.font = "400 42px 'Inter', sans-serif";
    wrapLines(pen, text, 920, maxLines).forEach((line, row) =>
      pen.fillText(line, 80, top + 58 + row * 54)
    );
  });
};
