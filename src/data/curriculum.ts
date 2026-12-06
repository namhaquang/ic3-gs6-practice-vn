import { Objective, Unit } from '../types/ic3';
import { UNIT_FIGURES } from './unitFigures';

export const OBJECTIVES: Objective[] = [
  {
    id: 1,
    code: 'OBJ 1',
    en: 'Technology Basics',
    vi: 'Căn bản về công nghệ',
    weight: 20,
    desc: 'Phần cứng, thiết bị nhập/xuất, các loại máy tính, phần mềm, hệ điều hành, quản lý tệp và mạng máy tính.',
  },
  {
    id: 2,
    code: 'OBJ 2',
    en: 'Digital Citizenship',
    vi: 'Công dân kỷ nguyên số',
    weight: 15,
    desc: 'Danh tính kỹ thuật số, dấu chân số, thông tin nhận dạng cá nhân (PII), hành vi trực tuyến và đạo đức số.',
  },
  {
    id: 3,
    code: 'OBJ 3',
    en: 'Information Management',
    vi: 'Quản lý thông tin',
    weight: 15,
    desc: 'Trình duyệt web, dấu trang, kỹ thuật tìm kiếm và thu hẹp phạm vi, bản quyền, Public Domain và Creative Commons.',
  },
  {
    id: 4,
    code: 'OBJ 4',
    en: 'Content Creation',
    vi: 'Sáng tạo nội dung',
    weight: 15,
    desc: 'Soạn thảo văn bản Microsoft Word, thiết kế bài trình chiếu PowerPoint, trích dẫn nguồn tài liệu và tùy chọn in ấn.',
  },
  {
    id: 5,
    code: 'OBJ 5',
    en: 'Communication',
    vi: 'Truyền thông',
    weight: 10,
    desc: 'Blog, diễn đàn, Wiki, mạng xã hội, chính sách sử dụng chấp nhận được (AUP), Email (To/Cc/Bcc) và hội nghị truyền hình.',
  },
  {
    id: 6,
    code: 'OBJ 6',
    en: 'Collaboration',
    vi: 'Cộng tác',
    weight: 10,
    desc: 'Cộng tác thời gian thực vs có độ trễ, Office 365, SharePoint CMS, đồng tác giả (Co-authoring) và nghi thức Netiquette.',
  },
  {
    id: 7,
    code: 'OBJ 7',
    en: 'Safety and Security',
    vi: 'An toàn và bảo mật',
    weight: 15,
    desc: 'Mật khẩu mạnh, SSO, phần mềm độc hại (Malware), tấn công Social Engineering/Phishing, Cookie, duyệt ẩn danh và sức khỏe RSI.',
  },
];

