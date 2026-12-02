import { z } from 'zod';
export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name.').max(80),
  email: z.email('Enter a valid email address.').max(254),
  subject: z.string().trim().min(3, 'Enter a subject.').max(120),
  message: z.string().trim().min(10, 'Enter at least 10 characters.').max(3000),
  companyWebsite: z.string().max(200),
});
export type ContactInput = z.infer<typeof contactSchema>;
