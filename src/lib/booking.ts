import { z } from "zod";

export const MAX_GUESTS = 12;

/** Today's date as YYYY-MM-DD in the visitor's local time. */
export function todayISO(now: Date = new Date()): string {
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

export function bookingSchema(today: string = todayISO()) {
  return z.object({
    name: z.string().trim().min(2, "Please tell us your name").max(80, "That name is too long"),
    phone: z
      .string()
      .trim()
      .regex(/^\+?[0-9 ()-]{7,18}$/, "Enter a phone number we can reach you on"),
    date: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date")
      .refine((value) => value >= today, "Choose today or a later date"),
    time: z.string().regex(/^\d{2}:\d{2}$/, "Choose a time"),
    guests: z.coerce
      .number()
      .int("Guests must be a whole number")
      .min(1, "At least one guest")
      .max(MAX_GUESTS, `For more than ${MAX_GUESTS} guests, please call us`),
    notes: z.string().trim().max(400, "Please keep notes under 400 characters").optional(),
  });
}

export type BookingValues = z.infer<ReturnType<typeof bookingSchema>>;
