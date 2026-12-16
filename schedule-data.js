// Nguồn dữ liệu lịch duy nhất cho trang web Dalendar.
// Khi cần cập nhật lịch, chỉ cần chỉnh sửa các mảng bên dưới.

window.SCHEDULE_DATA = {
  title: "Lịch cá nhân & Mùa thi",

  // Quy đổi kíp học/thi sang giờ bắt đầu (theo quy định của bạn)
  shiftTimes: {
    1: "07:00",
    2: "09:30",
    3: "12:30",
    4: "15:00",
    5: "17:30"
  },

  // Thông tin 3 loại lịch & nhãn hiển thị
  categories: {
    normal: {
      label: "Lịch thông thường",
      short: "Thông thường"
    },
    important: {
      label: "Lịch quan trọng",
      short: "Quan trọng"
    },
    adhoc: {
      label: "Lịch phát sinh",
      short: "Phát sinh"
    }
  },

  // 1. LỊCH THÔNG THƯỜNG (lặp lại hàng tuần)
  // weekday: 1 = Thứ 2, 2 = Thứ 3, 3 = Thứ 4, 4 = Thứ 5, 5 = Thứ 6, 6 = Thứ 7, 0 = Chủ nhật
  // until: ngày cuối cùng lặp lại (YYYY-MM-DD), hoặc null nếu lặp vô thời hạn
  // from: (tuỳ chọn) ngày bắt đầu áp dụng (YYYY-MM-DD), mặc định không giới hạn đầu
  // excludeDates: (tuỳ chọn) mảng các ngày nghỉ cụ thể ["YYYY-MM-DD"]
  recurringNormal: [
    // Thứ 2
    {
      weekday: 1,
      start: "12:30",
      end: "14:55",
      title: "Kho dữ liệu & kinh doanh thông minh",
      until: "2026-12-28"
    },
    {
      weekday: 1,
      start: "21:00",
      end: "23:00",
      title: "Dạy online Minh Anh & Lan",
      until: null
    },

    // Thứ 3
    {
      weekday: 2,
      start: "14:10",
      end: "17:30",
      title: "Technical Writing & Presentation",
      until: "2026-12-29"
    },

    // Thứ 4
    {
      weekday: 3,
      start: "12:30",
      end: "14:55",
      title: "Hệ thống phân tán",
      until: "2026-12-30"
    },
    {
      weekday: 3,
      start: "18:30",
      end: "20:30",
      title: "Dạy Linh, Minh, Ý",
      until: null
    },

    // Thứ 5
    {
      weekday: 4,
      start: "09:00",
      end: "11:00",
      title: "Seminar",
      until: "2026-12-31"
    },
    {
      weekday: 4,
      start: "16:00",
      end: "17:30",
      title: "Phân tích kinh doanh",
      until: "2026-12-31"
    },

    // Thứ 6
    {
      weekday: 5,
      start: "14:10",
      end: "17:30",
      title: "Khởi sự kinh doanh",
      until: "2026-12-25"
    },
    {
      weekday: 5,
      start: "18:30",
      end: "20:30",
      title: "Dạy Linh, Minh, Ý",
      until: null
    },

    // Thứ 7
    {
      weekday: 6,
      start: "17:00",
      end: "19:00",
      title: "Dạy Quân",
      until: null
    }
  ],

  // 2. LỊCH QUAN TRỌNG (luôn hiển thị khu vực riêng dù chưa đến ngày)
  // Có thể khai báo `shift: 4` (tự lấy giờ từ shiftTimes) hoặc `start: "15:00"`
  importantEvents: [
    {
      date: "2027-01-08",
      shift: 4,
      start: "15:00",
      end: null,
      title: "Thi Hệ thống phân tán",
      room: "D4-502",
      tag: "Thi · Kíp 4"
    },
    {
      date: "2027-01-13",
      shift: 4,
      start: "15:00",
      end: null,
      title: "Thi Thương mại điện tử",
      room: "D9-205",
      tag: "Thi · Kíp 4"
    },
    {
      date: "2027-01-15",
      shift: 4,
      start: "15:00",
      end: null,
      title: "Thi Phân tích kinh doanh",
      room: "D9-201",
      tag: "Thi · Kíp 4"
    },
    {
      date: "2027-01-22",
      shift: 4,
      start: "15:00",
      end: null,
      title: "Thi Khởi sự kinh doanh",
      room: "D3-501",
      tag: "Thi · Kíp 4"
    }
  ],

  // 3. LỊCH PHÁT SINH (các việc đột xuất theo ngày cụ thể)
  // Mẫu thêm mới:
  // {
  //   date: "2026-12-19",
  //   start: "19:30",
  //   end: "21:00", // có thể để null nếu chỉ có giờ bắt đầu
  //   title: "Họp nhóm đồ án",
  //   room: "Online", // tuỳ chọn
  //   tag: "Phát sinh" // tuỳ chọn
  // }
  adhocEvents: []
};
