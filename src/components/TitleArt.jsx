// Hand-lettered condensed capitals for the three opening titles.
// The shared cap height is 100 units. Each glyph has its own advance width.
const letters = {
  ' ': [16, ''],
  '.': [19, 'M0 81h19v19H0z'],
  A: [59, 'M0 100 15 0h29l15 100H39l-2.5-20h-15L19 100zm23-36h12l-6-48z'],
  B: [55, 'M0 0h28q26 0 26 24v6q0 14-11 18 12 4 12 20v7q0 25-26 25H0zm20 17v23h6q8 0 8-9v-5q0-9-8-9zm0 40v26h7q8 0 8-9v-7q0-10-8-10z'],
  C: [55, 'M55 37H35V26q0-10-7.5-10T20 26v48q0 10 7.5 10T35 74V61h20v12q0 28-27.5 28T0 73V27Q0-1 27.5-1T55 27z'],
  Y: [58, 'M0 0h21l9 40 9-40h19L39 62v38H19V62z'],
  D: [55, 'M0 0h27Q55 0 55 28v44q0 28-28 28H0zm20 17v66h6q9 0 9-11V28q0-11-9-11z'],
  E: [46, 'M0 0h46v17H20v23h23v17H20v26h26v17H0z'],
  F: [46, 'M0 0h46v17H20v25h23v17H20v41H0z'],
  H: [55, 'M0 0h20v40h15V0h20v100H35V58H20v42H0z'],
  I: [20, 'M0 0h20v100H0z'],
  L: [44, 'M0 0h20v83h24v17H0z'],
  M: [76, 'M0 0h29l9 61L47 0h29v100H58V31L47 100H29L18 31v69H0z'],
  N: [57, 'M0 0h22l17 56V0h18v100H36L18 41v59H0z'],
  O: [56, 'M0 27Q0-1 28-1t28 28v46q0 28-28 28T0 73zm20 47q0 10 8 10t8-10V26q0-10-8-10t-8 10z'],
  P: [54, 'M0 0h28q26 0 26 26v10q0 26-26 26h-8v38H0zm20 17v28h6q8 0 8-10v-8q0-10-8-10z'],
  R: [56, 'M0 0h28q27 0 27 25v8q0 14-11 18 11 4 11 19v17q0 9 1 13H36q-1-3-1-13V69q0-10-10-10h-5v41H0zm20 17v25h6q9 0 9-10v-6q0-9-9-9z'],
  S: [54, 'M53 32H34v-7q0-10-7.5-10T19 24q0 8 10 15l10 8q15 11 15 28 0 26-27 26Q0 101 0 75V65h19v10q0 10 8 10t8-10q0-8-10-15l-10-8Q0 41 0 25 0-1 27-1q26 0 26 26z'],
  T: [52, 'M0 0h52v17H36v83H16V17H0z'],
  U: [55, 'M0 0h20v74q0 10 7.5 10T35 74V0h20v73q0 28-27.5 28T0 73z'],
  V: [58, 'M0 0h20l10 75 9-75h19L42 100H16z'],
  W: [84, 'M0 0h20l6 70 7-70h19l7 70 6-70h19L72 100H48l-6-59-6 59H12z'],
};

function lineArt(text) {
  let offset = 0;
  const paths = [...text.toUpperCase()].map((char, index) => {
    const [width, path] = letters[char];
    const x = offset;
    offset += width + 5;
    return path && <path key={index} transform={'translate(' + x + ')'} d={path}
      fill={char === '.' ? 'var(--accent)' : 'currentColor'} fillRule="evenodd" />;
  });
  return { width: offset - 5, paths };
}

export default function TitleArt({ lines }) {
  if (lines.some(line => [...line.toUpperCase()].some(char => !letters[char]))) {
    return lines.join(' ');
  }
  const rows = lines.map(lineArt);
  const width = Math.max(635, ...rows.map(row => row.width));
  return <>
    <span className="sr-only">{lines.join(' ')}</span>
    <svg aria-hidden="true" viewBox={'0 -1 ' + width + ' 211'} width="100%">
      {rows[0].paths}
      <g transform="translate(0 109)">{rows[1].paths}</g>
    </svg>
  </>;
}
