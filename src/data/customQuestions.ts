import { HotspotQuestion, Question } from '../types/ic3';

// 50 Interactive UI Hotspot Questions (ui_1 .. ui_50)
export const CUSTOM_UI_QUESTIONS: HotspotQuestion[] = [
  {
    id: 'ui_1',
    source: 'custom',
    obj: 1,
    unit: 10,
    type: 'hotspot',
    uiTemplate: 'browser_ed',
    correctZone: 'url_bar',
    question:
      '[UI #1] Để truy cập một website mới bằng địa chỉ web (Uniform Resource Locator), bạn cần nhấp chuột vào khu vực nào trên trình duyệt?',
    explanation:
      'Thanh địa chỉ (Address Bar) là nơi người dùng nhập địa chỉ URL của website muốn truy cập và nhấn Enter.',
  },
  {
    id: 'ui_2',
    source: 'custom',
    obj: 3,
    unit: 11,
    type: 'hotspot',
    uiTemplate: 'browser_ed',
    correctZone: 'bookmark_star',
    question:
      '[UI #2] Bạn thường xuyên tra cứu dữ liệu trên trang web này và muốn lưu nhanh trang vào thanh dấu trang (Bookmark/Favorite). Hãy nhấp vào biểu tượng phù hợp:',
    explanation:
      'Biểu tượng hình ngôi sao (Bookmark this tab / Add to favorites) nằm ở góc phải thanh địa chỉ cho phép lưu nhanh trang web hiện tại.',
  },
  {
    id: 'ui_3',
    source: 'custom',
    obj: 3,
    unit: 12,
    type: 'hotspot',
    uiTemplate: 'browser_ed',
    correctZone: 'site_search',
    question:
      '[UI #3] Bạn chỉ muốn tìm kiếm tài liệu nằm bên trong trang web của Bộ Giáo dục (ed.gov) chứ không tìm trên toàn Internet. Hãy nhấp chọn công cụ phù hợp:',
    explanation:
      'Trường tìm kiếm nội bộ (Search Box) nằm ngay trên giao diện trang web chỉ tìm kiếm thông tin thuộc phạm vi website đó.',
  },
  {
    id: 'ui_4',
    source: 'custom',
    obj: 7,
    unit: 22,
    type: 'hotspot',
    uiTemplate: 'browser_ed',
    correctZone: 'browser_menu',
    question:
      '[UI #4] Để mở cửa sổ duyệt web ẩn danh (Incognito/InPrivate) hoặc truy cập mục Cài đặt xóa lịch sử duyệt web, bước đầu tiên bạn nhấp vào nút nào?',
    explanation:
      'Nút Menu tùy chỉnh (Settings and More / dấu ba chấm) ở góc trên bên phải mở ra trình đơn chứa New Incognito/InPrivate window, History và Settings.',
  },
  {
    id: 'ui_5',
    source: 'custom',
    obj: 4,
    unit: 24,
    type: 'hotspot',
    uiTemplate: 'word_ui',
    correctZone: 'tab_file',
    question:
      '[UI #5] Trong Microsoft Word, bạn muốn mở chế độ xem Hậu trường (Backstage View) để tạo tài liệu mới, dùng Save As hoặc xuất tệp sang PDF. Hãy nhấp vào thẻ tương ứng:',
    explanation:
      'Thẻ File nằm ở ngoài cùng bên trái thanh Ribbon dùng để mở Backstage View chứa các lệnh Info, New, Open, Save, Save As, Print, Export.',
  },
  {
    id: 'ui_6',
    source: 'custom',
    obj: 4,
    unit: 24,
    type: 'hotspot',
    uiTemplate: 'word_ui',
    correctZone: 'qat_undo',
    question:
      '[UI #6] Bạn vừa lỡ tay xóa nhầm một đoạn văn bản quan trọng trong Word. Hãy nhấp vào nút lệnh trên thanh QAT để hoàn tác thao tác vừa rồi:',
    explanation:
      'Nút Undo (mũi tên cong sang trái, phím tắt Ctrl + Z) trên thanh Quick Access Toolbar dùng để hoàn tác hành động gần nhất.',
  },
  {
    id: 'ui_7',
    source: 'custom',
    obj: 4,
    unit: 26,
    type: 'hotspot',
    uiTemplate: 'word_ui',
    correctZone: 'grp_font',
    question:
      '[UI #7] Để thay đổi kiểu chữ, cỡ chữ, in đậm (Bold) hoặc xóa toàn bộ định dạng ký tự (Clear All Formatting), bạn thao tác tại nhóm lệnh nào trên thẻ Home?',
    explanation:
      'Nhóm Font trên thẻ Home tập hợp toàn bộ các công cụ định dạng ký tự như Font, Font Size, Bold, Italic, Underline và Clear All Formatting.',
  },
  {
    id: 'ui_8',
    source: 'custom',
    obj: 4,
    unit: 26,
    type: 'hotspot',
    uiTemplate: 'word_ui',
    correctZone: 'grp_paragraph',
    question:
      '[UI #8] Bạn muốn tạo danh sách dấu đầu dòng (Bullet), đánh số thứ tự (Numbering) hoặc căn đều hai biên (Justify) cho đoạn văn. Hãy nhấp vào nhóm lệnh phù hợp:',
    explanation:
      'Nhóm Paragraph trên thẻ Home chứa các lệnh Bullet, Numbering, căn lề (Left, Center, Right, Justify) và giãn cách dòng (Line Spacing).',
  },
  {
    id: 'ui_9',
    source: 'custom',
    obj: 4,
    unit: 28,
    type: 'hotspot',
    uiTemplate: 'word_ui',
    correctZone: 'grp_styles',
    question:
      '[UI #9] Để áp dụng nhanh các mẫu định dạng tiêu đề nhất quán như Heading 1, Heading 2 hoặc Title cho tài liệu Word, bạn chọn nhóm lệnh nào?',
    explanation:
      'Nhóm Styles (Quick Styles Gallery) trên thẻ Home giúp áp dụng nhanh các bộ định dạng chuẩn cho tiêu đề và đoạn văn.',
  },
  {
    id: 'ui_10',
    source: 'custom',
    obj: 4,
    unit: 25,
    type: 'hotspot',
    uiTemplate: 'word_ui',
    correctZone: 'grp_editing',
    question:
      '[UI #10] Trong một văn bản dài 50 trang, bạn muốn tìm kiếm và thay thế hàng loạt một thuật ngữ bị viết sai. Hãy nhấp chọn nhóm lệnh chứa công cụ Find và Replace:',
    explanation:
      'Nhóm Editing ở cuối bên phải thẻ Home chứa các lệnh Find (Ctrl + F), Replace (Ctrl + H) và Select (Select All).',
  },
  {
    id: 'ui_11',
    source: 'custom',
    obj: 4,
    unit: 27,
    type: 'hotspot',
    uiTemplate: 'word_ui',
    correctZone: 'tab_layout',
    question:
      '[UI #11] Để điều chỉnh căn lề trang (Margins), chuyển hướng giấy sang nằm ngang (Landscape) hoặc đổi khổ giấy (Size), bạn cần nhấp chọn thẻ nào?',
    explanation:
      'Thẻ Layout chứa nhóm Page Setup với các lệnh Margins, Orientation (Portrait/Landscape) và Size.',
  },
  {
    id: 'ui_12',
    source: 'custom',
    obj: 4,
    unit: 32,
    type: 'hotspot',
    uiTemplate: 'word_ui',
    correctZone: 'tab_references',
    question:
      '[UI #12] Khi viết báo cáo khoa học, bạn muốn khai báo nguồn trích dẫn (Manage Sources) và chèn danh mục tài liệu tham khảo. Hãy nhấp vào thẻ phù hợp:',
    explanation:
      'Thẻ References chứa nhóm Citations & Bibliography (Manage Sources, Insert Citation, Bibliography) và Footnotes.',
  },
  {
    id: 'ui_13',
    source: 'custom',
    obj: 4,
    unit: 31,
    type: 'hotspot',
    uiTemplate: 'word_ui',
    correctZone: 'tab_insert',
    question:
      '[UI #13] Để chèn hình ảnh, bảng biểu (Table), tiêu đề đầu trang/chân trang (Header & Footer) vào tài liệu, bạn chọn thẻ nào trên thanh Ribbon?',
    explanation:
      'Thẻ Insert cho phép chèn các đối tượng bổ sung vào tài liệu như Pictures, Tables, Shapes, Links, Header & Footer và Page Number.',
  },
  {
    id: 'ui_14',
    source: 'custom',
    obj: 4,
    unit: 30,
    type: 'hotspot',
    uiTemplate: 'ppt_ui',
    correctZone: 'ppt_thumbnails',
    question:
      '[UI #14] Trong cửa sổ làm việc của PowerPoint, khu vực nào hiển thị danh sách hình thu nhỏ của các trang chiếu giúp bạn chọn nhanh hoặc nhấn Delete để xóa Slide?',
    explanation:
      'Khung Slide Thumbnails nằm bên trái màn hình hiển thị các trang chiếu thu nhỏ theo thứ tự, cho phép chọn, sao chép hoặc xóa Slide nhanh chóng.',
  },
  {
    id: 'ui_15',
    source: 'custom',
    obj: 4,
    unit: 29,
    type: 'hotspot',
    uiTemplate: 'ppt_ui',
    correctZone: 'ppt_slidepane',
    question:
      '[UI #15] Vùng làm việc chính nào trong PowerPoint chứa các khung giữ chỗ (Placeholder) để bạn trực tiếp nhập văn bản và thiết kế bố cục trang chiếu?',
    explanation:
      'Slide Pane là khung trung tâm nơi hiển thị trang chiếu hiện hành cùng các Placeholder để nhập văn bản và chèn hình ảnh.',
  },
  {
    id: 'ui_16',
    source: 'custom',
    obj: 4,
    unit: 30,
    type: 'hotspot',
    uiTemplate: 'ppt_ui',
    correctZone: 'ppt_notes',
    question:
      '[UI #16] Khi chuẩn bị thuyết trình, bạn muốn viết lời thoại gợi ý cho riêng diễn giả mà khán giả không nhìn thấy khi trình chiếu. Hãy nhấp chọn khu vực phù hợp:',
    explanation:
      'Khung Notes (Ghi chú) nằm ở cạnh dưới Slide Pane cho phép người thuyết trình ghi chú nội dung phục vụ quá trình trình bày.',
  },
  {
    id: 'ui_17',
    source: 'custom',
    obj: 4,
    unit: 30,
    type: 'hotspot',
    uiTemplate: 'ppt_ui',
    correctZone: 'ppt_views_bar',
    question:
      '[UI #17] Bạn muốn chuyển sang chế độ Slide Sorter để kéo thả sắp xếp lại thứ tự các trang chiếu trên một màn hình lưới. Hãy nhấp vào thanh chuyển đổi chế độ xem:',
    explanation:
      'Thanh Presentation Views ở góc dưới bên phải thanh trạng thái cho phép chuyển nhanh giữa Normal, Slide Sorter, Reading View và Slide Show.',
  },
  {
    id: 'ui_18',
    source: 'custom',
    obj: 4,
    unit: 31,
    type: 'hotspot',
    uiTemplate: 'ppt_ui',
    correctZone: 'ppt_home',
    question:
      '[UI #18] Để thêm một trang chiếu mới (New Slide) hoặc thay đổi bố cục (Layout) của trang chiếu hiện tại trong PowerPoint, bạn mở thẻ nào?',
    explanation:
      'Thẻ Home trong PowerPoint chứa nhóm Slides với hai nút lệnh quan trọng là New Slide (Ctrl + M) và Layout.',
  },
  {
    id: 'ui_19',
    source: 'custom',
    obj: 1,
    unit: 2,
    type: 'hotspot',
    uiTemplate: 'ports_ui',
    correctZone: 'port_vga',
    question:
      '[UI #19] Bạn cần kết nối máy tính với một máy chiếu đời cũ chỉ hỗ trợ tín hiệu hình ảnh analog qua đầu cắm màu xanh dương 15 chân. Hãy chọn đúng cổng kết nối:',
    explanation:
      'Cổng A (VGA - Video Graphics Array) có dạng hình thang 15 lỗ cắm, chỉ truyền tín hiệu hình ảnh (Display Only).',
  },
  {
    id: 'ui_20',
    source: 'custom',
    obj: 1,
    unit: 2,
    type: 'hotspot',
    uiTemplate: 'ports_ui',
    correctZone: 'port_rj45',
    question:
      '[UI #20] Để kết nối máy tính vào mạng cục bộ (LAN) bằng cáp xoắn đôi có đầu bấm RJ-45 nhằm đạt tốc độ ổn định nhất, bạn cắm vào cổng nào?',
    explanation:
      'Cổng B là cổng mạng Ethernet/LAN sử dụng đầu nối RJ-45 tiêu chuẩn.',
  },
  {
    id: 'ui_21',
    source: 'custom',
    obj: 1,
    unit: 2,
    type: 'hotspot',
    uiTemplate: 'ports_ui',
    correctZone: 'port_hdmi',
    question:
      '[UI #21] Bạn muốn xuất đồng thời cả hình ảnh độ nét cao (HD/4K) và âm thanh kỹ thuật số từ laptop lên TV chỉ bằng một sợi cáp duy nhất. Hãy chọn cổng kết nối phù hợp:',
    explanation:
      'Cổng C (HDMI - High-Definition Multimedia Interface) truyền tải đồng thời cả hình ảnh độ phân giải cao và âm thanh số.',
  },
  {
    id: 'ui_22',
    source: 'custom',
    obj: 1,
    unit: 2,
    type: 'hotspot',
    uiTemplate: 'ports_ui',
    correctZone: 'port_usb3',
    question:
      '[UI #22] Bạn muốn cắm một ổ cứng di động tốc độ cao (lên tới 5Gbps) để sao lưu dữ liệu nhanh chóng. Hãy nhấp chọn cổng USB 3.0 trên hình:',
    explanation:
      'Cổng D có lõi nhựa màu xanh dương đặc trưng là chuẩn USB 3.0 hỗ trợ tốc độ truyền dữ liệu lý thuyết lên tới 5Gbps.',
  },
  {
    id: 'ui_23',
    source: 'custom',
    obj: 1,
    unit: 2,
    type: 'hotspot',
    uiTemplate: 'ports_ui',
    correctZone: 'port_audio',
    question:
      '[UI #23] Bạn có một chiếc tai nghe có dây sử dụng đầu cắm tròn tiêu chuẩn 3.5mm. Hãy nhấp chọn đúng cổng kết nối trên thân máy:',
    explanation:
      'Cổng E là giắc cắm âm thanh tròn 3.5mm (Audio Port) dùng để kết nối tai nghe hoặc loa ngoài.',
  },
  {
    id: 'ui_24',
    source: 'custom',
    obj: 1,
    unit: 2,
    type: 'hotspot',
    uiTemplate: 'cables_ui',
    correctZone: 'cable_lightning',
    question:
      '[UI #24] Bạn cần chọn sợi cáp sạc và truyền dữ liệu chuyên dụng cho điện thoại iPhone hoặc máy tính bảng iPad đời trước sử dụng chuẩn độc quyền của Apple. Hãy chọn đúng đầu cáp:',
    explanation:
      'Đầu D là cáp Lightning với 8 chân tiếp xúc mạ bạc, được thiết kế riêng cho các thiết bị di động của Apple.',
  },
  {
    id: 'ui_25',
    source: 'custom',
    obj: 1,
    unit: 2,
    type: 'hotspot',
    uiTemplate: 'cables_ui',
    correctZone: 'cable_usbc',
    question:
      '[UI #25] Thiết bị laptop và điện thoại đời mới của bạn hỗ trợ chuẩn cáp hình bầu dục đối xứng có thể cắm đảo ngược cả hai mặt. Hãy chọn đúng đầu cáp:',
    explanation:
      'Đầu E là cáp USB-C có thiết kế hình bầu dục đối xứng, hỗ trợ cắm hai chiều, sạc nhanh và truyền dữ liệu tốc độ cao.',
  },
  {
    id: 'ui_26',
    source: 'custom',
    obj: 1,
    unit: 2,
    type: 'hotspot',
    uiTemplate: 'cables_ui',
    correctZone: 'cable_micro',
    question:
      '[UI #26] Bạn cần sạc cho một chiếc tai nghe Bluetooth và pin sạc dự phòng đời cũ sử dụng đầu cắm nhỏ dẹt hình thang. Hãy nhấp chọn đúng đầu cáp:',
    explanation:
      'Đầu B là đầu nối Micro USB nhỏ dẹt, phổ biến trên các phụ kiện Bluetooth, pin dự phòng và điện thoại Android đời trước.',
  },
  {
    id: 'ui_27',
    source: 'custom',
    obj: 1,
    unit: 2,
    type: 'hotspot',
    uiTemplate: 'cables_ui',
    correctZone: 'cable_usba',
    question:
      '[UI #27] Để cắm chuột có dây, bàn phím hoặc ổ đĩa Flash vào cổng chữ nhật truyền thống trên máy tính để bàn, bạn dùng đầu nối nào?',
    explanation:
      'Đầu A là đầu nối USB Type-A hình chữ nhật tiêu chuẩn dùng cho hầu hết thiết bị ngoại vi máy tính.',
  },
  {
    id: 'ui_28',
    source: 'custom',
    obj: 5,
    unit: 18,
    type: 'hotspot',
    uiTemplate: 'email_ui',
    correctZone: 'email_bcc',
    question:
      '[UI #28] Bạn muốn gửi email thông báo cho 50 phụ huynh học sinh nhưng cần bảo mật tuyệt đối để họ không nhìn thấy địa chỉ email của nhau. Bạn nhập danh sách vào trường nào?',
    explanation:
      'Trường Bcc (Blind Carbon Copy) gửi bản sao email tới người nhận nhưng ẩn hoàn toàn địa chỉ của họ đối với những người nhận khác.',
  },
  {
    id: 'ui_29',
    source: 'custom',
    obj: 5,
    unit: 18,
    type: 'hotspot',
    uiTemplate: 'email_ui',
    correctZone: 'email_cc',
    question:
      '[UI #29] Bạn gửi email báo cáo tiến độ cho trưởng nhóm (ở trường To) và muốn gửi thêm một bản sao công khai cho giáo viên hướng dẫn cùng theo dõi. Bạn dùng trường nào?',
    explanation:
      'Trường Cc (Carbon Copy) dùng để gửi bản sao thư cho những người liên quan cùng theo dõi một cách công khai.',
  },
  {
    id: 'ui_30',
    source: 'custom',
    obj: 5,
    unit: 18,
    type: 'hotspot',
    uiTemplate: 'email_ui',
    correctZone: 'email_reply',
    question:
      '[UI #30] Bạn nhận được một email gửi chung cho cả lớp từ giáo viên và muốn nhắn riêng cho giáo viên để hỏi điểm cá nhân mà không làm phiền cả lớp. Hãy chọn nút phản hồi phù hợp:',
    explanation:
      'Nút Reply chỉ gửi thư trả lời cho duy nhất người gửi ban đầu, tránh gửi nhầm thông tin riêng tư tới tất cả mọi người như Reply All.',
  },
  {
    id: 'ui_31',
    source: 'custom',
    obj: 5,
    unit: 18,
    type: 'hotspot',
    uiTemplate: 'email_ui',
    correctZone: 'email_replyall',
    question:
      '[UI #31] Trưởng nhóm gửi email thảo luận cho tất cả thành viên và yêu cầu mọi người đóng góp ý kiến chung để cả nhóm cùng nắm được. Bạn nhấn nút nào?',
    explanation:
      'Nút Reply All gửi phản hồi tới người gửi và toàn bộ danh sách người nhận trong trường To và Cc.',
  },
  {
    id: 'ui_32',
    source: 'custom',
    obj: 5,
    unit: 18,
    type: 'hotspot',
    uiTemplate: 'email_ui',
    correctZone: 'email_forward',
    question:
      '[UI #32] Bạn nhận được một email thông báo lịch thi từ nhà trường và muốn chuyển tiếp nguyên văn email này cho một bạn chưa nhận được. Hãy chọn nút chức năng tương ứng:',
    explanation:
      'Nút Forward (Chuyển tiếp) cho phép gửi lại nội dung và tệp đính kèm của email đã nhận tới một địa chỉ người nhận mới.',
  },
  {
    id: 'ui_33',
    source: 'custom',
    obj: 1,
    unit: 6,
    type: 'hotspot',
    uiTemplate: 'win10_start_ui',
    correctZone: 'win_taskbar',
    question:
      '[UI #33] Trên giao diện Windows 10, khu vực nào nằm mặc định ở cạnh dưới màn hình hiển thị các biểu tượng chương trình đang mở và khay thông báo?',
    explanation:
      'Thanh tác vụ (Taskbar) nằm ở dưới cùng màn hình Desktop giúp theo dõi, chuyển đổi các cửa sổ ứng dụng đang mở và xem giờ/trạng thái mạng.',
  },
  {
    id: 'ui_34',
    source: 'custom',
    obj: 1,
    unit: 6,
    type: 'hotspot',
    uiTemplate: 'win10_start_ui',
    correctZone: 'win_settings',
    question:
      '[UI #34] Bạn muốn mở bảng điều khiển cài đặt hệ thống của Windows 10 để thay đổi mạng Wi-Fi, tài khoản hoặc cập nhật hệ điều hành. Hãy nhấp vào biểu tượng phù hợp:',
    explanation:
      'Biểu tượng bánh răng (Settings) ở cạnh trái Start Menu mở ứng dụng Windows Settings.',
  },
  {
    id: 'ui_35',
    source: 'custom',
    obj: 1,
    unit: 6,
    type: 'hotspot',
    uiTemplate: 'win10_start_ui',
    correctZone: 'win_power',
    question:
      '[UI #35] Sau khi hoàn thành công việc cuối ngày, bạn muốn tắt hẳn máy tính (Shut down) hoặc khởi động lại (Restart). Hãy nhấp vào biểu tượng tương ứng:',
    explanation:
      'Biểu tượng nút nguồn (Power) ở góc dưới bên trái Start Menu cung cấp các tùy chọn Sleep, Shut down và Restart.',
  },
  {
    id: 'ui_36',
    source: 'custom',
    obj: 7,
    unit: 22,
    type: 'hotspot',
    uiTemplate: 'login_ui',
    correctZone: 'login_menu',
    question:
      '[UI #36] Sau khi kiểm tra tài khoản ngân hàng trên máy tính thư viện công cộng, bạn muốn mở Menu trình duyệt để xóa ngay Cookie và lịch sử duyệt web. Hãy chọn nút mở Menu:',
    explanation:
      'Nút Menu ba chấm (...) ở góc trên bên phải mở trình đơn trình duyệt, từ đó vào History / Settings để xóa toàn bộ dữ liệu duyệt web.',
  },
  {
    id: 'ui_37',
    source: 'custom',
    obj: 7,
    unit: 19,
    type: 'hotspot',
    uiTemplate: 'login_ui',
    correctZone: 'login_forgot_id',
    question:
      '[UI #37] Nếu người dùng quên tên đăng nhập (User ID) của tài khoản trực tuyến, họ cần nhấp vào liên kết hỗ trợ nào trên màn hình đăng nhập?',
    explanation:
      'Liên kết "Forgot User ID?" hỗ trợ người dùng xác minh email/số điện thoại để lấy lại tên định danh đăng nhập.',
  },
  {
    id: 'ui_38',
    source: 'custom',
    obj: 4,
    unit: 24,
    type: 'hotspot',
    uiTemplate: 'word_ui',
    correctZone: 'tab_home',
    question:
      '[UI #38] Trong Microsoft Word, thẻ mặc định nào luôn hiển thị đầu tiên khi soạn thảo, chứa các nhóm lệnh phổ biến nhất như Clipboard, Font, Paragraph và Styles?',
    explanation:
      'Thẻ Home là thẻ mặc định của các ứng dụng Office, tập hợp các công cụ định dạng và chỉnh sửa thường dùng nhất.',
  },
  {
    id: 'ui_39',
    source: 'custom',
    obj: 4,
    unit: 30,
    type: 'hotspot',
    uiTemplate: 'ppt_ui',
    correctZone: 'ppt_view',
    question:
      '[UI #39] Trong PowerPoint, bạn muốn bật/tắt khung ghi chú (Notes) hoặc chuyển đổi giữa các chế độ xem bài trình chiếu thông qua nhóm Presentation Views trên Ribbon. Hãy chọn đúng thẻ:',
    explanation:
      'Thẻ View trên thanh Ribbon của PowerPoint chứa nhóm Presentation Views (Normal, Outline View, Slide Sorter, Notes Page, Reading View) và nhóm Show (Ruler, Gridlines, Notes).',
  },
  {
    id: 'ui_40',
    source: 'custom',
    obj: 4,
    unit: 31,
    type: 'hotspot',
    uiTemplate: 'ppt_ui',
    correctZone: 'ppt_insert',
    question:
      '[UI #40] Để chèn hình ảnh từ máy tính (This Device) hoặc tìm ảnh trực tuyến (Online Pictures) vào trang chiếu PowerPoint, bạn nhấp chọn thẻ nào?',
    explanation:
      'Thẻ Insert trong PowerPoint chứa nhóm Images (Pictures, Screenshot, Photo Album) để chèn hình ảnh vào Slide.',
  },
  {
    id: 'ui_41',
    source: 'custom',
    obj: 1,
    unit: 2,
    type: 'hotspot',
    uiTemplate: 'cables_ui',
    correctZone: 'cable_mini',
    question:
      '[UI #41] Trong 5 đầu cáp minh họa, đâu là đầu cáp Mini USB (thường dùng trên máy ảnh kỹ thuật số, máy nghe nhạc MP3 hoặc thiết bị GPS đời cũ)?',
    explanation:
      'Đầu C là đầu nối Mini USB có kích thước dày hơn Micro USB, thường thấy trên máy ảnh số và thiết bị định vị đời cũ.',
  },
  {
    id: 'ui_42',
    source: 'custom',
    obj: 5,
    unit: 18,
    type: 'hotspot',
    uiTemplate: 'email_ui',
    correctZone: 'email_to',
    question:
      '[UI #42] Khi soạn thư gửi nộp bài tập cho giáo viên bộ môn (người nhận trực tiếp và chịu trách nhiệm phản hồi chính), bạn nhập địa chỉ của giáo viên vào ô nào?',
    explanation:
      'Trường To dùng để nhập địa chỉ của người nhận thư chính, trực tiếp xử lý nội dung email.',
  },
  {
    id: 'ui_43',
    source: 'custom',
    obj: 1,
    unit: 10,
    type: 'hotspot',
    uiTemplate: 'browser_ed',
    correctZone: 'url_bar',
    question:
      '[UI #43] Trước khi nhập mật khẩu đăng nhập vào một trang web, chuyên gia bảo mật khuyên bạn kiểm tra biểu tượng ổ khóa HTTPS và tên miền chính xác tại khu vực nào?',
    explanation:
      'Thanh địa chỉ (Address Bar) hiển thị giao thức bảo mật HTTPS (biểu tượng ổ khóa) và tên miền chính xác giúp nhận diện trang web giả mạo (Phishing).',
  },
  {
    id: 'ui_44',
    source: 'custom',
    obj: 4,
    unit: 24,
    type: 'hotspot',
    uiTemplate: 'word_ui',
    correctZone: 'qat_save',
    question:
      '[UI #44] Nút lệnh nào trên giao diện Microsoft Word thực hiện chức năng tương đương với tổ hợp phím tắt Ctrl + S?',
    explanation:
      'Biểu tượng Save (đĩa mềm) trên Quick Access Toolbar thực hiện lệnh lưu tệp hiện tại, tương đương phím tắt Ctrl + S.',
  },
  {
    id: 'ui_45',
    source: 'custom',
    obj: 1,
    unit: 2,
    type: 'hotspot',
    uiTemplate: 'ports_ui',
    correctZone: 'port_hdmi',
    question:
      '[UI #45] Cổng kết nối nào trong hình truyền tín hiệu kỹ thuật số (Digital) cho cả hình ảnh lẫn âm thanh, thay thế cho chuẩn VGA analog cũ?',
    explanation:
      'Cổng C (HDMI) truyền tín hiệu kỹ thuật số chất lượng cao bao gồm cả hình ảnh và âm thanh trên cùng một dây cáp.',
  },
  {
    id: 'ui_46',
    source: 'custom',
    obj: 1,
    unit: 2,
    type: 'hotspot',
    uiTemplate: 'ports_ui',
    correctZone: 'port_rj45',
    question:
      '[UI #46] Khi máy tính gặp lỗi mạng và bạn cần kiểm tra xem đèn tín hiệu của Card giao diện mạng (NIC) có nhấp nháy hay không, bạn quan sát cổng nào?',
    explanation:
      'Cổng B (Ethernet RJ-45) gắn trực tiếp trên Card giao diện mạng NIC và thường có đèn LED báo trạng thái kết nối vật lý.',
  },
  {
    id: 'ui_47',
    source: 'custom',
    obj: 4,
    unit: 30,
    type: 'hotspot',
    uiTemplate: 'ppt_ui',
    correctZone: 'ppt_design',
    question:
      '[UI #47] Bạn muốn áp dụng một chủ đề (Theme) màu sắc và phông chữ đồng nhất cho toàn bộ các trang chiếu trong PowerPoint. Hãy nhấp chọn thẻ phù hợp:',
    explanation:
      'Thẻ Design trong PowerPoint cung cấp thư viện Themes, Variants và lệnh Slide Size để định dạng giao diện đồng bộ cho bài thuyết trình.',
  },
  {
    id: 'ui_48',
    source: 'custom',
    obj: 4,
    unit: 26,
    type: 'hotspot',
    uiTemplate: 'word_ui',
    correctZone: 'grp_paragraph',
    question:
      '[UI #48] Để điều chỉnh khoảng cách giữa các dòng (Line Spacing) từ 1.0 lên 1.5 trong văn bản Word, bạn sử dụng công cụ thuộc nhóm nào trên thẻ Home?',
    explanation:
      'Nút Line and Paragraph Spacing nằm trong nhóm Paragraph trên thẻ Home.',
  },
  {
    id: 'ui_49',
    source: 'custom',
    obj: 4,
    unit: 28,
    type: 'hotspot',
    uiTemplate: 'word_ui',
    correctZone: 'grp_styles',
    question:
      '[UI #49] Để tạo mục lục tự động cho tài liệu dài trong Word, trước tiên bạn cần đánh dấu các đề mục bằng Heading 1, Heading 2 tại nhóm lệnh nào?',
    explanation:
      'Nhóm Styles trên thẻ Home cung cấp các kiểu Heading (Heading 1, Heading 2...) làm cơ sở để Word tạo mục lục tự động.',
  },
  {
    id: 'ui_50',
    source: 'custom',
    obj: 7,
    unit: 19,
    type: 'hotspot',
    uiTemplate: 'win10_start_ui',
    correctZone: 'win_account',
    question:
      '[UI #50] Khi sử dụng máy tính ở phòng thực hành tin học và hết tiết học, bạn cần đăng xuất (Sign out) khỏi tài khoản người dùng Windows của mình. Hãy nhấp vào biểu tượng để mở menu đăng xuất:',
    explanation:
      'Nhấp vào biểu tượng Account trên Start Menu của Windows 10 cho phép chọn Sign out (Đăng xuất) để đóng toàn bộ phiên làm việc và bảo vệ dữ liệu cá nhân.',
  },
];

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown
  ? Omit<T, K>
  : never;

