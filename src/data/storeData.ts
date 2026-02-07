// ============================================
// TRANH GẠO QUÊ HƯƠNG - DATA STORE
// ============================================
// Tất cả nội dung website được tập trung tại đây
// để dễ dàng chỉnh sửa sau này
//
// HƯỚNG DẪN CHỈNH SỬA:
// 1. Thay đổi thông tin liên hệ: Tìm "contactInfo"
// 2. Thay đổi link mạng xã hội: Tìm "socialLinks"
// 3. Thêm/xóa tranh: Tìm "allArtworks"
// 4. Thêm/xóa workshop: Tìm "experiencePackages"
// 5. Thêm đánh giá: Tìm "testimonials"
// ============================================

// ----- LIÊN KẾT MẠNG XÃ HỘI -----
// Thay đổi các link bên dưới để cập nhật
export const socialLinks = {
  zalo: "https://zalo.me/0901234567", // Thay bằng số Zalo thật
  messenger: "https://m.me/tranhgaoquehuong", // Thay bằng link Messenger thật
  facebook: "https://facebook.com/tranhgaoquehuong",
  instagram: "https://instagram.com/tranhgaoquehuong",
  youtube: "https://youtube.com/@tranhgaoquehuong",
  tiktok: "https://tiktok.com/@tranhgaoquehuong",
};

// ----- THÔNG TIN LIÊN HỆ -----
// Cập nhật thông tin doanh nghiệp tại đây
export const contactInfo = {
  phone: "0901 234 567", // Số điện thoại chính
  phone2: "0987 654 321", // Số điện thoại phụ (nếu có)
  email: "tranhgaoquehuong@gmail.com",
  address: "123 Đường Lúa Vàng, Quận Gạo Nếp, TP. Hồ Chí Minh",
  workingHours: "8:00 - 18:00 (Thứ 2 - Chủ nhật)",
  googleMapsUrl: "https://maps.google.com/?q=10.8231,106.6297", // Link Google Maps
  qrCodeImage: "/images/qr-code.png", // Ảnh QR code ủng hộ quỹ
};

// ----- THÔNG TIN THƯƠNG HIỆU -----
export const brandInfo = {
  name: "TRANH GẠO QUÊ HƯƠNG",
  slogan: "Gửi trọn yêu thương qua từng hạt gạo",
  logo: "/images/logo.png",
  description: "Nghệ thuật tranh gạo truyền thống Việt Nam - Kết tinh từ tâm huyết và bàn tay tài hoa",
  foundedYear: 2015,
  artworksCount: 5000,
  volunteersCount: 150,
  charityFund: "2 tỷ+",
};

// ----- HERO SECTION -----
export const heroData = {
  backgroundImage: "/images/hero-bg.jpg",
  title: "Gửi trọn yêu thương",
  subtitle: "qua từng hạt gạo",
  description: "Mỗi hạt gạo là một câu chuyện, mỗi bức tranh là một tác phẩm nghệ thuật độc bản được tạo nên từ đôi bàn tay tài hoa của ngườii nghệ nhân Việt",
  ctaButton: {
    text: "Đặt Tranh Cá Nhân Hóa",
    link: "/dat-hang",
  },
  secondaryButton: {
    text: "Khám Phá Bộ Sưu Tập",
    link: "/bo-suu-tap",
  },
  stats: [
    { value: '5000+', label: 'Tác phẩm' },
    { value: '10+', label: 'Năm kinh nghiệm' },
    { value: '98%', label: 'Khách hàng hài lòng' },
    { value: '2 tỷ+', label: 'Quyên góp' },
  ],
};

