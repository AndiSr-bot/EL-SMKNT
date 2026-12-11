/* =====================================================================
   ILLUSTRATIONS (room scenes)
   - det...   : simple scenes for the Description Detective game
   - write... : detailed scenes for "Let's Create Your Own Descriptive Text!"
   ===================================================================== */

window.SCENES = (function () {
  /* A row of books standing on a shelf (bottom edge at baseY) */
  function books(x, baseY, n, seed) {
    const colors = ['#ef4444', '#3b82f6', '#22c55e', '#eab308', '#a855f7', '#f97316', '#0ea5e9', '#ec4899'];
    let out = '';
    for (let i = 0; i < n; i++) {
      const w = 10 + ((i * 7 + seed) % 5);
      const h = 30 + ((i * 11 + seed * 3) % 13);
      out += `<rect x="${x}" y="${baseY - h}" width="${w}" height="${h}" rx="1.5" fill="${colors[(i + seed) % colors.length]}"/>`;
      x += w + 2;
    }
    return out;
  }
  /* A computer monitor with a keyboard in front of it */
  function computer(x, y, w) {
    const h = Math.round(w * .66);
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#1e293b"/>
  <rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" rx="2" fill="#38bdf8"/>
  <rect x="${x + 8}" y="${y + 9}" width="${(w - 16) * .6}" height="3" rx="1.5" fill="#e0f2fe"/>
  <rect x="${x + 8}" y="${y + 16}" width="${(w - 16) * .8}" height="3" rx="1.5" fill="#e0f2fe" opacity=".7"/>
  <rect x="${x + w / 2 - 4}" y="${y + h}" width="8" height="${Math.round(w * .12)}" fill="#334155"/>`;
  }
  const font = 'font-family="Nunito, Arial, sans-serif" font-weight="800"';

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
</svg>`,
    /* ---------------- WRITING PRACTICE (480 x 300) ---------------- */
    writeLibrary: `
<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="School library">
  <rect width="480" height="215" fill="#fef3c7"/>
  <rect y="215" width="480" height="85" fill="#e7cfa5"/>
  <line x1="0" y1="250" x2="480" y2="250" stroke="#d6b98a" stroke-width="2"/>
  <rect x="180" y="10" width="110" height="26" rx="6" fill="#78350f"/>
  <text x="235" y="28" text-anchor="middle" ${font} font-size="13" fill="#fef3c7">LIBRARY</text>
  <rect x="18" y="45" width="124" height="185" rx="5" fill="#92400e"/>
  <rect x="26" y="53" width="108" height="170" fill="#78350f"/>
  <rect x="26" y="105" width="108" height="6" fill="#451a03"/><rect x="26" y="160" width="108" height="6" fill="#451a03"/>
  ${books(30, 105, 7, 0)}${books(30, 160, 7, 3)}${books(30, 223, 7, 5)}
  <rect x="150" y="45" width="124" height="185" rx="5" fill="#92400e"/>
  <rect x="158" y="53" width="108" height="170" fill="#78350f"/>
  <rect x="158" y="105" width="108" height="6" fill="#451a03"/><rect x="158" y="160" width="108" height="6" fill="#451a03"/>
  ${books(162, 105, 7, 2)}${books(162, 160, 7, 6)}${books(162, 223, 7, 1)}
  <circle cx="300" cy="70" r="17" fill="#fff" stroke="#78350f" stroke-width="4"/>
  <line x1="300" y1="70" x2="300" y2="59" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
  <line x1="300" y1="70" x2="308" y2="74" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
  <rect x="330" y="45" width="130" height="95" rx="8" fill="#bae6fd" stroke="#fff" stroke-width="6"/>
  <line x1="395" y1="45" x2="395" y2="140" stroke="#fff" stroke-width="5"/>
  <circle cx="358" cy="70" r="10" fill="#fde047"/>
  <rect x="318" y="160" width="30" height="40" rx="4" fill="#b45309"/><rect x="420" y="160" width="30" height="40" rx="4" fill="#b45309"/>
  <rect x="295" y="195" width="175" height="12" rx="4" fill="#a16207"/>
  <rect x="305" y="207" width="9" height="58" fill="#854d0e"/><rect x="451" y="207" width="9" height="58" fill="#854d0e"/>
  <polygon points="360,195 382,186 382,193 360,201" fill="#fff" stroke="#94a3b8"/>
  <polygon points="404,195 382,186 382,193 404,201" fill="#fff" stroke="#94a3b8"/>
  <rect x="418" y="185" width="28" height="10" rx="2" fill="#ef4444"/>
  <rect x="290" y="232" width="22" height="28" rx="4" fill="#c2410c"/>
  <ellipse cx="301" cy="226" rx="16" ry="12" fill="#22c55e"/><ellipse cx="292" cy="218" rx="8" ry="10" fill="#16a34a"/><ellipse cx="310" cy="216" rx="8" ry="11" fill="#16a34a"/>
</svg>`,

    writeClassroom: `
<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Classroom">
  <rect width="480" height="205" fill="#e0f2fe"/>
  <rect y="205" width="480" height="95" fill="#cbd5e1"/>
  <rect x="18" y="45" width="90" height="105" rx="6" fill="#bae6fd" stroke="#fff" stroke-width="6"/>
  <line x1="63" y1="45" x2="63" y2="150" stroke="#fff" stroke-width="5"/><line x1="18" y1="97" x2="108" y2="97" stroke="#fff" stroke-width="5"/>
  <rect x="130" y="28" width="215" height="105" rx="6" fill="#fff" stroke="#94a3b8" stroke-width="6"/>
  <text x="237" y="62" text-anchor="middle" ${font} font-size="17" fill="#2563eb">Descriptive Text</text>
  <line x1="155" y1="84" x2="320" y2="84" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
  <line x1="155" y1="102" x2="290" y2="102" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
  <rect x="140" y="133" width="195" height="6" rx="2" fill="#94a3b8"/>
  <rect x="370" y="22" width="92" height="24" rx="6" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>
  <line x1="378" y1="38" x2="454" y2="38" stroke="#cbd5e1" stroke-width="2"/>
  <rect x="370" y="62" width="92" height="82" rx="5" fill="#d97706" stroke="#92400e" stroke-width="4"/>
  <rect x="380" y="72" width="30" height="26" fill="#fde047"/><rect x="420" y="70" width="32" height="34" fill="#f9a8d4"/>
  <rect x="384" y="108" width="34" height="28" fill="#86efac"/>
  <rect x="160" y="160" width="130" height="38" rx="4" fill="#92400e"/>
  <rect x="160" y="160" width="130" height="9" rx="3" fill="#b45309"/>
  <g fill="#d97706">
    <rect x="22" y="222" width="120" height="14" rx="4"/><rect x="180" y="222" width="120" height="14" rx="4"/><rect x="338" y="222" width="120" height="14" rx="4"/>
  </g>
  <g fill="#b45309">
    <rect x="32" y="236" width="8" height="42"/><rect x="124" y="236" width="8" height="42"/>
    <rect x="190" y="236" width="8" height="42"/><rect x="282" y="236" width="8" height="42"/>
    <rect x="348" y="236" width="8" height="42"/><rect x="440" y="236" width="8" height="42"/>
  </g>
  <g fill="#2563eb">
    <rect x="60" y="250" width="44" height="34" rx="6"/><rect x="218" y="250" width="44" height="34" rx="6"/><rect x="376" y="250" width="44" height="34" rx="6"/>
  </g>
</svg>`,

    writeLab: `
<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Computer laboratory">
  <rect width="480" height="205" fill="#ede9fe"/>
  <rect y="205" width="480" height="95" fill="#cbd5e1"/>
  <rect x="22" y="30" width="96" height="30" rx="6" fill="#5b47e0"/>
  <text x="70" y="50" text-anchor="middle" ${font} font-size="12" fill="#fff">COMPUTER LAB</text>
  <line x1="240" y1="0" x2="240" y2="18" stroke="#64748b" stroke-width="3"/>
  <rect x="160" y="18" width="160" height="8" rx="4" fill="#475569"/>
  <rect x="168" y="26" width="144" height="82" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>
  <rect x="185" y="42" width="60" height="8" rx="3" fill="#a78bfa"/>
  <rect x="185" y="58" width="110" height="5" rx="2" fill="#cbd5e1"/><rect x="185" y="70" width="95" height="5" rx="2" fill="#cbd5e1"/><rect x="185" y="82" width="105" height="5" rx="2" fill="#cbd5e1"/>
  <rect x="360" y="26" width="98" height="26" rx="6" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>
  <line x1="368" y1="43" x2="450" y2="43" stroke="#cbd5e1" stroke-width="2"/>
  <rect x="14" y="150" width="452" height="10" rx="3" fill="#94a3b8"/>
  ${computer(30, 117, 50)}${computer(115, 117, 50)}${computer(200, 117, 50)}${computer(285, 117, 50)}${computer(370, 117, 50)}
  <rect x="0" y="238" width="480" height="14" rx="3" fill="#64748b"/>
  <rect x="20" y="252" width="10" height="48" fill="#475569"/><rect x="450" y="252" width="10" height="48" fill="#475569"/>
  ${computer(28, 180, 72)}${computer(148, 180, 72)}${computer(268, 180, 72)}${computer(388, 180, 72)}
  <g fill="#0f172a">
    <rect x="34" y="231" width="60" height="6" rx="2"/><rect x="154" y="231" width="60" height="6" rx="2"/><rect x="274" y="231" width="60" height="6" rx="2"/><rect x="394" y="231" width="60" height="6" rx="2"/>
  </g>
  <g fill="#7c3aed">
    <rect x="44" y="262" width="40" height="30" rx="6"/><rect x="164" y="262" width="40" height="30" rx="6"/><rect x="284" y="262" width="40" height="30" rx="6"/><rect x="404" y="262" width="40" height="30" rx="6"/>
  </g>
</svg>`,

    writeStudio: `
<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Photo studio">
  <rect width="480" height="215" fill="#f3e8ff"/>
  <rect y="215" width="480" height="85" fill="#cbd5e1"/>
  <line x1="168" y1="22" x2="168" y2="235" stroke="#334155" stroke-width="5"/>
  <line x1="312" y1="22" x2="312" y2="235" stroke="#334155" stroke-width="5"/>
  <rect x="160" y="16" width="160" height="14" rx="7" fill="#475569"/>
  <path d="M174 30 H306 V232 Q306 262 336 266 H144 Q174 262 174 232 Z" fill="#fff" stroke="#e2e8f0" stroke-width="2"/>
  <line x1="78" y1="118" x2="78" y2="232" stroke="#1e293b" stroke-width="4"/>
  <line x1="78" y1="190" x2="56" y2="240" stroke="#1e293b" stroke-width="4"/><line x1="78" y1="190" x2="100" y2="240" stroke="#1e293b" stroke-width="4"/>
  <polygon points="40,62 116,62 106,118 50,118" fill="#fff" stroke="#94a3b8" stroke-width="3"/>
  <rect x="52" y="72" width="52" height="36" fill="#fef9c3"/>
  <line x1="432" y1="112" x2="432" y2="236" stroke="#1e293b" stroke-width="4"/>
  <line x1="432" y1="190" x2="410" y2="240" stroke="#1e293b" stroke-width="4"/><line x1="432" y1="190" x2="454" y2="240" stroke="#1e293b" stroke-width="4"/>
  <polygon points="394,56 470,56 460,112 404,112" fill="#fff" stroke="#94a3b8" stroke-width="3"/>
  <rect x="406" y="66" width="52" height="36" fill="#fef9c3"/>
  <line x1="364" y1="196" x2="340" y2="282" stroke="#0f172a" stroke-width="5"/>
  <line x1="364" y1="196" x2="388" y2="282" stroke="#0f172a" stroke-width="5"/>
  <line x1="364" y1="196" x2="364" y2="284" stroke="#0f172a" stroke-width="5"/>
  <rect x="334" y="160" width="62" height="38" rx="7" fill="#0f172a"/>
  <rect x="344" y="153" width="20" height="9" rx="2" fill="#0f172a"/>
  <circle cx="365" cy="179" r="13" fill="#334155"/><circle cx="365" cy="179" r="8" fill="#38bdf8"/>
  <rect x="16" y="246" width="78" height="10" rx="3" fill="#a16207"/>
  <rect x="22" y="256" width="7" height="38" fill="#854d0e"/><rect x="81" y="256" width="7" height="38" fill="#854d0e"/>
  <rect x="26" y="232" width="18" height="14" rx="4" fill="#0f172a"/><rect x="50" y="236" width="16" height="10" rx="3" fill="#0f172a"/>
  <rect x="72" y="238" width="12" height="8" rx="1" fill="#ef4444"/>
</svg>`
  };
})();