type SeedQuestion = DistributiveOmit<Question, 'id' | 'source'>;

const CUSTOM_QUESTIONS_SEED: SeedQuestion[] = [
  {
    obj: 1,
    unit: 1,
    type: 'matrix',
    question:
      'Quan sát 3 linh kiện phần cứng bên trong máy tính (A: Thanh RAM xanh dài có các chip đen, B: Ổ cứng SSD vỏ hộp vuông 2.5 inch, C: Bộ vi xử lý CPU hình vuông chân tiếp xúc vàng). Chọn Đúng hoặc Sai:',
    rows: [
      {
        text: '1. Hình ảnh A (thanh mạch dài có chân cắm vàng dọc cạnh dưới) là ổ đĩa thể rắn (SSD).',
        ans: false,
      },
      { text: '2. Hình ảnh B (hộp lưu trữ 2.5 inch) là bộ nhớ tạm RAM.', ans: false },
      {
        text: '3. Hình ảnh C (vi mạch vuông trung tâm) là Đơn vị Xử lý Trung tâm (CPU).',
        ans: true,
      },
    ],
    explanation:
      'Thanh mạch dài có chân tiếp xúc vàng là RAM; hộp lưu trữ 2.5 inch là ổ cứng SSD; vi mạch vuông là bộ vi xử lý CPU.',
  },
  {
    obj: 1,
    unit: 1,
    type: 'single',
    question:
      'Đặc điểm quan trọng nhất giúp phân biệt bộ nhớ RAM với bộ nhớ ROM là gì?',
    options: [
      'RAM là bộ nhớ khả biến (Volatile), mất dữ liệu khi ngắt điện; ROM không mất dữ liệu (Non-Volatile)',
      'RAM chỉ cho phép đọc dữ liệu; ROM cho phép ghi và xóa liên tục',
      'RAM lưu trữ hệ điều hành vĩnh viễn; ROM chỉ hoạt động khi có Internet',
      'RAM nằm bên ngoài thùng máy; ROM nằm bên trong màn hình',
    ],
    answer: 0,
    explanation:
      'RAM (Random Access Memory) lưu dữ liệu tạm thời và bị xóa sạch khi tắt nguồn (Volatile). ROM (Read Only Memory) lưu chương trình khởi động vĩnh viễn và không mất dữ liệu khi ngắt điện (Non-Volatile).',
  },
  {
    obj: 1,
    unit: 1,
    type: 'single',
    question:
      'Thiết bị lưu trữ nào sử dụng các chip nhớ Flash kết nối với nhau, không có bộ phận chuyển động cơ học nên truy xuất dữ liệu rất nhanh và bền bỉ?',
    options: [
      'Ổ cứng thể rắn SSD (Solid State Drive)',
      'Ổ đĩa cứng truyền thống HDD (Hard Disk Drive)',
      'Đĩa quang DVD-RW',
      'Băng từ lưu trữ',
    ],
    answer: 0,
    explanation:
      'Ổ cứng thể rắn SSD sử dụng các chip nhớ Flash bán dẫn thay vì đĩa từ quay cơ học như HDD, giúp tăng tốc độ đọc/ghi gấp nhiều lần và chống sốc tốt.',
  },
  {
    obj: 1,
    unit: 1,
    type: 'multiple',
    selectCount: 3,
    question:
      'Những bộ phận phần cứng nào sau đây nằm BÊN TRONG thùng máy (Case) của máy tính để bàn? (Chọn 3 đáp án)',
    options: [
      'Bo mạch chủ (Mainboard / Motherboard)',
      'Bộ cấp nguồn (Power Supply)',
      'Máy in (Printer)',
      'Chip vi xử lý (CPU)',
      'Màn hình (Monitor)',
    ],
    answer: [0, 1, 3],
    explanation:
      'Mainboard, Power Supply và CPU là các linh kiện phần cứng bên trong thùng máy. Máy in và màn hình là thiết bị ngoại vi bên ngoài.',
  },
  {
    obj: 1,
    unit: 1,
    type: 'matrix',
    question: 'Đánh giá tính đúng/sai của các phát biểu về thiết bị lưu trữ sau:',
    rows: [
      {
        text: 'Thẻ nhớ SD (Secure Digital Card) sử dụng công nghệ bộ nhớ Flash, phổ biến trên máy ảnh và điện thoại.',
        ans: true,
      },
      {
        text: 'Ổ đĩa cứng HDD sử dụng đầu đọc từ tính di chuyển trên bề mặt đĩa kim loại/nhựa đang quay.',
        ans: true,
      },
      {
        text: 'Lưu trữ đám mây (Cloud Storage) yêu cầu người dùng phải cắm trực tiếp cáp USB vào máy chủ Google.',
        ans: false,
      },
    ],
    explanation:
      'Thẻ SD dùng chip nhớ Flash; HDD dùng đĩa từ tính quay cơ học; Cloud Storage lưu trữ dữ liệu từ xa thông qua kết nối mạng Internet.',
  },
  {
    obj: 1,
    unit: 2,
    type: 'single',
    question:
      'Trên bàn phím máy tính Windows, các phím Ctrl, Alt và phím Windows thuộc nhóm phím chức năng nào?',
    options: [
      'Phím sửa đổi hoặc mở rộng (Modifier or Extender Keys)',
      'Phím chức năng (Function Keys)',
      'Phím văn bản và lệnh (Typewriter Keys)',
      'Bàn phím số (Numeric Keypad)',
    ],
    answer: 0,
    explanation:
      'Nhóm Modifier/Extender Keys (Ctrl, Alt, Windows trên Windows; Command, Option, Control trên Mac) được dùng kết hợp với phím khác để tạo phím tắt.',
  },
  {
    obj: 1,
    unit: 2,
    type: 'matching',
    question:
      'Ghép nối màu sắc giắc cắm âm thanh 3.5mm tiêu chuẩn trên máy tính với chức năng tương ứng:',
    left: [
      'Màu hồng (Pink)',
      'Màu xanh nhạt (Light Blue)',
      'Màu xanh chanh (Lime Green)',
    ],
    right: [
      'Đường vào âm thanh (Line In - đầu đĩa CD/Tape)',
      'Đường ra âm thanh (Line Out - Loa ngoài hoặc Tai nghe)',
      'Cổng kết nối Micro (Microphone)',
    ],
    answer: [2, 0, 1],
    explanation:
      'Quy chuẩn mã màu giắc âm thanh máy tính: Hồng = Microphone; Xanh nhạt = Line In (đường vào); Xanh chanh = Line Out (đường ra loa/tai nghe).',
  },
  {
    obj: 1,
    unit: 2,
    type: 'single',
    question:
      'Tốc độ truyền dữ liệu tối đa trên lý thuyết của chuẩn kết nối USB 3.1 Thế hệ 2 (USB 3.1 Gen 2) là bao nhiêu?',
    options: ['10 Gbps', '5 Gbps', '480 Mbps', '100 Mbps'],
    answer: 0,
    explanation:
      'Theo giáo trình IC3 GS6 Level 1: USB 2.0 đạt tối đa 480 Mbps; USB 3.0 và USB 3.1 Gen 1 đạt 5 Gbps; USB 3.1 Gen 2 đạt tới 10 Gbps.',
  },
  {
    obj: 1,
    unit: 2,
    type: 'single',
    question:
      'Chương trình phần mềm nhỏ đóng vai trò cầu nối cho phép Hệ điều hành nhận diện và giao tiếp với thiết bị phần cứng mới gắn vào được gọi là gì?',
    options: [
      'Driver (Trình điều khiển thiết bị)',
      'Spreadsheet (Bảng tính)',
      'Hyperlink (Siêu liên kết)',
      'Cookie',
    ],
    answer: 0,
    explanation:
      'Driver là trình điều khiển giúp Hệ điều hành hiểu và điều khiển hoạt động của các thiết bị phần cứng như máy in, card đồ họa, chuột, bàn phím.',
  },
  {
    obj: 1,
    unit: 3,
    type: 'single',
    question: 'Đặc điểm nổi bật nhất của dòng máy tính xách tay Chromebook là gì?',
    options: [
      'Chạy hệ điều hành Chrome OS, tối ưu hóa cho các ứng dụng dựa trên đám mây (Cloud), gọn nhẹ và tiết kiệm pin',
      'Chỉ chạy được các phần mềm đồ họa 3D nặng ngoại tuyến',
      'Không bao giờ kết nối được với Internet',
      'Sử dụng hệ điều hành iOS của Apple',
    ],
    answer: 0,
    explanation:
      'Chromebook chạy Chrome OS của Google, được thiết kế chuyên biệt để làm việc trên nền tảng đám mây (Google Workspace) với giá thành hợp lý và thời lượng pin dài.',
  },
  {
    obj: 1,
    unit: 3,
    type: 'single',
    question:
      'Loại máy tính xách tay có màn hình cảm ứng và bản lề xoay gập 360 độ (hoặc bàn phím tháo rời) để sử dụng linh hoạt như máy tính bảng được gọi là gì?',
    options: [
      'Máy tính 2 trong 1 (2-in-1)',
      'Máy tính để bàn truyền thống (Desktop Tower)',
      'Máy chủ siêu máy tính (Mainframe)',
      'Máy tính All-in-One',
    ],
    answer: 0,
    explanation:
      'Máy tính 2-in-1 kết hợp bàn phím vật lý của Laptop với màn hình cảm ứng xoay gập/tháo rời của Tablet.',
  },
  {
    obj: 1,
    unit: 4,
    type: 'matching',
    question:
      'Ghép nối từng ứng dụng của Google Apps với ứng dụng tương đương của bộ Microsoft Office:',
    left: ['Google Docs', 'Google Sheets', 'Google Slides', 'Google Drive'],
    right: [
      'Microsoft PowerPoint (Trình chiếu)',
      'Microsoft OneDrive (Lưu trữ đám mây)',
      'Microsoft Word (Xử lý văn bản)',
      'Microsoft Excel (Bảng tính)',
    ],
    answer: [2, 3, 0, 1],
    explanation:
      'Google Docs tương đương Word; Google Sheets tương đương Excel; Google Slides tương đương PowerPoint; Google Drive tương đương OneDrive.',
  },
  {
    obj: 1,
    unit: 4,
    type: 'single',
    question:
      'Trong quá trình cài đặt một phần mềm thương mại, người dùng bắt buộc phải đọc và nhấp chọn đồng ý với văn bản pháp lý nào để tiếp tục?',
    options: [
      'EULA (End User License Agreement - Thỏa thuận cấp phép người dùng cuối)',
      'AUP (Acceptable Use Policy)',
      'URL (Uniform Resource Locator)',
      'BIOS Setup',
    ],
    answer: 0,
    explanation:
      'EULA (End User License Agreement) là hợp đồng cấp phép giữa nhà phát hành phần mềm và người dùng cuối quy định quyền và giới hạn sử dụng phần mềm.',
  },
  {
    obj: 1,
    unit: 4,
    type: 'multiple',
    selectCount: 2,
    question:
      'Hai phần mềm nào sau đây thuộc nhóm Hệ thống quản lý cơ sở dữ liệu quan hệ (RDBMS)? (Chọn 2 đáp án)',
    options: [
      'Microsoft Access',
      'Oracle Database / MySQL',
      'Adobe Premiere Pro',
      'Sony Vegas Pro',
      'Windows Photo Viewer',
    ],
    answer: [0, 1],
    explanation:
      'Microsoft Access, Oracle, SQL Server, MySQL và PostgreSQL là các hệ quản trị cơ sở dữ liệu quan hệ (RDBMS). Premiere Pro và Vegas Pro là phần mềm biên tập video.',
  },
  {
    obj: 1,
    unit: 5,
    type: 'single',
    question:
      'Sự khác biệt giữa Phiên bản (Version) và Ấn bản (Edition) của hệ điều hành Windows là gì?',
    options: [
      'Version thể hiện mốc phát triển qua từng giai đoạn (Win 7, Win 10); Edition xác định gói tính năng (Home, Professional)',
      'Version dùng cho điện thoại; Edition dùng cho máy chủ',
      'Version là phần mềm miễn phí; Edition là phần mềm nguồn mở',
      'Không có sự khác biệt nào giữa hai khái niệm này',
    ],
    answer: 0,
    explanation:
      'Version (phiên bản) chỉ thế hệ phát triển của HĐH (như Windows 10, Windows 11), còn Edition (ấn bản) phân chia các tính năng dành cho từng nhóm đối tượng (Home, Pro, Education, Enterprise).',
  },
  {
    obj: 1,
    unit: 5,
    type: 'single',
    question:
      'Hệ điều hành mã nguồn mở nào do cộng đồng Linus Torvalds phát triển và được sử dụng rộng rãi trên các siêu máy tính và máy chủ?',
    options: ['Linux', 'Windows', 'macOS', 'iOS'],
    answer: 0,
    explanation:
      'Linux là hệ điều hành mã nguồn mở nổi tiếng khởi xướng bởi Linus Torvalds, được dùng phổ biến trên máy chủ và siêu máy tính.',
  },
  {
    obj: 1,
    unit: 6,
    type: 'matching',
    question:
      'Ghép nối thao tác cảm ứng trên hệ điều hành di động với công dụng tương ứng:',
    left: [
      'Tap (Nhấn)',
      'Touch and Hold (Chạm và giữ)',
      'Swipe and Slide (Vuốt / Trượt)',
      'Pinch and Spread (Chụm và xòe ngón tay)',
    ],
    right: [
      'Thu nhỏ hoặc phóng to hình ảnh, trang web',
      'Mở khóa màn hình hoặc cuộn qua các trang màn hình chính',
      'Mở ứng dụng hoặc gõ phím trên bàn phím ảo',
      'Hiển thị menu ngữ cảnh hoặc kích hoạt chế độ di chuyển tiện ích',
    ],
    answer: [2, 3, 1, 0],
    explanation:
      'Tap dùng để chọn/mở ứng dụng; Touch & Hold mở menu tùy chọn hoặc di chuyển widget; Swipe/Slide dùng để cuộn/mở khóa; Pinch/Spread dùng để thu nhỏ/phóng to.',
  },
  {
    obj: 1,
    unit: 6,
    type: 'single',
    question:
      'Loại tài khoản người dùng nào trên Windows có toàn quyền cài đặt phần mềm, thay đổi cấu hình hệ thống và quản lý các tài khoản khác?',
    options: [
      'Tài khoản quản trị viên (Administrator Account)',
      'Tài khoản người dùng chuẩn (Standard User Account)',
      'Tài khoản khách (Guest)',
      'Tài khoản ẩn danh (Incognito)',
    ],
    answer: 0,
    explanation:
      'Tài khoản Administrator có quyền cao nhất để quản trị hệ thống, cài/gỡ chương trình và phân quyền cho Standard User.',
  },
  {
    obj: 1,
    unit: 7,
    type: 'single',
    question:
      'Theo quy tắc của hệ điều hành Windows, độ dài tối đa của tên tập tin hoặc thư mục (bao gồm đường dẫn) không được vượt quá bao nhiêu ký tự?',
    options: ['255 ký tự', '64 ký tự', '128 ký tự', '1.024 ký tự'],
    answer: 0,
    explanation:
      'Tên tập tin và thư mục trong Windows không được vượt quá 255 ký tự và không được chứa 9 ký tự đặc biệt: \\ / : * ? " < > |',
  },
  {
    obj: 1,
    unit: 7,
    type: 'multiple',
    selectCount: 3,
    question:
      'Ba phương pháp sao lưu dự phòng dữ liệu (Backup) phổ biến được khuyến nghị trong giáo trình IC3 GS6 Level 1 là gì? (Chọn 3 đáp án)',
    options: [
      'Sao chép tập tin lên dịch vụ lưu trữ đám mây (Cloud Storage)',
      'Sử dụng tính năng Lịch sử tập tin (File History) trong Windows 10',
      'Sử dụng công cụ Windows Backup and Restore',
      'Đổi tên phần mở rộng tập tin sang .exe',
      'Di chuyển tập tin vào thùng rác Recycle Bin',
    ],
    answer: [0, 1, 2],
    explanation:
      'Ba giải pháp sao lưu chuẩn gồm: Sao lưu lên Cloud, dùng File History trong Windows 10 và dùng Windows Backup and Restore sang ổ đĩa ngoài.',
  },
  {
    obj: 1,
    unit: 8,
    type: 'single',
    question:
      'Sự khác biệt cơ bản giữa Streaming (Truyền phát) và Downloading (Tải xuống) là gì?',
    options: [
      'Streaming phát trực tiếp nội dung theo thời gian thực qua Internet mà không cần tải toàn bộ tệp về trước; Downloading lưu toàn bộ tệp về thiết bị',
      'Streaming chỉ dùng cho văn bản; Downloading chỉ dùng cho âm thanh',
      'Streaming không cần kết nối mạng; Downloading bắt buộc dùng cáp quang',
      'Hai khái niệm này hoàn toàn giống nhau',
    ],
    answer: 0,
    explanation:
      'Streaming cho phép xem phim/nghe nhạc ngay lập tức thông qua luồng dữ liệu liên tục; Downloading tải toàn bộ tập tin về lưu trên bộ nhớ thiết bị.',
  },
  {
    obj: 1,
    unit: 9,
    type: 'single',
    question:
      'Vì sao chế độ kết nối không dây Ad-hoc (kết nối ngang hàng trực tiếp giữa các thiết bị Wi-Fi) được cảnh báo là KHÔNG an toàn?',
    options: [
      'Vì thiếu cơ chế kiểm soát truy cập tập trung và mã hóa bảo mật mạnh như khi đi qua Router/Access Point (Infrastructure)',
      'Vì chế độ Ad-hoc làm hỏng màn hình máy tính',
      'Vì Ad-hoc chỉ hoạt động khi cắm dây mạng LAN',
      'Vì Ad-hoc tự động xóa toàn bộ ổ cứng',
    ],
    answer: 0,
    explanation:
      'Kết nối Ad-hoc kết nối trực tiếp thiết bị với nhau không qua Router kiểm soát, dễ bị tin tặc xâm nhập và đánh cắp dữ liệu.',
  },
  {
    obj: 3,
    unit: 10,
    type: 'single',
    question:
      'Ba thành phần cấu tạo nên một thanh cuộn (Scrollbar) tiêu chuẩn trên cửa sổ trình duyệt web là gì?',
    options: [
      'Nút mũi tên ở hai đầu, Hộp cuộn (Scroll Box) và Vùng cuộn (Scroll Area)',
      'Thanh địa chỉ, Thẻ Tab và Nút Bookmark',
      'Nút Back, Nút Forward và Nút Refresh',
      'Thanh tiêu đề, Thanh trạng thái và Thanh công cụ',
    ],
    answer: 0,
    explanation:
      'Một thanh cuộn gồm 3 phần: Hai nút mũi tên ở hai đầu, Hộp cuộn (Scroll Box) và Vùng cuộn.',
  },
  {
    obj: 3,
    unit: 10,
    type: 'multiple',
    selectCount: 3,
    question:
      'Những thao tác nào sau đây giúp mở một thẻ mới (New Tab) trên trình duyệt web? (Chọn 3 đáp án)',
    options: [
      'Nhấp vào nút dấu cộng (+) nằm bên phải thẻ đang hiển thị',
      'Nhấn tổ hợp phím tắt Ctrl + T',
      'Nhấp chuột phải vào thẻ đang mở và chọn New Tab',
      'Nhấn tổ hợp phím Ctrl + W',
      'Nhấp nút mũi tên Back',
    ],
    answer: [0, 1, 2],
    explanation:
      'Bạn có thể mở Tab mới bằng nút (+), phím tắt Ctrl + T, chuột phải vào Tab chọn New Tab hoặc vào Menu trình duyệt chọn New Tab. (Ctrl + W dùng để đóng Tab).',
  },
  {
    obj: 3,
    unit: 12,
    type: 'ordering',
    question:
      'Sắp xếp đúng thứ tự 3 nhiệm vụ cốt lõi của một công cụ tìm kiếm (Search Engine):',
    items: [
      '1. Thu thập (Crawling): Quét và tìm thông tin trên Internet liên quan đến nội dung',
      '2. Tổ chức (Indexing): Xây dựng và duy trì cơ sở dữ liệu lập chỉ mục các từ khóa',
      '3. Liệt kê (Listing/Ranking): Hiển thị danh sách các liên kết phù hợp nhất với truy vấn người dùng',
    ],
    answer: [0, 1, 2],
    explanation:
      'Công cụ tìm kiếm hoạt động theo 3 giai đoạn: Thu thập dữ liệu web -> Tổ chức lập chỉ mục -> Liệt kê kết quả phù hợp.',
  },
  {
    obj: 3,
    unit: 13,
    type: 'single',
    question:
      'Theo quy định phổ biến về bản quyền, một tác phẩm có một tác giả duy nhất sẽ tự động đi vào Tài sản công cộng (Public Domain) sau bao nhiêu năm kể từ ngày tác giả qua đời?',
    options: ['70 năm', '10 năm', '25 năm', '5 năm'],
    answer: 0,
    explanation:
      'Tác phẩm hết hạn bản quyền và trở thành Public Domain sau 70 năm kể từ ngày tác giả (hoặc tác giả cuối cùng) qua đời, hoặc tác phẩm xuất bản trước năm 1924.',
  },
  {
    obj: 2,
    unit: 14,
    type: 'multiple',
    selectCount: 3,
    question:
      'Những thông tin nào sau đây thuộc nhóm Thông tin nhận dạng cá nhân nhạy cảm PII (Personally Identifiable Information)? (Chọn 3 đáp án)',
    options: [
      'Số hộ chiếu hoặc số căn cước/an sinh xã hội',
      'Thông tin thẻ tín dụng và địa chỉ hóa đơn thanh toán',
      'Dữ liệu quét sinh trắc học (vân tay, khuôn mặt)',
      'Tên loài hoa yêu thích của bạn',
      'Dự báo thời tiết hôm nay',
    ],
    answer: [0, 1, 2],
    explanation:
      'PII là các dữ liệu nhạy cảm có thể dùng để định danh chính xác một cá nhân như họ tên, ngày sinh, SĐT, địa chỉ nhà, số CCCD/hộ chiếu, thẻ tín dụng, IP và sinh trắc học.',
  },
  {
    obj: 2,
    unit: 15,
    type: 'matching',
    question:
      'Ghép nối 5 tiêu chí đánh giá chất lượng thông tin trên Internet (AAOCC) với ý nghĩa tiếng Việt tương ứng:',
    left: ['Accuracy', 'Authenticity', 'Objectivity', 'Currency', 'Coverage'],
    right: [
      'Tính cập nhật (thông tin mới, không lỗi thời)',
      'Mức độ phù hợp và bao quát của nội dung',
      'Độ chính xác của số liệu và sự kiện',
      'Tính khách quan, không thiên vị quảng cáo',
      'Tính xác thực và uy tín của tác giả/nguồn tin',
    ],
    answer: [2, 4, 3, 0, 1],
    explanation:
      'Bộ tiêu chí AAOCC: Accuracy (Độ chính xác), Authenticity (Tính xác thực), Objectivity (Tính khách quan), Currency (Tính cập nhật), Coverage (Mức độ phù hợp).',
  },
  {
    obj: 5,
    unit: 16,
    type: 'matching',
    question:
      'Ghép nối các hình thức chia sẻ thông tin trực tuyến với đặc điểm hoạt động đúng nhất:',
    left: [
      'Blog (Nhật ký điện tử)',
      'Forum (Diễn đàn trực tuyến)',
      'Wiki (Bách khoa mở)',
    ],
    right: [
      'Trang thảo luận nơi người dùng đăng chủ đề (Topic) và những người khác bình luận hỏi đáp bên dưới',
      'Nguồn tài liệu tham khảo mở được xây dựng và chỉnh sửa nhờ sự đóng góp của nhiều thành viên cộng đồng',
      'Trang nhật ký trực tuyến nơi cá nhân hoặc nhóm đăng bài viết thể hiện góc nhìn của mình',
    ],
    answer: [2, 0, 1],
    explanation:
      'Blog là nhật ký trực tuyến cá nhân/nhóm; Forum là diễn đàn thảo luận theo chủ đề; Wiki là kho tài liệu mở do cộng đồng cùng biên tập.',
  },
  {
    obj: 5,
    unit: 18,
    type: 'single',
    question:
      'Theo nguyên tắc tham gia hội nghị truyền hình (Video Conferencing) chuẩn IC3 GS6, bạn nên chuẩn bị thiết bị và đăng nhập vào phòng họp trước giờ bắt đầu bao lâu?',
    options: [
      'Trước 10 phút',
      'Đúng giờ từng giây hoặc trễ 5 phút',
      'Trước 2 tiếng đồng hồ',
      'Chỉ đăng nhập khi có người gọi điện nhắc',
    ],
    answer: 0,
    explanation:
      'Người tham gia nên chuẩn bị không gian yên tĩnh, kiểm tra thiết bị và truy cập vào phòng họp trước 10 phút.',
  },
  {
    obj: 4,
    unit: 24,
    type: 'single',
    question:
      'Trong Microsoft Word, phím Backspace và phím Delete khác nhau như thế nào khi chỉnh sửa văn bản?',
    options: [
      'Backspace xóa ký tự bên TRÁI con trỏ soạn thảo; Delete xóa ký tự bên PHẢI con trỏ soạn thảo',
      'Backspace xóa toàn bộ dòng; Delete chỉ xóa chữ in hoa',
      'Backspace xóa ký tự bên PHẢI; Delete xóa ký tự bên TRÁI',
      'Cả hai phím đều chỉ dùng để xuống dòng mới',
    ],
    answer: 0,
    explanation:
      'Backspace xóa lùi ký tự nằm bên trái điểm chèn (Insertion Point), còn Delete xóa ký tự nằm ngay bên phải điểm chèn.',
  },
  {
    obj: 4,
    unit: 24,
    type: 'single',
    question:
      'Khi bạn mở một tập tin Word được gửi dưới dạng tệp đính kèm qua Email, Microsoft Word sẽ tự động kích hoạt chế độ nào để bảo vệ máy tính khỏi mã độc?',
    options: [
      'Protected Mode / Read Mode (Chế độ bảo vệ / Chỉ đọc)',
      'Full Edit Mode (Tự động chạy mọi Macro)',
      'Slide Show Mode',
      'Developer Mode',
    ],
    answer: 0,
    explanation:
      'Tập tin tải từ Internet hoặc đính kèm email mặc định mở ở chế độ Protected View / Read Mode để ngăn mã độc thực thi cho đến khi bạn bấm Enable Editing.',
  },
  {
    obj: 4,
    unit: 26,
    type: 'matching',
    question:
      'Ghép nối thao tác chọn văn bản nhanh trong Microsoft Word với kết quả tương ứng:',
    left: [
      'Nhấp đúp chuột (Double-click) vào một từ',
      'Giữ phím Ctrl và nhấp chuột vào một câu',
      'Nhấp chuột trái ba lần (Triple-click) vào một đoạn',
      'Nhấn tổ hợp phím Ctrl + A',
    ],
    right: [
      'Chọn toàn bộ văn bản trong tài liệu',
      'Chọn toàn bộ đoạn văn bản (Paragraph) đó',
      'Chọn duy nhất từ đó',
      'Chọn toàn bộ câu văn (Sentence) đó',
    ],
    answer: [2, 3, 1, 0],
    explanation:
      'Double-click chọn 1 từ; Ctrl + Click chọn 1 câu; Triple-click chọn 1 đoạn văn; Ctrl + A chọn toàn bộ tài liệu.',
  },
  {
    obj: 4,
    unit: 28,
    type: 'single',
    question:
      'Để xóa sạch toàn bộ định dạng (phông chữ, màu sắc, in đậm/nghiêng) khỏi đoạn văn bản đang chọn trong Word và đưa về kiểu chữ mặc định, bạn dùng lệnh nào?',
    options: [
      'Clear All Formatting (trong nhóm Font trên thẻ Home)',
      'Format Painter',
      'Find and Replace',
      'Track Changes',
    ],
    answer: 0,
    explanation:
      'Nút Clear All Formatting (biểu tượng chữ A kèm cục tẩy) trong nhóm Font trên thẻ Home giúp loại bỏ mọi định dạng khỏi vùng chọn.',
  },
  {
    obj: 4,
    unit: 31,
    type: 'single',
    question:
      'Trong Microsoft PowerPoint, khi nhấp vào một khung giữ chỗ (Placeholder), đường viền xung quanh khung hiển thị dạng NÉT ĐỨT (Dashed line) cho biết điều gì?',
    options: [
      'Đối tượng đang ở chế độ chỉnh sửa văn bản bên trong (Edit mode)',
      'Đối tượng đã bị khóa không thể sửa được',
      'Đối tượng đang ở chế độ chọn toàn khung (Select mode) để xóa khung',
      'Trang chiếu đang ở chế độ trình chiếu toàn màn hình',
    ],
    answer: 0,
    explanation:
      'Đường viền nét đứt biểu thị chế độ Edit (chỉnh sửa văn bản bên trong); đường viền liền nét (Solid line) biểu thị chế độ Select (chọn toàn bộ đối tượng).',
  },
  {
    obj: 4,
    unit: 33,
    type: 'single',
    question:
      'Bạn cần in 3 bản sao của một bài thuyết trình gồm 5 trang chiếu. Tùy chọn "Collated" (In theo bộ) sẽ xuất bản in theo thứ tự nào?',
    options: [
      'In trọn bộ 1-2-3-4-5, sau đó lặp lại 1-2-3-4-5 và 1-2-3-4-5',
      'In 3 bản của trang 1, rồi 3 bản của trang 2, tiếp tục đến trang 5',
      'Chỉ in duy nhất trang 1 và trang 5',
      'In gộp tất cả 5 trang vào cùng 1 mặt giấy',
    ],
    answer: 0,
    explanation:
      'Collated sắp xếp bản in hoàn chỉnh theo từng bộ (1-2-3-4-5 rồi lặp lại), giúp bạn không phải mất công nhặt ghép từng trang như Uncollated (1-1-1, 2-2-2...).',
  },
  {
    obj: 6,
    unit: 34,
    type: 'single',
    question:
      'Tính năng Đồng tác giả (Co-authoring) trong Microsoft SharePoint và Office 365 mang lại lợi ích chính nào sau đây?',
    options: [
      'Nhiều thành viên có thể cùng biên tập chỉnh sửa đồng thời một tài liệu từ các nơi khác nhau theo thời gian thực và tự động lưu',
      'Chỉ cho phép 1 người mở tệp, những người khác phải chờ 24 giờ',
      'Tự động xóa tài liệu sau khi chỉnh sửa xong',
      'Không cần kết nối Internet vẫn đồng bộ trực tiếp theo từng giây',
    ],
    answer: 0,
    explanation:
      'Co-authoring cho phép nhiều người cùng chỉnh sửa đồng thời trên một tệp Word, Excel hoặc PowerPoint trực tuyến và tự động lưu phiên bản mới nhất.',
  },
  {
    obj: 6,
    unit: 34,
    type: 'matrix',
    question:
      'Xác định các đặc điểm của hệ thống quản lý nội dung tích hợp SharePoint CMS (Đúng hoặc Sai):',
    rows: [
      {
        text: 'Lưu trữ dữ liệu phân cấp có tổ chức và cho phép phân quyền truy cập chi tiết cho từng người dùng.',
        ans: true,
      },
      {
        text: 'Duy trì lịch sử các phiên bản chính (Major Versions) và phiên bản phụ (Minor Versions) của tài liệu.',
        ans: true,
      },
      {
        text: 'Gửi thông báo tự động mỗi khi nội dung tài liệu quan trọng có sự thay đổi.',
        ans: true,
      },
    ],
    explanation:
      'SharePoint không chỉ là kho lưu trữ mà là hệ thống quản lý nội dung tích hợp (CMS) hỗ trợ phân cấp, phân quyền, quản lý phiên bản Major/Minor và thông báo thay đổi.',
  },
  {
    obj: 7,
    unit: 20,
    type: 'single',
    question:
      'Điểm khác biệt kỹ thuật chính giữa Sâu máy tính (Worm) và Ngựa thành Troy (Trojan) là gì?',
    options: [
      'Worm có khả năng tự nhân bản và tự lây lan qua mạng làm nghẽn băng thông; Trojan không tự nhân bản mà ngụy trang thành phần mềm vô hại',
      'Worm chỉ lây qua đĩa CD; Trojan tự nhân bản hàng triệu bản mỗi giây',
      'Worm giúp tăng tốc độ mạng; Trojan là phần mềm diệt virus',
      'Cả hai đều là phần cứng gắn ngoài',
    ],
    answer: 0,
    explanation:
      'Worm tự nhân bản (self-replicating) và tự lây lan qua mạng; Trojan (Trojan Horse) không tự nhân bản mà đánh lừa người dùng cài đặt để mở cửa hậu cho tin tặc truy cập từ xa.',
  },
  {
    obj: 7,
    unit: 21,
    type: 'single',
    question:
      'Khi bắt buộc phải truy cập mạng Wi-Fi công cộng tại sân bay hoặc quán cà phê để kiểm tra thông tin công việc, giải pháp nào giúp mã hóa đường truyền bảo vệ dữ liệu của bạn?',
    options: [
      'Sử dụng mạng riêng ảo VPN (Virtual Private Network) và chọn cấu hình mạng Public',
      'Bật chế độ chia sẻ tệp công cộng cho mọi người trong mạng',
      'Kết nối vào mạng Ad-hoc không đặt mật khẩu',
      'Tắt tường lửa Windows Firewall',
    ],
    answer: 0,
    explanation:
      'VPN tạo ra đường hầm mã hóa an toàn khi truyền dữ liệu qua mạng công cộng, kết hợp với cấu hình mạng Public để ngăn các máy lạ truy cập thiết bị của bạn.',
  },
  {
    obj: 7,
    unit: 22,
    type: 'matching',
    question:
      'Ghép nối 3 loại Cookie trình duyệt web với đặc điểm hoạt động đúng nhất:',
    left: ['First-party Cookies', 'Third-party Cookies', 'Session Cookies'],
    right: [
      'Chỉ lưu tạm thời trong bộ nhớ và tự động bị xóa ngay khi đóng trình duyệt web',
      'Được tạo ra trực tiếp bởi chính trang web mà bạn đang truy cập',
      'Được tạo ra bởi một tên miền khác (như mạng quảng cáo) liên kết trên trang web bạn đang xem',
    ],
    answer: [1, 2, 0],
    explanation:
      'First-party Cookie thuộc về chính trang web đang truy cập; Third-party Cookie đến từ bên thứ ba (quảng cáo/theo dõi); Session Cookie chỉ tồn tại trong phiên làm việc và xóa khi đóng trình duyệt.',
  },
  {
    obj: 7,
    unit: 23,
    type: 'single',
    question:
      'Để phòng ngừa hội chứng thị giác màn hình (nhức mỏi mắt, khô mắt) khi làm việc lâu với máy tính, khoảng cách từ mắt đến màn hình nên duy trì ở mức nào?',
    options: [
      'Từ 24 đến 30 inch (khoảng 61 đến 76 cm)',
      'Từ 5 đến 10 cm sát màn hình',
      'Từ 3 đến 4 mét',
      'Không cần quan tâm đến khoảng cách',
    ],
    answer: 0,
    explanation:
      'Theo khuyến nghị công thái học trong IC3 GS6 Level 1, màn hình nên đặt cách mắt từ 24–30 inch (61–76 cm), tốc độ làm mới tối thiểu 72Hz và đứng dậy nghỉ ngơi sau mỗi 1 giờ.',
  },
];