// ----- SỨ MỆNH CỘNG ĐỒNG -----
export const missionData = {
  title: "Sứ Mệnh Cộng Đồng",
  subtitle: "Từ hạt gạo đến trái tim",
  description: "Mỗi bức tranh gạo không chỉ là tác phẩm nghệ thuật, mà còn là cầu nối yêu thương đến những mảnh đờii khó khăn",
  stats: [
    { value: "2 tỷ+", label: "Đồng quyên góp" },
    { value: "5000+", label: "Bức tranh đã bán" },
    { value: "150+", label: "Tình nguyện viên" },
    { value: "50+", label: "Dự án thiện nguyện" },
  ],
  timeline: [
    {
      step: 1,
      title: "Thu Mua Gạo",
      description: "Gạo được thu mua từ nông dân địa phương, đảm bảo chất lượng và nguồn gốc rõ ràng. Chúng tôi ưu tiên hợp tác với các hợp tác xã nông nghiệp bản địa.",
      image: "/images/timeline-1.jpg",
    },
    {
      step: 2,
      title: "Chế Biến & Phơi Khô",
      description: "Gạo được sơ chế, nhuộm màu tự nhiên từ thực vật và phơi khô trong 7-10 ngày để đạt độ bền màu tốt nhất.",
      image: "/images/timeline-2.jpg",
    },
    {
      step: 3,
      title: "Thiết Kế & Dựng Hình",
      description: "Nghệ nhân phác thảo và dựng khung hình cho tác phẩm, tính toán tỉ lệ và phân bố màu sắc.",
      image: "/images/timeline-3.jpg",
    },
    {
      step: 4,
      title: "Gắn Từng Hạt Gạo",
      description: "Tỉ mỉ gắn từng hạt gạo lên khung tranh bằng keo thực vật đặc biệt. Có thể mất vài tuần để hoàn thiện một tác phẩm.",
      image: "/images/timeline-4.jpg",
    },
    {
      step: 5,
      title: "Hoàn Thiện & Đóng Khung",
      description: "Xử lý bề mặt chống ẩm mốc, đóng khung gỗ tự nhiên cao cấp và kiểm tra chất lượng cuối cùng.",
      image: "/images/timeline-5.jpg",
    },
  ],
};

