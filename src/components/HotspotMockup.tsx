import React from 'react';
import {
  AlignCenter,
  AlignLeft,
  ArrowLeft,
  ArrowRight,
  Check,
  FileText,
  Forward,
  Globe,
  List,
  Lock,
  Mail,
  MoreHorizontal,
  Power,
  Reply,
  ReplyAll,
  RotateCcw,
  RotateCw,
  Save,
  Search,
  Settings,
  Star,
  StickyNote,
  Store,
  UserCircle,
  X,
} from 'lucide-react';
import { UiTemplateId } from '../types/ic3';

interface HotspotMockupProps {
  template: UiTemplateId;
  selectedZone?: string;
  showFeedback: boolean;
  correctZone: string;
  disabled?: boolean;
  onSelect: (zoneId: string) => void;
}

interface HotspotZoneButtonProps {
  zoneId: string;
  selectedZone?: string;
  showFeedback: boolean;
  correctZone: string;
  disabled?: boolean;
  onSelect: (zoneId: string) => void;
  className: string;
  children: React.ReactNode;
}

function HotspotZoneButton({
  zoneId,
  selectedZone,
  showFeedback,
  correctZone,
  disabled,
  onSelect,
  className,
  children,
}: HotspotZoneButtonProps) {
  const isSelected = selectedZone === zoneId;
  const isCorrect = zoneId === correctZone;

  let stateClass =
    'border-dashed hover:border-blue-500 hover:bg-blue-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500';

  if (showFeedback) {
    if (isCorrect) {
      stateClass =
        'border-solid !border-emerald-500 !bg-emerald-500/25 ring-2 ring-emerald-500/40';
    } else if (isSelected) {
      stateClass =
        'border-solid !border-rose-500 !bg-rose-500/25 ring-2 ring-rose-500/40';
    }
  } else if (isSelected) {
    stateClass =
      'border-solid !border-blue-500 !bg-blue-500/25 ring-2 ring-blue-500/35';
  }

  return (
    <button
      type="button"
      disabled={disabled}
      aria-pressed={isSelected}
      onClick={() => !disabled && onSelect(zoneId)}
      className={`relative text-left transition-all duration-150 ${
        disabled ? 'cursor-default' : 'cursor-pointer'
      } ${className} ${stateClass}`}
    >
      {children}
      {showFeedback && isCorrect && (
        <span
          aria-label="Vùng đáp án đúng"
          className="absolute -top-2 -right-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-white shadow-sm"
        >
          <Check className="h-3 w-3" />
        </span>
      )}
      {showFeedback && isSelected && !isCorrect && (
        <span
          aria-label="Vùng chọn chưa đúng"
          className="absolute -top-2 -right-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-rose-600 text-white shadow-sm"
        >
          <X className="h-3 w-3" />
        </span>
      )}
    </button>
  );
}

