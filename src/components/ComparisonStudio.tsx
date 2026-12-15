import { Plus, X } from 'lucide-react';
import type { TankRecord, TankSilhouetteId } from '../data/tanks';
import { TankBlueprint } from './TankBlueprint';

interface ComparisonStudioProps {
  tanks: TankRecord[];
  selectedIds: TankSilhouetteId[];
  onChangeSlot: (index: number, newId: TankSilhouetteId) => void;
  onAddSlot: () => void;
  onRemoveSlot: (index: number) => void;
  onOpenDetail: (tank: TankRecord) => void;
}

interface MetricRow {
  label: string;
  unit: string;
  maxValue: number;
  getValue: (t: TankRecord) => number;
  formatValue: (t: TankRecord) => string;
}

const METRICS: MetricRow[] = [
  {
    label: 'Trọng lượng chiến đấu',
    unit: 'tấn',
    maxValue: 75,
    getValue: (t) => t.weightTons,
    formatValue: (t) =>
      `${t.weightTons.toFixed(1).replace('.', ',')} tấn${
        t.maxWeightTons ? ` (tối đa ${t.maxWeightTons.toFixed(0)})` : ''
      }`
  },
  {
    label: 'Cỡ nòng pháo chính',
    unit: 'mm',
    maxValue: 130,
    getValue: (t) => t.gunCaliberMm,
    formatValue: (t) => `${t.gunCaliberMm} mm · ${t.barrelLengthCalibers}`
  },
  {
    label: 'Chiều dài tổng thể (kèm pháo)',
    unit: 'm',
    maxValue: 12,
    getValue: (t) => t.lengthTotalM,
    formatValue: (t) => `${t.lengthTotalM.toFixed(2).replace('.', ',')} m`
  },
  {
    label: 'Công suất động cơ',
    unit: 'mã lực',
    maxValue: 1600,
    getValue: (t) => t.horsepower,
    formatValue: (t) => `${t.horsepower.toLocaleString('vi-VN')} HP`
  },
  {
    label: 'Tỷ lệ công suất / trọng lượng',
    unit: 'HP/tấn',
    maxValue: 30,
    getValue: (t) => t.horsepower / t.weightTons,
    formatValue: (t) => `${(t.horsepower / t.weightTons).toFixed(1).replace('.', ',')} HP/tấn`
  },
  {
    label: 'Tốc độ tối đa trên đường bằng',
    unit: 'km/h',
    maxValue: 80,
    getValue: (t) => t.topSpeedKmh,
    formatValue: (t) => `${t.topSpeedKmh} km/h`
  },
  {
    label: 'Tầm hoạt động tiêu chuẩn',
    unit: 'km',
    maxValue: 600,
    getValue: (t) => t.rangeKm,
    formatValue: (t) => `${t.rangeKm} km`
  }
];

