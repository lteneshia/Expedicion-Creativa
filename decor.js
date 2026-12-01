function injectPaleoDecor() {
  const crestHost = document.getElementById('paleoCrest');
  if (!crestHost) return;

  crestHost.innerHTML = `
    <svg width="132" height="132" viewBox="0 0 160 160" style="filter:drop-shadow(0 6px 14px rgba(0,0,0,0.6));">
      <!-- Outer Brass & Obsidian Medallion -->
      <circle cx="80" cy="80" r="74" fill="#1c1f1d" stroke="#84764f" stroke-width="4"/>
      <circle cx="80" cy="80" r="66" fill="#176564" stroke="#aab192" stroke-width="1.5" stroke-dasharray="4 3"/>
      <circle cx="80" cy="80" r="54" fill="#23261f" stroke="#84764f" stroke-width="2"/>

      <!-- Compass Star Points -->
      <polygon points="80,4 85,18 75,18" fill="#f5f1e6"/>
      <polygon points="80,156 85,142 75,142" fill="#84764f"/>
      <polygon points="4,80 18,75 18,85" fill="#84764f"/>
      <polygon points="156,80 142,75 142,85" fill="#84764f"/>

      <!-- Prehistoric Fern Wreath -->
      <path d="M36,112 Q22,82 38,48 M32,96 L23,89 M30,80 L21,73 M33,64 L25,57" stroke="#aab192" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <path d="M124,112 Q138,82 122,48 M128,96 L137,89 M130,80 L139,73 M127,64 L135,57" stroke="#aab192" stroke-width="2.2" fill="none" stroke-linecap="round"/>

      <!-- Anatomical Spinosaurus Skull -->
      <g transform="translate(28, 34)">
        <path d="M98,18 L74,16 L60,24 L53,17 L46,25 L14,31 L7,37 L11,44 L20,42 L27,44 L64,42 L82,46 L98,38 Z"
              fill="#f5f1e6" stroke="#1c1f1d" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M12,53 L24,51 L64,51 L93,52 L95,44 L71,46 L14,48 Z"
              fill="#e6dec8" stroke="#1c1f1d" stroke-width="2" stroke-linejoin="round"/>
        <!-- Conical Teeth -->
        <path d="M14,43 L16,48 L18,43 M25,43 L27,48 L29,43 M36,43 L38,48 L40,43 M47,43 L49,48 L51,43 M58,43 L60,48 L62,43"
              stroke="#fcfaf4" stroke-width="1.5" fill="none" stroke-linecap="round"/>
        <!-- Skull Fenestrae & Eye Orbit -->
        <ellipse cx="86" cy="28" rx="5" ry="6.5" fill="#1c1f1d"/>
        <circle cx="71" cy="28" r="5" fill="#1c1f1d"/>
        <path d="M49,34 L61,28 L61,37 Z" fill="#1c1f1d"/>
        <ellipse cx="28" cy="34" rx="4.5" ry="2" fill="#1c1f1d"/>
      </g>

      <!-- Open Field Journal & Brass Magnifying Glass -->
      <path d="M44,96 Q62,90 80,98 Q98,90 116,96 L112,112 Q96,106 80,114 Q64,106 48,112 Z" fill="#f5f1e6" stroke="#84764f" stroke-width="1.8"/>
      <line x1="80" y1="98" x2="80" y2="114" stroke="#84764f" stroke-width="1.5"/>
      <circle cx="106" cy="84" r="11" fill="#239dab" fill-opacity="0.45" stroke="#f5f1e6" stroke-width="2.5"/>
      <line x1="114" y1="92" x2="124" y2="102" stroke="#84764f" stroke-width="4" stroke-linecap="round"/>

      <!-- Engraved Banner -->
      <rect x="34" y="116" width="92" height="18" rx="4" fill="#f5f1e6" stroke="#84764f" stroke-width="1.8"/>
      <text x="80" y="128" text-anchor="middle" font-family="Cinzel, Georgia, serif" font-size="9" font-weight="bold" fill="#1c1f1d" letter-spacing="1.2">PALEO · ESPAÑOL</text>
    </svg>`;
}