// ----- GAME & TRẢI NGHIỆM -----
export const experiencePackages = [
  {
    id: 1,
    slug: "workshop-co-ban",
    title: "Workshop Cơ Bản",
    subtitle: "Trải nghiệm 2 giờ",
    price: "299.000đ",
    originalPrice: "399.000đ", // Giá gốc để hiển thị giảm giá
    description: "Phù hợp cho ngườii mới bắt đầu, tìm hiểu cơ bản về nghệ thuật tranh gạo",
    longDescription: `Trong workshop này, bạn sẽ được trải nghiệm toàn bộ quy trình làm tranh gạo từ A-Z. Dưới sự hướng dẫn tận tình của nghệ nhân có nhiều năm kinh nghiệm, bạn sẽ tự tay tạo nên một tác phẩm tranh gạo 20x20cm để mang về nhà.

Workshop phù hợp cho:
- Ngườii mới bắt đầu tìm hiểu về tranh gạo
- Các cặp đôi muốn có trải nghiệm độc đáo
- Phụ huynh muốn cho con trải nghiệm nghệ thuật truyền thống`,
    features: [
      "Hướng dẫn từ nghệ nhân chuyên nghiệp",
      "Làm tranh kích thước 20x20cm",
      "Nguyên liệu và dụng cụ đầy đủ",
      "Mang tranh về nhà",
      "Trà/ Cafe miễn phí",
    ],
    includes: [
      "Vật liệu: Gạo nếp, khung gỗ, keo dán",
      "Dụng cụ: Nhíp, kéo, thước",
      "Đồ uống: Trà/ Cafe/ Nước suối",
      "Tư vấn chăm sóc tranh sau workshop",
    ],
    duration: "2 giờ",
    maxParticipants: 15,
    image: "/images/workshop-basic.jpg",
    gallery: ["/images/workshop-basic.jpg", "/images/social-post-2.jpg"],
    popular: false,
    availableDates: ["Thứ 7 hàng tuần", "Chủ nhật hàng tuần"],
    timeSlots: ["9:00 - 11:00", "14:00 - 16:00", "16:00 - 18:00"],
  },
  {
    id: 2,
    slug: "workshop-nang-cao",
    title: "Workshop Nâng Cao",
    subtitle: "Trải nghiệm 4 giờ",
    price: "599.000đ",
    originalPrice: "799.000đ",
    description: "Khám phá sâu hơn về kỹ thuật và màu sắc trong tranh gạo",
    longDescription: `Workshop nâng cao dành cho những ai đã có kiến thức cơ bản về tranh gạo hoặc muốn thử thách bản thân với tác phẩm phức tạp hơn. Bạn sẽ học được kỹ thuật phối màu nâng cao và tạo chiều sâu cho tranh.

Đặc biệt, workshop bao gồm buổi chụp ảnh chuyên nghiệp với tác phẩm của bạn!`,
    features: [
      "Kỹ thuật phối màu nâng cao",
      "Làm tranh kích thước 30x40cm",
      "Chụp ảnh check-in chuyên nghiệp",
      "Chứng nhận hoàn thành workshop",
      "Set quà tặng lưu niệm",
    ],
    includes: [
      "Vật liệu: Gạo nếp 5 màu, khung gỗ cao cấp",
      "Dụng cụ chuyên dụng",
      "Chụp ảnh chuyên nghiệp",
      "Chứng nhận tham gia",
      "Quà tặng: Túi tote thương hiệu",
    ],
    duration: "4 giờ",
    maxParticipants: 10,
    image: "/images/workshop-advanced.jpg",
    gallery: ["/images/workshop-advanced.jpg", "/images/social-post-3.jpg"],
    popular: true,
    availableDates: ["Thứ 7 hàng tuần"],
    timeSlots: ["9:00 - 13:00", "14:00 - 18:00"],
  },
  {
    id: 3,
    slug: "team-building",
    title: "Team Building",
    subtitle: "Gói nhóm 10+ ngườii",
    price: "Liên hệ",
    originalPrice: null,
    description: "Hoạt động gắn kết đội nhóm qua nghệ thuật truyền thống",
    longDescription: `Chương trình team building độc đáo kết hợp nghệ thuật tranh gạo truyền thống với các hoạt động gắn kết nhóm. Phù hợp cho doanh nghiệp muốn tổ chức sự kiện ý nghĩa và khác biệt.

Chúng tôi có thể tổ chức tại showroom của bạn hoặc địa điểm do bạn chỉ định.`,
    features: [
      "Tổ chức tại địa điểm của bạn",
      "Chương trình tùy chỉnh theo yêu cầu",
      "MC dẫn chương trình chuyên nghiệp",
      "Quà tặng lưu niệm cho mỗi ngườii",
      "Chụp ảnh/ quay video sự kiện",
    ],
    includes: [
      "Tư vấn thiết kế chương trình",
      "Vật liệu và dụng cụ cho toàn bộ team",
      "MC chuyên nghiệp",
      "Quà tặng lưu niệm",
      "Báo cáo và hình ảnh sau sự kiện",
    ],
    duration: "Tùy chỉnh (3-6 giờ)",
    maxParticipants: 100,
    image: "/images/workshop-teambuilding.jpg",
    gallery: ["/images/workshop-teambuilding.jpg", "/images/social-post-1.jpg"],
    popular: false,
    availableDates: ["Theo yêu cầu"],
    timeSlots: ["Linh hoạt"],
  },
];

