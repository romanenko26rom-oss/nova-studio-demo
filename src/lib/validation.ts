import { z } from "zod";
import { safeLink } from "./utils";

export const serviceOptions = [
  "Web Development",
  "UI/UX Design",
  "SaaS Development",
  "AI Integration",
  "Business Automation",
  "E-commerce",
  "Other",
] as const;
export const budgets = [
  "Under €500",
  "€500–€1,000",
  "€1,000–€2,500",
  "€2,500–€5,000",
  "€5,000–€10,000",
  "€10,000+",
  "Not sure yet",
] as const;
export const timelines = [
  "As soon as possible",
  "Within 2 weeks",
  "Within 1 month",
  "Within 2–3 months",
  "Flexible",
] as const;
const text = (minimum: number, maximum: number) =>
  z
    .string()
    .trim()
    .min(minimum, "Please provide at least " + minimum + " characters.")
    .max(maximum);
const optional = (limit: number) => z.string().trim().max(limit).optional();
const privacy = z
  .boolean()
  .refine((value) => value, "Please acknowledge the privacy information.");
const fullName = text(2, 100);
const email = z.email("Enter a valid email address.").trim().max(254);
const website = z
  .string()
  .trim()
  .max(500)
  .refine(
    (v) => !v || Boolean(safeLink(v) && /^https?:\/\//i.test(v)),
    "Use a complete http or https URL.",
  )
  .optional();

export const contactSchema = z.object({
  fullName,
  email,
  company: optional(120),
  subject: text(3, 160),
  description: text(15, 6000),
  privacy,
});
export const projectSchema = z.object({
  services: z
    .array(z.enum(serviceOptions))
    .min(1, "Choose at least one service.")
    .max(serviceOptions.length)
    .refine((x) => new Set(x).size === x.length, "Select each service once."),
  budget: z.enum(budgets, { error: "Choose a budget." }),
  timeline: z.enum(timelines, { error: "Choose a timeline." }),
  projectName: text(2, 120),
  description: text(15, 6000),
  objectives: text(8, 2500),
  website,
  requirements: optional(2500),
  fullName,
  email,
  company: optional(120),
  phone: z
    .string()
    .trim()
    .max(35)
    .regex(/^[+()\d\s.-]*$/, "Enter a valid phone number.")
    .optional(),
  method: z.enum(["", "Email", "Phone"]).optional(),
  privacy,
});
export type ContactFormData = z.input<typeof contactSchema>;
export type ProjectFormData = z.input<typeof projectSchema>;
