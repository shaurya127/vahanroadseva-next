"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { KEYS, store } from "@/lib/storage";

type Labels = { placeholder: string; button: string; error: string; done: string };

const valid = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || /^(\+?91)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, ""));

export function NotifyForm({ labels, bell, check }: { labels: Labels; bell: ReactNode; check: ReactNode }) {
  const form = useRef<HTMLFormElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [error, setError] = useState(false);

  const markSent = () => form.current?.closest(".dl")?.classList.add("sent");
  useEffect(() => { if (store.get(KEYS.notified)) markSent(); }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const f = form.current!;
    if (!valid(input.current!.value.trim())) {
      f.classList.remove("err");
      void f.offsetWidth;
      f.classList.add("err");
      setError(true);
      input.current!.focus();
      return;
    }
    setError(false);
    store.set(KEYS.notified, "1");
    markSent();
  };
  const reset = () => { setError(false); form.current!.classList.remove("err"); };

  return (
    <>
      <form className="notify" id="notify" noValidate ref={form} onSubmit={submit}>
        {bell}
        <input ref={input} type="text" name="contact" autoComplete="email" placeholder={labels.placeholder} aria-label={labels.placeholder} aria-invalid={error || undefined} onInput={reset} />
        <button className="btn btn-primary" type="submit"><span>{labels.button}</span></button>
      </form>
      <p className="notify-err" role="alert" hidden={!error}>{labels.error}</p>
      <div className="notify-done" role="status"><span className="ok">{check}</span><span>{labels.done}</span></div>
    </>
  );
}
