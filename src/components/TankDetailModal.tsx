import { useEffect, useState } from 'react';
import { ArrowRight, Check, Scale, X } from 'lucide-react';
import type { TankRecord } from '../data/tanks';
import { TankMedia } from './TankMedia';

interface TankDetailModalProps {
  tank: TankRecord | null;
  isCompared: boolean;
  onClose: () => void;
  onToggleCompare: (tankId: TankRecord['id']) => void;
  onJumpToHero: (tankId: TankRecord['id']) => void;
}

export function TankDetailModal({
  tank,
  isCompared,
  onClose,
  onToggleCompare,
  onJumpToHero
}: TankDetailModalProps) {
  const [viewMode, setViewMode] = useState<'photo' | 'blueprint'>('photo');

  useEffect(() => {
    if (!tank) return;
    setViewMode(tank.imageUrl ? 'photo' : 'blueprint');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [tank, onClose]);

  if (!tank) return null;

  const powerToWeight = (tank.horsepower / tank.weightTons).toFixed(1).replace('.', ',');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141714]/65 p-4 md:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tank-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-[#FFFFFF] border border-[#C7CCC0] w-full max-w-4xl max-h-[90vh] overflow-y-auto my-auto">
        {/* Sticky modal header */}
        <div className="sticky top-0 z-10 bg-white border-b border-[#D8DBD3] px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-[#505750] min-w-0 truncate">
            <span className="font-mono text-[#1F4E3D] font-medium tabular-nums">
              {tank.catalogCode}
            </span>
            <span aria-hidden="true">·</span>
            <span>{tank.country}</span>
            <span aria-hidden="true">·</span>
            <span>{tank.region}</span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onToggleCompare(tank.id)}
              aria-pressed={isCompared}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap min-h-[40px] ${
                isCompared
                  ? 'bg-[#1F4E3D] text-white border-[#1F4E3D]'
                  : 'bg-white text-[#141714] border-[#CFD3C9] hover:border-[#1F4E3D]'
              }`}
            >
              {isCompared ? <Check className="w-3.5 h-3.5" /> : <Scale className="w-3.5 h-3.5" />}
              <span>{isCompared ? 'Đã chọn so sánh' : 'Thêm vào so sánh'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-10 h-10 inline-flex items-center justify-center border border-[#D8DBD3] text-[#141714] hover:bg-[#F5F6F4] transition-colors cursor-pointer"
              aria-label="Đóng hồ sơ"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 md:p-8 space-y-8">
          {/* Title block */}
          <div>
            <h2
              id="tank-modal-title"
              className="font-serif text-3xl md:text-4xl font-semibold text-[#141714] tracking-tight"
            >
              {tank.name}
            </h2>
            <p className="mt-2 text-sm text-[#505750]">
              Biến thể tiêu biểu: {tank.variants.join(' · ')}
            </p>
          </div>

          {/* Artwork / Blueprint viewer (Pattern B) */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-3">
              <p className="text-xs font-serif italic text-[#505750]">
                {viewMode === 'photo' && tank.imageUrl
                  ? tank.imageCaption
                  : `Bản vẽ trắc diện kỹ thuật · ${tank.name} (${tank.lengthTotalM.toFixed(2).replace('.', ',')} m × ${tank.heightM.toFixed(2).replace('.', ',')} m)`}
              </p>

              {tank.imageUrl && (
                <div className="inline-flex border border-[#CFD3C9] bg-[#F5F6F4] p-0.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setViewMode('photo')}
                    className={`px-3 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      viewMode === 'photo'
                        ? 'bg-white text-[#141714]'
                        : 'text-[#505750] hover:text-[#141714]'
                    }`}
                  >
                    Ảnh tư liệu
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('blueprint')}
                    className={`px-3 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      viewMode === 'blueprint'
                        ? 'bg-white text-[#141714]'
                        : 'text-[#505750] hover:text-[#141714]'
                    }`}
                  >
                    Bản vẽ tỷ lệ
                  </button>
                </div>
              )}
            </div>

            <div className="aspect-[16/10] w-full border border-[#D8DBD3] overflow-hidden bg-[#ECEEE9]">
              <TankMedia tank={tank} mode={viewMode} />
            </div>
          </div>

          {/* 4-column headline figures */}
          <div className="grid grid-cols-2 md:grid-cols-4 border-y border-[#D8DBD3] divide-y md:divide-y-0 md:divide-x divide-[#D8DBD3]">
            <div className="py-4 md:pr-5">
              <div className="text-xs text-[#505750]">Trọng lượng chiến đấu</div>
              <div className="mt-1 font-mono text-2xl font-medium text-[#141714] tabular-nums">
                {tank.weightTons.toFixed(1).replace('.', ',')} tấn
              </div>
              {tank.maxWeightTons && (
                <div className="mt-0.5 text-[11px] text-[#646B64] tabular-nums">
                  Tối đa {tank.maxWeightTons.toFixed(1).replace('.', ',')} tấn
                </div>
              )}
            </div>
            <div className="py-4 md:px-5">
              <div className="text-xs text-[#505750]">Cỡ nòng pháo chính</div>
              <div className="mt-1 font-mono text-2xl font-medium text-[#141714] tabular-nums">
                {tank.gunCaliberMm} mm
              </div>
              <div className="mt-0.5 text-[11px] text-[#646B64]">
                {tank.gunType} · {tank.barrelLengthCalibers}
              </div>
            </div>
            <div className="py-4 md:px-5">
              <div className="text-xs text-[#505750]">Công suất / Trọng lượng</div>
              <div className="mt-1 font-mono text-2xl font-medium text-[#141714] tabular-nums">
                {powerToWeight}
              </div>
              <div className="mt-0.5 text-[11px] text-[#646B64] tabular-nums">
                mã lực/tấn ({tank.horsepower.toLocaleString('vi-VN')} HP)
              </div>
            </div>
            <div className="py-4 md:pl-5">
              <div className="text-xs text-[#505750]">Tốc độ tối đa</div>
              <div className="mt-1 font-mono text-2xl font-medium text-[#141714] tabular-nums">
                {tank.topSpeedKmh} km/h
              </div>
              <div className="mt-0.5 text-[11px] text-[#646B64] tabular-nums">
                Tầm hoạt động {tank.rangeKm} km
              </div>
            </div>
          </div>

          {/* Editorial narrative + Accession Metadata dl */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-4">
              <h3 className="font-serif text-xl font-semibold text-[#141714]">
                Tổng quan &amp; học thuyết
              </h3>
              <p className="text-[15px] leading-relaxed text-[#2D332D]">{tank.overview}</p>
              <p className="text-sm leading-relaxed text-[#505750] pt-3 border-t border-[#E6E8E2]">
                {tank.doctrineNote}
              </p>
            </div>

            <div className="lg:col-span-7">
              <h3 className="font-serif text-xl font-semibold text-[#141714] mb-3">
                Thông số kỹ thuật chi tiết
              </h3>
              <dl className="divide-y divide-[#E6E8E2] border-t border-b border-[#E6E8E2] text-sm">
                <div className="py-2.5 grid grid-cols-12 gap-3">
                  <dt className="col-span-5 text-[#505750]">Pháo chính</dt>
                  <dd className="col-span-7 font-medium text-[#141714]">
                    {tank.gunModel} {tank.gunCaliberMm} mm ({tank.gunType}, {tank.barrelLengthCalibers})
                  </dd>
                </div>
                <div className="py-2.5 grid grid-cols-12 gap-3">
                  <dt className="col-span-5 text-[#505750]">Cơ chế nạp đạn &amp; kíp lái</dt>
                  <dd className="col-span-7 text-[#141714] tabular-nums">
                    {tank.loaderType} · {tank.crew} người
                  </dd>
                </div>
                <div className="py-2.5 grid grid-cols-12 gap-3">
                  <dt className="col-span-5 text-[#505750]">Kích thước (Dài × Thân × Cao)</dt>
                  <dd className="col-span-7 font-mono text-[13px] text-[#141714] tabular-nums">
                    {tank.lengthTotalM.toFixed(2).replace('.', ',')} m ×{' '}
                    {tank.lengthHullM.toFixed(2).replace('.', ',')} m ×{' '}
                    {tank.heightM.toFixed(2).replace('.', ',')} m
                  </dd>
                </div>
                <div className="py-2.5 grid grid-cols-12 gap-3">
                  <dt className="col-span-5 text-[#505750]">Động cơ</dt>
                  <dd className="col-span-7 text-[#141714]">{tank.engine}</dd>
                </div>
                <div className="py-2.5 grid grid-cols-12 gap-3">
                  <dt className="col-span-5 text-[#505750]">Hệ thống giáp</dt>
                  <dd className="col-span-7 text-[#141714]">{tank.armorSummary}</dd>
                </div>
                <div className="py-2.5 grid grid-cols-12 gap-3">
                  <dt className="col-span-5 text-[#505750]">Phòng vệ chủ động</dt>
                  <dd className="col-span-7 text-[#141714]">{tank.activeProtection}</dd>
                </div>
                <div className="py-2.5 grid grid-cols-12 gap-3">
                  <dt className="col-span-5 text-[#505750]">Vũ khí phụ</dt>
                  <dd className="col-span-7 text-[#141714]">{tank.secondaryWeapons}</dd>
                </div>
                <div className="py-2.5 grid grid-cols-12 gap-3">
                  <dt className="col-span-5 text-[#505750]">Tình trạng biên chế</dt>
                  <dd className="col-span-7 text-[#141714]">{tank.serviceNote}</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Linked National Hero summary */}
          <div className="bg-[#F5F6F4] border border-[#D8DBD3] p-6 md:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs text-[#8A6A2A] font-medium">
                Anh hùng dân tộc · {tank.country} · {tank.hero.lifespan}
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#141714]">
                {tank.hero.name}
              </h3>
              <p className="text-xs text-[#505750]">{tank.hero.title}</p>
              <p className="text-sm leading-relaxed text-[#2D332D] pt-1">{tank.hero.summary}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onJumpToHero(tank.id);
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#1F4E3D] text-white text-sm font-medium hover:bg-[#163A2D] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[42px]"
            >
              <span>Đọc tiểu sử đầy đủ</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
