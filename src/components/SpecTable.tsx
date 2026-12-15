import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import type { TankRecord } from '../data/tanks';

type SortKey = 'catalogCode' | 'country' | 'weightTons' | 'gunCaliberMm' | 'topSpeedKmh' | 'serviceYear';

interface SpecTableProps {
  tanks: TankRecord[];
  onSelectTank: (tank: TankRecord) => void;
  onSelectHero: (tankId: TankRecord['id']) => void;
}

export function SpecTable({ tanks, onSelectTank, onSelectHero }: SpecTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>('catalogCode');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir(key === 'weightTons' || key === 'topSpeedKmh' || key === 'serviceYear' ? 'desc' : 'asc');
    }
  };

  const sortedTanks = useMemo(() => {
    const copy = [...tanks];
    copy.sort((a, b) => {
      let cmp = 0;
      switch (sortKey) {
        case 'catalogCode':
          cmp = a.catalogCode.localeCompare(b.catalogCode);
          break;
        case 'country':
          cmp = a.country.localeCompare(b.country, 'vi');
          break;
        case 'weightTons':
          cmp = a.weightTons - b.weightTons;
          break;
        case 'gunCaliberMm':
          cmp = a.gunCaliberMm - b.gunCaliberMm || a.barrelLengthCalibers.localeCompare(b.barrelLengthCalibers);
          break;
        case 'topSpeedKmh':
          cmp = a.topSpeedKmh - b.topSpeedKmh;
          break;
        case 'serviceYear':
          cmp = a.serviceYear - b.serviceYear;
          break;
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return copy;
  }, [tanks, sortKey, sortDir]);

  const maxWeightRef = 75;

  const renderSortIcon = (key: SortKey) => {
    if (sortKey !== key) return <ArrowUpDown className="w-3.5 h-3.5 text-[#8A918A]" />;
    return sortDir === 'asc' ? (
      <ArrowUp className="w-3.5 h-3.5 text-[#1F4E3D]" />
    ) : (
      <ArrowDown className="w-3.5 h-3.5 text-[#1F4E3D]" />
    );
  };

  return (
    <div className="bg-white border border-[#D8DBD3] overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[920px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#D8DBD3] bg-[#F5F6F4] text-xs font-medium text-[#505750]">
              <th className="py-3.5 pl-6 pr-3 w-20">
                <button
                  type="button"
                  onClick={() => handleSort('catalogCode')}
                  className="inline-flex items-center gap-1 hover:text-[#141714] cursor-pointer whitespace-nowrap"
                >
                  <span>Mã</span>
                  {renderSortIcon('catalogCode')}
                </button>
              </th>
              <th className="py-3.5 px-3">Mẫu xe &amp; biến thể</th>
              <th className="py-3.5 px-3">
                <button
                  type="button"
                  onClick={() => handleSort('country')}
                  className="inline-flex items-center gap-1 hover:text-[#141714] cursor-pointer whitespace-nowrap"
                >
                  <span>Quốc gia</span>
                  {renderSortIcon('country')}
                </button>
              </th>
              <th className="py-3.5 px-3 w-48">
                <button
                  type="button"
                  onClick={() => handleSort('weightTons')}
                  className="inline-flex items-center gap-1 hover:text-[#141714] cursor-pointer whitespace-nowrap"
                >
                  <span>Trọng lượng (tấn)</span>
                  {renderSortIcon('weightTons')}
                </button>
              </th>
              <th className="py-3.5 px-3">
                <button
                  type="button"
                  onClick={() => handleSort('gunCaliberMm')}
                  className="inline-flex items-center gap-1 hover:text-[#141714] cursor-pointer whitespace-nowrap"
                >
                  <span>Pháo chính</span>
                  {renderSortIcon('gunCaliberMm')}
                </button>
              </th>
              <th className="py-3.5 px-3">Kíp lái</th>
              <th className="py-3.5 px-3">
                <button
                  type="button"
                  onClick={() => handleSort('topSpeedKmh')}
                  className="inline-flex items-center gap-1 hover:text-[#141714] cursor-pointer whitespace-nowrap"
                >
                  <span>Tốc độ</span>
                  {renderSortIcon('topSpeedKmh')}
                </button>
              </th>
              <th className="py-3.5 px-3">
                <button
                  type="button"
                  onClick={() => handleSort('serviceYear')}
                  className="inline-flex items-center gap-1 hover:text-[#141714] cursor-pointer whitespace-nowrap"
                >
                  <span>Biên chế</span>
                  {renderSortIcon('serviceYear')}
                </button>
              </th>
              <th className="py-3.5 pl-3 pr-6">Anh hùng dân tộc</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E6E8E2] text-sm">
            {sortedTanks.map((tank) => {
              const barPct = Math.round((tank.weightTons / maxWeightRef) * 100);
              return (
                <tr
                  key={tank.id}
                  onClick={() => onSelectTank(tank)}
                  className="group hover:bg-[#F5F6F4]/80 transition-colors cursor-pointer"
                >
                  <td className="py-4 pl-6 pr-3 font-mono text-xs text-[#1F4E3D] tabular-nums align-top">
                    {tank.catalogCode}
                  </td>
                  <td className="py-4 px-3 align-top">
                    <div className="font-medium text-[#141714] group-hover:text-[#1F4E3D] transition-colors">
                      {tank.name}
                    </div>
                    <div className="text-xs text-[#646B64] mt-0.5">
                      {tank.loaderType} · {(tank.horsepower / tank.weightTons).toFixed(1).replace('.', ',')} mã lực/tấn
                    </div>
                  </td>
                  <td className="py-4 px-3 align-top whitespace-nowrap">
                    <div className="text-[#141714]">{tank.country}</div>
                    <div className="text-xs text-[#646B64]">{tank.region}</div>
                  </td>
                  <td className="py-4 px-3 align-top">
                    <div className="font-mono text-sm text-[#141714] tabular-nums">
                      {tank.weightTons.toFixed(1).replace('.', ',')} tấn
                      {tank.maxWeightTons ? (
                        <span className="text-xs text-[#646B64]">
                          {' '}
                          (tới {tank.maxWeightTons.toFixed(0)})
                        </span>
                      ) : null}
                    </div>
                    <div className="mt-1.5 h-1.5 w-full bg-[#E6E8E2] overflow-hidden">
                      <div
                        className="h-full bg-[#1F4E3D]"
                        style={{ width: `${barPct}%` }}
                      />
                    </div>
                  </td>
                  <td className="py-4 px-3 align-top whitespace-nowrap">
                    <div className="font-mono text-sm text-[#141714] tabular-nums">
                      {tank.gunCaliberMm} mm {tank.barrelLengthCalibers}
                    </div>
                    <div className="text-xs text-[#646B64]">
                      {tank.gunModel} · {tank.gunType.toLowerCase()}
                    </div>
                  </td>
                  <td className="py-4 px-3 font-mono text-sm text-[#141714] tabular-nums align-top whitespace-nowrap">
                    {tank.crew} người
                  </td>
                  <td className="py-4 px-3 font-mono text-sm text-[#141714] tabular-nums align-top whitespace-nowrap">
                    {tank.topSpeedKmh} km/h
                  </td>
                  <td className="py-4 px-3 font-mono text-sm text-[#141714] tabular-nums align-top whitespace-nowrap">
                    {tank.serviceYear}
                  </td>
                  <td className="py-4 pl-3 pr-6 align-top">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectHero(tank.id);
                      }}
                      className="text-left text-sm text-[#141714] hover:text-[#1F4E3D] hover:underline cursor-pointer"
                    >
                      {tank.hero.name}
                    </button>
                    <div className="text-xs text-[#646B64] tabular-nums">{tank.hero.lifespan}</div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="px-6 py-3 bg-[#F5F6F4] border-t border-[#D8DBD3] flex flex-wrap items-center justify-between gap-2 text-xs text-[#505750]">
        <span>Nhấn vào từng tiêu đề cột để sắp xếp, hoặc nhấn vào một dòng để mở hồ sơ chi tiết.</span>
        <span className="font-mono tabular-nums">
          Thang thanh trọng lượng quy chiếu tối đa: 75 tấn (Challenger 2 TES)
        </span>
      </div>
    </div>
  );
}