// ----- TẤT CẢ TÁC PHẨM TRANH -----
export const allArtworks = [
  {
    id: 1,
    slug: "canh-dong-lua-chin",
    title: "Cánh Đồng Lúa Chín",
    artist: "Nghệ nhân Nguyễn Văn A",
    size: "60x80cm",
    price: "5.500.000đ",
    originalPrice: "6.500.000đ",
    riceType: "Gạo nếp cái hoa vàng",
    category: "phongcanh",
    image: "/images/artwork-1.jpg",
    gallery: ["/images/artwork-1.jpg", "/images/timeline-1.jpg"],
    limited: true,
    edition: "01/10",
    inStock: true,
    description: "Tác phẩm mô tả vẻ đẹp bao la của cánh đồng lúa chín vàng dưới ánh nắng chiều. Mỗi hạt gạo được chọn lọc kỹ càng để tạo nên độ sâu và chiều không gian cho bức tranh.",
    details: {
      material: "Gạo nếp cái hoa vàng nguyên chất",
      frame: "Khung gỗ sồi tự nhiên",
      completionTime: "3 tuần",
      warranty: "Bảo hành 5 năm",
    },
    relatedIds: [4, 5],
  },
  {
    id: 2,
    slug: "ho-guom-binh-minh",
    title: "Hồ Gươm Bình Minh",
    artist: "Nghệ nhân Trần Thị B",
    size: "80x100cm",
    price: "8.900.000đ",
    originalPrice: "10.000.000đ",
    riceType: "Gạo lứt tím than",
    category: "phongcanh",
    image: "/images/artwork-2.jpg",
    gallery: ["/images/artwork-2.jpg"],
    limited: true,
    edition: "03/05",
    inStock: true,
    description: "Biểu tượng của Hà Nội - tháp Rùa uy nghiêm giữa hồ nước phẳng lặng. Sự kết hợp độc đáo giữa gạo lứt tím và gạo trắng tạo nên hiệu ứng ánh sáng kỳ diệu.",
    details: {
      material: "Gạo lứt tím than + Gạo trắng",
      frame: "Khung gỗ mun cao cấp",
      completionTime: "4 tuần",
      warranty: "Bảo hành 5 năm",
    },
    relatedIds: [1, 3],
  },
  {
    id: 3,
    slug: "ruong-bac-thang",
    title: "Ruộng Bậc Thang",
    artist: "Nghệ nhân Lê Văn C",
    size: "70x90cm",
    price: "7.200.000đ",
    originalPrice: "8.500.000đ",
    riceType: "Gạo nếp nương",
    category: "phongcanh",
    image: "/images/artwork-3.jpg",
    gallery: ["/images/artwork-3.jpg"],
    limited: true,
    edition: "02/08",
    inStock: true,
    description: "Kỳ quan ruộng bậc thang Tây Bắc được tái hiện qua hàng ngàn hạt gạo nếp nương nhiều màu sắc. Tác phẩm mang đậm hồn Việt và tinh thần núi rừng.",
    details: {
      material: "Gạo nếp nương 7 màu",
      frame: "Khung gỗ tự nhiên",
      completionTime: "5 tuần",
      warranty: "Bảo hành 5 năm",
    },
    relatedIds: [1, 4],
  },
  {
    id: 4,
    slug: "lang-que-yen-binh",
    title: "Làng Quê Yên Bình",
    artist: "Nghệ nhân Phạm Thị D",
    size: "50x70cm",
    price: "4.800.000đ",
    originalPrice: "5.500.000đ",
    riceType: "Gạo tẻ thường",
    category: "langque",
    image: "/images/artwork-4.jpg",
    gallery: ["/images/artwork-4.jpg"],
    limited: true,
    edition: "05/15",
    inStock: true,
    description: "Hình ảnh làng quê Việt Nam với cây đa, bến nước, mái nhà tranh. Tác phẩm gợi nhớ về tuổi thơ và những kỷ niệm khó quên.",
    details: {
      material: "Gạo tẻ + Gạo nếp",
      frame: "Khung gỗ sồi",
      completionTime: "2 tuần",
      warranty: "Bảo hành 3 năm",
    },
    relatedIds: [5, 1],
  },
  {
    id: 5,
    slug: "cho-que-sang-som",
    title: "Chợ Quê Sáng Sớm",
    artist: "Nghệ nhân Hoàng Văn E",
    size: "90x120cm",
    price: "12.000.000đ",
    originalPrice: "15.000.000đ",
    riceType: "Gạo nếp cái hoa vàng",
    category: "langque",
    image: "/images/artwork-5.jpg",
    gallery: ["/images/artwork-5.jpg"],
    limited: true,
    edition: "01/03",
    inStock: false, // Hết hàng
    description: "Tác phẩm đồ sộ mô tả không khí nhộn nhịp của chợ quê sáng sớm. Mỗi nhân vật, mỗi gian hàng đều được thể hiện tỉ mỉ qua hàng nghìn hạt gạo.",
    details: {
      material: "Gạo nếp cái hoa vàng 10 màu",
      frame: "Khung gỗ mun khảm trai",
      completionTime: "8 tuần",
      warranty: "Bảo hành 10 năm",
    },
    relatedIds: [4, 2],
  },
];

