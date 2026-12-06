import { LevelCatalog, Objective, Question, Unit } from '../../types/ic3';

const LEVEL_3_OBJECTIVES: Objective[] = [
  {
    id: 1,
    code: 'OBJ 1',
    en: 'Technology Basics',
    vi: 'Căn bản về công nghệ (Nâng cao)',
    weight: 15,
    desc: 'Phân tích kiến trúc hệ thống, tối ưu hiệu năng thiết bị, chẩn đoán sự cố phần cứng/mạng phức tạp và quản trị tài nguyên đám mây.',
  },
  {
    id: 2,
    code: 'OBJ 2',
    en: 'Digital Citizenship',
    vi: 'Công dân kỷ nguyên số (Nâng cao)',
    weight: 10,
    desc: 'Pháp lý số, tuân thủ bản quyền đa phương tiện, thiết kế nội dung hỗ trợ tiếp cận (Accessibility) và xây dựng thương hiệu số chuyên nghiệp.',
  },
  {
    id: 3,
    code: 'OBJ 3',
    en: 'Information Management',
    vi: 'Quản lý thông tin (Nâng cao)',
    weight: 15,
    desc: 'Nghiên cứu học thuật, phân tích dữ liệu định lượng, đánh giá phản biện độ xác thực thông tin và lưu trữ tri thức có hệ thống.',
  },
  {
    id: 4,
    code: 'OBJ 4',
    en: 'Content Creation',
    vi: 'Sáng tạo nội dung (Nâng cao)',
    weight: 20,
    desc: 'Tự động hóa tác vụ văn phòng, trực quan hóa dữ liệu chuyên sâu, xuất bản đa phương tiện và kiểm duyệt chất lượng ấn phẩm số.',
  },
  {
    id: 5,
    code: 'OBJ 5',
    en: 'Communication',
    vi: 'Truyền thông (Nâng cao)',
    weight: 10,
    desc: 'Hoạch định chiến lược truyền thông đa kênh, điều phối hội thảo trực tuyến quy mô lớn và tối ưu trải nghiệm người nhận thông tin.',
  },
  {
    id: 6,
    code: 'OBJ 6',
    en: 'Collaboration',
    vi: 'Cộng tác (Nâng cao)',
    weight: 15,
    desc: 'Điều phối dự án số đa nhóm, quản trị vòng đời tài liệu và không gian làm việc chung (Workspace Governance), tổng hợp phản hồi phức tạp.',
  },
  {
    id: 7,
    code: 'OBJ 7',
    en: 'Safety and Security',
    vi: 'An toàn và bảo mật (Nâng cao)',
    weight: 15,
    desc: 'Đánh giá rủi ro an ninh mạng, ứng phó sự cố lộ lọt dữ liệu, bảo vệ quyền riêng tư doanh nghiệp/cá nhân và chính sách sao lưu dự phòng.',
  },
];

// Kho dữ liệu chờ nạp cho Level 3 — khi bổ sung nội dung chỉ cần nạp UNITS/QUESTIONS và chuyển status sang 'ready'.
const LEVEL_3_UNITS: Unit[] = [];
const LEVEL_3_QUESTIONS: Question[] = [];

export const LEVEL_3_CATALOG: LevelCatalog = {
  id: 3,
  code: 'Level 3',
  shortLabel: 'Nâng cao',
  title: 'IC3 GS6 Level 3 — Làm chủ & Tối ưu Kỹ năng số Chuyên sâu',
  subtitle:
    'Chứng chỉ bậc cao nhất trong bộ IC3 GS6, hoàn thiện hành trình đạt danh hiệu IC3 GS6 Master chuẩn Quốc tế Certiport.',
  targetAudience:
    'Học viên đã hoàn tất Level 1 & Level 2, hướng tới năng lực phân tích, quản trị dự án cộng tác, bảo mật và tối ưu quy trình số toàn diện.',
  status: 'coming_soon',
  statusLabel: 'Đang chờ nạp dữ liệu',
  passScore: 700,
  examQuestionCount: 45,
  examDurationMinutes: 50,
  objectives: LEVEL_3_OBJECTIVES,
  units: LEVEL_3_UNITS,
  questions: LEVEL_3_QUESTIONS,
  sources: [
    {
      id: 'iig',
      label: 'Bộ chuẩn IIG',
      shortLabel: 'Chuẩn IIG',
      description: 'Đề cương chính thức IC3 GS6 Level 3',
    },
    {
      id: 'custom',
      label: 'Câu hỏi tự tạo',
      shortLabel: 'Tự tạo & UI',
      description: 'Tình huống thực chiến và bài thực hành Level 3',
    },
    {
      id: 'pdf',
      label: 'Hình ảnh PDF',
      shortLabel: 'Hình PDF',
      description: 'Câu hỏi trực quan từ giáo trình Level 3',
    },
  ],
  plannedFocus: [
    'Phân tích dữ liệu, trực quan hóa thông tin nâng cao và chuẩn hóa tài liệu hỗ trợ tiếp cận (Accessibility)',
    'Điều phối dự án cộng tác trực tuyến, quản trị phân quyền không gian làm việc và kiểm soát phiên bản',
    'Đánh giá rủi ro an ninh mạng, chẩn đoán sự cố hệ thống nâng cao và tuân thủ pháp lý số',
  ],
};
