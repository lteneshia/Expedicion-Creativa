function getCastSVG(low) {
  let out = '';

  // 1. Main Hero (Paleontologist, Robot, Director, Knight/Hero)
  const isRobot = low.includes('robot') || low.includes('cyborg') || low.includes('android');
  const isDirector = low.includes('director') || low.includes('filmmaker');
  const isKnight = low.includes('knight') || low.includes('warrior') || low.includes('sword');
  const suitColor = isRobot ? '#64748b' : isDirector ? '#1e293b' : isKnight ? '#94a3b8' : '#d97706';
  const skinColor = isRobot ? '#cbd5e1' : '#8d5524';
  const hasCam = low.includes('camera') || low.includes('photo') || low.includes('film');

  out += `
    <g id="heroRig" transform="translate(135, 134)">
      <rect x="6" y="48" width="9" height="28" rx="4" fill="#1e293b"/>
      <rect x="21" y="48" width="9" height="28" rx="4" fill="#1e293b"/>
      <rect x="2" y="18" width="32" height="34" rx="8" fill="${suitColor}"/>
      <circle cx="18" cy="6" r="13" fill="${skinColor}"/>
      <circle cx="23" cy="4" r="2.8" fill="${isRobot ? '#ef4444' : '#fff'}"/>
      ${!isRobot && !isDirector ? `<ellipse cx="18" cy="-5" rx="22" ry="5" fill="#78350f"/><path d="M7,-5 A11,10 0 0,1 29,-5 Z" fill="#78350f"/>` : ''}
      ${isDirector ? `<path d="M8,-4 L28,-8 L26,0 L8,0 Z" fill="#0f172a"/>` : ''}
      <g id="heroArm" transform="translate(24, 24)">
        <rect x="0" y="-3" width="22" height="7" rx="3" fill="${suitColor}"/>
        ${hasCam ? `<rect x="18" y="-8" width="18" height="14" rx="3" fill="#0f172a"/><circle cx="31" cy="-1" r="4.5" fill="#38bdf8"/><polygon id="camFlash" points="35,-1 95,-35 95,35" fill="#fef08a" opacity="0"/>`
          : isKnight ? `<rect x="20" y="-22" width="4" height="32" fill="#e2e8f0"/><rect x="15" y="2" width="14" height="4" fill="#fbbf24"/>`
          : `<line x1="20" y1="2" x2="42" y2="26" stroke="#cbd5e1" stroke-width="3.5"/><circle cx="44" cy="28" r="7" fill="#94a3b8"/>`}
      </g>
    </g>`;

  // 2. Spooky Skeleton / Zombie / Villain
  if (low.includes('zombie') || low.includes('skeleton') || low.includes('monster') || low.includes('villain')) {
    const zCol = low.includes('skeleton') ? '#f8fafc' : '#4d7c0f';
    out += `
      <g id="villainRig" transform="translate(335, 138)">
        <rect x="6" y="46" width="8" height="26" rx="3" fill="${zCol}"/>
        <rect x="20" y="46" width="8" height="26" rx="3" fill="${zCol}"/>
        <rect x="4" y="18" width="26" height="30" rx="6" fill="#3f3f46"/>
        <circle cx="17" cy="6" r="12" fill="${zCol}"/>
        <circle cx="12" cy="4" r="2.8" fill="#ef4444"/><circle cx="21" cy="4" r="2.8" fill="#ef4444"/>
        <line x1="4" y1="24" x2="-16" y2="18" stroke="${zCol}" stroke-width="6" stroke-linecap="round"/>
      </g>`;
  }

  // 3. T-Rex / Raptor / Dinosaur
  if (low.includes('dino') || low.includes('rex') || low.includes('raptor') || low.includes('dragon')) {
    const dCol = low.includes('dragon') ? '#991b1b' : '#15803d';
    out += `
      <g id="dinoRig" transform="translate(425, 122)">
        <path d="M45,45 Q98,28 125,52 L45,62 Z" fill="${dCol}"/>
        <ellipse cx="32" cy="48" rx="34" ry="22" fill="${dCol}"/>
        <rect x="16" y="62" width="12" height="26" rx="5" fill="#14532d"/>
        <rect x="38" y="62" width="12" height="26" rx="5" fill="#14532d"/>
        <rect x="-18" y="10" width="42" height="24" rx="9" fill="${dCol}"/>
        <rect id="dinoJaw" x="-14" y="36" width="34" height="9" rx="4" fill="#22c55e"/>
        <circle cx="-2" cy="18" r="4" fill="#facc15"/><circle cx="-4" cy="18" r="2" fill="#000"/>
      </g>`;
  }

  // 4. Triceratops (3 Horns + Frill)
  if (low.includes('triceratops') || low.includes('herbivore') || low.includes('horn')) {
    out += `
      <g id="trikeRig" transform="translate(380, 152)">
        <ellipse cx="45" cy="32" rx="36" ry="20" fill="#0369a1"/>
        <ellipse cx="14" cy="24" rx="14" ry="22" fill="#0284c7"/>
        <polygon points="4,16 -18,8 4,24" fill="#f8fafc"/><polygon points="4,26 -16,24 4,32" fill="#f8fafc"/>
        <rect x="24" y="46" width="10" height="18" fill="#075985"/><rect x="56" y="46" width="10" height="18" fill="#075985"/>
      </g>`;
  }

  // 5. Flying Pterodactyl / Bird / Bat
  if (low.includes('pterodactyl') || low.includes('bird') || low.includes('fly') || low.includes('bat')) {
    out += `
      <g id="flyerRig" transform="translate(260, 52)">
        <path id="wingPath" d="M-35,10 Q0,-18 35,10 Q0,2 -35,10 Z" fill="#7c2d12"/>
        <polygon points="10,8 34,12 10,16" fill="#ea580c"/>
      </g>`;
  }

  return out;
}
