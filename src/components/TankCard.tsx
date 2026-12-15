import { ArrowUpRight, Check, Scale } from 'lucide-react';
import type { TankRecord } from '../data/tanks';
import { TankMedia } from './TankMedia';

interface TankCardProps {
  tank: TankRecord;
  isCompared: boolean;
  onSelect: (tank: TankRecord) => void;
  onToggleCompare: (tankId: TankRecord['id']) => void;
}

export function TankCard({
  tank,
  isCompared,
  onSelect,
  onToggleCompare
}: TankCardProps) {
  const hasPhoto = Boolean(tank.imageUrl);

  return (
    <article className="group bg-white border border-[#D8DBD3] flex flex-col transition-colors duration-200 hover:border-[#1F4E3D]/60">
      {/* Media frame — 4:3 consistent aspect ratio */}
      <button
        type="button"
        onClick={() => onSelect(tank)}
        className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#D8DBD3] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
        aria-label={`Mở hồ sơ chi tiết ${tank.name}`}
      >
        <TankMedia tank={tank} />
      </button>

      {/* Card editorial body */}
      <div className="p-6 flex-1 flex flex-col">
        {/* Quiet unboxed metadata line (zero pills) */}
        <div className="flex items-center justify-between gap-2 text-xs text-[#505750]">
          <div className="flex items-center gap-1.5 min-w-0 truncate">
            <span className="font-mono text-[#1F4E3D] tabular-nums">{tank.catalogCode}</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-[#141714]">{tank.country}</span>
            <span aria-hidden="true">·</span>
            <span>{tank.region}</span>
          </div>
          <span className="text-[11px] text-[#6A716A] shrink-0">
            {hasPhoto ? 'Ảnh tư liệu' : 'Bản vẽ kỹ thuật'}
          </span>
        </div>

        {/* Title */}
        <h3 className="mt-2.5 font-serif text-[22px] leading-snug font-semibold text-[#141714] group-hover:text-[#1F4E3D] transition-colors">
          <button
            type="button"
            onClick={() => onSelect(tank)}
            className="text-left cursor-pointer focus-visible:underline"
          >
            {tank.name}
          </button>
        </h3>

        {/* Brief concise deck */}
        <p className="mt-2 text-sm leading-relaxed text-[#505750] line-clamp-2">
          {tank.overview}
        </p>

        {/* Core specs strip with hairline dividers */}
        <dl className="mt-5 pt-4 border-t border-[#E6E8E2] grid grid-cols-3 gap-3">
          <div>
            <dt className="text-[11px] text-[#646B64]">Trọng lượng</dt>
            <dd className="mt-0.5 font-mono text-sm font-medium text-[#141714] tabular-nums">
              {tank.weightTons.toFixed(1).replace('.', ',')} tấn
            </dd>
          </div>
          <div className="border-l border-[#E6E8E2] pl-3">
            <dt className="text-[11px] text-[#646B64]">Pháo chính</dt>
            <dd className="mt-0.5 font-mono text-sm font-medium text-[#141714] tabular-nums">
              {tank.gunCaliberMm} mm
            </dd>
          </div>
          <div className="border-l border-[#E6E8E2] pl-3">
            <dt className="text-[11px] text-[#646B64]">Biên chế</dt>
            <dd className="mt-0.5 font-mono text-sm font-medium text-[#141714] tabular-nums">
              {tank.serviceYear}
            </dd>
          </div>
        </dl>

        {/* National Hero attribution (unboxed editorial row) */}
        <div className="mt-4 pt-3.5 border-t border-[#E6E8E2] text-xs text-[#505750]">
          <span className="text-[#6A716A]">Anh hùng tiêu biểu: </span>
          <span className="font-medium text-[#141714]">{tank.hero.name}</span>
          <span className="text-[#6A716A]"> ({tank.hero.lifespan})</span>
        </div>

        {/* Actions */}
        <div className="mt-5 pt-4 border-t border-[#E6E8E2] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelect(tank)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F4E3D] hover:text-[#163A2D] cursor-pointer whitespace-nowrap shrink-0 py-1.5"
          >
            <span>Xem hồ sơ</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <button
            type="button"
            onClick={() => onToggleCompare(tank.id)}
            aria-pressed={isCompared}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 min-h-[36px] ${
              isCompared
                ? 'bg-[#1F4E3D] text-white border-[#1F4E3D]'
                : 'bg-transparent text-[#343B34] border-[#CFD3C9] hover:border-[#1F4E3D] hover:text-[#1F4E3D]'
            }`}
          >
            {isCompared ? <Check className="w-3.5 h-3.5" /> : <Scale className="w-3.5 h-3.5" />}
            <span>{isCompared ? 'Đang so sánh' : 'So sánh'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
