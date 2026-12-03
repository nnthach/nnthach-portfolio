import type { Experience } from './types';

// Bullets verbatim from the CV. vi = DRAFT translation, Thach to review.
export const experience: Experience[] = [
  {
    company: 'Tiximax Logistic',
    role: { en: 'Fullstack Developer', vi: 'Fullstack Developer' },
    start: '2026-05', end: '2026-10',
    tech: ['React.js', 'Next.js', 'Node.js', 'NestJS', 'PostgreSQL', 'Redis', 'RabbitMQ', 'Docker', 'REST API'],
    bullets: [
      { en: 'Built end-to-end features for a cross-border logistics platform serving 3,000+ users, including purchase workflows, dynamic order pricing, role-based access control, and warehouse operations.',
        vi: 'Xây dựng tính năng end-to-end cho nền tảng logistics xuyên biên giới phục vụ hơn 3.000 người dùng, gồm quy trình mua hàng, tính giá đơn hàng động, phân quyền theo vai trò (RBAC) và vận hành kho.' },
      { en: 'Developed responsive, role-based dashboards for customers, staff, and warehouse operators using React.js and Next.js, integrated with RESTful APIs.',
        vi: 'Phát triển dashboard responsive theo vai trò cho khách hàng, nhân viên và nhân viên kho bằng React.js và Next.js, tích hợp RESTful API.' },
      { en: 'Optimized SQL queries and indexes, and implemented pagination and Redis caching to reduce database load and improve API response time.',
        vi: 'Tối ưu truy vấn SQL và index, triển khai phân trang và Redis caching để giảm tải database và cải thiện thời gian phản hồi API.' },
      { en: 'Implemented API rate limiting and idempotency keys for transactions to prevent duplicate processing and ensure data consistency.',
        vi: 'Triển khai rate limiting cho API và idempotency key cho giao dịch để tránh xử lý trùng lặp và đảm bảo tính nhất quán dữ liệu.' },
      { en: 'Offloaded long-running tasks to RabbitMQ message queues and background jobs to keep APIs responsive.',
        vi: 'Chuyển các tác vụ chạy lâu sang message queue RabbitMQ và background job để API luôn phản hồi nhanh.' },
      { en: 'Developed shopping cart, checkout, and order management features (frontend and backend) for a Vietnamese grocery e-commerce platform serving customers in Japan.',
        vi: 'Phát triển giỏ hàng, thanh toán và quản lý đơn hàng (frontend và backend) cho nền tảng thương mại điện tử thực phẩm Việt phục vụ khách hàng tại Nhật Bản.' },
      { en: 'Used AI-assisted tools for debugging, refactoring, and documentation, with manual code review and testing before merging.',
        vi: 'Dùng công cụ AI hỗ trợ debug, refactor và viết tài liệu, kèm review code thủ công và kiểm thử trước khi merge.' },
    ],
  },
  {
    company: 'DuoTech',
    role: { en: 'Fullstack Developer', vi: 'Fullstack Developer' },
    start: '2026-03', end: '2026-05',
    tech: ['Next.js', 'Node.js', 'Express.js', 'Supabase', 'PostgreSQL'],
    bullets: [
      { en: 'Developed customer-facing landing pages and an internal Content Management System (CMS) using Next.js and Supabase, focusing on responsive design and performance.',
        vi: 'Phát triển landing page cho khách hàng và hệ thống quản lý nội dung (CMS) nội bộ bằng Next.js và Supabase, chú trọng responsive và hiệu năng.' },
      { en: 'Built reusable UI components and integrated Supabase Authentication, Database, and REST APIs, implementing CRUD operations, form validation, and dynamic data management.',
        vi: 'Xây dựng UI component tái sử dụng, tích hợp Supabase Authentication, Database và REST API, triển khai CRUD, validate form và quản lý dữ liệu động.' },
      { en: 'Used AI tools (Claude Code, Codex) to accelerate feature development, debugging, and documentation while maintaining code quality.',
        vi: 'Dùng công cụ AI (Claude Code, Codex) để tăng tốc phát triển tính năng, debug và viết tài liệu mà vẫn giữ chất lượng code.' },
    ],
  },
  {
    company: 'Amazing Tech',
    role: { en: 'Frontend Developer', vi: 'Frontend Developer' },
    start: '2025-01', end: '2025-04',
    tech: ['React.js', 'Node.js', 'SASS', 'Bootstrap'],
    bullets: [
      { en: 'Developed responsive, user-friendly web interfaces and integrated REST API to deliver seamless user experiences across devices.',
        vi: 'Phát triển giao diện web responsive, thân thiện và tích hợp REST API để mang lại trải nghiệm liền mạch trên mọi thiết bị.' },
      { en: 'Contributed to building reusable UI components, improving code maintainability, consistency, and development efficiency across the project.',
        vi: 'Góp phần xây dựng UI component tái sử dụng, cải thiện khả năng bảo trì, tính nhất quán và hiệu suất phát triển của dự án.' },
    ],
  },
];
