import { ArrowUpRight } from 'lucide-react';
import type { TankRecord, TankSilhouetteId } from '../data/tanks';

interface HeroGalleryProps {
  tanks: TankRecord[];
  activeTankId: TankSilhouetteId;
  onSelectHero: (tankId: TankSilhouetteId) => void;
  onOpenTankDetail: (tank: TankRecord) => void;
}

export function HeroGallery({
  tanks,
  activeTankId,
  onSelectHero,
  onOpenTankDetail
}: HeroGalleryProps) {
  const activeTank = tanks.find((t) => t.id === activeTankId) ?? tanks[0];
  const { hero } = activeTank;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      {/* Left 7 columns: Editorial Monograph Reading Canvas (Pattern D) */}
      <article className="lg:col-span-7 bg-white border border-[#D8DBD3] p-6 md:p-10">
        {/* Header with engraved archival monogram medallion */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-7 border-b border-[#D8DBD3]">
          <div className="space-y-2 max-w-xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#8A6A2A] font-medium">
              <span>{activeTank.country}</span>
              <span aria-hidden="true">·</span>
              <span>{hero.era}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{hero.lifespan}</span>
            </div>
            <h3 className="font-serif text-3xl md:text-4xl font-semibold text-[#141714] tracking-tight">
              {hero.name}
            </h3>
            <p className="text-sm text-[#505750]">{hero.title}</p>
            <p className="text-xs text-[#1F4E3D] pt-1">{hero.connectionType}</p>
          </div>

          {/* Archival engraved SVG seal crest */}
          <div
            className="w-20 h-20 shrink-0 flex items-center justify-center"
            aria-hidden="true"
          >
            <svg viewBox="0 0 88 88" className="w-full h-full">
              <circle cx="44" cy="44" r="41" fill="#F5F6F4" stroke="#8A6A2A" strokeWidth="1.2" />
              <circle
                cx="44"
                cy="44"
                r="35"
                fill="none"
                stroke="#8A6A2A"
                strokeWidth="0.7"
                strokeDasharray="2 2.5"
              />
              <circle cx="44" cy="44" r="29" fill="none" stroke="#1F4E3D" strokeWidth="0.9" strokeOpacity="0.45" />
              <text
                x="44"
                y="43"
                textAnchor="middle"
                fill="#141714"
                fontFamily="Playfair Display, serif"
                fontSize="17"
                fontWeight="600"
                letterSpacing="1"
              >
                {hero.monogram}
              </text>
              <text
                x="44"
                y="57"
                textAnchor="middle"
                fill="#8A6A2A"
                fontFamily="JetBrains Mono, monospace"
                fontSize="8.5"
                letterSpacing="1.2"
              >
                {activeTank.countryCode}
              </text>
            </svg>
          </div>
        </div>

        {/* Long-form biography with drop cap and optimal 65ch measure */}
        <div className="mt-7 space-y-5 max-w-prose text-[15.5px] leading-[1.8] text-[#242924]">
          {hero.biography.map((paragraph, index) => (
            <p key={index} className={index === 0 ? 'drop-cap' : undefined}>
              {paragraph}
            </p>
          ))}
        </div>

        {/* Pull quote separated by top/bottom hairline rules (no thick left border) */}
        <figure className="my-8 py-6 border-y border-[#D8DBD3] text-center px-2 sm:px-6">
          <blockquote className="font-serif italic text-xl md:text-2xl leading-relaxed text-[#141714]">
            “{hero.quote}”
          </blockquote>
          <figcaption className="mt-3 text-xs text-[#505750]">
            {hero.quoteContext}
          </figcaption>
        </figure>

        {/* Key historical milestones */}
        <div>
          <h4 className="text-xs font-semibold text-[#141714] tracking-wide mb-3">
            Dấu mốc lịch sử tiêu biểu
          </h4>
          <ul className="divide-y divide-[#E6E8E2] border-t border-b border-[#E6E8E2]">
            {hero.keyMilestones.map((item, idx) => (
              <li
                key={idx}
                className="py-3 text-sm text-[#2D332D] flex items-baseline gap-4"
              >
                <span className="font-mono text-xs text-[#8A6A2A] tabular-nums shrink-0">
                  0{idx + 1}.
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Cross-reference bar back to linked modern tank */}
        <div className="mt-8 pt-6 border-t border-[#D8DBD3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs text-[#505750]">
              Chiến xa chủ lực hiện tại của {activeTank.country}
            </div>
            <div className="mt-0.5 font-serif text-lg font-semibold text-[#141714]">
              {activeTank.name}{' '}
              <span className="font-mono text-xs font-normal text-[#505750] tabular-nums">
                · {activeTank.weightTons.toFixed(1).replace('.', ',')} tấn · {activeTank.gunCaliberMm} mm
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenTankDetail(activeTank)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F4E3D] hover:text-[#163A2D] cursor-pointer whitespace-nowrap shrink-0 py-1.5"
          >
            <span>Mở hồ sơ xe tăng</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </article>

      {/* Right 5 columns: Curatorial Index Rail of all 10 National Heroes */}
      <aside
        aria-label="Danh sách anh hùng dân tộc theo quốc gia"
        className="lg:col-span-5 bg-white border border-[#D8DBD3]"
      >
        <div className="px-6 py-4 border-b border-[#D8DBD3] bg-[#F5F6F4] flex items-center justify-between text-xs text-[#505750]">
          <span className="font-medium text-[#141714]">Mục lục chân dung (10 quốc gia)</span>
          <span className="font-mono tabular-nums">
            {tanks.findIndex((t) => t.id === activeTank.id) + 1} / {tanks.length}
          </span>
        </div>

        <div className="divide-y divide-[#E6E8E2]">
          {tanks.map((item, idx) => {
            const isSelected = item.id === activeTank.id;
            const num = String(idx + 1).padStart(2, '0');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectHero(item.id)}
                aria-current={isSelected ? 'true' : undefined}
                className={`w-full text-left px-6 py-4 transition-colors cursor-pointer flex items-start justify-between gap-4 ${
                  isSelected
                    ? 'bg-[#1F4E3D] text-white'
                    : 'bg-white text-[#141714] hover:bg-[#F5F6F4]'
                }`}
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <span
                    className={`font-mono text-xs mt-1 tabular-nums shrink-0 ${
                      isSelected ? 'text-white/75' : 'text-[#8A6A2A]'
                    }`}
                  >
                    {num}
                  </span>
                  <div className="min-w-0">
                    <div className="font-serif text-base font-semibold truncate">
                      {item.hero.name}
                    </div>
                    <div
                      className={`text-xs mt-0.5 truncate ${
                        isSelected ? 'text-white/80' : 'text-[#505750]'
                      }`}
                    >
                      {item.country} · {item.name}
                    </div>
                  </div>
                </div>
                <span
                  className={`font-mono text-[11px] mt-1 tabular-nums shrink-0 ${
                    isSelected ? 'text-white/80' : 'text-[#6A716A]'
                  }`}
                >
                  {item.hero.lifespan}
                </span>
              </button>
            );
          })}
        </div>
      </aside>
    </div>
  );
}