interface TopicTemplate {
  obj: number;
  unit: number;
  q: string;
  opts: string[];
  ans: number;
  exp: string;
}

const TOPIC_POOL: TopicTemplate[] = [
  {
    obj: 1,
    unit: 1,
    q: 'Thiết bị nào sau đây thuộc nhóm phần cứng BÊN NGOÀI (External Hardware) của máy tính để bàn?',
    opts: ['Màn hình (Monitor)', 'Bo mạch chủ (Mainboard)', 'Chip CPU', 'Thanh nhớ RAM'],
    ans: 0,
    exp: 'Màn hình (Monitor) là thiết bị phần cứng bên ngoài hiển thị thông tin. Mainboard, CPU và RAM nằm bên trong thùng máy.',
  },
  {
    obj: 1,
    unit: 1,
    q: 'Đặc tính nào mô tả đúng về bộ nhớ chỉ đọc ROM (Read Only Memory)?',
    opts: [
      'Không mất dữ liệu khi ngắt nguồn điện (Non-Volatile) và chứa chương trình khởi động máy',
      'Mất toàn bộ dữ liệu ngay khi tắt máy tính',
      'Có thể tháo rời dễ dàng như thẻ nhớ USB',
      'Quyết định tốc độ mở nhiều tab trình duyệt cùng lúc',
    ],
    ans: 0,
    exp: 'ROM là bộ nhớ không khả biến (Non-Volatile), lưu giữ cố định các lệnh khởi động hệ thống ngay cả khi mất điện.',
  },
  {
    obj: 1,
    unit: 1,
    q: 'Loại ổ đĩa lưu trữ nào sử dụng tia laser để đọc và ghi ("Burn") dữ liệu lên bề mặt đĩa CD, DVD hoặc Blu-ray?',
    opts: [
      'Ổ đĩa quang (Optical Disc Drive)',
      'Ổ cứng thể rắn SSD',
      'Thẻ nhớ SD Card',
      'Bộ nhớ đệm CPU Cache',
    ],
    ans: 0,
    exp: 'Ổ đĩa quang (Optical Disc Drive) dùng tia laser để đọc/ghi dữ liệu trên các loại đĩa quang CD, DVD và Blu-ray.',
  },
  {
    obj: 1,
    unit: 1,
    q: 'Phương thức lưu trữ nào cho phép bạn truy cập tài liệu từ bất kỳ thiết bị nào có Internet thông qua máy chủ của Google, Microsoft hoặc Apple?',
    opts: [
      'Lưu trữ đám mây (Cloud Storage)',
      'Đĩa mềm (Floppy Disk)',
      'Bộ nhớ ROM BIOS',
      'Đĩa CD-ROM',
    ],
    ans: 0,
    exp: 'Cloud Storage (OneDrive, Google Drive, iCloud, Dropbox) lưu trữ dữ liệu trên máy chủ từ xa thông qua Internet.',
  },
  {
    obj: 1,
    unit: 2,
    q: 'Trên bàn phím của máy tính Apple Mac, ba phím sửa đổi (Modifier Keys) tương đương với Ctrl, Alt, Windows là gì?',
    opts: [
      'Control, Option và Command',
      'F1, F2 và F3',
      'Insert, Home và Page Up',
      'Num Lock, Caps Lock và Scroll Lock',
    ],
    ans: 0,
    exp: 'Bàn phím macOS sử dụng các phím sửa đổi đặc trưng gồm Control, Option và Command để thực hiện tổ hợp phím tắt.',
  },
  {
    obj: 1,
    unit: 2,
    q: 'Thao tác giữ phím Ctrl đồng thời lăn bánh xe cuộn của chuột (Scroll Wheel) trong các ứng dụng văn phòng hoặc trình duyệt có tác dụng gì?',
    opts: [
      'Phóng to hoặc thu nhỏ (Zoom) nội dung hiển thị',
      'Xóa vĩnh viễn tệp đang chọn',
      'Tắt nguồn máy tính ngay lập tức',
      'Chuyển đổi ngôn ngữ bàn phím',
    ],
    ans: 0,
    exp: 'Giữ phím Ctrl và lăn bánh xe cuộn chuột là thao tác chuẩn để phóng to (Zoom in) hoặc thu nhỏ (Zoom out) giao diện tài liệu/trang web.',
  },
  {
    obj: 1,
    unit: 2,
    q: 'Thiết bị ngoại vi nào vừa thực hiện chức năng nhập dữ liệu (qua micro) vừa thực hiện chức năng xuất dữ liệu (qua tai nghe)?',
    opts: [
      'Tai nghe kèm micro (Headset)',
      'Máy in phun (Inkjet Printer)',
      'Chuột quang không dây',
      'Máy chiếu (Projector)',
    ],
    ans: 0,
    exp: 'Headset tích hợp cả loa tai nghe (Output) và micro thu âm (Input) nên vừa là thiết bị nhập vừa là thiết bị xuất.',
  },
  {
    obj: 1,
    unit: 2,
    q: 'Chuẩn cáp kết nối nào sau đây cho phép truyền tải tốc độ dữ liệu lý thuyết lên tới 480 Mbps ở phiên bản 2.0 và 5 Gbps ở phiên bản 3.0?',
    opts: [
      'USB (Universal Serial Bus)',
      'Cổng âm thanh 3.5mm',
      'Cổng VGA 15 chân',
      'Cổng nguồn AC',
    ],
    ans: 0,
    exp: 'Chuẩn kết nối USB 2.0 đạt tốc độ tối đa 480 Mbps, trong khi USB 3.0 đạt tốc độ lý thuyết lên tới 5 Gbps.',
  },
  {
    obj: 1,
    unit: 3,
    q: 'Ưu điểm lớn nhất của máy tính để bàn (Desktop Computer) so với máy tính xách tay (Laptop) là gì?',
    opts: [
      'Cấu hình mạnh mẽ hơn, tản nhiệt tốt và dễ dàng tiếp cận để nâng cấp, sửa chữa linh kiện',
      'Có pin tích hợp hoạt động liên tục 12 giờ khi mất điện',
      'Dễ dàng bỏ vừa túi áo khoác để mang đi công tác',
      'Luôn tích hợp sẵn màn hình cảm ứng gập 360 độ',
    ],
    ans: 0,
    exp: 'Desktop có không gian thùng máy rộng rãi nên linh kiện mạnh mẽ, dễ tháo lắp nâng cấp hoặc sửa chữa hơn Laptop.',
  },
  {
    obj: 1,
    unit: 3,
    q: 'Dòng máy tính để bàn nào tích hợp toàn bộ bo mạch chủ, CPU, ổ cứng và loa vào ngay phía sau màn hình hiển thị (tiêu biểu là Apple iMac)?',
    opts: [
      'Máy tính tất cả trong một (All-in-One)',
      'Máy tính bảng (Tablet)',
      'Điện thoại thông minh (Smartphone)',
      'Chromebook',
    ],
    ans: 0,
    exp: 'Máy tính All-in-One tích hợp toàn bộ linh kiện hệ thống vào chung một khối với màn hình, giúp tiết kiệm diện tích bàn làm việc.',
  },
  {
    obj: 1,
    unit: 4,
    q: 'Ưu điểm nổi bật của Ứng dụng Web (Web-based Applications như Google Docs, Office Online) so với phần mềm cài đặt cục bộ là gì?',
    opts: [
      'Không yêu cầu cài đặt lên ổ cứng và không phụ thuộc vào hệ điều hành, chỉ cần trình duyệt có Internet',
      'Hoạt động tốt nhất khi ngắt hoàn toàn kết nối mạng',
      'Chỉ chạy được trên duy nhất hệ điều hành Windows',
      'Không bao giờ cho phép chia sẻ tài liệu với người khác',
    ],
    ans: 0,
    exp: 'Ứng dụng Web chạy trực tiếp bên trong trình duyệt web qua Internet nên hoạt động đa nền tảng không phụ thuộc hệ điều hành.',
  },
  {
    obj: 1,
    unit: 4,
    q: 'Người dùng thiết bị sử dụng hệ điều hành iOS của Apple tải và cài đặt ứng dụng chính thức từ cửa hàng nào?',
    opts: [
      'Apple App Store',
      'Google Play Store',
      'BlackBerry World',
      'Windows Store',
    ],
    ans: 0,
    exp: 'Apple App Store là kho ứng dụng chính thức cho iOS/iPadOS; Google Play Store dành cho Android.',
  },
  {
    obj: 1,
    unit: 5,
    q: 'Vai trò cốt lõi của Hệ điều hành (Operating System) trong một hệ thống máy tính là gì?',
    opts: [
      'Quản lý tài nguyên phần cứng, quản lý tập tin và làm trung gian giao tiếp giữa người dùng, ứng dụng với phần cứng',
      'Chỉ dùng để soạn thảo văn bản và vẽ biểu đồ tài chính',
      'Thay thế hoàn toàn bộ nhớ RAM và ổ cứng SSD',
      'Ngăn chặn mọi kết nối Internet',
    ],
    ans: 0,
    exp: 'Hệ điều hành là phần mềm hệ thống nền tảng điều phối toàn bộ phần cứng, tệp tin và cung cấp môi trường cho ứng dụng hoạt động.',
  },
  {
    obj: 1,
    unit: 5,
    q: 'Trong các hệ điều hành sau đây, hệ điều hành nào thuộc nhóm mã nguồn đóng (Closed-source / Proprietary)?',
    opts: [
      'Microsoft Windows và Apple iOS',
      'Linux Ubuntu',
      'Android (AOSP)',
      'UNIX mã nguồn mở',
    ],
    ans: 0,
    exp: 'Microsoft Windows, macOS và iOS là các hệ điều hành thương mại mã nguồn đóng; Linux và Android dựa trên mã nguồn mở.',
  },
  {
    obj: 1,
    unit: 6,
    q: 'Trên hệ điều hành Windows 10, hai cách tiêu chuẩn để mở trình đơn Bắt đầu (Start Menu) là gì?',
    opts: [
      'Nhấp chuột vào nút Start ở góc dưới bên trái màn hình hoặc nhấn phím Windows trên bàn phím',
      'Nhấn tổ hợp phím Ctrl + W hoặc Alt + F4',
      'Nhấp đúp vào thùng rác Recycle Bin',
      'Rút dây mạng Ethernet',
    ],
    ans: 0,
    exp: 'Bạn có thể mở Start Menu bằng cách nhấp biểu tượng Windows trên Taskbar hoặc bấm phím logo Windows trên bàn phím.',
  },
  {
    obj: 1,
    unit: 6,
    q: 'Khi sử dụng điện thoại thông minh, thao tác "Chạm và giữ" (Touch and Hold) lên một biểu tượng ứng dụng hoặc trường văn bản thường có tác dụng gì?',
    opts: [
      'Hiển thị menu tùy chọn bật lên (Context Menu) hoặc cho phép di chuyển biểu tượng/tiện ích',
      'Tắt nguồn điện thoại ngay lập tức',
      'Xóa toàn bộ ảnh trong thư viện',
      'Chụp ảnh màn hình',
    ],
    ans: 0,
    exp: 'Touch and Hold trên thiết bị cảm ứng tương đương với thao tác nhấp chuột phải trên máy tính, mở ra menu ngữ cảnh hoặc chế độ sắp xếp màn hình.',
  },
  {
    obj: 1,
    unit: 7,
    q: 'Tên tập tin nào sau đây VI PHẠM quy tắc đặt tên của hệ điều hành Windows?',
    opts: [
      'Bao_cao:2025.docx (chứa dấu hai chấm :)',
      'Bao_cao_2025.docx',
      'Bai-tap-IC3-GS6.pdf',
      'Hinh anh du lich 01.jpg',
    ],
    ans: 0,
    exp: 'Windows cấm sử dụng 9 ký tự đặc biệt trong tên tệp và thư mục: \\ / : * ? " < > |. Dấu hai chấm (:) là ký tự không hợp lệ.',
  },
  {
    obj: 1,
    unit: 7,
    q: 'Tính năng tích hợp sẵn trong Windows 10 cho phép tự động sao lưu định kỳ các phiên bản của tệp cá nhân sang ổ đĩa ngoài được gọi là gì?',
    opts: [
      'File History (Lịch sử tập tin)',
      'Disk Cleanup',
      'Task Manager',
      'Device Manager',
    ],
    ans: 0,
    exp: 'File History (trong Settings -> Update & Security -> Backup) tự động sao lưu các thư mục cá nhân sang ổ đĩa dự phòng.',
  },
  {
    obj: 1,
    unit: 8,
    q: 'Thành phần phần cứng nào bắt buộc phải có trên máy tính để tạo kết nối vật lý thông qua cáp mạng Ethernet trong mạng LAN?',
    opts: [
      'Card giao diện mạng NIC (Network Interface Card)',
      'Card âm thanh (Sound Card)',
      'Ổ đĩa quang DVD',
      'Quạt tản nhiệt CPU',
    ],
    ans: 0,
    exp: 'NIC (Network Interface Card) cung cấp cổng kết nối vật lý (như RJ-45) và xử lý tín hiệu truyền dữ liệu giữa máy tính với mạng LAN.',
  },
  {
    obj: 1,
    unit: 8,
    q: 'Tổ chức cung cấp dịch vụ kết nối Internet cho hộ gia đình, trường học và doanh nghiệp được viết tắt là gì?',
    opts: [
      'ISP (Internet Service Provider)',
      'URL (Uniform Resource Locator)',
      'PDF (Portable Document Format)',
      'CPU (Central Processing Unit)',
    ],
    ans: 0,
    exp: 'ISP (Internet Service Provider - Nhà cung cấp dịch vụ Internet) cung cấp đường truyền kết nối Internet toàn cầu cho người dùng.',
  },
  {
    obj: 1,
    unit: 9,
    q: 'Hai dải băng tần sóng vô tuyến phổ biến được sử dụng trong các mạng Wi-Fi (WLAN) hiện nay là gì?',
    opts: ['2.4 GHz và 5 GHz', '100 Hz và 200 Hz', '50 MHz và 60 MHz', '10 THz và 20 THz'],
    ans: 0,
    exp: 'Các bộ định tuyến Wi-Fi tiêu chuẩn hoạt động trên hai băng tần sóng vô tuyến là 2.4 GHz và 5 GHz.',
  },
  {
    obj: 1,
    unit: 9,
    q: 'Trước khi hai thiết bị Bluetooth (ví dụ điện thoại và tai nghe không dây) có thể truyền dữ liệu cho nhau, người dùng bắt buộc phải thực hiện thao tác gì?',
    opts: [
      'Ghép nối hai thiết bị với nhau (Pairing / Paired)',
      'Cắm cáp mạng RJ-45 nối hai thiết bị',
      'Khởi động lại bộ định tuyến của nhà mạng ISP',
      'Cài đặt phần mềm Microsoft Excel',
    ],
    ans: 0,
    exp: 'Thiết bị Bluetooth phải được bật chế độ dò tìm và ghép nối (Paired) để xác thực kết nối trước khi giao tiếp.',
  },
  {
    obj: 3,
    unit: 10,
    q: 'Khi di chuyển con trỏ chuột lên một siêu liên kết (Hyperlink) hợp lệ trên trang web, hình dạng con trỏ chuột sẽ thay đổi như thế nào?',
    opts: [
      'Biến thành biểu tượng bàn tay trỏ (Hand pointer)',
      'Biến thành biểu tượng đồng hồ cát ngừng hoạt động',
      'Biến mất hoàn toàn khỏi màn hình',
      'Biến thành biểu tượng thùng rác',
    ],
    ans: 0,
    exp: 'Con trỏ chuột chuyển thành hình bàn tay trỏ khi rê qua Hyperlink để báo hiệu vùng đó có thể nhấp để chuyển hướng.',
  },
  {
    obj: 3,
    unit: 11,
    q: 'Tính năng lưu địa chỉ trang web yêu thích trên trình duyệt Microsoft Edge được gọi là gì?',
    opts: ['Favorite', 'Slide Sorter', 'Taskbar', 'Firewall'],
    ans: 0,
    exp: 'Trên Microsoft Edge, tính năng đánh dấu trang được gọi là Favorite (ngôi sao kèm dấu cộng), còn trên Google Chrome gọi là Bookmark.',
  },
  {
    obj: 3,
    unit: 11,
    q: 'Nút điều hướng Refresh (Tải lại) trên thanh công cụ trình duyệt web có chức năng gì?',
    opts: [
      'Tải lại và cập nhật nội dung mới nhất của trang web hiện tại từ máy chủ',
      'Quay lại trang web đã xem trước đó',
      'Đóng toàn bộ cửa sổ trình duyệt',
      'Xóa sạch lịch sử duyệt web',
    ],
    ans: 0,
    exp: 'Nút Refresh (F5 / Ctrl + R) yêu cầu trình duyệt tải lại nội dung trang web hiện hành để cập nhật thông tin mới.',
  },
  {
    obj: 3,
    unit: 12,
    q: 'Để thu hẹp phạm vi tìm kiếm trên Google khi muốn tìm chính xác cụm từ "biến đổi khí hậu ở Việt Nam", bạn nên sử dụng ký hiệu nào?',
    opts: [
      'Đặt cụm từ trong dấu ngoặc kép: "biến đổi khí hậu ở Việt Nam"',
      'Viết hoa toàn bộ chữ cái',
      'Thêm dấu chấm hỏi vào cuối câu',
      'Xóa bớt các từ khóa quan trọng',
    ],
    ans: 0,
    exp: 'Đặt cụm từ trong dấu ngoặc kép ("...") buộc công cụ tìm kiếm chỉ trả về các kết quả chứa đúng nguyên văn cụm từ đó.',
  },
  {
    obj: 3,
    unit: 13,
    q: 'Hành vi sao chép nội dung bài viết từ Internet và nộp làm bài tập của mình mà không ghi nguồn trích dẫn được gọi là gì?',
    opts: [
      'Đạo văn (Plagiarism) và vi phạm bản quyền',
      'Sao lưu dự phòng (Backup)',
      'Duyệt web riêng tư (Incognito)',
      'Đồng tác giả (Co-authoring)',
    ],
    ans: 0,
    exp: 'Sử dụng tác phẩm của người khác mà không xin phép hoặc không trích dẫn nguồn là hành vi đạo văn (Plagiarism).',
  },
  {
    obj: 2,
    unit: 14,
    q: 'Việc xây dựng hồ sơ chuyên nghiệp trên LinkedIn, chia sẻ kiến thức hữu ích và loại bỏ hình ảnh phản cảm giúp ích gì cho bạn?',
    opts: [
      'Xây dựng Danh tính kỹ thuật số tích cực và Thương hiệu cá nhân (Personal Brand) tốt',
      'Xóa sạch toàn bộ dữ liệu trên máy chủ Internet',
      'Miễn nhiễm với mọi loại virus máy tính',
      'Tăng dung lượng ổ cứng SSD',
    ],
    ans: 0,
    exp: 'Quản lý nội dung đăng tải chuyên nghiệp giúp tạo dựng danh tính trực tuyến tích cực, thuận lợi cho học tập và tuyển dụng sau này.',
  },
  {
    obj: 2,
    unit: 15,
    q: 'Trong bộ tiêu chí AAOCC đánh giá chất lượng thông tin, tiêu chí "Currency" yêu cầu người đọc kiểm tra yếu tố nào của trang web?',
    opts: [
      'Ngày xuất bản và ngày cập nhật gần nhất để đảm bảo thông tin không bị lỗi thời',
      'Đơn vị tiền tệ dùng để mua hàng trên web',
      'Số lượng hình ảnh động trên trang',
      'Tốc độ tải trang tính bằng giây',
    ],
    ans: 0,
    exp: 'Currency (Thông tin cập nhật) đánh giá tính thời sự và ngày cập nhật mới nhất của nguồn tài liệu.',
  },
  {
    obj: 5,
    unit: 16,
    q: 'Nền tảng nào sau đây được thiết kế chuyên biệt cho các chuyên gia kết nối mạng lưới nghề nghiệp, đăng hồ sơ kỹ năng và tìm kiếm việc làm?',
    opts: ['LinkedIn', 'TikTok', 'Snapchat', 'Pinterest'],
    ans: 0,
    exp: 'LinkedIn là mạng xã hội nghề nghiệp hàng đầu dành cho chuyên gia, nhà tuyển dụng và doanh nghiệp.',
  },
  {
    obj: 5,
    unit: 17,
    q: 'Khi đăng ký sử dụng mạng Internet tại trường học hoặc công ty, văn bản quy định các hành vi được phép và bị cấm trên hệ thống mạng gọi là gì?',
    opts: [
      'Chính sách sử dụng chấp nhận được (AUP - Acceptable Use Policy)',
      'Thỏa thuận bảo hành phần cứng',
      'Giấy phép Creative Commons',
      'Bảng tính điện tử',
    ],
    ans: 0,
    exp: 'AUP (Acceptable Use Policy) là tài liệu quy tắc sử dụng mạng và thiết bị công nghệ một cách an toàn, hợp pháp.',
  },
  {
    obj: 5,
    unit: 18,
    q: 'Trong một buổi họp trực tuyến qua Zoom hoặc Microsoft Teams, bạn nên làm gì với Micro của mình khi đang lắng nghe người khác phát biểu?',
    opts: [
      'Tắt Micro (Mute) để tránh tạp âm làm ảnh hưởng đến cuộc họp, chỉ bật khi đến lượt nói',
      'Luôn mở Micro ở mức âm lượng tối đa',
      'Gõ bàn phím thật mạnh gần Micro',
      'Bật nhạc nền cho mọi người cùng nghe',
    ],
    ans: 0,
    exp: 'Tắt Micro khi không phát biểu là quy tắc cơ bản trong hội nghị truyền hình để giữ âm thanh phòng họp trong trẻo, chuyên nghiệp.',
  },
  {
    obj: 7,
    unit: 19,
    q: 'Tại sao bạn tuyệt đối không nên lưu thông tin đăng nhập (Save Password) và phải đăng xuất (Sign out) sau khi sử dụng máy tính ở thư viện công cộng?',
    opts: [
      'Vì người sử dụng tiếp theo trên máy tính đó có thể truy cập trái phép vào tài khoản và đánh cắp dữ liệu của bạn',
      'Vì lưu mật khẩu sẽ làm hỏng bàn phím máy tính',
      'Vì trình duyệt công cộng tự động gửi mật khẩu về nhà bạn',
      'Vì máy tính công cộng không có kết nối mạng',
    ],
    ans: 0,
    exp: 'Máy tính công cộng có nhiều người dùng chung; việc không đăng xuất hoặc lưu mật khẩu sẽ khiến người dùng kế tiếp dễ dàng chiếm đoạt tài khoản.',
  },
  {
    obj: 7,
    unit: 20,
    q: 'Loại phần mềm độc hại nào sau khi xâm nhập sẽ mã hóa toàn bộ tập tin trên máy tính hoặc mạng nội bộ và yêu cầu nạn nhân trả tiền để lấy khóa giải mã?',
    opts: [
      'Ransomware (Mã độc tống tiền)',
      'Adware (Phần mềm quảng cáo)',
      'Firewall (Tường lửa)',
      'Driver (Trình điều khiển)',
    ],
    ans: 0,
    exp: 'Ransomware mã hóa dữ liệu của nạn nhân và hiển thị thông báo đòi tiền chuộc (ransom) để khôi phục quyền truy cập.',
  },
  {
    obj: 7,
    unit: 20,
    q: 'Kẻ gian gửi một email giả mạo ngân hàng thông báo tài khoản của bạn sắp bị khóa và yêu cầu nhấp vào đường link để nhập mật khẩu, mã OTP. Đây là hình thức tấn công gì?',
    opts: [
      'Phishing (Lừa đảo trực tuyến thuộc kỹ thuật Social Engineering)',
      'Duyệt web ẩn danh (Incognito)',
      'Sao lưu đám mây (Cloud Backup)',
      'Đồng tác giả (Co-authoring)',
    ],
    ans: 0,
    exp: 'Phishing là hình thức tấn công phi kỹ thuật (Social Engineering) giả danh tổ chức uy tín qua email/tin nhắn để đánh cắp thông tin nhạy cảm.',
  },
  {
    obj: 7,
    unit: 21,
    q: 'Tính năng bảo mật tích hợp sẵn trên trình duyệt của Microsoft giúp cảnh báo và chặn các trang web lừa đảo (Phishing) hoặc chứa phần mềm độc hại được gọi là gì?',
    opts: ['SmartScreen Filter', 'Slide Sorter', 'Format Painter', 'AutoSave'],
    ans: 0,
    exp: 'Microsoft SmartScreen Filter phân tích độ uy tín của trang web và tệp tải xuống để cảnh báo người dùng trước các mối đe dọa Phishing/Malware.',
  },
  {
    obj: 7,
    unit: 22,
    q: 'Phím tắt tiêu chuẩn để mở cửa sổ duyệt web ẩn danh (New Incognito Window) trên trình duyệt Google Chrome là gì?',
    opts: ['Ctrl + Shift + N', 'Ctrl + T', 'Ctrl + H', 'Ctrl + S'],
    ans: 0,
    exp: 'Trên Google Chrome, tổ hợp phím Ctrl + Shift + N mở cửa sổ ẩn danh mới (trên Microsoft Edge là Ctrl + Shift + P).',
  },
  {
    obj: 7,
    unit: 23,
    q: 'Khi phát hiện mình đang bị bắt nạt trực tuyến (Cyberbullying) qua tin nhắn đe dọa trên mạng xã hội, 3 hành động đúng đắn bạn cần thực hiện là gì?',
    opts: [
      'Chặn tài khoản kẻ bắt nạt, lưu giữ bằng chứng (không chuyển tiếp phát tán) và chia sẻ với bố mẹ/thầy cô',
      'Nhắn tin chửi bới trả thù lại ngay lập tức',
      'Xóa sạch mọi bằng chứng và giữ bí mật một mình',
      'Chuyển tiếp tin nhắn đe dọa cho tất cả bạn bè',
    ],
    ans: 0,
    exp: 'Quy trình xử lý Cyberbullying chuẩn gồm: Chặn liên lạc -> Chụp/lưu bản cứng bằng chứng (không phát tán) -> Báo cho người lớn đáng tin cậy (cha mẹ, thầy cô).',
  },
  {
    obj: 7,
    unit: 23,
    q: 'Hội chứng chấn thương căng thẳng do lặp đi lặp lại (RSI - Repetitive Strain Injury) khi dùng máy tính thường gây đau mỏi ở bộ phận nào và cách phòng tránh là gì?',
    opts: [
      'Đau cổ tay, bàn tay, cánh tay và cổ; phòng tránh bằng ghế tựa lưng chuẩn, đệm kê cổ tay và nghỉ giải lao mỗi giờ',
      'Đau răng và đau dạ dày; phòng tránh bằng cách tăng độ sáng màn hình',
      'Gãy xương chân; phòng tránh bằng cách dùng chuột không dây',
      'Suy giảm thính lực; phòng tránh bằng cách tắt loa',
    ],
    ans: 0,
    exp: 'RSI ảnh hưởng tới cổ tay, bàn tay, cánh tay và cổ do tư thế gõ phím/dùng chuột lặp lại lâu ngày; cần ngồi đúng tư thế, dùng đệm cổ tay và đứng dậy vận động mỗi giờ.',
  },
  {
    obj: 4,
    unit: 24,
    q: 'Thanh công cụ truy cập nhanh QAT (Quick Access Toolbar) nằm ở góc trên bên trái cửa sổ Microsoft Word mặc định hiển thị 3 nút lệnh nào?',
    opts: [
      'Save, Undo và Redo',
      'Cut, Copy và Paste',
      'Bold, Italic và Underline',
      'Print, Export và Close',
    ],
    ans: 0,
    exp: 'Theo mặc định, Quick Access Toolbar (QAT) trong Office hiển thị sẵn 3 lệnh thường dùng nhất: Save (Lưu), Undo (Hoàn tác) và Redo (Làm lại).',
  },
  {
    obj: 4,
    unit: 24,
    q: 'Khi muốn lưu tài liệu Word sang định dạng tệp giúp giữ nguyên 100% phông chữ, bố cục và cho phép mở xem trên mọi thiết bị mà người khác không dễ dàng chỉnh sửa nội dung, bạn chọn định dạng nào?',
    opts: [
      'PDF (*.pdf)',
      'Plain Text (*.txt)',
      'Rich Text Format (*.rtf)',
      'Word 97-2003 (*.doc)',
    ],
    ans: 0,
    exp: 'Định dạng PDF (Portable Document Format) bảo toàn nguyên vẹn thiết kế, bố cục và phông chữ trên mọi hệ điều hành mà không cần phần mềm gốc.',
  },
  {
    obj: 4,
    unit: 25,
    q: 'Trong hộp thoại Find and Replace (Ctrl + H) của Microsoft Word, nút lệnh "Replace All" có tác dụng gì?',
    opts: [
      'Tự động tìm và thay thế TẤT CẢ các từ/cụm từ khớp trong toàn bộ tài liệu cùng một lúc',
      'Chỉ thay thế duy nhất từ đầu tiên tìm thấy',
      'Bỏ qua từ hiện tại và chuyển sang từ tiếp theo',
      'Xóa toàn bộ tài liệu',
    ],
    ans: 0,
    exp: 'Replace All thay thế toàn bộ các lần xuất hiện của từ khóa tìm kiếm trong cả văn bản chỉ bằng một cú nhấp chuột.',
  },
  {
    obj: 4,
    unit: 26,
    q: 'Khi nào bạn nên sử dụng danh sách đánh số thứ tự (Numbering) thay vì danh sách dấu đầu dòng (Bullet) trong văn bản?',
    opts: [
      'Khi cần liệt kê các bước thực hiện theo trình tự bắt buộc hoặc xếp hạng mức độ ưu tiên',
      'Khi liệt kê các ý có tầm quan trọng ngang nhau và không cần thứ tự',
      'Khi muốn xóa toàn bộ định dạng đoạn văn',
      'Khi muốn căn giữa tiêu đề bài viết',
    ],
    ans: 0,
    exp: 'Numbering (1, 2, 3...) dùng cho quy trình các bước tuần tự hoặc danh sách có thứ bậc; Bullet dùng cho các ý liệt kê ngang hàng.',
  },
  {
    obj: 4,
    unit: 27,
    q: 'Để điều chỉnh khoảng cách lề trên, lề dưới, lề trái và lề phải của trang văn bản trong Microsoft Word, bạn sử dụng lệnh nào trên thẻ Layout?',
    opts: ['Margins (trong nhóm Page Setup)', 'Orientation', 'Line Spacing', 'Word Count'],
    ans: 0,
    exp: 'Trên thẻ Layout -> nhóm Page Setup, lệnh Margins cho phép chọn các mức lề có sẵn (Normal, Narrow, Wide) hoặc tùy chỉnh thông số qua Custom Margins.',
  },
  {
    obj: 4,
    unit: 28,
    q: 'Tập hợp đồng bộ các yếu tố thiết kế bao gồm Bảng màu (Theme Colors), Phông chữ (Theme Fonts) và Hiệu ứng đồ họa giúp tạo diện mạo thống nhất cho toàn bộ tài liệu Office được gọi là gì?',
    opts: [
      'Theme (Chủ đề)',
      'Footnote (Chú thích chân trang)',
      'Bookmark (Dấu trang)',
      'Hyperlink (Siêu liên kết)',
    ],
    ans: 0,
    exp: 'Theme kết hợp đồng bộ màu sắc, phông chữ và hiệu ứng đồ họa để toàn bộ tài liệu Word hoặc bài trình chiếu PowerPoint có phong cách nhất quán.',
  },
  {
    obj: 4,
    unit: 29,
    q: 'Theo nguyên tắc thiết kế bài trình chiếu chuyên nghiệp (Presentation Design), mỗi trang chiếu (Slide) chỉ nên trình bày tối đa bao nhiêu ý chính và nên viết dưới dạng gì?',
    opts: [
      'Từ 3 đến 5 ý chính, tóm tắt ngắn gọn bằng các từ khóa (Keywords) thay vì đoạn văn dài',
      'Từ 15 đến 20 đoạn văn dài đầy đủ câu chữ',
      'Chỉ chứa duy nhất 1 chữ cái',
      'Không cần tuân theo bất kỳ bố cục nào',
    ],
    ans: 0,
    exp: 'Nguyên tắc thiết kế Slide chuẩn IC3: Đơn giản (3–5 ý chính/slide), giới hạn chữ bằng từ khóa súc tích, đảm bảo độ tương phản cao và hình ảnh sắc nét.',
  },
  {
    obj: 4,
    unit: 30,
    q: 'Hai tỷ lệ kích thước trang chiếu tiêu chuẩn phổ biến nhất trong Microsoft PowerPoint (tại thẻ Design -> Slide Size) là gì?',
    opts: [
      'Standard (4:3) và Widescreen (16:9)',
      '1:1 và 21:9',
      'A5 và B5',
      'Portrait và Vertical',
    ],
    ans: 0,
    exp: 'PowerPoint cung cấp hai tỷ lệ chuẩn là Standard (4:3) cho màn hình vuông truyền thống và Widescreen (16:9) cho màn hình rộng hiện đại.',
  },
  {
    obj: 4,
    unit: 31,
    q: 'Để chèn nhanh một trang chiếu mới (New Slide) vào bài thuyết trình PowerPoint bằng bàn phím, bạn nhấn tổ hợp phím tắt nào?',
    opts: ['Ctrl + M', 'Ctrl + N', 'Ctrl + F', 'Ctrl + P'],
    ans: 0,
    exp: 'Trong PowerPoint, Ctrl + M dùng để chèn một Slide mới (New Slide), trong khi Ctrl + N dùng để tạo một tệp bài trình chiếu mới hoàn toàn.',
  },
  {
    obj: 4,
    unit: 31,
    q: 'Khi nhấp chọn một hình ảnh trên trang chiếu PowerPoint, thẻ ngữ cảnh mới nào sẽ xuất hiện trên thanh Ribbon để cung cấp công cụ cắt ảnh (Crop) và hiệu ứng ảnh?',
    opts: ['Picture Format', 'Mailings', 'References', 'Data'],
    ans: 0,
    exp: 'Khi chọn hình ảnh, thẻ ngữ cảnh Picture Format xuất hiện trên Ribbon với các công cụ điều chỉnh kích thước, cắt ảnh (Crop) và kiểu khung ảnh.',
  },
  {
    obj: 4,
    unit: 32,
    q: 'Trong Microsoft Word, để thêm và quản lý danh sách các nguồn tài liệu tham khảo phục vụ trích dẫn tự động, bạn chọn lệnh Manage Sources tại thẻ nào?',
    opts: [
      'Thẻ References (nhóm Citations & Bibliography)',
      'Thẻ View',
      'Thẻ Transitions',
      'Thẻ Review',
    ],
    ans: 0,
    exp: 'Thẻ References -> nhóm Citations & Bibliography -> Manage Sources cho phép nhập thông tin sách, website, báo cáo và tự động tạo trích dẫn/thư mục.',
  },
  {
    obj: 4,
    unit: 33,
    q: 'Trong hộp thoại Print của PowerPoint, tùy chọn "Print Current Slide" có chức năng gì?',
    opts: [
      'Chỉ in duy nhất trang chiếu đang được hiển thị/chọn hiện tại',
      'In toàn bộ tất cả các trang chiếu trong tệp',
      'In các trang chiếu ẩn đã bị xóa',
      'In trang chiếu ra tệp âm thanh MP3',
    ],
    ans: 0,
    exp: 'Print Current Slide chỉ in trang chiếu hiện hành; Print All Slides in toàn bộ bài; Custom Range in theo dãy số trang chỉ định.',
  },
  {
    obj: 6,
    unit: 34,
    q: 'Phương thức cộng tác nào sau đây thuộc nhóm Cộng tác có độ trễ / không đồng bộ (Asynchronous / Delayed Communication)?',
    opts: [
      'Gửi thư điện tử (Email) và thảo luận trên diễn đàn (Forum)',
      'Gọi điện thoại trực tiếp',
      'Họp trực tuyến qua video (Video Conferencing)',
      'Trò chuyện trực tiếp thời gian thực (Live Chat)',
    ],
    ans: 0,
    exp: 'Email và Forum là truyền thông không đồng bộ vì người nhận có thể đọc và phản hồi vào thời điểm thuận tiện sau đó.',
  },
  {
    obj: 6,
    unit: 35,
    q: 'Khái niệm "Netiquette" (Nghi thức kỹ thuật số) đề cập đến điều gì?',
    opts: [
      'Các quy tắc ứng xử lịch sự, văn minh và tôn trọng người khác khi giao tiếp, cộng tác trên môi trường Internet',
      'Tốc độ đường truyền cáp quang của nhà mạng',
      'Phần mềm diệt virus miễn phí',
      'Cấu hình phần cứng của máy chủ',
    ],
    ans: 0,
    exp: 'Netiquette (Network + Etiquette) là bộ chuẩn mực hành vi giao tiếp lịch sự, chuyên nghiệp trong cả cộng tác bằng văn bản và cộng tác trực quan trực tuyến.',
  },
];