// ----- TÁC PHẨM NỔI BẬT (cho slider) -----
export const limitedArtworks = allArtworks.filter(art => art.limited);

// ----- DANH MỤC TRANH -----
export const artworkCategories = [
  { value: "all", label: "Tất cả" },
  { value: "phongcanh", label: "Phong cảnh" },
  { value: "langque", label: "Làng quê" },
  { value: "chua", label: "Chùa chiền" },
  { value: "hoasen", label: "Hoa sen" },
  { value: "chande", label: "Chân dung" },
];

// ----- SOCIAL FEED (MOCK FACEBOOK POSTS) -----
export const socialFeedData = [
  {
    id: 1,
    author: {
      name: "TRANH GẠO QUÊ HƯƠNG",
      avatar: "/images/logo.png",
      verified: true,
    },
    time: "2 giờ trước",
    content: "🌾 Cảm ơn quý khách hàng đã tin tưởng và ủng hộ bức tranh 'Cánh Đồng Lúa Chín' phiên bản giớii hạn! Mỗi bức tranh bán ra là một phần đóng góp cho quỹ thiện nguyện giúp đỡ trẻ em vùng cao. 💛",
    image: "/images/social-post-1.jpg",
    likes: 256,
    comments: 42,
    shares: 18,
  },
  {
    id: 2,
    author: {
      name: "TRANH GẠO QUÊ HƯƠNG",
      avatar: "/images/logo.png",
      verified: true,
    },
    time: "5 giờ trước",
    content: "✨ Workshop cuối tuần vừa qua thật sự tuyệt vờii! Cảm ơn các bạn đã đến và cùng nhau tạo nên những tác phẩm đẹp mắt. Hẹn gặp lại vào tuần sau nhé! 🎨",
    image: "/images/social-post-2.jpg",
    likes: 189,
    comments: 31,
    shares: 12,
  },
  {
    id: 3,
    author: {
      name: "TRANH GẠO QUÊ HƯƠNG",
      avatar: "/images/logo.png",
      verified: true,
    },
    time: "1 ngày trước",
    content: "🎉 THÔNG BÁO: Chúng tôi vừa ra mắt bộ sưu tập mới 'Sắc Màu Quê Hương' với 10 tác phẩm độc bản. Mờii các bạn ghé thăm showroom để chiêm ngưỡng trực tiếp! 🖼️",
    image: "/images/social-post-3.jpg",
    likes: 324,
    comments: 56,
    shares: 28,
  },
  {
    id: 4,
    author: {
      name: "TRANH GẠO QUÊ HƯƠNG",
      avatar: "/images/logo.png",
      verified: true,
    },
    time: "3 ngày trước",
    content: "💚 Chuyến từ thiện tháng này của chúng tôi đã đến với các em nhỏ tại Lào Cai. Cảm ơn sự đóng góp của tất cả mọi ngườii! Cùng nhau lan tỏa yêu thương nhé! 🤝",
    image: "/images/social-post-4.jpg",
    likes: 512,
    comments: 89,
    shares: 156,
  },
];

// ----- TESTIMONIALS -----
export const testimonials = [
  {
    id: 1,
    name: 'Nguyễn Thị Minh',
    role: 'Doanh nhân',
    avatar: 'M',
    content: 'Tôi đã đặt một bức tranh gạo làm quà tặng cho đối tác. Chất lượng vượt xa mong đợi, từng hạt gạo được gắn tỉ mỉ, tác phẩm thật sự có hồn. Đối tác của tôi rất ấn tượng!',
    rating: 5,
  },
  {
    id: 2,
    name: 'Trần Văn Hùng',
    role: 'Giám đốc Marketing',
    avatar: 'H',
    content: 'Workshop tranh gạo là hoạt động team building tuyệt vờii nhất mà công ty tôi từng tổ chức. Mọi ngườii đều hào hứng và có một tác phẩm để mang về làm kỷ niệm.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Lê Thị Hương',
    role: 'Nhà thiết kế',
    avatar: 'H',
    content: 'Mình rất thích ý nghĩa thiện nguyện của TRANH GẠO QUÊ HƯƠNG. Mỗi bức tranh không chỉ đẹp mà còn giúp đỡ được những mảnh đờii khó khăn. Sẽ ủng hộ dài dài!',
    rating: 5,
  },
  {
    id: 4,
    name: 'Phạm Quốc Bảo',
    role: 'Chủ nhà hàng',
    avatar: 'B',
    content: 'Tranh gạo treo trong nhà hàng của tôi luôn nhận được lờii khen từ khách hàng. Phong cách truyền thống kết hợp với sự sang trọng, rất phù hợp với không gian.',
    rating: 5,
  },
];

