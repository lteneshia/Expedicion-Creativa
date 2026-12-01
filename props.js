function getPropsSVG(low) {
  let out = '';

  // 1. Prehistoric Trees, Ferns & Flowers
  if (low.includes('tree') || low.includes('jungle') || low.includes('forest') || low.includes('plant') || low.includes('fern')) {
    out += `
      <g>
        <rect x="48" y="135" width="12" height="78" fill="#78350f"/>
        <circle cx="54" cy="128" r="38" fill="#065f46"/><circle cx="32" cy="140" r="26" fill="#047857"/>
        <rect x="530" y="120" width="14" height="92" fill="#78350f"/>
        <circle cx="537" cy="112" r="46" fill="#065f46"/><circle cx="505" cy="130" r="32" fill="#10b981"/>
        <path d="M90,212 Q80,185 65,192 M90,212 Q102,182 118,192" stroke="#22c55e" stroke-width="5" fill="none"/>
      </g>`;
  }

  // 2. Camp Tent & Campfire
  if (low.includes('tent') || low.includes('camp') || low.includes('fire')) {
    out += `
      <g transform="translate(25, 162)">
        <polygon points="0,50 38,0 76,50" fill="#ea580c"/>
        <polygon points="26,50 38,16 50,50" fill="#1e293b"/>
        <polygon id="campFlame" points="92,50 100,26 108,50" fill="#facc15"/>
      </g>`;
  }

  // 3. Spaceship / Portal / STEM Lab Gear
  if (low.includes('spaceship') || low.includes('ufo') || low.includes('alien') || low.includes('portal')) {
    out += `
      <g id="ufoRig" transform="translate(290, 48)">
        <ellipse cx="0" cy="0" rx="44" ry="13" fill="#94a3b8"/>
        <path d="M-20,-6 A20,16 0 0,1 20,-6 Z" fill="#38bdf8" opacity="0.8"/>
        <polygon points="-18,12 18,12 36,95 -36,95" fill="#38bdf8" opacity="0.22"/>
      </g>`;
  }

  // 4. Glowing Crystals / Treasure Chest
  if (low.includes('crystal') || low.includes('gem') || low.includes('treasure') || low.includes('gold')) {
    out += `
      <g transform="translate(310, 184)">
        <polygon points="0,28 8,0 16,28" fill="#a855f7"/>
        <polygon points="12,28 22,6 30,28" fill="#38bdf8"/>
        <rect x="34" y="10" width="28" height="18" rx="3" fill="#b45309" stroke="#fbbf24" stroke-width="2"/>
      </g>`;
  }

  // 5. Fossil Bones & Skull Dig Site
  if (low.includes('bone') || low.includes('fossil') || low.includes('dig') || low.includes('skull')) {
    out += `
      <g>
        <ellipse cx="255" cy="220" rx="54" ry="18" fill="#78350f"/>
        <path d="M222,214 Q230,188 240,214 M240,214 Q248,186 258,214 M258,214 Q266,190 275,214" stroke="#f8fafc" stroke-width="5.5" fill="none" stroke-linecap="round"/>
        <circle cx="294" cy="206" r="13" fill="#f8fafc"/><circle cx="298" cy="204" r="3" fill="#0f172a"/>
      </g>`;
  }

  // 6. Spooky Slime / Monster Ooze Splash
  if (low.includes('slime') || low.includes('ooze') || low.includes('blood') || low.includes('gore') || low.includes('goo')) {
    out += `
      <g>
        <ellipse cx="345" cy="216" rx="46" ry="12" fill="#84cc16" opacity="0.85"/>
        <circle cx="330" cy="212" r="7" fill="#a3e635"/><circle cx="362" cy="214" r="5" fill="#bef264"/>
      </g>`;
  }

  // 7. Dramatic Lightning Bolt
  if (low.includes('lightning') || low.includes('storm') || low.includes('thunder')) {
    out += `<polygon id="boltFx" points="350,0 325,85 352,85 330,175 385,72 355,72" fill="#fef08a" opacity="0.85"/>`;
  }

  return out;
}
