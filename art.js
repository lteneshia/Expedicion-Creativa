function buildSceneSVG(low) {
  const volc = low.includes('volcan') || low.includes('fire') || low.includes('fiery') || low.includes('lava');
  const lab = low.includes('lab') || low.includes('science') || low.includes('spaceship');
  const night = low.includes('night') || low.includes('zombie') || low.includes('storm') || low.includes('spooky');

  const skyTop = volc ? '#1c1f1d' : night ? '#0d1110' : lab ? '#172524' : '#176564';
  const skyBot = volc ? '#6e2618' : night ? '#1f2927' : lab ? '#2d3b39' : '#aab192';
  const ground = volc ? '#2b2419' : lab ? '#262928' : '#484631';

  return `
  <svg id="movieSvg" viewBox="0 0 600 280" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${skyTop}"/><stop offset="100%" stop-color="${skyBot}"/>
      </linearGradient>
      <linearGradient id="strataG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${ground}"/><stop offset="50%" stop-color="#332f22"/><stop offset="100%" stop-color="#1c1f1d"/>
      </linearGradient>
      <filter id="stageShadow" x="-10%" y="-10%" width="125%" height="125%">
        <feDropShadow dx="2" dy="4" stdDeviation="3" flood-color="#000" flood-opacity="0.5"/>
      </filter>
    </defs>
    <rect width="600" height="280" fill="url(#skyG)"/>
    <!-- Atmospheric Sun / Moon Glow -->
    <circle cx="95" cy="58" r="34" fill="${night ? '#f3efe6' : '#e5dec9'}" opacity="0.22"/>
    <circle cx="95" cy="58" r="20" fill="${night ? '#f3efe6' : '#f7f3e8'}" opacity="0.75"/>
    <!-- Distant Eroded Mesas & Ridges -->
    <polygon points="0,212 95,122 175,132 270,212" fill="#2c332d" opacity="0.65"/>
    <polygon points="210,212 330,115 415,125 540,212" fill="#222823" opacity="0.75"/>
    ${volc ? `
      <polygon points="285,212 445,52 605,212" fill="#1c1f1d"/>
      <polygon points="418,78 445,52 472,78 456,95 445,82 432,96" fill="#c2410c"/>
      <path d="M445,82 Q422,140 392,212" stroke="#ea580c" stroke-width="8" fill="none" stroke-linecap="round" opacity="0.85"/>
      <circle id="smoke1" cx="445" cy="40" r="18" fill="#84764f" opacity="0.45"/>
      <circle id="smoke2" cx="458" cy="24" r="25" fill="#aab192" opacity="0.3"/>
    ` : ''}
    <!-- Layered Sedimentary Rock Ground -->
    <rect y="208" width="600" height="72" fill="url(#strataG)"/>
    <line x1="0" y1="226" x2="600" y2="230" stroke="#84764f" stroke-width="1.5" opacity="0.35"/>
    <line x1="0" y1="248" x2="600" y2="244" stroke="#aab192" stroke-width="1" opacity="0.25"/>
    <g filter="url(#stageShadow)">
      ${getPropsSVG(low)}
      ${getCastSVG(low)}
    </g>
  </svg>`;
}
