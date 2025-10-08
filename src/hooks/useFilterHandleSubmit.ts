"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { startTransition } from "react";
import { useCustomRouter } from "./useCustomRouter";

export function useFilterHandleSubmit() {
  const router = useCustomRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const params = new URLSearchParams(searchParams.toString());

    for (const [key, value] of form.entries()) {
      if (value) params.set(key, value.toString());
      else params.delete(key);
    }

    setLoading(true);

    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`);
    });
  };

  // ✅ Reset loading on route change
  useEffect(() => {
    setLoading(false);
  }, [pathname, searchParams.toString()]);

  return { handleSubmit, loading, setLoading };
}
