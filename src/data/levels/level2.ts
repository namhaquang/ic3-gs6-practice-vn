import { LevelCatalog, Objective, Question, Unit } from '../../types/ic3';

const LEVEL_2_OBJECTIVES: Objective[] = [
  {
    id: 1,
    code: 'OBJ 1',
    en: 'Technology Basics',
    vi: 'Căn bản về công nghệ (Trung cấp)',
    weight: 15,
    desc: 'Cấu hình thiết bị, quản lý cài đặt hệ điều hành, mạng cục bộ/không dây nâng cao, đồng bộ đám mây và xử lý sự cố thiết bị.',
  },
  {
    id: 2,
    code: 'OBJ 2',
    en: 'Digital Citizenship',
    vi: 'Công dân kỷ nguyên số (Trung cấp)',
    weight: 15,
    desc: 'Quản trị danh tiếng trực tuyến, kiểm soát quyền riêng tư trên mạng xã hội, xử lý tình huống đạo đức số và bản quyền mở rộng.',
  },
  {
    id: 3,
    code: 'OBJ 3',
    en: 'Information Management',
    vi: 'Quản lý thông tin (Trung cấp)',
    weight: 15,
    desc: 'Toán tử tìm kiếm nâng cao, lọc và tổng hợp thông tin đa nguồn, tổ chức thư viện tài nguyên số và đánh giá tính thiên vị.',
  },
  {
    id: 4,
    code: 'OBJ 4',
    en: 'Content Creation',
    vi: 'Sáng tạo nội dung (Trung cấp)',
    weight: 20,
    desc: 'Định dạng tài liệu chuyên sâu (bảng biểu, biểu đồ, header/footer), bảng tính Excel (hàm cơ bản, lọc dữ liệu) và bài trình chiếu tương tác.',
  },
  {
    id: 5,
    code: 'OBJ 5',
    en: 'Communication',
    vi: 'Truyền thông (Trung cấp)',
    weight: 10,
    desc: 'Quản lý hộp thư chuyên nghiệp (quy tắc lọc, chữ ký, lịch họp), lựa chọn kênh giao tiếp phù hợp mục tiêu và nhóm đối tượng.',
  },
  {
    id: 6,
    code: 'OBJ 6',
    en: 'Collaboration',
    vi: 'Cộng tác (Trung cấp)',
    weight: 10,
    desc: 'Phân quyền chia sẻ tệp (View/Comment/Edit), theo dõi thay đổi (Track Changes), nhận xét và quản lý lịch sử phiên bản tài liệu nhóm.',
  },
  {
    id: 7,
    code: 'OBJ 7',
    en: 'Safety and Security',
    vi: 'An toàn và bảo mật (Trung cấp)',
    weight: 15,
    desc: 'Xác thực hai yếu tố (2FA), mã hóa dữ liệu, nhận diện lừa đảo tinh vi (Spear Phishing), sao lưu tự động và bảo vệ sức khỏe kỹ thuật số.',
  },
];

// Kho dữ liệu chờ nạp cho Level 2 — khi bổ sung nội dung chỉ cần nạp UNITS/QUESTIONS và chuyển status sang 'ready'.
const LEVEL_2_UNITS: Unit[] = [];
const LEVEL_2_QUESTIONS: Question[] = [];

export const LEVEL_2_CATALOG: LevelCatalog = {
  id: 2,
  code: 'Level 2',
  shortLabel: 'Trung cấp',
  title: 'IC3 GS6 Level 2 — Ứng dụng Kỹ năng số Thực hành',
  subtitle:
    'Chứng chỉ bậc trung cấp đánh giá khả năng vận dụng thành thạo bảng tính, tài liệu chuyên sâu, cộng tác đám mây và bảo mật tài khoản.',
  targetAudience:
    'Học viên đã nắm vững Level 1 và muốn nâng cao kỹ năng thực hành ứng dụng văn phòng, quản lý dữ liệu và làm việc nhóm trực tuyến.',
  status: 'coming_soon',
  statusLabel: 'Đang chờ nạp dữ liệu',
  passScore: 700,
  examQuestionCount: 45,
  examDurationMinutes: 50,
  objectives: LEVEL_2_OBJECTIVES,
  units: LEVEL_2_UNITS,
  questions: LEVEL_2_QUESTIONS,
  sources: [
    {
      id: 'iig',
      label: 'Bộ chuẩn IIG',
      shortLabel: 'Chuẩn IIG',
      description: 'Đề cương chính thức IC3 GS6 Level 2',
    },
    {
      id: 'custom',
      label: 'Câu hỏi tự tạo',
      shortLabel: 'Tự tạo & UI',
      description: 'Bài tập tình huống và thực hành giao diện Level 2',
    },
    {
      id: 'pdf',
      label: 'Hình ảnh PDF',
      shortLabel: 'Hình PDF',
      description: 'Câu hỏi trực quan từ giáo trình Level 2',
    },
  ],
  plannedFocus: [
    'Bảng tính Microsoft Excel: công thức, hàm thống kê cơ bản, định dạng dữ liệu và biểu đồ',
    'Soạn thảo tài liệu nâng cao, theo dõi chỉnh sửa (Track Changes) và phân quyền chia sẻ đám mây',
    'Tìm kiếm nâng cao bằng toán tử, xác thực hai yếu tố (2FA) và ứng xử an toàn trước tấn công giả mạo',
  ],
};
