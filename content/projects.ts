import type { Project } from './types';

// cardLine/problem marked DRAFT in spec §5.7; vi = DRAFT translation. Thach to review before launch.
export const projects: Project[] = [
  {
    slug: 'artle-bakeshop', order: 1, title: 'Artle Bakeshop', type: 'client',
    period: { en: '2026', vi: '2026' },
    categories: ['web'],
    role: { en: 'Full-stack developer, built and deployed for a client', vi: 'Full-stack developer, xây dựng và triển khai cho khách hàng' },
    cardLine: { en: 'A live bakery storefront with date-based preorders, checkout and payments, built for a real client.', // DRAFT
      vi: 'Cửa hàng bánh trực tuyến đang hoạt động, có đặt trước theo ngày, thanh toán và xử lý đơn, làm cho khách hàng thật.' },
    problem: { en: 'A local bakery needed customers to order products for specific available dates, and staff to control what can be preordered when.', // DRAFT
      vi: 'Một tiệm bánh cần cho khách đặt sản phẩm theo những ngày cụ thể còn hàng, và cho nhân viên kiểm soát sản phẩm nào được đặt trước vào lúc nào.' },
    highlights: [
      { en: 'Next.js storefront with a FastAPI backend supporting product management, preorders, checkout, and payments.',
        vi: 'Storefront Next.js với backend FastAPI, hỗ trợ quản lý sản phẩm, đặt trước, checkout và thanh toán.' },
      { en: 'Preorder workflow that lets customers order for specific available dates, while staff manage availability and preorder schedules.',
        vi: 'Quy trình đặt trước cho phép khách đặt theo ngày còn hàng, nhân viên quản lý tình trạng hàng và lịch đặt trước.' },
      { en: 'REST APIs with FastAPI, request validation with Pydantic, and JWT authentication and authorization.',
        vi: 'REST API bằng FastAPI, validate request bằng Pydantic, xác thực và phân quyền bằng JWT.' },
      { en: 'Transaction-safe order and payment processing that prevents duplicate payment processing.',
        vi: 'Xử lý đơn hàng và thanh toán an toàn theo transaction, ngăn xử lý thanh toán trùng lặp.' },
      { en: 'Redis-based rate limiting.', vi: 'Rate limiting dựa trên Redis.' },
      { en: 'Asynchronous background jobs with BullMQ and Redis for resource-intensive tasks.',
        vi: 'Background job bất đồng bộ với BullMQ và Redis cho các tác vụ nặng.' },
    ],
    stack: ['nextjs', 'typescript', 'fastapi', 'python', 'postgresql', 'supabase', 'redis', 'bullmq'],
    links: { live: 'https://artlebake-shop.vercel.app/', github: 'https://github.com/nnthach/artlebake-shop' },
  },
  {
    slug: 'ecommerce-bakery', order: 2, title: 'Ecommerce Bakery', type: 'personal',
    period: { en: '2026', vi: '2026' }, // DRAFT: CV gives no date; repo last pushed 10/2026
    categories: ['web', 'ai'],
    role: { en: 'Solo full-stack developer', vi: 'Full-stack developer (làm một mình)' },
    cardLine: { en: "A bakery e-commerce platform with an AI assistant that answers customer questions from the store's own data.", // DRAFT
      vi: 'Nền tảng thương mại điện tử cho tiệm bánh, có trợ lý AI trả lời khách hàng dựa trên dữ liệu của chính cửa hàng.' },
    problem: { en: 'Customers repeatedly ask the same things (opening hours, delivery areas, shipping fees, policies) and want to find products by meaning, not exact words.', // DRAFT
      vi: 'Khách hàng liên tục hỏi những điều giống nhau (giờ mở cửa, khu vực giao hàng, phí ship, chính sách) và muốn tìm sản phẩm theo ý nghĩa thay vì đúng từ khoá.' },
    highlights: [
      { en: 'Full-stack platform for product, inventory, order and payment management.',
        vi: 'Nền tảng full-stack quản lý sản phẩm, tồn kho, đơn hàng và thanh toán.' },
      { en: 'RAG chatbot answering questions about products, opening hours, delivery areas, shipping fees and policies.',
        vi: 'Chatbot RAG trả lời câu hỏi về sản phẩm, giờ mở cửa, khu vực giao hàng, phí ship và chính sách.' },
      { en: 'Cohere embeddings stored in PostgreSQL pgvector for semantic search and context retrieval.',
        vi: 'Embedding Cohere lưu trong PostgreSQL pgvector để tìm kiếm ngữ nghĩa và truy xuất ngữ cảnh.' },
      { en: 'Redis-based API rate limiting.', vi: 'Rate limiting API dựa trên Redis.' },
      { en: 'Daily inventory management: availability, low-stock and out-of-stock states, adjustments for damaged or wasted goods.',
        vi: 'Quản lý tồn kho hằng ngày: tình trạng còn hàng, sắp hết, hết hàng và điều chỉnh hàng hư hỏng.' },
      { en: 'Supabase Auth, authorization, server-side validation, protected routes and Row Level Security.',
        vi: 'Supabase Auth, phân quyền, validate phía server, route được bảo vệ và Row Level Security.' },
    ],
    stack: ['nextjs', 'typescript', 'supabase', 'postgresql', 'pgvector', 'cohere', 'redis', 'tailwind'],
    links: { live: 'https://ecommerce-bakery-one.vercel.app', github: 'https://github.com/nnthach/ecommerce-bakery' },
  },
  {
    slug: 'ev-battery-swap', order: 3, title: 'EV Battery Swap Management System', type: 'team',
    period: { en: 'Sep 2025 → Nov 2025', vi: 'Tháng 9/2025 → Tháng 11/2025' },
    categories: ['web', 'mobile'],
    role: { en: 'Web and mobile frontend developer (Next.js, React Native), working with backend engineers',
      vi: 'Frontend developer web và mobile (Next.js, React Native), phối hợp cùng các kỹ sư backend' },
    cardLine: { en: 'A web and mobile platform for EV battery-swap stations, with real-time support chat and QR-based swaps.', // DRAFT
      vi: 'Nền tảng web và mobile cho trạm đổi pin xe điện, có chat hỗ trợ thời gian thực và đổi pin bằng QR.' },
    problem: { en: 'EV riders, station staff and operators need one system for stations, batteries, vehicles, reservations, subscriptions and payments, plus instant help when something goes wrong at a station.', // DRAFT
      vi: 'Người dùng xe điện, nhân viên trạm và đơn vị vận hành cần một hệ thống chung cho trạm, pin, xe, đặt lịch, gói thuê bao và thanh toán, cùng hỗ trợ tức thì khi có sự cố tại trạm.' },
    highlights: [
      { en: 'Responsive web and mobile features in Next.js and React Native, delivering end-to-end user workflows with backend engineers.',
        vi: 'Tính năng web và mobile responsive bằng Next.js và React Native, hoàn thiện luồng người dùng end-to-end cùng đội backend.' },
      { en: 'Modules for station management, battery monitoring, vehicles, reservations, subscriptions, transactions and reporting dashboards.',
        vi: 'Các module quản lý trạm, giám sát pin, xe, đặt lịch, gói thuê bao, giao dịch và dashboard báo cáo.' },
      { en: 'REST API integration with real-time data sync across web and mobile.',
        vi: 'Tích hợp REST API và đồng bộ dữ liệu thời gian thực giữa web và mobile.' },
      { en: 'Real-time customer support chat over WebSocket between riders and station staff.',
        vi: 'Chat hỗ trợ khách hàng thời gian thực qua WebSocket giữa người dùng và nhân viên trạm.' },
      { en: 'QR-code battery swap workflow and a battery-locker simulation interface for testing operational scenarios.',
        vi: 'Quy trình đổi pin bằng mã QR và giao diện mô phỏng tủ pin để kiểm thử các tình huống vận hành.' },
    ],
    stack: ['nextjs', 'reactNative', 'nestjs', 'typescript', 'tailwind', 'mysql', 'websocket'],
    links: { github: 'https://github.com/nnthach/EV-Battery-Swap-Mobile' },
  },
  {
    slug: 'buddy-verse', order: 4, title: 'Buddy Verse', type: 'team',
    period: { en: '2025', vi: '2025' },
    categories: ['mobile', 'ai'],
    role: { en: 'Owned 100% of the mobile frontend (React Native / Expo); the backend (.NET, MySQL) was built by teammates',
      vi: 'Phụ trách 100% frontend mobile (React Native / Expo); backend (.NET, MySQL) do các thành viên khác xây dựng' },
    cardLine: { en: 'A social app for making friends, where users design their own AI-generated avatar from a text description.', // DRAFT
      vi: 'Ứng dụng mạng xã hội kết bạn, nơi người dùng tự tạo avatar bằng AI chỉ từ một đoạn mô tả.' },
    problem: { en: 'On a friendship app, people want to express themselves with a personal avatar without needing design skills.', // DRAFT
      vi: 'Trên một ứng dụng kết bạn, mọi người muốn thể hiện bản thân bằng avatar riêng mà không cần biết thiết kế.' },
    highlights: [ // DRAFT: from the repo, Thach to confirm
      { en: "AI avatar and character generation: sends a base image and the user's description to Gemini 2.5 Flash Image, optionally removes the background via remove.bg, uploads the result to Firebase Storage, and sets it as the user's avatar.",
        vi: 'Tạo avatar và nhân vật bằng AI: gửi ảnh gốc và mô tả của người dùng tới Gemini 2.5 Flash Image, tuỳ chọn tách nền qua remove.bg, tải kết quả lên Firebase Storage và đặt làm avatar.' },
      { en: 'Real-time one-to-one matching and group chat (SignalR) on the client side.',
        vi: 'Ghép đôi một-một và chat nhóm thời gian thực (SignalR) phía client.' },
      { en: 'Onboarding, profiles, posts, tasks and rewards leaderboard, membership payment via QR, and admin screens.',
        vi: 'Onboarding, hồ sơ, bài đăng, nhiệm vụ và bảng xếp hạng phần thưởng, thanh toán membership bằng QR, và các màn hình admin.' },
    ],
    stack: ['reactNative', 'expo', 'javascript', 'gemini', 'removebg', 'firebase', 'signalr'],
    teamStack: ['dotnet', 'mysql'],
    links: { github: 'https://github.com/nnthach/Buddy-Verse-Mobile' },
    rebuiltNote: {
      en: "This early version called the AI APIs directly from the app. If I rebuilt it today, I'd move those calls behind a backend proxy so API keys never ship inside the app.",
      vi: 'Phiên bản đầu này gọi API AI trực tiếp từ ứng dụng. Nếu làm lại hôm nay, mình sẽ chuyển các lệnh gọi đó qua một backend proxy để API key không bao giờ nằm trong ứng dụng.',
    },
  },
];
