import { Code2, Puzzle, Rocket, Smartphone, Sparkles, Workflow } from 'lucide-react';
import type { Localized, Service } from './types';

export const about: { intro: Localized } = {
  intro: {
    en: [
      "Hi, I'm Thach — a Software Engineer who enjoys turning ideas into real-world products.",
      'I build across the full stack, from user-facing interfaces to backend systems, for both web and mobile applications. I care about creating software that is fast, reliable, and genuinely useful — not just technically sound, but meaningful to the people who use it.',
      "I'm also passionate about AI and constantly exploring ways to make it practical. Whether it's integrating AI into products, building intelligent applications, or automating workflows, I enjoy using technology to simplify everyday tasks and create smarter solutions.",
      "Have an idea worth building? Let's make it happen.",
    ].join('\n\n'),
    // DRAFT: Vietnamese translation, Thach to review
    vi: [
      'Xin chào, mình là Thạch — một Software Engineer thích biến ý tưởng thành những sản phẩm thực tế.',
      'Mình làm việc trên toàn bộ stack, từ giao diện người dùng đến hệ thống backend, cho cả ứng dụng web và mobile. Mình quan tâm đến việc tạo ra phần mềm nhanh, ổn định và thật sự hữu ích — không chỉ đúng về mặt kỹ thuật, mà còn có ý nghĩa với những người sử dụng nó.',
      'Mình cũng đam mê AI và luôn tìm cách đưa AI vào thực tế. Dù là tích hợp AI vào sản phẩm, xây dựng ứng dụng thông minh hay tự động hoá quy trình, mình thích dùng công nghệ để đơn giản hoá công việc hằng ngày và tạo ra những giải pháp thông minh hơn.',
      'Bạn có một ý tưởng đáng để xây dựng? Hãy cùng biến nó thành hiện thực.',
    ].join('\n\n'),
  },
};


export const services: Service[] = [
  { key: 'web', icon: Code2, title: { en: 'Web Development', vi: 'Phát triển Web' },
    text: { en: 'Building complete web apps, from the screens people use to the systems that power them.',
      vi: 'Xây dựng ứng dụng web hoàn chỉnh, từ giao diện người dùng đến hệ thống vận hành phía sau.' } },
  { key: 'mobile', icon: Smartphone, title: { en: 'Mobile Apps', vi: 'Ứng dụng Mobile' },
    text: { en: 'Creating cross-platform apps for iOS and Android that feel smooth and simple.',
      vi: 'Tạo ứng dụng đa nền tảng cho iOS và Android, mượt mà và dễ dùng.' } },
  { key: 'ai', icon: Sparkles, title: { en: 'AI Solutions', vi: 'Giải pháp AI' },
    text: { en: 'Bringing AI into real products and everyday work to make things smarter, faster and easier.',
      vi: 'Đưa AI vào sản phẩm thực tế và công việc hằng ngày để mọi thứ thông minh, nhanh và dễ dàng hơn.' } },
  { key: 'automation', icon: Workflow, title: { en: 'Workflow Automation', vi: 'Tự động hoá quy trình' },
    text: { en: 'Automating repetitive tasks with n8n and AI so people can focus on what matters.',
      vi: 'Tự động hoá các công việc lặp lại với n8n và AI để mọi người tập trung vào việc quan trọng.' } },
  { key: 'products', icon: Rocket, title: { en: 'Building Real Products', vi: 'Xây dựng sản phẩm thực tế' },
    text: { en: 'Turning ideas into working products that solve real problems for real users.',
      vi: 'Biến ý tưởng thành sản phẩm chạy thật, giải quyết vấn đề thật cho người dùng thật.' } },
  { key: 'problems', icon: Puzzle, title: { en: 'Problem Solving', vi: 'Giải quyết vấn đề' },
    text: { en: 'Breaking down complex problems and finding simple, practical solutions that actually work.',
      vi: 'Phân tích vấn đề phức tạp và tìm ra giải pháp đơn giản, thực tế và hiệu quả.' } },
];