const RAW_UNITS: Unit[] = [
  {
    id: 1,
    obj: 1,
    title: 'Bài 1: Phần cứng cơ bản của máy tính',
    summary:
      'Phân biệt phần cứng bên trong/bên ngoài, bộ nhớ ROM (Non-Volatile) vs RAM (Volatile), các thiết bị lưu trữ HDD, SSD, Flash, SD Card, Optical Disc và Cloud.',
    keyPoints: [
      'Hardware bên ngoài: Case, Monitor, Keyboard, Mouse, Speaker, Printer.',
      'Hardware bên trong: Mainboard, CPU, Power Supply, RAM, ROM, Card âm thanh/màn hình.',
      'ROM (Read Only Memory): Chỉ đọc, lưu vĩnh viễn chương trình khởi động, không mất dữ liệu khi tắt điện (Non-Volatile).',
      'RAM (Random Access Memory): Truy xuất ngẫu nhiên tạm thời, quyết định tốc độ đa nhiệm, mất dữ liệu khi tắt điện (Volatile).',
      'Lưu trữ: HDD (đĩa từ tính), SSD (chip nhớ Flash tốc độ cao), SD Card, Optical Disc (CD/DVD/Blu-ray), Cloud Storage.',
    ],
  },
  {
    id: 2,
    obj: 1,
    title: 'Bài 2: Các thiết bị nhập xuất cơ bản',
    summary:
      'Nhận diện thiết bị Input, Output, thiết bị lưỡng tính (Touchscreen, Headset), nhóm phím, thao tác chuột và các chuẩn cổng/cáp kết nối.',
    keyPoints: [
      'Thiết bị nhập (Input): Keyboard, Mouse, Touchpad, Stylus, Microphone, Scanner.',
      'Thiết bị xuất (Output): Monitor, Printer, Projector, Speaker.',
      'Vừa nhập vừa xuất: Màn hình cảm ứng (Touchscreen) và Tai nghe kèm mic (Headset).',
      'Phím sửa đổi (Modifier): Windows/Alt/Ctrl (Windows) và Command/Option/Control (Mac).',
      'Cổng & Cáp: VGA/DVI/HDMI (Video); RJ-45 cáp xoắn đôi (LAN); Audio Hồng=Mic, Xanh nhạt=Line In, Xanh chanh=Line Out; USB 2.0 (480Mbps), USB 3.0 (5Gbps), USB 3.1 Gen 2 (10Gbps); Driver giúp HĐH giao tiếp với phần cứng.',
    ],
  },
  {
    id: 3,
    obj: 1,
    title: 'Bài 3: Tìm hiểu các loại máy tính',
    summary:
      'So sánh Desktop PC, All-in-One (iMac), Laptop/Notebook, Chromebook, Tablet, máy tính 2-in-1 và Smartphone.',
    keyPoints: [
      'Desktop PC & All-in-One: Hiệu năng mạnh nhất, dễ nâng cấp sửa chữa nhưng không có tính di động.',
      'Laptop/Notebook: Tích hợp màn hình, bàn phím, touchpad, pin sạc; gọn nhẹ nhưng khó nâng cấp.',
      'Chromebook: Chạy Chrome OS, tối ưu cho ứng dụng đám mây (Cloud), giá rẻ, tiết kiệm pin.',
      'Tablet & 2-in-1: Màn hình cảm ứng; 2-in-1 có thể gập/tháo rời để dùng như cả Laptop và Tablet.',
      'Smartphone: Tích hợp nghe gọi, cảm ứng, camera, GPS và hệ điều hành di động tùy biến cao.',
    ],
  },
  {
    id: 4,
    obj: 1,
    title: 'Bài 4: Tìm hiểu về phần mềm và ứng dụng',
    summary:
      'Phân loại phần mềm hệ thống, phần mềm ứng dụng cài đặt cục bộ vs đám mây, mã nguồn mở vs độc quyền, cửa hàng ứng dụng và thỏa thuận EULA.',
    keyPoints: [
      'Cài đặt cục bộ (Locally-Installed) phụ thuộc HĐH vs Ứng dụng Web (Cloud-Based) chạy trên trình duyệt không phụ thuộc HĐH.',
      'Ứng dụng văn phòng: Word/Pages (văn bản), Excel/Numbers (bảng tính), PowerPoint/Keynote (trình chiếu), Access/MySQL/Oracle (RDBMS).',
      'Cửa hàng ứng dụng: Google Play (Android), App Store (iOS), Windows Store (Windows).',
      'Open-Source (Mã nguồn mở): Miễn phí, được xem/sửa/chia sẻ mã nguồn. Proprietary (Độc quyền): Có bản quyền thương mại, đóng mã nguồn.',
      'EULA (End User License Agreement): Thỏa thuận cấp phép người dùng cuối bắt buộc đồng ý khi cài phần mềm.',
    ],
  },
  {
    id: 5,
    obj: 1,
    title: 'Bài 5: Tìm hiểu về hệ điều hành',
    summary:
      'Khái niệm và 5 nhiệm vụ cốt lõi của Hệ điều hành (OS), phân biệt Version và Edition, các HĐH Desktop và Mobile phổ biến.',
    keyPoints: [
      '5 nhiệm vụ của OS: Quản lý phần cứng; kiểm soát giao tiếp phần cứng; kiểm soát giao tiếp ứng dụng-phần cứng; quản lý tập tin; giao tiếp người dùng.',
      'Version (Phiên bản): Mốc phát triển (Windows 7, Windows 10, Windows 11). Edition (Ấn bản): Gói tính năng (Home, Professional, Enterprise).',
      'Desktop OS: Windows (đóng), macOS (đóng), Linux (mở), UNIX (mở), Chrome OS.',
      'Mobile OS: Android (Google - mã nguồn mở, ~70% thị phần), iOS (Apple - mã nguồn đóng, bảo mật cao).',
    ],
  },
  {
    id: 6,
    obj: 1,
    title: 'Bài 6: Tài khoản đăng nhập và các tác vụ điều hướng',
    summary:
      'Phân biệt tài khoản Administrator và Standard User, điều hướng Start Menu/Taskbar Windows 10 và 5 cử chỉ cảm ứng trên di động.',
    keyPoints: [
      'Administrator Account: Toàn quyền quản trị, cài đặt phần mềm, thay đổi thiết lập hệ thống.',
      'Standard User Account: Quyền hạn chế, chỉ sử dụng ứng dụng có sẵn và thay đổi cài đặt cá nhân.',
      'Taskbar Windows 10: Nằm ở cạnh dưới mặc định, hiển thị ứng dụng đang mở và khay hệ thống, có thể di chuyển sang các cạnh khác.',
      '5 cử chỉ di động: Tap (Nhấn), Touch and Hold (Chạm giữ), Swipe and Slide (Vuốt/trượt), Drag and Drop (Kéo thả), Pinch and Spread (Chụm/xòe thu phóng).',
    ],
  },
  {
    id: 7,
    obj: 1,
    title: 'Bài 7: Quản lí tập tin và sao lưu dự phòng',
    summary:
      'Cấu trúc tập tin và thư mục, quy tắc đặt tên chuẩn (255 ký tự, 9 ký tự cấm) và 3 phương pháp sao lưu dự phòng dữ liệu.',
    keyPoints: [
      'File: <Tên tập tin>.<phần mở rộng> (VD: Bai_tap.docx). Folder: Không có phần mở rộng, dùng để chứa và phân cấp tập tin.',
      'Quy tắc đặt tên: Tối đa 255 ký tự; KHÔNG chứa 9 ký tự đặc biệt: \\ / : * ? " < > |',
      '3 cách sao lưu (Backup): Sao chép lên Cloud (OneDrive, Google Drive); dùng File History trong Windows 10; dùng Windows Backup and Restore.',
    ],
  },
  {
    id: 8,
    obj: 1,
    title: 'Bài 8: Tìm hiểu về mạng và cơ sở hạ tầng',
    summary:
      'Khái niệm mạng máy tính, Internet, cơ sở hạ tầng mạng, phân biệt Streaming và Downloading, vai trò của ISP và Card mạng NIC.',
    keyPoints: [
      'Cơ sở hạ tầng mạng: Cấu trúc vật lý & phần cứng truyền dữ liệu (cáp quang, vệ tinh, máy chủ, router, switch).',
      'Streaming (Truyền phát): Xem/nghe trực tiếp theo dòng dữ liệu mà không cần tải toàn bộ tệp về máy. Downloading: Tải toàn bộ tệp về thiết bị.',
      'ISP (Internet Service Provider): Nhà cung cấp dịch vụ Internet.',
      'NIC (Network Interface Card): Card giao diện mạng giúp máy tính kết nối mạng LAN/Ethernet (tốc độ 10Mbps, 100Mbps, 1Gbps).',
    ],
  },
  {
    id: 9,
    obj: 1,
    title: 'Bài 9: Tìm hiểu kết nối mạng không dây',
    summary:
      'Chế độ Wi-Fi Ad-hoc vs Infrastructure, băng tần 2.4GHz & 5GHz, ghép nối Bluetooth và 6 bước xử lý sự cố kết nối mạng.',
    keyPoints: [
      'Infrastructure Mode: Kết nối an toàn qua Router/Access Point. Ad-hoc Mode: Kết nối trực tiếp giữa các thiết bị, rất KHÔNG an toàn.',
      'Băng tần Wi-Fi: 2.4GHz (phủ xa, xuyên tường tốt) và 5GHz (tốc độ cao, ít nhiễu). Sàn/tường bê tông làm suy yếu tín hiệu.',
      'Bluetooth: Kết nối tầm ngắn với phụ kiện (tai nghe, chuột), bắt buộc ghép nối (Paired) trước khi dùng.',
      '6 bước khắc phục sự cố mạng: 1. Kiểm tra phần cứng -> 2. Dùng lệnh ipconfig -> 3. Dùng ping/tracert -> 4. Kiểm tra DNS -> 5. Liên hệ ISP -> 6. Quét Virus/Malware.',
    ],
  },
  {
    id: 10,
    obj: 3,
    title: 'Bài 10: Làm quen với trình duyệt Web',
    summary:
      'Chức năng trình duyệt Web, thanh địa chỉ URL, thành phần thanh cuộn, thao tác thẻ (Tab) và đặc điểm siêu liên kết (Hyperlink).',
    keyPoints: [
      'Trình duyệt Web: Phần mềm lấy và hiển thị tài nguyên từ World Wide Web thông qua địa chỉ URL.',
      'Thanh cuộn (Scrollbar): Gồm Nút mũi tên ở hai đầu, Hộp cuộn (Scroll Box) và Vùng cuộn.',
      '4 cách mở Tab mới: Bấm dấu (+), nhấn tổ hợp Ctrl + T, chuột phải vào thẻ chọn New Tab, hoặc vào Menu Settings -> New Tab.',
      'Siêu liên kết (Hyperlink): Con trỏ biến thành hình bàn tay trỏ khi di chuột qua; liên kết đã truy cập thường đổi sang màu khác.',
    ],
  },
  {
    id: 11,
    obj: 3,
    title: 'Bài 11: Các trình duyệt Web phổ biến và quản lí Bookmark',
    summary:
      'Các trình duyệt phổ biến, nút điều hướng Back/Forward/Refresh, phân biệt Bookmark (Chrome) và Favorite (Edge).',
    keyPoints: [
      'Trình duyệt phổ biến: Google Chrome, Microsoft Edge, Mozilla Firefox, Apple Safari, Opera.',
      'Nút điều hướng: Back (quay lại trang trước), Forward (tiến tới trang sau), Refresh (tải lại trang).',
      'Dấu trang: Gọi là Bookmark trên Chrome (biểu tượng ngôi sao) và Favorite trên Edge (ngôi sao kèm dấu +). Quản lý qua Bookmark Manager.',
    ],
  },
  {
    id: 12,
    obj: 3,
    title: 'Bài 12: Tìm kiếm thông tin và thu hẹp phạm vi tìm kiếm',
    summary:
      'Phân biệt ô tìm kiếm nội bộ Website với Search Engine, 3 nhiệm vụ của công cụ tìm kiếm và kỹ thuật dùng từ khóa (Keyword).',
    keyPoints: [
      'Trường tìm kiếm trên Website chỉ tìm nội dung trong trang web đó; Search Engine (Google, Bing, Yahoo) tìm trên toàn Internet.',
      '3 nhiệm vụ của Search Engine: 1. Thu thập (Crawling) -> 2. Tổ chức/Lập chỉ mục (Indexing) -> 3. Liệt kê kết quả (Ranking/Listing).',
      'Thu hẹp phạm vi tìm kiếm: Dùng từ khóa (Keyword) cụ thể, dấu ngoặc kép "..." để tìm cụm từ chính xác nhằm giảm kết quả dư thừa.',
    ],
  },
  {
    id: 13,
    obj: 3,
    title: 'Bài 13: Tài sản công cộng và giấy phép Creative Commons',
    summary:
      'Phòng tránh đạo văn, điều kiện tác phẩm thuộc Public Domain và cơ chế hoạt động của giấy phép Creative Commons (CC).',
    keyPoints: [
      'Public Domain (Tài sản công cộng): Tác phẩm hết hạn bản quyền (trước năm 1924 hoặc sau 70 năm kể từ khi tác giả cuối cùng qua đời) hoặc tác giả từ bỏ quyền -> dùng tự do không cần xin phép.',
      'Creative Commons (CC): Tổ chức phi lợi nhuận cung cấp giấy phép miễn phí giúp tác giả chia sẻ tác phẩm trong khi vẫn giữ bản quyền và được ghi công (VD: CC-BY yêu cầu ghi nhận tác giả).',
    ],
  },
  {
    id: 14,
    obj: 2,
    title: 'Bài 14: Danh tính kĩ thuật số',
    summary:
      'Khái niệm Digital Identity, Digital Footprint, thông tin nhận dạng cá nhân nhạy cảm (PII) và xây dựng thương hiệu cá nhân tích cực.',
    keyPoints: [
      'Digital Identity (Danh tính số): Tập hợp toàn bộ dữ liệu trực tuyến về một người (hồ sơ, bài đăng, ảnh, lượt thích).',
      'Digital Footprint (Dấu chân số): Bản ghi vĩnh viễn mọi hoạt động trực tuyến; "Trực tuyến là mãi mãi" vì người khác có thể lưu và chia sẻ lại.',
      'PII (Personally Identifiable Information): Họ tên, ngày sinh, SĐT, địa chỉ nhà, CCCD/hộ chiếu, thẻ tín dụng, sinh trắc học -> tuyệt đối bảo mật.',
    ],
  },
  {
    id: 15,
    obj: 2,
    title: 'Bài 15: Các hành vi trực tuyến',
    summary:
      'Tính ẩn danh (Incognito/Alias), các hành vi tiêu cực (Flaming, Spam, Cyberbullying) và bộ 5 tiêu chí đánh giá nguồn tin AAOCC.',
    keyPoints: [
      'Hành vi không phù hợp: Flaming (công kích/chửi bới), Spam (thư rác), bắt nạt trực tuyến, chia sẻ PII người khác, đạo văn.',
      'Bộ tiêu chí AAOCC đánh giá thông tin: Accuracy (Độ chính xác), Authenticity (Tính xác thực), Objectivity (Tính khách quan), Currency (Tính cập nhật), Coverage (Mức độ phù hợp).',
      'Dấu hiệu nguồn tin đáng tin cậy: Tên miền .gov/.edu, có trích dẫn hợp lệ, tác giả có chuyên môn, không sai chính tả và không chứa quảng cáo dày đặc.',
    ],
  },
  {
    id: 16,
    obj: 5,
    title: 'Bài 16: Một số mạng truyền thông xã hội phổ biến',
    summary:
      'Đặc điểm phân biệt Blog, Forum (Diễn đàn), Wiki và các mạng xã hội (Facebook, LinkedIn, Twitter, Instagram, Snapchat, YouTube, TikTok).',
    keyPoints: [
      'Blog (Blogger, WordPress): Nhật ký trực tuyến cá nhân/nhóm. Forum (Reddit, Quora): Thảo luận hỏi đáp theo chủ đề (Topic). Wiki (Wikipedia): Bách khoa mở do cộng đồng cùng biên tập.',
      'LinkedIn: Mạng xã hội nghề nghiệp, hồ sơ kỹ năng và tìm việc làm. Snapchat: Tin nhắn/ảnh/video ("Snaps") tự biến mất sau khi xem. Twitter: Đăng tin ngắn gọi là "Tweets".',
    ],
  },
  {
    id: 17,
    obj: 5,
    title: 'Bài 17: Nguyên tắc và chính sách khi tham gia mạng xã hội',
    summary:
      'Chính sách sử dụng chấp nhận được AUP (Acceptable Use Policy) và các quy định pháp luật, an toàn trên không gian mạng.',
    keyPoints: [
      'AUP (Acceptable Use Policy): Tài liệu quy định các quy tắc ràng buộc người dùng phải tuân thủ khi sử dụng mạng của trường học, doanh nghiệp hoặc ISP.',
      'Vi phạm AUP (như phát tán thư rác, phá hoại bảo mật, vi phạm bản quyền) có thể dẫn đến khóa/xóa tài khoản hoặc xử lý pháp luật.',
    ],
  },
  {
    id: 18,
    obj: 5,
    title: 'Bài 18: Tương tác trên môi trường kĩ thuật số',
    summary:
      'Phân biệt các trường Email (To, Cc, Bcc) và nút phản hồi (Reply, Reply All, Forward) cùng 8 nguyên tắc hội nghị truyền hình.',
    keyPoints: [
      'To: Người nhận chính. Cc (Carbon Copy): Người nhận bản sao (mọi người thấy email của nhau). Bcc (Blind Carbon Copy): Người nhận bản sao ẩn danh (người khác không thấy địa chỉ).',
      'Reply: Chỉ trả lời người gửi. Reply All: Trả lời người gửi và tất cả người trong To/Cc. Forward: Chuyển tiếp thư cho người mới.',
      'Hội nghị truyền hình: Đăng nhập trước 10 phút, bật Camera, tắt Mic khi không nói, giơ tay phát biểu, không ăn uống trong lúc họp.',
    ],
  },
  {
    id: 19,
    obj: 7,
    title: 'Bài 19: Sự cần thiết của bảo mật thông tin',
    summary:
      'Nguyên tắc tạo mật khẩu mạnh, cơ chế đăng nhập một lần SSO (Single Sign-On) và 5 quy tắc an toàn khi dùng máy tính công cộng.',
    keyPoints: [
      'Mật khẩu mạnh: Tối thiểu 8 ký tự (15 ký tự rất an toàn), kết hợp chữ HOA, chữ thường, số và ký tự đặc biệt; không dùng thông tin cá nhân hay dùng chung 1 mật khẩu.',
      'SSO (Single Sign-On): Dùng 1 bộ thông tin đăng nhập duy nhất để truy cập nhiều dịch vụ liên kết, tăng tiện lợi và bảo mật.',
      'Máy tính công cộng: Không lưu mật khẩu, đăng xuất ngay sau khi dùng, không lưu tệp lên ổ cứng, xóa Cookie & lịch sử duyệt web.',
    ],
  },
  {
    id: 20,
    obj: 7,
    title: 'Bài 20: Các mối nguy hiểm khi sử dụng công nghệ kĩ thuật số',
    summary:
      'Phân biệt 6 loại phần mềm độc hại (Virus, Worm, Trojan, Spyware, Adware, Ransomware) và kỹ thuật lừa đảo Social Engineering / Phishing.',
    keyPoints: [
      'Virus: Lây nhiễm phá hủy tệp/hệ thống. Worm (Sâu máy tính): Tự nhân bản qua mạng làm nghẽn băng thông. Trojan: Ngụy trang phần mềm hữu ích mở cửa hậu cho tin tặc (không tự nhân bản).',
      'Spyware: Gián điệp thu thập mật khẩu, keylogger. Adware: Tự bật quảng cáo. Ransomware: Mã hóa dữ liệu đòi tiền chuộc.',
      'Social Engineering & Phishing: Tấn công tâm lý giả mạo ngân hàng/tổ chức uy tín qua Email để lừa nạn nhân tiết lộ mật khẩu/thẻ tín dụng.',
    ],
  },
  {
    id: 21,
    obj: 7,
    title: 'Bài 21: Cách phòng chống khi sử dụng công nghệ kĩ thuật số',
    summary:
      'Biện pháp phòng chống Malware, bảo mật kết nối Wi-Fi công cộng bằng VPN, lọc chống lừa đảo SmartScreen và an toàn Smartphone.',
    keyPoints: [
      'Cập nhật Antivirus, dùng Windows Defender, quét mọi tệp tải về và USB trước khi mở.',
      'Khi dùng mạng công cộng: Chọn cấu hình mạng Public, tránh Ad-hoc, sử dụng VPN (Mạng riêng ảo) để mã hóa đường truyền.',
      'Chống Phishing: Kiểm tra kỹ URL trang web trước khi đăng nhập, bật SmartScreen Filter, không bấm link lạ trong email.',
      'Smartphone: Khóa sinh trắc học/mật mã, kiểm soát quyền ứng dụng, tắt Wi-Fi/Bluetooth/GPS khi không dùng.',
    ],
  },
  {
    id: 22,
    obj: 7,
    title: 'Bài 22: Tìm hiểu công nghệ thu thập dữ liệu',
    summary:
      'Cơ chế hoạt động của 3 loại Cookie, thanh điều hướng Breadcrumb, xóa dữ liệu duyệt web và chế độ duyệt ẩn danh (Incognito/InPrivate).',
    keyPoints: [
      '3 loại Cookie: First-party (từ web đang xem), Third-party (từ bên thứ ba để quảng cáo/theo dõi), Session Cookie (tạm thời, tự xóa khi đóng trình duyệt).',
      'Breadcrumb: Chuỗi liên kết phân cấp (VD: Home > Clothes > Men) giúp định vị vị trí hiện tại trên website.',
      'Duyệt riêng tư: Chrome dùng New Incognito Window (Ctrl+Shift+N), Edge dùng New InPrivate Window (Ctrl+Shift+P) -> không lưu lịch sử, cookie, form trên máy.',
    ],
  },
  {
    id: 23,
    obj: 7,
    title: 'Bài 23: Máy tính và sức khỏe',
    summary:
      'Phòng chống bắt nạt trực tuyến (Cyberbullying), quấy rối (Harassment), hội chứng chấn thương lặp lại RSI và bảo vệ thị giác.',
    keyPoints: [
      'Khi bị Cyberbullying/Quấy rối: 1. Chặn tài khoản/SĐT -> 2. Lưu giữ bằng chứng (không chuyển tiếp) -> 3. Báo cho phụ huynh/thầy cô.',
      'Hội chứng RSI (Repetitive Strain Injury): Đau cổ tay, bàn tay, cổ do lặp lại thao tác; phòng ngừa bằng ghế tựa lưng, đệm cổ tay, nghiêng màn hình 10 độ.',
      'Bảo vệ thị giác: Đặt màn hình cách mắt 24–30 inch (61–76 cm), tần số quét tối thiểu 72Hz, đứng dậy nghỉ ngơi vận động sau mỗi 1 giờ.',
    ],
  },
  {
    id: 24,
    obj: 4,
    title: 'Bài 24: Trình soạn thảo văn bản Microsoft Word',
    summary:
      'Giao diện Backstage View, thanh QAT, Ribbon, phân biệt Backspace và Delete, các định dạng lưu tệp (.docx, .pdf, .rtf, .txt) và Protected Mode.',
    keyPoints: [
      'Backstage View (Thẻ File): Tạo Blank Document (Ctrl+N) hoặc Template, lưu (Ctrl+S / Save As), in (Ctrl+P).',
      'QAT (Quick Access Toolbar): Mặc định gồm Save, Undo, Redo. Ribbon gồm các Tab, Group và nút Dialog Box Launcher ở góc dưới phải nhóm.',
      'Xóa ký tự: Backspace xóa bên TRÁI con trỏ; Delete xóa bên PHẢI con trỏ.',
      'Định dạng tệp: .docx (chuẩn Word), .pdf (giữ nguyên bố cục mọi HĐH, chỉ xem), .rtf (giữ định dạng cơ bản), .txt (thuần văn bản). File đính kèm email mở ở chế độ Protected Mode / Read Mode.',
    ],
  },
  {
    id: 25,
    obj: 4,
    title: 'Bài 25: Tìm kiếm và thay thế trong Word',
    summary:
      'Sử dụng công cụ Find (Ctrl+F) với Navigation Pane và Replace (Ctrl+H) để tìm và thay thế hàng loạt cụm từ.',
    keyPoints: [
      'Find (Ctrl+F): Mở khung điều hướng Navigation Pane bên trái, tô sáng màu vàng tất cả các từ khóa tìm thấy.',
      'Replace (Ctrl+H): Gồm ô Find what (từ cần tìm) và Replace with (từ thay thế) cùng các nút Replace (thay 1 từ), Replace All (thay tất cả), Find Next (bỏ qua tới từ tiếp).',
    ],
  },
  {
    id: 26,
    obj: 4,
    title: 'Bài 26: Các thao tác định dạng trong văn bản',
    summary:
      'Phân biệt Bullet và Numbering, các thao tác chọn văn bản nhanh bằng chuột/phím, định dạng ký tự và căn lề đoạn văn.',
    keyPoints: [
      'Bullet (Dấu đầu dòng): Liệt kê các ý ngang hàng không phân thứ tự. Numbering (Đánh số): Liệt kê theo trình tự hoặc mức độ ưu tiên.',
      'Chọn văn bản: Double-click (1 từ), Ctrl + Click (1 câu), Triple-click (1 đoạn), Ctrl + A (toàn bộ), Shift (chọn liên tục), Ctrl (chọn rời rạc).',
      'Định dạng ký tự: Ctrl+B (Đậm), Ctrl+I (Nghiêng), Ctrl+U (Gạch chân), Superscript (chỉ số trên), Subscript (chỉ số dưới). Căn lề: Left, Center, Right, Justify (căn đều 2 biên).',
    ],
  },
  {
    id: 27,
    obj: 4,
    title: 'Bài 27: Làm việc với trang văn bản',
    summary:
      'Thiết lập lề trang (Margins), hướng giấy (Portrait/Landscape), khổ giấy (Size) trên thẻ Layout và thao tác in văn bản.',
    keyPoints: [
      'Thẻ Layout -> nhóm Page Setup: Margins (căn lề trên/dưới/trái/phải & Custom Margins), Orientation (Portrait dọc vs Landscape ngang), Size (Letter, A4...).',
      'In văn bản: File -> Print (Ctrl+P) để chọn máy in, phạm vi trang in và số bản sao (Copies).',
    ],
  },
  {
    id: 28,
    obj: 4,
    title: 'Bài 28: Sử dụng Style trong văn bản',
    summary:
      'Xóa định dạng (Clear All Formatting), áp dụng Quick Styles, Theme và Style Set để đồng bộ thẩm mỹ tài liệu.',
    keyPoints: [
      'Clear All Formatting (nhóm Font trên thẻ Home): Xóa toàn bộ định dạng khỏi văn bản đã chọn, đưa về mặc định.',
      'Theme (Chủ đề): Tập hợp đồng bộ Màu sắc (Theme Colors), Phông chữ (Theme Fonts) và Hiệu ứng đồ họa cho toàn tài liệu.',
      'Style Set: Bộ sưu tập các Style tiêu đề/nội dung giúp văn bản chuyên nghiệp và nhất quán.',
    ],
  },
  {
    id: 29,
    obj: 4,
    title: 'Bài 29: Giới thiệu Microsoft PowerPoint',
    summary:
      'Cấu trúc màn hình làm việc PowerPoint (Slide Thumbnails, Placeholder, Slide Pane, Split Bar) và 6 nguyên tắc thiết kế Slide.',
    keyPoints: [
      'Thành phần màn hình: Slide Thumbnails (ảnh thu nhỏ bên trái), Split Bar (thanh chia điều chỉnh độ rộng), Slide Pane (vùng thiết kế chính), Placeholder (khung giữ chỗ nhập nội dung).',
      '6 nguyên tắc thiết kế Slide: Nhất quán; Đơn giản (3–5 ý chính/slide); Giới hạn chữ (dùng từ khóa); Độ tương phản cao; Font & màu phù hợp; Hình minh họa sắc nét.',
    ],
  },
  {
    id: 30,
    obj: 4,
    title: 'Bài 30: Làm việc với trang chiếu',
    summary:
      'Thay đổi tỷ lệ Slide (4:3 vs 16:9), lưu bài trình chiếu (.pptx, .pdf, .mp4) và 4 chế độ hiển thị (Normal, Slide Sorter, Reading View, Slide Show).',
    keyPoints: [
      'Thẻ Design -> Slide Size: Standard (4:3), Widescreen (16:9) hoặc Custom Slide Size.',
      '4 chế độ xem (Presentation Views): Normal (soạn thảo & ghi chú Notes), Slide Sorter (xem dạng lưới để sắp xếp thứ tự slide), Reading View (xem thử toàn cửa sổ), Slide Show (trình chiếu toàn màn hình).',
    ],
  },
  {
    id: 31,
    obj: 4,
    title: 'Bài 31: Thay đổi bố cục, định dạng và quản lý các trang chiếu',
    summary:
      'Thêm Slide mới (Ctrl+M), đổi Layout, phân biệt viền nét đứt (Edit) và viền liền nét (Select) của Placeholder, thao tác chèn và cắt (Crop) ảnh.',
    keyPoints: [
      'Chèn Slide mới: Home -> New Slide hoặc nhấn Ctrl + M. Đổi bố cục qua Home -> Layout.',
      'Khung Placeholder: Viền NÉT ĐỨT là chế độ chỉnh sửa văn bản bên trong (Edit); viền LIỀN NÉT là chế độ chọn cả khung đối tượng (Select).',
      'Chèn ảnh: Insert -> Pictures -> This Device / Online Pictures. Cắt ảnh: Thẻ Picture Format -> nhóm Size -> Crop.',
    ],
  },
  {
    id: 32,
    obj: 4,
    title: 'Bài 32: Trích dẫn nguồn thông tin và tài liệu tham khảo',
    summary:
      'Công cụ tham chiếu trong Word (References -> Manage Sources), 7 yếu tố trích dẫn chuẩn và nhận diện hành vi đạo văn (Plagiarism).',
    keyPoints: [
      'Thẻ References -> Citations & Bibliography -> Manage Sources: Thêm và quản lý nguồn trích dẫn.',
      'Các yếu tố trích dẫn: Type of Source, Author, Corporate Author, Title, Year, City, Publisher (với nguồn web cần thêm URL và ngày truy cập).',
      'Đạo văn (Plagiarism): Sao chép nguyên văn hoặc diễn đạt lại ý của người khác mà không ghi nguồn trích dẫn.',
    ],
  },
  {
    id: 33,
    obj: 4,
    title: 'Bài 33: In bài trình chiếu',
    summary:
      'Tùy chọn phạm vi in Slide, in 2 mặt (Duplex), phân biệt Collated và Uncollated, chế độ màu in và xuất tập tin PDF.',
    keyPoints: [
      'Phạm vi in: Print All Slides, Print Selection (chỉ slide đang bôi đen), Print Current Slide, Custom Range.',
      'In 2 mặt (Duplex printing): Flip pages on long edge (lật cạnh dài) hoặc short edge (lật cạnh ngắn).',
      'Collated (In theo bộ: 1-2-3, 1-2-3) vs Uncollated (In theo từng trang: 1-1, 2-2, 3-3).',
      'Xuất PDF: Giúp giữ nguyên định dạng, phông chữ trên mọi thiết bị mà không cần cài phần mềm gốc.',
    ],
  },
  {
    id: 34,
    obj: 6,
    title: 'Bài 34: Cộng tác kĩ thuật số',
    summary:
      'So sánh cộng tác thời gian thực (Synchronous/Real-time) và có độ trễ (Asynchronous/Delayed), hệ thống quản lý nội dung SharePoint và đồng tác giả (Co-authoring).',
    keyPoints: [
      'Thời gian thực (Đồng bộ): Video call, Live Chat, cùng chỉnh sửa tài liệu trực tiếp. Có độ trễ (Không đồng bộ): Email, Diễn đàn, Bình luận.',
      'SharePoint CMS: Hệ thống quản lý nội dung tích hợp cho phép lưu trữ phân cấp, phân quyền, quản lý phiên bản chính/phụ (Major/Minor Versions) và thông báo thay đổi.',
      'Co-authoring (Đồng tác giả): Nhiều người cùng sửa 1 tệp Word/Excel/PowerPoint đồng thời từ xa và tự động lưu phiên bản mới nhất.',
    ],
  },
  {
    id: 35,
    obj: 6,
    title: 'Bài 35: Các nghi thức cộng tác',
    summary:
      'Khái niệm nghi thức kỹ thuật số (Netiquette) trong cộng tác bằng văn bản (Written Collaboration) và cộng tác trực quan qua video (Visual Collaboration).',
    keyPoints: [
      'Netiquette (Nghi thức số): Quy tắc ứng xử lịch sự, tôn trọng khi giao tiếp trực tuyến.',
      'Cộng tác văn bản: KHÔNG viết HOA toàn bộ câu (mang nghĩa la hét), tránh dùng tiếng lóng viết tắt (textspeak) trong môi trường học tập/công việc, dùng tiêu đề rõ ràng.',
      'Cộng tác trực quan (Video): Chú ý biểu cảm khuôn mặt & ngôn ngữ cơ thể, ăn mặc lịch sự, không gian gọn gàng, tắt mic khi người khác nói.',
    ],
  },
];

export const UNITS: Unit[] = RAW_UNITS.map((unit) => ({
  ...unit,
  figures: UNIT_FIGURES[unit.id] ?? [],
}));
