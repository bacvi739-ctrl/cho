import { useMemo, useState } from 'react';
import { ArrowDown, Menu, RotateCcw, Search, X } from 'lucide-react';
import {
  HERO_BANNER_IMAGE,
  TANKS,
  type Region,
  type TankRecord,
  type TankSilhouetteId
} from './data/tanks';
import { TankCard } from './components/TankCard';
import { TankDetailModal } from './components/TankDetailModal';
import { SpecTable } from './components/SpecTable';
import { ComparisonStudio } from './components/ComparisonStudio';
import { HeroGallery } from './components/HeroGallery';
import { TankBlueprint } from './components/TankBlueprint';

type RegionFilter = 'Tất cả' | Region;
type CaliberFilter = 'all' | '120' | '125';
type SortOption = 'default' | 'weight-desc' | 'weight-asc' | 'year-desc' | 'speed-desc';

const REGIONS: RegionFilter[] = ['Tất cả', 'Châu Á', 'Châu Âu', 'Châu Mỹ', 'Trung Đông'];

export default function App() {
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('Tất cả');
  const [caliberFilter, setCaliberFilter] = useState<CaliberFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('default');
  const [activeModalTank, setActiveModalTank] = useState<TankRecord | null>(null);
  const [compareIds, setCompareIds] = useState<TankSilhouetteId[]>(['t90s', 'm1a2']);
  const [activeHeroTankId, setActiveHeroTankId] = useState<TankSilhouetteId>('t90s');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const filteredTanks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = TANKS.filter((tank) => {
      if (regionFilter !== 'Tất cả' && tank.region !== regionFilter) return false;
      if (caliberFilter !== 'all' && String(tank.gunCaliberMm) !== caliberFilter) return false;
      if (q) {
        const haystack = [
          tank.name,
          tank.country,
          tank.region,
          tank.gunModel,
          `${tank.gunCaliberMm}mm`,
          tank.hero.name,
          ...tank.variants
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortOption) {
      case 'weight-desc':
        sorted.sort((a, b) => b.weightTons - a.weightTons);
        break;
      case 'weight-asc':
        sorted.sort((a, b) => a.weightTons - b.weightTons);
        break;
      case 'year-desc':
        sorted.sort((a, b) => b.serviceYear - a.serviceYear);
        break;
      case 'speed-desc':
        sorted.sort((a, b) => b.topSpeedKmh - a.topSpeedKmh);
        break;
      default:
        break;
    }
    return sorted;
  }, [regionFilter, caliberFilter, searchQuery, sortOption]);

  const hasActiveFilters =
    regionFilter !== 'Tất cả' ||
    caliberFilter !== 'all' ||
    searchQuery.trim() !== '' ||
    sortOption !== 'default';

  const resetFilters = () => {
    setRegionFilter('Tất cả');
    setCaliberFilter('all');
    setSearchQuery('');
    setSortOption('default');
  };

  const handleToggleCompare = (tankId: TankSilhouetteId) => {
    setCompareIds((prev) => {
      if (prev.includes(tankId)) {
        if (prev.length <= 2) {
          const fallback = TANKS.find((t) => !prev.includes(t.id));
          if (!fallback) return prev;
          return prev.map((id) => (id === tankId ? fallback.id : id));
        }
        return prev.filter((id) => id !== tankId);
      }
      if (prev.length < 3) return [...prev, tankId];
      return [prev[0], prev[1], tankId];
    });
  };

  const handleChangeCompareSlot = (index: number, newId: TankSilhouetteId) => {
    setCompareIds((prev) => prev.map((id, i) => (i === index ? newId : id)));
  };

  const handleAddCompareSlot = () => {
    if (compareIds.length >= 3) return;
    const nextTank = TANKS.find((t) => !compareIds.includes(t.id));
    if (nextTank) setCompareIds((prev) => [...prev, nextTank.id]);
  };

  const handleRemoveCompareSlot = (index: number) => {
    if (compareIds.length <= 2) return;
    setCompareIds((prev) => prev.filter((_, i) => i !== index));
  };

  const handleJumpToHero = (tankId: TankSilhouetteId) => {
    setActiveHeroTankId(tankId);
    const el = document.getElementById('anh-hung');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#F5F6F4] text-[#141714] flex flex-col">
      {/* Strict 3-zone Top Navigation Bar Contract */}
      <header className="sticky top-0 z-40 h-16 bg-[#F5F6F4]/95 backdrop-blur-sm border-b border-[#D8DBD3]">
        <div className="max-w-[1280px] mx-auto h-full px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-serif text-xl font-bold tracking-tight text-[#141714] whitespace-nowrap shrink-0"
          >
            Thiết Giáp Chí
          </a>

          {/* Zone 2: 4 concise single-line text links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#505750]"
          >
            <a
              href="#danh-muc"
              className="hover:text-[#141714] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Danh mục xe
            </a>
            <a
              href="#thong-so"
              className="hover:text-[#141714] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Bảng thông số
            </a>
            <a
              href="#so-sanh"
              className="hover:text-[#141714] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              So sánh
            </a>
            <a
              href="#anh-hung"
              className="hover:text-[#141714] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Anh hùng
            </a>
          </nav>

          {/* Zone 3: 1 primary action (desktop) / menu button (mobile) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('so-sanh')}
              className="hidden md:inline-flex items-center px-4 py-2 text-xs font-medium text-white bg-[#1F4E3D] hover:bg-[#163A2D] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[38px]"
            >
              So sánh ({compareIds.length})
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden w-10 h-10 inline-flex items-center justify-center border border-[#CFD3C9] text-[#141714] cursor-pointer"
              aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile slide-down drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#F5F6F4] border-b border-[#D8DBD3] px-6 py-4 space-y-1">
            <button
              type="button"
              onClick={() => scrollToSection('danh-muc')}
              className="block w-full text-left py-2.5 text-sm font-medium text-[#141714] border-b border-[#E6E8E2]"
            >
              Danh mục xe
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('thong-so')}
              className="block w-full text-left py-2.5 text-sm font-medium text-[#141714] border-b border-[#E6E8E2]"
            >
              Bảng thông số
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('so-sanh')}
              className="block w-full text-left py-2.5 text-sm font-medium text-[#141714] border-b border-[#E6E8E2]"
            >
              So sánh ({compareIds.length})
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('anh-hung')}
              className="block w-full text-left py-2.5 text-sm font-medium text-[#141714]"
            >
              Anh hùng dân tộc
            </button>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* HERO MARQUEE SECTION */}
        <section className="border-b border-[#D8DBD3] bg-white">
          <div className="max-w-[1280px] mx-auto px-6 py-12 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left editorial intro */}
              <div className="lg:col-span-5 flex flex-col justify-between py-1">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#505750]">
                    <span className="font-medium text-[#1F4E3D]">Hồ sơ bách khoa</span>
                    <span aria-hidden="true">·</span>
                    <span>10 quốc gia</span>
                    <span aria-hidden="true">·</span>
                    <span>Biên chế hiện hành</span>
                  </div>

                  <h1 className="mt-5 font-serif text-4xl sm:text-[46px] lg:text-[52px] font-semibold leading-[1.12] tracking-tight text-[#141714]">
                    Xe tăng chiến đấu chủ lực và di sản anh hùng
                  </h1>

                  <p className="mt-5 text-[15.5px] leading-[1.7] text-[#454C45] max-w-xl">
                    Chuyên khảo tổng hợp các dòng chiến xa chủ lực đang phục vụ tại 10 quốc gia —
                    từ biến thể, trọng lượng chiến đấu, cỡ nòng pháo chính đến chân dung những anh
                    hùng dân tộc và vị tướng đã định hình tinh thần thiết giáp của mỗi nước.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#E6E8E2] flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => scrollToSection('danh-muc')}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#1F4E3D] text-white text-sm font-medium hover:bg-[#163A2D] transition-colors cursor-pointer whitespace-nowrap min-h-[44px]"
                  >
                    <span>Khám phá danh mục</span>
                    <ArrowDown className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('anh-hung')}
                    className="text-sm font-medium text-[#141714] hover:text-[#1F4E3D] underline underline-offset-4 cursor-pointer whitespace-nowrap py-2"
                  >
                    Đọc hồ sơ anh hùng
                  </button>
                </div>
              </div>

              {/* Right dominant focal photography */}
              <figure className="lg:col-span-7 flex flex-col">
                <div className="flex-1 min-h-[260px] lg:min-h-[380px] aspect-[16/9] lg:aspect-auto border border-[#D8DBD3] overflow-hidden bg-[#ECEEE9]">
                  {!heroImgFailed ? (
                    <img
                      src={HERO_BANNER_IMAGE}
                      alt="Xe tăng chiến đấu chủ lực hiện đại góc nghiêng ba phần tư trên thao trường cao nguyên buổi sớm"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <TankBlueprint tank={TANKS[0]} />
                  )}
                </div>
                <figcaption className="mt-2.5 flex items-center justify-between gap-4 text-xs font-serif italic text-[#505750]">
                  <span>
                    Hình 01 · Chiến xa chiến đấu chủ lực với pháo nòng trơn 125 mm trên thao trường cao nguyên.
                  </span>
                  <span className="font-sans not-italic text-[11px] text-[#6A716A] shrink-0 hidden sm:inline">
                    Lưu trữ tư liệu
                  </span>
                </figcaption>
              </figure>
            </div>

            {/* Full-width 4-column Institutional KPI Strip below hero split */}
            <div className="mt-12 pt-8 border-t border-[#D8DBD3] grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-8">
              <div>
                <div className="font-mono text-2xl sm:text-3xl font-medium text-[#141714] tabular-nums">
                  10 mẫu
                </div>
                <div className="mt-1 text-xs text-[#505750]">
                  Xe tăng chủ lực đại diện 4 khu vực
                </div>
              </div>
              <div className="lg:border-l lg:border-[#E6E8E2] lg:pl-8">
                <div className="font-mono text-2xl sm:text-3xl font-medium text-[#141714] tabular-nums">
                  44,0 – 66,8 tấn
                </div>
                <div className="mt-1 text-xs text-[#505750]">
                  Trọng lượng tiêu chuẩn (tới 75 tấn gói TES)
                </div>
              </div>
              <div className="lg:border-l lg:border-[#E6E8E2] lg:pl-8">
                <div className="font-mono text-2xl sm:text-3xl font-medium text-[#141714] tabular-nums">
                  120 / 125 mm
                </div>
                <div className="mt-1 text-xs text-[#505750]">
                  Hai chuẩn cỡ nòng pháo chính phổ biến
                </div>
              </div>
              <div className="lg:border-l lg:border-[#E6E8E2] lg:pl-8">
                <div className="font-mono text-2xl sm:text-3xl font-medium text-[#141714] tabular-nums">
                  10 nhân vật
                </div>
                <div className="mt-1 text-xs text-[#505750]">
                  Anh hùng dân tộc &amp; danh tướng tiêu biểu
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 01: INTERACTIVE TANK ARCHIVE CATALOG */}
        <section id="danh-muc" className="scroll-mt-20 py-16 lg:py-20 border-b border-[#D8DBD3]">
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <div className="text-xs font-medium text-[#1F4E3D]">01. Danh mục hiện vật</div>
                <h2 className="mt-2 font-serif text-3xl lg:text-4xl font-semibold text-[#141714] tracking-tight">
                  Các dòng xe tăng chủ lực hiện tại
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#505750]">
                  Kết hợp ảnh tư liệu và bản vẽ trắc diện tỷ lệ chuẩn. Chọn bất kỳ chiến xa nào để
                  mở hồ sơ kỹ thuật đầy đủ, hoặc đánh dấu để đưa vào phòng so sánh.
                </p>
              </div>
              <div className="text-xs text-[#505750] font-mono tabular-nums shrink-0">
                Hiển thị {filteredTanks.length} / {TANKS.length} mẫu xe
              </div>
            </div>

            {/* Clean interactive filter toolbar */}
            <div className="bg-white border border-[#D8DBD3] p-4 mb-8 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
              {/* Region segmented tabs */}
              <div
                className="flex flex-wrap items-center gap-1"
                role="group"
                aria-label="Lọc theo khu vực"
              >
                {REGIONS.map((region) => {
                  const active = regionFilter === region;
                  return (
                    <button
                      key={region}
                      type="button"
                      onClick={() => setRegionFilter(region)}
                      aria-pressed={active}
                      className={`px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[38px] ${
                        active
                          ? 'bg-[#1F4E3D] text-white'
                          : 'bg-[#F5F6F4] text-[#3E453E] hover:text-[#141714] hover:bg-[#E7EAE4]'
                      }`}
                    >
                      {region}
                    </button>
                  );
                })}
              </div>

              {/* Right controls: Caliber + Search + Sort */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                {/* Caliber segmented buttons */}
                <div
                  className="inline-flex border border-[#CFD3C9] bg-[#F5F6F4] p-0.5 shrink-0"
                  role="group"
                  aria-label="Lọc theo cỡ nòng pháo chính"
                >
                  {(
                    [
                      { value: 'all', label: 'Mọi cỡ nòng' },
                      { value: '120', label: '120 mm' },
                      { value: '125', label: '125 mm' }
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => setCaliberFilter(item.value)}
                      aria-pressed={caliberFilter === item.value}
                      className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        caliberFilter === item.value
                          ? 'bg-white text-[#141714]'
                          : 'text-[#505750] hover:text-[#141714]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                {/* Search input */}
                <div className="relative flex-1 sm:w-56">
                  <Search
                    className="w-4 h-4 text-[#6A716A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm xe, quốc gia, anh hùng..."
                    aria-label="Tìm kiếm xe tăng, quốc gia hoặc anh hùng dân tộc"
                    className="w-full h-[38px] pl-9 pr-3 text-xs bg-[#F5F6F4] border border-[#CFD3C9] text-[#141714] placeholder:text-[#6A716A] focus:bg-white focus:border-[#1F4E3D]"
                  />
                </div>

                {/* Sort select */}
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value as SortOption)}
                  aria-label="Sắp xếp danh sách xe tăng"
                  className="h-[38px] px-3 text-xs bg-[#F5F6F4] border border-[#CFD3C9] text-[#141714] cursor-pointer focus:bg-white focus:border-[#1F4E3D] shrink-0"
                >
                  <option value="default">Sắp xếp: Thứ tự hồ sơ</option>
                  <option value="weight-desc">Trọng lượng: Nặng nhất</option>
                  <option value="weight-asc">Trọng lượng: Nhẹ nhất</option>
                  <option value="year-desc">Biên chế: Mới nhất</option>
                  <option value="speed-desc">Tốc độ: Nhanh nhất</option>
                </select>
              </div>
            </div>

            {/* Grid of cards or empty state */}
            {filteredTanks.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTanks.map((tank) => (
                  <TankCard
                    key={tank.id}
                    tank={tank}
                    isCompared={compareIds.includes(tank.id)}
                    onSelect={setActiveModalTank}
                    onToggleCompare={handleToggleCompare}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white border border-[#D8DBD3] py-16 px-6 text-center">
                <p className="font-serif text-xl text-[#141714]">
                  Không tìm thấy mẫu xe phù hợp với bộ lọc hiện tại.
                </p>
                <p className="mt-2 text-sm text-[#505750]">
                  Hãy thử mở rộng khu vực, cỡ nòng pháo chính hoặc xóa từ khóa tìm kiếm.
                </p>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-5 inline-flex items-center gap-2 px-4 py-2 border border-[#1F4E3D] text-[#1F4E3D] text-xs font-medium hover:bg-[#1F4E3D] hover:text-white transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Đặt lại bộ lọc</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </section>

        {/* SECTION 02: TABULAR SPECIFICATION MATRIX */}
        <section id="thong-so" className="scroll-mt-20 py-16 lg:py-20 bg-white border-b border-[#D8DBD3]">
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="max-w-2xl mb-10">
              <div className="text-xs font-medium text-[#1F4E3D]">02. Bảng đối chiếu</div>
              <h2 className="mt-2 font-serif text-3xl lg:text-4xl font-semibold text-[#141714] tracking-tight">
                Tổng hợp trọng lượng và cỡ nòng pháo chính
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#505750]">
                Đối chiếu nhanh hai trường phái thiết kế chính: nhóm 44–55 tấn gọn nhẹ dùng bộ nạp
                đạn tự động (kíp 3 người) và nhóm 64–67 tấn giáp hạng nặng kíp 4 người.
              </p>
            </div>

            <SpecTable
              tanks={TANKS}
              onSelectTank={setActiveModalTank}
              onSelectHero={handleJumpToHero}
            />
          </div>
        </section>

        {/* SECTION 03: SIDE-BY-SIDE COMPARISON STUDIO */}
        <section id="so-sanh" className="scroll-mt-20 py-16 lg:py-20 border-b border-[#D8DBD3]">
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <div className="text-xs font-medium text-[#1F4E3D]">03. Phòng so sánh</div>
                <h2 className="mt-2 font-serif text-3xl lg:text-4xl font-semibold text-[#141714] tracking-tight">
                  So sánh trực tiếp từng cặp chiến xa
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#505750]">
                  Chọn từ 2 đến 3 mẫu xe tăng để đối chiếu bản vẽ trắc diện, trọng lượng, cỡ nòng,
                  tỷ lệ công suất trên trọng lượng, hệ thống bảo vệ và anh hùng gắn liền.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#505750]">
                <span>Gợi ý nhanh:</span>
                <button
                  type="button"
                  onClick={() => setCompareIds(['t90s', 'k2', 'type10'])}
                  className="underline underline-offset-4 hover:text-[#1F4E3D] cursor-pointer whitespace-nowrap"
                >
                  Châu Á (T-90S · K2 · Type 10)
                </button>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => setCompareIds(['m1a2', 'leopard2', 'leclerc'])}
                  className="underline underline-offset-4 hover:text-[#1F4E3D] cursor-pointer whitespace-nowrap"
                >
                  NATO (Abrams · Leopard 2 · Leclerc)
                </button>
              </div>
            </div>

            <ComparisonStudio
              tanks={TANKS}
              selectedIds={compareIds}
              onChangeSlot={handleChangeCompareSlot}
              onAddSlot={handleAddCompareSlot}
              onRemoveSlot={handleRemoveCompareSlot}
              onOpenDetail={setActiveModalTank}
            />
          </div>
        </section>

        {/* SECTION 04: NATIONAL HEROES EDITORIAL GALLERY */}
        <section id="anh-hung" className="scroll-mt-20 py-16 lg:py-20 bg-white">
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="max-w-2xl mb-10">
              <div className="text-xs font-medium text-[#8A6A2A]">04. Di sản &amp; con người</div>
              <h2 className="mt-2 font-serif text-3xl lg:text-4xl font-semibold text-[#141714] tracking-tight">
                Các anh hùng dân tộc và danh tướng thiết giáp
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#505750]">
                Đằng sau lớp thép và hỏa lực là truyền thống lịch sử của từng quốc gia — những vị
                anh hùng trực tiếp được đặt tên cho chiến xa hoặc trở thành biểu tượng tinh thần
                của lực lượng bảo vệ đất nước.
              </p>
            </div>

            <HeroGallery
              tanks={TANKS}
              activeTankId={activeHeroTankId}
              onSelectHero={setActiveHeroTankId}
              onOpenTankDetail={setActiveModalTank}
            />
          </div>
        </section>
      </main>

      {/* Quiet Archival Footer */}
      <footer className="bg-[#F5F6F4] border-t border-[#D8DBD3] py-10">
        <div className="max-w-[1280px] mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-6 text-xs text-[#505750]">
          <div className="space-y-1.5">
            <div className="font-serif text-base font-semibold text-[#141714]">
              Thiết Giáp Chí
            </div>
            <p className="max-w-lg leading-relaxed">
              Thông số trọng lượng, kích thước và cỡ nòng được tổng hợp theo cấu hình biên chế tiêu
              chuẩn công khai cho mục đích tra cứu giáo dục và lịch sử quân sự.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 shrink-0">
            <a href="#danh-muc" className="hover:text-[#141714] transition-colors whitespace-nowrap">
              Danh mục xe
            </a>
            <a href="#thong-so" className="hover:text-[#141714] transition-colors whitespace-nowrap">
              Bảng thông số
            </a>
            <a href="#so-sanh" className="hover:text-[#141714] transition-colors whitespace-nowrap">
              So sánh
            </a>
            <a href="#anh-hung" className="hover:text-[#141714] transition-colors whitespace-nowrap">
              Anh hùng
            </a>
          </div>
        </div>
      </footer>

      {/* Museum Accession Detail Modal */}
      <TankDetailModal
        tank={activeModalTank}
        isCompared={activeModalTank ? compareIds.includes(activeModalTank.id) : false}
        onClose={() => setActiveModalTank(null)}
        onToggleCompare={handleToggleCompare}
        onJumpToHero={handleJumpToHero}
      />
    </div>
  );
}