export function HotspotMockup({
  template,
  selectedZone,
  showFeedback,
  correctZone,
  disabled = false,
  onSelect,
}: HotspotMockupProps) {
  const zoneProps = {
    selectedZone,
    showFeedback,
    correctZone,
    disabled,
    onSelect,
  };

  switch (template) {
    case 'browser_ed':
      return (
        <div className="overflow-hidden rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 select-none">
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 px-3 py-2">
            <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded bg-white dark:bg-slate-700">
                <ArrowLeft className="h-3.5 w-3.5" />
              </span>
              <span className="inline-flex h-7 w-7 items-center justify-center rounded bg-white dark:bg-slate-700">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <span className="inline-flex h-7 w-7 items-center justify-center rounded bg-white dark:bg-slate-700">
                <RotateCw className="h-3.5 w-3.5" />
              </span>
            </div>
            <HotspotZoneButton
              {...zoneProps}
              zoneId="url_bar"
              className="flex min-w-[200px] flex-1 items-center gap-2 rounded-lg border-2 border-slate-400 dark:border-slate-600 bg-white dark:bg-slate-950 px-3 py-1.5 font-mono text-xs text-slate-700 dark:text-slate-200"
            >
              <Lock className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
              <span className="truncate">https://www.ed.gov</span>
            </HotspotZoneButton>
            <HotspotZoneButton
              {...zoneProps}
              zoneId="bookmark_star"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border-2 border-slate-400 dark:border-slate-600 bg-white dark:bg-slate-950 text-amber-500"
            >
              <Star className="h-4 w-4" />
            </HotspotZoneButton>
            <HotspotZoneButton
              {...zoneProps}
              zoneId="browser_menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border-2 border-slate-400 dark:border-slate-600 bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-200"
            >
              <MoreHorizontal className="h-4 w-4" />
            </HotspotZoneButton>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-certiport-900 to-certiport-700 p-4 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white font-extrabold text-sm text-certiport-900">
                ED
              </div>
              <div>
                <div className="text-sm font-bold">U.S. Department of Education</div>
                <div className="text-xs text-blue-200">Official Government Website</div>
              </div>
            </div>
            <HotspotZoneButton
              {...zoneProps}
              zoneId="site_search"
              className="flex items-center gap-2 rounded-lg border-2 border-blue-300/80 bg-white/15 px-3 py-1.5 text-xs text-white"
            >
              <span>Search ed.gov...</span>
              <Search className="h-3.5 w-3.5" />
            </HotspotZoneButton>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 bg-slate-50 dark:bg-slate-900/70 p-4 text-xs">
            <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 font-semibold text-blue-700 dark:text-blue-300">
              Student Loans
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 font-semibold text-blue-700 dark:text-blue-300">
              Grants &amp; Programs
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 font-semibold text-blue-700 dark:text-blue-300">
              Laws &amp; Guidance
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 font-semibold text-blue-700 dark:text-blue-300">
              Education Data
            </div>
          </div>
        </div>
      );

    case 'word_ui':
      return (
        <div className="overflow-hidden rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 select-none">
          <div className="flex flex-wrap items-center justify-between gap-2 bg-[#2b579a] px-3 py-2 text-xs text-white">
            <div className="flex items-center gap-1.5">
              <HotspotZoneButton
                {...zoneProps}
                zoneId="qat_save"
                className="inline-flex items-center gap-1.5 rounded border-2 border-blue-200/80 bg-white/15 px-2.5 py-1 font-semibold text-white"
              >
                <Save className="h-3.5 w-3.5" />
                <span>Save</span>
              </HotspotZoneButton>
              <HotspotZoneButton
                {...zoneProps}
                zoneId="qat_undo"
                className="inline-flex items-center gap-1.5 rounded border-2 border-blue-200/80 bg-white/15 px-2.5 py-1 font-semibold text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Undo</span>
              </HotspotZoneButton>
            </div>
            <span className="font-semibold">Bao_cao_IC3.docx - Word</span>
            <span className="text-blue-200 text-xs">AutoSave Off</span>
          </div>

          <div className="flex flex-wrap gap-1.5 border-b border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 px-3 pt-2 pb-1 text-xs font-semibold">
            <HotspotZoneButton
              {...zoneProps}
              zoneId="tab_file"
              className="rounded-t-md border-2 border-slate-400 bg-[#2b579a] px-3 py-1.5 text-white"
            >
              File
            </HotspotZoneButton>
            <HotspotZoneButton
              {...zoneProps}
              zoneId="tab_home"
              className="rounded-t-md border-2 border-slate-400 bg-white dark:bg-slate-900 px-3 py-1.5 text-blue-700 dark:text-blue-300"
            >
              Home
            </HotspotZoneButton>
            <HotspotZoneButton
              {...zoneProps}
              zoneId="tab_insert"
              className="rounded-t-md border-2 border-slate-400 bg-slate-50 dark:bg-slate-900/60 px-3 py-1.5 text-slate-700 dark:text-slate-200"
            >
              Insert
            </HotspotZoneButton>
            <HotspotZoneButton
              {...zoneProps}
              zoneId="tab_layout"
              className="rounded-t-md border-2 border-slate-400 bg-slate-50 dark:bg-slate-900/60 px-3 py-1.5 text-slate-700 dark:text-slate-200"
            >
              Layout
            </HotspotZoneButton>
            <HotspotZoneButton
              {...zoneProps}
              zoneId="tab_references"
              className="rounded-t-md border-2 border-slate-400 bg-slate-50 dark:bg-slate-900/60 px-3 py-1.5 text-slate-700 dark:text-slate-200"
            >
              References
            </HotspotZoneButton>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 bg-white dark:bg-slate-900 p-3 text-xs">
            <HotspotZoneButton
              {...zoneProps}
              zoneId="grp_font"
              className="rounded-lg border-2 border-slate-300 dark:border-slate-700 p-3 text-center"
            >
              <div className="mb-1 font-bold tracking-wider text-slate-800 dark:text-slate-100">
                B &nbsp; I &nbsp; U &nbsp; A
              </div>
              <div className="text-slate-500 dark:text-slate-400">Nhóm Font</div>
            </HotspotZoneButton>
            <HotspotZoneButton
              {...zoneProps}
              zoneId="grp_paragraph"
              className="rounded-lg border-2 border-slate-300 dark:border-slate-700 p-3 text-center"
            >
              <div className="mb-1 flex items-center justify-center gap-2 text-slate-800 dark:text-slate-100">
                <AlignLeft className="h-3.5 w-3.5" />
                <AlignCenter className="h-3.5 w-3.5" />
                <List className="h-3.5 w-3.5" />
              </div>
              <div className="text-slate-500 dark:text-slate-400">Nhóm Paragraph</div>
            </HotspotZoneButton>
            <HotspotZoneButton
              {...zoneProps}
              zoneId="grp_styles"
              className="rounded-lg border-2 border-slate-300 dark:border-slate-700 p-3 text-center"
            >
              <div className="mb-1 font-bold text-slate-800 dark:text-slate-100">
                AaBbCc Heading 1
              </div>
              <div className="text-slate-500 dark:text-slate-400">Nhóm Styles</div>
            </HotspotZoneButton>
            <HotspotZoneButton
              {...zoneProps}
              zoneId="grp_editing"
              className="rounded-lg border-2 border-slate-300 dark:border-slate-700 p-3 text-center"
            >
              <div className="mb-1 flex items-center justify-center gap-1.5 font-bold text-slate-800 dark:text-slate-100">
                <Search className="h-3.5 w-3.5" />
                <span>Find / Replace</span>
              </div>
              <div className="text-slate-500 dark:text-slate-400">Nhóm Editing</div>
            </HotspotZoneButton>
          </div>
        </div>
      );

    case 'ppt_ui':
      return (
        <div className="overflow-hidden rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 select-none">
          <div className="flex flex-wrap items-center gap-1.5 bg-[#b7472a] px-3 py-2 text-xs font-semibold text-white">
            <span className="mr-2 font-bold">PowerPoint</span>
            {(
              [
                ['ppt_home', 'Home'],
                ['ppt_insert', 'Insert'],
                ['ppt_design', 'Design'],
                ['ppt_transitions', 'Transitions'],
                ['ppt_view', 'View'],
              ] as const
            ).map(([id, label]) => (
              <HotspotZoneButton
                key={id}
                {...zoneProps}
                zoneId={id}
                className="rounded border-2 border-orange-200/80 bg-white/15 px-2.5 py-1 text-white"
              >
                {label}
              </HotspotZoneButton>
            ))}
          </div>

          <div className="grid grid-cols-12 min-h-[190px] text-xs">
            <div className="col-span-4 sm:col-span-3 border-r border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 p-2.5">
              <HotspotZoneButton
                {...zoneProps}
                zoneId="ppt_thumbnails"
                className="flex h-full w-full flex-col gap-2 rounded-lg border-2 border-slate-400 dark:border-slate-600 p-2"
              >
                <div className="font-bold text-slate-600 dark:text-slate-300">
                  Slide Thumbnails
                </div>
                <div className="rounded border border-orange-500 bg-white dark:bg-slate-900 p-2 text-[11px] text-slate-800 dark:text-slate-200">
                  1. Trang tiêu đề
                </div>
                <div className="rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-2 text-[11px] text-slate-700 dark:text-slate-300">
                  2. Nội dung chính
                </div>
              </HotspotZoneButton>
            </div>

            <div className="col-span-8 sm:col-span-9 flex flex-col justify-between gap-3 bg-slate-50 dark:bg-slate-950 p-3">
              <HotspotZoneButton
                {...zoneProps}
                zoneId="ppt_slidepane"
                className="w-full space-y-1.5 rounded-lg border-2 border-slate-400 dark:border-slate-600 bg-white dark:bg-slate-900 p-5 text-center"
              >
                <div className="text-sm font-bold text-slate-800 dark:text-slate-100">
                  Slide Pane &amp; Placeholder
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Nhấp để thêm tiêu đề và nội dung trang chiếu
                </div>
              </HotspotZoneButton>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <HotspotZoneButton
                  {...zoneProps}
                  zoneId="ppt_notes"
                  className="inline-flex items-center gap-1.5 rounded-lg border-2 border-slate-400 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-1.5 font-semibold text-slate-700 dark:text-slate-200"
                >
                  <StickyNote className="h-3.5 w-3.5" />
                  <span>Notes (Ghi chú diễn giả)</span>
                </HotspotZoneButton>
                <HotspotZoneButton
                  {...zoneProps}
                  zoneId="ppt_views_bar"
                  className="rounded-lg border-2 border-slate-400 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-1.5 font-semibold text-slate-700 dark:text-slate-200"
                >
                  Normal | Slide Sorter | Slide Show
                </HotspotZoneButton>
              </div>
            </div>
          </div>
        </div>
      );

    case 'ports_ui':
      return (
        <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-800 p-4 text-white select-none">
          <div className="mb-3 text-xs font-semibold text-slate-300">
            Sơ đồ cổng kết nối trên thân máy tính — Nhấp chọn đúng cổng theo yêu cầu:
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-center text-xs">
            {[
              {
                id: 'port_vga',
                badge: '15-PIN',
                badgeBg: 'bg-blue-600 rounded',
                title: 'Cổng A',
                sub: 'Hình thang 15 lỗ',
              },
              {
                id: 'port_rj45',
                badge: 'RJ-45',
                badgeBg: 'bg-slate-600 rounded',
                title: 'Cổng B',
                sub: 'Cổng mạng dây',
              },
              {
                id: 'port_hdmi',
                badge: 'HDMI',
                badgeBg: 'bg-amber-600 rounded',
                title: 'Cổng C',
                sub: 'Hình ảnh + Âm thanh',
              },
              {
                id: 'port_usb3',
                badge: 'USB 3.0',
                badgeBg: 'bg-sky-500 rounded',
                title: 'Cổng D',
                sub: 'Lõi màu xanh dương',
              },
              {
                id: 'port_audio',
                badge: '3.5mm',
                badgeBg: 'bg-emerald-600 rounded-full',
                title: 'Cổng E',
                sub: 'Giắc tròn âm thanh',
              },
            ].map((port) => (
              <HotspotZoneButton
                key={port.id}
                {...zoneProps}
                zoneId={port.id}
                className="rounded-lg border-2 border-slate-500 bg-slate-900 p-3 text-center"
              >
                <div
                  className={`mx-auto mb-2 flex h-7 w-12 items-center justify-center font-mono text-[10px] font-bold text-white ${port.badgeBg}`}
                >
                  {port.badge}
                </div>
                <div className="font-bold text-white">{port.title}</div>
                <div className="mt-0.5 text-[11px] text-slate-400">{port.sub}</div>
              </HotspotZoneButton>
            ))}
          </div>
        </div>
      );

    case 'cables_ui':
      return (
        <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/80 p-4 select-none">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-center text-xs">
            {[
              {
                id: 'cable_usba',
                title: 'Đầu A',
                desc: 'Chữ nhật lớn tiêu chuẩn',
                hint: 'Chuột, bàn phím, USB',
              },
              {
                id: 'cable_micro',
                title: 'Đầu B',
                desc: 'Hình thang dẹt nhỏ',
                hint: 'Pin dự phòng, tai nghe cũ',
              },
              {
                id: 'cable_mini',
                title: 'Đầu C',
                desc: 'Hình thang dày cổ điển',
                hint: 'Máy ảnh số đời cũ',
              },
              {
                id: 'cable_lightning',
                title: 'Đầu D',
                desc: '8 chân tiếp xúc 2 mặt',
                hint: 'Độc quyền Apple iPhone/iPad',
              },
              {
                id: 'cable_usbc',
                title: 'Đầu E',
                desc: 'Bầu dục đối xứng 2 chiều',
                hint: 'Thiết bị mới, tốc độ cao',
              },
            ].map((cable) => (
              <HotspotZoneButton
                key={cable.id}
                {...zoneProps}
                zoneId={cable.id}
                className="rounded-lg border-2 border-slate-400 dark:border-slate-600 bg-white dark:bg-slate-900 p-3 text-center"
              >
                <div className="mb-1 text-sm font-bold text-blue-600 dark:text-blue-400">
                  {cable.title}
                </div>
                <div className="font-semibold text-slate-800 dark:text-slate-100">
                  {cable.desc}
                </div>
                <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  {cable.hint}
                </div>
              </HotspotZoneButton>
            ))}
          </div>
        </div>
      );

    case 'login_ui':
      return (
        <div className="overflow-hidden rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 select-none">
          <div className="flex items-center justify-between border-b border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 px-3 py-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-mono text-emerald-700 dark:text-emerald-400">
              <Lock className="h-3.5 w-3.5" />
              <span>https://online.citi.com/US/login.do</span>
            </span>
            <HotspotZoneButton
              {...zoneProps}
              zoneId="login_menu"
              className="inline-flex h-7 w-7 items-center justify-center rounded border-2 border-slate-400 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
            >
              <MoreHorizontal className="h-4 w-4" />
            </HotspotZoneButton>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-gradient-to-r from-certiport-900 to-certiport-700 p-5 text-white">
            <div className="space-y-1">
              <div className="text-xl font-extrabold tracking-tight">citi</div>
              <div className="text-xs text-blue-100">
                Bảo vệ tài khoản ngân hàng trực tuyến của bạn
              </div>
            </div>
            <div className="w-full sm:w-72 space-y-2.5 rounded-xl bg-white dark:bg-slate-900 p-4 text-xs text-slate-800 dark:text-slate-100 shadow-md">
              <div className="text-sm font-bold">Sign On</div>
              <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 font-mono">
                User ID: JohnDoe
              </div>
              <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 font-mono">
                Password: ••••••••
              </div>
              <HotspotZoneButton
                {...zoneProps}
                zoneId="login_signin"
                className="w-full rounded-lg border-2 border-blue-400 bg-blue-600 py-2 text-center font-bold text-white"
              >
                Sign On
              </HotspotZoneButton>
              <div className="flex items-center justify-between gap-2 pt-1">
                <HotspotZoneButton
                  {...zoneProps}
                  zoneId="login_forgot_id"
                  className="rounded border-2 border-slate-400 dark:border-slate-600 px-2 py-1 font-semibold text-blue-600 dark:text-blue-400"
                >
                  Forgot User ID?
                </HotspotZoneButton>
                <HotspotZoneButton
                  {...zoneProps}
                  zoneId="login_forgot_pw"
                  className="rounded border-2 border-slate-400 dark:border-slate-600 px-2 py-1 font-semibold text-blue-600 dark:text-blue-400"
                >
                  Forgot Password?
                </HotspotZoneButton>
              </div>
            </div>
          </div>
        </div>
      );

    case 'win10_start_ui':
      return (
        <div className="overflow-hidden rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-900 text-white select-none">
          <div className="grid grid-cols-12 gap-3 bg-gradient-to-tr from-slate-950 via-certiport-900 to-slate-900 p-4 min-h-[190px]">
            <div className="col-span-5 sm:col-span-4 flex flex-col justify-between rounded-lg border border-slate-700 bg-slate-800/90 p-2.5 text-xs">
              <div className="space-y-1.5">
                <HotspotZoneButton
                  {...zoneProps}
                  zoneId="win_account"
                  className="flex w-full items-center gap-2 rounded-lg border-2 border-slate-500 px-2.5 py-2 text-white"
                >
                  <UserCircle className="h-4 w-4 shrink-0 text-sky-400" />
                  <span className="truncate">Account (Lock / Sign out)</span>
                </HotspotZoneButton>
                <HotspotZoneButton
                  {...zoneProps}
                  zoneId="win_docs"
                  className="flex w-full items-center gap-2 rounded-lg border-2 border-slate-500 px-2.5 py-2 text-white"
                >
                  <FileText className="h-4 w-4 shrink-0 text-slate-300" />
                  <span>Documents</span>
                </HotspotZoneButton>
              </div>
              <div className="mt-2 space-y-1.5 border-t border-slate-700 pt-2">
                <HotspotZoneButton
                  {...zoneProps}
                  zoneId="win_settings"
                  className="flex w-full items-center gap-2 rounded-lg border-2 border-slate-500 px-2.5 py-2 text-white"
                >
                  <Settings className="h-4 w-4 shrink-0 text-slate-300" />
                  <span>Settings</span>
                </HotspotZoneButton>
                <HotspotZoneButton
                  {...zoneProps}
                  zoneId="win_power"
                  className="flex w-full items-center gap-2 rounded-lg border-2 border-slate-500 px-2.5 py-2 text-white"
                >
                  <Power className="h-4 w-4 shrink-0 text-rose-400" />
                  <span className="truncate">Power (Sleep / Shut down)</span>
                </HotspotZoneButton>
              </div>
            </div>

            <div className="col-span-7 sm:col-span-8 flex flex-col justify-between gap-3">
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div className="flex items-center gap-1.5 rounded-lg bg-blue-600/80 p-3 font-semibold">
                  <Mail className="h-3.5 w-3.5 shrink-0" />
                  <span>Mail</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-lg bg-sky-600/80 p-3 font-semibold">
                  <Globe className="h-3.5 w-3.5 shrink-0" />
                  <span>Edge</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-lg bg-indigo-600/80 p-3 font-semibold">
                  <Store className="h-3.5 w-3.5 shrink-0" />
                  <span>Store</span>
                </div>
              </div>
              <HotspotZoneButton
                {...zoneProps}
                zoneId="win_taskbar"
                className="flex w-full items-center justify-between gap-2 rounded-lg border-2 border-slate-500 bg-slate-950/90 px-3 py-2.5 text-xs text-white"
              >
                <span className="font-semibold">
                  Thanh tác vụ (Taskbar) - Ứng dụng đang chạy
                </span>
                <span className="font-mono text-slate-400 tabular-nums">10:30 AM</span>
              </HotspotZoneButton>
            </div>
          </div>
        </div>
      );

    case 'email_ui':
      return (
        <div className="overflow-hidden rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs select-none">
          <div className="flex items-center justify-between bg-slate-800 px-4 py-2.5 font-bold text-white">
            <span>New Message (Thư mới)</span>
            <X className="h-4 w-4 text-slate-400" />
          </div>
          <div className="space-y-2 p-3.5">
            <HotspotZoneButton
              {...zoneProps}
              zoneId="email_to"
              className="flex w-full items-center gap-2 rounded-lg border-2 border-slate-300 dark:border-slate-700 px-3 py-2 text-slate-800 dark:text-slate-100"
            >
              <span className="w-12 font-bold text-slate-500 dark:text-slate-400">To:</span>
              <span>nguoinhan_chinh@school.edu.vn</span>
            </HotspotZoneButton>
            <HotspotZoneButton
              {...zoneProps}
              zoneId="email_cc"
              className="flex w-full items-center gap-2 rounded-lg border-2 border-slate-300 dark:border-slate-700 px-3 py-2 text-slate-800 dark:text-slate-100"
            >
              <span className="w-12 font-bold text-slate-500 dark:text-slate-400">Cc:</span>
              <span>dongnghiep@school.edu.vn (Công khai địa chỉ)</span>
            </HotspotZoneButton>
            <HotspotZoneButton
              {...zoneProps}
              zoneId="email_bcc"
              className="flex w-full items-center gap-2 rounded-lg border-2 border-slate-300 dark:border-slate-700 px-3 py-2 text-slate-800 dark:text-slate-100"
            >
              <span className="w-12 font-bold text-slate-500 dark:text-slate-400">Bcc:</span>
              <span>quanly@school.edu.vn (Ẩn danh địa chỉ)</span>
            </HotspotZoneButton>

            <div className="flex flex-wrap gap-2 pt-2">
              <HotspotZoneButton
                {...zoneProps}
                zoneId="email_reply"
                className="inline-flex items-center gap-1.5 rounded-lg border-2 border-slate-400 dark:border-slate-600 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 font-semibold text-slate-800 dark:text-slate-100"
              >
                <Reply className="h-3.5 w-3.5" />
                <span>Reply</span>
              </HotspotZoneButton>
              <HotspotZoneButton
                {...zoneProps}
                zoneId="email_replyall"
                className="inline-flex items-center gap-1.5 rounded-lg border-2 border-slate-400 dark:border-slate-600 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 font-semibold text-slate-800 dark:text-slate-100"
              >
                <ReplyAll className="h-3.5 w-3.5" />
                <span>Reply All</span>
              </HotspotZoneButton>
              <HotspotZoneButton
                {...zoneProps}
                zoneId="email_forward"
                className="inline-flex items-center gap-1.5 rounded-lg border-2 border-slate-400 dark:border-slate-600 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 font-semibold text-slate-800 dark:text-slate-100"
              >
                <Forward className="h-3.5 w-3.5" />
                <span>Forward</span>
              </HotspotZoneButton>
            </div>
          </div>
        </div>
      );
  }
}
