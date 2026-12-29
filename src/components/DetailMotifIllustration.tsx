import type { HistoricalHotspot } from '../types/historical';

interface DetailMotifProps {
  motif: NonNullable<HistoricalHotspot['detailMotif']>;
}

/**
 * Period copperplate-engraving-style SVG illustrations for interactive hotspots
 * that do not share the dedicated president's table close-up oil painting.
 */
export function DetailMotifIllustration({ motif }: DetailMotifProps) {
  const stroke = '#D9C8AA';
  const strokeMuted = '#8C7A60';
  const fillDark = '#26201A';
  const accentGold = '#B08D4F';
  const accentRed = '#8A3A34';
  const accentBlue = '#3C5F7A';

  return (
    <svg
      viewBox="0 0 360 180"
      className="w-full h-full object-cover bg-[#1B1713]"
      role="img"
      aria-label="طرح حکاکی تاریخی مرتبط با عنصر انتخاب‌شده"
    >
      <defs>
        <pattern id="etchHatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="#D9C8AA" strokeWidth="0.4" strokeOpacity="0.14" />
        </pattern>
        <radialGradient id="plateGlow" cx="50%" cy="46%" r="58%">
          <stop offset="0%" stopColor="#B08D4F" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#1B1713" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="torchGlow" cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#7CB2D9" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#3B6D91" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#1B1713" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="360" height="180" fill="url(#plateGlow)" />
      <rect x="8" y="8" width="344" height="164" fill="none" stroke={strokeMuted} strokeWidth="0.8" strokeOpacity="0.45" />
      <rect x="12" y="12" width="336" height="156" fill="url(#etchHatch)" opacity="0.55" />

      {motif === 'flags' && (
        <g>
          {/* Three draped tricolour banners */}
          {[96, 180, 264].map((cx, i) => (
            <g key={cx} transform={`translate(${cx}, 24) rotate(${i === 0 ? -12 : i === 2 ? 12 : 0})`}>
              <line x1="0" y1="0" x2="0" y2="128" stroke={accentGold} strokeWidth="2.5" />
              <circle cx="0" cy="-2" r="4" fill={accentGold} />
              <path d="M2,8 L18,16 L18,108 L2,100 Z" fill={accentBlue} stroke={stroke} strokeWidth="0.6" strokeOpacity="0.4" />
              <path d="M18,16 L34,20 L34,112 L18,108 Z" fill="#EAE2D3" stroke={stroke} strokeWidth="0.6" strokeOpacity="0.4" />
              <path d="M34,20 L50,14 L50,104 L34,112 Z" fill={accentRed} stroke={stroke} strokeWidth="0.6" strokeOpacity="0.4" />
            </g>
          ))}
        </g>
      )}

      {motif === 'liberty' && (
        <g>
          <path d="M135,164 L135,58 A45,45 0 0 1 225,58 L225,164 Z" fill={fillDark} stroke={strokeMuted} strokeWidth="1" />
          <rect x="155" y="138" width="50" height="22" fill="#2F2821" stroke={stroke} strokeWidth="0.9" />
          {/* Classical draped silhouette */}
          <path
            d="M180,50 C186,50 189,55 189,61 C189,66 185,70 183,72 C194,76 200,90 198,108 L201,138 L159,138 L162,106 C160,89 166,76 177,72 C174,70 171,66 171,61 C171,55 174,50 180,50 Z"
            fill="#CFC3AE"
            fillOpacity="0.88"
            stroke="#594C3C"
            strokeWidth="0.8"
          />
          {/* Phrygian cap & raised staff */}
          <path d="M174,52 Q180,38 187,52 Z" fill={accentRed} stroke={stroke} strokeWidth="0.5" />
          <line x1="205" y1="36" x2="205" y2="138" stroke={accentGold} strokeWidth="2" />
          <circle cx="205" cy="36" r="3" fill={accentGold} />
        </g>
      )}

      {motif === 'philosophers' && (
        <g>
          {[96, 180, 264].map((cx) => (
            <g key={cx}>
              <path d={`M${cx - 28},158 L${cx - 28},56 A28,28 0 0 1 ${cx + 28},56 L${cx + 28},158 Z`} fill={fillDark} stroke={strokeMuted} strokeWidth="0.9" />
              <rect x={cx - 18} y="128" width="36" height="24" fill="#2D261F" stroke={strokeMuted} strokeWidth="0.8" />
              <circle cx={cx} cy="62" r="7.5" fill="#D2C5AE" />
              <path d={`M${cx - 14},128 L${cx - 11},76 Q${cx},69 ${cx + 11},76 L${cx + 14},128 Z`} fill="#C4B69D" />
              <line x1={cx - 4} y1="84" x2={cx + 5} y2="120" stroke="#5D4F3E" strokeWidth="0.7" />
              <line x1={cx + 6} y1="82" x2={cx - 4} y2="124" stroke="#5D4F3E" strokeWidth="0.7" />
            </g>
          ))}
        </g>
      )}

      {motif === 'declaration' && (
        <g>
          {/* Twin Declaration stone tablets */}
          <path d="M110,152 L110,48 Q110,32 138,32 Q166,32 166,48 L166,152 Z" fill="#E2D7C3" fillOpacity="0.9" stroke={strokeMuted} strokeWidth="1.4" />
          <path d="M194,152 L194,48 Q194,32 222,32 Q250,32 250,48 L250,152 Z" fill="#E2D7C3" fillOpacity="0.9" stroke={strokeMuted} strokeWidth="1.4" />
          {[56, 68, 80, 92, 104, 116, 128].map((y) => (
            <g key={y}>
              <line x1="120" y1={y} x2="156" y2={y} stroke="#4D4235" strokeWidth="1.3" strokeOpacity="0.65" />
              <line x1="204" y1={y} x2="240" y2={y} stroke="#4D4235" strokeWidth="1.3" strokeOpacity="0.65" />
            </g>
          ))}
          {/* Roman fasces between tablets */}
          <g transform="translate(180, 26)">
            <rect x="-5" y="16" width="10" height="114" fill={accentGold} stroke="#47361C" strokeWidth="0.8" />
            {[32, 54, 76, 98, 116].map((y) => (
              <line key={y} x1="-6" y1={y} x2="6" y2={y + 4} stroke="#3B2B15" strokeWidth="1.5" />
            ))}
            <path d="M5,36 L20,30 L18,52 L5,46 Z" fill="#B8B3A9" stroke="#3D3934" strokeWidth="0.9" />
            <path d="M-8,18 Q0,4 8,18 Z" fill={accentRed} stroke={stroke} strokeWidth="0.6" />
          </g>
        </g>
      )}

      {motif === 'fasces' && (
        <g transform="translate(180, 18)">
          <rect x="-9" y="18" width="18" height="128" fill={accentGold} stroke="#4A381D" strokeWidth="1" />
          <line x1="-3" y1="18" x2="-3" y2="146" stroke="#4A381D" strokeWidth="0.8" />
          <line x1="3" y1="18" x2="3" y2="146" stroke="#4A381D" strokeWidth="0.8" />
          {[38, 64, 90, 116].map((y) => (
            <line key={y} x1="-10" y1={y} x2="10" y2={y + 6} stroke={accentRed} strokeWidth="2.5" />
          ))}
          <path d="M9,40 L34,30 L30,66 L9,56 Z" fill="#BEB8AD" stroke="#3B3530" strokeWidth="1" />
        </g>
      )}

      {motif === 'altar' && (
        <g>
          <rect x="86" y="126" width="188" height="28" fill="#2E261F" stroke={stroke} strokeWidth="1" />
          <rect x="108" y="68" width="144" height="58" fill="#3B3027" stroke={accentGold} strokeWidth="1.1" />
          <path d="M94,68 L266,68 L258,56 L102,56 Z" fill="#4B3D30" stroke={stroke} strokeWidth="1" />
          {/* Open ledger and scroll */}
          <path d="M148,56 L180,52 L212,56 L180,58 Z" fill="#EAE0CE" stroke="#5A4B3B" strokeWidth="0.7" />
          <circle cx="180" cy="97" r="14" fill="none" stroke={accentGold} strokeWidth="1.2" />
          <path d="M180,86 L187,104 L173,104 Z" fill="none" stroke={accentGold} strokeWidth="1" />
        </g>
      )}

      {motif === 'benches' && (
        <g>
          {[0, 1, 2, 3, 4, 5, 6].map((tier) => {
            const rx = 55 + tier * 20;
            const ry = 22 + tier * 17;
            return (
              <path
                key={tier}
                d={`M ${180 - rx},34 A ${rx},${ry} 0 0 0 ${180 + rx},34`}
                fill="none"
                stroke={tier % 2 === 0 ? stroke : accentGold}
                strokeWidth={tier === 6 ? 2 : 1.2}
                strokeOpacity={0.35 + tier * 0.08}
              />
            );
          })}
          <line x1="180" y1="34" x2="180" y2="156" stroke={strokeMuted} strokeWidth="1" strokeDasharray="3 3" />
          <rect x="158" y="22" width="44" height="16" fill="#4A3A2B" stroke={accentGold} strokeWidth="1" />
        </g>
      )}

      {motif === 'galleries' && (
        <g>
          <rect x="30" y="34" width="300" height="52" fill={fillDark} stroke={strokeMuted} strokeWidth="1" />
          <rect x="30" y="100" width="300" height="56" fill={fillDark} stroke={strokeMuted} strokeWidth="1" />
          {[68, 124, 180, 236, 292].map((x) => (
            <g key={x}>
              <rect x={x - 5} y="34" width="10" height="122" fill="#3D3127" stroke={strokeMuted} strokeWidth="0.7" />
              <line x1={x - 20} y1="74" x2={x + 20} y2="74" stroke={accentGold} strokeWidth="1.2" />
              <line x1={x - 20} y1="140" x2={x + 20} y2="140" stroke={accentGold} strokeWidth="1.2" />
            </g>
          ))}
          <rect x="26" y="74" width="308" height="26" fill="#2E251E" stroke={stroke} strokeWidth="0.8" />
        </g>
      )}

      {motif === 'torches' && (
        <g>
          {[96, 180, 264].map((x) => (
            <g key={x}>
              <circle cx={x} cy="68" r="52" fill="url(#torchGlow)" />
              <path d={`M${x},42 Q${x + 11},60 ${x + 5},76 Q${x},82 ${x - 5},76 Q${x - 11},60 ${x},42 Z`} fill="#8FC5EA" fillOpacity="0.85" />
              <path d={`M${x},52 Q${x + 5},62 ${x + 2},72 Q${x},75 ${x - 2},72 Q${x - 5},62 ${x},52 Z`} fill="#E8F4FC" />
              <rect x={x - 4} y="78" width="8" height="62" fill="#413731" stroke={strokeMuted} strokeWidth="0.8" />
              <path d={`M${x - 12},82 L${x + 12},82 L${x + 6},94 L${x - 6},94 Z`} fill="#594C42" stroke={stroke} strokeWidth="0.7" />
            </g>
          ))}
        </g>
      )}

      {(motif === 'roof' || motif === 'entrance' || motif === 'committee' || motif === 'staircase' || motif === 'summit' || motif === 'manege' || motif === 'tuileries') && (
        <g>
          {motif === 'roof' && (
            <>
              <path d="M24,148 Q180,14 336,148" fill="none" stroke={stroke} strokeWidth="1.6" />
              <path d="M54,148 Q180,38 306,148" fill="none" stroke={accentGold} strokeWidth="1" strokeOpacity="0.65" />
              {[100, 140, 180, 220, 260].map((x) => (
                <line key={x} x1={x} y1="68" x2={x} y2="148" stroke={strokeMuted} strokeWidth="1" />
              ))}
              <line x1="24" y1="148" x2="336" y2="148" stroke={stroke} strokeWidth="1.4" />
            </>
          )}
          {motif === 'staircase' && (
            <>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <rect key={i} x={70 + i * 32} y={136 - i * 16} width={220 - i * 32} height="16" fill={i % 2 === 0 ? '#3A2E24' : '#2D241C'} stroke={strokeMuted} strokeWidth="0.8" />
              ))}
              <line x1="66" y1="112" x2="226" y2="32" stroke={accentGold} strokeWidth="2.4" />
            </>
          )}
          {(motif === 'entrance' || motif === 'committee') && (
            <>
              <path d="M126,162 L126,76 A54,54 0 0 1 234,76 L234,162" fill="#171310" stroke={stroke} strokeWidth="1.4" />
              <path d="M140,162 L140,80 A40,40 0 0 1 220,80 L220,162" fill="#2A221B" stroke={accentGold} strokeWidth="0.9" />
              <line x1="180" y1="40" x2="180" y2="162" stroke={strokeMuted} strokeWidth="1" />
            </>
          )}
          {motif === 'summit' && (
            <>
              <polygon points="180,26 278,154 82,154" fill="#32383D" stroke={stroke} strokeWidth="1.2" />
              <polygon points="180,26 218,86 180,74 148,90" fill="#DDD7CB" fillOpacity="0.55" />
              <polygon points="118,68 178,154 44,154" fill="#262B30" stroke={strokeMuted} strokeWidth="0.9" />
              <polygon points="246,74 316,154 190,154" fill="#24292D" stroke={strokeMuted} strokeWidth="0.9" />
              <path d="M26,138 Q94,118 164,138 Q242,120 334,138 L334,164 L26,164 Z" fill="#CFC8B9" fillOpacity="0.22" />
            </>
          )}
          {motif === 'manege' && (
            <>
              <rect x="64" y="42" width="232" height="96" fill="none" stroke={stroke} strokeWidth="1.3" />
              {[68, 86, 104, 122].map((y) => (
                <line key={y} x1="88" y1={y} x2="272" y2={y} stroke={accentGold} strokeWidth="1" strokeOpacity="0.6" />
              ))}
              <rect x="164" y="34" width="32" height="14" fill="#4E3F31" stroke={stroke} strokeWidth="0.9" />
            </>
          )}
          {motif === 'tuileries' && (
            <>
              <rect x="44" y="88" width="272" height="58" fill="#2E2822" stroke={stroke} strokeWidth="1" />
              <rect x="148" y="54" width="64" height="92" fill="#3B332B" stroke={stroke} strokeWidth="1.2" />
              <path d="M148,54 Q180,26 212,54 Z" fill="#2B343C" stroke={stroke} strokeWidth="1" />
              <rect x="44" y="64" width="52" height="82" fill="#373028" stroke={stroke} strokeWidth="1" />
              <rect x="264" y="64" width="52" height="82" fill="#373028" stroke={stroke} strokeWidth="1" />
            </>
          )}
        </g>
      )}
    </svg>
  );
}
