export type Region = 'Châu Á' | 'Châu Âu' | 'Châu Mỹ' | 'Trung Đông';

export type TankSilhouetteId =
  | 't90s'
  | 'm1a2'
  | 'leopard2'
  | 'k2'
  | 'merkava4'
  | 't90m'
  | 'leclerc'
  | 'challenger2'
  | 'type10'
  | 'type99a';

export interface NationalHero {
  name: string;
  title: string;
  lifespan: string;
  era: string;
  connectionType: string;
  summary: string;
  biography: string[];
  quote: string;
  quoteContext: string;
  keyMilestones: string[];
  monogram: string;
}

export interface TankRecord {
  id: TankSilhouetteId;
  catalogCode: string;
  name: string;
  variants: string[];
  country: string;
  countryCode: string;
  region: Region;
  weightTons: number;
  weightNote?: string;
  maxWeightTons?: number;
  gunCaliberMm: 120 | 125;
  gunModel: string;
  gunType: 'Nòng trơn' | 'Nòng xoắn';
  barrelLengthCalibers: string;
  loaderType: 'Tự động' | 'Thủ công' | 'Bán tự động hỗ trợ';
  crew: number;
  engine: string;
  horsepower: number;
  topSpeedKmh: number;
  rangeKm: number;
  serviceYear: number;
  serviceNote: string;
  lengthTotalM: number;
  lengthHullM: number;
  heightM: number;
  armorSummary: string;
  activeProtection: string;
  secondaryWeapons: string;
  overview: string;
  doctrineNote: string;
  imageUrl?: string;
  imageCaption: string;
  hero: NationalHero;
}

export const HERO_BANNER_IMAGE =
  '/src/assets/images/hero_armored_monograph_1796722580537.jpg';

