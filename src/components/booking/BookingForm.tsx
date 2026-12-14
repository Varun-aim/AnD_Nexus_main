import { CalendarCheck } from "lucide-react";
import { useId, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { bookingSchema, MAX_GUESTS, todayISO, type BookingValues } from "@/lib/booking";
import { cn } from "@/lib/utils";

type FieldName = keyof BookingValues;

const fieldClass =
  "mt-2 h-12 w-full rounded-xl border border-input bg-ivory px-4 text-base outline-hidden transition-shadow placeholder:text-muted-foreground/70 focus-visible:border-caramel-deep focus-visible:ring-2 focus-visible:ring-caramel aria-invalid:border-destructive";

export function BookingForm() {
  const formId = useId();
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [confirmed, setConfirmed] = useState<BookingValues | null>(null);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const raw = Object.fromEntries(new FormData(event.currentTarget));
    const result = bookingSchema().safeParse(raw);
    if (!result.success) {
      const next: Partial<Record<FieldName, string>> = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as FieldName | undefined;
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      const first = Object.keys(next)[0];
      if (first) event.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});
    setConfirmed(result.data);
  };

  if (confirmed) {
    const when = new Date(`${confirmed.date}T${confirmed.time}`).toLocaleString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      hour: "numeric",
      minute: "2-digit",
    });
    return (
      <div role="status" className="rounded-[2rem] bg-olive p-8 text-ivory sm:p-10">
        <span className="flex size-14 items-center justify-center rounded-full bg-caramel text-espresso">
          <CalendarCheck className="size-6" aria-hidden="true" />
        </span>
        <h3 className="mt-6 text-3xl">Thank you, {confirmed.name}</h3>
        <p className="mt-3 text-lg leading-relaxed text-ivory/85">
          We have your request for {confirmed.guests} {confirmed.guests === 1 ? "guest" : "guests"} on {when}.
        </p>
        <p className="mt-4 text-sm text-ivory/70">
          Online booking is in preview, so this request is not sent to the shop yet. Please call us to
          confirm your table.
        </p>
        <Button variant="outlineLight" size="pill" className="mt-7" onClick={() => setConfirmed(null)}>
          Make another request
        </Button>
      </div>
    );
  }

  const field = (name: FieldName) => ({
    id: `${formId}-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${formId}-${name}-error` : undefined,
  });

  const error = (name: FieldName) =>
    errors[name] ? (
      <p id={`${formId}-${name}-error`} className="mt-1.5 text-sm font-medium text-destructive">
        {errors[name]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label htmlFor={`${formId}-name`} className="text-sm font-semibold">
          Your name
        </label>
        <input {...field("name")} type="text" autoComplete="name" maxLength={80} className={fieldClass} />
        {error("name")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${formId}-phone`} className="text-sm font-semibold">
          Phone number
        </label>
        <input {...field("phone")} type="tel" autoComplete="tel" inputMode="tel" className={fieldClass} />
        {error("phone")}
      </div>
      <div>
        <label htmlFor={`${formId}-date`} className="text-sm font-semibold">
          Date
        </label>
        <input {...field("date")} type="date" min={todayISO()} className={fieldClass} />
        {error("date")}
      </div>
      <div>
        <label htmlFor={`${formId}-time`} className="text-sm font-semibold">
          Time
        </label>
        <input {...field("time")} type="time" step={900} className={fieldClass} />
        {error("time")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${formId}-guests`} className="text-sm font-semibold">
          Guests
        </label>
        <input
          {...field("guests")}
          type="number"
          min={1}
          max={MAX_GUESTS}
          defaultValue={2}
          inputMode="numeric"
          className={fieldClass}
        />
        {error("guests")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${formId}-notes`} className="text-sm font-semibold">
          Anything we should know? <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <textarea
          {...field("notes")}
          rows={3}
          maxLength={400}
          className={cn(fieldClass, "h-auto resize-y py-3")}
        />
        {error("notes")}
      </div>
      <Button type="submit" variant="caramel" size="xl" className="sm:col-span-2">
        Request a table
      </Button>
    </form>
  );
}