export function ComparisonStudio({
  tanks,
  selectedIds,
  onChangeSlot,
  onAddSlot,
  onRemoveSlot,
  onOpenDetail
}: ComparisonStudioProps) {
  const selectedTanks = selectedIds
    .map((id) => tanks.find((t) => t.id === id))
    .filter((t): t is TankRecord => Boolean(t));

  const colGridClass =
    selectedTanks.length === 3
      ? 'grid-cols-1 md:grid-cols-3'
      : 'grid-cols-1 md:grid-cols-2';

  return (
    <div className="bg-white border border-[#D8DBD3]">
      {/* Top selector toolbar */}
      <div className="p-6 border-b border-[#D8DBD3] bg-[#F5F6F4] flex flex-wrap items-end justify-between gap-4">
        <div className={`grid ${colGridClass} gap-4 flex-1 min-w-[280px]`}>
          {selectedTanks.map((tank, idx) => (
            <div key={`${tank.id}-${idx}`} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-xs text-[#505750]">
                <label htmlFor={`compare-slot-${idx}`} className="font-medium">
                  Mẫu xe {idx + 1}
                </label>
                {selectedTanks.length > 2 && (
                  <button
                    type="button"
                    onClick={() => onRemoveSlot(idx)}
                    className="inline-flex items-center gap-1 text-[#505750] hover:text-[#141714] cursor-pointer"
                    aria-label={`Bỏ mẫu xe ${idx + 1}`}
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Bỏ</span>
                  </button>
                )}
              </div>
              <select
                id={`compare-slot-${idx}`}
                value={tank.id}
                onChange={(e) => onChangeSlot(idx, e.target.value as TankSilhouetteId)}
                className="w-full h-10 px-3 bg-white border border-[#CFD3C9] text-sm text-[#141714] font-medium cursor-pointer focus:border-[#1F4E3D]"
              >
                {tanks.map((option) => (
                  <option
                    key={option.id}
                    value={option.id}
                    disabled={selectedIds.includes(option.id) && option.id !== tank.id}
                  >
                    {option.country} — {option.name} ({option.weightTons.toFixed(1).replace('.', ',')} tấn)
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>

        {selectedTanks.length < 3 && (
          <button
            type="button"
            onClick={onAddSlot}
            className="h-10 px-4 border border-[#1F4E3D] text-[#1F4E3D] text-xs font-medium inline-flex items-center gap-1.5 hover:bg-[#1F4E3D] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Thêm xe thứ 3</span>
          </button>
        )}
      </div>

      {/* Synchronized SVG blueprint profile comparison */}
      <div className={`grid ${colGridClass} divide-y md:divide-y-0 md:divide-x divide-[#D8DBD3] border-b border-[#D8DBD3]`}>
        {selectedTanks.map((tank) => (
          <div key={tank.id} className="flex flex-col">
            <div className="aspect-[16/10] w-full border-b border-[#E6E8E2]">
              <TankBlueprint tank={tank} compact />
            </div>
            <div className="p-5 flex items-baseline justify-between gap-3">
              <div>
                <div className="text-xs text-[#505750]">
                  {tank.country} · Biên chế {tank.serviceYear}
                </div>
                <h3 className="mt-0.5 font-serif text-xl font-semibold text-[#141714]">
                  {tank.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onOpenDetail(tank)}
                className="text-xs font-medium text-[#1F4E3D] hover:underline cursor-pointer whitespace-nowrap shrink-0"
              >
                Chi tiết
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Quantitative visual bar rows */}
      <div className="divide-y divide-[#E6E8E2]">
        {METRICS.map((metric) => {
          const highestVal = Math.max(...selectedTanks.map((t) => metric.getValue(t)));
          return (
            <div key={metric.label} className="px-6 py-4">
              <div className="text-xs font-medium text-[#505750] mb-3">
                {metric.label}
              </div>
              <div className={`grid ${colGridClass} gap-6`}>
                {selectedTanks.map((tank) => {
                  const val = metric.getValue(tank);
                  const pct = Math.min(100, Math.round((val / metric.maxValue) * 100));
                  const isHighest = val === highestVal;
                  return (
                    <div key={tank.id}>
                      <div className="flex items-baseline justify-between gap-2 text-sm">
                        <span className="text-xs text-[#646B64] truncate">{tank.country}</span>
                        <span
                          className={`font-mono tabular-nums ${
                            isHighest ? 'font-semibold text-[#1F4E3D]' : 'text-[#141714]'
                          }`}
                        >
                          {metric.formatValue(tank)}
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 bg-[#ECEEE9] overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${
                            isHighest ? 'bg-[#1F4E3D]' : 'bg-[#8E9A92]'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Qualitative architectural comparison rows */}
        <div className="px-6 py-5">
          <div className="text-xs font-medium text-[#505750] mb-3">
            Kiến trúc pháo &amp; tổ lái
          </div>
          <div className={`grid ${colGridClass} gap-6 text-sm`}>
            {selectedTanks.map((tank) => (
              <div key={tank.id} className="space-y-1">
                <div className="font-medium text-[#141714]">
                  {tank.gunModel} ({tank.gunType.toLowerCase()})
                </div>
                <div className="text-xs text-[#505750] tabular-nums">
                  Nạp đạn: {tank.loaderType} · Kíp lái: {tank.crew} người
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="px-6 py-5">
          <div className="text-xs font-medium text-[#505750] mb-3">
            Hệ thống bảo vệ &amp; giáp
          </div>
          <div className={`grid ${colGridClass} gap-6 text-xs leading-relaxed text-[#2D332D]`}>
            {selectedTanks.map((tank) => (
              <div key={tank.id} className="space-y-1.5">
                <p>{tank.armorSummary}</p>
                <p className="text-[#505750]">{tank.activeProtection}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="px-6 py-5 bg-[#F5F6F4]/70">
          <div className="text-xs font-medium text-[#8A6A2A] mb-3">
            Anh hùng dân tộc &amp; di sản gắn liền
          </div>
          <div className={`grid ${colGridClass} gap-6`}>
            {selectedTanks.map((tank) => (
              <div key={tank.id}>
                <div className="font-serif text-lg font-semibold text-[#141714]">
                  {tank.hero.name}
                </div>
                <div className="text-xs text-[#505750] mt-0.5">
                  {tank.hero.lifespan} · {tank.hero.connectionType}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
