import { z } from 'zod';

export const RegisterSchema = z.object({
  email: z.email(),
  password: z.string().min(6),
  name: z.string().min(3),
  role: z.enum(['user', 'admin']).transform(val => val === 'user' ? 'User' : 'Admin')
});

export type RegisterDto = z.infer<typeof RegisterSchema>;