// ----- FORM ĐẶT HÀNG -----
export const orderFormData = {
  title: "Đặt Tranh Cá Nhân Hóa",
  subtitle: "Tạo nên tác phẩm độc nhất của riêng bạn",
  sizes: [
    { value: "20x20", label: "20x20cm - 299.000đ", price: 299000 },
    { value: "30x40", label: "30x40cm - 599.000đ", price: 599000 },
    { value: "40x60", label: "40x60cm - 899.000đ", price: 899000 },
    { value: "60x80", label: "60x80cm - 1.499.000đ", price: 1499000 },
    { value: "80x100", label: "80x100cm - 2.499.000đ", price: 2499000 },
    { value: "custom", label: "Kích thước tùy chỉnh", price: 0 },
  ],
  themes: [
    { value: "phongcanh", label: "Phong cảnh thiên nhiên" },
    { value: "langque", label: "Làng quê Việt Nam" },
    { value: "chua", label: "Chùa chiền, di tích" },
    { value: "hoasen", label: "Hoa sen" },
    { value: "thucvat", label: "Hoa, cây cảnh" },
    { value: "dongvat", label: "Động vật" },
    { value: "chande", label: "Chân dung" },
    { value: "custom", label: "Chủ đề tùy chỉnh" },
  ],
  riceTypes: [
    { value: "nep", label: "Gạo nếp cái hoa vàng (Trắng ngà)", price: 0 },
    { value: "lut", label: "Gạo lứt (Nâu đỏ)", price: 50000 },
    { value: "tim", label: "Gạo lứt tím than (Tím)", price: 100000 },
    { value: "den", label: "Gạo nếp cẩm (Đen tuyền)", price: 150000 },
    { value: "mix", label: "Phối màu đa sắc", price: 200000 },
  ],
  ctaButton: "Liên Hệ Báo Giá",
  note: "Nhân viên sẽ liên hệ với bạn trong vòng 24 giờ để xác nhận đơn hàng và báo giá chi tiết.",
};

// ----- FOOTER -----
export const footerData = {
  about: "TRANH GẠO QUÊ HƯƠNG - Nơi nghệ thuật truyền thống gặp gỡ tâm huyết hiện đạii. Mỗi bức tranh là một câu chuyện về văn hóa Việt Nam.",
  quickLinks: [
    { label: "Trang chủ", href: "/" },
    { label: "Bộ sưu tập", href: "/bo-suu-tap" },
    { label: "Workshop", href: "/workshop" },
    { label: "Về chúng tôi", href: "/ve-chung-toi" },
    { label: "Liên hệ", href: "/lien-he" },
  ],
  services: [
    { label: "Tranh gạo theo yêu cầu", href: "/dat-hang" },
    { label: "Workshop & Team Building", href: "/workshop" },
    { label: "Quà tặng doanh nghiệp", href: "/dat-hang" },
    { label: "Xuất khẩu tranh gạo", href: "/lien-he" },
  ],
  copyright: "© 2024 TRANH GẠO QUÊ HƯƠNG. All rights reserved.",
};

// ----- NAVIGATION -----
export const navItems = [
  { label: 'Trang chủ', href: '/' },
  { label: 'Bộ sưu tập', href: '/bo-suu-tap' },
  { label: 'Workshop', href: '/workshop' },
  { label: 'Về chúng tôi', href: '/ve-chung-toi' },
  { label: 'Liên hệ', href: '/lien-he' },
];