export const TANKS: TankRecord[] = [
  {
    id: 't90s',
    catalogCode: 'TG-01',
    name: 'T-90S / T-90SK',
    variants: ['T-90S (Chiến đấu)', 'T-90SK (Chỉ huy)'],
    country: 'Việt Nam',
    countryCode: 'VN',
    region: 'Châu Á',
    weightTons: 46.5,
    gunCaliberMm: 125,
    gunModel: '2A46M-5',
    gunType: 'Nòng trơn',
    barrelLengthCalibers: 'L/48',
    loaderType: 'Tự động',
    crew: 3,
    engine: 'Diesel V-92S2 đa nhiên liệu',
    horsepower: 1000,
    topSpeedKmh: 60,
    rangeKm: 550,
    serviceYear: 2019,
    serviceNote: 'Biên chế Lữ đoàn 201, Binh chủng Tăng Thiết giáp',
    lengthTotalM: 9.63,
    lengthHullM: 6.86,
    heightM: 2.23,
    armorSummary: 'Giáp composite đa lớp kết hợp giáp phản ứng nổ Kontakt-5 trên tháp pháo hàn và thân trước.',
    activeProtection: 'Tổ hợp gây nhiễu quang-điện tử Shtora-1 (TSHU-1-7) và ống phóng đạn khói 3D17.',
    secondaryWeapons: 'Súng máy đồng trục PKTM 7,62 mm; súng máy phòng không 6P49 Kord 12,7 mm điều khiển từ xa.',
    overview:
      'T-90S và bản chỉ huy T-90SK là dòng xe tăng chiến đấu chủ lực hiện đại nhất hiện có trong biên chế Quân đội Nhân dân Việt Nam. Với trọng lượng 46,5 tấn và hình dáng thấp gọn, xe thích nghi tốt với địa hình đồi núi, cầu đường và khí hậu nhiệt đới gió mùa.',
    doctrineNote:
      'Có khả năng phóng tên lửa chống tăng có điều khiển 9M119M Refleks qua nòng pháo 125 mm, mở rộng tầm giao chiến tới 5 km.',
    imageUrl: '/src/assets/images/tank_t90s_vietnam_1796722581400.jpg',
    imageCaption: 'Ảnh tư liệu · T-90S trong lớp sơn ngụy trang xanh ô-liu trên thao trường kiểm định.',
    hero: {
      name: 'Bùi Quang Thận',
      title: 'Đại tá · Anh hùng Lực lượng vũ trang nhân dân',
      lifespan: '1948 – 2012',
      era: 'Kháng chiến chống Mỹ · Thế kỷ XX',
      connectionType: 'Biểu tượng Binh chủng Tăng Thiết giáp Việt Nam',
      summary:
        'Nguyên Đại đội trưởng Đại đội 4, Tiểu đoàn 1, Lữ đoàn Xe tăng 203 — trưởng xe tăng số hiệu 843 và là người trực tiếp cắm lá cờ giải phóng trên nóc Dinh Độc Lập trưa ngày 30 tháng 4 năm 1975.',
      biography: [
        'Sinh ra tại Thái Bình, Bùi Quang Thận nhập ngũ năm 1966 và trưởng thành trong hàng ngũ Binh chủng Tăng Thiết giáp non trẻ nhưng dũng mãnh. Trong Chiến dịch Hồ Chí Minh lịch sử, ông chỉ huy Đại đội 4 dẫn đầu mũi thọc sâu tiến vào trung tâm Sài Gòn.',
        'Khoảng 10 giờ 45 phút ngày 30/4/1975, chiếc xe tăng T-54B mang số hiệu 843 do ông chỉ huy húc nghiêng cổng phụ Dinh Độc Lập. Không chần chừ, ông nhảy khỏi tháp pháo, tay cầm lá cờ Mặt trận Dân tộc Giải phóng chạy thẳng lên nóc tòa nhà, hạ cờ đối phương và kéo cao lá cờ chiến thắng vào lúc 11 giờ 30 phút.',
        'Truyền thống “Đã ra quân là đánh thắng” của lực lượng tăng thiết giáp Việt Nam ngày nay kế thừa trực tiếp khí phách của thế hệ Bùi Quang Thận, cũng như hào khí giữ nước ngàn năm từ Hưng Đạo Đại Vương Trần Quốc Tuấn.'
      ],
      quote: 'Đã ra quân là đánh thắng — mũi thép đi đầu luôn mở đường cho độc lập và thống nhất.',
      quoteContext: 'Truyền thống Binh chủng Tăng Thiết giáp Quân đội Nhân dân Việt Nam, gắn với mốc son 30/4/1975.',
      keyMilestones: [
        '1966: Nhập ngũ, đào tạo sĩ quan chỉ huy xe tăng.',
        '1975: Chỉ huy Đại đội 4, Lữ đoàn 203 tham gia giải phóng Huế, Đà Nẵng và tiến về Sài Gòn.',
        '30/4/1975: Cắm lá cờ giải phóng trên nóc Dinh Độc Lập lúc 11 giờ 30 phút.'
      ],
      monogram: 'BQT'
    }
  },
  {
    id: 'm1a2',
    catalogCode: 'TG-02',
    name: 'M1A2 SEPv3 Abrams',
    variants: ['M1A2 SEPv2', 'M1A2 SEPv3 (M1A2C)', 'M1A2T'],
    country: 'Hoa Kỳ',
    countryCode: 'US',
    region: 'Châu Mỹ',
    weightTons: 66.8,
    gunCaliberMm: 120,
    gunModel: 'M256',
    gunType: 'Nòng trơn',
    barrelLengthCalibers: 'L/44',
    loaderType: 'Thủ công',
    crew: 4,
    engine: 'Tua-bin khí Honeywell AGT1500',
    horsepower: 1500,
    topSpeedKmh: 67,
    rangeKm: 426,
    serviceYear: 2020,
    serviceNote: 'Phiên bản SEPv3 bàn giao từ 2020 (dòng M1 từ 1980)',
    lengthTotalM: 9.77,
    lengthHullM: 7.93,
    heightM: 2.44,
    armorSummary: 'Giáp composite NGAP thế hệ mới tích hợp lớp hợp kim uranium nghèo mật độ cao ở mặt trước.',
    activeProtection: 'Tương thích tổ hợp phòng vệ chủ động Trophy; khoang đạn có vách ngăn và tấm xả nổ trên nóc.',
    secondaryWeapons: 'Trạm vũ khí điều khiển từ xa CROWS-LP 12,7 mm; 2 súng máy M240 7,62 mm.',
    overview:
      'M1A2 SEPv3 là xương sống hiện tại của các lữ đoàn thiết giáp hạng nặng Lục quân Hoa Kỳ. Gói nâng cấp bổ sung nguồn điện phụ APU dưới giáp, liên kết dữ liệu đạn đa năng ADL, giáp trước cải tiến và hệ thống ảnh nhiệt thế hệ mới.',
    doctrineNote:
      'Động cơ tua-bin khí 1.500 mã lực cho gia tốc vượt trội dù trọng lượng chiến đấu gần 67 tấn, đổi lại mức tiêu thụ nhiên liệu cao đòi hỏi chuỗi hậu cần mạnh.',
    imageUrl: '/src/assets/images/tank_m1a2_abrams_1796722581042.jpg',
    imageCaption: 'Ảnh tư liệu · M1A2 SEPv3 Abrams với tháp pháo góc cạnh đặc trưng trên vùng thử nghiệm khô cằn.',
    hero: {
      name: 'Creighton Abrams',
      title: 'Đại tướng · Tham mưu trưởng Lục quân Hoa Kỳ',
      lifespan: '1914 – 1974',
      era: 'Thế chiến II · Thế kỷ XX',
      connectionType: 'Danh tướng được đặt tên cho dòng xe tăng M1 Abrams',
      summary:
        'Tư lệnh thiết giáp xuất sắc trong Thế chiến II, người chỉ huy Tiểu đoàn Xe tăng 37 phá vỡ vòng vây tại Bastogne trong Trận Bulge tháng 12 năm 1944.',
      biography: [
        'Tốt nghiệp Học viện Quân sự West Point năm 1936, Creighton Williams Abrams Jr. gia nhập lực lượng kỵ binh và nhanh chóng trở thành một trong những sĩ quan tiên phong của chiến tranh thiết giáp hiện đại.',
        'Trong Trận Bulge mùa đông 1944, chiếc xe tăng M4 Sherman mang tên “Thunderbolt” của ông dẫn đầu mũi đột kích của Sư đoàn Thiết giáp số 4, chọc thủng tuyến phòng ngự Đức để giải vây Sư đoàn Dù 101 tại Bastogne. Tướng George Patton từng nhận xét Abrams là người chỉ huy xe tăng xuất sắc nhất quân đội Mỹ.',
        'Cuối sự nghiệp, ông giữ chức Tham mưu trưởng Lục quân Hoa Kỳ (1972–1974), khởi xướng quá trình tái thiết quân đội và chương trình phát triển chiến xa thế hệ mới — dòng xe sau đó chính thức mang tên ông từ năm 1980.'
      ],
      quote: 'Chúng bao vây chúng ta rồi — điều đó giúp việc tìm hướng tấn công trở nên đơn giản hơn.',
      quoteContext: 'Giai thoại nổi tiếng gắn với tinh thần quyết đoán của Tiểu đoàn Xe tăng 37 trong mùa đông 1944.',
      keyMilestones: [
        '1944: Dẫn đầu mũi đột kích giải vây Bastogne, hai lần nhận Huân chương Chữ thập Phục vụ Xuất sắc.',
        '1972: Nhậm chức Tham mưu trưởng Lục quân Hoa Kỳ, tái cơ cấu học thuyết “Big Five”.',
        '1980: Lục quân Hoa Kỳ đặt tên dòng xe tăng chủ lực M1 theo tên ông.'
      ],
      monogram: 'CA'
    }
  },
  {
    id: 'leopard2',
    catalogCode: 'TG-03',
    name: 'Leopard 2A7V / 2A8',
    variants: ['Leopard 2A6', 'Leopard 2A7V', 'Leopard 2A8'],
    country: 'Đức',
    countryCode: 'DE',
    region: 'Châu Âu',
    weightTons: 66.5,
    gunCaliberMm: 120,
    gunModel: 'Rheinmetall Rh-120',
    gunType: 'Nòng trơn',
    barrelLengthCalibers: 'L/55A1',
    loaderType: 'Thủ công',
    crew: 4,
    engine: 'Diesel MTU MB 873 Ka-501 12 xi-lanh',
    horsepower: 1500,
    topSpeedKmh: 63,
    rangeKm: 450,
    serviceYear: 2021,
    serviceNote: '2A7V vào biên chế từ 2021; 2A8 đang sản xuất loạt mới',
    lengthTotalM: 10.97,
    lengthHullM: 7.7,
    heightM: 2.64,
    armorSummary: 'Giáp composite đa lớp thế hệ 3 dạng nêm đầu mũi tên đặc trưng kết hợp tấm chống mìn gầm xe.',
    activeProtection: 'Đạn khói đa phổ; biến thể Leopard 2A8 tích hợp sẵn tổ hợp phòng vệ chủ động EuroTrophy.',
    secondaryWeapons: '2 súng máy MG3A1 7,62 mm (đồng trục và nóc tháp pháo); tùy chọn trạm FLW 200.',
    overview:
      'Leopard 2A7V đại diện cho chuẩn mực kỹ thuật cơ khí và hỏa lực chính xác của châu Âu, đang được hơn 20 quốc gia vận hành ở nhiều phiên bản. Nòng pháo kéo dài L/55A1 cho phép bắn đạn xuyên giáp động năng áp suất cao với sơ tốc đầu nòng vượt trội.',
    doctrineNote:
      'Kết hợp hài hòa giữa độ tin cậy động cơ diesel, kính ngắm ảnh nhiệt Attica độ phân giải cao và khả năng bắn chính xác khi cơ động tốc độ cao.',
    imageUrl: '/src/assets/images/tank_leopard_2a7_1796722583632.jpg',
    imageCaption: 'Ảnh tư liệu · Leopard 2A7V với lớp sơn ngụy trang ba màu NATO và giáp mũi tên đặc trưng.',
    hero: {
      name: 'Claus von Stauffenberg',
      title: 'Đại tá · Biểu tượng kháng chiến vì tự do Đức',
      lifespan: '1907 – 1944',
      era: 'Phong trào 20 tháng 7 · Thế kỷ XX',
      connectionType: 'Biểu tượng đạo đức và truyền thống hiến định của Bundeswehr',
      summary:
        'Nhân vật trung tâm của cuộc nổi dậy ngày 20 tháng 7 năm 1944 chống lại chế độ độc tài phát xít — được nước Đức hiện đại tôn vinh là biểu tượng lương tri và trách nhiệm công dân trong quân đội.',
      biography: [
        'Xuất thân từ một gia tộc truyền thống tại miền nam nước Đức, Claus Schenk Graf von Stauffenberg từng phục vụ trong các đơn vị thiết giáp tại Bắc Phi và bị thương nặng năm 1943.',
        'Nhận rõ bản chất phi nhân đạo và thảm họa của chế độ Quốc xã đối với nước Đức và châu Âu, ông trở thành linh hồn của Chiến dịch Valkyrie — nỗ lực lật đổ chế độ độc tài vào ngày 20/7/1944 dù biết cơ hội sống sót vô cùng mong manh.',
        'Trong quân đội Đức hiện đại (Bundeswehr), khái niệm “người lính là công dân mặc quân phục” lấy tinh thần của Stauffenberg làm nền tảng; lễ tuyên thệ hằng năm của tân binh Đức thường được tổ chức đúng ngày 20 tháng 7 tại Bendlerblock, Berlin.'
      ],
      quote: 'Chúng ta cần hành động để chứng minh trước thế giới và lịch sử rằng nước Đức còn những người dám đứng lên vì lẽ phải.',
      quoteContext: 'Tinh thần tuyên ngôn của nhóm kháng chiến 20/7/1944 tại Berlin.',
      keyMilestones: [
        '1943: Bị thương nặng tại Tunisia, chuyển về Bộ Tham mưu Lực lượng Dự bị ở Berlin.',
        '20/7/1944: Lãnh đạo Chiến dịch Valkyrie chống chế độ độc tài phát xít.',
        'Hiện đại: Khu tưởng niệm Bendlerblock trở thành biểu tượng danh dự của lực lượng vũ trang Đức.'
      ],
      monogram: 'CS'
    }
  },
  {
    id: 'k2',
    catalogCode: 'TG-04',
    name: 'K2 Black Panther',
    variants: ['K2 (Hàn Quốc)', 'K2GF / K2PL (Ba Lan)'],
    country: 'Hàn Quốc',
    countryCode: 'KR',
    region: 'Châu Á',
    weightTons: 55.0,
    gunCaliberMm: 120,
    gunModel: 'Hyundai WIA CN08',
    gunType: 'Nòng trơn',
    barrelLengthCalibers: 'L/55',
    loaderType: 'Tự động',
    crew: 3,
    engine: 'Diesel 12 xi-lanh tăng áp',
    horsepower: 1500,
    topSpeedKmh: 70,
    rangeKm: 450,
    serviceYear: 2014,
    serviceNote: 'Biên chế từ 2014; xuất khẩu quy mô lớn sang châu Âu từ 2022',
    lengthTotalM: 10.8,
    lengthHullM: 7.5,
    heightM: 2.4,
    armorSummary: 'Giáp composite đặc biệt KSAP nội địa kết hợp các khối giáp phản ứng nổ mô-đun và giáp lồng.',
    activeProtection: 'Cảnh báo chiếu xạ laser, radar sóng milimet, phóng đạn khói đa phổ (hỗ trợ KAPS).',
    secondaryWeapons: 'Súng máy hạng nặng K6 12,7 mm; súng máy đồng trục 7,62 mm.',
    overview:
      'K2 Black Panther (Hắc Báo) được thiết kế chuyên biệt cho địa hình đồi núi hiểm trở và sông suối chằng chịt của bán đảo Triều Tiên. Hệ thống treo tay đòn thủy khí nén bán chủ động (ISU) cho phép xe “ngồi”, “đứng” hoặc nghiêng thân để tăng góc hạ nòng pháo trên sườn dốc.',
    doctrineNote:
      'Sở hữu tỷ lệ công suất/trọng lượng 27,3 mã lực/tấn cùng bộ nạp đạn tự động đạt nhịp bắn 10 phát/phút và khả năng lội nước sâu 4,1 m khi lắp ống thở.',
    imageUrl: '/src/assets/images/tank_k2_panther_1796722585658.jpg',
    imageCaption: 'Ảnh tư liệu · K2 Black Panther trên địa hình núi đá cao nguyên với lớp ngụy trang kỹ thuật số.',
    hero: {
      name: 'Yi Sun-sin (Lý Thuấn Thần)',
      title: 'Đô đốc · Trung Vũ Công triều Joseon',
      lifespan: '1545 – 1598',
      era: 'Triều đại Joseon · Thế kỷ XVI',
      connectionType: 'Anh hùng dân tộc, biểu tượng sáng kiến bọc giáp và tự chủ quốc phòng',
      summary:
        'Vị đô đốc bất bại trong 23 trận hải chiến liên tiếp bảo vệ đất nước, người hoàn thiện và đưa chiến hạm bọc giáp Quy Giáp Thuyền (Geobukseon) vào huyền thoại quân sự thế giới.',
      biography: [
        'Sinh năm 1545 tại Hanseong (Seoul ngày nay), Yi Sun-sin nổi tiếng với tính liêm chính, kỷ luật nghiêm minh và tư duy chiến thuật đi trước thời đại.',
        'Trong chiến tranh Nhâm Thìn (1592–1598), dù thường xuyên phải đối mặt lực lượng áp đảo về quân số, ông vẫn giành chiến thắng tuyệt đối trong cả 23 trận đánh — tiêu biểu là chiến thắng đảo Hansan và trận Myeongnyang với chỉ 13 chiến thuyền trước hạm đội hàng trăm tàu đối phương.',
        'Thiết kế Quy Giáp Thuyền với phần mai che bọc sắt gắn chông cùng hỏa lực đại bác đa hướng trở thành biểu tượng văn hóa sâu sắc về sự kết hợp giữa phòng vệ vững chắc và cơ động sắc bén — triết lý phản chiếu rõ nét trong ngành công nghiệp quốc phòng Hàn Quốc ngày nay.'
      ],
      quote: 'Kẻ muốn sống bằng mọi giá sẽ chết; kẻ sẵn sàng xả thân vì đất nước sẽ tìm thấy con đường sống.',
      quoteContext: 'Nhật ký Loạn Trung (Nanjung Ilgi) trước trận hải chiến Myeongnyang năm 1597.',
      keyMilestones: [
        '1592: Hoàn thiện Quy Giáp Thuyền và lập đại thắng tại đảo Hansan bằng đội hình Hạc Dực.',
        '1597: Giành chiến thắng kỳ tích Myeongnyang với lực lượng ít hơn gấp nhiều lần.',
        '1598: Anh dũng hy sinh khi hoàn tất thắng lợi quyết định tại eo biển Noryang.'
      ],
      monogram: 'YSS'
    }
  },
  {
    id: 'merkava4',
    catalogCode: 'TG-05',
    name: 'Merkava Mk.4M / Barak',
    variants: ['Merkava Mk.4', 'Merkava Mk.4M Windbreaker', 'Merkava Mk.4 Barak'],
    country: 'Israel',
    countryCode: 'IL',
    region: 'Trung Đông',
    weightTons: 65.0,
    gunCaliberMm: 120,
    gunModel: 'IMI MG253',
    gunType: 'Nòng trơn',
    barrelLengthCalibers: 'L/44',
    loaderType: 'Bán tự động hỗ trợ',
    crew: 4,
    engine: 'Diesel GD883 (MTU MT883) đặt phía trước',
    horsepower: 1500,
    topSpeedKmh: 64,
    rangeKm: 500,
    serviceYear: 2004,
    serviceNote: 'Mk.4M từ 2009; thế hệ Barak bắt đầu biên chế năm 2023',
    lengthTotalM: 9.04,
    lengthHullM: 7.6,
    heightM: 2.66,
    armorSummary: 'Cấu trúc động cơ đặt trước bảo vệ khoang lái, kết hợp giáp composite mô-đun tháo lắp nhanh trên tháp pháo vát góc.',
    activeProtection: 'Tổ hợp đánh chặn chủ động Trophy (Meil Ruach) thực chiến rộng rãi.',
    secondaryWeapons: 'Súng cối 60 mm tích hợp trong tháp pháo; súng máy 12,7 mm và 2 súng máy 7,62 mm.',
    overview:
      'Merkava (“Chiến xa”) sở hữu kiến trúc độc nhất vô nhị trong nhóm xe tăng chủ lực hiện đại khi chuyển toàn bộ khối động cơ lên phía mũi xe và bố trí cửa hậu lớn. Khoang sau cho phép kíp lái thoát hiểm an toàn hoặc sơ tán thương binh, tiếp tế đạn ngay dưới hỏa lực.',
    doctrineNote:
      'Phiên bản Barak trang bị mũ bay thực tế tăng cường IronVision cho xa trưởng, giúp quan sát toàn cảnh 360 độ xuyên qua lớp giáp đóng kín.',
    imageUrl: '/src/assets/images/tank_merkava_mk4_1796722586727.jpg',
    imageCaption: 'Ảnh tư liệu · Merkava Mk.4M với tháp pháo vát thấp và khoang động cơ đặt trước trên cao nguyên đá.',
    hero: {
      name: 'Israel Tal',
      title: 'Thiếu tướng · “Cha đẻ của dòng xe tăng Merkava”',
      lifespan: '1924 – 2010',
      era: 'Thế kỷ XX · Binh chủng Thiết giáp Israel',
      connectionType: 'Kiến trúc sư trưởng của dòng xe tăng Merkava',
      summary:
        'Tư lệnh thiết giáp và nhà thiết kế vũ khí đã định hình triết lý chế tạo xe tăng đặt sinh mạng kíp lái lên vị trí ưu tiên tối thượng, khai sinh dòng chiến xa Merkava tự chủ.',
      biography: [
        'Từng phục vụ trong Thế chiến II trước khi đảm nhiệm vị trí Tư lệnh Binh chủng Thiết giáp Israel vào năm 1964, Israel Tal nổi tiếng với phương châm huấn luyện xạ kích tầm xa cực kỳ chuẩn xác và kỷ luật bảo dưỡng nghiêm ngặt.',
        'Năm 1970, khi Israel quyết định tự nghiên cứu xe tăng chiến đấu chủ lực riêng, ông được giao đứng đầu dự án. Xuất phát từ thực tế nhân lực hạn chế, ông đảo ngược bố cục truyền thống: đặt khối động cơ nặng phía trước làm lá chắn bổ sung cho tổ lái và thiết kế cửa hậu để thoát hiểm.',
        'Chân dung của ông được ghi danh tại Bảo tàng Kỵ binh và Thiết giáp Patton (Hoa Kỳ) trong nhóm năm vị tư lệnh thiết giáp có ảnh hưởng lớn nhất lịch sử quân sự hiện đại.'
      ],
      quote: 'Một chiếc xe tăng có thể được đúc lại trong nhà máy, nhưng một tổ lái dạn dày kinh nghiệm là tài sản không gì thay thế được.',
      quoteContext: 'Triết lý thiết kế cốt lõi của chương trình Merkava từ năm 1970.',
      keyMilestones: [
        '1964: Trở thành Tư lệnh Binh chủng Thiết giáp, cải tổ toàn diện kỹ năng xạ kích tầm xa.',
        '1970: Khởi xướng và trực tiếp dẫn dắt chương trình phát triển xe tăng Merkava Mk.1.',
        '1979: Bàn giao những chiếc Merkava đầu tiên vào biên chế chính thức.'
      ],
      monogram: 'IT'
    }
  },
  {
    id: 't90m',
    catalogCode: 'TG-06',
    name: 'T-90M Proryv-3',
    variants: ['T-90A', 'T-90M Proryv-3'],
    country: 'Liên bang Nga',
    countryCode: 'RU',
    region: 'Châu Âu',
    weightTons: 48.0,
    gunCaliberMm: 125,
    gunModel: '2A46M-5',
    gunType: 'Nòng trơn',
    barrelLengthCalibers: 'L/48',
    loaderType: 'Tự động',
    crew: 3,
    engine: 'Diesel V-92S2F tăng áp',
    horsepower: 1130,
    topSpeedKmh: 70,
    rangeKm: 550,
    serviceYear: 2020,
    serviceNote: 'Bàn giao loạt lớn từ năm 2020',
    lengthTotalM: 9.53,
    lengthHullM: 6.86,
    heightM: 2.23,
    armorSummary: 'Tháp pháo hàn mới tích hợp giáp phản ứng nổ Relikt, giáp lồng quanh đuôi và lớp lót chống mảnh bên trong.',
    activeProtection: 'Cảm biến chiếu xạ laser, ống phóng lựu khói aerosol, lớp phủ giảm bộc lộ nhiệt-radar Nakidka.',
    secondaryWeapons: 'Trạm súng máy điều khiển từ xa UDP T05BV-1 12,7 mm; súng máy đồng trục PKTM 7,62 mm.',
    overview:
      'T-90M Proryv-3 là gói hiện đại hóa sâu nhất của dòng T-90, thay thế tháp pháo cũ bằng kết cấu hàn mới với khoang đạn phụ đưa ra phía sau bên ngoài khoang chiến đấu. Hệ thống điều khiển hỏa lực Kalina tích hợp kính ngắm toàn cảnh cho xa trưởng.',
    doctrineNote:
      'Duy trì trọng lượng dưới 50 tấn và hình bóng thấp đặc trưng của trường phái thiết giáp Đông Âu, tối ưu vận chuyển đường sắt và tác chiến cơ động.',
    imageCaption: 'Bản vẽ trắc diện · Hồ sơ tỷ lệ kỹ thuật T-90M Proryv-3 (pháo 125 mm L/48, 6 bánh tỳ mỗi bên).',
    hero: {
      name: 'Georgy Zhukov',
      title: 'Nguyên soái Liên Xô · Bốn lần Anh hùng Liên Xô',
      lifespan: '1896 – 1974',
      era: 'Thế chiến II · Thế kỷ XX',
      connectionType: 'Tổng chỉ huy các chiến dịch thiết giáp vĩ đại nhất thế kỷ XX',
      summary:
        'Nhà chiến lược quân sự kiệt xuất đã chỉ huy trận bảo vệ Moskva, cuộc phản công Stalingrad, trận đấu tăng vòng cung Kursk và chiến dịch Berlin kết thúc Thế chiến II tại châu Âu.',
      biography: [
        'Xuất thân từ một gia đình nông dân tại tỉnh Kaluga, Georgy Konstantinovich Zhukov bắt đầu binh nghiệp với tư cách kỵ binh trong Thế chiến I và sớm khẳng định tài năng hiệp đồng xe tăng — không quân tại trận Khalkhin Gol năm 1939.',
        'Trong những giờ phút hiểm nghèo nhất của Chiến tranh Vệ quốc Vĩ đại (1941–1945), ông liên tiếp được điều đến các mặt trận trọng yếu: ổn định phòng tuyến Leningrad, tổ chức phản công đẩy lùi quân địch khỏi cửa ngõ Moskva, điều phối vòng vây Stalingrad và bẻ gãy mũi thiết giáp tại Kursk.',
        'Tháng 5/1945, ông đại diện Bộ Tư lệnh tối cao tiếp nhận văn kiện đầu hàng vô điều kiện tại Berlin và chủ trì Lễ duyệt binh Chiến thắng lịch sử trên Quảng trường Đỏ.'
      ],
      quote: 'Không có chiến thắng nào ở quy mô chiến lược nếu thiếu sự chuẩn bị tỉ mỉ và ý chí bền bỉ của người lính.',
      quoteContext: 'Hồi ký “Nhớ lại và suy nghĩ” của Nguyên soái Georgy Zhukov.',
      keyMilestones: [
        '1939: Chiến thắng Khalkhin Gol bằng chiến thuật bao vây thiết giáp thần tốc.',
        '1941–1943: Chỉ huy phòng thủ Moskva, điều phối Stalingrad và chiến dịch Kursk.',
        '1945: Chỉ huy Phương diện quân Belorussia 1 tiến vào Berlin.'
      ],
      monogram: 'GZ'
    }
  },
  {
    id: 'leclerc',
    catalogCode: 'TG-07',
    name: 'Leclerc XLR',
    variants: ['Leclerc S2', 'Leclerc SXXI', 'Leclerc XLR'],
    country: 'Pháp',
    countryCode: 'FR',
    region: 'Châu Âu',
    weightTons: 57.4,
    gunCaliberMm: 120,
    gunModel: 'GIAT CN120-26',
    gunType: 'Nòng trơn',
    barrelLengthCalibers: 'L/52',
    loaderType: 'Tự động',
    crew: 3,
    engine: 'Diesel SACM V8X-1500 Hyperbar',
    horsepower: 1500,
    topSpeedKmh: 71,
    rangeKm: 550,
    serviceYear: 2023,
    serviceNote: 'Bản nâng cấp XLR bàn giao từ 2023 (dòng Leclerc từ 1992)',
    lengthTotalM: 9.87,
    lengthHullM: 6.88,
    heightM: 2.53,
    armorSummary: 'Giáp composite mô-đun thép-gốm-titan; gói XLR bổ sung giáp chống mìn đáy, giáp hông và giáp lồng đuôi.',
    activeProtection: 'Hệ thống phóng lựu khói và mồi bẫy GALIX; mạng chia sẻ chiến trường SCORPION.',
    secondaryWeapons: 'Súng máy đồng trục M2HB 12,7 mm độc đáo; trạm vũ khí nóc FN Herstal 7,62 mm điều khiển từ xa.',
    overview:
      'Leclerc XLR là phiên bản số hóa mới nhất của xe tăng chủ lực Pháp trong chương trình tác chiến hiệp đồng SCORPION. Điểm nổi bật là động cơ diesel tăng áp Hyperbar giúp tăng tốc 0–32 km/h chỉ trong khoảng 5 giây cùng hệ thống nạp đạn tự động đặt ở đuôi tháp pháo bắn ổn định 12 phát/phút.',
    doctrineNote:
      'Duy nhất trong nhóm xe tăng phương Tây dùng súng máy đồng trục cỡ 12,7 mm thay vì 7,62 mm, tăng mạnh khả năng diệt mục tiêu bọc giáp nhẹ mà không tiêu tốn đạn pháo chính.',
    imageCaption: 'Bản vẽ trắc diện · Hồ sơ tỷ lệ kỹ thuật Leclerc XLR (pháo 120 mm L/52, đuôi tháp pháo nạp đạn tự động).',
    hero: {
      name: 'Philippe Leclerc',
      title: 'Thống chế Pháp · Tư lệnh Sư đoàn Thiết giáp số 2',
      lifespan: '1902 – 1947',
      era: 'Thế chiến II · Lực lượng Pháp Tự do',
      connectionType: 'Danh tướng được đặt tên cho dòng xe tăng chủ lực Leclerc',
      summary:
        'Người chỉ huy huyền thoại của Sư đoàn Thiết giáp số 2 (2e DB), dẫn đầu đội hình tiến vào giải phóng thủ đô Paris tháng 8 năm 1944 và thành phố Strasbourg.',
      biography: [
        'Tên khai sinh là Philippe François Marie de Hauteclocque, ông chọn bí danh “Leclerc” khi gia nhập lực lượng Pháp Tự do năm 1940 nhằm bảo vệ gia đình còn ở lại vùng bị chiếm đóng.',
        'Tại Bắc Phi, ông thực hiện cuộc hành quân táo bạo vượt sa mạc Sahara từ Chad tới Tripoli và tuyên thệ Kufra nổi tiếng: sẽ không hạ vũ khí cho tới khi lá cờ tam tài tung bay trở lại trên nhà thờ Strasbourg.',
        'Đổ bộ vào Normandy tháng 8/1944 cùng Sư đoàn Thiết giáp số 2, ông dẫn quân giải phóng Paris ngày 25/8/1944 và hoàn thành lời thề tại Strasbourg tháng 11 cùng năm. Năm 1952 ông được truy phong Thống chế Pháp, và tên ông được đặt cho dòng chiến xa AMX-56 Leclerc.'
      ],
      quote: 'Thề không hạ vũ khí cho đến ngày màu cờ của chúng ta tung bay trở lại trên đỉnh nhà thờ Strasbourg.',
      quoteContext: 'Lời thề Kufra (Serment de Koufra), ngày 2 tháng 3 năm 1941.',
      keyMilestones: [
        '1941: Chiếm pháo đài Kufra và đọc lời thề giải phóng nước Pháp.',
        '25/8/1944: Chỉ huy Sư đoàn Thiết giáp số 2 giải phóng thủ đô Paris.',
        '1952: Được truy phong danh hiệu Thống chế Pháp (Maréchal de France).'
      ],
      monogram: 'PL'
    }
  },
  {
    id: 'challenger2',
    catalogCode: 'TG-08',
    name: 'Challenger 2 TES',
    variants: ['Challenger 2', 'Challenger 2 TES', 'Challenger 3 (đang thử nghiệm)'],
    country: 'Vương quốc Anh',
    countryCode: 'GB',
    region: 'Châu Âu',
    weightTons: 64.0,
    maxWeightTons: 75.0,
    weightNote: '64,0 tấn tiêu chuẩn · tới 75,0 tấn với gói giáp tác chiến TES',
    gunCaliberMm: 120,
    gunModel: 'Royal Ordnance L30A1',
    gunType: 'Nòng xoắn',
    barrelLengthCalibers: 'L/55',
    loaderType: 'Thủ công',
    crew: 4,
    engine: 'Diesel Perkins CV12-6A V12',
    horsepower: 1200,
    topSpeedKmh: 59,
    rangeKm: 550,
    serviceYear: 1998,
    serviceNote: 'Biên chế từ 1998; dự kiến chuyển sang Challenger 3 từ cuối thập niên 2020',
    lengthTotalM: 11.5,
    lengthHullM: 8.3,
    heightM: 2.49,
    armorSummary: 'Giáp composite Dorchester (Chobham thế hệ 2) danh tiếng, bổ sung giáp phản ứng nổ và giáp thanh trong gói TES.',
    activeProtection: 'Đạn khói đa phổ và chế áp quang học; Challenger 3 tương lai tích hợp Trophy MV.',
    secondaryWeapons: 'Súng máy đồng trục L94A1 7,62 mm; súng máy nóc L37A2 7,62 mm (hoặc trạm Enforcer).',
    overview:
      'Challenger 2 nổi tiếng là dòng xe tăng chủ lực phương Tây duy nhất hiện tại còn sử dụng pháo chính nòng xoắn 120 mm, cho phép bắn cả đạn xuyên giáp động năng lẫn đạn nổ dẻo HESH tầm xa chống công sự. Xe từng lập kỷ lục bắn trúng mục tiêu ở cự ly rất xa với độ bảo vệ giáp cực dày.',
    doctrineNote:
      'Đề cao khả năng trụ vững trong phòng ngự và bảo vệ tổ lái; gói nâng cấp Challenger 3 sẽ chuyển sang pháo nòng trơn L55A1 để chuẩn hóa đạn với NATO.',
    imageCaption: 'Bản vẽ trắc diện · Hồ sơ tỷ lệ kỹ thuật Challenger 2 (pháo nòng xoắn 120 mm L30A1, thân dài 8,3 m).',
    hero: {
      name: 'Bernard Montgomery',
      title: 'Thống chế · Tử tước xứ Alamein',
      lifespan: '1887 – 1976',
      era: 'Thế chiến II · Thế kỷ XX',
      connectionType: 'Danh tướng chiến thắng trận đấu tăng El Alamein',
      summary:
        'Tư lệnh Tập đoàn quân số 8 Vương quốc Anh, người tạo nên bước ngoặt chiến lược tại Bắc Phi với chiến thắng El Alamein năm 1942 và chỉ huy lực lượng lục quân Đồng minh trong cuộc đổ bộ Normandy.',
      biography: [
        'Trải qua thực chiến khốc liệt từ Thế chiến I, Bernard Law Montgomery rèn luyện phong cách chỉ huy thận trọng, chú trọng tuyệt đối tới công tác hậu cần, hỏa lực pháo binh chuẩn bị và sự phối hợp chặt chẽ giữa bộ binh với xe tăng.',
        'Tháng 8/1942, ông tiếp quản Tập đoàn quân số 8 đang suy sụp tinh thần tại Ai Cập. Chỉ trong hai tháng, ông củng cố lại đội hình thiết giáp và đánh bại Quân đoàn châu Phi (Afrika Korps) trong Trận El Alamein lần hai — chiến thắng lục quân lớn đầu tiên của Anh trong Thế chiến II.',
        'Thủ tướng Winston Churchill từng đánh giá: trước El Alamein nước Anh chưa từng thắng một trận quyết định nào, còn sau El Alamein nước Anh không còn nếm mùi thất bại lớn nào nữa.'
      ],
      quote: 'Trước khi phát động mũi đột kích thiết giáp, hãy bảo đảm mọi yếu tố hậu cần và hiệp đồng đều ở trong thế thắng.',
      quoteContext: 'Học thuyết chỉ huy thận trọng và chuẩn bị kỹ lưỡng tại chiến trường Bắc Phi năm 1942.',
      keyMilestones: [
        '10–11/1942: Giành thắng lợi quyết định trong Trận El Alamein lần hai tại Ai Cập.',
        '6/1944: Chỉ huy toàn bộ lực lượng lục quân Đồng minh giai đoạn đầu Chiến dịch Overlord.',
        '1944: Được phong hàm Thống chế Lục quân Hoàng gia Anh.'
      ],
      monogram: 'BM'
    }
  },
  {
    id: 'type10',
    catalogCode: 'TG-09',
    name: 'Type 10 (Hitomaru)',
    variants: ['Type 10 nhẹ (40 tấn)', 'Type 10 tiêu chuẩn (44 tấn)', 'Type 10 đầy tải (48 tấn)'],
    country: 'Nhật Bản',
    countryCode: 'JP',
    region: 'Châu Á',
    weightTons: 44.0,
    maxWeightTons: 48.0,
    weightNote: '44,0 tấn tiêu chuẩn · 48,0 tấn khi lắp đủ giáp mô-đun',
    gunCaliberMm: 120,
    gunModel: 'JSW 120 mm',
    gunType: 'Nòng trơn',
    barrelLengthCalibers: 'L/44',
    loaderType: 'Tự động',
    crew: 3,
    engine: 'Diesel Mitsubishi 8VA V8 + hộp số vô cấp CVT',
    horsepower: 1200,
    topSpeedKmh: 70,
    rangeKm: 440,
    serviceYear: 2012,
    serviceNote: 'Biên chế Lực lượng Phòng vệ Mặt đất Nhật Bản (JGSDF)',
    lengthTotalM: 9.42,
    lengthHullM: 7.5,
    heightM: 2.3,
    armorSummary: 'Giáp composite gốm và thép tinh thể nano dạng mô-đun, dễ dàng tháo giảm trọng lượng khi cơ động đường dài.',
    activeProtection: 'Cảm biến cảnh báo laser 360 độ kết nối ống phóng khói tự động và mạng chỉ huy C4I.',
    secondaryWeapons: 'Súng máy hạng nặng M2HB 12,7 mm; súng máy đồng trục Type 74 7,62 mm.',
    overview:
      'Type 10 (Hitomaru) là mẫu xe tăng nhẹ nhất trong nhóm chiến xa chủ lực thế hệ mới nhất, được tối ưu để vượt qua khoảng 84% hệ thống cầu đường bộ tại Nhật Bản (so với 65% của Type 90 nặng 50 tấn). Nhờ hộp số vô cấp CVT, xe đạt tốc độ tối đa 70 km/h ở cả chiều tiến lẫn chiều lùi.',
    doctrineNote:
      'Tích hợp hệ thống treo thủy khí nén chủ động toàn phần và mạng dữ liệu C4I cho phép cả trung đội chia sẻ mục tiêu theo thời gian thực.',
    imageCaption: 'Bản vẽ trắc diện · Hồ sơ tỷ lệ kỹ thuật Type 10 Hitomaru (5 bánh tỳ mỗi bên, trọng lượng 44 tấn).',
    hero: {
      name: 'Sakamoto Ryōma',
      title: 'Nhà cải cách · Biểu tượng hiện đại hóa Nhật Bản',
      lifespan: '1836 – 1867',
      era: 'Cuối thời Edo · Thế kỷ XIX',
      connectionType: 'Biểu tượng tư tưởng tự cường kỹ thuật và cải cách quốc gia',
      summary:
        'Người kiến tạo liên minh Satsuma–Chōshū và phác thảo cương lĩnh “Bát sách trên thuyền”, mở đường cho cuộc Duy tân Minh Trị hòa bình và nền công nghiệp tự chủ của Nhật Bản.',
      biography: [
        'Sinh tại phiên Tosa trong một gia đình samurai hạ cấp, Sakamoto Ryōma sớm nhận ra rằng Nhật Bản chỉ có thể giữ vững chủ quyền trước các cường quốc phương Tây nếu mạnh dạn cải cách thể chế và tiếp thu khoa học kỹ thuật hiện đại.',
        'Ông thành lập công ty thương mại và huấn luyện hàng hải Kameyama Shachū (tiền thân Kaientai), đồng thời đóng vai trò trung gian lịch sử hàn gắn hai phiên hùng mạnh Satsuma và Chōshū năm 1866.',
        'Dù bị ám sát khi mới 31 tuổi, di sản về tầm nhìn cởi mở, tinh thần học hỏi công nghệ và tự chủ chế tạo của ông vẫn được người Nhật trân trọng — phản ánh rõ trong truyền thống phát triển các khí tài nội địa tinh xảo, tối ưu riêng cho địa hình quần đảo.'
      ],
      quote: 'Nếu muốn giữ nước trong thời đại mới, hãy học lấy những điều tinh hoa nhất của thế giới rồi rèn nên bản sắc riêng.',
      quoteContext: 'Tinh thần cải cách trong Bát sách trên thuyền (Senchū Hassaku), năm 1867.',
      keyMilestones: [
        '1865: Thành lập Kameyama Shachū — một trong những tổ chức thương mại hiện đại đầu tiên ở Nhật.',
        '1866: Làm trung gian ký kết liên minh lịch sử Satsuma–Chōshū.',
        '1867: Đề xuất cương lĩnh cải cách 8 điểm đặt nền móng cho thời kỳ Minh Trị.'
      ],
      monogram: 'SR'
    }
  },
  {
    id: 'type99a',
    catalogCode: 'TG-10',
    name: 'Type 99A (ZTZ-99A)',
    variants: ['Type 99 (ZTZ-99)', 'Type 99A (ZTZ-99A)'],
    country: 'Trung Quốc',
    countryCode: 'CN',
    region: 'Châu Á',
    weightTons: 55.0,
    gunCaliberMm: 125,
    gunModel: 'ZPT-98',
    gunType: 'Nòng trơn',
    barrelLengthCalibers: 'L/48',
    loaderType: 'Tự động',
    crew: 3,
    engine: 'Diesel 150HB-2 12 xi-lanh',
    horsepower: 1500,
    topSpeedKmh: 75,
    rangeKm: 500,
    serviceYear: 2011,
    serviceNote: 'Biến thể nâng cấp ZTZ-99A là chủ lực hạng nặng của PLA',
    lengthTotalM: 10.9,
    lengthHullM: 7.3,
    heightM: 2.25,
    armorSummary: 'Tháp pháo composite hình nêm góc cạnh phủ giáp phản ứng nổ hạng nặng FY-4/FY-5 ở cả thân trước và hai má tháp pháo.',
    activeProtection: 'Tổ hợp cảnh báo và gây nhiễu quang-laser chủ động JD-3 gắn trên nóc tháp pháo.',
    secondaryWeapons: 'Súng máy phòng không QJC-88 12,7 mm; súng máy đồng trục Type 86 7,62 mm.',
    overview:
      'Type 99A (ZTZ-99A) kết hợp khung gầm thấp gọn kiểu Đông Âu với tháp pháo vát nêm góc cạnh và hệ thống điện tử số hóa thế hệ mới. Với động cơ 1.500 mã lực trên khung nặng 55 tấn, đây là một trong những xe tăng chiến đấu chủ lực có tốc độ hành trình trên đường nhựa cao nhất hiện nay (75 km/h).',
    doctrineNote:
      'Nòng pháo 125 mm nạp đạn tự động bắn được cả đạn xuyên giáp dưới cỡ APFSDS lẫn tên lửa chống tăng dẫn đường laser qua nòng.',
    imageCaption: 'Bản vẽ trắc diện · Hồ sơ tỷ lệ kỹ thuật Type 99A (pháo 125 mm, tháp pháo hình nêm vát ERA).',
    hero: {
      name: 'Nhạc Phi (Yue Fei)',
      title: 'Danh tướng · Vũ Mục Vương thời Nam Tống',
      lifespan: '1103 – 1142',
      era: 'Triều đại Nam Tống · Thế kỷ XII',
      connectionType: 'Anh hùng dân tộc, biểu tượng trung nghĩa và kỷ luật quân đội',
      summary:
        'Vị danh tướng bất bại của đội quân Nhạc Gia Quân lừng danh với kỷ luật nghiêm minh và tinh thần “Tận trung báo quốc” khắc sâu trong văn hóa lịch sử Trung Hoa.',
      biography: [
        'Sinh tại Thang Âm (Hà Nam) trong một gia đình nông dân nghèo, Nhạc Phi ham đọc binh thư Tôn Tử, Ngô Khởi và nổi tiếng với tài cung tiễn, thương thuật từ thuở thiếu niên.',
        'Trong giai đoạn Nam Tống hiểm nguy trước các cuộc nam tiến của quân Kim, ông xây dựng đội quân Nhạc Gia Quân với kỷ luật sắt: “Chết rét không phá nhà dân, chết đói không cướp của dân”. Nhờ tinh thần đồng lòng và chiến thuật đánh kỵ binh hạng nặng xuất sắc (trận Yển Thành năm 1140), đội quân của ông trở thành bức tường thép giữ nước.',
        'Chính quân đối phương từng phải thốt lên: “Lay núi dễ, lay Nhạc Gia Quân khó”. Hình tượng Nhạc Phi và bốn chữ “Tận trung báo quốc” trở thành chuẩn mực kinh điển về lòng trung thành và kỷ luật quân nhân.'
      ],
      quote: 'Lay chuyển một ngọn núi còn dễ, lay chuyển Nhạc Gia Quân mới thật sự khó.',
      quoteContext: 'Lời cảm thán nổi tiếng trong lịch sử về kỷ luật và sức chiến đấu của Nhạc Gia Quân.',
      keyMilestones: [
        '1122–1134: Lập nhiều chiến công thu phục Tương Dương và vùng Trung Nguyên.',
        '1140: Đại thắng trận Yển Thành trước kỵ binh thiết giáp Thiết Phù Đồ.',
        'Di sản: Bài từ “Mãn Giang Hồng” lưu danh tinh thần ái quốc suốt gần chín thế kỷ.'
      ],
      monogram: 'NP'
    }
  }
];