const SCENARIOS = [
  'Tình huống học tập trực tuyến',
  'Tình huống thực hành phòng máy',
  'Tình huống làm việc văn phòng',
  'Tình huống sử dụng thiết bị di động',
  'Tình huống bảo mật và quản lý dữ liệu',
  'Tình huống cộng tác nhóm dự án',
  'Tình huống kiểm tra kiến thức chuẩn Certiport',
  'Tình huống xử lý sự cố kỹ thuật số',
  'Tình huống đánh giá và trích dẫn nguồn tin',
  'Tình huống thiết kế tài liệu và trình chiếu',
];

function buildFullCustomBank(): Question[] {
  const bank: Question[] = [...CUSTOM_UI_QUESTIONS];
  let idx = 1;

  for (const item of CUSTOM_QUESTIONS_SEED) {
    bank.push({
      ...item,
      id: `cust_${idx}`,
      source: 'custom',
      question: `[Tự tạo #${idx}] ${item.question}`,
    } as Question);
    idx++;
  }

  let seedIdx = 0;
  let round = 0;

  // Build up to cust_500 -> 50 UI + 500 Non-UI = 550 Custom Questions
  while (idx <= 500) {
    const base = TOPIC_POOL[seedIdx % TOPIC_POOL.length];
    const scenario = SCENARIOS[(seedIdx + round) % SCENARIOS.length];

    if (idx % 4 === 0) {
      const correctOpt = base.opts[base.ans];
      const wrongOpt1 = base.opts[(base.ans + 1) % base.opts.length];
      const wrongOpt2 = base.opts[(base.ans + 2) % base.opts.length];
      bank.push({
        id: `cust_${idx}`,
        source: 'custom',
        obj: base.obj,
        unit: base.unit,
        type: 'matrix',
        question: `[Tự tạo #${idx} - ${scenario}] Đối với câu hỏi "${base.q}", hãy xác định mỗi nhận định sau là Đúng hay Sai:`,
        rows: [
          { text: `Nhận định A: ${correctOpt}`, ans: true },
          { text: `Nhận định B: ${wrongOpt1}`, ans: false },
          { text: `Nhận định C: ${wrongOpt2}`, ans: false },
        ],
        explanation: base.exp,
      });
    } else {
      const shift = (idx + round) % base.opts.length;
      const rotatedOpts = base.opts.map(
        (_, i) => base.opts[(i + shift) % base.opts.length]
      );
      const newAns = (base.ans - shift + base.opts.length) % base.opts.length;
      bank.push({
        id: `cust_${idx}`,
        source: 'custom',
        obj: base.obj,
        unit: base.unit,
        type: 'single',
        question: `[Tự tạo #${idx} - ${scenario}] ${base.q}`,
        options: rotatedOpts,
        answer: newAns,
        explanation: base.exp,
      });
    }

    seedIdx++;
    if (seedIdx % TOPIC_POOL.length === 0) {
      round++;
    }
    idx++;
  }

  return bank;
}

// Exactly 550 Custom Questions (50 Interactive UI + 500 Curriculum Questions)
export const CUSTOM_QUESTIONS: Question[] = buildFullCustomBank();
