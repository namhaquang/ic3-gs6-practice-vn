import { Question } from '../types/ic3';

// Exactly 86 Official IIG / Certiport Prep Questions (iig_1 .. iig_86)
export const IIG_QUESTIONS: Question[] = [
  {
    id: 'iig_1',
    source: 'iig',
    obj: 1,
    unit: 10,
    type: 'matrix',
    question:
      'Câu 1 (IIG): Đối với mỗi phát biểu liên quan đến các chức năng cơ bản của trình duyệt web, hãy chọn Đúng hoặc Sai:',
    rows: [
      { text: '1. Trình duyệt web chính là mạng Internet.', ans: false },
      { text: '2. Trình duyệt web chính là công cụ tìm kiếm (Search Engines).', ans: false },
      {
        text: '3. Trình duyệt web là các ứng dụng phần mềm lấy và trình bày thông tin từ World Wide Web.',
        ans: true,
      },
      {
        text: '4. Trình duyệt web sử dụng URL để kết nối với các tài nguyên như trang web, hình ảnh và video.',
        ans: true,
      },
    ],
    explanation:
      'Trình duyệt web (Chrome, Edge, Safari...) là phần mềm ứng dụng dùng địa chỉ URL để truy xuất và hiển thị tài nguyên trên WWW. Trình duyệt không phải là mạng Internet (hạ tầng mạng toàn cầu) và cũng không phải công cụ tìm kiếm (Google, Bing).',
  },
  {
    id: 'iig_2',
    source: 'iig',
    obj: 1,
    unit: 8,
    type: 'matching',
    question:
      'Câu 2 (IIG): Ghép nối mỗi thuật ngữ mạng và Web sau với định nghĩa phù hợp:',
    left: [
      'A. Domain Name Service (DNS)',
      'B. Cookie',
      'C. HyperText Markup Language (HTML)',
      'D. Breadcrumb',
      'E. Internet Service Provider (ISP)',
    ],
    right: [
      '1. Ngôn ngữ đánh dấu được sử dụng để tạo các trang web.',
      '2. Công ty cung cấp dịch vụ kết nối người dùng với Internet.',
      '3. Tập tin văn bản nhỏ theo dõi hoạt động và tùy chọn của người dùng trên trang web.',
      '4. Chuỗi liên kết giúp người dùng truy xuất lại các bước điều hướng trên một trang web.',
      '5. Hệ thống phân giải tên miền ánh xạ vị trí tài nguyên trên Internet.',
    ],
    answer: [4, 2, 0, 3, 1],
    explanation:
      'DNS phân giải tên miền sang địa chỉ IP (5); Cookie lưu dữ liệu duyệt web (3); HTML là ngôn ngữ tạo trang web (1); Breadcrumb hiển thị đường dẫn phân cấp trên web (4); ISP là nhà cung cấp dịch vụ Internet (2).',
  },
  {
    id: 'iig_3',
    source: 'iig',
    obj: 1,
    unit: 7,
    type: 'matrix',
    question:
      'Câu 3 (IIG): Hãy chọn Đúng hoặc Sai cho mỗi phát biểu về tìm kiếm tập tin sau:',
    rows: [
      {
        text: '1. Hộp Tìm kiếm ở góc trên bên phải của File Explorer (PC) hoặc Finder (macOS) có thể tìm thấy nội dung bên trong tập tin.',
        ans: true,
      },
      {
        text: '2. Trình duyệt Internet Explorer (PC) hoặc Safari (macOS) có thể tìm kiếm nội dung trong tập tin chưa mở trên ổ cứng.',
        ans: false,
      },
      {
        text: '3. Bất kỳ người dùng nào trên Internet đều có thể định vị thông tin nội dung trong tập tin lưu cục bộ trên máy tính cá nhân của bạn.',
        ans: false,
      },
    ],
    explanation:
      'File Explorer và Finder hỗ trợ lập chỉ mục và tìm kiếm cả tên lẫn nội dung bên trong tệp cục bộ. Trình duyệt web chỉ tìm kiếm tài nguyên trực tuyến và người ngoài Internet không thể tự ý truy cập tệp cục bộ trên máy bạn nếu không được chia sẻ.',
  },
  {
    id: 'iig_4',
    source: 'iig',
    obj: 1,
    unit: 10,
    type: 'hotspot',
    uiTemplate: 'browser_ed',
    correctZone: 'url_bar',
    question:
      'Câu 4 (IIG - Thực hành UI): Bạn đang thu thập thông tin từ các trang web trên Internet và giáo viên yêu cầu cung cấp danh sách từng URL mà bạn truy cập. Hãy nhấp chọn vùng chứa địa chỉ URL trên giao diện trình duyệt dưới đây:',
    explanation:
      'Thanh địa chỉ (Address Bar) nằm ở phía trên cùng của trình duyệt hiển thị địa chỉ URL đầy đủ của trang web hiện tại (https://www.ed.gov).',
  },
  {
    id: 'iig_5',
    source: 'iig',
    obj: 1,
    unit: 2,
    type: 'matrix',
    question:
      'Câu 5 (IIG): Đối với mỗi phát biểu liên quan đến thiết bị nhập (Input Device), hãy chọn Đúng hoặc Sai:',
    rows: [
      { text: 'A. Chuột (Mouse) là thiết bị nhập.', ans: true },
      { text: 'B. Màn hình (Monitor) là một thiết bị nhập.', ans: false },
      { text: 'C. Loa (Speaker) là một thiết bị nhập.', ans: false },
      { text: 'D. Bàn phím (Keyboard) là một thiết bị nhập.', ans: true },
      { text: 'E. Micro (Microphone) là một thiết bị nhập.', ans: true },
    ],
    explanation:
      'Chuột, bàn phím và micro đưa dữ liệu/tín hiệu vào máy tính nên là thiết bị nhập (Input). Màn hình và loa xuất hình ảnh/âm thanh ra ngoài nên là thiết bị xuất (Output).',
  },
  {
    id: 'iig_6',
    source: 'iig',
    obj: 1,
    unit: 2,
    type: 'matrix',
    question:
      'Câu 6 (IIG): Đối với mỗi phát biểu liên quan đến thiết bị xuất (Output Device), hãy chọn Đúng hoặc Sai:',
    rows: [
      { text: 'A. Màn hình (Monitor) là một thiết bị xuất.', ans: true },
      { text: 'B. Bàn phím (Keyboard) là một thiết bị xuất.', ans: false },
      { text: 'C. Máy in (Printer) là một thiết bị xuất.', ans: true },
      { text: 'D. Máy quét (Scanner) là một thiết bị xuất.', ans: false },
      {
        text: 'E. Tai nghe kèm micro (Headset) chỉ là một thiết bị xuất thuần túy.',
        ans: false,
      },
    ],
    explanation:
      'Màn hình và máy in là thiết bị xuất. Bàn phím và máy quét (Scanner) là thiết bị nhập. Headset vừa có tai nghe (xuất) vừa có micro (nhập) nên là thiết bị lưỡng tính.',
  },
  {
    id: 'iig_7',
    source: 'iig',
    obj: 1,
    unit: 2,
    type: 'matching',
    question:
      'Câu 7 (IIG): Quan sát sơ đồ các cổng kết nối tiêu chuẩn trên laptop (A: VGA 15 lỗ, B: RJ-45, C: HDMI, D: USB 3.0 xanh dương, E: Giắc 3.5mm) và ghép tên chức năng tương ứng:',
    left: [
      'Cổng A (VGA 15 lỗ)',
      'Cổng B (RJ-45)',
      'Cổng C (HDMI)',
      'Cổng D (USB 3.0)',
      'Cổng E (Giắc 3.5mm)',
    ],
    right: [
      '1. Audio Only (Chỉ truyền âm thanh)',
      '2. HDMI (Truyền hình ảnh và âm thanh số độ nét cao)',
      '3. Ethernet (Kết nối mạng dây LAN)',
      '4. USB (Kết nối đa năng thiết bị ngoại vi)',
      '5. Display Only (Chỉ truyền tín hiệu hình ảnh xuất ra màn hình)',
    ],
    answer: [4, 2, 1, 3, 0],
    explanation:
      'A là cổng VGA chỉ truyền hình ảnh (Display Only); B là cổng mạng Ethernet RJ-45; C là cổng HDMI; D là cổng USB; E là cổng âm thanh 3.5mm (Audio Only).',
  },
  {
    id: 'iig_8',
    source: 'iig',
    obj: 1,
    unit: 2,
    type: 'matrix',
    question:
      'Câu 8 (IIG): Quan sát các đầu cáp kết nối (A: USB-A chữ nhật lớn, B: Micro USB nhỏ dẹt, C: Mini USB thang dày, D: Lightning 8 chân Apple, E: USB-C bầu dục đối xứng). Chọn Đúng hoặc Sai:',
    rows: [
      { text: '1. Đầu A là USB-C thường dùng trên các thiết bị đời mới.', ans: false },
      {
        text: '2. Đầu B là Micro USB thường dùng trên điện thoại, tai nghe Bluetooth và pin dự phòng.',
        ans: true,
      },
      { text: '3. Đầu C là cổng FireWire chuyên dùng cho iPhone.', ans: false },
      {
        text: '4. Đầu D là đầu nối Lightning sử dụng cho các sản phẩm của Apple.',
        ans: true,
      },
      {
        text: '5. Đầu E là USB-C thường được sử dụng trên các thiết bị mới hơn.',
        ans: true,
      },
    ],
    explanation:
      'A là USB-A tiêu chuẩn; B là Micro USB; C là Mini USB; D là Lightning của Apple; E là USB-C hình bầu dục đối xứng cắm được cả hai chiều.',
  },
  {
    id: 'iig_9',
    source: 'iig',
    obj: 1,
    unit: 4,
    type: 'matching',
    question:
      'Câu 9 (IIG): Ghép nối mỗi thuật ngữ phần mềm và hệ thống sau với định nghĩa chính xác:',
    left: ['A. Open Source', 'B. Boot', 'C. Driver', 'D. Daemon', 'E. Access Token'],
    right: [
      '1. Chứa thông tin xác thực bảo mật cho phiên đăng nhập và quyền của người dùng.',
      '2. Bất kỳ ai cũng có thể lấy mã nguồn và sửa đổi phần mềm miễn phí.',
      '3. Quá trình khởi động hệ điều hành và nạp trình điều khiển phần cứng.',
      '4. Chương trình phần mềm nhỏ cho phép hệ điều hành và thiết bị giao tiếp với nhau.',
      '5. Tiến trình chạy ngầm ngay từ lúc khởi động để hỗ trợ tác vụ hệ thống.',
    ],
    answer: [1, 2, 3, 4, 0],
    explanation:
      'Open Source là mã nguồn mở (2); Boot là quá trình khởi động máy (3); Driver là trình điều khiển thiết bị (4); Daemon là tiến trình nền (5); Access Token là thẻ bài xác thực phiên (1).',
  },
  {
    id: 'iig_10',
    source: 'iig',
    obj: 1,
    unit: 4,
    type: 'matrix',
    question:
      'Câu 10 (IIG): Hãy chọn Đúng hoặc Sai cho các phát biểu về chức năng của phần mềm ứng dụng sau:',
    rows: [
      {
        text: '1. Hệ thống quản lý cơ sở dữ liệu (DBMS) có chức năng chính là duyệt thông tin trên Internet.',
        ans: false,
      },
      {
        text: '2. Phần mềm trình chiếu hiển thị văn bản, hình ảnh và đa phương tiện dưới dạng các trang chiếu (Slide).',
        ans: true,
      },
      {
        text: '3. Mục đích của trình duyệt web là lưu trữ, sắp xếp và truy vấn các bảng dữ liệu quan hệ.',
        ans: false,
      },
      {
        text: '4. Phần mềm bảng tính (Spreadsheet) thực hiện tính toán, phân tích số liệu và vẽ biểu đồ.',
        ans: true,
      },
      {
        text: '5. Chương trình xử lý văn bản (Word Processing) tạo và xuất ra nội dung ở định dạng tài liệu.',
        ans: true,
      },
    ],
    explanation:
      'DBMS dùng để lưu trữ, sắp xếp và truy xuất cơ sở dữ liệu; Trình duyệt web dùng để truy cập trang web trên Internet. Phần mềm trình chiếu, bảng tính và xử lý văn bản đều được mô tả đúng.',
  },
  {
    id: 'iig_11',
    source: 'iig',
    obj: 1,
    unit: 4,
    type: 'matching',
    question:
      'Câu 11 (IIG): Ghép nối mỗi khái niệm phần mềm sau với đặc điểm tương ứng:',
    left: [
      'A. Locally-Installed Software',
      'B. Single-Purpose App (Mobile App)',
      'C. Application Suite / General App',
      'D. Web-based Application',
    ],
    right: [
      '1. Được thiết kế để thực hiện nhiều chức năng xử lý phong phú trên máy tính.',
      '2. Thường thiết kế cho một mục đích/chức năng cụ thể trên thiết bị di động.',
      '3. Chạy trực tiếp trên nền tảng đám mây thông qua trình duyệt Internet.',
      '4. Phải được cài đặt trực tiếp vào ổ cứng máy tính trước khi chạy.',
    ],
    answer: [3, 1, 0, 2],
    explanation:
      'Phần mềm cài cục bộ phải cài đặt vào máy (4); Ứng dụng đơn mục đích thực hiện 1 chức năng chuyên biệt (2); Ứng dụng đa năng thực hiện nhiều tác vụ (1); Ứng dụng Web chạy từ đám mây (3).',
  },
  {
    id: 'iig_12',
    source: 'iig',
    obj: 1,
    unit: 4,
    type: 'matrix',
    question:
      'Câu 12 (IIG): Đối với mỗi phát biểu liên quan đến phần mềm mã nguồn mở và độc quyền, hãy chọn Đúng hoặc Sai:',
    rows: [
      {
        text: '1. Mã nguồn mở đề cập đến mã nguồn phần mềm có sẵn cho mọi người truy cập và sửa đổi.',
        ans: true,
      },
      {
        text: '2. Phần mềm độc quyền (Proprietary) thuộc sở hữu của cá nhân hoặc công ty đã phát triển ra nó.',
        ans: true,
      },
      { text: '3. Phần mềm độc quyền luôn luôn hoàn toàn miễn phí.', ans: false },
      { text: '4. Phần mềm mã nguồn mở thường được bán thương mại với giá cao.', ans: false },
      {
        text: '5. Phần mềm độc quyền thường đi kèm dịch vụ hỗ trợ kỹ thuật chính thức từ nhà sản xuất.',
        ans: true,
      },
      {
        text: '6. Phần mềm nguồn mở thường không có hỗ trợ kỹ thuật chính thức hoặc chủ yếu qua diễn đàn cộng đồng.',
        ans: true,
      },
    ],
    explanation:
      'Phần mềm độc quyền (như Windows, MS Office) thường mất phí bản quyền và có đội ngũ hỗ trợ kỹ thuật chuyên nghiệp; phần mềm mã nguồn mở (như Linux, LibreOffice) thường miễn phí và hỗ trợ qua cộng đồng.',
  },
  {
    id: 'iig_13',
    source: 'iig',
    obj: 1,
    unit: 4,
    type: 'matching',
    question:
      'Câu 13 (IIG): Ghép nối các thuật ngữ cài đặt và phân phối phần mềm trực tuyến với định nghĩa phù hợp:',
    left: [
      'A. Installing',
      'B. Uploading',
      'C. Subscription Software (SaaS)',
      'D. Downloading',
    ],
    right: [
      '1. Quá trình tải một tập tin từ nguồn trực tuyến về lưu trên thiết bị của bạn.',
      '2. Quá trình đưa một tập tin từ thiết bị của bạn lên một máy chủ trực tuyến.',
      '3. Quá trình thiết lập các chương trình thực thi vào hệ thống máy tính để sử dụng.',
      '4. Phần mềm lưu trữ trên đám mây và người dùng trả phí thuê bao hàng tháng hoặc hàng năm.',
    ],
    answer: [2, 1, 3, 0],
    explanation:
      'Installing là cài đặt chương trình vào máy (3); Uploading là tải tệp lên mạng (2); Subscription là thuê bao phần mềm định kỳ (4); Downloading là tải tệp từ mạng về máy (1).',
  },
  {
    id: 'iig_14',
    source: 'iig',
    obj: 1,
    unit: 3,
    type: 'ordering',
    question:
      'Câu 14 (IIG): Sắp xếp thứ tự xếp hạng các thiết bị máy tính theo sức mạnh xử lý từ MẠNH NHẤT (#1) đến KÉM NHẤT (#4):',
    items: [
      'Desktop Computer (Máy tính để bàn)',
      'Laptop (Máy tính xách tay)',
      'Tablet (Máy tính bảng)',
      'Smartphone (Điện thoại thông minh)',
    ],
    answer: [0, 1, 2, 3],
    explanation:
      'Về cấu hình phần cứng và khả năng tản nhiệt, Desktop Computer mạnh nhất (#1), tiếp theo là Laptop (#2), Tablet (#3) và nhỏ gọn nhất là Smartphone (#4).',
  },
  {
    id: 'iig_15',
    source: 'iig',
    obj: 1,
    unit: 1,
    type: 'multiple',
    selectCount: 2,
    question:
      'Câu 15 (IIG): Bạn có một máy tính để bàn và muốn tăng tốc độ khởi chạy ứng dụng cũng như trải nghiệm chơi game mượt mà hơn. Bạn quyết định nâng cấp phần cứng nào? (Chọn 2 đáp án)',
    options: [
      'ROM (Read Only Memory)',
      'Ổ đĩa cứng cơ học (HDD)',
      'Ổ đĩa flash USB gắn ngoài',
      'Ổ cứng thể rắn (Solid State Drive - SSD)',
      'Bộ nhớ truy cập ngẫu nhiên (RAM)',
    ],
    answer: [3, 4],
    explanation:
      'Nâng cấp thêm RAM giúp tăng dung lượng bộ nhớ xử lý đa nhiệm, và nâng cấp lên ổ cứng thể rắn SSD giúp tăng tốc độ đọc/ghi dữ liệu và khởi chạy game vượt trội.',
  },
  {
    id: 'iig_16',
    source: 'iig',
    obj: 1,
    unit: 1,
    type: 'multiple',
    selectCount: 3,
    question:
      'Câu 16 (IIG): Bạn chụp rất nhiều ảnh và cần mở rộng không gian lưu trữ dữ liệu lâu dài cho máy tính. Bạn chọn 3 thiết bị lưu trữ nào dưới đây? (Chọn 3 đáp án)',
    options: [
      'Hard Disk Drive (HDD)',
      'Flash ROM',
      'ROM',
      'Solid State Drive (SSD)',
      'USB Flash Drive',
      'RAM',
    ],
    answer: [0, 3, 4],
    explanation:
      'HDD, SSD và USB Flash Drive là các thiết bị lưu trữ dữ liệu bền vững (Storage Devices). RAM là bộ nhớ tạm thời (Volatile) còn ROM chỉ chứa firmware khởi động của nhà sản xuất.',
  },
  {
    id: 'iig_17',
    source: 'iig',
    obj: 1,
    unit: 5,
    type: 'matrix',
    question:
      'Câu 17 (IIG): Đối với mỗi phát biểu liên quan đến hệ điều hành thiết bị di động, hãy chọn Đúng hoặc Sai:',
    rows: [
      {
        text: '1. Hệ điều hành cài đặt trên khoảng 70% thiết bị di động trên toàn thế giới là Android.',
        ans: true,
      },
      {
        text: '2. Kho ứng dụng của iOS có nhiều ứng dụng hơn kho ứng dụng của Android.',
        ans: false,
      },
      {
        text: '3. Ứng dụng dành cho iOS có xu hướng gặp ít vấn đề bảo mật hơn ứng dụng dành cho Android.',
        ans: true,
      },
      {
        text: '4. Hệ điều hành iOS chiếm khoảng 27–30% thị phần thiết bị di động toàn cầu.',
        ans: true,
      },
    ],
    explanation:
      'Android (mã nguồn mở) chiếm khoảng 70% thị phần di động và có số lượng ứng dụng nhiều hơn; iOS (mã nguồn đóng của Apple) chiếm khoảng 28–30% thị phần và kiểm duyệt chặt chẽ nên ít rủi ro mã độc hơn.',
  },
  {
    id: 'iig_18',
    source: 'iig',
    obj: 1,
    unit: 5,
    type: 'matrix',
    question:
      'Câu 18 (IIG): Các hệ điều hành phổ biến được phát triển bởi các công ty công nghệ lớn. Chọn Đúng hoặc Sai:',
    rows: [
      { text: '1. Hệ điều hành iOS được phát triển và tiếp thị bởi Android.', ans: false },
      { text: '2. Google không phát triển bất kỳ hệ điều hành nào.', ans: false },
      { text: '3. Apple là chủ sở hữu đã đăng ký của macOS.', ans: true },
      { text: '4. Hệ điều hành Windows là sản phẩm của Microsoft.', ans: true },
    ],
    explanation:
      'iOS và macOS thuộc sở hữu của Apple; Google phát triển Android và Chrome OS; Windows thuộc sở hữu của Microsoft.',
  },
  {
    id: 'iig_19',
    source: 'iig',
    obj: 1,
    unit: 5,
    type: 'multiple',
    selectCount: 3,
    question:
      'Câu 19 (IIG): Ba hệ điều hành máy tính để bàn chính là Windows, macOS và Linux. Chúng có chung 3 chức năng cốt lõi nào? (Chọn 3 đáp án)',
    options: [
      'Quản lý các dịch vụ cuộc gọi viễn thông di động',
      'Cung cấp dịch vụ nền tảng cho phần mềm ứng dụng chạy',
      'Quản lý tài nguyên phần cứng như CPU, bộ nhớ, ổ đĩa và thiết bị ngoại vi',
      'Cung cấp sẵn kho trò chơi điện tử miễn phí',
      'Cung cấp giao diện người dùng (UI) để tương tác',
      'Đảm bảo bảo mật chống tấn công mạng 100%',
    ],
    answer: [1, 2, 4],
    explanation:
      'Mọi hệ điều hành Desktop đều thực hiện các nhiệm vụ cốt lõi: cung cấp giao diện người dùng, quản lý tài nguyên phần cứng và cung cấp môi trường dịch vụ cho phần mềm ứng dụng hoạt động.',
  },
  {
    id: 'iig_20',
    source: 'iig',
    obj: 1,
    unit: 6,
    type: 'single',
    question:
      'Câu 20 (IIG): Hệ điều hành Windows có thanh Taskbar xuất hiện mặc định ở cạnh dưới màn hình. Mục đích chính của thanh Taskbar là gì?',
    options: [
      'Cho phép tìm kiếm nội dung văn bản bên trong các tệp tin',
      'Duyệt toàn bộ cấu trúc thư mục trên ổ cứng máy tính',
      'Duyệt các trang web trên Internet',
      'Cho phép khởi chạy nhanh chương trình được ghim và xem/chuyển đổi các chương trình đang mở',
    ],
    answer: 3,
    explanation:
      'Thanh tác vụ (Taskbar) giúp người dùng mở nút Start, khởi chạy ứng dụng ghim sẵn, theo dõi các cửa sổ chương trình đang chạy và xem thông báo hệ thống.',
  },
  {
    id: 'iig_21',
    source: 'iig',
    obj: 1,
    unit: 8,
    type: 'matching',
    question:
      'Câu 21 (IIG): Ghép nối từng khái niệm kết nối mạng với định nghĩa chính xác của nó:',
    left: [
      'A. Router',
      'B. Network Adapter (NIC)',
      'C. Modem',
      'D. Ethernet',
      'E. Digital Subscriber Line (DSL)',
      'F. Cable Service',
    ],
    right: [
      '1. Bảng mạch cho phép máy tính kết nối vào mạng.',
      '2. Thiết bị điều chế/giải điều chế tín hiệu giữa mạng gia đình và nhà cung cấp ISP.',
      '3. Công nghệ kết nối có dây tiêu chuẩn các máy tính trong mạng cục bộ (LAN).',
      '4. Thiết bị kết nối nhiều mạng với nhau và định tuyến chuyển tiếp các gói dữ liệu.',
      '5. Công nghệ truyền Internet tốc độ cao chạy trên đường dây điện thoại.',
      '6. Công nghệ truyền Internet băng thông rộng qua cáp đồng trục truyền hình.',
    ],
    answer: [3, 0, 1, 2, 4, 5],
    explanation:
      'Router định tuyến giữa các mạng (4); Network Adapter là card mạng trên máy (1); Modem kết nối mạng nhà với ISP (2); Ethernet là chuẩn mạng dây LAN (3); DSL chạy qua dây điện thoại (5); Cable chạy qua cáp truyền hình (6).',
  },
  {
    id: 'iig_22',
    source: 'iig',
    obj: 1,
    unit: 9,
    type: 'multiple',
    selectCount: 2,
    question:
      'Câu 22 (IIG): Bạn muốn sử dụng điện thoại thông minh của mình để duyệt Internet. Hai phương thức phổ biến nhất giúp Smartphone kết nối Internet là gì? (Chọn 2 đáp án)',
    options: [
      'Kết nối mạng không dây Wi-Fi',
      'Dữ liệu di động từ nhà mạng (Cellular Data - 4G/5G)',
      'Cổng kết nối VGA',
      'Cáp đồng trục truyền hình',
      'Kết nối hồng ngoại',
    ],
    answer: [0, 1],
    explanation:
      'Điện thoại thông minh kết nối Internet thông qua sóng Wi-Fi tại điểm truy cập không dây hoặc qua mạng dữ liệu di động (3G/4G/5G) do nhà cung cấp dịch vụ viễn thông cung cấp.',
  },
  {
    id: 'iig_23',
    source: 'iig',
    obj: 1,
    unit: 9,
    type: 'multiple',
    selectCount: 2,
    question:
      'Câu 23 (IIG): Bạn đang cân nhắc kết nối Internet cho laptop bằng cáp mạng có dây (Ethernet) hay Wi-Fi. Hai ưu điểm nổi bật của mạng có dây so với mạng Wi-Fi là gì? (Chọn 2 đáp án)',
    options: [
      'Chi phí thuê bao Internet hàng tháng rẻ hơn',
      'Tốc độ truyền dữ liệu nhanh và ổn định hơn',
      'Tính bảo mật cao hơn (khó bị nghe lén sóng vô tuyến từ xa)',
      'Tính di động linh hoạt hơn khi di chuyển',
      'Không cần sử dụng bất kỳ dây cáp nào',
    ],
    answer: [1, 2],
    explanation:
      'Mạng có dây (Ethernet) cho tốc độ truyền tải nhanh, độ trễ thấp, không bị suy giảm bởi tường bê tông và bảo mật hơn so với sóng vô tuyến Wi-Fi.',
  },
  {
    id: 'iig_24',
    source: 'iig',
    obj: 1,
    unit: 8,
    type: 'single',
    question: 'Câu 24 (IIG): Cơ sở hạ tầng mạng (Network Infrastructure) là gì?',
    options: [
      'Toàn bộ phần cứng và phần mềm nền tảng giúp kết nối và di chuyển dữ liệu trong mạng',
      'Chỉ bao gồm các sợi dây cáp mạng nối giữa hai máy tính',
      'Chi phí trả cho việc đăng ký tên miền website',
      'Chỉ là căn phòng vật lý đặt máy chủ',
    ],
    answer: 0,
    explanation:
      'Cơ sở hạ tầng mạng bao gồm toàn bộ tài nguyên phần cứng (cáp quang, vệ tinh, router, switch, máy chủ) và phần mềm/giao thức cho phép truyền thông dữ liệu.',
  },
  {
    id: 'iig_25',
    source: 'iig',
    obj: 1,
    unit: 8,
    type: 'single',
    question:
      'Câu 25 (IIG): Đặc điểm nào sau đây thể hiện một cơ sở hạ tầng mạng tốt cho trường học?',
    options: [
      'Cho phép bất kỳ người lạ nào bên ngoài cũng truy cập tự do vào mạng nội bộ',
      'Dễ dàng mở rộng quy mô (Scalability) khi số lượng học sinh và thiết bị tăng lên',
      'Hỗ trợ đăng nhập ẩn danh không cần kiểm soát',
      'Không cần áp dụng Chính sách sử dụng chấp nhận được (AUP)',
    ],
    answer: 1,
    explanation:
      'Một hạ tầng mạng tốt cần đảm bảo tính ổn định, bảo mật và khả năng mở rộng linh hoạt để đáp ứng sự gia tăng người dùng và thiết bị trong tương lai.',
  },
  {
    id: 'iig_26',
    source: 'iig',
    obj: 1,
    unit: 9,
    type: 'single',
    question:
      'Câu 26 (IIG): Bạn đang gặp sự cố khi gửi và nhận thông tin. Cách nhanh nhất và đơn giản nhất để kiểm tra xem thiết bị của bạn có đang kết nối Internet hay không là gì?',
    options: [
      'Thử gửi một tin nhắn SMS qua sóng điện thoại',
      'Mở trình duyệt web và thử truy cập một trang web bất kỳ',
      'Tải xuống một ứng dụng đo tốc độ mạng mới',
      'Thử lưu một tập tin văn bản vào ổ đĩa C:',
    ],
    answer: 1,
    explanation:
      'Mở trình duyệt web và tải một trang web trực tuyến là cách trực tiếp và nhanh nhất để xác nhận thiết bị có truy cập được Internet hay không.',
  },
  {
    id: 'iig_27',
    source: 'iig',
    obj: 1,
    unit: 9,
    type: 'ordering',
    question:
      'Câu 27 (IIG): Bạn là trợ lý quản trị mạng phòng máy trường học và phát hiện máy không vào được Internet. Hãy sắp xếp 6 bước khắc phục sự cố kết nối theo đúng trình tự chuẩn:',
    items: [
      '1. Kiểm tra phần cứng (cáp mạng, đèn tín hiệu, công tắc Wi-Fi)',
      '2. Sử dụng lệnh ipconfig để kiểm tra địa chỉ IP',
      '3. Sử dụng lệnh ping hoặc tracert để kiểm tra đường truyền',
      '4. Thực hiện kiểm tra phân giải tên miền DNS',
      '5. Liên hệ với nhà cung cấp dịch vụ Internet (ISP)',
      '6. Kiểm tra tính năng bảo vệ chống Virus và phần mềm độc hại',
    ],
    answer: [0, 1, 2, 3, 4, 5],
    explanation:
      'Quy trình xử lý sự cố mạng chuẩn của IC3 GS6 gồm 6 bước từ lớp vật lý đến phần mềm: Kiểm tra phần cứng -> ipconfig -> ping/tracert -> kiểm tra DNS -> liên hệ ISP -> kiểm tra Antivirus/Malware.',
  },
  {
    id: 'iig_28',
    source: 'iig',
    obj: 2,
    unit: 19,
    type: 'multiple',
    selectCount: 3,
    question:
      'Câu 28 (IIG): Bạn vừa đăng ký tài khoản sử dụng tính năng Đăng nhập một lần (SSO - Single Sign-On). Ba lợi ích chính của SSO là gì? (Chọn 3 đáp án)',
    options: [
      'Tăng cường bảo mật mạnh mẽ hơn cho tài khoản của bạn',
      'Bạn chỉ cần ghi nhớ một bộ thông tin đăng nhập duy nhất (Username và Password)',
      'Hệ thống SSO thuộc quyền quản lý trực tiếp của chính phủ',
      'Sau khi đăng nhập một lần, bạn có thể truy cập email, tài liệu và các ứng dụng liên kết mà không cần đăng nhập lại',
      'Mật khẩu của bạn được công khai trên các trang thương mại điện tử',
      'Bạn không bao giờ cần đặt mật khẩu cho tài khoản',
    ],
    answer: [0, 1, 3],
    explanation:
      'SSO giúp giảm mệt mỏi vì phải nhớ nhiều mật khẩu (chỉ cần 1 bộ tài khoản), tự động xác thực sang các dịch vụ liên kết và tăng cường bảo mật tập trung.',
  },
  {
    id: 'iig_29',
    source: 'iig',
    obj: 2,
    unit: 14,
    type: 'single',
    question: 'Câu 29 (IIG): Dấu chân kỹ thuật số (Digital Footprint) của bạn là gì?',
    options: [
      'Toàn bộ các nhận xét, bài đăng, hình ảnh, lượt thích và dấu vết hoạt động bạn để lại khi trực tuyến',
      'Chỉ bao gồm các mật khẩu bạn đã lưu trong trình duyệt',
      'Thông tin trên thẻ căn cước công dân bản giấy của bạn',
      'Dấu vân tay sinh trắc học dùng để mở khóa điện thoại',
    ],
    answer: 0,
    explanation:
      'Dấu chân kỹ thuật số (Digital Footprint) là bản ghi vĩnh viễn mọi dấu vết thông tin và hành động của bạn trên Internet (bài viết, ảnh, bình luận, lịch sử tương tác).',
  },
  {
    id: 'iig_30',
    source: 'iig',
    obj: 2,
    unit: 14,
    type: 'multiple',
    selectCount: 3,
    question:
      'Câu 30 (IIG): Ba hoạt động trực tuyến nào sau đây góp phần hình thành nên Danh tính kỹ thuật số (Digital Identity) của bạn? (Chọn 3 đáp án)',
    options: [
      'Hồ sơ cá nhân trực tuyến của bạn (Your profile)',
      'Việc bạn sở hữu bao nhiêu tài khoản email ngoại tuyến không dùng đến',
      'Các nhận xét bạn đăng hoặc bài viết bạn chia sẻ (tweets/posts)',
      'Chỉ sử dụng điện thoại thay vì máy tính',
      'Chỉ dùng Snapchat thay vì Facebook',
      'Các hình ảnh/video do người khác đăng mà bạn chia sẻ lại với bạn bè',
    ],
    answer: [0, 2, 5],
    explanation:
      'Danh tính kỹ thuật số được tạo nên từ hồ sơ cá nhân, nội dung bạn tự đăng tải/bình luận và những nội dung của người khác mà bạn tương tác hoặc chia sẻ lại.',
  },
  {
    id: 'iig_31',
    source: 'iig',
    obj: 2,
    unit: 14,
    type: 'multiple',
    selectCount: 3,
    question:
      'Câu 31 (IIG): Để phòng tránh nguy cơ bị đánh cắp danh tính trên mạng xã hội, bạn nên thực hiện 3 biện pháp phòng ngừa nào? (Chọn 3 đáp án)',
    options: [
      'Không chia sẻ thông tin nhận dạng cá nhân nhạy cảm (PII) như địa chỉ nhà, số CCCD/an sinh xã hội công khai',
      'Thiết lập quyền riêng tư chặt chẽ để giới hạn người xem bài đăng và thông tin cá nhân',
      'Dùng chung một mật khẩu đơn giản cho mọi tài khoản để dễ nhớ',
      'Không bao giờ thanh toán trực tuyến trên các trang thương mại điện tử uy tín',
      'Chấp nhận lời mời kết bạn của tất cả người lạ để mở rộng quan hệ',
      'Kiểm tra kỹ chính sách bảo mật và chỉ cung cấp số điện thoại khi thực sự cần thiết và được bảo vệ',
    ],
    answer: [0, 1, 5],
    explanation:
      'Bảo vệ dữ liệu cá nhân trực tuyến đòi hỏi không công khai PII, siết chặt cài đặt quyền riêng tư (Privacy Settings) và kiểm soát việc cung cấp số điện thoại/thông tin nhạy cảm.',
  },
  {
    id: 'iig_32',
    source: 'iig',
    obj: 2,
    unit: 14,
    type: 'multiple',
    selectCount: 3,
    question:
      'Câu 32 (IIG): Bạn sử dụng nhiều tài khoản mạng xã hội và dịch vụ trực tuyến. Ba hành động nào giúp duy trì quyền riêng tư và bảo mật kỹ thuật số? (Chọn 3 đáp án)',
    options: [
      'Sử dụng mật khẩu mạnh và an toàn',
      'Tạo thật nhiều tài khoản email trùng lặp',
      'Điều chỉnh cài đặt quyền riêng tư trên các tài khoản mạng xã hội',
      'Chỉ truy cập Internet bằng điện thoại di động',
      'Không lưu trữ dữ liệu cá nhân nhạy cảm trên các dịch vụ chia sẻ công cộng',
      'Chỉ sử dụng mạng xã hội ẩn danh',
    ],
    answer: [0, 2, 4],
    explanation:
      'Ba biện pháp cốt lõi để bảo vệ quyền riêng tư số là đặt mật khẩu mạnh, cấu hình cài đặt quyền riêng tư trên mạng xã hội và không lưu dữ liệu cá nhân nhạy cảm trên không gian chia sẻ công cộng.',
  },
  {
    id: 'iig_33',
    source: 'iig',
    obj: 2,
    unit: 14,
    type: 'single',
    question:
      'Câu 33 (IIG): Tối qua bạn lỡ đăng một số bức ảnh xấu hổ của bạn mình lên mạng xã hội và sáng nay đã bấm xóa. Làm sao để chắc chắn ảnh đã biến mất hoàn toàn khỏi Internet?',
    options: [
      'Chỉ cần bấm nút Xóa trên trang cá nhân là ảnh biến mất vĩnh viễn ở mọi nơi',
      'Liên hệ với cơ quan quản lý Internet toàn cầu để xóa sạch toàn bộ dữ liệu',
      'Bạn có 24 giờ ân hạn trước khi người khác nhìn thấy ảnh',
      'Bạn không thể chắc chắn 100%, vì người khác có thể đã tải về, chụp màn hình hoặc chia sẻ lại vô thời hạn',
    ],
    answer: 3,
    explanation:
      'Nguyên tắc "Trực tuyến là mãi mãi" (Forever Online): Một khi thông tin/hình ảnh đã đăng lên mạng, bạn mất quyền kiểm soát hoàn toàn vì người khác có thể sao chép và phát tán lại.',
  },
  {
    id: 'iig_34',
    source: 'iig',
    obj: 2,
    unit: 13,
    type: 'multiple',
    selectCount: 3,
    question:
      'Câu 34 (IIG): Ba yếu tố nào được pháp luật sử dụng để đánh giá quyền sử dụng hợp lý (Fair Use) đối với một tác phẩm có bản quyền? (Chọn 3 đáp án)',
    options: [
      'Mục đích và tính chất của việc sử dụng (thương mại hay giáo dục phi lợi nhuận)',
      'Việc tác phẩm được tải từ một trang web có thu phí đăng ký',
      'Lượng và mức độ đáng kể của phần tác phẩm được sao chép so với toàn bộ tác phẩm',
      'Việc tác phẩm được mượn từ đĩa nhạc bạn bè đã mua hợp pháp',
      'Ảnh hưởng của việc sử dụng đến thị trường tiềm năng hoặc giá trị của tác phẩm gốc',
      'Bất kỳ bài nộp nào của học sinh đều tự động được miễn trừ mọi luật bản quyền',
    ],
    answer: [0, 2, 4],
    explanation:
      '4 tiêu chí đánh giá Fair Use gồm: (1) Mục đích sử dụng, (2) Bản chất tác phẩm, (3) Tỷ lệ/khối lượng phần trích dẫn, và (4) Ảnh hưởng tới giá trị thương mại/thị trường của tác phẩm gốc.',
  },
  {
    id: 'iig_35',
    source: 'iig',
    obj: 2,
    unit: 15,
    type: 'single',
    question:
      'Câu 35 (IIG): Tại sao bạn nên tránh đăng hình ảnh hạ nhục, quấy rối người khác hoặc cổ súy các hành vi tiêu cực trên mạng?',
    options: [
      'Vì mọi hành vi trực tuyến đều bị phạt tiền ngay lập tức',
      'Vì danh tính trực tuyến và uy tín cá nhân của bạn được hình thành bởi chính những gì bạn đăng tải',
      'Vì trình duyệt web sẽ tự động khóa máy tính của bạn',
      'Vì chỉ những người nổi tiếng mới bị ảnh hưởng',
    ],
    answer: 1,
    explanation:
      'Mọi bài đăng và bình luận trực tuyến đều lưu lại dấu chân số, trực tiếp định hình danh tính kỹ thuật số, nhân cách và cơ hội học tập/nghề nghiệp của bạn trong tương lai.',
  },
  {
    id: 'iig_36',
    source: 'iig',
    obj: 2,
    unit: 15,
    type: 'single',
    question:
      'Câu 36 (IIG): Một bài đăng trên Facebook đưa ra một tuyên bố gây sốc và đang được rất nhiều người chia sẻ. Làm thế nào để xác định tuyên bố đó có đúng sự thật hay không?',
    options: [
      'Nếu có hàng nghìn lượt chia sẻ và bình luận thì chắc chắn là sự thật',
      'Nếu thông tin đó trùng với suy nghĩ của mình thì đó là sự thật',
      'Mọi thông tin đăng trên Internet đều đã được kiểm duyệt',
      'Tìm kiếm thông tin trên các nguồn uy tín và truy tìm nguồn trích dẫn/tài nguyên gốc của nó',
    ],
    answer: 3,
    explanation:
      'Số lượt thích hay chia sẻ không chứng minh tính chính xác của thông tin. Cần kiểm chứng chéo qua các trang báo chính thống, tổ chức uy tín (.gov, .edu) và tìm nguồn gốc ban đầu.',
  },
  {
    id: 'iig_37',
    source: 'iig',
    obj: 2,
    unit: 15,
    type: 'multiple',
    selectCount: 2,
    question:
      'Câu 37 (IIG): Khi tham gia một diễn đàn trực tuyến, hai lý do chính đáng và phù hợp để sử dụng bí danh (Alias) thay vì tên thật của bạn là gì? (Chọn 2 đáp án)',
    options: [
      'Để thoải mái xúc phạm người khác mà không sợ bị phát hiện',
      'Để giả mạo danh tính của một người nổi tiếng khác',
      'Tên thật của bạn quá phổ biến nên dùng bí danh giúp phân biệt bạn với những người trùng tên',
      'Bạn muốn tách biệt danh tính cá nhân riêng tư khỏi danh tính công việc/doanh nghiệp',
      'Để dễ dàng tải xuống phần mềm lậu vi phạm bản quyền',
    ],
    answer: [2, 3],
    explanation:
      'Sử dụng bí danh (Alias) hợp lý giúp bảo vệ quyền riêng tư, tách bạch hoạt động cá nhân với công việc chuyên môn hoặc tạo sự khác biệt khi tên thật dễ bị trùng lặp.',
  },
  {
    id: 'iig_38',
    source: 'iig',
    obj: 2,
    unit: 15,
    type: 'single',
    question:
      'Câu 38 (IIG): Khi thấy nhiều bình luận tiêu cực, công kích trên mạng xã hội, giá trị lớn nhất của việc kiềm chế không phản hồi đáp trả (không "flaming") là gì?',
    options: [
      'Giúp tiết kiệm tiền cước Internet hàng tháng',
      'Giúp giữ cho danh tính của bạn hoàn toàn ẩn danh',
      'Tránh làm leo thang xung đột, tránh gây tổn thương cảm xúc và giữ gìn hình ảnh văn minh của bản thân',
      'Khiến người khác cảm thấy sợ hãi bạn',
    ],
    answer: 2,
    explanation:
      'Không đáp trả tiêu cực giúp ngăn chặn vòng xoáy tranh cãi (flaming), bảo vệ sức khỏe tinh thần và thể hiện trách nhiệm của một công dân số văn minh.',
  },
  {
    id: 'iig_39',
    source: 'iig',
    obj: 3,
    unit: 12,
    type: 'multiple',
    selectCount: 3,
    question:
      'Câu 39 (IIG): Bạn được giao viết một bài báo nghiên cứu. Ba bước/loại thông tin nào cần thiết để bạn lập kế hoạch tìm kiếm hiệu quả? (Chọn 3 đáp án)',
    options: [
      'Xác định rõ chủ đề chính và câu hỏi nghiên cứu cần tìm hiểu',
      'Xác định các từ khóa (Keywords) và thuật ngữ liên quan đến chủ đề',
      'Chỉ tìm kiếm duy nhất trên một trang mạng xã hội',
      'Xác định các loại nguồn tài liệu uy tín cần thu thập (sách, báo cáo khoa học, trang .gov/.edu)',
      'Sao chép nguyên văn một bài viết có sẵn trên Wiki',
      'Bỏ qua việc kiểm tra ngày xuất bản của tài liệu',
    ],
    answer: [0, 1, 3],
    explanation:
      'Để nghiên cứu hiệu quả, người học cần xác định rõ chủ đề trọng tâm, liệt kê các từ khóa tìm kiếm phù hợp và lựa chọn loại nguồn tài liệu đáng tin cậy.',
  },
  {
    id: 'iig_40',
    source: 'iig',
    obj: 3,
    unit: 15,
    type: 'matrix',
    question:
      'Câu 40 (IIG): Đánh giá độ tin cậy của một trang web phục vụ bài thuyết trình. Chọn Đúng (Đáng tin cậy) hoặc Sai (Nghi ngờ độ tin cậy) cho từng dấu hiệu sau:',
    rows: [
      {
        text: '1. Trang web mắc nhiều lỗi chính tả, ngữ pháp và đưa ra các tuyên bố thiếu thực tế.',
        ans: false,
      },
      {
        text: '2. Trang web sử dụng tên miền chính thức của chính phủ (.gov) hoặc cơ sở giáo dục (.edu).',
        ans: true,
      },
      {
        text: '3. Các liên kết tham khảo trên trang chỉ dẫn vòng vo sang các trang quảng cáo thay vì nguồn gốc ban đầu.',
        ans: false,
      },
    ],
    explanation:
      'Tên miền .gov và .edu là nguồn uy tín cao; ngược lại, lỗi chính tả nhiều và liên kết dẫn tới quảng cáo/nguồn không rõ ràng là dấu hiệu của trang web kém tin cậy.',
  },
  {
    id: 'iig_41',
    source: 'iig',
    obj: 3,
    unit: 12,
    type: 'multiple',
    selectCount: 3,
    question:
      'Câu 41 (IIG): Khi nghiên cứu lịch sử trên Internet, kết quả tìm kiếm trả về rất nhiều trang cả liên quan lẫn không liên quan. Ba bước nào giúp bạn lọc ra kết quả phù hợp nhất? (Chọn 3 đáp án)',
    options: [
      'Xác định rõ chủ đề chính và nhập cụm từ khóa cụ thể để tìm kiếm',
      'Kiểm tra các từ khóa xuất hiện trong tiêu đề và đoạn mô tả kết quả có khớp với chủ đề không',
      'Đọc toàn bộ hàng triệu trang web trả về bất kể nội dung gì',
      'Loại bỏ hoàn toàn Internet và chỉ dùng truyền miệng',
      'Loại trừ các kết quả không chứa từ khóa liên quan đến chủ đề chính',
      'Hỏi bạn bè chọn ngẫu nhiên một đường link',
    ],
    answer: [0, 1, 4],
    explanation:
      'Kỹ năng sàng lọc kết quả tìm kiếm bao gồm: dùng từ khóa trọng tâm, đối chiếu sự xuất hiện của từ khóa trong bản xem trước kết quả và loại bỏ những trang không chứa từ khóa liên quan.',
  },
  {
    id: 'iig_42',
    source: 'iig',
    obj: 3,
    unit: 13,
    type: 'multiple',
    selectCount: 3,
    question:
      'Câu 42 (IIG): Miền công cộng (Public Domain) bao gồm các tác phẩm không còn chịu sự bảo hộ độc quyền sở hữu trí tuệ. Ba cách nào khiến một tác phẩm thuộc về Public Domain? (Chọn 3 đáp án)',
    options: [
      'Thời hạn bảo hộ bản quyền của tác phẩm đã hết hạn (Rights have expired)',
      'Tác giả chưa từng từ chối bản quyền',
      'Tác phẩm không đăng ký với cơ quan chính phủ nên tự động mất bản quyền',
      'Quyền tác giả chưa từng được yêu cầu',
      'Chủ sở hữu bản quyền đã tuyên bố từ bỏ bản quyền một cách rõ ràng (Rights were expressly waived)',
      'Tác phẩm thuộc loại không thể áp dụng luật bản quyền (như văn bản pháp luật, dữ kiện tự nhiên)',
    ],
    answer: [0, 4, 5],
    explanation:
      'Theo luật sở hữu trí tuệ, một tác phẩm thuộc Public Domain khi: (1) Hết hạn bảo hộ bản quyền, (2) Tác giả chủ động từ bỏ bản quyền hiến tặng công cộng, hoặc (3) Thuộc đối tượng không áp dụng bản quyền.',
  },
  {
    id: 'iig_43',
    source: 'iig',
    obj: 3,
    unit: 13,
    type: 'matrix',
    question:
      'Câu 43 (IIG): Hãy chọn Đúng (Thuộc Public Domain - được dùng tự do) hoặc Sai (Vẫn được bảo hộ bản quyền) cho từng trường hợp sau:',
    rows: [
      {
        text: '1. Một hình ảnh trích từ cuốn sách mới xuất bản năm 1992 (tác giả vẫn còn sống).',
        ans: false,
      },
      {
        text: '2. Một bức ảnh chụp cách đây 100 năm bởi một nhiếp ảnh gia đã qua đời 90 năm trước (quá 70 năm sau khi tác giả mất).',
        ans: true,
      },
      {
        text: '3. Lời một bài hát mới sáng tác năm ngoái nhưng tác giả chưa nộp đơn đăng ký bản quyền.',
        ans: false,
      },
    ],
    explanation:
      'Tác phẩm được bảo hộ bản quyền ngay từ thời điểm sáng tạo (dù chưa đăng ký) cho đến hết 70 năm sau khi tác giả qua đời. Vì vậy chỉ bức ảnh của tác giả mất cách đây 90 năm mới thuộc Public Domain.',
  },
  {
    id: 'iig_44',
    source: 'iig',
    obj: 3,
    unit: 13,
    type: 'multiple',
    selectCount: 2,
    question:
      'Câu 44 (IIG): Giáo viên yêu cầu bạn sử dụng nội dung có giấy phép Creative Commons (CC) cho bài thuyết trình. Hai phát biểu nào đúng về Creative Commons? (Chọn 2 đáp án)',
    options: [
      'Creative Commons là một phần mềm chỉnh sửa ảnh nghệ thuật',
      'Creative Commons là một tổ chức phi lợi nhuận hỗ trợ chia sẻ các tác phẩm sáng tạo hợp pháp',
      'Creative Commons xóa bỏ hoàn toàn quyền tác giả của người sáng tạo',
      'Cung cấp các loại giấy phép miễn phí cho công chúng sử dụng tác phẩm theo điều kiện quy định',
      'Creative Commons là công ty thương mại chuyên bán bản quyền âm nhạc',
    ],
    answer: [1, 3],
    explanation:
      'Creative Commons (CC) là tổ chức phi lợi nhuận cung cấp bộ giấy phép chuẩn miễn phí cho phép tác giả chia sẻ tác phẩm với cộng đồng trong khi vẫn bảo lưu bản quyền và yêu cầu ghi công.',
  },
  {
    id: 'iig_45',
    source: 'iig',
    obj: 3,
    unit: 13,
    type: 'single',
    question:
      'Câu 45 (IIG): Hành động nào sau đây được phép thực hiện hợp pháp theo giấy phép Creative Commons Ghi công (CC-BY)?',
    options: [
      'Sử dụng một bức ảnh vào bài thuyết trình lớp học và ghi rõ tên nhiếp ảnh gia mà không cần xin phép riêng trước',
      'Nộp tác phẩm của người khác dưới tên của chính bạn trong một cuộc thi nghệ thuật',
      'Đăng tải ý kiến cá nhân lên diễn đàn mà không liên quan đến giấy phép CC',
      'Phân phối lại bài hát của tác giả trên mạng mà cố tình xóa bỏ tên tác giả',
    ],
    answer: 0,
    explanation:
      'Giấy phép CC-BY (Attribution) cho phép mọi người sao chép, trình chiếu và phân phối tác phẩm mà không cần xin phép trước, với điều kiện BẮT BUỘC phải ghi công (nêu tên) tác giả gốc.',
  },
  {
    id: 'iig_46',
    source: 'iig',
    obj: 4,
    unit: 32,
    type: 'multiple',
    selectCount: 2,
    question:
      'Câu 46 (IIG): Khi viết bài nghiên cứu, bạn cần phân biệt giữa Ghi công (Attribution) và Tham chiếu/Trích dẫn (Referencing/Citation). Hai mô tả nào sau đây chính xác? (Chọn 2 đáp án)',
    options: [
      'Ghi công là việc mô tả kích thước tệp hình ảnh được chèn vào',
      'Ghi công (Attribution) là việc ghi nhận tên người tạo ra hình ảnh hoặc tác phẩm được sử dụng',
      'Tham chiếu chỉ dùng cho sách in giấy, không dùng cho trang web',
      'Tham chiếu (Referencing) là việc ghi nhận nguồn trong nội dung bài viết và liên kết tới danh mục tài liệu tham khảo (Bibliography)',
      'Tham chiếu là việc mua lại toàn bộ bản quyền tác phẩm',
      'Ghi công chỉ bắt buộc khi tác phẩm đã hết hạn bản quyền',
    ],
    answer: [1, 3],
    explanation:
      'Ghi công (Attribution) là nêu rõ tác giả sáng tạo gốc (thường dùng cho ảnh, đồ họa, CC); Tham chiếu (Referencing) là trích dẫn nguồn trong văn bản và liệt kê chi tiết trong danh mục tài liệu tham khảo.',
  },
  {
    id: 'iig_47',
    source: 'iig',
    obj: 4,
    unit: 32,
    type: 'single',
    question:
      'Câu 47 (IIG): Mục đích chính của việc trích dẫn nguồn và ghi nhận tài liệu tham khảo trong bài nghiên cứu là gì?',
    options: [
      'Để bài viết trông dài hơn và đạt đủ số trang yêu cầu',
      'Để tác giả gốc tự động nhận được tiền bản quyền từ trường học',
      'Để chuyển quyền sở hữu bài viết của bạn sang cho tác giả gốc',
      'Để công nhận đóng góp trí tuệ của tác giả gốc, tăng độ tin cậy cho bài viết và tránh hành vi đạo văn',
    ],
    answer: 3,
    explanation:
      'Trích dẫn tài liệu tham khảo thể hiện sự trung thực học thuật, tôn trọng quyền sở hữu trí tuệ của tác giả gốc, giúp người đọc kiểm chứng thông tin và tránh vi phạm đạo văn (Plagiarism).',
  },
  {
    id: 'iig_48',
    source: 'iig',
    obj: 4,
    unit: 32,
    type: 'single',
    question:
      'Câu 48 (IIG): Công cụ nào hiệu quả nhất để tìm kiếm và xác định vị trí các nguồn tài liệu tham khảo trực tuyến phục vụ nghiên cứu?',
    options: [
      'Công cụ tìm kiếm (Search Engines như Google, Google Scholar, Bing)',
      'Chỉ hỏi thăm thông tin qua tin nhắn cá nhân',
      'Mở trình soạn thảo Notepad',
      'Chỉ tìm kiếm trong thư mục Downloads trên máy tính',
    ],
    answer: 0,
    explanation:
      'Các công cụ tìm kiếm (Search Engines) lập chỉ mục hàng tỷ trang web, bài báo khoa học và tài liệu trực tuyến giúp bạn nhanh chóng tìm ra nguồn tham khảo gốc.',
  },
  {
    id: 'iig_49',
    source: 'iig',
    obj: 4,
    unit: 32,
    type: 'multiple',
    selectCount: 3,
    question:
      'Câu 49 (IIG): Khi trích dẫn thông tin từ một trang web, ba thông tin quan trọng nào cần có trong phần trích dẫn/tuyên bố truy cập? (Chọn 3 đáp án)',
    options: [
      'Tên tác giả hoặc tổ chức phát hành nội dung',
      'Màu nền chủ đạo của trang web đó',
      'Từ khóa bạn đã gõ vào thanh tìm kiếm',
      'Ngày tháng bạn đã truy cập trang web đó',
      'Dung lượng bộ nhớ RAM của máy tính',
      'Địa chỉ URL đầy đủ của trang web',
    ],
    answer: [0, 3, 5],
    explanation:
      'Trích dẫn nguồn trực tuyến chuẩn xác cần nêu rõ: Tên tác giả/tổ chức, tiêu đề bài viết, ngày xuất bản, ngày bạn truy cập (vì nội dung web có thể thay đổi) và địa chỉ URL cụ thể.',
  },
  {
    id: 'iig_50',
    source: 'iig',
    obj: 4,
    unit: 32,
    type: 'single',
    question:
      'Câu 50 (IIG): Bạn trích dẫn bài viết từ trang web Công viên Quốc gia Yellowstone: "Dịch vụ Công viên Quốc gia, tháng 3 năm 2020, Công viên Quốc gia Yellowstone: Động đất, Truy cập ngày 1 tháng 7 năm 2020 từ trang web: [___]". Thông tin nào cần điền vào cuối trích dẫn?',
    options: [
      'https://www.nps.gov/yell/learn/nature/earthquakes.htm',
      'Google Search Engine',
      'Windows 10 Enterprise',
      'Yellowstone Park ID, MT, WY',
    ],
    answer: 0,
    explanation:
      'Cuối phần tuyên bố truy cập nguồn trực tuyến bắt buộc phải cung cấp đường dẫn URL chính xác dẫn tới bài viết được trích dẫn.',
  },
  {
    id: 'iig_51',
    source: 'iig',
    obj: 4,
    unit: 32,
    type: 'matrix',
    question:
      'Câu 51 (IIG): Hãy chọn Đúng (Bắt buộc phải trích dẫn nguồn) hoặc Sai (Không cần trích dẫn) cho từng tình huống sau:',
    rows: [
      {
        text: '1. Bạn tự viết đoạn văn nêu lên suy nghĩ và quan điểm cá nhân của chính bạn.',
        ans: false,
      },
      {
        text: '2. Bạn sao chép một đoạn phân tích số liệu từ một trang web nghiên cứu.',
        ans: true,
      },
      {
        text: '3. Bạn thuật lại bằng lời văn của mình một sự kiện thời sự phổ biến vừa xem trên bản tin.',
        ans: false,
      },
      {
        text: '4. Bạn trích dẫn nguyên văn lời một bài hát vào trong bài viết của mình.',
        ans: true,
      },
    ],
    explanation:
      'Quan điểm cá nhân tự viết và kiến thức thời sự phổ thông không cần trích dẫn; nhưng khi sao chép đoạn văn từ web hoặc trích dẫn lời bài hát của người khác thì bắt buộc phải ghi nguồn.',
  },
  {
    id: 'iig_52',
    source: 'iig',
    obj: 4,
    unit: 24,
    type: 'hotspot',
    uiTemplate: 'word_ui',
    correctZone: 'qat_save',
    question:
      'Câu 52 (IIG - Thực hành UI): Bạn đang chỉnh sửa một tài liệu Microsoft Word đã lưu trước đó. Hãy nhấp vào biểu tượng trên giao diện dưới đây để lưu nhanh các thay đổi hiện tại:',
    explanation:
      'Biểu tượng đĩa mềm (Save) nằm ở góc trên bên trái trên thanh công cụ truy cập nhanh (Quick Access Toolbar - QAT) giúp lưu nhanh mọi thay đổi (phím tắt Ctrl + S).',
  },
  {
    id: 'iig_53',
    source: 'iig',
    obj: 4,
    unit: 7,
    type: 'multiple',
    selectCount: 3,
    question:
      'Câu 53 (IIG): Bạn vừa mua điện thoại thông minh mới và bật sao lưu đám mây (Cloud Backup). Ba loại dữ liệu cá nhân quan trọng nào nên được sao lưu thường xuyên? (Chọn 3 đáp án)',
    options: [
      'Hình ảnh và video cá nhân',
      'Các tin nhắn quan trọng',
      'Các tệp cài đặt tạm thời của hệ thống',
      'Danh bạ liên hệ (Contacts)',
      'Mã số seri phần cứng của thẻ SIM',
      'Tệp nhân hệ điều hành gốc',
    ],
    answer: [0, 1, 3],
    explanation:
      'Hình ảnh, tin nhắn và danh bạ là những dữ liệu cá nhân độc nhất không thể tải lại từ cửa hàng ứng dụng nếu mất máy, do đó cần sao lưu đám mây định kỳ.',
  },
  {
    id: 'iig_54',
    source: 'iig',
    obj: 4,
    unit: 7,
    type: 'matrix',
    question:
      'Câu 54 (IIG): Hãy chọn Đúng hoặc Sai cho mỗi phát biểu liên quan đến quy tắc và thực hành tốt khi đặt tên tập tin:',
    rows: [
      {
        text: '1. Tên tập tin bắt buộc phải có dấu cách (khoảng trắng) giữa các từ.',
        ans: false,
      },
      {
        text: '2. Không được sử dụng các ký tự đặc biệt như \\ / : * ? " < > | trong tên tập tin.',
        ans: true,
      },
      {
        text: '3. Nếu đưa ngày tháng vào tên tệp để sắp xếp theo thời gian, nên dùng định dạng chuẩn YYYY-MM-DD.',
        ans: true,
      },
      { text: '4. Hệ điều hành không cho phép đặt chữ số trong tên tập tin.', ans: false },
      {
        text: '5. Không nên viết HOA toàn bộ tên tập tin để tránh gây khó đọc.',
        ans: true,
      },
    ],
    explanation:
      'Tên tệp không bắt buộc có khoảng trắng (thường dùng gạch dưới _ hoặc gạch ngang -), cấm 9 ký tự đặc biệt của hệ thống, nên dùng định dạng ngày YYYY-MM-DD và tránh viết hoa toàn bộ.',
  },
  {
    id: 'iig_55',
    source: 'iig',
    obj: 4,
    unit: 27,
    type: 'multiple',
    selectCount: 2,
    question:
      'Câu 55 (IIG): Bài thuyết trình hoặc tài liệu của bạn yêu cầu định hướng trang nằm ngang. Hai mô tả nào sau đây chính xác về hướng trang? (Chọn 2 đáp án)',
    options: [
      'Portrait là hướng trang nằm ngang',
      'Landscape là hướng trang nằm ngang (chiều rộng lớn hơn chiều cao)',
      'Portrait là hướng trang in chéo góc',
      'Khi chọn Landscape, nội dung sẽ trình bày theo chiều ngang của tờ giấy',
      'Landscape là hướng trang thẳng đứng',
      'Cả Portrait và Landscape đều có kích thước như nhau',
    ],
    answer: [1, 3],
    explanation:
      'Trong thiết lập trang (Page Setup), Portrait là hướng dọc (đứng) và Landscape là hướng nằm ngang (chiều rộng lớn hơn chiều cao).',
  },
  {
    id: 'iig_56',
    source: 'iig',
    obj: 4,
    unit: 33,
    type: 'single',
    question:
      'Câu 56 (IIG): Thuật ngữ tiếng Anh chuẩn trong tùy chọn in ấn dùng để chỉ việc "in hai mặt giấy" là gì?',
    options: [
      'Duplex printing',
      'Simplex printing',
      'Collated printing',
      'Gutter margin printing',
    ],
    answer: 0,
    explanation:
      'Duplex printing là chế độ in hai mặt tự động hoặc thủ công trên cùng một tờ giấy; Simplex printing là in một mặt.',
  },
  {
    id: 'iig_57',
    source: 'iig',
    obj: 4,
    unit: 30,
    type: 'hotspot',
    uiTemplate: 'ppt_ui',
    correctZone: 'ppt_design',
    question:
      'Câu 57 (IIG - Thực hành UI): Trong Microsoft PowerPoint, bạn muốn thay đổi kích thước trang chiếu (Slide Size) sang khổ giấy Letter hoặc Widescreen trước khi in. Hãy nhấp chọn đúng thẻ (Tab) trên thanh Ribbon:',
    explanation:
      'Thẻ Design (nhóm Customize -> lệnh Slide Size) là nơi cho phép chuyển đổi kích thước trang chiếu giữa Standard (4:3), Widescreen (16:9) hoặc Custom Slide Size.',
  },
  {
    id: 'iig_58',
    source: 'iig',
    obj: 4,
    unit: 33,
    type: 'multiple',
    selectCount: 2,
    question:
      'Câu 58 (IIG): Hai thông số tùy chỉnh nào sau đây thường được thiết lập trong hộp thoại Print (In ấn)? (Chọn 2 đáp án)',
    options: [
      'Tự động dịch toàn bộ tài liệu sang ngôn ngữ khác',
      'Chọn phạm vi trang cần in (Print Range / Custom Range)',
      'Chọn số trang chiếu/tài liệu in trên mỗi mặt giấy (Slides/Pages per sheet)',
      'Tự động thay đổi cỡ chữ toàn bộ văn bản',
      'Chỉnh sửa lại lỗi chính tả trước khi xuất ra giấy',
    ],
    answer: [1, 2],
    explanation:
      'Trong giao diện Print, người dùng thường thiết lập máy in, số bản sao (Copies), phạm vi trang in (Pages/Slides) và bố cục số trang trên một tờ giấy (Handouts / Pages per sheet).',
  },
  {
    id: 'iig_59',
    source: 'iig',
    obj: 4,
    unit: 33,
    type: 'multiple',
    selectCount: 2,
    question:
      'Câu 59 (IIG): Hai lựa chọn nào sau đây là các phương thức/đích đến hợp lệ khi thực hiện lệnh In (Print)? (Chọn 2 đáp án)',
    options: [
      'In trực tiếp vào một địa chỉ Email',
      'In nội dung trang web từ trình duyệt (Print from web)',
      'In xuất ra tập tin định dạng PDF (Microsoft Print to PDF)',
      'In trực tiếp dữ liệu lên đĩa DVD',
      'In không cần trình điều khiển',
    ],
    answer: [1, 2],
    explanation:
      'Bạn có thể in nội dung trực tiếp từ trình duyệt web ra máy in vật lý hoặc chọn máy in ảo "Print to PDF" để lưu tài liệu thành tệp PDF giữ nguyên bố cục.',
  },
  {
    id: 'iig_60',
    source: 'iig',
    obj: 5,
    unit: 16,
    type: 'matrix',
    question:
      'Câu 60 (IIG): Hãy chọn Đúng hoặc Sai cho các phát biểu về đặc điểm của các nền tảng mạng xã hội sau:',
    rows: [
      {
        text: '1. LinkedIn là mạng xã hội chuyên nghiệp dành cho kết nối nghề nghiệp và tìm kiếm việc làm.',
        ans: true,
      },
      {
        text: '2. Twitter (X) yêu cầu mọi bài đăng phải dài tối thiểu 1.000 từ.',
        ans: false,
      },
      {
        text: '3. YouTube chỉ cho phép xem video chứ không cho phép người dùng bình luận hay chia sẻ.',
        ans: false,
      },
      {
        text: '4. WeChat được mô tả là "siêu ứng dụng cho mọi thứ" phổ biến tại Trung Quốc.',
        ans: true,
      },
      {
        text: '5. Trong Snapchat, hình ảnh và tin nhắn ("Snaps") chỉ hiển thị trong thời gian ngắn rồi biến mất.',
        ans: true,
      },
      {
        text: '6. Pinterest hoạt động chủ yếu thông qua việc ghim và chia sẻ hình ảnh/ý tưởng trực quan.',
        ans: true,
      },
    ],
    explanation:
      'LinkedIn dùng cho nghề nghiệp; WeChat là siêu ứng dụng đa năng; Snapchat nổi tiếng với tin nhắn tự hủy; Pinterest chia sẻ bảng ghim hình ảnh. Twitter chuyên đăng tin ngắn (Tweets) và YouTube cho phép bình luận/chia sẻ.',
  },
  {
    id: 'iig_61',
    source: 'iig',
    obj: 5,
    unit: 17,
    type: 'multiple',
    selectCount: 2,
    question:
      'Câu 61 (IIG): Bạn vừa tạo tài khoản trên một mạng xã hội mới. Hai điều quan trọng nào bạn cần lưu ý trước khi đăng và chia sẻ nội dung? (Chọn 2 đáp án)',
    options: [
      'Bạn có quyền đăng bất cứ nội dung gì bất kể pháp luật',
      'Tất cả các mạng xã hội đều áp dụng chung một bộ quy tắc giống hệt nhau',
      'Mỗi mạng xã hội đều có tiêu chuẩn cộng đồng và nguyên tắc riêng mà bạn phải tuân thủ',
      'Yêu cầu độ tuổi tối thiểu trên mọi mạng xã hội luôn là 18 tuổi',
      'Yêu cầu về độ tuổi tối thiểu có thể khác nhau tùy theo từng nền tảng mạng xã hội',
    ],
    answer: [2, 4],
    explanation:
      'Mỗi nền tảng mạng xã hội (Facebook, TikTok, LinkedIn, YouTube...) đều có Điều khoản dịch vụ, tiêu chuẩn cộng đồng và quy định độ tuổi tối thiểu riêng biệt.',
  },
  {
    id: 'iig_62',
    source: 'iig',
    obj: 5,
    unit: 17,
    type: 'matrix',
    question:
      'Câu 62 (IIG): Chọn Đúng hoặc Sai cho mỗi phát biểu về Chính sách sử dụng chấp nhận được (Acceptable Use Policy - AUP):',
    rows: [
      {
        text: '1. AUP trong trường học thường bao gồm các quy định nghiêm cấm hành vi bắt nạt trực tuyến.',
        ans: true,
      },
      {
        text: '2. AUP là văn bản quy định những việc được phép và không được phép làm khi sử dụng mạng/máy tính của trường học hoặc cơ quan.',
        ans: true,
      },
      {
        text: '3. AUP tại trường học và doanh nghiệp thường quy định cả việc truy cập các trang mạng xã hội.',
        ans: true,
      },
      {
        text: '4. Vi phạm AUP có thể dẫn đến hình phạt đình chỉ hoặc xóa tài khoản truy cập của người dùng.',
        ans: true,
      },
      {
        text: '5. AUP dành cho người lớn luôn giống hệt với chính sách dành cho trẻ vị thành niên.',
        ans: false,
      },
      {
        text: '6. AUP không thể hạn chế bất cứ điều gì bạn đăng lên mạng trường học vì quyền tự do cá nhân.',
        ans: false,
      },
    ],
    explanation:
      'AUP là bộ quy tắc ràng buộc bắt buộc khi dùng hạ tầng mạng của tổ chức/ISP; vi phạm AUP sẽ bị thu hồi quyền truy cập hoặc kỷ luật.',
  },
  {
    id: 'iig_63',
    source: 'iig',
    obj: 5,
    unit: 18,
    type: 'matching',
    question:
      'Câu 63 (IIG): Ghép nối từng công cụ tương tác kỹ thuật số với tình huống sử dụng phù hợp nhất:',
    left: [
      'A. Text Message (Tin nhắn văn bản)',
      'B. Live Chat (Trò chuyện trực tuyến)',
      'C. Email (Thư điện tử)',
      'D. Video Conferencing (Hội nghị truyền hình)',
    ],
    right: [
      '1. Tổ chức họp nhóm trực tiếp có hình ảnh giữa các thành viên ở xa nhau.',
      '2. Liên hệ nhanh với bộ phận chăm sóc khách hàng trên website để được hỗ trợ tức thì.',
      '3. Gửi tài liệu và hướng dẫn chi tiết từng bước cho đối tác về một dự án.',
      '4. Nhắn tin ngắn gọn báo cho bạn bè biết bạn sẽ đến trễ vài phút.',
    ],
    answer: [3, 1, 2, 0],
    explanation:
      'Text Message dùng cho thông báo ngắn tức thời (4); Live Chat dùng hỗ trợ trực tuyến trên web (2); Email dùng gửi hướng dẫn chi tiết, trang trọng (3); Video Conferencing dùng họp nhóm từ xa (1).',
  },
  {
    id: 'iig_64',
    source: 'iig',
    obj: 5,
    unit: 35,
    type: 'matrix',
    question:
      'Câu 64 (IIG): Đánh giá các hành vi tương tác kỹ thuật số sau. Chọn Đúng (Nên làm / Lịch sự) hoặc Sai (Không nên làm):',
    rows: [
      { text: '1. Gửi email hoặc nhắn tin bằng TẤT CẢ CÁC CHỮ CÁI VIẾT HOA.', ans: false },
      {
        text: '2. Đăng quảng cáo bán hàng vào một nhóm học tập Facebook không liên quan.',
        ans: false,
      },
      {
        text: '3. Sử dụng dấu câu, chính tả và định dạng văn bản rõ ràng, chuẩn mực.',
        ans: true,
      },
      {
        text: '4. Thể hiện sự tôn trọng bằng cách diễn đạt bài đăng và bình luận mang tính xây dựng, không đối đầu.',
        ans: true,
      },
    ],
    explanation:
      'Viết hoa toàn bộ bị coi là la hét trên mạng và quảng cáo sai chỗ là hành vi Spam. Dùng dấu câu chuẩn và diễn đạt tôn trọng là chuẩn mực Netiquette.',
  },
  {
    id: 'iig_65',
    source: 'iig',
    obj: 5,
    unit: 18,
    type: 'matching',
    question:
      'Câu 65 (IIG): Ghép nối mỗi trường và tùy chọn phản hồi Email với chức năng chính xác:',
    left: ['A. Reply', 'B. To', 'C. Reply All', 'D. Bcc', 'E. Cc', 'F. Forward'],
    right: [
      '1. Đưa thêm sếp của bạn vào nhận bản sao phản hồi (mọi người đều thấy địa chỉ).',
      '2. Gửi bản sao bí mật cho người nhận mà những người nhận khác không biết.',
      '3. Gửi phản hồi cho người gửi và tất cả mọi người có tên trong trường To và Cc.',
      '4. Chuyển tiếp một email bạn vừa nhận được cho một người khác.',
      '5. Chỉ gửi thư trả lời cho duy nhất người đã gửi email cho bạn.',
      '6. Xác định người nhận thư chính khi soạn email mới.',
    ],
    answer: [4, 5, 2, 1, 0, 3],
    explanation:
      'Reply trả lời riêng người gửi (5); To là người nhận chính (6); Reply All trả lời tất cả (3); Bcc gửi bản sao ẩn danh (2); Cc gửi bản sao công khai (1); Forward chuyển tiếp thư (4).',
  },
  {
    id: 'iig_66',
    source: 'iig',
    obj: 6,
    unit: 34,
    type: 'matrix',
    question:
      'Câu 66 (IIG): Chọn Đúng hoặc Sai cho các phát biểu liên quan đến cộng tác kỹ thuật số (Digital Collaboration):',
    rows: [
      {
        text: '1. Cộng tác kỹ thuật số là cách duy nhất để hình thành tình bạn thân thiết ngoài đời thực.',
        ans: false,
      },
      {
        text: '2. Cộng tác kỹ thuật số cho phép mọi người làm việc cùng nhau từ các vị trí địa lý khác nhau.',
        ans: true,
      },
      {
        text: '3. Cộng tác kỹ thuật số giúp dễ dàng mời các chuyên gia ở xa tham gia đóng góp cho dự án.',
        ans: true,
      },
      {
        text: '4. Hợp tác kỹ thuật số kém linh hoạt về thời gian và địa điểm hơn so với các cuộc họp trực tiếp truyền thống.',
        ans: false,
      },
    ],
    explanation:
      'Cộng tác số vượt qua rào cản địa lý, giúp kết nối chuyên gia toàn cầu và linh hoạt hơn nhiều so với họp mặt trực tiếp.',
  },
  {
    id: 'iig_67',
    source: 'iig',
    obj: 6,
    unit: 34,
    type: 'multiple',
    selectCount: 2,
    question:
      'Câu 67 (IIG): Hai phát biểu nào sau đây đúng khi phân biệt truyền thông đồng bộ (Synchronous) và không đồng bộ (Asynchronous)? (Chọn 2 đáp án)',
    options: [
      'Giao tiếp đồng bộ là công nghệ lỗi thời hiện không còn ai sử dụng',
      'Truyền thông không đồng bộ luôn tốn kém chi phí hơn đồng bộ',
      'Truyền thông không đồng bộ luôn cho phản hồi ngay lập tức trong 1 giây',
      'Giao tiếp đồng bộ diễn ra trực tiếp theo thời gian thực (Real-time), ví dụ như cuộc gọi thoại hoặc họp video',
      'Giao tiếp không đồng bộ không diễn ra đồng thời theo thời gian thực, ví dụ như gửi Email hoặc đăng bài diễn đàn',
    ],
    answer: [3, 4],
    explanation:
      'Đồng bộ (Synchronous) diễn ra tức thời cùng lúc (gọi điện, họp video, chat trực tiếp); Không đồng bộ (Asynchronous) có độ trễ thời gian (Email, Forum).',
  },
  {
    id: 'iig_68',
    source: 'iig',
    obj: 6,
    unit: 34,
    type: 'single',
    question:
      'Câu 68 (IIG): Bạn vừa viết xong một bài blog về cuộc thi Hội chợ Khoa học và muốn đăng lên website trường. Phương pháp cộng tác hiệu quả nào giúp bạn nhận góp ý chỉnh sửa trước khi xuất bản chính thức?',
    options: [
      'Đăng công khai ngay lập tức rồi mới nhờ mọi người sửa lỗi sau',
      'Gửi thư giấy qua đường bưu điện cho ban tổ chức',
      'Thuê dịch vụ đánh giá trả phí (Paid review)',
      'Sử dụng đánh giá ngang hàng (Peer review) thông qua chia sẻ tài liệu trực tuyến để bạn bè/giáo viên nhận xét',
    ],
    answer: 3,
    explanation:
      'Đánh giá ngang hàng (Peer review) trên các công cụ cộng tác trực tuyến giúp đồng nghiệp/bạn học xem xét, góp ý và hoàn thiện nội dung trước khi công bố.',
  },
  {
    id: 'iig_69',
    source: 'iig',
    obj: 6,
    unit: 35,
    type: 'single',
    question:
      'Câu 69 (IIG): Bạn đang viết email cho các thành viên trong nhóm về dự án của lớp. Câu nào dưới đây thể hiện nghi thức kỹ thuật số (Netiquette) lịch sự và chuyên nghiệp nhất?',
    options: [
      'Chào mọi người! Vui lòng gửi ý tưởng của các bạn bằng cách dùng "Reply All" để cả nhóm cùng thảo luận. Cảm ơn!',
      'Này lũ ngốc, tuần sau nộp bài rồi đấy, lo mà làm cho nhanh lên.',
      'u guys r so spcl 2 me. My new BFFs!!!',
      'CHÀO CÁC BẠN, ĐÂY LÀ HƯỚNG DẪN DỰ ÁN TÔI MỚI NHẬN ĐƯỢC TỪ THẦY GIÁO.',
    ],
    answer: 0,
    explanation:
      'Email chuyên nghiệp cần lời chào lịch sự, ngôn ngữ chuẩn mực (không dùng từ xúc phạm hay tiếng lóng textspeak) và không viết HOA toàn bộ câu.',
  },
  {
    id: 'iig_70',
    source: 'iig',
    obj: 6,
    unit: 35,
    type: 'single',
    question:
      'Câu 70 (IIG): Khi tham gia lớp học trực tuyến qua phần mềm họp video từ nhà, hành vi nào sau đây thể hiện đúng nghi thức cộng tác trực quan (Visual Collaboration)?',
    options: [
      'La hét thật to để át tiếng của các bạn khác',
      'Vừa nằm trên giường vừa ăn uống trong lúc bật camera',
      'Mặc trang phục tùy tiện thiếu lịch sự vì đang ở nhà',
      'Khi đến lượt phát biểu, hãy tự giới thiệu ngắn gọn, nói rõ ràng và nhìn vào camera/màn hình một cách tập trung',
    ],
    answer: 3,
    explanation:
      'Trong cộng tác trực quan qua video, cần giữ thái độ lịch sự, tắt mic khi nghe, giới thiệu ngắn gọn khi phát biểu và duy trì giao tiếp ánh mắt tập trung.',
  },
  {
    id: 'iig_71',
    source: 'iig',
    obj: 6,
    unit: 35,
    type: 'single',
    question:
      'Câu 71 (IIG): Khi tham gia cuộc họp lớp ảo có bật camera, mọi người đều có thể nhìn thấy hình ảnh của bạn. Bạn cần đặc biệt chú ý kiểm soát yếu tố nào sau đây?',
    options: [
      'Biểu cảm khuôn mặt, ánh mắt và ngôn ngữ cơ thể (tư thế ngồi)',
      'Mặc áo cổ vũ đội bóng yêu thích thật sặc sỡ',
      'Nét chữ viết tay trên vở nháp cá nhân',
      'Tắt màn hình máy tính để không nhìn thấy giáo viên',
    ],
    answer: 0,
    explanation:
      'Vì camera truyền tải hình ảnh trực tiếp nên biểu cảm khuôn mặt, tư thế ngồi và ngôn ngữ cơ thể thể hiện sự tôn trọng và tập trung của bạn với cuộc họp.',
  },
  {
    id: 'iig_72',
    source: 'iig',
    obj: 7,
    unit: 20,
    type: 'matching',
    question:
      'Câu 72 (IIG): Ghép nối mỗi mối đe dọa an ninh mạng với mô tả hoạt động chính xác của nó:',
    left: [
      'A. Virus',
      'B. Spyware (Phần mềm gián điệp)',
      'C. Malware (Phần mềm độc hại)',
      'D. Trojan',
      'E. Phishing (Tấn công giả mạo)',
      'F. Ransomware (Mã độc tống tiền)',
    ],
    right: [
      '1. Phần mềm độc hại ngụy trang dưới dạng ứng dụng hữu ích để đánh lừa nạn nhân cài đặt.',
      '2. Thuật ngữ chung chỉ mọi loại phần mềm gây hại như virus, worm, trojan, spyware, adware.',
      '3. Bí mật cài vào máy để thu thập thông tin cá nhân, mật khẩu mà chủ sở hữu không biết.',
      '4. Mã hóa toàn bộ dữ liệu trên máy tính và đòi nạn nhân trả tiền chuộc để mở khóa.',
      '5. Chương trình độc hại tự sao chép bằng cách lây nhiễm vào các tệp/chương trình khác.',
      '6. Giả mạo tổ chức uy tín qua email/web để đánh lừa người dùng tiết lộ mật khẩu, thẻ tín dụng.',
    ],
    answer: [4, 2, 1, 0, 5, 3],
    explanation:
      'Virus lây nhiễm tệp (5); Spyware theo dõi đánh cắp thông tin (3); Malware là tên gọi chung của mã độc (2); Trojan ngụy trang mở cửa hậu (1); Phishing giả mạo lừa đảo (6); Ransomware mã hóa đòi tiền chuộc (4).',
  },
  {
    id: 'iig_73',
    source: 'iig',
    obj: 7,
    unit: 22,
    type: 'single',
    question:
      'Câu 73 (IIG): Sau khi dọn sạch phần mềm độc hại trên máy tính, bạn muốn tăng cường quyền riêng tư và ngăn các trang web theo dõi hành vi duyệt web của mình. Giải pháp nào hiệu quả nhất?',
    options: [
      'Chỉ cần đổi hình nền máy tính',
      'Xóa toàn bộ dấu trang (Bookmarks)',
      'Sử dụng tiện ích mở rộng chống theo dõi (Anti-tracking) và chặn Cookie bên thứ ba trên trình duyệt',
      'Áp dụng giấy phép Creative Commons cho ổ cứng',
    ],
    answer: 2,
    explanation:
      'Tiện ích chống theo dõi (Anti-tracking extensions) và tính năng chặn Third-party Cookies giúp ngăn chặn các mạng quảng cáo thu thập lịch sử duyệt web của bạn.',
  },
  {
    id: 'iig_74',
    source: 'iig',
    obj: 7,
    unit: 19,
    type: 'single',
    question:
      'Câu 74 (IIG): Bạn vừa bị lộ mật khẩu và cần tạo một mật khẩu mới an toàn hơn. Mật khẩu nào sau đây mạnh nhất?',
    options: ['pa$$w0rd', 'Love-U', '1234ABCD', '8675309'],
    answer: 0,
    explanation:
      '"pa$$w0rd" có độ dài 8 ký tự và kết hợp đầy đủ chữ cái thường, ký tự đặc biệt ($$) và chữ số (0), mạnh hơn hẳn các chuỗi chỉ có chữ/số hoặc quá ngắn.',
  },
  {
    id: 'iig_75',
    source: 'iig',
    obj: 7,
    unit: 19,
    type: 'single',
    question:
      'Câu 75 (IIG): Đầu năm học mới, bạn cần tạo mật khẩu cho tài khoản mạng của trường. Nguyên tắc nào sau đây bắt buộc phải áp dụng?',
    options: [
      'Dùng tên người bạn thân nhất để không bao giờ quên',
      'Dùng tên linh vật đội thể thao yêu thích',
      'Có độ dài tối thiểu 8 ký tự, kết hợp chữ hoa, chữ thường, chữ số và ký tự đặc biệt',
      'Dùng ngày tháng năm sinh hoặc số căn cước để dễ nhận diện',
    ],
    answer: 2,
    explanation:
      'Mật khẩu an toàn chuẩn IC3 GS6 phải có tối thiểu 8 ký tự (khuyến nghị 12–15 ký tự), kết hợp đủ 4 nhóm ký tự và tuyệt đối không chứa thông tin cá nhân dễ đoán.',
  },
  {
    id: 'iig_76',
    source: 'iig',
    obj: 7,
    unit: 19,
    type: 'hotspot',
    uiTemplate: 'login_ui',
    correctZone: 'login_forgot_pw',
    question:
      'Câu 76 (IIG - Thực hành UI): Bạn nghi ngờ mật khẩu dùng chung của mình đã bị lộ trên mạng xã hội nên muốn đặt lại mật khẩu cho tài khoản ngân hàng. Hãy nhấp chọn đúng liên kết chức năng trên giao diện đăng nhập dưới đây:',
    explanation:
      'Để khôi phục hoặc đặt lại mật khẩu bị lộ/quên trên trang đăng nhập trực tuyến, bạn phải nhấp vào liên kết "Forgot Password?".',
  },
  {
    id: 'iig_77',
    source: 'iig',
    obj: 7,
    unit: 19,
    type: 'hotspot',
    uiTemplate: 'win10_start_ui',
    correctZone: 'win_account',
    question:
      'Câu 77 (IIG - Thực hành UI): Bạn đang làm việc trên Windows 10 và muốn rời bàn đi ăn trưa 1 tiếng nhưng không muốn đóng các ứng dụng đang mở. Hãy nhấp vào biểu tượng trên Start Menu để tìm tùy chọn khóa máy (Lock):',
    explanation:
      'Trong Start Menu của Windows 10, nhấp vào biểu tượng Tài khoản người dùng (Account) ở cạnh trái sẽ hiển thị các tùy chọn Lock (Khóa màn hình - phím tắt Win + L) và Sign out.',
  },
  {
    id: 'iig_78',
    source: 'iig',
    obj: 7,
    unit: 22,
    type: 'ordering',
    question:
      'Câu 78 (IIG): Sắp xếp đúng thứ tự 4 bước để xóa dữ liệu duyệt web (Cache, Cookie, History) trong hầu hết các trình duyệt web:',
    items: [
      '1. Nhấp vào biểu tượng Menu ba chấm (...) ở góc trên bên phải trình duyệt',
      '2. Chọn Settings (Cài đặt) hoặc Options',
      '3. Chọn mục Privacy & Security (Quyền riêng tư và bảo mật)',
      '4. Chọn loại dữ liệu trình duyệt muốn xóa (Clear browsing data)',
    ],
    answer: [0, 1, 2, 3],
    explanation:
      'Quy trình chuẩn trên trình duyệt: Mở Menu (...) -> Settings -> Privacy & Security -> Clear browsing data (chọn Cache, Cookies, History).',
  },
  {
    id: 'iig_79',
    source: 'iig',
    obj: 7,
    unit: 22,
    type: 'matrix',
    question:
      'Câu 79 (IIG): Chọn Đúng hoặc Sai cho mỗi phát biểu về lưu trữ dữ liệu duyệt web:',
    rows: [
      {
        text: '1. Cookie có thể hữu ích như ghi nhớ trạng thái đăng nhập hoặc tùy chọn ngôn ngữ của bạn trên một trang web.',
        ans: true,
      },
      {
        text: '2. Lịch sử duyệt web (Browsing History) ghi lại danh sách các trang web bạn đã truy cập cùng thời gian truy cập.',
        ans: true,
      },
      {
        text: '3. Dấu trang (Bookmark) giúp lưu lại địa chỉ trang web yêu thích để mở lại nhanh chóng sau này.',
        ans: true,
      },
      {
        text: '4. Khi bạn lưu tùy chọn cá nhân trên trang web, thông tin đó luôn chỉ được lưu trên máy chủ của nhà mạng ISP.',
        ans: false,
      },
    ],
    explanation:
      'Cookie, Browsing History và Bookmark đều hoạt động đúng như mô tả. Tùy chọn trang web của người dùng thường được lưu cục bộ trong tệp Cookie trên chính trình duyệt của thiết bị.',
  },
  {
    id: 'iig_80',
    source: 'iig',
    obj: 7,
    unit: 22,
    type: 'single',
    question:
      'Câu 80 (IIG): Bạn bè của bạn cài một ứng dụng trên Smartphone có khả năng hiển thị vị trí của thiết bị trên bản đồ theo thời gian thực. Ứng dụng này sử dụng công nghệ gì?',
    options: [
      'Mapping offline',
      'Navigation Tracking (Theo dõi điều hướng / Định vị GPS)',
      'Ransomware',
      'Social Media Bookmarking',
    ],
    answer: 1,
    explanation:
      'Navigation Tracking (Theo dõi điều hướng/vị trí) sử dụng GPS, Wi-Fi và trạm phát sóng di động để xác định và chia sẻ tọa độ của thiết bị trên bản đồ.',
  },
  {
    id: 'iig_81',
    source: 'iig',
    obj: 7,
    unit: 22,
    type: 'multiple',
    selectCount: 2,
    question:
      'Câu 81 (IIG): Hai hoạt động trực tuyến phổ biến nào sau đây có thể làm lộ vị trí vật lý hiện tại của bạn thông qua tính năng theo dõi điều hướng? (Chọn 2 đáp án)',
    options: [
      'Thực hiện "Check-in" địa điểm thực tế của bạn trên mạng xã hội',
      'Đọc một bài báo khoa học trên trang web của trường',
      'Chơi một trò chơi xếp hình ngoại tuyến',
      'Soạn thảo văn bản trong Microsoft Word',
      'Đăng tải một bức ảnh chụp tự sướng (selfie) có gắn kèm thẻ vị trí (Geotag) ngay lúc vừa chụp',
    ],
    answer: [0, 4],
    explanation:
      'Tính năng Check-in địa điểm và đăng ảnh kèm dữ liệu vị trí (Location/Geotag) sẽ công khai chính xác nơi bạn đang có mặt, tiềm ẩn rủi ro mất an toàn cá nhân.',
  },
  {
    id: 'iig_82',
    source: 'iig',
    obj: 7,
    unit: 22,
    type: 'single',
    question:
      'Câu 82 (IIG): Lợi ích chính của việc sử dụng chế độ duyệt web riêng tư (Incognito / InPrivate Browsing) trên máy tính dùng chung là gì?',
    options: [
      'Tự động vô hiệu hóa hoàn toàn mật khẩu đăng nhập Windows của bạn',
      'Trình duyệt không lưu lại lịch sử duyệt web, cookie, dữ liệu biểu mẫu và tệp tạm thời trên máy sau khi đóng cửa sổ',
      'Ẩn hoàn toàn địa chỉ IP của bạn khỏi nhà cung cấp dịch vụ Internet (ISP) và quản trị mạng trường học',
      'Biến máy tính của bạn thành miễn nhiễm 100% trước mọi loại Virus',
    ],
    answer: 1,
    explanation:
      'Duyệt web ẩn danh (Incognito/InPrivate) ngăn trình duyệt lưu trữ lịch sử, cookie và dữ liệu biểu mẫu trên thiết bị cục bộ, rất hữu ích khi dùng máy tính công cộng (nhưng không ẩn hoạt động khỏi ISP hay quản trị mạng).',
  },
  {
    id: 'iig_83',
    source: 'iig',
    obj: 7,
    unit: 23,
    type: 'single',
    question:
      'Câu 83 (IIG): Hành vi nào sau đây là ví dụ điển hình của bắt nạt trực tuyến (Cyberbullying)?',
    options: [
      'Gửi lời góp ý lịch sự cho bài thuyết trình của bạn cùng lớp',
      'Liên tục gửi tin nhắn đe dọa, chế giễu hoặc đăng ảnh bôi nhọ người khác trên mạng xã hội',
      'Chặn một tài khoản gửi thư rác quảng cáo',
      'Báo cáo một bài viết vi phạm bản quyền',
    ],
    answer: 1,
    explanation:
      'Cyberbullying là hành vi sử dụng công nghệ số để cố ý đe dọa, làm nhục, cô lập hoặc gây tổn thương tinh thần cho người khác một cách lặp đi lặp lại.',
  },
  {
    id: 'iig_84',
    source: 'iig',
    obj: 7,
    unit: 35,
    type: 'single',
    question:
      'Câu 84 (IIG): Phát biểu nào sau đây là ví dụ của ngôn ngữ viết tắt và tiếng lóng trên mạng ("textspeak") cần tránh trong email học tập/công việc?',
    options: [
      '"Kính gửi Thầy/Cô, em xin nộp bài tập tuần 3."',
      '"u r gr8! thx 4 ur hlp b4 exam :)"',
      '"Trân trọng cảm ơn sự hỗ trợ của Quý công ty."',
      '"Vui lòng xem tệp báo cáo đính kèm."',
    ],
    answer: 1,
    explanation:
      'Textspeak là cách viết tắt thiếu chuẩn mực như "u" (you), "r" (are), "gr8" (great), "thx" (thanks) — chỉ nên dùng khi nhắn tin thân mật, không dùng trong môi trường học thuật hoặc chuyên nghiệp.',
  },
  {
    id: 'iig_85',
    source: 'iig',
    obj: 7,
    unit: 14,
    type: 'single',
    question:
      'Câu 85 (IIG): Tại sao bạn nên tránh tạo và đăng tải các hình ảnh chế ("meme") xúc phạm, chế giễu người khác lên mạng xã hội?',
    options: [
      'Vì mọi hình ảnh chế đều tự động xóa sau 5 phút',
      'Vì nội dung số tồn tại vĩnh viễn trên mạng, gây tổn thương lâu dài cho nạn nhân và làm xấu danh tiếng cá nhân của chính bạn',
      'Vì trình duyệt web không hỗ trợ hiển thị hình ảnh chế',
      'Vì chỉ có giáo viên mới được quyền đăng ảnh',
    ],
    answer: 1,
    explanation:
      'Hình ảnh xúc phạm có thể bị sao chép và lan truyền mãi mãi trên Internet, gây hậu quả tâm lý nghiêm trọng cho người bị hại và ảnh hưởng tiêu cực đến hồ sơ đạo đức của người đăng.',
  },
  {
    id: 'iig_86',
    source: 'iig',
    obj: 7,
    unit: 23,
    type: 'multiple',
    selectCount: 2,
    question:
      'Câu 86 (IIG): Bạn thường xuyên ngồi chơi game hoặc làm việc trên máy tính liên tục nhiều giờ mỗi ngày. Hai mối đe dọa sức khỏe thể chất phổ biến nhất là gì? (Chọn 2 đáp án)',
    options: [
      'Bàn phím tự động bốc cháy',
      'Các vấn đề về cơ xương khớp và chấn thương lặp lại (RSI - đau cổ tay, vai, lưng)',
      'Tăng chiều cao đột ngột',
      'Các vấn đề về thị lực (nhức mỏi mắt, khô mắt, suy giảm thị lực)',
      'Máy tính tự động xóa dữ liệu',
    ],
    answer: [1, 3],
    explanation:
      'Sử dụng máy tính liên tục không nghỉ ngơi và sai tư thế dẫn đến hai nhóm bệnh lý phổ biến nhất: hội chứng chấn thương căng thẳng lặp lại (RSI) ở cơ xương khớp và hội chứng thị giác màn hình (mỏi/khô mắt).',
  },
];
