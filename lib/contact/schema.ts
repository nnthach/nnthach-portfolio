import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().pipe(z.email()),
  subject: z.string().trim().max(150).optional().transform((v) => v || undefined),
  message: z.string().trim().min(10).max(5000),
  company: z.string().optional(), // honeypot: real people never see or fill it
  locale: z.enum(['en', 'vi']),
});

export type ContactInput = z.infer<typeof contactSchema>;
