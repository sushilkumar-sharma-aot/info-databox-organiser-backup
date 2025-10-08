"use client";
import NProgressProvider from "@/components/progress-loader";
import { Toaster } from "react-hot-toast";
export default function ClientWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Toaster position="top-right" />
      <NProgressProvider />

      <div>{children}</div>
    </>
  );
}
