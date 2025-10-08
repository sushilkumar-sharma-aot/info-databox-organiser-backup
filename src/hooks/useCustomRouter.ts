"use client";
//* WHEN AN API IS CALLED SERVER SIDE THE PAGE SCROLLS THIS HOOKS IMPLEMENTS THE SCROLL FALSE OPTION GLOBALLY SO THAT WE DONT HAVE TO PASS THE SCROLL FALSE OBJECT EVERYTIME WE USE THIS HOOK
import { useRouter } from "next/navigation";

export function useCustomRouter() {
  const router = useRouter();

  return {
    push: (href: string, options: { scroll?: boolean } = { scroll: false }) =>
      router.push(href, { ...options, scroll: false }),

    replace: (
      href: string,
      options: { scroll?: boolean } = { scroll: false }
    ) => router.replace(href, { ...options, scroll: false }),

    refresh: router.refresh,
    back: router.back,
    forward: () => window.history.forward(), // not provided by Next.js
    prefetch: router.prefetch,
  };
}
