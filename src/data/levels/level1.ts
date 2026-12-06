import { LevelCatalog } from '../../types/ic3';
import { OBJECTIVES, UNITS } from '../curriculum';
import { ALL_QUESTIONS } from '../questionBank';

export const LEVEL_1_CATALOG: LevelCatalog = {
  id: 1,
  code: 'Level 1',
  shortLabel: 'Nền tảng',
  title: 'IC3 GS6 Level 1 — Kiến thức & Kỹ năng số Nền tảng',
  subtitle:
    'Hệ thống ôn luyện đầy đủ gồm 35 bài học theo 7 Objectives kèm hình ảnh giáo trình và ngân hàng 684 câu hỏi chuẩn Certiport.',
  targetAudience:
    'Người học bắt đầu xây dựng nền tảng công nghệ số, phần cứng, hệ điều hành, Internet, an toàn mạng và Word/PowerPoint cơ bản.',
  status: 'ready',
  statusLabel: 'Đã sẵn sàng',
  passScore: 700,
  examQuestionCount: 45,
  examDurationMinutes: 50,
  objectives: OBJECTIVES,
  units: UNITS,
  questions: ALL_QUESTIONS,
  sources: [
    {
      id: 'iig',
      label: 'Bộ chuẩn IIG',
      shortLabel: 'Chuẩn IIG',
      description: 'Đề cương ôn tập chính thức IIG Việt Nam',
    },
    {
      id: 'custom',
      label: 'Câu hỏi tự tạo',
      shortLabel: 'Tự tạo & UI',
      description: 'Gồm 50 câu thực hành giao diện UI tương tác',
    },
    {
      id: 'pdf',
      label: 'Hình ảnh PDF',
      shortLabel: 'Hình PDF',
      description: 'Câu hỏi trực quan trích từ giáo trình 132 trang',
    },
  ],
  plannedFocus: [
    'Phần cứng, thiết bị nhập/xuất, hệ điều hành Windows và quản lý tệp tin',
    'Kết nối mạng, trình duyệt web, tìm kiếm thông tin và bản quyền số',
    'Soạn thảo Microsoft Word, thiết kế PowerPoint, giao tiếp Email và an toàn mạng',
  ],
};
