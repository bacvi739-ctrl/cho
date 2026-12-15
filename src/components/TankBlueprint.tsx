import type { TankRecord } from '../data/tanks';

interface TankBlueprintProps {
  tank: TankRecord;
  compact?: boolean;
  className?: string;
}

interface ProfileSpec {
  wheels: number;
  hullPath: string;
  skirtPath: string;
  turretPath: string;
  turretDetail?: string;
  gunStartX: number;
  gunY: number;
  gunEndX: number;
  evacuatorX: number;
  rcwsPath?: string;
  opticsPath?: string;
  frontEngine?: boolean;
}

const PROFILES: Record<TankRecord['id'], ProfileSpec> = {
  t90s: {
    wheels: 6,
    hullPath: 'M 74 150 L 98 133 L 236 133 L 250 144 L 246 154 L 78 154 Z',
    skirtPath: 'M 72 146 L 248 146 L 245 162 L 76 162 Z',
    turretPath: 'M 122 133 L 140 112 L 194 112 L 210 124 L 214 133 Z',
    turretDetail: 'M 192 115 L 214 123 L 210 131 L 190 129 Z',
    gunStartX: 210,
    gunY: 122,
    gunEndX: 344,
    evacuatorX: 266,
    rcwsPath: 'M 152 112 L 154 98 L 166 98 L 168 112 M 166 102 L 184 102',
    opticsPath: 'M 176 112 L 176 105 L 185 105 L 185 112'
  },
  m1a2: {
    wheels: 7,
    hullPath: 'M 56 152 L 74 132 L 248 132 L 266 144 L 260 156 L 62 156 Z',
    skirtPath: 'M 54 146 L 264 146 L 260 163 L 58 163 Z',
    turretPath: 'M 86 132 L 94 108 L 198 108 L 228 124 L 218 132 Z',
    turretDetail: 'M 100 113 L 138 113 L 138 126 L 98 126 Z',
    gunStartX: 222,
    gunY: 120,
    gunEndX: 350,
    evacuatorX: 274,
    rcwsPath: 'M 150 108 L 152 94 L 164 94 L 166 108 M 164 98 L 182 98',
    opticsPath: 'M 180 108 L 180 100 L 191 100 L 191 108'
  },
  leopard2: {
    wheels: 7,
    hullPath: 'M 54 150 L 70 130 L 246 130 L 262 142 L 258 155 L 60 155 Z',
    skirtPath: 'M 52 144 L 260 144 L 256 162 L 56 162 Z',
    turretPath: 'M 94 130 L 98 104 L 194 104 L 234 118 L 208 130 Z',
    turretDetail: 'M 194 104 L 234 118 L 208 130 L 194 128 Z',
    gunStartX: 224,
    gunY: 117,
    gunEndX: 372,
    evacuatorX: 282,
    rcwsPath: 'M 148 104 L 152 95 L 160 95 L 162 104',
    opticsPath: 'M 176 104 L 176 96 L 188 96 L 188 104'
  },
  k2: {
    wheels: 6,
    hullPath: 'M 64 150 L 82 132 L 242 132 L 258 144 L 252 155 L 68 155 Z',
    skirtPath: 'M 62 145 L 256 145 L 252 162 L 66 162 Z',
    turretPath: 'M 96 132 L 104 107 L 198 107 L 224 120 L 216 132 Z',
    turretDetail: 'M 108 112 L 146 112 L 146 125 L 106 125 Z',
    gunStartX: 218,
    gunY: 119,
    gunEndX: 368,
    evacuatorX: 278,
    rcwsPath: 'M 152 107 L 155 96 L 164 96 L 166 107 M 164 99 L 180 99',
    opticsPath: 'M 178 107 L 178 97 L 188 97 L 188 107'
  },
  merkava4: {
    wheels: 6,
    hullPath: 'M 60 152 L 66 128 L 198 128 L 256 140 L 258 152 L 64 155 Z',
    skirtPath: 'M 58 145 L 256 145 L 252 162 L 62 162 Z',
    turretPath: 'M 80 128 L 96 108 L 166 106 L 214 121 L 196 128 Z',
    turretDetail: 'M 150 107 L 214 121 L 190 126 L 146 122 Z',
    gunStartX: 204,
    gunY: 118,
    gunEndX: 344,
    evacuatorX: 256,
    rcwsPath: 'M 122 107 L 126 96 L 136 96 L 138 107',
    opticsPath: 'M 148 107 L 150 99 L 159 99 L 160 107',
    frontEngine: true
  },
  t90m: {
    wheels: 6,
    hullPath: 'M 72 150 L 94 133 L 236 133 L 252 144 L 246 155 L 76 155 Z',
    skirtPath: 'M 70 146 L 248 146 L 244 162 L 74 162 Z',
    turretPath: 'M 102 133 L 104 114 L 132 112 L 194 110 L 218 123 L 212 133 Z',
    turretDetail: 'M 104 114 L 130 114 L 130 128 L 104 128 Z',
    gunStartX: 214,
    gunY: 121,
    gunEndX: 350,
    evacuatorX: 270,
    rcwsPath: 'M 150 111 L 152 95 L 168 95 L 168 111 M 168 99 L 188 99',
    opticsPath: 'M 176 111 L 176 102 L 186 102 L 186 111'
  },
  leclerc: {
    wheels: 6,
    hullPath: 'M 68 150 L 84 131 L 238 131 L 252 144 L 248 155 L 72 155 Z',
    skirtPath: 'M 66 144 L 250 144 L 246 162 L 70 162 Z',
    turretPath: 'M 88 131 L 92 106 L 204 106 L 218 122 L 212 131 Z',
    turretDetail: 'M 94 110 L 142 110 L 142 126 L 92 126 Z',
    gunStartX: 216,
    gunY: 118,
    gunEndX: 362,
    evacuatorX: 274,
    rcwsPath: 'M 148 106 L 150 93 L 162 93 L 164 106 M 162 97 L 178 97',
    opticsPath: 'M 176 106 L 176 96 L 188 96 L 188 106'
  },
  challenger2: {
    wheels: 6,
    hullPath: 'M 50 151 L 68 130 L 250 130 L 266 144 L 260 156 L 56 156 Z',
    skirtPath: 'M 48 144 L 264 144 L 260 163 L 52 163 Z',
    turretPath: 'M 92 130 L 98 103 L 194 103 L 222 122 L 214 130 Z',
    turretDetail: 'M 184 106 L 218 122 L 208 128 L 180 124 Z',
    gunStartX: 218,
    gunY: 117,
    gunEndX: 374,
    evacuatorX: 280,
    rcwsPath: 'M 142 103 L 146 93 L 156 93 L 158 103',
    opticsPath: 'M 172 103 L 174 94 L 186 94 L 186 103'
  },
  type10: {
    wheels: 5,
    hullPath: 'M 78 150 L 94 132 L 236 132 L 250 144 L 246 154 L 82 154 Z',
    skirtPath: 'M 76 145 L 248 145 L 244 162 L 80 162 Z',
    turretPath: 'M 100 132 L 106 109 L 198 109 L 222 122 L 212 132 Z',
    turretDetail: 'M 186 111 L 218 122 L 206 129 L 184 127 Z',
    gunStartX: 216,
    gunY: 120,
    gunEndX: 344,
    evacuatorX: 268,
    rcwsPath: 'M 152 109 L 154 97 L 164 97 L 166 109 M 164 100 L 180 100',
    opticsPath: 'M 176 109 L 176 100 L 186 100 L 186 109'
  },
  type99a: {
    wheels: 6,
    hullPath: 'M 64 150 L 82 133 L 244 133 L 260 144 L 254 155 L 68 155 Z',
    skirtPath: 'M 62 146 L 256 146 L 252 162 L 66 162 Z',
    turretPath: 'M 104 133 L 114 111 L 194 111 L 228 122 L 212 133 Z',
    turretDetail: 'M 192 112 L 228 122 L 210 131 L 190 128 Z',
    gunStartX: 218,
    gunY: 121,
    gunEndX: 364,
    evacuatorX: 276,
    rcwsPath: 'M 140 111 L 140 99 L 150 99 L 150 111',
    opticsPath: 'M 164 111 L 164 101 L 176 101 L 176 111'
  }
};

