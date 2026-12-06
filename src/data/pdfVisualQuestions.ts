import { Question } from '../types/ic3';

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown
  ? Omit<T, K>
  : never;

type RawPdfQuestion = DistributiveOmit<Question, 'id' | 'source'>;

const RAW_PDF_QUESTIONS: RawPdfQuestion[] = [
  // ==================== OBJ 1: TECHNOLOGY BASICS (10 câu — Units 1-9) ====================
  {
    obj: 1,
    unit: 1,
    type: 'single',
    imageUrl: '/assets/ic3-images/u01_rom_ram.jpg',
    imageAlt: 'Hình chụp thực tế chip ROM và các thanh bộ nhớ RAM',
    imageCaption: 'Minh họa hai loại bộ nhớ chính trong máy tính (Bài 1)',
    question:
      'Quan sát hai loại linh kiện bộ nhớ máy tính trong hình. Đặc điểm phân biệt quan trọng nhất giữa bộ nhớ bên trái (ROM) và bộ nhớ bên phải (RAM) khi ngắt nguồn điện là gì?',
    options: [
      'ROM lưu dữ liệu vĩnh viễn không bị mất khi tắt điện (Non-Volatile), còn RAM bị mất toàn bộ dữ liệu tạm thời (Volatile)',
      'RAM lưu chương trình khởi động BIOS vĩnh viễn, còn ROM chỉ dùng để chạy đa nhiệm tạm thời',
      'Cả ROM và RAM đều bị xóa sạch dữ liệu ngay khi tắt nguồn máy tính',
      'ROM có dung lượng lớn hơn nhiều lần và tốc độ ghi đè nhanh hơn RAM',
    ],
    answer: 0,
    explanation:
      'ROM (Read Only Memory) là bộ nhớ chỉ đọc, chứa chương trình khởi động hệ thống và không bị mất dữ liệu khi tắt nguồn (Non-Volatile). RAM (Random Access Memory) là bộ nhớ truy xuất ngẫu nhiên tạm thời, mất dữ liệu khi ngắt điện (Volatile).',
  },
  {
    obj: 1,
    unit: 2,
    type: 'single',
    imageUrl: '/assets/ic3-images/u02_keyboard_zones.jpg',
    imageAlt: 'Sơ đồ phân vùng màu 5 nhóm phím trên bàn phím máy tính',
    imageCaption: 'Phân loại các nhóm phím trên bàn phím chuẩn (Bài 2)',
    question:
      'Quan sát sơ đồ phân nhóm bàn phím theo màu sắc trong hình. Để bật hoặc tắt chức năng nhập số của khu vực phím màu tím bên phải (Numeric Keypad), bạn nhấn phím nào?',
    options: ['Caps Lock', 'Num Lock', 'Scroll Lock', 'Insert'],
    answer: 1,
    explanation:
      'Phím Num Lock nằm ở góc trên bên trái của cụm phím số (Numeric Keypad) dùng để bật/tắt chế độ nhập chữ số 0–9. Khi tắt Num Lock, các phím này chuyển sang chức năng điều hướng con trỏ (Home, End, PgUp, PgDn, mũi tên).',
  },
  {
    obj: 1,
    unit: 2,
    type: 'single',
    imageUrl: '/assets/ic3-images/u02_touchpad.jpg',
    imageAlt: 'Ảnh chụp bàn di chuột Touchpad tích hợp trên máy tính xách tay',
    imageCaption: 'Thiết bị điều khiển con trỏ tích hợp trên Laptop (Bài 2)',
    question:
      'Thiết bị cảm ứng phẳng tích hợp ngay phía dưới bàn phím máy tính xách tay trong hình có tên là gì và thuộc nhóm thiết bị nào?',
    options: [
      'Touchpad (Bàn di chuột) — Thiết bị nhập (Input Device)',
      'Touchscreen (Màn hình cảm ứng) — Thiết bị xuất (Output Device)',
      'Stylus (Bút cảm ứng) — Thiết bị lưu trữ (Storage Device)',
      'Trackball — Thiết bị kết nối mạng (Network Device)',
    ],
    answer: 0,
    explanation:
      'Touchpad (bàn di chuột) là thiết bị nhập (Input Device) tích hợp sẵn trên máy tính xách tay, cho phép người dùng di chuyển con trỏ, nhấn chọn và cuộn trang bằng cử chỉ ngón tay thay cho chuột rời.',
  },
  {
    obj: 1,
    unit: 2,
    type: 'single',
    imageUrl: '/assets/ic3-images/u02_rj45_cable.png',
    imageAlt: 'Ảnh chụp sợi cáp mạng xoắn đôi có đầu nối nhựa trong suốt 8 chân',
    imageCaption: 'Loại dây cáp kết nối phổ biến trên máy tính (Bài 2)',
    question:
      'Sợi dây cáp có đầu nối nhựa 8 chân bấm sẵn trong hình là loại cáp nào và dùng cho mục đích gì?',
    options: [
      'Cáp HDMI dùng truyền tải đồng thời hình ảnh độ phân giải cao và âm thanh số',
      'Cáp Ethernet đầu nối RJ-45 dùng kết nối máy tính vào mạng cục bộ (LAN) có dây',
      'Cáp VGA dùng xuất tín hiệu hình ảnh tương tự (Analog) ra máy chiếu',
      'Cáp USB-C dùng sạc nhanh và kết nối phụ kiện di động',
    ],
    answer: 1,
    explanation:
      'Hình ảnh minh họa cáp mạng xoắn đôi với đầu nối RJ-45 (Ethernet cable), cắm trực tiếp vào cổng mạng trên Card NIC của máy tính hoặc Router/Switch để truyền dữ liệu trong mạng LAN có dây.',
  },
  {
    obj: 1,
    unit: 2,
    type: 'matching',
    imageUrl: '/assets/ic3-images/u02_audio_jacks.jpg',
    imageAlt: 'Ảnh chụp 3 cổng giắc âm thanh 3.5mm màu hồng, xanh lá và xanh dương',
    imageCaption: 'Mã màu chuẩn của các cổng âm thanh 3.5mm trên thùng máy (Bài 2)',
    question:
      'Quan sát mã màu 3 cổng âm thanh 3.5mm trên máy tính trong hình. Hãy ghép mỗi màu cổng với thiết bị kết nối tương ứng:',
    left: [
      'Cổng màu Hồng (Pink — mic)',
      'Cổng màu Xanh lá chanh (Lime Green — out)',
      'Cổng màu Xanh dương nhạt (Light Blue — in)',
    ],
    right: [
      'Loa ngoài (Speakers) hoặc Tai nghe (Headphones)',
      'Micro thu âm (Microphone)',
      'Nguồn âm thanh ngoài đưa vào (Line In — đầu đĩa, thiết bị phát)',
    ],
    answer: [1, 0, 2],
    explanation:
      'Theo chuẩn mã màu âm thanh PC: màu Hồng (Pink) kết nối Microphone (Input), màu Xanh lá chanh (Lime Green / Out) kết nối Loa hoặc Tai nghe (Output), còn màu Xanh dương nhạt (Light Blue / In) dùng nhận tín hiệu Line-In từ thiết bị âm thanh ngoài.',
  },
  {
    obj: 1,
    unit: 2,
    type: 'matrix',
    imageUrl: '/assets/ic3-images/u02_usb_speeds.png',
    imageAlt: 'Sơ đồ so sánh tốc độ truyền dữ liệu giữa USB 2.0, USB 3.0, USB 3.1 Gen 1 và Gen 2',
    imageCaption: 'So sánh tốc độ truyền tải lý thuyết giữa các thế hệ USB (Bài 2)',
    question:
      'Dựa vào sơ đồ tốc độ truyền dữ liệu các phiên bản USB trong hình, hãy đánh dấu Đúng (Yes) hoặc Sai (No) cho từng nhận định sau:',
    rows: [
      {
        text: 'Chuẩn USB 2.0 có tốc độ truyền dữ liệu lý thuyết tối đa là 480 Mbps.',
        ans: true,
      },
      {
        text: 'Chuẩn USB 3.0 có tốc độ truyền dữ liệu tối đa lý thuyết là 5 Gbps.',
        ans: true,
      },
      {
        text: 'Chuẩn USB 3.1 Thế hệ 2 (Gen 2) đạt tốc độ lý thuyết tối đa lên tới 10 Gbps.',
        ans: true,
      },
      {
        text: 'USB 2.0 có tốc độ truyền dữ liệu nhanh gấp đôi USB 3.0.',
        ans: false,
      },
    ],
    explanation:
      'Theo sơ đồ giáo trình IC3 GS6 Level 1: USB 2.0 đạt tối đa 480 Mbps, USB 3.0 và USB 3.1 Gen 1 đạt 5 Gbps (nhanh hơn USB 2.0 khoảng 10 lần), còn USB 3.1 Gen 2 đạt tốc độ tối đa lý thuyết 10 Gbps.',
  },
  {
    obj: 1,
    unit: 3,
    type: 'single',
    imageUrl: '/assets/ic3-images/u03_two_in_one.jpg',
    imageAlt: 'Ảnh chụp thiết bị máy tính màn hình cảm ứng có bản lề gập xoay linh hoạt',
    imageCaption: 'Phân loại thiết bị máy tính di động hiện đại (Bài 3)',
    question:
      'Thiết bị có màn hình cảm ứng và bản lề xoay gập (hoặc bàn phím tháo rời) trong hình thuộc loại máy tính nào?',
    options: [
      'Máy tính để bàn tất cả trong một (All-in-One Desktop)',
      'Máy tính bảng thuần túy (Standard Tablet)',
      'Máy tính lai 2 trong 1 (2-in-1 / Convertible Laptop)',
      'Máy chủ doanh nghiệp (Server)',
    ],
    answer: 2,
    explanation:
      'Máy tính 2-in-1 (lai) kết hợp ưu điểm của Laptop và Tablet: vừa có bàn phím vật lý để soạn thảo, vừa có màn hình cảm ứng xoay gập 360° hoặc tháo rời để sử dụng linh hoạt như máy tính bảng.',
  },
  {
    obj: 1,
    unit: 4,
    type: 'single',
    imageUrl: '/assets/ic3-images/u04_cloud_services.png',
    imageAlt: 'Bốn biểu tượng dịch vụ công nghệ: OneDrive, Google Drive, iCloud và Dropbox',
    imageCaption: 'Bốn biểu tượng nền tảng trực tuyến phổ biến (Bài 4)',
    question:
      'Bốn biểu tượng ứng dụng hiển thị trong hình (OneDrive, Google Drive, iCloud, Dropbox) đều thuộc nhóm dịch vụ nào?',
    options: [
      'Hệ quản trị cơ sở dữ liệu quan hệ (RDBMS)',
      'Dịch vụ lưu trữ và đồng bộ dữ liệu đám mây (Cloud Storage)',
      'Trình duyệt web truy cập Internet (Web Browsers)',
      'Phần mềm chỉnh sửa đồ họa vector chuyên nghiệp',
    ],
    answer: 1,
    explanation:
      'OneDrive (Microsoft), Google Drive (Google), iCloud (Apple) và Dropbox đều là các dịch vụ lưu trữ đám mây (Cloud Storage) giúp sao lưu, chia sẻ và đồng bộ tập tin qua Internet trên nhiều thiết bị.',
  },
  {
    obj: 1,
    unit: 8,
    type: 'single',
    imageUrl: '/assets/ic3-images/u08_nic_card.jpg',
    imageAlt: 'Ảnh chụp bo mạch mở rộng có 2 cổng mạng RJ-45 bằng kim loại',
    imageCaption: 'Linh kiện phần cứng mạng gắn trên bo mạch chủ (Bài 8)',
    question:
      'Linh kiện phần cứng gắn vào bo mạch chủ có cổng cắm cáp Ethernet trong hình là thiết bị nào?',
    options: [
      'Card giao diện mạng NIC (Network Interface Card)',
      'Bộ nguồn máy tính PSU (Power Supply Unit)',
      'Ổ cứng thể rắn SSD chuẩn SATA',
      'Chip xử lý trung tâm CPU',
    ],
    answer: 0,
    explanation:
      'NIC (Network Interface Card — Card giao diện mạng) là thành phần phần cứng cho phép máy tính kết nối vật lý vào mạng cục bộ (LAN) thông qua cáp Ethernet RJ-45 với tốc độ phổ biến 100Mbps hoặc 1Gbps.',
  },
  {
    obj: 1,
    unit: 9,
    type: 'single',
    imageUrl: '/assets/ic3-images/u09_wifi_panel.png',
    imageAlt: 'Ảnh chụp bảng danh sách kết nối mạng Wi-Fi trên Windows 10',
    imageCaption: 'Giao diện chọn và kết nối mạng Wi-Fi trong Windows 10 (Bài 9)',
    question:
      'Quan sát bảng kết nối Wi-Fi trên Windows 10 trong hình. Tùy chọn "Connect automatically" khi tích chọn sẽ thực hiện hành động gì?',
    options: [
      'Tự động chia sẻ mật khẩu Wi-Fi cho tất cả các máy tính ở gần',
      'Cho phép máy tính tự động kết nối lại mạng Wi-Fi này ở các lần sau khi nằm trong vùng phủ sóng',
      'Tự động chuyển kết nối sang chế độ Ad-hoc không cần Router',
      'Xóa mật khẩu mạng ngay sau khi ngắt kết nối',
    ],
    answer: 1,
    explanation:
      'Tùy chọn "Connect automatically" lưu thông tin mạng Wi-Fi đáng tin cậy (như ở nhà hoặc trường học) để Windows tự động kết nối lại trong những lần sử dụng tiếp theo. Không nên bật tùy chọn này với mạng Wi-Fi công cộng không bảo mật.',
  },

  // ==================== OBJ 2: DIGITAL CITIZENSHIP (5 câu — Units 14-15) ====================
  {
    obj: 2,
    unit: 14,
    type: 'single',
    imageUrl: '/assets/ic3-images/u14_digital_footprint.jpg',
    imageAlt: 'Hình ảnh dấu chân màu xanh tạo từ các chữ số nhị phân 0 và 1',
    imageCaption: 'Hình ảnh ẩn dụ về dấu vết hoạt động trên không gian mạng (Bài 14)',
    question:
      'Hình ảnh dấu chân được tạo thành từ các chữ số nhị phân 0 và 1 minh họa cho khái niệm nào trong Quyền công dân số?',
    options: [
      'Dấu chân kỹ thuật số (Digital Footprint)',
      'Tường lửa bảo vệ mạng (Firewall)',
      'Địa chỉ giao thức mạng (IP Address)',
      'Bộ nhớ đệm trình duyệt (Browser Cache)',
    ],
    answer: 0,
    explanation:
      'Dấu chân kỹ thuật số (Digital Footprint) là toàn bộ dấu vết dữ liệu bạn để lại khi tương tác trực tuyến (bài đăng, bình luận, lượt thích, lịch sử tìm kiếm, hình ảnh). Những dấu vết này có thể tồn tại lâu dài và tạo nên danh tính số của bạn.',
  },
  {
    obj: 2,
    unit: 14,
    type: 'matrix',
    imageUrl: '/assets/ic3-images/u14_forever_online.jpg',
    imageAlt: 'Hình minh họa thông điệp Forever Online với các biểu tượng mạng xã hội',
    imageCaption: 'Tính tồn tại lâu dài của thông tin đã đăng tải trực tuyến (Bài 14)',
    question:
      'Quan sát hình ảnh thông điệp "Forever Online" về dấu chân số. Hãy xác định Đúng (Yes) hoặc Sai (No) cho các phát biểu dưới đây:',
    rows: [
      {
        text: 'Một bức ảnh hoặc bình luận đã đăng lên mạng xã hội vẫn có thể bị người khác chụp màn hình, lưu lại dù bạn đã nhấn xóa.',
        ans: true,
      },
      {
        text: 'Các nội dung bạn đăng công khai hôm nay có thể ảnh hưởng đến cơ hội học tập và tuyển dụng trong tương lai.',
        ans: true,
      },
      {
        text: 'Việc đăng công khai số CCCD, địa chỉ nhà riêng và số điện thoại cá nhân giúp tăng uy tín thương hiệu cá nhân an toàn.',
        ans: false,
      },
    ],
    explanation:
      'Nguyên tắc "Trực tuyến là mãi mãi" (Forever Online) nhắc nhở rằng dữ liệu đã đăng có thể bị sao chép, lưu trữ lại bất cứ lúc nào. Do đó cần suy nghĩ kỹ trước khi đăng và tuyệt đối không chia sẻ thông tin nhận dạng cá nhân nhạy cảm (PII).',
  },
  {
    obj: 2,
    unit: 15,
    type: 'single',
    imageUrl: '/assets/ic3-images/u15_aaocc_model.png',
    imageAlt: 'Sơ đồ 5 tiêu chí đánh giá độ tin cậy thông tin trực tuyến AAOCC',
    imageCaption: '5 tiêu chí xác thực nguồn tài nguyên trực tuyến AAOCC (Bài 15)',
    question:
      'Quan sát sơ đồ 5 tiêu chí đánh giá nguồn tin AAOCC trong hình. Tiêu chí "Tính khách quan (Objectivity)" yêu cầu người đọc kiểm tra yếu tố nào?',
    options: [
      'Bài viết có ngày xuất bản gần đây hay đã quá lỗi thời',
      'Thông tin có bị thiên vị, bóp méo quan điểm hoặc bị chi phối bởi mục đích quảng cáo/thương mại hay không',
      'Website có giao diện màu sắc đẹp mắt và nhiều hình ảnh động hay không',
      'Bài viết có độ dài bao nhiêu trang và hỗ trợ tải file PDF không',
    ],
    answer: 1,
    explanation:
      'Tính khách quan (Objectivity) kiểm tra xem nội dung có trình bày trung thực, cân bằng nhiều góc nhìn, ít thiên vị và không bị ảnh hưởng bởi quảng cáo hay mục đích định hướng thương mại hay không.',
  },
  {
    obj: 2,
    unit: 15,
    type: 'matching',
    imageUrl: '/assets/ic3-images/u15_aaocc_model.png',
    imageAlt: 'Sơ đồ 5 tiêu chí AAOCC đánh giá nguồn thông tin',
    imageCaption: 'Đối chiếu 5 tiêu chí AAOCC khi đánh giá tài liệu Internet (Bài 15)',
    question:
      'Dựa vào mô hình AAOCC trong hình, hãy ghép mỗi tiêu chí tiếng Anh với ý nghĩa kiểm chứng tương ứng:',
    left: [
      'Accuracy (Độ chính xác)',
      'Authenticity (Tính xác thực)',
      'Currency (Tính cập nhật)',
      'Coverage (Mức độ phù hợp)',
    ],
    right: [
      'Kiểm tra nguồn tác giả, cơ quan xuất bản có uy tín và trình độ chuyên môn hay không',
      'Kiểm tra số liệu, dẫn chứng, lỗi chính tả và khả năng kiểm chứng với nguồn khác',
      'Kiểm tra phạm vi kiến thức có đủ sâu và đáp ứng đúng nhu cầu chủ đề đang tìm hay không',
      'Kiểm tra ngày đăng tải, ngày chỉnh sửa gần nhất để đảm bảo thông tin không bị lỗi thời',
    ],
    answer: [1, 0, 3, 2],
    explanation:
      'Mô hình AAOCC gồm: Accuracy (độ chính xác số liệu/chính tả), Authenticity (tính xác thực tác giả/tổ chức), Objectivity (tính khách quan), Currency (tính cập nhật thời gian) và Coverage (mức độ bao phủ phù hợp nhu cầu).',
  },
  {
    obj: 2,
    unit: 15,
    type: 'multiple',
    selectCount: 2,
    imageUrl: '/assets/ic3-images/u15_aaocc_table.png',
    imageAlt: 'Bảng tiêu chí xem xét đặc điểm và kết luận độ tin cậy của nguồn tài nguyên web',
    imageCaption: 'Bảng dấu hiệu nhận biết nguồn thông tin đáng tin cậy và đáng ngờ (Bài 15)',
    question:
      'Dựa theo bảng tiêu chí đánh giá nguồn tài nguyên trực tuyến trong hình, hãy chọn 2 dấu hiệu cho thấy một trang web có độ tin cậy CAO:',
    options: [
      'Bài viết chứa nhiều lỗi chính tả cơ bản và không ghi rõ tên tác giả',
      'Địa chỉ URL thuộc tổ chức giáo dục/chính phủ uy tín (.edu, .gov) và có trích dẫn nguồn rõ ràng',
      'Quảng cáo dày đặc che khuất phần lớn nội dung bài viết',
      'Số liệu thống kê được cung cấp bởi các chuyên gia hoặc tổ chức nghiên cứu có thẩm quyền',
    ],
    answer: [1, 3],
    explanation:
      'Theo bảng đối chiếu AAOCC, nguồn tin đáng tin cậy thường có địa chỉ URL gắn với tổ chức uy tín (.edu, .gov), có trích dẫn hợp lệ và số liệu được công bố bởi chuyên gia/cơ quan chuyên môn. Ngược lại, nhiều lỗi chính tả và quảng cáo dày đặc là dấu hiệu cần nghi ngờ.',
  },

  // ==================== OBJ 3: INFORMATION MANAGEMENT (7 câu — Units 10-13) ====================
  {
    obj: 3,
    unit: 10,
    type: 'single',
    imageUrl: '/assets/ic3-images/u10_browser_anatomy.png',
    imageAlt: 'Ảnh chụp phần đầu cửa sổ trình duyệt Web chỉ rõ thẻ trình duyệt, thanh địa chỉ và thanh tiêu đề',
    imageCaption: 'Cấu trúc các thành phần phía trên cửa sổ trình duyệt Web (Bài 10)',
    question:
      'Quan sát ảnh chụp cấu trúc trình duyệt Web trong hình. Thành phần cho phép bạn nhập địa chỉ URL (ví dụ iigvietnam.com/en/) để truy cập một trang web cụ thể được gọi là gì?',
    options: [
      'Thanh tiêu đề (Title Bar)',
      'Thanh địa chỉ (Address Bar)',
      'Thanh cuộn dọc (Vertical Scrollbar)',
      'Thanh tác vụ (Taskbar)',
    ],
    answer: 1,
    explanation:
      'Thanh địa chỉ (Address Bar) nằm ngay dưới hàng thẻ trình duyệt (Tabs), nơi người dùng nhập URL để truy cập trang web hoặc nhập từ khóa tìm kiếm nhanh.',
  },
  {
    obj: 3,
    unit: 10,
    type: 'matching',
    imageUrl: '/assets/ic3-images/u10_window_controls.png',
    imageAlt: 'Bảng 4 nút điều khiển cửa sổ: Minimize, Maximize, Restore Down và Close',
    imageCaption: 'Bộ nút điều khiển kích thước cửa sổ ở góc trên phải (Bài 10)',
    question:
      'Quan sát bảng các nút điều khiển cửa sổ trình duyệt trong hình. Hãy ghép mỗi nút lệnh với đúng tác dụng của nó:',
    left: [
      'Minimize (dấu gạch ngang —)',
      'Maximize (hình ô vuông đơn □)',
      'Restore Down (hai ô vuông chồng nhau)',
      'Close (dấu nhân X)',
    ],
    right: [
      'Phóng to cửa sổ hiển thị toàn màn hình',
      'Đóng hoàn toàn cửa sổ ứng dụng/trình duyệt',
      'Thu gọn cửa sổ xuống thanh tác vụ (Taskbar) mà không đóng',
      'Khôi phục cửa sổ về kích thước nhỏ hơn trước khi phóng tối đa',
    ],
    answer: [2, 0, 3, 1],
    explanation:
      'Bốn nút góc trên phải cửa sổ Windows: Minimize ẩn tạm cửa sổ xuống Taskbar; Maximize mở toàn màn hình; Restore Down trả về kích thước cửa sổ trước đó; Close đóng cửa sổ.',
  },
  {
    obj: 3,
    unit: 10,
    type: 'single',
    imageUrl: '/assets/ic3-images/u10_hyperlink_cursor.png',
    imageAlt: 'Ảnh chụp trang Wikipedia hiển thị con trỏ chuột hình bàn tay di lên chữ Wikipedia màu xanh gạch chân',
    imageCaption: 'Trạng thái con trỏ chuột khi di chuyển qua siêu liên kết (Bài 10)',
    question:
      'Khi di chuyển con trỏ chuột lên cụm từ màu xanh có gạch chân như trong hình và con trỏ đổi thành biểu tượng bàn tay trỏ, đối tượng đó là gì?',
    options: [
      'Siêu liên kết (Hyperlink) dẫn tới một trang web hoặc vị trí tài nguyên khác',
      'Văn bản bị lỗi chính tả do trình duyệt đánh dấu',
      'Chú thích ảnh tĩnh không thể nhấp chuột',
      'Tiện ích mở rộng chặn quảng cáo của trình duyệt',
    ],
    answer: 0,
    explanation:
      'Siêu liên kết (Hyperlink) thường hiển thị bằng văn bản màu khác/gạch chân (hoặc hình ảnh); khi di chuột qua con trỏ đổi thành hình bàn tay và khi bấm vào sẽ chuyển hướng sang tài nguyên liên kết.',
  },
  {
    obj: 3,
    unit: 11,
    type: 'single',
    imageUrl: '/assets/ic3-images/u11_bookmark_favorite.png',
    imageAlt: 'So sánh hộp thoại lưu trang yêu thích trên Microsoft Edge và Google Chrome bằng biểu tượng ngôi sao',
    imageCaption: 'Thao tác lưu dấu trang trên Microsoft Edge và Google Chrome (Bài 11)',
    question:
      'Quan sát hai hộp thoại trong hình khi người dùng nhấp vào biểu tượng ngôi sao ở góc phải thanh địa chỉ trên Edge và Chrome. Thao tác này dùng để làm gì?',
    options: [
      'Xóa toàn bộ lịch sử truy cập của trang web hiện tại',
      'Lưu địa chỉ trang web vào danh sách dấu trang (Favorite / Bookmark) để mở lại nhanh sau này',
      'Tải toàn bộ mã nguồn trang web về máy để xem ngoại tuyến',
      'Chặn trang web đó không cho hiển thị thông báo',
    ],
    answer: 1,
    explanation:
      'Biểu tượng ngôi sao trên thanh địa chỉ dùng để tạo dấu trang (gọi là Favorite trên Microsoft Edge và Bookmark trên Google Chrome), giúp đặt tên, chọn thư mục lưu trữ và truy cập lại nhanh chóng.',
  },
  {
    obj: 3,
    unit: 12,
    type: 'single',
    imageUrl: '/assets/ic3-images/u12_google_narrowing.png',
    imageAlt: 'So sánh kết quả tìm kiếm Google giữa từ khóa rộng (4.950 kết quả) và cụm từ cụ thể hơn (9 kết quả)',
    imageCaption: 'Kỹ thuật thu hẹp phạm vi tìm kiếm trên Google (Bài 12)',
    question:
      'Quan sát số lượng kết quả trả về trên Google giữa hai lần tìm kiếm trong hình (từ 4.950 kết quả giảm xuống còn 9 kết quả). Cách làm nào đã giúp thu hẹp phạm vi tìm kiếm chính xác như vậy?',
    options: [
      'Bổ sung thêm từ khóa mô tả cụ thể hơn (địa điểm "ở Nam Cực") và đặt cụm từ trong dấu ngoặc kép (" ")',
      'Xóa hết dấu tiếng Việt và chỉ gõ một từ duy nhất',
      'Chuyển sang tìm kiếm bằng hình ảnh thay vì văn bản',
      'Tắt kết nối Internet rồi tải lại trang kết quả',
    ],
    answer: 0,
    explanation:
      'Để thu hẹp kết quả tìm kiếm dư thừa, người dùng nên bổ sung từ khóa cụ thể hơn và sử dụng dấu ngoặc kép ("...") để yêu cầu Search Engine chỉ trả về các trang chứa chính xác cụm từ đó.',
  },
  {
    obj: 3,
    unit: 13,
    type: 'single',
    imageUrl: '/assets/ic3-images/u13_public_domain.jpg',
    imageAlt: 'Biểu tượng chữ C gạch chéo kèm dòng chữ PUBLIC DOMAIN',
    imageCaption: 'Biểu tượng nhận diện tác phẩm thuộc Tài sản công cộng (Bài 13)',
    question:
      'Một tác phẩm mang biểu tượng như trong hình (Public Domain) có đặc điểm bản quyền nào sau đây?',
    options: [
      'Người dùng có thể tự do sử dụng, sao chép hoặc chỉnh sửa mà không cần xin phép tác giả vì đã hết hạn bảo hộ hoặc được tác giả từ bỏ bản quyền',
      'Tuyệt đối cấm sao chép dưới mọi hình thức kể cả cho mục đích học tập cá nhân',
      'Chỉ được phép xem trực tuyến, bắt buộc trả phí bản quyền cho mỗi lần tải xuống',
      'Chỉ công dân của quốc gia xuất bản mới được phép sử dụng',
    ],
    answer: 0,
    explanation:
      'Public Domain (Tài sản công cộng) gồm những tác phẩm đã hết thời hạn bảo hộ bản quyền hoặc được chủ sở hữu hiến tặng cho công chúng; bất kỳ ai cũng có thể sử dụng tự do mà không vi phạm bản quyền.',
  },
  {
    obj: 3,
    unit: 13,
    type: 'single',
    imageUrl: '/assets/ic3-images/u13_creative_commons.png',
    imageAlt: 'Biểu tượng hai chữ C trong vòng tròn Creative Commons',
    imageCaption: 'Biểu tượng hệ thống giấy phép Creative Commons (Bài 13)',
    question:
      'Giấy phép mang biểu tượng trong hình (Creative Commons) khác với Public Domain ở điểm cốt lõi nào?',
    options: [
      'Tác giả vẫn giữ quyền sở hữu bản quyền gốc và chỉ cho phép cộng đồng chia sẻ/sử dụng theo các điều kiện cụ thể (như bắt buộc ghi công tác giả)',
      'Giấy phép Creative Commons chỉ áp dụng cho phần mềm trả phí thương mại',
      'Creative Commons cho phép người khác nhận tác phẩm đó là do mình sáng tác mà không cần ghi nguồn',
      'Creative Commons chỉ có hiệu lực trong vòng 1 năm kể từ ngày đăng tải',
    ],
    answer: 0,
    explanation:
      'Creative Commons (CC) là tổ chức phi lợi nhuận cung cấp bộ giấy phép chuẩn giúp tác giả chia sẻ rộng rãi tác phẩm sáng tạo nhưng vẫn giữ bản quyền gốc và yêu cầu người dùng tuân thủ điều kiện đi kèm (như ghi công tác giả — Attribution).',
  },

  // ==================== OBJ 4: CONTENT CREATION — WORD & POWERPOINT (12 câu — Units 24-33) ====================
  {
    obj: 4,
    unit: 24,
    type: 'single',
    imageUrl: '/assets/ic3-images/u24_word_screentip.png',
    imageAlt: 'Ảnh chụp thanh Ribbon Word hiển thị hộp chú thích Align Left (Ctrl+L) khi di chuột',
    imageCaption: 'Hộp gợi ý nhanh xuất hiện khi di chuột vào nút lệnh trên Ribbon (Bài 24)',
    question:
      'Trong giao diện Microsoft Word như hình minh họa, khung mô tả ngắn kèm phím tắt (`Align Left (Ctrl+L)`) tự động hiện ra khi di chuột dừng trên một nút lệnh được gọi là gì?',
    options: ['ScreenTip', 'Backstage View', 'Navigation Pane', 'Breadcrumb'],
    answer: 0,
    explanation:
      'ScreenTip là hộp chú thích nhỏ xuất hiện khi bạn đặt con trỏ chuột lên một nút lệnh trên thanh Ribbon, hiển thị tên lệnh, phím tắt tương ứng và mô tả ngắn về công dụng của nút đó.',
  },
  {
    obj: 4,
    unit: 24,
    type: 'single',
    imageUrl: '/assets/ic3-images/u24_word_dialog_launcher.png',
    imageAlt: 'Ảnh chụp nhóm lệnh Font có mũi tên đỏ chỉ vào nút góc dưới phải mở hộp thoại Font chi tiết',
    imageCaption: 'Nút khởi chạy hộp thoại ở góc dưới bên phải nhóm lệnh Font (Bài 24)',
    question:
      'Biểu tượng mũi tên nhỏ ở góc dưới bên phải nhóm lệnh Font (được mũi tên đỏ chỉ vào trong hình) có tên gọi là gì và thực hiện tác vụ nào?',
    options: [
      'Dialog Box Launcher — mở hộp thoại mở rộng chứa đầy đủ các tùy chọn định dạng nâng cao của nhóm Font',
      'Clear All Formatting — xóa sạch toàn bộ định dạng chữ đang chọn',
      'Quick Access Toolbar — ghim nhóm lệnh lên thanh tiêu đề cửa sổ',
      'Format Painter — sao chép định dạng sang đoạn văn khác',
    ],
    answer: 0,
    explanation:
      'Nút Dialog Box Launcher ở góc dưới bên phải các nhóm lệnh trên Ribbon dùng để mở hộp thoại (Dialog Box) chứa thêm nhiều tùy chọn chuyên sâu không hiển thị hết trực tiếp trên thanh Ribbon (ví dụ: Small caps, Double strikethrough, Advanced spacing).',
  },
  {
    obj: 4,
    unit: 24,
    type: 'single',
    imageUrl: '/assets/ic3-images/u24_word_save_as_types.png',
    imageAlt: 'Danh sách thả xuống Save as type trong Microsoft Word với các định dạng docx, doc, pdf, rtf, txt',
    imageCaption: 'Các định dạng lưu tệp trong hộp thoại Save As của Word (Bài 24)',
    question:
      'Quan sát danh sách định dạng tệp trong hộp thoại Save As của Word như hình. Nếu bạn cần gửi bản báo cáo hoàn chỉnh để người nhận xem nguyên vẹn bố cục, phông chữ trên mọi hệ điều hành mà không cần cài Microsoft Word, bạn nên chọn định dạng nào?',
    options: [
      'Plain Text (*.txt)',
      'PDF (*.pdf)',
      'Word Template (*.dotx)',
      'Web Page (*.htm)',
    ],
    answer: 1,
    explanation:
      'Định dạng PDF (*.pdf — Portable Document Format) giữ nguyên vẹn bố cục trang, phông chữ và hình ảnh trên mọi thiết bị và hệ điều hành, đồng thời hạn chế việc bị xô lệch hay chỉnh sửa ngoài ý muốn. Còn *.txt sẽ xóa sạch toàn bộ định dạng và hình ảnh.',
  },
  {
    obj: 4,
    unit: 25,
    type: 'single',
    imageUrl: '/assets/ic3-images/u25_word_find_replace.png',
    imageAlt: 'Hộp thoại Find and Replace trong Word với Find what: IIG và Replace with: IIG Việt Nam',
    imageCaption: 'Hộp thoại Tìm kiếm và Thay thế (Ctrl + H) trong Microsoft Word (Bài 25)',
    question:
      'Quan sát hộp thoại Find and Replace trong hình (`Find what: IIG`, `Replace with: IIG Việt Nam`). Nếu bạn muốn đổi toàn bộ từ "IIG" xuất hiện trong một tài liệu dài 30 trang thành "IIG Việt Nam" chỉ với một cú nhấp chuột, bạn chọn nút nào?',
    options: ['Find Next', 'Replace', 'Replace All', 'Cancel'],
    answer: 2,
    explanation:
      'Nút "Replace All" tự động thay thế đồng loạt tất cả các vị trí khớp với cụm từ trong ô "Find what" trên toàn văn bản. Nút "Replace" chỉ thay thế từng vị trí một, còn "Find Next" bỏ qua vị trí hiện tại để nhảy tới kết quả kế tiếp.',
  },
  {
    obj: 4,
    unit: 26,
    type: 'single',
    imageUrl: '/assets/ic3-images/u26_word_mini_toolbar.png',
    imageAlt: 'Thanh công cụ nhỏ nổi lên ngay phía trên từ professionally đang được bôi đen trong Word',
    imageCaption: 'Thanh định dạng nhanh xuất hiện khi chọn văn bản trong Word (Bài 26)',
    question:
      'Thanh công cụ định dạng thu gọn (chứa phông chữ, cỡ chữ, in đậm, in nghiêng, màu nền...) tự động xuất hiện ngay phía trên cụm từ vừa được chọn như trong hình có tên gọi là gì?',
    options: [
      'Mini Toolbar',
      'Status Bar (Thanh trạng thái)',
      'Formula Bar (Thanh công thức)',
      'Title Bar (Thanh tiêu đề)',
    ],
    answer: 0,
    explanation:
      'Mini Toolbar tự động hiện ra ngay gần vị trí con trỏ khi bạn bôi đen văn bản hoặc nhấp chuột phải, giúp truy cập nhanh các lệnh định dạng phổ biến mà không cần di chuột lên tận thanh Ribbon.',
  },
  {
    obj: 4,
    unit: 27,
    type: 'multiple',
    selectCount: 2,
    imageUrl: '/assets/ic3-images/u27_word_print_backstage.png',
    imageAlt: 'Màn hình Print trong Backstage View của Word có chú thích Copies, Printer và Custom Print Pages',
    imageCaption: 'Giao diện thiết lập in ấn (File -> Print / Ctrl+P) trong Word (Bài 27)',
    question:
      'Quan sát màn hình thiết lập in (Print) trong chế độ Backstage View của Word như hình. Hãy chọn 2 thao tác ĐÚNG mà bạn có thể thực hiện ngay tại màn hình này:',
    options: [
      'Thay đổi số lượng bản in cần xuất ra ở ô Copies và chọn đúng máy in đích ở mục Printer',
      'Chỉ định in riêng các trang mong muốn (ví dụ trang 1 và trang 2) ở mục Settings -> Pages',
      'Chỉnh sửa trực tiếp nội dung chính tả của đoạn văn bản ngay trên bản xem trước bên phải',
      'Chèn thêm bảng biểu và đổi mật khẩu tài liệu ngay trong hộp Copies',
    ],
    answer: [0, 1],
    explanation:
      'Trong màn hình File -> Print của Word, người dùng có thể chọn số bản sao (Copies), chọn máy in (Printer), thiết lập phạm vi trang in tùy chỉnh (Custom Print -> Pages: 1,2), hướng giấy, lề giấy và xem trước bản in (Print Preview), nhưng không chỉnh sửa trực tiếp nội dung văn bản tại vùng xem trước.',
  },
  {
    obj: 4,
    unit: 28,
    type: 'single',
    imageUrl: '/assets/ic3-images/u28_word_styles_gallery.png',
    imageAlt: 'Danh sách Quick Styles Gallery trong Word gồm Normal, Heading 1, Title cùng lệnh Clear Formatting',
    imageCaption: 'Thư viện Styles và tùy chọn quản lý kiểu định dạng trong Word (Bài 28)',
    question:
      'Quan sát thư viện Styles trong hình. Khi bạn muốn xóa toàn bộ định dạng Style đã áp dụng trên đoạn văn bản đang chọn để đưa nó trở về kiểu mặc định "Normal", bạn chọn lệnh nào ở phần dưới danh sách?',
    options: ['Create a Style', 'Clear Formatting', 'Apply Styles...', 'Heading 1'],
    answer: 1,
    explanation:
      'Lệnh "Clear Formatting" (Xóa định dạng) trong thư viện Styles gỡ bỏ toàn bộ định dạng kiểu đã áp dụng trên vùng văn bản được chọn và khôi phục về Style mặc định Normal.',
  },
  {
    obj: 4,
    unit: 29,
    type: 'single',
    imageUrl: '/assets/ic3-images/u29_ppt_slide_size.png',
    imageAlt: 'Hộp thoại Slide Size trong PowerPoint hiển thị Widescreen 13.333 x 7.5 inches và tùy chọn Orientation',
    imageCaption: 'Hộp thoại tùy chỉnh kích thước và hướng trang chiếu PowerPoint (Bài 29–30)',
    question:
      'Quan sát hộp thoại Slide Size trong Microsoft PowerPoint như hình minh họa. Kích thước mặc định của chế độ màn hình rộng (Widescreen 16:9) và hướng hiển thị trang chiếu (Slides Orientation) đang được thiết lập là gì?',
    options: [
      'Rộng 13.333 in × Cao 7.5 in, hướng ngang (Landscape)',
      'Rộng 7.5 in × Cao 13.333 in, hướng dọc (Portrait)',
      'Rộng 10 in × Cao 7.5 in, tỷ lệ chuẩn 4:3',
      'Rộng 8.5 in × Cao 11 in, khổ giấy A4 dọc',
    ],
    answer: 0,
    explanation:
      'Trong hộp thoại Slide Size (Design -> Slide Size -> Custom Slide Size), chuẩn Widescreen (16:9) mặc định của PowerPoint có chiều rộng 13.333 inch, chiều cao 7.5 inch và hướng trang chiếu (Slides) là ngang (Landscape), trong khi Notes/Handouts mặc định để dọc (Portrait).',
  },
  {
    obj: 4,
    unit: 30,
    type: 'single',
    imageUrl: '/assets/ic3-images/u30_ppt_zoom_dialog.png',
    imageAlt: 'Hộp thoại Zoom của PowerPoint với các mức 400%, 200%, 100%, 66%, 50%, 33% và tùy chọn Fit',
    imageCaption: 'Hộp thoại điều chỉnh tỷ lệ thu phóng (Zoom) trong PowerPoint (Bài 30)',
    question:
      'Quan sát hộp thoại Zoom trong PowerPoint như hình. Tùy chọn "Fit" đang được chọn có tác dụng gì đối với trang chiếu hiện tại?',
    options: [
      'Tự động phóng to cố định trang chiếu lên mức 400%',
      'Tự động điều chỉnh tỷ lệ thu phóng sao cho toàn bộ trang chiếu hiển thị vừa khít trong khung làm việc hiện có',
      'Thay đổi kích thước khổ giấy in ra máy in thành 67%',
      'Thu nhỏ toàn bộ cỡ chữ trên slide xuống còn 67%',
    ],
    answer: 1,
    explanation:
      'Tùy chọn "Fit" trong hộp thoại Zoom (View -> Zoom) tự động tính toán tỷ lệ hiển thị phù hợp nhất (ví dụ 67% trên màn hình minh họa) để toàn bộ slide nằm gọn trong cửa sổ soạn thảo mà không làm thay đổi kích thước thật hay cỡ chữ của slide.',
  },
  {
    obj: 4,
    unit: 31,
    type: 'single',
    imageUrl: '/assets/ic3-images/u31_ppt_placeholder_dashed.png',
    imageAlt: 'Khung giữ chỗ Placeholder trong PowerPoint có đường viền nét đứt và các chấm tròn điều chỉnh kích thước',
    imageCaption: 'Trạng thái đường viền nét đứt của khung giữ chỗ Placeholder (Bài 31)',
    question:
      'Quan sát khung Placeholder trong PowerPoint đang hiển thị đường viền NÉT ĐỨT (dashed border) như hình. Để chuyển khung này sang chế độ Chọn đối tượng (Select mode — đường viền nét liền) nhằm di chuyển hoặc nhấn phím Delete để xóa cả khung, bạn thao tác thế nào?',
    options: [
      'Nhấp chuột trực tiếp vào đường viền nét đứt bên ngoài khung Placeholder (hoặc nhấn phím Esc)',
      'Nhấp đúp chuột vào giữa chữ bên trong khung',
      'Nhấn tổ hợp phím Ctrl + M để chèn slide mới',
      'Kéo thanh chia Split Bar sang bên trái',
    ],
    answer: 0,
    explanation:
      'Trong PowerPoint, khung Placeholder viền nét đứt biểu thị chế độ Chỉnh sửa văn bản (Edit mode). Khi nhấp vào chính đường viền đó (hoặc nhấn Esc), viền chuyển thành nét liền (Select mode), cho phép định dạng đồng loạt toàn khung, di chuyển hoặc xóa cả khung Placeholder.',
  },
  {
    obj: 4,
    unit: 31,
    type: 'single',
    imageUrl: '/assets/ic3-images/u31_ppt_crop_handles.png',
    imageAlt: 'Hình ảnh trong PowerPoint được bao quanh bởi các thanh móc màu đen đậm ở 4 góc và 4 cạnh',
    imageCaption: 'Các tay cầm màu đen bao quanh ảnh trên thẻ Picture Format (Bài 31)',
    question:
      'Các thanh góc và cạnh màu đen đậm bao quanh bức ảnh trong PowerPoint như hình minh họa xuất hiện khi bạn kích hoạt công cụ nào trên thẻ Picture Format?',
    options: [
      'Crop (Cắt bớt phần thừa xung quanh hình ảnh)',
      'Rotate (Xoay hình ảnh theo góc nghiêng)',
      'Send Backward (Đưa hình ảnh ra lớp phía sau)',
      'Remove Background (Xóa nền tự động)',
    ],
    answer: 0,
    explanation:
      'Khi chọn Picture Format -> nhóm Size -> Crop, các tay cầm cắt màu đen đậm sẽ xuất hiện ở 4 góc và 4 cạnh ảnh. Kéo các thanh màu đen này vào trong giúp cắt gọn phần không mong muốn của bức ảnh rồi nhấn Crop lần nữa (hoặc Esc) để hoàn tất.',
  },
  {
    obj: 4,
    unit: 33,
    type: 'single',
    imageUrl: '/assets/ic3-images/u33_ppt_print_handouts.png',
    imageAlt: 'Bảng tùy chọn Print Layout và Handouts trong PowerPoint (Full Page Slides, Notes Pages, Outline, 1/2/3/4/6/9 Slides)',
    imageCaption: 'Các bố cục in ấn Print Layout và Handouts trong PowerPoint (Bài 33)',
    question:
      'Quan sát bảng tùy chọn bố cục in (Print Layout / Handouts) của PowerPoint trong hình. Nếu giáo viên muốn in tài liệu phát tay cho học viên gồm nhiều slide trên mỗi trang giấy VÀ có sẵn các dòng kẻ ngang bên cạnh mỗi slide để học viên ghi chép, cần chọn bố cục nào?',
    options: [
      'Full Page Slides',
      'Handouts -> 3 Slides',
      'Handouts -> 6 Slides Horizontal',
      'Outline',
    ],
    answer: 1,
    explanation:
      'Quan sát biểu tượng "3 Slides" trong nhóm Handouts: đây là bố cục phát tay duy nhất trong PowerPoint đặt 3 ảnh thu nhỏ slide bên trái và tự động kẻ sẵn các dòng ngang ở bên phải để người nghe ghi chú trực tiếp trong buổi thuyết trình.',
  },

  // ==================== OBJ 5: COMMUNICATION (4 câu — Units 16-18) ====================
  {
    obj: 5,
    unit: 16,
    type: 'matching',
    imageUrl: '/assets/ic3-images/u16_social_networks.png',
    imageAlt: 'Bảng giới thiệu biểu tượng và mô tả các mạng xã hội phổ biến: Facebook, LinkedIn, Twitter, Instagram, Snapchat, YouTube, TikTok',
    imageCaption: 'Các nền tảng mạng truyền thông xã hội phổ biến hiện nay (Bài 16)',
    question:
      'Dựa trên kiến thức về các mạng truyền thông xã hội minh họa trong hình, hãy ghép mỗi nền tảng với đặc trưng nổi bật nhất của nó:',
    left: ['LinkedIn', 'Snapchat', 'YouTube', 'X (Twitter)'],
    right: [
      'Mạng xã hội chia sẻ video cho phép tải lên, xem, bình luận và đăng ký kênh',
      'Mạng xã hội nghề nghiệp giúp đăng hồ sơ năng lực, kết nối chuyên gia và tìm việc làm',
      'Ứng dụng di động gửi ảnh/video ngắn ("Snaps") tự động biến mất sau một thời gian ngắn',
      'Nền tảng tiểu blog cho phép đăng tải các bản tin ngắn (Tweets) cập nhật nhanh',
    ],
    answer: [1, 2, 0, 3],
    explanation:
      'Mỗi mạng xã hội có thế mạnh riêng: LinkedIn chuyên về nghề nghiệp và tuyển dụng; Snapchat nổi bật với ảnh/video tự hủy ("Snaps"); YouTube chuyên lưu trữ và chia sẻ video; X (Twitter) tập trung vào tin ngắn nhanh (Tweets).',
  },
  {
    obj: 5,
    unit: 18,
    type: 'single',
    imageUrl: '/assets/ic3-images/u18_email_reply_bar.png',
    imageAlt: 'Ba nút phản hồi email: Reply, Reply to all và Forward',
    imageCaption: 'Ba tùy chọn phản hồi thư điện tử phổ biến (Bài 18)',
    question:
      'Bạn nhận được một email thông báo chung từ giáo viên gửi cho cả lớp (có 35 bạn cùng nằm trong danh sách To/Cc). Nếu bạn chỉ muốn hỏi riêng giáo viên về điểm số cá nhân của mình mà không làm phiền 34 bạn còn lại, bạn cần nhấn nút nào trong hình?',
    options: [
      'Reply (Chỉ trả lời riêng cho người gửi email)',
      'Reply to all (Trả lời cho người gửi và toàn bộ danh sách To/Cc)',
      'Forward (Chuyển tiếp nội dung email cho một địa chỉ mới)',
      'Bất kỳ nút nào trong 3 nút trên đều chỉ gửi cho giáo viên',
    ],
    answer: 0,
    explanation:
      'Nút "Reply" chỉ gửi thư phản hồi tới đúng địa chỉ người gửi ban đầu. "Reply to all" sẽ gửi thư tới tất cả mọi người trong mục To và Cc (dễ gây phiền nhiễu hoặc lộ thông tin riêng tư). "Forward" dùng để chuyển tiếp email cho người khác chưa có trong chuỗi thư.',
  },
  {
    obj: 5,
    unit: 18,
    type: 'single',
    imageUrl: '/assets/ic3-images/u18_email_compose.png',
    imageAlt: 'Cửa sổ soạn thư điện tử mới (New Message) gồm các trường To, Cc, Bcc và Subject',
    imageCaption: 'Cấu trúc cửa sổ soạn thư điện tử New Message (Bài 18)',
    question:
      'Quan sát cửa sổ soạn email mới trong hình. Khi gửi thư mời họp cho 20 khách hàng từ các công ty khác nhau và bạn KHÔNG muốn các khách hàng nhìn thấy địa chỉ email của nhau, bạn phải nhập danh sách email khách hàng vào trường nào?',
    options: ['To', 'Cc', 'Bcc', 'Subject'],
    answer: 2,
    explanation:
      'Trường Bcc (Blind Carbon Copy — Bản sao ẩn danh) ẩn hoàn toàn địa chỉ email của những người nhận nằm trong trường này đối với tất cả những người nhận khác, giúp bảo vệ quyền riêng tư danh sách email.',
  },
  {
    obj: 5,
    unit: 16,
    type: 'single',
    imageUrl: '/assets/ic3-images/u16_wikipedia_wiki.png',
    imageAlt: 'Ảnh chụp giao diện trang chủ Wikipedia tiếng Việt',
    imageCaption: 'Ví dụ điển hình về một nền tảng Wiki trực tuyến (Bài 16)',
    question:
      'Trang web minh họa trong hình (Wikipedia) là ví dụ tiêu biểu của loại hình trang web truyền thông/tri thức nào và có đặc điểm gì?',
    options: [
      'Wiki — nguồn tài liệu tham khảo mở được phát triển và chỉnh sửa nhờ sự đóng góp cộng tác của cộng đồng',
      'Blog cá nhân — nhật ký trực tuyến chỉ cho phép duy nhất một tác giả viết bài',
      'Email Client — ứng dụng gửi và nhận thư điện tử nội bộ',
      'Intranet — mạng nội bộ riêng biệt chỉ nhân viên một công ty truy cập được',
    ],
    answer: 0,
    explanation:
      'Wiki (tiêu biểu là Wikipedia) là nền tảng tri thức mở cho phép nhiều người dùng trên toàn cầu cùng đóng góp, biên tập và cập nhật nội dung. Vì bất kỳ ai cũng có thể sửa đổi nên khi làm nghiên cứu học thuật cần đối chiếu thêm với nguồn gốc uy tín.',
  },

  // ==================== OBJ 6: COLLABORATION (5 câu — Units 34-35) ====================
  {
    obj: 6,
    unit: 34,
    type: 'single',
    imageUrl: '/assets/ic3-images/u34_realtime_vs_delayed.png',
    imageAlt: 'Bảng so sánh Cộng tác theo thời gian thực (Real-Time) và Cộng tác có độ trễ (Delayed)',
    imageCaption: 'Phân biệt cộng tác đồng bộ và không đồng bộ (Bài 34)',
    question:
      'Dựa vào bảng so sánh hai hình thức cộng tác kỹ thuật số trong hình, cặp hoạt động nào sau đây đều thuộc cộng tác có độ trễ / không đồng bộ (Asynchronous / Delayed Communication)?',
    options: [
      'Họp trực tuyến qua Zoom và trò chuyện trực tiếp Live Chat',
      'Gửi thư điện tử (Email) và trao đổi bài đăng trên Diễn đàn (Forum)',
      'Gọi điện thoại video và cùng chỉnh sửa đồng thời trên Google Docs',
      'Nhắn tin tức thời (Instant Messaging) và gọi thoại trực tiếp',
    ],
    answer: 1,
    explanation:
      'Cộng tác có độ trễ (Asynchronous / Delayed) không yêu cầu các bên có mặt cùng lúc — ví dụ Email, Diễn đàn, bình luận góp ý trên tài liệu. Ngược lại, họp video, Live Chat và nhắn tin tức thời là cộng tác theo thời gian thực (Synchronous / Real-time).',
  },
  {
    obj: 6,
    unit: 34,
    type: 'single',
    imageUrl: '/assets/ic3-images/u34_m365_suite.png',
    imageAlt: 'Bảng giới thiệu bộ công cụ cộng tác Microsoft 365: SharePoint, Office Online, OneDrive for Business, Teams',
    imageCaption: 'Hệ sinh thái công cụ cộng tác trong Microsoft 365 (Bài 34)',
    question:
      'Quan sát bảng bộ công cụ cộng tác Microsoft 365 trong hình. Công cụ nào được thiết kế chuyên biệt để xây dựng cổng thông tin nội bộ (Intranet) giúp lưu trữ, phân quyền và quản lý tập trung tài liệu của cả tổ chức?',
    options: [
      'SharePoint',
      'Microsoft Teams',
      'Office Online',
      'OneDrive cá nhân',
    ],
    answer: 0,
    explanation:
      'SharePoint là nền tảng tạo và quản lý trang Web nội bộ (Intranet) kiêm hệ thống quản lý nội dung (CMS) của Microsoft, giúp các phòng ban tổ chức kho tài liệu, phân quyền truy cập và quản lý phiên bản hiệu quả.',
  },
  {
    obj: 6,
    unit: 34,
    type: 'single',
    imageUrl: '/assets/ic3-images/u34_coauthoring.png',
    imageAlt: 'Sơ đồ hai người dùng cùng truy cập và chỉnh sửa đồng thời trên một tệp văn bản chung',
    imageCaption: 'Minh họa mô hình làm việc chung trên một tài liệu đám mây (Bài 34)',
    question:
      'Sơ đồ minh họa nhiều thành viên từ các máy tính khác nhau cùng mở và chỉnh sửa song song trên cùng một tệp văn bản trực tuyến trong hình mô tả tính năng nào?',
    options: [
      'Đồng tác giả (Co-authoring)',
      'Chế độ chỉ đọc (Read-only Mode)',
      'Sao lưu cục bộ (Local Backup)',
      'Nén tệp tin (File Compression)',
    ],
    answer: 0,
    explanation:
      'Đồng tác giả (Co-authoring) trên Word/Excel/PowerPoint Online hoặc Google Workspace cho phép nhiều người cùng lúc chỉnh sửa một tệp duy nhất từ xa, thấy trực tiếp thay đổi của nhau và tự động lưu phiên bản mới nhất lên đám mây.',
  },
  {
    obj: 6,
    unit: 34,
    type: 'single',
    imageUrl: '/assets/ic3-images/u34_cms_diagram.png',
    imageAlt: 'Sơ đồ hệ thống quản lý nội dung CMS kết nối Website, Administrator, Content, Data, Network, Domain',
    imageCaption: 'Kiến trúc tổng quan Hệ thống quản lý nội dung CMS (Bài 34)',
    question:
      'Quan sát sơ đồ hệ thống CMS (Content Management System) trong hình. Vai trò chính của CMS đối với một tổ chức hoặc trường học là gì?',
    options: [
      'Hỗ trợ nhóm quản trị tạo lập, chỉnh sửa, phân quyền, quản lý phiên bản và xuất bản nội dung số tập trung trên website/mạng nội bộ',
      'Chỉ dùng để diệt virus và ngăn chặn thư rác trong hộp thư đến',
      'Thay thế hoàn toàn hệ điều hành Windows trên máy tính cá nhân',
      'Tăng tốc độ đường truyền cáp quang vật lý của nhà mạng ISP',
    ],
    answer: 0,
    explanation:
      'CMS (Content Management System — ví dụ SharePoint, WordPress) cung cấp nền tảng tập trung để nhiều người dùng cùng tạo, duyệt, phân quyền, quản lý lịch sử phiên bản (Major/Minor version) và xuất bản nội dung số dễ dàng.',
  },
  {
    obj: 6,
    unit: 35,
    type: 'multiple',
    selectCount: 2,
    imageUrl: '/assets/ic3-images/u35_video_netiquette.png',
    imageAlt: 'Bảng minh họa 5 quy tắc ứng xử lịch sự khi họp trực tuyến qua Video (Netiquette)',
    imageCaption: 'Các nghi thức cộng tác trực quan trong cuộc họp Video (Bài 35)',
    question:
      'Quan sát bảng quy tắc ứng xử trong cuộc họp trực tuyến (Video Netiquette) trong hình. Hãy chọn 2 hành vi ĐÚNG chuẩn lịch sự và chuyên nghiệp:',
    options: [
      'Chú ý giao tiếp bằng ánh mắt (nhìn camera), biểu cảm khuôn mặt và giữ giọng điệu lịch sự, rõ ràng khi phát biểu',
      'Tập trung vào cuộc họp, không nói chuyện riêng với người bên ngoài khi đang tham gia họp trực tuyến',
      'Tùy ý tắt đột ngột camera giữa cuộc họp quan trọng để làm việc riêng hoặc rời khỏi chỗ ngồi không báo trước',
      'Liên tục cắt ngang lời người khác và viết TOÀN BỘ CHỮ IN HOA trong khung chat để gây chú ý',
    ],
    answer: [0, 1],
    explanation:
      'Nghi thức họp trực tuyến (Visual Collaboration Netiquette) đề cao sự tôn trọng: giữ giao tiếp ánh mắt, biểu cảm và giọng điệu chuyên nghiệp, tập trung không làm việc riêng hay nói chuyện ngoài lề, không tự ý tắt camera bất lịch sự khi cuộc họp yêu cầu hiện diện.',
  },

  // ==================== OBJ 7: SAFETY AND SECURITY (5 câu — Units 19-23) ====================
  {
    obj: 7,
    unit: 20,
    type: 'single',
    imageUrl: '/assets/ic3-images/u20_antivirus_logos.png',
    imageAlt: 'Tập hợp logo các hãng bảo mật: Bitdefender, AVG, Kaspersky, Symantec, McAfee, Trend Micro, Panda',
    imageCaption: 'Các thương hiệu phần mềm bảo mật máy tính phổ biến (Bài 20–21)',
    question:
      'Nhóm phần mềm có biểu tượng trong hình (Bitdefender, AVG, Kaspersky, McAfee, Trend Micro...) thuộc loại công cụ nào và cần lưu ý gì để phát huy hiệu quả bảo vệ tối đa?',
    options: [
      'Phần mềm diệt virus (Antivirus) — cần cập nhật cơ sở dữ liệu định kỳ thường xuyên để nhận diện các mối đe dọa Malware mới nhất',
      'Phần mềm nén tập tin — chỉ cần cài một lần duy nhất và không bao giờ cần cập nhật',
      'Phần mềm trình chiếu — dùng để tạo hiệu ứng chuyển trang khi thuyết trình',
      'Phần mềm quản trị cơ sở dữ liệu — dùng để lập bảng tính kế toán',
    ],
    answer: 0,
    explanation:
      'Các thương hiệu trong hình là phần mềm diệt virus / chống mã độc (Antivirus / Anti-malware). Vì virus và mã độc mới xuất hiện liên tục mỗi ngày, bạn phải bật cập nhật tự động thường xuyên để bảo vệ thiết bị hiệu quả.',
  },
  {
    obj: 7,
    unit: 21,
    type: 'single',
    imageUrl: '/assets/ic3-images/u21_vpn_lock.jpg',
    imageAlt: 'Hình ảnh ổ khóa kim loại có khắc chữ VPN gắn với sợi xích trên nền mạng dữ liệu xanh',
    imageCaption: 'Biểu tượng công nghệ Mạng riêng ảo VPN bảo vệ đường truyền (Bài 21)',
    question:
      'Công nghệ bảo mật mang ký hiệu ổ khóa "VPN" trong hình hoạt động theo cơ chế nào để bảo vệ người dùng khi bắt buộc phải dùng Wi-Fi công cộng (quán cà phê, sân bay)?',
    options: [
      'Tạo đường hầm mã hóa dữ liệu truyền đi và che giấu địa chỉ IP thực, giúp ngăn kẻ xấu nghe lén thông tin trên mạng công cộng',
      'Tự động tăng tốc độ băng thông mạng lên gấp 10 lần miễn phí',
      'Biến mạng Wi-Fi công cộng thành mạng Ad-hoc không cần mật khẩu',
      'Tự động xóa toàn bộ tập tin trong ổ cứng khi rút dây mạng',
    ],
    answer: 0,
    explanation:
      'VPN (Virtual Private Network — Mạng riêng ảo) mã hóa toàn bộ lưu lượng truy cập giữa thiết bị của bạn và máy chủ VPN, bảo vệ mật khẩu và dữ liệu nhạy cảm khỏi nguy cơ bị đánh cắp khi kết nối Wi-Fi công cộng.',
  },
  {
    obj: 7,
    unit: 21,
    type: 'single',
    imageUrl: '/assets/ic3-images/u21_clear_browser_data.jpg',
    imageAlt: 'Hình ảnh menu xóa dữ liệu duyệt web: Clear History, Clear Cookies và Clear Cache',
    imageCaption: 'Ba nhóm dữ liệu cần xóa khi kết thúc phiên dùng máy tính công cộng (Bài 21–22)',
    question:
      'Khi bạn sử dụng xong máy tính dùng chung ở thư viện hoặc phòng thực hành, việc thực hiện 3 thao tác như trong hình (`Clear History`, `Clear Cookies`, `Clear Cache`) giúp ngăn ngừa rủi ro nào?',
    options: [
      'Ngăn người dùng tiếp theo xem lại lịch sử trang web bạn đã truy cập, tái sử dụng phiên đăng nhập lưu trong Cookie hoặc đọc dữ liệu lưu đệm của bạn',
      'Xóa sạch hệ điều hành Windows để cài đặt lại từ đầu',
      'Ngăn không cho máy tính kết nối được vào mạng Wi-Fi nữa',
      'Gỡ bỏ hoàn toàn trình duyệt Chrome khỏi máy tính',
    ],
    answer: 0,
    explanation:
      'Xóa lịch sử (History), Cookie (nơi lưu phiên đăng nhập và tùy chọn cá nhân) và Bộ nhớ đệm (Cache) sau khi đăng xuất trên máy tính công cộng là thói quen bảo mật thiết yếu giúp bảo vệ tài khoản và quyền riêng tư.',
  },
  {
    obj: 7,
    unit: 22,
    type: 'single',
    imageUrl: '/assets/ic3-images/u22_incognito_icon.png',
    imageAlt: 'Biểu tượng chiếc mũ và cặp kính tròn màu đen trên nền xám (Incognito)',
    imageCaption: 'Biểu tượng chế độ duyệt web riêng tư trên trình duyệt (Bài 22)',
    question:
      'Biểu tượng chiếc mũ và cặp kính trong hình đại diện cho chế độ duyệt web nào (phím tắt Ctrl+Shift+N trên Chrome) và điều gì xảy ra khi bạn đóng cửa sổ đó?',
    options: [
      'Chế độ duyệt ẩn danh (Incognito / InPrivate) — trình duyệt sẽ không lưu lịch sử duyệt web, Cookie, dữ liệu biểu mẫu trên thiết bị sau khi đóng cửa sổ',
      'Chế độ duyệt ẩn danh — giúp bạn hoàn toàn vô hình trước nhà cung cấp dịch vụ Internet (ISP) và tường lửa trường học',
      'Chế độ đọc sách (Reading View) — tự động phóng to cỡ chữ và ẩn quảng cáo',
      'Chế độ bảo vệ (Protected Mode) — khóa bàn phím không cho nhập liệu',
    ],
    answer: 0,
    explanation:
      'Chế độ duyệt web riêng tư (Incognito trên Chrome — Ctrl+Shift+N; InPrivate trên Edge — Ctrl+Shift+P) không lưu lại lịch sử, Cookie và dữ liệu điền biểu mẫu trên máy tính cục bộ sau khi đóng cửa sổ. Lưu ý: chế độ này KHÔNG che giấu hoạt động của bạn khỏi nhà mạng ISP, trường học hay website bạn đăng nhập.',
  },
  {
    obj: 7,
    unit: 23,
    type: 'multiple',
    selectCount: 2,
    imageUrl: '/assets/ic3-images/u23_ergonomic_posture.png',
    imageAlt: 'Sơ đồ tư thế ngồi máy tính chuẩn công thái học (Correct Sitting Posture): mắt cách màn hình 40-75cm, khuỷu tay 90-100 độ, đùi song song sàn, có kê chân',
    imageCaption: 'Sơ đồ tư thế ngồi sử dụng máy tính đúng chuẩn công thái học (Bài 23)',
    question:
      'Quan sát sơ đồ tư thế ngồi làm việc với máy tính đúng chuẩn công thái học (Correct Sitting Posture) trong hình. Hãy chọn 2 nguyên tắc ĐÚNG giúp bảo vệ mắt và phòng chống chấn thương lặp lại (RSI):',
    options: [
      'Đặt cạnh trên màn hình ngang tầm mắt (Screen on eye level), khoảng cách từ mắt đến màn hình trong khoảng 40–75 cm và góc nhìn nghiêng tối đa 20°',
      'Giữ khuỷu tay gập thoải mái khoảng 90–100°, đùi song song với mặt sàn (Thighs parallel to floor) và bàn chân đặt vững trên sàn hoặc bệ kê chân',
      'Cúi gập cổ sát màn hình dưới 20 cm và để cổ tay gập cong tỳ mạnh lên cạnh bàn sắc nhọn',
      'Ngồi liên tục 4–5 giờ không nghỉ ngơi hay thay đổi tư thế để tăng hiệu suất',
    ],
    answer: [0, 1],
    explanation:
      'Theo sơ đồ công thái học (Ergonomics) trong giáo trình: màn hình nên ngang tầm mắt và cách mắt 40–75 cm (góc nhìn không quá 20°), khuỷu tay 90–100° có đệm cổ tay phía trước bàn phím, lưng có tựa đỡ, đùi song song sàn và bàn chân đặt chắc chắn; đồng thời nên đứng dậy vận động nhẹ sau mỗi 1 giờ làm việc.',
  },
];

export const PDF_VISUAL_QUESTIONS: Question[] = RAW_PDF_QUESTIONS.map(
  (item, idx) =>
    ({
      ...item,
      id: `pdf_${idx + 1}`,
      source: 'pdf',
    }) as Question
);
