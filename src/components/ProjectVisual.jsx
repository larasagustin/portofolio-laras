export default function ProjectVisual({ type }) {
  if (type === 'inventory') {
    return (
      <svg viewBox="0 0 360 180" width="100%" height="100%" aria-hidden="true">
        <rect x="6" y="6" width="348" height="168" rx="12" fill="var(--bg-elevated)" stroke="var(--border)" />
        <rect x="16" y="16" width="104" height="44" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="24" y="32" fontSize="7.5" fontWeight="700" fill="var(--text-muted)">BARANG MASUK</text>
        <rect x="24" y="40" width="46" height="10" rx="4" fill="#0f766e" />
        <circle cx="106" cy="38" r="4" fill="#10b981">
          <animate attributeName="opacity" values="1;0.35;1" dur="2s" repeatCount="indefinite" />
        </circle>

        <rect x="128" y="16" width="104" height="44" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="136" y="32" fontSize="7.5" fontWeight="700" fill="var(--text-muted)">DIPINJAM</text>
        <rect x="136" y="40" width="54" height="10" rx="4" fill="#d97706" />

        <rect x="240" y="16" width="104" height="44" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="248" y="32" fontSize="7.5" fontWeight="700" fill="var(--text-muted)">DIKEMBALIKAN</text>
        <rect x="248" y="40" width="60" height="10" rx="4" fill="#0284c7" />

        <rect x="16" y="70" width="328" height="94" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="26" y="87" fontSize="8" fontWeight="700" fill="var(--text)" fontFamily="JetBrains Mono, monospace">
          IT_ASSET_LEDGER // KARYAWAN
        </text>
        <rect x="26" y="96" width="308" height="16" rx="4" fill="var(--bg-elevated)" />
        <rect x="34" y="101" width="64" height="6" rx="3" fill="var(--text)" opacity="0.65" />
        <rect x="274" y="99" width="52" height="10" rx="5" fill="#10b981" opacity="0.22" />
        <text x="282" y="106.5" fontSize="6.5" fontWeight="700" fill="#0f766e">TERSEDIA</text>

        <rect x="26" y="118" width="308" height="16" rx="4" fill="var(--bg-elevated)" />
        <rect x="34" y="123" width="78" height="6" rx="3" fill="var(--text)" opacity="0.65" />
        <rect x="274" y="121" width="52" height="10" rx="5" fill="#f59e0b" opacity="0.25" />
        <text x="282" y="128.5" fontSize="6.5" fontWeight="700" fill="#b45309">DIPINJAM</text>

        <rect x="26" y="140" width="308" height="16" rx="4" fill="var(--bg-elevated)" />
        <rect x="34" y="145" width="70" height="6" rx="3" fill="var(--text)" opacity="0.65" />
        <rect x="274" y="143" width="52" height="10" rx="5" fill="#0284c7" opacity="0.2" />
        <text x="284" y="150.5" fontSize="6.5" fontWeight="700" fill="#0284c7">KEMBALI</text>
      </svg>
    );
  }

  if (type === 'webgis') {
    return (
      <svg viewBox="0 0 360 180" width="100%" height="100%" aria-hidden="true">
        <rect x="6" y="6" width="348" height="168" rx="12" fill="var(--bg-elevated)" stroke="var(--border)" />
        <rect x="16" y="16" width="214" height="148" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
        <path
          d="M32 122 L64 62 L114 70 L146 38 L192 52 L214 98 L174 140 L92 142 Z"
          fill="rgba(15, 118, 110, 0.22)"
          stroke="#0f766e"
          strokeWidth="2"
        />
        <path
          d="M114 70 L146 38 L184 68 L156 106 L112 96 Z"
          fill="rgba(239, 68, 68, 0.28)"
          stroke="#ef4444"
          strokeWidth="1.6"
        />
        <circle cx="152" cy="72" r="5" fill="#ef4444">
          <animate attributeName="r" values="4.5;7.5;4.5" dur="2.2s" repeatCount="indefinite" />
        </circle>
        <circle cx="84" cy="108" r="4.5" fill="#0f766e" />
        <circle cx="182" cy="116" r="4.5" fill="#f59e0b" />
        <rect x="24" y="24" width="22" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--border)" />
        <text x="31" y="40" fontSize="12" fontWeight="700" fill="var(--text)">+</text>
        <text x="32" y="58" fontSize="12" fontWeight="700" fill="var(--text)">-</text>

        <rect x="240" y="16" width="104" height="72" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="250" y="34" fontSize="9" fontWeight="700" fill="var(--text)" fontFamily="JetBrains Mono, monospace">RBS LEGEND</text>
        <circle cx="255" cy="48" r="4" fill="#ef4444" />
        <text x="265" y="51" fontSize="8.5" fill="var(--text-secondary)">Tinggi</text>
        <circle cx="255" cy="63" r="4" fill="#f59e0b" />
        <text x="265" y="66" fontSize="8.5" fill="var(--text-secondary)">Sedang</text>
        <circle cx="255" cy="78" r="4" fill="#0f766e" />
        <text x="265" y="81" fontSize="8.5" fill="var(--text-secondary)">Rendah</text>

        <rect x="240" y="96" width="104" height="68" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
        <rect x="252" y="132" width="14" height="22" rx="3" fill="#0f766e" />
        <rect x="274" y="120" width="14" height="34" rx="3" fill="#f59e0b" />
        <rect x="296" y="112" width="14" height="42" rx="3" fill="#ef4444" />
        <rect x="318" y="126" width="14" height="28" rx="3" fill="#0f766e" />
      </svg>
    );
  }

  if (type === 'koperasi') {
    return (
      <svg viewBox="0 0 360 180" width="100%" height="100%" aria-hidden="true">
        <rect x="6" y="6" width="348" height="168" rx="12" fill="var(--bg-elevated)" stroke="var(--border)" />
        <rect x="16" y="16" width="76" height="148" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
        <rect x="24" y="28" width="60" height="10" rx="4" fill="#0f766e" />
        <rect x="24" y="48" width="48" height="7" rx="3" fill="var(--border-strong)" />
        <rect x="24" y="62" width="54" height="7" rx="3" fill="var(--border-strong)" />
        <rect x="24" y="76" width="44" height="7" rx="3" fill="var(--border-strong)" />

        <rect x="102" y="16" width="116" height="46" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="112" y="34" fontSize="8.5" fill="var(--text-muted)">LAPORAN BULANAN</text>
        <rect x="112" y="42" width="70" height="9" rx="4" fill="#0f766e" />

        <rect x="228" y="16" width="116" height="46" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="238" y="34" fontSize="8.5" fill="var(--text-muted)">DATA ANGGOTA</text>
        <rect x="238" y="42" width="56" height="9" rx="4" fill="#d97706" />

        <rect x="102" y="72" width="242" height="92" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
        <rect x="118" y="128" width="18" height="24" rx="4" fill="#0f766e" opacity="0.6" />
        <rect x="146" y="114" width="18" height="38" rx="4" fill="#0f766e" opacity="0.8" />
        <rect x="174" y="102" width="18" height="50" rx="4" fill="#0f766e" />
        <rect x="202" y="118" width="18" height="34" rx="4" fill="#0f766e" opacity="0.7" />
        <rect x="230" y="96" width="18" height="56" rx="4" fill="#0f766e">
          <animate attributeName="opacity" values="1;0.65;1" dur="2.6s" repeatCount="indefinite" />
        </rect>
        <rect x="258" y="108" width="18" height="44" rx="4" fill="#0f766e" opacity="0.85" />
        <rect x="286" y="90" width="38" height="18" rx="6" fill="#0f766e" />
        <text x="293" y="102" fontSize="8" fontWeight="700" fill="#ffffff">EXPORT</text>
      </svg>
    );
  }

  if (type === 'school') {
    return (
      <svg viewBox="0 0 360 180" width="100%" height="100%" aria-hidden="true">
        <rect x="6" y="6" width="348" height="168" rx="12" fill="var(--bg-elevated)" stroke="var(--border)" />
        <rect x="18" y="18" width="324" height="30" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
        <rect x="28" y="26" width="56" height="14" rx="7" fill="#0f766e" />
        <text x="38" y="36" fontSize="7.5" fontWeight="700" fill="#fff">ADMIN</text>
        <rect x="92" y="26" width="68" height="14" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
        <text x="102" y="36" fontSize="7.5" fontWeight="600" fill="var(--text-secondary)">PUSTAKA</text>
        <rect x="168" y="26" width="64" height="14" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
        <text x="179" y="36" fontSize="7.5" fontWeight="600" fill="var(--text-secondary)">GURU BK</text>
        <rect x="240" y="26" width="54" height="14" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
        <text x="252" y="36" fontSize="7.5" fontWeight="600" fill="var(--text-secondary)">SISWA</text>

        <rect x="18" y="58" width="156" height="104" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="28" y="76" fontSize="8.5" fontWeight="700" fill="var(--text)">SIRKULASI BUKU</text>
        <rect x="28" y="86" width="136" height="14" rx="4" fill="var(--bg-elevated)" />
        <rect x="28" y="106" width="136" height="14" rx="4" fill="var(--bg-elevated)" />
        <rect x="28" y="126" width="136" height="14" rx="4" fill="var(--bg-elevated)" />

        <rect x="186" y="58" width="156" height="104" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="196" y="76" fontSize="8.5" fontWeight="700" fill="var(--text)">BIMBINGAN KONSELING</text>
        <rect x="196" y="88" width="90" height="8" rx="4" fill="#0f766e" opacity="0.8" />
        <rect x="196" y="104" width="120" height="8" rx="4" fill="var(--border-strong)" />
        <rect x="196" y="120" width="76" height="8" rx="4" fill="#d97706" opacity="0.8" />
        <rect x="196" y="136" width="110" height="8" rx="4" fill="var(--border-strong)" />
      </svg>
    );
  }

  if (type === 'pkl') {
    return (
      <svg viewBox="0 0 360 180" width="100%" height="100%" aria-hidden="true">
        <rect x="6" y="6" width="348" height="168" rx="12" fill="var(--bg-elevated)" stroke="var(--border)" />
        <rect x="16" y="16" width="328" height="28" rx="7" fill="var(--bg-subtle)" stroke="var(--border)" />
        <rect x="26" y="24" width="120" height="12" rx="4" fill="#0f766e" />
        <text x="242" y="33" fontSize="8" fontWeight="700" fill="var(--text-muted)">SMKN 1 INDRAMAYU</text>
        <rect x="16" y="54" width="104" height="110" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="26" y="72" fontSize="8" fontWeight="700" fill="var(--text)">SISWA PKL</text>
        <rect x="26" y="82" width="84" height="8" rx="4" fill="#0f766e" opacity="0.7" />
        <rect x="26" y="98" width="72" height="8" rx="4" fill="var(--border-strong)" />
        <rect x="26" y="114" width="78" height="8" rx="4" fill="var(--border-strong)" />
        <rect x="130" y="54" width="214" height="110" rx="8" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="142" y="72" fontSize="8" fontWeight="700" fill="var(--text)">KEGIATAN &amp; PENEMPATAN</text>
        <rect x="142" y="84" width="190" height="18" rx="5" fill="var(--bg-elevated)" />
        <rect x="142" y="108" width="190" height="18" rx="5" fill="var(--bg-elevated)" />
        <rect x="142" y="132" width="190" height="18" rx="5" fill="var(--bg-elevated)" />
        <circle cx="320" cy="93" r="4" fill="#10b981" />
        <circle cx="320" cy="117" r="4" fill="#10b981" />
        <circle cx="320" cy="141" r="4" fill="#f59e0b" />
      </svg>
    );
  }

  if (type === 'iot') {
    return (
      <svg viewBox="0 0 360 180" width="100%" height="100%" aria-hidden="true">
        <rect x="6" y="6" width="348" height="168" rx="12" fill="var(--bg-elevated)" stroke="var(--border)" />
        <rect x="16" y="16" width="160" height="148" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="28" y="36" fontSize="8" fontWeight="700" fill="var(--text)" fontFamily="JetBrains Mono, monospace">WEB CONTROL</text>
        <rect x="28" y="48" width="136" height="32" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
        <text x="38" y="67" fontSize="8" fontWeight="700" fill="#0f766e">JADWAL: 08:00 &amp; 17:00</text>
        <rect x="28" y="90" width="136" height="28" rx="7" fill="#0f766e" />
        <text x="54" y="107" fontSize="8.5" fontWeight="700" fill="#ffffff">BERI PAKAN</text>
        <circle cx="152" cy="33" r="4.5" fill="#10b981">
          <animate attributeName="opacity" values="1;0.3;1" dur="1.8s" repeatCount="indefinite" />
        </circle>
        <rect x="186" y="16" width="158" height="148" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="198" y="36" fontSize="8" fontWeight="700" fill="var(--text-muted)">STATUS SENSOR</text>
        <rect x="204" y="54" width="122" height="12" rx="6" fill="var(--border)" />
        <rect x="204" y="54" width="94" height="12" rx="6" fill="#0f766e" />
        <text x="204" y="84" fontSize="7.5" fill="var(--text-secondary)">Kapasitas Pakan: 78%</text>
        <rect x="204" y="100" width="122" height="48" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
        <text x="216" y="122" fontSize="7.5" fontWeight="700" fill="var(--text)">Web Interface (My Role)</text>
        <text x="216" y="136" fontSize="7" fill="var(--text-muted)">IoT Hardware: Team</text>
      </svg>
    );
  }

  if (type === 'presensi') {
    return (
      <svg viewBox="0 0 360 180" width="100%" height="100%" aria-hidden="true">
        <rect x="6" y="6" width="348" height="168" rx="12" fill="var(--bg-elevated)" stroke="var(--border)" />
        <rect x="16" y="16" width="150" height="148" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
        <circle cx="91" cy="76" r="34" fill="rgba(15, 118, 110, 0.14)" stroke="#0f766e" strokeWidth="1.5" strokeDasharray="4 3" />
        <circle cx="91" cy="76" r="14" fill="rgba(15, 118, 110, 0.25)" />
        <circle cx="91" cy="76" r="5.5" fill="#0f766e">
          <animate attributeName="r" values="5;8;5" dur="2.2s" repeatCount="indefinite" />
        </circle>
        <text x="48" y="134" fontSize="8" fontWeight="700" fill="#0f766e" fontFamily="JetBrains Mono, monospace">GPS VERIFIED</text>
        <rect x="176" y="16" width="168" height="148" rx="10" fill="var(--bg-subtle)" stroke="var(--border)" />
        <text x="188" y="36" fontSize="8" fontWeight="700" fill="var(--text)">DASHBOARD PRESENSI</text>
        <rect x="188" y="48" width="144" height="26" rx="6" fill="var(--bg-elevated)" />
        <rect x="196" y="57" width="68" height="7" rx="3" fill="#0f766e" />
        <rect x="188" y="82" width="144" height="26" rx="6" fill="var(--bg-elevated)" />
        <rect x="196" y="91" width="84" height="7" rx="3" fill="#0284c7" />
        <rect x="188" y="116" width="144" height="34" rx="6" fill="var(--bg-elevated)" />
        <text x="198" y="132" fontSize="7" fontWeight="700" fill="var(--text)">Laravel Web + MySQL</text>
        <text x="198" y="143" fontSize="6.5" fill="var(--text-muted)">Mobile App: Team</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 180" width="100%" height="100%" aria-hidden="true">
      <rect x="6" y="6" width="348" height="168" rx="12" fill="var(--bg-elevated)" stroke="var(--border)" />
      <rect x="128" y="14" width="104" height="152" rx="16" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="2" />
      <rect x="162" y="21" width="36" height="4" rx="2" fill="var(--border-strong)" />
      <circle cx="180" cy="54" r="16" fill="rgba(15, 118, 110, 0.18)" stroke="#0f766e" strokeWidth="1.5">
        <animate attributeName="r" values="15;17.5;15" dur="2.8s" repeatCount="indefinite" />
      </circle>
      <rect x="148" y="80" width="64" height="8" rx="4" fill="var(--text)" opacity="0.75" />
      <rect x="156" y="94" width="48" height="6" rx="3" fill="var(--text-muted)" opacity="0.6" />
      <rect x="144" y="114" width="72" height="22" rx="8" fill="#0f766e" />
      <text x="160" y="128" fontSize="8.5" fontWeight="700" fill="#ffffff">OPEN INVITE</text>
      <rect x="144" y="144" width="72" height="10" rx="5" fill="var(--border)" />
    </svg>
  );
}