export function TankBlueprint({ tank, compact = false, className = '' }: TankBlueprintProps) {
  const spec = PROFILES[tank.id];
  const trackStart = spec.wheels === 7 ? 64 : spec.wheels === 5 ? 88 : 74;
  const trackEnd = spec.wheels === 7 ? 248 : spec.wheels === 5 ? 236 : 242;
  const step = (trackEnd - trackStart) / (spec.wheels - 1);
  const wheelRadius = spec.wheels === 5 ? 11.5 : spec.wheels === 7 ? 10 : 10.8;

  return (
    <div
      className={`blueprint-grid relative w-full h-full flex flex-col justify-between select-none overflow-hidden ${className}`}
      role="img"
      aria-label={`Bản vẽ trắc diện xe tăng ${tank.name} (${tank.country})`}
    >
      {/* Subtle archival corner registration headers */}
      <div className="flex items-center justify-between px-4 pt-3 text-[11px] font-mono text-[#2B4237]/80">
        <span>{tank.catalogCode} · Bản vẽ trắc diện</span>
        <span className="tabular-nums">Tỷ lệ tham chiếu</span>
      </div>

      {/* Main precision SVG technical profile */}
      <div className="flex-1 flex items-center justify-center px-3 py-1">
        <svg
          viewBox="0 0 420 225"
          className="w-full h-full max-h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Reference centerline & ground line */}
          <line x1="24" y1="181" x2="396" y2="181" stroke="#1F4E3D" strokeOpacity="0.45" strokeWidth="1" />
          <line
            x1="24"
            y1={spec.gunY}
            x2="396"
            y2={spec.gunY}
            stroke="#1F4E3D"
            strokeOpacity="0.16"
            strokeWidth="0.75"
            strokeDasharray="4 4"
          />

          {/* Top total length dimension bar */}
          {!compact && (
            <g stroke="#1F4E3D" strokeOpacity="0.55" strokeWidth="0.8">
              <line x1="54" y1="64" x2={spec.gunEndX} y2="64" />
              <line x1="54" y1="58" x2="54" y2="132" strokeDasharray="2 3" strokeOpacity="0.3" />
              <line x1={spec.gunEndX} y1="58" x2={spec.gunEndX} y2={spec.gunY - 4} strokeDasharray="2 3" strokeOpacity="0.3" />
              <path d="M 54 64 L 60 61.5 M 54 64 L 60 66.5" />
              <path d={`M ${spec.gunEndX} 64 L ${spec.gunEndX - 6} 61.5 M ${spec.gunEndX} 64 L ${spec.gunEndX - 6} 66.5`} />
              <text
                x={(54 + spec.gunEndX) / 2}
                y="57"
                textAnchor="middle"
                fill="#1F4E3D"
                stroke="none"
                fontSize="9.5"
                fontFamily="JetBrains Mono, monospace"
              >
                {tank.lengthTotalM.toFixed(2).replace('.', ',')} m
              </text>
            </g>
          )}

          {/* Height dimension bar on left */}
          {!compact && (
            <g stroke="#1F4E3D" strokeOpacity="0.55" strokeWidth="0.8">
              <line x1="34" y1="104" x2="34" y2="181" />
              <line x1="29" y1="104" x2="39" y2="104" />
              <line x1="29" y1="181" x2="39" y2="181" />
              <text
                x="28"
                y="146"
                textAnchor="end"
                fill="#1F4E3D"
                stroke="none"
                fontSize="8.5"
                fontFamily="JetBrains Mono, monospace"
                transform="rotate(-90 28 146)"
              >
                {tank.heightM.toFixed(2).replace('.', ',')} m
              </text>
            </g>
          )}

          {/* Radio whip antennas */}
          <line x1="112" y1="108" x2="106" y2="76" stroke="#18241E" strokeWidth="1" strokeOpacity="0.7" />
          <line x1="126" y1="108" x2="124" y2="82" stroke="#18241E" strokeWidth="0.85" strokeOpacity="0.55" />

          {/* Main gun barrel */}
          <g>
            {/* Mantel block */}
            <rect
              x={spec.gunStartX - 6}
              y={spec.gunY - 5}
              width="12"
              height="10"
              fill="#2B3D34"
              stroke="#141C18"
              strokeWidth="1.2"
            />
            {/* Barrel tube */}
            <rect
              x={spec.gunStartX + 4}
              y={spec.gunY - 3.2}
              width={spec.gunEndX - spec.gunStartX - 4}
              height="6.4"
              fill="#354A3F"
              stroke="#141C18"
              strokeWidth="1.2"
            />
            {/* Bore evacuator (fume extractor) */}
            <rect
              x={spec.evacuatorX}
              y={spec.gunY - 5.2}
              width="22"
              height="10.4"
              rx="1.5"
              fill="#24352C"
              stroke="#141C18"
              strokeWidth="1.2"
            />
            {/* Muzzle reference sensor */}
            <rect
              x={spec.gunEndX - 5}
              y={spec.gunY - 5.6}
              width="4"
              height="3"
              fill="#141C18"
            />
          </g>

          {/* RCWS & Optics */}
          {spec.rcwsPath && (
            <path d={spec.rcwsPath} stroke="#141C18" strokeWidth="1.3" fill="#32463C" />
          )}
          {spec.opticsPath && (
            <path d={spec.opticsPath} stroke="#141C18" strokeWidth="1.2" fill="#1F4E3D" fillOpacity="0.45" />
          )}

          {/* Turret */}
          <path
            d={spec.turretPath}
            fill="#2E4137"
            stroke="#141C18"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {spec.turretDetail && (
            <path
              d={spec.turretDetail}
              fill="#1F4E3D"
              fillOpacity="0.32"
              stroke="#141C18"
              strokeWidth="1"
              strokeLinejoin="round"
            />
          )}

          {/* Smoke discharger cluster */}
          <g stroke="#141C18" strokeWidth="1.2">
            <line x1="176" y1="120" x2="183" y2="115" />
            <line x1="179" y1="123" x2="186" y2="118" />
          </g>

          {/* Hull */}
          <path
            d={spec.hullPath}
            fill="#3A4F44"
            stroke="#141C18"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Merkava front engine cooling grille */}
          {spec.frontEngine && (
            <g stroke="#141C18" strokeOpacity="0.65" strokeWidth="0.9">
              <rect x="206" y="135" width="24" height="7" fill="#23322A" />
              <line x1="211" y1="135" x2="211" y2="142" />
              <line x1="216" y1="135" x2="216" y2="142" />
              <line x1="221" y1="135" x2="221" y2="142" />
              <line x1="226" y1="135" x2="226" y2="142" />
            </g>
          )}

          {/* Track band outer silhouette */}
          <path
            d={`M ${trackStart - 16} 152 L ${trackEnd + 16} 152 L ${trackEnd + 6} 180 L ${trackStart - 6} 180 Z`}
            fill="#1D2621"
            stroke="#101613"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Sprocket & idler wheels */}
          <circle cx={trackStart - 11} cy="158" r="8" fill="#5A6B62" stroke="#101613" strokeWidth="1.2" />
          <circle cx={trackEnd + 11} cy="158" r="8" fill="#5A6B62" stroke="#101613" strokeWidth="1.2" />

          {/* Road wheels */}
          {Array.from({ length: spec.wheels }).map((_, idx) => {
            const cx = trackStart + idx * step;
            return (
              <g key={idx}>
                <circle cx={cx} cy="168" r={wheelRadius} fill="#2A3630" stroke="#101613" strokeWidth="1.2" />
                <circle cx={cx} cy="168" r={wheelRadius * 0.68} fill="#728379" stroke="#101613" strokeWidth="0.9" />
                <circle cx={cx} cy="168" r={wheelRadius * 0.25} fill="#18211C" />
              </g>
            );
          })}

          {/* Side armored skirts */}
          <path
            d={spec.skirtPath}
            fill="#475D51"
            stroke="#141C18"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          {/* Skirt panel seams */}
          {Array.from({ length: 6 }).map((_, i) => {
            const x = trackStart + i * ((trackEnd - trackStart) / 5.5);
            return (
              <line
                key={i}
                x1={x}
                y1="146"
                x2={x}
                y2="161"
                stroke="#141C18"
                strokeOpacity="0.45"
                strokeWidth="0.9"
              />
            );
          })}

          {/* Gun caliber callout */}
          {!compact && (
            <g>
              <line
                x1={spec.gunEndX - 18}
                y1={spec.gunY + 4}
                x2={spec.gunEndX - 18}
                y2={spec.gunY + 26}
                stroke="#1F4E3D"
                strokeOpacity="0.55"
                strokeWidth="0.8"
              />
              <text
                x={spec.gunEndX - 18}
                y={spec.gunY + 37}
                textAnchor="middle"
                fill="#1F4E3D"
                fontSize="9"
                fontFamily="JetBrains Mono, monospace"
              >
                {tank.gunCaliberMm} mm {tank.barrelLengthCalibers}
              </text>
            </g>
          )}

          {/* Ground scale ruler ticks */}
          {!compact && (
            <g stroke="#1F4E3D" strokeOpacity="0.4" strokeWidth="0.75">
              <line x1={trackStart - 6} y1="194" x2={trackEnd + 6} y2="194" />
              <line x1={trackStart - 6} y1="190" x2={trackStart - 6} y2="198" />
              <line x1={trackEnd + 6} y1="190" x2={trackEnd + 6} y2="198" />
              <text
                x={(trackStart + trackEnd) / 2}
                y="206"
                textAnchor="middle"
                fill="#1F4E3D"
                stroke="none"
                fontSize="9"
                fontFamily="JetBrains Mono, monospace"
              >
                Thân {tank.lengthHullM.toFixed(2).replace('.', ',')} m · {spec.wheels} bánh tỳ/bên
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Bottom quiet plate strip */}
      <div className="flex items-center justify-between px-4 pb-2.5 text-[11px] font-mono text-[#2B4237]/85 border-t border-[#1F4E3D]/10 pt-2">
        <span className="truncate">{tank.gunModel} ({tank.gunType.toLowerCase()})</span>
        <span className="tabular-nums shrink-0 ml-2">{tank.weightTons.toFixed(1).replace('.', ',')} tấn</span>
      </div>
    </div>
  );
}
