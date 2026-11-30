/* =====================================================================
   ILLUSTRATIONS (room scenes) for the Virtual Tour and Detective games
   ===================================================================== */

window.SCENES = (function () {
  const floor = (y, w, h, c1, c2) => `
    <rect y="${y}" width="${w}" height="${h - y}" fill="${c1}"/>
    <g opacity=".35" stroke="${c2}" stroke-width="2">
      ${Array.from({ length: 9 }, (_, i) => `<line x1="${i * w / 8}" y1="${y}" x2="${i * w / 8 - 60}" y2="${h}"/>`).join('')}
    </g>`;

  return {
    /* ---------------- VIRTUAL TOUR (800 x 500) ---------------- */
    tourLab: `
<svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Computer laboratory">
  <defs><linearGradient id="tl-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dbeafe"/><stop offset="1" stop-color="#eff6ff"/></linearGradient></defs>
  <rect width="800" height="340" fill="url(#tl-wall)"/>
  ${floor(340, 800, 500, '#cbd5e1', '#94a3b8')}
  <rect x="640" y="40" width="120" height="40" rx="10" fill="#fff" stroke="#cbd5e1" stroke-width="3"/>
  <line x1="655" y1="66" x2="745" y2="66" stroke="#93c5fd" stroke-width="4" stroke-linecap="round"/>
  <circle cx="90" cy="70" r="28" fill="#fff" stroke="#64748b" stroke-width="4"/>
  <line x1="90" y1="70" x2="90" y2="52" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
  <line x1="90" y1="70" x2="104" y2="76" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
  <rect x="235" y="40" width="330" height="140" rx="10" fill="#fff" stroke="#94a3b8" stroke-width="5"/>
  <rect x="390" y="28" width="20" height="14" fill="#64748b"/>
  <line x1="265" y1="80" x2="500" y2="80" stroke="#6366f1" stroke-width="8" stroke-linecap="round"/>
  <line x1="265" y1="110" x2="460" y2="110" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>
  <line x1="265" y1="138" x2="400" y2="138" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>
  <g>
    <rect x="60" y="262" width="215" height="18" rx="5" fill="#475569"/>
    <rect x="75" y="280" width="10" height="70" fill="#475569"/><rect x="250" y="280" width="10" height="70" fill="#475569"/>
    <rect x="105" y="182" width="120" height="74" rx="8" fill="#1e293b"/>
    <rect x="113" y="190" width="104" height="56" rx="4" fill="#38bdf8"/>
    <rect x="150" y="256" width="30" height="8" fill="#1e293b"/>
    <rect x="110" y="266" width="110" height="9" rx="3" fill="#0f172a"/>
  </g>
  <g>
    <rect x="525" y="262" width="215" height="18" rx="5" fill="#475569"/>
    <rect x="540" y="280" width="10" height="70" fill="#475569"/><rect x="715" y="280" width="10" height="70" fill="#475569"/>
    <rect x="570" y="182" width="120" height="74" rx="8" fill="#1e293b"/>
    <rect x="578" y="190" width="104" height="56" rx="4" fill="#a5b4fc"/>
    <rect x="615" y="256" width="30" height="8" fill="#1e293b"/>
    <rect x="575" y="266" width="110" height="9" rx="3" fill="#0f172a"/>
  </g>
  <rect x="315" y="318" width="170" height="16" rx="5" fill="#b45309"/>
  <rect x="325" y="334" width="150" height="80" rx="6" fill="#92400e"/>
  <rect x="360" y="296" width="70" height="22" rx="4" fill="#334155"/>
  <rect x="368" y="300" width="54" height="14" rx="2" fill="#7dd3fc"/>
</svg>`,

    tourLibrary: `
<svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="School library">
  <rect width="800" height="340" fill="#fef3c7"/>
  ${floor(340, 800, 500, '#d6d3d1', '#a8a29e')}
  <rect x="45" y="50" width="230" height="290" rx="8" fill="#78350f"/>
  ${[90, 170, 250].map(y => `<rect x="58" y="${y + 50}" width="204" height="10" fill="#451a03"/>`).join('')}
  ${[['#ef4444', 70, 98], ['#3b82f6', 96, 104], ['#10b981', 120, 94], ['#f59e0b', 148, 108], ['#8b5cf6', 174, 100], ['#ec4899', 200, 96], ['#06b6d4', 226, 104]].map(([c, x, y]) => `<rect x="${x}" y="${y}" width="22" height="${140 - y}" rx="2" fill="${c}"/>`).join('')}
  ${[['#06b6d4', 70, 178], ['#f97316', 96, 184], ['#6366f1', 122, 176], ['#22c55e', 150, 182], ['#e11d48', 178, 180], ['#0ea5e9', 206, 178]].map(([c, x, y]) => `<rect x="${x}" y="${y}" width="24" height="${220 - y}" rx="2" fill="${c}"/>`).join('')}
  ${[['#a855f7', 72, 258], ['#facc15', 100, 262], ['#14b8a6', 126, 256], ['#f43f5e', 154, 260]].map(([c, x, y]) => `<rect x="${x}" y="${y}" width="24" height="${300 - y}" rx="2" fill="${c}"/>`).join('')}
  <rect x="555" y="70" width="190" height="140" rx="14" fill="#bae6fd" stroke="#0284c7" stroke-width="7"/>
  <line x1="650" y1="70" x2="650" y2="210" stroke="#0284c7" stroke-width="5"/>
  <line x1="555" y1="140" x2="745" y2="140" stroke="#0284c7" stroke-width="5"/>
  <circle cx="600" cy="105" r="16" fill="#fde047" opacity=".85"/>
  <ellipse cx="416" cy="320" rx="135" ry="28" fill="#b45309"/>
  <rect x="404" y="320" width="24" height="70" fill="#78350f"/>
  <ellipse cx="416" cy="392" rx="50" ry="10" fill="#78350f"/>
  <rect x="380" y="298" width="42" height="12" rx="2" fill="#ef4444" transform="rotate(-8 400 304)"/>
  <rect x="440" y="300" width="36" height="10" rx="2" fill="#3b82f6"/>
  <rect x="275" y="350" width="50" height="60" rx="8" fill="#a16207"/>
  <rect x="510" y="350" width="50" height="60" rx="8" fill="#a16207"/>
</svg>`,

    tourStudio: `
<svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Photo studio">
  <rect width="800" height="340" fill="#fae8ff"/>
  ${floor(340, 800, 500, '#e2e8f0', '#cbd5e1')}
  <rect x="250" y="40" width="300" height="20" rx="10" fill="#475569"/>
  <rect x="265" y="58" width="270" height="250" fill="#ffffff" stroke="#e2e8f0" stroke-width="3"/>
  <path d="M265 250 Q400 225 535 250 L560 380 L240 380 Z" fill="#f8fafc"/>
  <line x1="144" y1="170" x2="144" y2="370" stroke="#334155" stroke-width="7"/>
  <line x1="144" y1="370" x2="110" y2="400" stroke="#334155" stroke-width="6"/>
  <line x1="144" y1="370" x2="178" y2="400" stroke="#334155" stroke-width="6"/>
  <polygon points="98,100 190,100 210,170 78,170" fill="#fef08a" stroke="#ca8a04" stroke-width="4"/>
  <ellipse cx="144" cy="170" rx="66" ry="8" fill="#fde047" opacity=".7"/>
  <line x1="648" y1="230" x2="615" y2="400" stroke="#1e293b" stroke-width="6"/>
  <line x1="648" y1="230" x2="681" y2="400" stroke="#1e293b" stroke-width="6"/>
  <line x1="648" y1="230" x2="648" y2="405" stroke="#1e293b" stroke-width="6"/>
  <rect x="605" y="185" width="86" height="52" rx="10" fill="#0f172a"/>
  <rect x="620" y="175" width="24" height="12" rx="3" fill="#0f172a"/>
  <circle cx="648" cy="211" r="18" fill="#38bdf8" stroke="#94a3b8" stroke-width="4"/>
  <circle cx="648" cy="211" r="7" fill="#0c4a6e"/>
  <rect x="700" y="320" width="70" height="12" rx="3" fill="#a855f7"/>
  <rect x="708" y="332" width="8" height="60" fill="#7e22ce"/><rect x="754" y="332" width="8" height="60" fill="#7e22ce"/>
</svg>`,

    /* ---------------- DETECTIVE (480 x 300) ---------------- */
    detCoop: `
<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="School cooperative scene">
  <rect width="480" height="220" fill="#fef9c3"/>
  <rect y="220" width="480" height="80" fill="#e2e8f0"/>
  <rect x="45" y="50" width="160" height="170" rx="8" fill="#92400e"/>
  <rect x="55" y="118" width="140" height="8" fill="#451a03"/>
  <circle cx="82" cy="95" r="15" fill="#ef4444"/>
  <circle cx="124" cy="95" r="15" fill="#ef4444"/>
  <circle cx="166" cy="95" r="15" fill="#3b82f6"/>
  <rect x="70" y="145" width="110" height="34" rx="5" fill="#10b981"/>
  <rect x="270" y="135" width="165" height="85" rx="8" fill="#bae6fd" stroke="#0284c7" stroke-width="4"/>
  <line x1="270" y1="170" x2="435" y2="170" stroke="#0284c7" stroke-width="3"/>
</svg>`,

    detClass: `
<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Classroom scene">
  <rect width="480" height="220" fill="#f1f5f9"/>
  <rect y="220" width="480" height="80" fill="#cbd5e1"/>
  <rect x="110" y="40" width="260" height="100" rx="8" fill="#1e293b" stroke="#eab308" stroke-width="7"/>
  <line x1="140" y1="78" x2="320" y2="78" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
  <line x1="140" y1="104" x2="270" y2="104" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>
  <rect x="70" y="190" width="140" height="22" rx="5" fill="#d97706"/>
  <rect x="82" y="212" width="8" height="45" fill="#b45309"/><rect x="190" y="212" width="8" height="45" fill="#b45309"/>
  <rect x="270" y="190" width="140" height="22" rx="5" fill="#d97706"/>
  <rect x="282" y="212" width="8" height="45" fill="#b45309"/><rect x="390" y="212" width="8" height="45" fill="#b45309"/>
</svg>`,

    detStudio: `
<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Photo studio scene">
  <rect width="480" height="220" fill="#ede9fe"/>
  <rect y="220" width="480" height="80" fill="#cbd5e1"/>
  <rect x="165" y="45" width="150" height="175" rx="6" fill="#fff" stroke="#cbd5e1" stroke-width="3"/>
  <polygon points="72,80 128,80 140,122 60,122" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>
  <line x1="100" y1="122" x2="100" y2="235" stroke="#334155" stroke-width="5"/>
  <rect x="352" y="120" width="56" height="34" rx="6" fill="#0f172a"/>
  <circle cx="380" cy="137" r="10" fill="#38bdf8"/>
  <line x1="380" y1="154" x2="360" y2="240" stroke="#1e293b" stroke-width="4"/>
  <line x1="380" y1="154" x2="400" y2="240" stroke="#1e293b" stroke-width="4"/>
</svg>`,

    detLibrary: `
<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Library scene">
  <rect width="480" height="220" fill="#fef3c7"/>
  <rect y="220" width="480" height="80" fill="#d6d3d1"/>
  <rect x="55" y="50" width="140" height="170" rx="6" fill="#78350f"/>
  <rect x="65" y="128" width="120" height="8" fill="#451a03"/>
  <rect x="75" y="78" width="26" height="50" rx="2" fill="#ef4444"/>
  <rect x="107" y="84" width="26" height="44" rx="2" fill="#3b82f6"/>
  <rect x="139" y="76" width="26" height="52" rx="2" fill="#22c55e"/>
  <rect x="285" y="65" width="150" height="100" rx="10" fill="#bae6fd" stroke="#0284c7" stroke-width="5"/>
  <line x1="360" y1="65" x2="360" y2="165" stroke="#0284c7" stroke-width="4"/>
</svg>`,

    detOffice: `
<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Administration office scene">
  <rect width="480" height="220" fill="#ecfeff"/>
  <rect y="220" width="480" height="80" fill="#cbd5e1"/>
  <rect x="60" y="170" width="360" height="22" rx="6" fill="#64748b"/>
  <rect x="75" y="192" width="12" height="70" fill="#475569"/><rect x="393" y="192" width="12" height="70" fill="#475569"/>
  <rect x="100" y="85" width="120" height="76" rx="8" fill="#1e293b"/>
  <rect x="108" y="93" width="104" height="58" rx="4" fill="#38bdf8"/>
  <rect x="148" y="161" width="24" height="10" fill="#1e293b"/>
  <rect x="290" y="118" width="100" height="52" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="3"/>
  <rect x="305" y="105" width="70" height="16" rx="3" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
  <rect x="308" y="150" width="64" height="6" rx="2" fill="#94a3b8"/>
</svg>`
  };
})();
