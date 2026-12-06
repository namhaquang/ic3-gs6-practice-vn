import { UnitFigure } from '../types/ic3';

export const UNIT_FIGURES: Record<number, UnitFigure[]> = {
  1: [
    {
      url: '/assets/ic3-images/u01_hardware_parts.png',
      caption: 'Phân loại phần cứng bên ngoài và bên trong máy tính',
      alt: 'Bảng phân loại thành phần phần cứng bên ngoài và bên trong máy tính',
    },
    {
      url: '/assets/ic3-images/u01_rom_ram.jpg',
      caption: 'Chip nhớ ROM (Non-Volatile) và thanh RAM (Volatile)',
      alt: 'Ảnh chụp thực tế chip ROM và các thanh bộ nhớ RAM',
    },
    {
      url: '/assets/ic3-images/u01_storage_devices.png',
      caption: 'Tổng hợp các thiết bị lưu trữ: HDD, SSD, USB Flash, SD Card, Optical Disc',
      alt: 'Bảng hình ảnh minh họa các thiết bị lưu trữ phổ biến',
    },
  ],
  2: [
    {
      url: '/assets/ic3-images/u02_keyboard_zones.jpg',
      caption: 'Sơ đồ phân vùng 5 nhóm phím trên bàn phím chuẩn',
      alt: 'Sơ đồ bàn phím tô màu 5 nhóm phím chức năng',
    },
    {
      url: '/assets/ic3-images/u02_mouse_parts.jpg',
      caption: 'Cấu tạo chuột máy tính và các nút thao tác',
      alt: 'Hình ảnh cấu tạo chuột gồm nút trái, nút phải và bánh lăn cuộn',
    },
    {
      url: '/assets/ic3-images/u02_video_ports.jpg',
      caption: 'Các chuẩn cáp xuất hình ảnh: VGA, DVI và HDMI',
      alt: 'Ảnh chụp đầu cắm VGA, DVI và HDMI',
    },
    {
      url: '/assets/ic3-images/u02_rj45_cable.png',
      caption: 'Cáp mạng Ethernet đầu nối RJ-45',
      alt: 'Ảnh chụp dây cáp mạng đầu nối RJ-45',
    },
    {
      url: '/assets/ic3-images/u02_audio_jacks.jpg',
      caption: 'Mã màu cổng âm thanh 3.5mm (Hồng, Xanh lá, Xanh dương)',
      alt: 'Ảnh chụp 3 cổng âm thanh 3.5mm theo mã màu chuẩn',
    },
    {
      url: '/assets/ic3-images/u02_usb_connectors.png',
      caption: 'Các loại đầu cắm phổ biến: USB-C, Lightning, Micro USB, USB-A',
      alt: 'Bảng minh họa 4 đầu cắm USB-C, Lightning, Micro USB và USB-A',
    },
  ],
  3: [
    {
      url: '/assets/ic3-images/u03_two_in_one.jpg',
      caption: 'Máy tính lai 2 trong 1 (2-in-1 Convertible)',
      alt: 'Ảnh chụp thiết bị máy tính 2-in-1 gập xoay',
    },
  ],
  4: [
    {
      url: '/assets/ic3-images/u04_cloud_services.png',
      caption: 'Các dịch vụ lưu trữ đám mây phổ biến (OneDrive, Google Drive, iCloud, Dropbox)',
      alt: 'Biểu tượng OneDrive, Google Drive, iCloud và Dropbox',
    },
    {
      url: '/assets/ic3-images/u04_app_stores.jpg',
      caption: 'Các kho ứng dụng chính thức: Google Play, App Store, Windows Store',
      alt: 'Bảng giới thiệu Google Play, App Store, Windows Store và BlackBerry World',
    },
  ],
  5: [
    {
      url: '/assets/ic3-images/u05_desktop_os.png',
      caption: 'So sánh các hệ điều hành Desktop phổ biến (Windows, macOS, Linux, Chrome OS)',
      alt: 'Bảng phân loại các hệ điều hành máy tính để bàn và mã nguồn',
    },
  ],
  6: [
    {
      url: '/assets/ic3-images/u06_win10_start.png',
      caption: 'Nút Start và khu vực tìm kiếm trên thanh Taskbar Windows 10',
      alt: 'Ảnh chụp nút Start trên thanh tác vụ Windows 10',
    },
  ],
  7: [
    {
      url: '/assets/ic3-images/u07_file_types.png',
      caption: 'Nhận diện biểu tượng và phần mở rộng tập tin (.docx, .pptx, .jpg)',
      alt: 'Hình minh họa tập tin Word, PowerPoint và hình ảnh JPG',
    },
    {
      url: '/assets/ic3-images/u07_win10_backup.png',
      caption: 'Giao diện sao lưu dự phòng File History trên Windows 10',
      alt: 'Ảnh chụp màn hình cài đặt Backup using File History trong Windows 10',
    },
  ],
  8: [
    {
      url: '/assets/ic3-images/u08_nic_card.jpg',
      caption: 'Card giao diện mạng NIC (Network Interface Card)',
      alt: 'Ảnh chụp bo mạch Card mạng NIC với cổng RJ-45',
    },
  ],
  9: [
    {
      url: '/assets/ic3-images/u09_wifi_panel.png',
      caption: 'Bảng kết nối Wi-Fi trên Windows 10',
      alt: 'Ảnh chụp danh sách mạng Wi-Fi trên Windows 10',
    },
    {
      url: '/assets/ic3-images/u09_bluetooth_logo.png',
      caption: 'Biểu tượng kết nối không dây tầm ngắn Bluetooth',
      alt: 'Biểu tượng Bluetooth màu xanh',
    },
    {
      url: '/assets/ic3-images/u09_net_troubleshoot.png',
      caption: 'Quy trình 6 bước khắc phục sự cố kết nối mạng',
      alt: 'Sơ đồ 6 bước xử lý sự cố mạng từ kiểm tra phần cứng đến quét virus',
    },
  ],
  10: [
    {
      url: '/assets/ic3-images/u10_browser_anatomy.png',
      caption: 'Cấu trúc cửa sổ trình duyệt: Thẻ, Thanh địa chỉ, Thanh tiêu đề',
      alt: 'Ảnh chụp giải phẫu phần đầu cửa sổ trình duyệt web',
    },
    {
      url: '/assets/ic3-images/u10_window_controls.png',
      caption: 'Bộ nút điều khiển cửa sổ: Minimize, Maximize, Restore Down, Close',
      alt: 'Bảng giải thích 4 nút điều khiển cửa sổ Windows',
    },
    {
      url: '/assets/ic3-images/u10_hyperlink_cursor.png',
      caption: 'Nhận diện Siêu liên kết (Hyperlink) với con trỏ hình bàn tay',
      alt: 'Ảnh chụp trang web hiển thị con trỏ chuột hình bàn tay trên siêu liên kết',
    },
  ],
  11: [
    {
      url: '/assets/ic3-images/u11_browser_logos.png',
      caption: 'Các trình duyệt Web phổ biến: Chrome, Edge, Firefox, Opera, Safari',
      alt: 'Bảng tên và biểu tượng 5 trình duyệt web phổ biến',
    },
    {
      url: '/assets/ic3-images/u11_bookmark_favorite.png',
      caption: 'Cách lưu dấu trang Favorite (Edge) và Bookmark (Chrome)',
      alt: 'So sánh giao diện thêm dấu trang trên Microsoft Edge và Google Chrome',
    },
  ],
  12: [
    {
      url: '/assets/ic3-images/u12_google_narrowing.png',
      caption: 'Minh họa thu hẹp kết quả tìm kiếm bằng từ khóa cụ thể và dấu ngoặc kép',
      alt: 'So sánh số lượng kết quả tìm kiếm trên Google khi thu hẹp từ khóa',
    },
  ],
  13: [
    {
      url: '/assets/ic3-images/u13_public_domain.jpg',
      caption: 'Biểu tượng Tài sản công cộng (Public Domain)',
      alt: 'Biểu tượng Public Domain',
    },
    {
      url: '/assets/ic3-images/u13_creative_commons.png',
      caption: 'Biểu tượng giấy phép Creative Commons (CC)',
      alt: 'Biểu tượng Creative Commons',
    },
    {
      url: '/assets/ic3-images/u13_piracy.png',
      caption: 'Cảnh báo vi phạm bản quyền (Piracy)',
      alt: 'Biểu tượng cảnh báo vi phạm bản quyền Piracy',
    },
  ],
  14: [
    {
      url: '/assets/ic3-images/u14_digital_footprint.jpg',
      caption: 'Dấu chân kỹ thuật số (Digital Footprint)',
      alt: 'Hình ảnh dấu chân kỹ thuật số nhị phân',
    },
    {
      url: '/assets/ic3-images/u14_forever_online.jpg',
      caption: 'Nguyên tắc "Trực tuyến là mãi mãi" (Forever Online)',
      alt: 'Hình minh họa thông điệp Forever Online',
    },
  ],
  15: [
    {
      url: '/assets/ic3-images/u15_aaocc_model.png',
      caption: 'Sơ đồ 5 tiêu chí đánh giá độ tin cậy thông tin AAOCC',
      alt: 'Sơ đồ 5 tiêu chí AAOCC',
    },
    {
      url: '/assets/ic3-images/u15_aaocc_table.png',
      caption: 'Bảng tiêu chí đối chiếu độ tin cậy của nguồn tài nguyên trực tuyến',
      alt: 'Bảng tiêu chí đánh giá nguồn tin trực tuyến',
    },
  ],
  16: [
    {
      url: '/assets/ic3-images/u16_social_networks.png',
      caption: 'Tổng hợp các mạng truyền thông xã hội phổ biến',
      alt: 'Bảng biểu tượng và đặc điểm các mạng xã hội phổ biến',
    },
    {
      url: '/assets/ic3-images/u16_wikipedia_wiki.png',
      caption: 'Wikipedia — mô hình bách khoa mở cộng đồng (Wiki)',
      alt: 'Ảnh chụp trang chủ Wikipedia tiếng Việt',
    },
  ],
  18: [
    {
      url: '/assets/ic3-images/u18_email_reply_bar.png',
      caption: 'Ba tùy chọn phản hồi: Reply, Reply to all và Forward',
      alt: 'Ảnh chụp ba nút Reply, Reply to all và Forward trong email',
    },
    {
      url: '/assets/ic3-images/u18_email_compose.png',
      caption: 'Cấu trúc hộp thư soạn mới: To, Cc, Bcc và Subject',
      alt: 'Ảnh chụp cửa sổ soạn email mới New Message',
    },
  ],
  20: [
    {
      url: '/assets/ic3-images/u20_social_engineering.png',
      caption: 'Các hình thức tấn công phi kỹ thuật (Social Engineering)',
      alt: 'Sơ đồ minh họa tấn công Social Engineering',
    },
    {
      url: '/assets/ic3-images/u20_antivirus_logos.png',
      caption: 'Các phần mềm diệt virus và chống mã độc phổ biến',
      alt: 'Logo các hãng phần mềm diệt virus phổ biến',
    },
  ],
  21: [
    {
      url: '/assets/ic3-images/u21_vpn_lock.jpg',
      caption: 'Sử dụng Mạng riêng ảo VPN mã hóa kết nối Wi-Fi công cộng',
      alt: 'Hình ổ khóa VPN bảo vệ đường truyền mạng',
    },
    {
      url: '/assets/ic3-images/u21_clear_browser_data.jpg',
      caption: 'Xóa History, Cookies và Cache trên máy tính dùng chung',
      alt: 'Ảnh minh họa menu Clear History, Clear Cookies, Clear Cache',
    },
  ],
  22: [
    {
      url: '/assets/ic3-images/u22_breadcrumb_nav.png',
      caption: 'Đường dẫn điều hướng phân cấp Breadcrumb trên Website',
      alt: 'Sơ đồ minh họa Breadcrumb từ Home đến Clothes và Men',
    },
    {
      url: '/assets/ic3-images/u22_chrome_incognito.png',
      caption: 'Cách mở cửa sổ ẩn danh New Incognito Window trên Chrome (Ctrl+Shift+N)',
      alt: 'Ảnh chụp menu mở cửa sổ ẩn danh Chrome',
    },
    {
      url: '/assets/ic3-images/u22_incognito_icon.png',
      caption: 'Biểu tượng chế độ duyệt web riêng tư (Incognito / InPrivate)',
      alt: 'Biểu tượng chiếc mũ và kính duyệt ẩn danh',
    },
  ],
  23: [
    {
      url: '/assets/ic3-images/u23_ergonomic_posture.png',
      caption: 'Tư thế ngồi sử dụng máy tính đúng chuẩn công thái học (Ergonomics)',
      alt: 'Sơ đồ tư thế ngồi chuẩn công thái học Correct Sitting Posture',
    },
  ],
  24: [
    {
      url: '/assets/ic3-images/u24_word_ui_map.png',
      caption: 'Giải phẫu đầy đủ các thành phần cửa sổ Microsoft Word',
      alt: 'Sơ đồ chú thích toàn bộ giao diện Microsoft Word',
    },
    {
      url: '/assets/ic3-images/u24_word_qat.png',
      caption: 'Thanh công cụ truy cập nhanh (Quick Access Toolbar)',
      alt: 'Ảnh chụp thanh Quick Access Toolbar trong Word',
    },
    {
      url: '/assets/ic3-images/u24_word_dialog_launcher.png',
      caption: 'Nút Dialog Box Launcher mở hộp thoại Font mở rộng',
      alt: 'Minh họa nút Dialog Box Launcher nhóm lệnh Font',
    },
    {
      url: '/assets/ic3-images/u24_word_save_as_types.png',
      caption: 'Các định dạng lưu tệp trong hộp thoại Save As',
      alt: 'Danh sách các định dạng tệp trong Word Save As',
    },
  ],
  25: [
    {
      url: '/assets/ic3-images/u25_word_find_replace.png',
      caption: 'Hộp thoại Tìm kiếm và Thay thế (Find and Replace — Ctrl+H)',
      alt: 'Ảnh chụp hộp thoại Find and Replace trong Word',
    },
  ],
  26: [
    {
      url: '/assets/ic3-images/u26_word_mini_toolbar.png',
      caption: 'Thanh công cụ định dạng nhanh Mini Toolbar',
      alt: 'Ảnh chụp Mini Toolbar hiện lên khi chọn văn bản trong Word',
    },
    {
      url: '/assets/ic3-images/u26_word_alignment.png',
      caption: '4 kiểu căn lề đoạn văn: Align Left, Center, Align Right, Justify',
      alt: 'Minh họa 4 kiểu căn lề đoạn văn bản',
    },
    {
      url: '/assets/ic3-images/u26_word_line_spacing.png',
      caption: 'Tùy chỉnh khoảng cách dòng và đoạn văn (Line & Paragraph Spacing)',
      alt: 'Ảnh chụp menu Line and Paragraph Spacing trong Word',
    },
  ],
  27: [
    {
      url: '/assets/ic3-images/u27_word_margins.png',
      caption: 'Sơ đồ căn lề trang văn bản (Margins: Top, Bottom, Left, Right)',
      alt: 'Sơ đồ minh họa 4 lề trang văn bản',
    },
    {
      url: '/assets/ic3-images/u27_word_orientation.png',
      caption: 'Thiết lập hướng trang giấy dọc (Portrait) và ngang (Landscape)',
      alt: 'Ảnh chụp menu Orientation Portrait và Landscape trong Word',
    },
    {
      url: '/assets/ic3-images/u27_word_print_backstage.png',
      caption: 'Giao diện in ấn (File -> Print) trong Word Backstage View',
      alt: 'Ảnh chụp màn hình Print trong Word kèm chú thích',
    },
  ],
  28: [
    {
      url: '/assets/ic3-images/u28_word_styles_gallery.png',
      caption: 'Thư viện Styles và tùy chọn Clear Formatting',
      alt: 'Ảnh chụp thư viện Quick Styles trong Microsoft Word',
    },
  ],
  29: [
    {
      url: '/assets/ic3-images/u29_ppt_edit_screen.png',
      caption: 'Cấu trúc màn hình làm việc PowerPoint (Thumbnails, Split Bar, Placeholder, Slide Pane)',
      alt: 'Sơ đồ các thành phần màn hình soạn thảo PowerPoint',
    },
    {
      url: '/assets/ic3-images/u29_ppt_slide_size.png',
      caption: 'Thiết lập kích thước trang chiếu Slide Size (16:9 / 4:3 / Custom)',
      alt: 'Hộp thoại Slide Size trong PowerPoint',
    },
  ],
  30: [
    {
      url: '/assets/ic3-images/u30_ppt_zoom_dialog.png',
      caption: 'Hộp thoại thu phóng Zoom và tùy chọn Fit trong PowerPoint',
      alt: 'Hộp thoại Zoom của Microsoft PowerPoint',
    },
  ],
  31: [
    {
      url: '/assets/ic3-images/u31_ppt_slide_layouts.png',
      caption: 'Bộ bố cục trang chiếu chuẩn (Slide Layouts)',
      alt: 'Menu các bố cục Slide Layout trong PowerPoint',
    },
    {
      url: '/assets/ic3-images/u31_ppt_placeholder_dashed.png',
      caption: 'Khung Placeholder ở chế độ chỉnh sửa (đường viền nét đứt)',
      alt: 'Khung Placeholder viền nét đứt trong PowerPoint',
    },
    {
      url: '/assets/ic3-images/u31_ppt_insert_picture.png',
      caption: 'Thao tác chèn ảnh: Insert -> Pictures (This Device / Stock / Online)',
      alt: 'Menu Insert Pictures trên thanh Ribbon PowerPoint',
    },
    {
      url: '/assets/ic3-images/u31_ppt_crop_handles.png',
      caption: 'Tay cầm màu đen khi cắt gọn hình ảnh bằng công cụ Crop',
      alt: 'Minh họa công cụ Crop ảnh trong PowerPoint',
    },
  ],
  32: [
    {
      url: '/assets/ic3-images/u32_ppt_create_source.png',
      caption: 'Hộp thoại Create Source quản lý nguồn trích dẫn tài liệu tham khảo',
      alt: 'Ảnh chụp hộp thoại Create Source trong References',
    },
  ],
  33: [
    {
      url: '/assets/ic3-images/u33_ppt_print_handouts.png',
      caption: 'Tùy chọn bố cục in Print Layout và Handouts (1, 2, 3, 4, 6, 9 Slides)',
      alt: 'Bảng tùy chọn in Handouts trong PowerPoint',
    },
    {
      url: '/assets/ic3-images/u33_ppt_print_duplex.png',
      caption: 'Tùy chọn in 1 mặt và in 2 mặt (Flip on Long Edge / Short Edge)',
      alt: 'Menu Print One Sided và Print on Both Sides trong PowerPoint',
    },
    {
      url: '/assets/ic3-images/u33_ppt_print_color.png',
      caption: 'Chế độ màu in: Color, Grayscale và Pure Black and White',
      alt: 'Menu chọn chế độ màu in trong PowerPoint',
    },
  ],
  34: [
    {
      url: '/assets/ic3-images/u34_realtime_vs_delayed.png',
      caption: 'So sánh Cộng tác theo thời gian thực và Cộng tác có độ trễ',
      alt: 'Bảng so sánh Real-Time Communication và Delayed Communication',
    },
    {
      url: '/assets/ic3-images/u34_m365_suite.png',
      caption: 'Bộ công cụ cộng tác Microsoft 365 (SharePoint, Office Online, OneDrive, Teams)',
      alt: 'Bảng giới thiệu các công cụ cộng tác Microsoft 365',
    },
    {
      url: '/assets/ic3-images/u34_coauthoring.png',
      caption: 'Minh họa tính năng đồng tác giả (Co-authoring) thời gian thực',
      alt: 'Sơ đồ hai người cùng chỉnh sửa đồng thời một tài liệu',
    },
    {
      url: '/assets/ic3-images/u34_cms_diagram.png',
      caption: 'Sơ đồ Hệ thống quản lý nội dung (CMS)',
      alt: 'Sơ đồ kiến trúc Content Management System',
    },
  ],
  35: [
    {
      url: '/assets/ic3-images/u35_video_netiquette.png',
      caption: 'Quy tắc ứng xử lịch sự khi họp trực tuyến qua Video (Netiquette)',
      alt: 'Bảng 5 nguyên tắc ứng xử khi họp trực tuyến qua Video',
    },
  ],
};
