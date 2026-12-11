/* =====================================================================
   ILLUSTRATIONS (room scenes) for the Description Detective game
   ===================================================================== */

window.SCENES = (function () {
  return {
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
