import { Link } from "@tanstack/react-router";
import { ArrowUp, Coffee, Plus, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { useCart } from "@/components/cart/cart-context";
import { QUICK_QUESTIONS, replyTo, type AssistantReply } from "@/lib/assistant";
import { formatPrice } from "@/lib/format";
import { getMenuItem } from "@/lib/menu";
import { cn } from "@/lib/utils";

type Message = { id: number; from: "guest"; text: string } | { id: number; from: "guide"; reply: AssistantReply };

const WELCOME: Message = {
  id: 0,
  from: "guide",
  reply: { text: "Hello, I am the Sorrel coffee guide. Tell me what you feel like and I will point you to a drink." },
};

export function CoffeeAssistant() {
  const { add } = useCart();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [draft, setDraft] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, open]);

  const ask = (text: string) => {
    const question = text.trim();
    if (!question) return;
    setMessages((current) => [
      ...current,
      { id: current.length, from: "guest", text: question },
      { id: current.length + 1, from: "guide", reply: replyTo(question) },
    ]);
    setDraft("");
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    ask(draft);
  };

  return (
    <div className="fixed bottom-5 right-5 z-30 flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
      {open ? (
        <section
          aria-label="Coffee guide"
          className="flex h-[min(34rem,calc(100svh-7.5rem))] w-[min(23rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-3xl bg-ivory shadow-lift ring-1 ring-espresso/10"
        >
          <header className="flex items-center justify-between bg-olive px-5 py-4 text-ivory">
            <div>
              <h2 className="font-display text-xl">Coffee guide</h2>
              <p className="text-xs text-ivory/70">Quick answers about our drinks and shop</p>
            </div>
            <button
              type="button"
              aria-label="Close coffee guide"
              onClick={() => setOpen(false)}
              className="flex size-9 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-ivory/15"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </header>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
            {messages.map((message) =>
              message.from === "guest" ? (
                <p key={message.id} className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-olive px-4 py-2.5 text-sm text-ivory">
                  {message.text}
                </p>
              ) : (
                <div key={message.id} className="max-w-[92%] space-y-2">
                  <p className="w-fit whitespace-pre-line rounded-2xl rounded-bl-sm bg-cream px-4 py-2.5 text-sm leading-relaxed">
                    {message.reply.text}
                  </p>
                  {message.reply.itemIds?.map((id) => {
                    const item = getMenuItem(id);
                    if (!item) return null;
                    return (
                      <div key={id} className="grid grid-cols-[2.75rem_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-border px-3 py-2">
                        <img src={item.image} alt="" width={88} height={88} loading="lazy" className="size-11 rounded-full object-cover" />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold">{item.name}</p>
                          <p className="text-xs text-muted-foreground">{formatPrice(item.price)}</p>
                        </div>
                        <button
                          type="button"
                          aria-label={`Add ${item.name} to order`}
                          onClick={() => add(item.id)}
                          className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-caramel text-espresso transition-colors hover:bg-caramel-bright"
                        >
                          <Plus className="size-4" aria-hidden="true" />
                        </button>
                      </div>
                    );
                  })}
                  {message.reply.link ? (
                    <Link
                      to={message.reply.link.to}
                      onClick={() => setOpen(false)}
                      className="inline-block text-sm font-semibold text-caramel-deep underline underline-offset-4 hover:text-espresso"
                    >
                      {message.reply.link.label}
                    </Link>
                  ) : null}
                </div>
              ),
            )}
          </div>

          <div className="flex gap-2 overflow-x-auto px-4 pb-3 [scrollbar-width:none]">
            {QUICK_QUESTIONS.map((question) => (
              <button
                key={question}
                type="button"
                onClick={() => ask(question)}
                className="shrink-0 cursor-pointer rounded-full border border-espresso/25 px-3.5 py-1.5 text-xs font-medium transition-colors hover:border-olive hover:bg-olive hover:text-ivory"
              >
                {question}
              </button>
            ))}
          </div>

          <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-border p-3">
            <label htmlFor="guide-input" className="sr-only">
              Ask the coffee guide
            </label>
            <input
              id="guide-input"
              ref={inputRef}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Ask about a drink"
              maxLength={200}
              className="h-11 min-w-0 flex-1 rounded-full bg-cream px-4 text-sm outline-hidden placeholder:text-muted-foreground/80 focus-visible:ring-2 focus-visible:ring-caramel"
            />
            <button
              type="submit"
              aria-label="Send"
              disabled={!draft.trim()}
              className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-olive text-ivory transition-colors hover:bg-olive-deep disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowUp className="size-5" aria-hidden="true" />
            </button>
          </form>
        </section>
      ) : null}

      <button
        type="button"
        aria-expanded={open}
        aria-label={open ? "Close coffee guide" : "Open coffee guide"}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "flex h-14 cursor-pointer items-center gap-2.5 rounded-full bg-espresso px-3 sm:pl-4 sm:pr-5 font-semibold text-ivory shadow-lift transition-all duration-300 hover:-translate-y-0.5 hover:bg-olive-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel",
          open && "sm:pr-4",
        )}
      >
        <span className="flex size-8 items-center justify-center rounded-full bg-caramel text-espresso">
          {open ? <X className="size-4" aria-hidden="true" /> : <Coffee className="size-4" aria-hidden="true" />}
        </span>
        {open ? null : <span className="hidden text-sm sm:inline">Ask our guide</span>}
      </button>
    </div>
  );
}
