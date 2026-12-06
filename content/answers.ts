import type { Localized } from './types';

export type QuickAnswer = { q: Localized; a: Localized; /** project slugs that back the answer */ projects?: string[] };

// Facts only from profile, education, experience, skills and projects, plus Thach's stated positioning (2026-12-06).
// EN and VI wording reviewed and approved by Thach (2026-12-06).
export const quickAnswers: QuickAnswer[] = [
  {
    q: { en: 'Who is Nguyen Ngoc Thach?', vi: 'Nguyễn Ngọc Thạch là ai?' },
    a: {
      en: 'Nguyen Ngoc Thach (Nguyễn Ngọc Thạch) is a Software Engineer from Vietnam and a 2026 Software Engineering graduate of FPT University. He is a full-stack developer with a backend focus who builds web and mobile products and brings AI into them.',
      vi: 'Nguyễn Ngọc Thạch là Software Engineer tại Việt Nam, tốt nghiệp ngành Kỹ thuật Phần mềm tại Đại học FPT năm 2026. Thạch là full-stack developer thiên về backend, xây dựng sản phẩm web và mobile và đưa AI vào sản phẩm.',
    },
  },
  {
    q: { en: 'What does he specialize in?', vi: 'Thạch chuyên về mảng nào?' },
    a: {
      en: 'Thach builds across the full stack, from user-facing interfaces to backend systems, for both web and mobile applications, and cares about software that is fast, reliable and genuinely useful. He is also focused on making AI practical: integrating AI into products, building intelligent applications and automating workflows.',
      vi: 'Thạch làm việc trên toàn bộ stack, từ giao diện người dùng đến hệ thống backend, cho cả ứng dụng web và mobile, và chú trọng tạo ra phần mềm nhanh, ổn định và thật sự hữu ích. Thạch cũng tập trung đưa AI vào thực tế: tích hợp AI vào sản phẩm, xây dựng ứng dụng thông minh và tự động hoá quy trình.',
    },
  },
  {
    q: { en: 'What technologies does he use?', vi: 'Thạch dùng những công nghệ nào?' },
    a: {
      en: 'Thach works with a wide range of tech stacks, and his strongest is the Node.js ecosystem from frontend to backend (React, Next.js, React Native, Node.js, NestJS, Express). He also works with AI: integrating AI into products, building AI workflows, and using AI to make his work more efficient.',
      vi: 'Thạch làm được với nhiều tech stack khác nhau, nổi bật nhất là hệ sinh thái Node.js từ frontend đến backend (React, Next.js, React Native, Node.js, NestJS, Express). Ngoài ra, Thạch làm việc với AI: tích hợp AI vào sản phẩm, xây dựng AI workflow và tối ưu hiệu suất công việc bằng AI.',
    },
  },
  {
    q: { en: 'What AI projects has he built?', vi: 'Thạch đã làm những dự án AI nào?' },
    a: {
      en: 'Ecommerce Bakery, a bakery e-commerce platform with a RAG chatbot that answers customer questions about products, opening hours, delivery areas, shipping fees and policies. Buddy Verse, a React Native social app where users create an avatar from a text description with Gemini 2.5 Flash Image.',
      vi: 'Ecommerce Bakery, nền tảng thương mại điện tử cho tiệm bánh có chatbot RAG trả lời khách về sản phẩm, giờ mở cửa, khu vực giao hàng, phí ship và chính sách. Buddy Verse, ứng dụng mạng xã hội React Native cho phép người dùng tạo avatar từ một đoạn mô tả bằng Gemini 2.5 Flash Image.',
    },
    projects: ['ecommerce-bakery', 'buddy-verse'],
  },
  {
    q: { en: 'What experience does he have with RAG and AI automation?', vi: 'Thạch có kinh nghiệm gì với RAG và tự động hoá bằng AI?' },
    a: {
      en: "He built the Ecommerce Bakery chatbot on his own: store data is embedded with Cohere, stored in PostgreSQL pgvector, and retrieved by semantic search as context for each answer, with Redis rate limiting on the API. He automates repetitive workflows with n8n and AI, and uses AI coding tools such as Claude Code and Codex in daily development, with manual review and testing before merging.",
      vi: 'Thạch tự xây dựng chatbot của Ecommerce Bakery: dữ liệu cửa hàng được embedding bằng Cohere, lưu trong PostgreSQL pgvector và được truy xuất bằng tìm kiếm ngữ nghĩa làm ngữ cảnh cho từng câu trả lời, kèm rate limiting bằng Redis cho API. Thạch tự động hoá công việc lặp lại với n8n và AI, và dùng công cụ AI như Claude Code và Codex trong phát triển hằng ngày, kèm review thủ công và kiểm thử trước khi merge.',
    },
    projects: ['ecommerce-bakery'],
  },
];
