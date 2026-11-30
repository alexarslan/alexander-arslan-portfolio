"use client";

import { useEffect, useRef, useState } from "react";

const counterEndpoint = "https://abacus.jasoncameron.dev";
const counterPath = "beingmohamedhafez.com/visitors";
const cookieName = "portfolio_visitor";

let countPromise: Promise<number | null> | undefined;
function loadCount() {
  countPromise ??= (async () => {
    const counted = document.cookie.split("; ").some((cookie) => cookie.startsWith(`${cookieName}=`));
    const readOnly = counted || process.env.NODE_ENV !== "production";
    const response = await fetch(`${counterEndpoint}/${readOnly ? "get" : "hit"}/${counterPath}`, { cache: "no-store" });
    if (!response.ok) return null;
    const data: unknown = await response.json();
    const value = typeof data === "object" && data !== null && "value" in data ? data.value : null;
    if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0) return null;
    if (!readOnly) document.cookie = `${cookieName}=1; max-age=31536000; path=/; SameSite=Lax; Secure`;
    return value;
  })().catch(() => null);
  return countPromise;
}

export default function VisitorCount() {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let active = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      void loadCount().then((value) => { if (active) setCount(value); });
    }, { rootMargin: "200px" });
    observer.observe(element);
    return () => { active = false; observer.disconnect(); };
  }, []);
  return <span ref={ref} className="num" aria-label={count === null ? "Visitor count unavailable" : `${count.toLocaleString()} site visitors`}>{count === null ? "—" : count.toLocaleString()}</span>;
}
