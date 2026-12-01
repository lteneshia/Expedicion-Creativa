function injectPaleoDecor() {
  const crestHost = document.getElementById('paleoCrest');
  if (!crestHost) return;

  crestHost.innerHTML = `
    <svg width="118" height="118" viewBox="0 0 140 140" style="filter:drop-shadow(0 5px 10px rgba(0,0,0,0.5));">
      <!-- Outer Brass & Obsidian Medallion -->
      <circle cx="70" cy="70" r="65" fill="#1c1f1d" stroke="#84764f" stroke-width="3.5"/>
      <circle cx="70" cy="70" r="58" fill="#176564" stroke="#aab192" stroke-width="1.5" stroke-dasharray="3 3"/>
      <circle cx="70" cy="70" r="47" fill="#222823" stroke="#84764f" stroke-width="1.5"/>

      <!-- Compass Points -->
      <polygon points="70,4 74,16 66,16" fill="#f3efe6"/>
      <polygon points="70,136 74,124 66,124" fill="#84764f"/>
      <polygon points="4,70 16,66 16,74" fill="#84764f"/>
      <polygon points="136,70 124,66 124,74" fill="#84764f"/>

      <!-- Botanical Fern Wreath -->
      <path d="M32,102 Q20,74 34,44 M28,88 L20,82 M27,74 L19,68 M29,60 L22,54" stroke="#aab192" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M108,102 Q120,74 106,44 M112,88 L120,82 M113,74 L121,68 M111,60 L118,54" stroke="#aab192" stroke-width="2" fill="none" stroke-linecap="round"/>

      <!-- Side-Profile Spinosaurus Skull -->
      <g transform="translate(22, 34)">
        <!-- Upper Cranium, Small Nasal Crest & Long Crocodilian Snout -->
        <path d="M88,18 L66,16 L54,23 L48,17 L42,24 L14,29 L8,35 L12,41 L20,39 L26,41 L58,39 L74,43 L88,36 Z"
              fill="#f3efe6" stroke="#1c1f1d" stroke-width="2" stroke-linejoin="round"/>
        <!-- Lower Jaw (Mandible) -->
        <path d="M12,49 L22,47 L58,47 L84,48 L86,41 L64,43 L14,45 Z"
              fill="#d9d7cf" stroke="#1c1f1d" stroke-width="1.8" stroke-linejoin="round"/>
        <!-- Conical Interlocking Teeth -->
        <path d="M13,40 L15,44 L17,40 M23,40 L25,44 L27,40 M32,40 L34,44 L36,40 M41,40 L43,44 L45,40 M50,40 L52,44 L54,40"
              stroke="#f7f3e8" stroke-width="1.4" fill="none" stroke-linecap="round"/>
        <path d="M18,46 L20,42 L22,46 M28,46 L30,42 L32,46 M37,46 L39,42 L41,46 M46,46 L48,42 L50,46"
              stroke="#e5dec9" stroke-width="1.3" fill="none" stroke-linecap="round"/>
        <!-- Theropod Skull Openings (Fenestrae & Orbit) -->
        <ellipse cx="77" cy="27" rx="4.5" ry="6" fill="#1c1f1d"/>
        <circle cx="64" cy="27" r="4.5" fill="#1c1f1d"/>
        <path d="M44,32 L55,27 L55,35 Z" fill="#1c1f1d"/>
        <ellipse cx="26" cy="32" rx="4" ry="1.8" fill="#1c1f1d"/>
      </g>

      <!-- Bottom Banner Ribbon -->
      <rect x="28" y="96" width="84" height="16" rx="4" fill="#f3efe6" stroke="#84764f" stroke-width="1.5"/>
      <text x="70" y="107" text-anchor="middle" font-family="Palatino Linotype, Georgia, serif" font-size="8.5" font-weight="bold" fill="#1c1f1d" letter-spacing="1">PALEO · ESPAÑOL</text>
    </svg>`;
}
