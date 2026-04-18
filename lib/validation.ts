import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  company: z.string().min(1, "Company name is required"),
  email: z.string().email("Please enter a valid email address"),
  budget: z
    .string()
    .refine((v) => ["under-250k", "250k-1m", "1m-5m", "above-5m"].includes(v), {
      message: "Please select an engagement budget",
    }),
  message: z.string().min(20, "Please provide at least 20 characters"),
});

export type ContactFormData = z.infer<typeof contactSchema>;
