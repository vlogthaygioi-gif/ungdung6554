
import { Milestone, QuizQuestion } from './types';

export const MILESTONES: Milestone[] = [
  {
    id: '179tcn',
    year: '179 TCN',
    title: 'Thất bại của An Dương Vương',
    hero: 'An Dương Vương',
    description: 'Nước Âu Lạc rơi vào tay nhà Triệu, bắt đầu thời kỳ Bắc thuộc.',
    details: 'Sau thất bại ở Loa Thành, nước Âu Lạc mất chủ quyền. Nhân dân ta rơi vào cảnh lầm than dưới sự cai trị của các triều đại phong kiến phương Bắc.',
    imageUrl: 'https://picsum.photos/seed/au-lac/800/600'
  },
  {
    id: '40',
    year: 'Năm 40',
    title: 'Khởi nghĩa Hai Bà Trưng',
    hero: 'Trưng Trắc, Trưng Nhị',
    description: 'Cuộc khởi nghĩa đầu tiên lật đổ ách đô hộ của nhà Hán.',
    details: 'Tại cửa sông Hát, Hai Bà Trưng phất cờ khởi nghĩa. "Đền nợ nước, trả thù nhà", nghĩa quân nhanh chóng làm chủ 65 thành trì.',
    imageUrl: 'https://picsum.photos/seed/trung/800/600'
  },
  {
    id: '248',
    year: 'Năm 248',
    title: 'Khởi nghĩa Bà Triệu',
    hero: 'Triệu Thị Trinh',
    description: '"Tôi muốn cưỡi cơn gió mạnh, đạp luồng sóng dữ".',
    details: 'Bà Triệu lãnh đạo nhân dân chống lại quân Ngô. Hình ảnh bà cưỡi voi trắng ra trận đã trở thành biểu tượng bất khuất.',
    imageUrl: 'https://picsum.photos/seed/trieu/800/600'
  },
  {
    id: '542',
    year: 'Năm 542',
    title: 'Khởi nghĩa Lý Bí',
    hero: 'Lý Nam Đế',
    description: 'Thành lập nước Vạn Xuân - ước mong hòa bình lâu dài.',
    details: 'Lý Bí lãnh đạo nhân dân đánh đuổi quân Lương, lên ngôi hoàng đế, đặt tên nước là Vạn Xuân với mong muốn đất nước mãi mãi tươi đẹp như mùa xuân.',
    imageUrl: 'https://picsum.photos/seed/lybi/800/600'
  },
  {
    id: '905',
    year: 'Năm 905',
    title: 'Khúc Thừa Dụ giành quyền tự chủ',
    hero: 'Khúc Thừa Dụ',
    description: 'Chấm dứt ách cai trị trực tiếp của quan lại phương Bắc.',
    details: 'Lợi dụng nhà Đường suy yếu, Khúc Thừa Dụ đã đánh chiếm phủ Tống Bình, tự xưng là Tiết độ sứ, đặt nền móng cho độc lập.',
    imageUrl: 'https://picsum.photos/seed/khuc/800/600'
  },
  {
    id: '938',
    year: 'Năm 938',
    title: 'Chiến thắng Bạch Đằng',
    hero: 'Ngô Quyền',
    description: 'Kết thúc hoàn toàn thời kỳ Bắc thuộc hơn một thiên niên kỷ.',
    details: 'Sử dụng kế cắm cọc nhọn trên sông Bạch Đằng, Ngô Quyền đã tiêu diệt quân Nam Hán, mở ra thời kỳ độc lập lâu dài cho dân tộc.',
    imageUrl: 'https://picsum.photos/seed/bachdang/800/600'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    question: "Cuộc khởi nghĩa của Hai Bà Trưng nổ ra vào năm nào?",
    options: ["Năm 40", "Năm 179 TCN", "Năm 248", "Năm 938"],
    correctIndex: 0
  },
  {
    question: "Vị anh hùng nào gắn liền với câu nói: 'Tôi muốn cưỡi cơn gió mạnh, đạp luồng sóng dữ'?",
    options: ["Trưng Trắc", "Bà Triệu", "Thái hậu Dương Vân Nga", "Ngô Quyền"],
    correctIndex: 1
  },
  {
    question: "Lý Bí lên ngôi Hoàng đế và đặt tên nước là gì?",
    options: ["Đại Cồ Việt", "Âu Lạc", "Vạn Xuân", "Đại Việt"],
    correctIndex: 2
  },
  {
    question: "Năm 938, Ngô Quyền đã đánh bại quân Nam Hán trên con sông nào?",
    options: ["Sông Hồng", "Sông Mã", "Sông Bạch Đằng", "Sông Gianh"],
    correctIndex: 2
  },
  {
    question: "Kế sách độc đáo nào đã được Ngô Quyền sử dụng trong trận Bạch Đằng năm 938?",
    options: ["Dùng hỏa công", "Cắm cọc nhọn xuống lòng sông", "Đánh úp ban đêm", "Vây thành liên tục"],
    correctIndex: 1
  },
  {
    question: "Ai là người đã tự xưng là Tiết độ sứ vào năm 905, đặt nền móng cho quyền tự chủ?",
    options: ["Khúc Thừa Dụ", "Dương Đình Nghệ", "Phùng Hưng", "Mai Thúc Loan"],
    correctIndex: 0
  },
  {
    question: "Mục đích của các triều đại phong kiến phương Bắc khi đưa người Hán sang sống cùng dân ta là gì?",
    options: ["Giúp dân ta làm ruộng", "Mở mang buôn bán", "Đồng hóa dân tộc ta", "Xây dựng trường học"],
    correctIndex: 2
  },
  {
    question: "Nước Âu Lạc rơi vào tay nhà Triệu vào năm nào?",
    options: ["Năm 40", "Năm 248", "Năm 179 TCN", "Năm 938"],
    correctIndex: 2
  },
  {
    question: "Vị vua nào được nhân dân tôn xưng là 'Bố Cái Đại Vương'?",
    options: ["Mai Thúc Loan", "Phùng Hưng", "Lý Nam Đế", "Ngô Quyền"],
    correctIndex: 1
  },
  {
    question: "Ý nghĩa lớn nhất của chiến thắng Bạch Đằng năm 938 là gì?",
    options: ["Mở rộng bờ cõi", "Đánh bại quân Lương", "Kết thúc hơn 1000 năm Bắc thuộc", "Xây dựng kinh đô mới"],
    correctIndex: 2
  }
];
